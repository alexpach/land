/**
 * Browser-safe Headless Match Simulator & Seeded Round-Robin Tournament Engine
 * for The Game of Land.
 *
 * Reuses GoldbergGeometry, GameEngine, GameLogger, and StrategyRegistry directly
 * with zero Node filesystem imports so both browser UI tournaments and the Node
 * CLI runner execute the exact same simulation rules.
 */

import { GoldbergGeometry } from '../geometry/GoldbergGeometry.js';
import { buildBoardGraph } from './AIEngine.js';
import {
    formatTileCoord,
    formatVertexCoord,
    isPuckProtected,
    computeEnclosedCaptures,
    getPlayerValidMoves,
    evaluateGameEnd,
    rollMysteryBoxReward,
    computeBlastArea,
    pickRandomTorpedoTarget,
    evaluateBestNukeTarget,
    applyMovePenalty,
    resolveTurnMaxMoves
} from './GameEngine.js';
import { GameLogger } from './GameLogger.js';
import {
    DEFAULT_BOT_BUDGET_MS,
    dispatchStrategyMove,
    getStrategy,
    getStrategyDisplayName
} from './StrategyRegistry.js';

export const MAP_DETAILS = Object.freeze({
    Small: 1,
    Medium: 2,
    Large: 3,
    'Extra-Large': 4,
    XXL: 5
});

const SIM_COLORS = ['#ff3333', '#33ff33', '#3333ff', '#ffff33', '#33ffff', '#ff33ff', '#ff8800', '#8833ff'];
const boardCache = new Map();

/**
 * Hash any string or number into an unsigned 32-bit seed (FNV-1a).
 */
export function hashSeed(seed) {
    const str = String(seed ?? 0);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
}

/**
 * Deterministic seeded PRNG (Mulberry32) returning numbers in [0, 1).
 */
export function createSeededRng(seed) {
    let state = (typeof seed === 'number' && Number.isFinite(seed))
        ? (seed >>> 0)
        : hashSeed(seed);
    if (state === 0) state = 0x9e3779b9;
    return function nextRandom() {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Derive a deterministic readable seed for pair index `pairIndex` from `baseSeed`.
 */
export function derivePairSeed(baseSeed, pairIndex) {
    const raw = String(baseSeed ?? 2026).trim();
    if (/^-?\d+$/.test(raw)) {
        return String(Number(raw) + pairIndex);
    }
    return `${raw || 'seed'}-${pairIndex + 1}`;
}

/**
 * Build and cache Goldberg board geometry + graph for a map size.
 */
export function getBoard(mapSize = 'Small') {
    if (!boardCache.has(mapSize)) {
        const detail = MAP_DETAILS[mapSize] ?? 1;
        const geom = new GoldbergGeometry(2, detail);
        const connectivity = geom.userData.connectivity;
        const graph = buildBoardGraph(connectivity);
        boardCache.set(mapSize, { connectivity, graph });
    }
    return boardCache.get(mapSize);
}

/**
 * Run a single full AI match using exact production rules and return { record, metrics }.
 */
export function runSimulatedMatch({
    mapSize = 'Small',
    movesPerTurn = 3,
    strategies = ['hard', 'medium'],
    difficulties = null, // Backward-compatible alias for strategies
    seed = null,
    budgetMs = DEFAULT_BOT_BUDGET_MS,
    label = '',
    collectLog = true
} = {}) {
    const strategyIds = Array.isArray(difficulties) && difficulties.length > 0
        ? difficulties
        : strategies;

    const { connectivity, graph } = getBoard(mapSize);
    const vertexOwners = new Map();
    const faceOwners = new Map();
    const mysteryBoxData = new Map();
    connectivity.faces.forEach((f, idx) => {
        if (f.type === 'pentagon') mysteryBoxData.set(idx, idx);
    });

    const useSeed = seed !== null && seed !== undefined && String(seed) !== '';
    const engineRng = useSeed ? createSeededRng(`${seed}|engine`) : Math.random;
    const playerRngs = strategyIds.map((sid, idx) => (
        useSeed ? createSeededRng(`${seed}|seat:${idx}|strategy:${sid}`) : null
    ));

    const players = strategyIds.map((sid, idx) => ({
        id: idx,
        name: `P${idx + 1} (${getStrategyDisplayName(sid)})`,
        type: 'ai',
        difficulty: sid,
        strategyId: sid,
        color: SIM_COLORS[idx % SIM_COLORS.length],
        nukes: 0,
        nextTurnPenalty: 0
    }));

    const scores = new Array(players.length).fill(0);
    let consecutiveNoMoveTurns = 0;

    // Silence GameLogger console output during headless simulation
    const origLog = console.log;
    console.log = () => {};

    let logger = null;
    const config = {
        mapSize,
        totalFaces: graph.faceCount,
        totalVertices: graph.vertexCount,
        maxMoves: movesPerTurn,
        source: 'ai-tournament',
        seed: useSeed ? String(seed) : null,
        budgetMs,
        label
    };

    if (collectLog) {
        logger = new GameLogger();
        logger.reset(config, players);
        logger.log(null, 'GAME_START', null, config);
    }

    const logEvent = (actor, action, targetIdx = null, details = {}) => {
        if (logger) logger.log(actor, action, targetIdx, details);
    };

    let currentIdx = 0;
    let turnNumber = 1;
    let firstCaptureTurn = null;
    let maxMultiCapture = 0;
    let endReason = 'turn_cap';
    let finalWinner = -1;
    let finalTies = [];

    const moveTimesByStrategy = {};
    const moveTimesByPlayer = players.map(() => ({ totalMs: 0, count: 0 }));
    const illegalMovesByPlayer = new Array(players.length).fill(0);
    const nukesSavedByPlayer = new Array(players.length).fill(0);
    const nukesFiredByPlayer = new Array(players.length).fill(0);
    const multiCapByPlayer = new Array(players.length).fill(0);

    const recordMoveTime = (playerIdx, sid, ms) => {
        moveTimesByPlayer[playerIdx].totalMs += ms;
        moveTimesByPlayer[playerIdx].count++;
        if (!moveTimesByStrategy[sid]) moveTimesByStrategy[sid] = { totalMs: 0, count: 0 };
        moveTimesByStrategy[sid].totalMs += ms;
        moveTimesByStrategy[sid].count++;
    };

    const detonate = (targetFaceIdx, actor, actionType) => {
        const blast = computeBlastArea(connectivity, targetFaceIdx, vertexOwners, faceOwners);
        for (const vIdx of blast.removedVertices) {
            vertexOwners.delete(vIdx);
        }
        for (const { faceIdx, prevOwner } of blast.unclaimedFaces) {
            faceOwners.delete(faceIdx);
            if (scores[prevOwner] > 0) scores[prevOwner]--;
        }
        logEvent(actor, actionType, targetFaceIdx, {
            coord: formatTileCoord(connectivity, targetFaceIdx),
            destroyedTiles: blast.unclaimedFaces.length,
            destroyedPucks: blast.removedVertices.length
        });
    };

    const maxTurns = Math.max(120, graph.vertexCount * 2);
    const winThreshold = Math.floor(graph.faceCount / players.length) + 1;
    let isGameOver = false;

    try {
        for (let turn = 1; turn <= maxTurns && !isGameOver; turn++) {
            turnNumber = turn;
            const player = players[currentIdx];
            if (turn > 1) {
                if (logger) logger.incrementTurn();
                logEvent(player, 'TURN_START');
            }

            const valid = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, player.id);
            if (!valid.hasAnyMove) {
                consecutiveNoMoveTurns++;
                logEvent(player, 'NO_MOVES', null, { message: 'No valid moves available' });
                const endCheck = evaluateGameEnd(connectivity, vertexOwners, faceOwners, scores, players.length, consecutiveNoMoveTurns);
                if (endCheck.isGameOver) {
                    isGameOver = true;
                    finalWinner = endCheck.winnerId;
                    finalTies = endCheck.tiePlayers;
                    endReason = endCheck.reason;
                    break;
                }
                currentIdx = (currentIdx + 1) % players.length;
                continue;
            }

            // Shared Nuke evaluation in engine
            if (player.nukes > 0) {
                const evalNuke = evaluateBestNukeTarget(connectivity, vertexOwners, faceOwners, player.id);
                if (evalNuke.worthFiring && evalNuke.faceIdx !== -1) {
                    player.nukes--;
                    nukesFiredByPlayer[player.id]++;
                    detonate(evalNuke.faceIdx, player, 'NUKE_STRIKE');
                }
            }

            let movesInTurn = 0;
            const turnBudget = resolveTurnMaxMoves(movesPerTurn, player.nextTurnPenalty || 0);
            let maxMovesInTurn = turnBudget.maxMoves;
            player.nextTurnPenalty = turnBudget.remainingPenalty;
            let safety = 0;

            while (movesInTurn < maxMovesInTurn && !isGameOver && safety++ < 25) {
                const dispatch = dispatchStrategyMove(player.strategyId, {
                    connectivity,
                    vertexOwners,
                    faceOwners,
                    mysteryBoxData,
                    playerId: player.id,
                    difficulty: player.strategyId,
                    movesRemaining: maxMovesInTurn - movesInTurn,
                    players,
                    scores,
                    rng: playerRngs[player.id],
                    budgetMs
                });
                recordMoveTime(player.id, player.strategyId, dispatch.durationMs);

                let v = dispatch.move;
                if (!dispatch.isLegal) {
                    illegalMovesByPlayer[player.id]++;
                    const legalFallback = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, player.id);
                    if (legalFallback.emptyVertices.length > 0) {
                        v = legalFallback.emptyVertices[0];
                    } else if (legalFallback.stealableVertices.length > 0) {
                        v = legalFallback.stealableVertices[0];
                    } else {
                        v = -1;
                    }
                }

                if (v === -1) {
                    consecutiveNoMoveTurns++;
                    logEvent(player, 'NO_MOVES', null, { message: 'No valid moves available' });
                    const endCheck = evaluateGameEnd(connectivity, vertexOwners, faceOwners, scores, players.length, consecutiveNoMoveTurns);
                    if (endCheck.isGameOver) {
                        isGameOver = true;
                        finalWinner = endCheck.winnerId;
                        finalTies = endCheck.tiePlayers;
                        endReason = endCheck.reason;
                    }
                    break;
                }

                if (vertexOwners.has(v)) {
                    const ownerId = vertexOwners.get(v);
                    if (ownerId !== player.id && !isPuckProtected(connectivity, v, ownerId, faceOwners)) {
                        vertexOwners.delete(v);
                        consecutiveNoMoveTurns = 0;
                        movesInTurn++;
                        logEvent(player, 'TAKEOVER', v, { victimId: ownerId });
                    } else {
                        break;
                    }
                } else {
                    vertexOwners.set(v, player.id);
                    consecutiveNoMoveTurns = 0;
                    movesInTurn++;
                    logEvent(player, 'PLACE', v);

                    const sim = computeEnclosedCaptures(connectivity, vertexOwners, faceOwners, player.id);
                    const components = sim.capturedComponents && sim.capturedComponents.length > 0
                        ? sim.capturedComponents
                        : (sim.capturedFaces.length > 0 ? [sim.capturedFaces] : []);
                    let actualCaptured = 0;

                    for (const compFaces of components) {
                        if (isGameOver) break;
                        for (const faceIdx of compFaces) {
                            if (isGameOver) break;
                            const prevOwner = faceOwners.get(faceIdx);
                            if (prevOwner !== player.id) {
                                if (prevOwner !== undefined) scores[prevOwner]--;
                                scores[player.id]++;
                                actualCaptured++;
                                faceOwners.set(faceIdx, player.id);

                                const face = connectivity.faces[faceIdx];
                                for (const fv of face.indices) {
                                    vertexOwners.set(fv, player.id);
                                }

                                logEvent(player, 'CAPTURE_LAND', null, {
                                    tileId: faceIdx,
                                    coord: formatTileCoord(connectivity, faceIdx),
                                    vertexCount: face.indices.length,
                                    type: face.type
                                });

                                // Mystery Box trigger using seeded engine RNG
                                if (face.type === 'pentagon' && mysteryBoxData.has(faceIdx) && mysteryBoxData.get(faceIdx) !== false) {
                                    mysteryBoxData.set(faceIdx, false);
                                    let hasOppPucks = false;
                                    for (const owner of vertexOwners.values()) {
                                        if (owner !== player.id) { hasOppPucks = true; break; }
                                    }
                                    const reward = rollMysteryBoxReward({ hasOpponentPucks: hasOppPucks, rng: engineRng });

                                    if (reward.type === 'BOMB') {
                                        detonate(faceIdx, player, 'BOMB_TRIGGERED');
                                    } else if (reward.type === 'BONUS') {
                                        maxMovesInTurn += reward.moveDelta;
                                        logEvent(player, 'MYSTERY_BOX', faceIdx, { result: 'BONUS', message: reward.message });
                                    } else if (reward.type === 'PENALTY') {
                                        const pen = applyMovePenalty(movesInTurn, maxMovesInTurn, Math.abs(reward.moveDelta || 1));
                                        maxMovesInTurn = pen.newMaxMoves;
                                        if (pen.carryover > 0) player.nextTurnPenalty = (player.nextTurnPenalty || 0) + pen.carryover;
                                        logEvent(player, 'MYSTERY_BOX', faceIdx, {
                                            result: 'PENALTY',
                                            message: pen.carryover > 0 ? `-${pen.carryover} MOVE NEXT TURN!` : reward.message,
                                            appliedNow: pen.appliedNow,
                                            carryover: pen.carryover
                                        });
                                    } else if (reward.type === 'NUKE') {
                                        player.nukes++;
                                        nukesSavedByPlayer[player.id]++;
                                        logEvent(player, 'MYSTERY_BOX', faceIdx, { result: 'NUKE', message: `Saved NUKE (total: ${player.nukes})` });
                                    } else if (reward.type === 'TORPEDO') {
                                        logEvent(player, 'MYSTERY_BOX', faceIdx, { result: 'TORPEDO', message: reward.message });
                                        const strike = pickRandomTorpedoTarget(connectivity, vertexOwners, faceOwners, player.id, engineRng);
                                        if (strike) {
                                            vertexOwners.delete(strike.vertexIdx);
                                            for (const { faceIdx: uf, prevOwner: po } of strike.unclaimedFaces) {
                                                faceOwners.delete(uf);
                                                if (scores[po] > 0) scores[po]--;
                                            }
                                            logEvent(player, 'TORPEDO_STRIKE', strike.vertexIdx, {
                                                victimId: strike.victimId,
                                                coord: formatVertexCoord(connectivity, strike.vertexIdx),
                                                unclaimedTiles: strike.unclaimedFaces.length
                                            });
                                        }
                                    }
                                }
                            }
                        }
                        if (scores[player.id] >= winThreshold) break;
                    }

                    if (actualCaptured > 0) {
                        if (firstCaptureTurn === null) firstCaptureTurn = turn;
                        if (actualCaptured > maxMultiCapture) maxMultiCapture = actualCaptured;
                        if (actualCaptured >= 2) multiCapByPlayer[player.id]++;
                    }

                    const endCheck = evaluateGameEnd(connectivity, vertexOwners, faceOwners, scores, players.length, consecutiveNoMoveTurns);
                    if (endCheck.isGameOver) {
                        isGameOver = true;
                        finalWinner = endCheck.winnerId;
                        finalTies = endCheck.tiePlayers;
                        endReason = endCheck.reason;
                    }
                }
            }

            currentIdx = (currentIdx + 1) % players.length;
        }

        if (!isGameOver) {
            let maxS = -1;
            let ws = [];
            scores.forEach((s, i) => {
                if (s > maxS) { maxS = s; ws = [i]; }
                else if (s === maxS) ws.push(i);
            });
            if (ws.length === 1) finalWinner = ws[0];
            else finalTies = ws;
        }

        logEvent(null, 'GAME_OVER', null, {
            winner: finalWinner,
            ties: finalTies,
            scores: [...scores],
            reason: endReason
        });
    } finally {
        console.log = origLog;
    }

    const isTurnCapped = endReason === 'turn_cap';
    const record = logger
        ? {
            gameId: logger.gameId,
            startedAt: logger.startedAt,
            updatedAt: new Date().toISOString(),
            status: 'completed',
            config,
            players: logger.players,
            summary: {
                ...logger.summary,
                reason: endReason,
                isTurnCapped,
                firstCaptureTurn,
                maxMultiCapture,
                nukesSavedByPlayer,
                nukesFiredByPlayer,
                multiCapByPlayer,
                illegalMovesByPlayer
            },
            events: [...logger.getHistory()].reverse().map(ev => ({
                ...ev,
                timestamp: ev.timestamp instanceof Date ? ev.timestamp.toISOString() : ev.timestamp
            }))
        }
        : null;

    return {
        record,
        metrics: {
            winner: finalWinner,
            ties: finalTies,
            scores: [...scores],
            turns: logger ? logger.turnNumber : turnNumber,
            firstCaptureTurn,
            maxMultiCapture,
            endReason,
            isTurnCapped,
            seed: useSeed ? String(seed) : null,
            strategies: [...strategyIds],
            moveTimesByDiff: moveTimesByStrategy,
            moveTimesByStrategy,
            moveTimesByPlayer,
            illegalMovesByPlayer,
            nukesSavedByPlayer,
            nukesFiredByPlayer,
            multiCapByPlayer
        }
    };
}

/**
 * Build a deterministic head-to-head round-robin schedule with seat swaps on each seed.
 */
export function buildRoundRobinSchedule({
    entrants = [],
    baseSeed = 2026,
    seedPairsPerMatchup = 2,
    mapSize = 'Small',
    movesPerTurn = 3,
    budgetMs = DEFAULT_BOT_BUDGET_MS
} = {}) {
    const unique = [];
    const seen = new Set();
    for (const id of entrants) {
        if (!id || seen.has(id)) continue;
        seen.add(id);
        unique.push(id);
    }

    const pairsCount = Math.max(1, Math.floor(Number(seedPairsPerMatchup) || 1));
    const schedule = [];
    let gameIndex = 0;
    let matchupIndex = 0;

    for (let i = 0; i < unique.length; i++) {
        for (let j = i + 1; j < unique.length; j++) {
            const a = unique[i];
            const b = unique[j];
            for (let pairIndex = 0; pairIndex < pairsCount; pairIndex++) {
                const pairSeed = derivePairSeed(baseSeed, pairIndex);
                schedule.push({
                    gameIndex: gameIndex++,
                    matchupIndex,
                    pairIndex,
                    seed: pairSeed,
                    seatOrder: 'normal',
                    strategies: [a, b],
                    mapSize,
                    movesPerTurn,
                    budgetMs,
                    label: `rr_${matchupIndex + 1}_p${pairIndex + 1}_ab`
                });
                schedule.push({
                    gameIndex: gameIndex++,
                    matchupIndex,
                    pairIndex,
                    seed: pairSeed,
                    seatOrder: 'swapped',
                    strategies: [b, a],
                    mapSize,
                    movesPerTurn,
                    budgetMs,
                    label: `rr_${matchupIndex + 1}_p${pairIndex + 1}_ba`
                });
            }
            matchupIndex++;
        }
    }

    return schedule;
}

/**
 * Tally rankings, head-to-head records, mean territory, mean move time,
 * and turn-cap visibility across completed tournament matches.
 */
export function summarizeTournamentResults(entrants, matchEntries = []) {
    const byId = new Map();
    const headToHead = {};

    const ensureEntrant = (id) => {
        if (!byId.has(id)) {
            const meta = getStrategy(id);
            byId.set(id, {
                id,
                name: meta ? meta.name : getStrategyDisplayName(id),
                kind: meta ? meta.kind : 'model',
                games: 0,
                wins: 0,
                draws: 0,
                losses: 0,
                points: 0,
                winRate: 0,
                totalTerritory: 0,
                meanTerritory: 0,
                totalMoveMs: 0,
                totalMoves: 0,
                meanMoveMs: 0,
                turnCappedGames: 0,
                illegalMoves: 0
            });
        }
        if (!headToHead[id]) headToHead[id] = {};
        return byId.get(id);
    };

    for (const id of entrants) {
        ensureEntrant(id);
    }

    const matches = [];
    let turnCappedTotal = 0;
    let drawsTotal = 0;

    for (const item of matchEntries) {
        const spec = item.spec;
        const m = item.metrics;
        const [s0, s1] = spec.strategies;
        const e0 = ensureEntrant(s0);
        const e1 = ensureEntrant(s1);

        const isDraw = m.winner === -1;
        const isTurnCapped = Boolean(m.isTurnCapped || m.endReason === 'turn_cap');
        if (isTurnCapped) turnCappedTotal++;
        if (isDraw) drawsTotal++;

        const updateSide = (self, oppId, seatIdx) => {
            const won = m.winner === seatIdx;
            const lost = !isDraw && !won;
            self.games++;
            if (won) {
                self.wins++;
                self.points += 1;
            } else if (isDraw) {
                self.draws++;
                self.points += 0.5;
            } else if (lost) {
                self.losses++;
            }
            self.totalTerritory += m.scores[seatIdx] || 0;
            const mt = m.moveTimesByPlayer?.[seatIdx];
            if (mt) {
                self.totalMoveMs += mt.totalMs;
                self.totalMoves += mt.count;
            }
            if (isTurnCapped) self.turnCappedGames++;
            self.illegalMoves += m.illegalMovesByPlayer?.[seatIdx] || 0;

            if (!headToHead[self.id][oppId]) {
                headToHead[self.id][oppId] = {
                    games: 0, wins: 0, draws: 0, losses: 0,
                    territoryFor: 0, territoryAgainst: 0, turnCapped: 0
                };
            }
            const h2h = headToHead[self.id][oppId];
            h2h.games++;
            if (won) h2h.wins++;
            else if (isDraw) h2h.draws++;
            else h2h.losses++;
            h2h.territoryFor += m.scores[seatIdx] || 0;
            h2h.territoryAgainst += m.scores[1 - seatIdx] || 0;
            if (isTurnCapped) h2h.turnCapped++;
        };

        updateSide(e0, s1, 0);
        updateSide(e1, s0, 1);

        const mt0 = m.moveTimesByPlayer?.[0] || { totalMs: 0, count: 0 };
        const mt1 = m.moveTimesByPlayer?.[1] || { totalMs: 0, count: 0 };
        const meanMove0 = mt0.count > 0 ? mt0.totalMs / mt0.count : 0;
        const meanMove1 = mt1.count > 0 ? mt1.totalMs / mt1.count : 0;

        matches.push({
            gameIndex: spec.gameIndex,
            pairIndex: spec.pairIndex,
            seed: spec.seed,
            seatOrder: spec.seatOrder,
            seat0Id: s0,
            seat0Name: e0.name,
            seat1Id: s1,
            seat1Name: e1.name,
            scores: [...m.scores],
            winnerSeat: m.winner,
            winnerId: m.winner === 0 ? s0 : (m.winner === 1 ? s1 : null),
            winnerName: m.winner === 0 ? e0.name : (m.winner === 1 ? e1.name : 'Draw'),
            isDraw,
            turns: m.turns,
            endReason: m.endReason,
            isTurnCapped,
            meanMoveMsBySeat: [meanMove0, meanMove1],
            illegalMovesBySeat: [...(m.illegalMovesByPlayer || [0, 0])]
        });
    }

    const standings = Array.from(byId.values()).map(row => ({
        ...row,
        winRate: row.games > 0 ? row.wins / row.games : 0,
        meanTerritory: row.games > 0 ? row.totalTerritory / row.games : 0,
        meanMoveMs: row.totalMoves > 0 ? row.totalMoveMs / row.totalMoves : 0
    })).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.meanTerritory !== a.meanTerritory) return b.meanTerritory - a.meanTerritory;
        if (b.wins !== a.wins) return b.wins - a.wins;
        if (a.losses !== b.losses) return a.losses - b.losses;
        return a.id.localeCompare(b.id);
    });

    return {
        standings,
        matches,
        headToHead,
        totals: {
            completedGames: matches.length,
            turnCappedGames: turnCappedTotal,
            draws: drawsTotal
        }
    };
}

/**
 * Run a full seeded round-robin tournament asynchronously, yielding between
 * matches so the browser UI stays responsive and cancellable.
 */
export async function runTournamentAsync({
    entrants = [],
    mapSize = 'Small',
    movesPerTurn = 3,
    baseSeed = 2026,
    seedPairsPerMatchup = 2,
    budgetMs = DEFAULT_BOT_BUDGET_MS,
    collectLogs = false,
    onProgress = null,
    signal = null
} = {}) {
    const schedule = buildRoundRobinSchedule({
        entrants,
        baseSeed,
        seedPairsPerMatchup,
        mapSize,
        movesPerTurn,
        budgetMs
    });

    const completedEntries = [];
    const total = schedule.length;

    const yieldToBrowser = () => new Promise(resolve => setTimeout(resolve, 0));

    for (let i = 0; i < schedule.length; i++) {
        if (signal && signal.aborted) break;
        const spec = schedule[i];

        if (onProgress) {
            onProgress({
                phase: 'running',
                completed: i,
                total,
                currentSpec: spec,
                summary: summarizeTournamentResults(entrants, completedEntries)
            });
        }

        // Yield before executing match so progress UI paints cleanly
        await yieldToBrowser();
        if (signal && signal.aborted) break;

        const { record, metrics } = runSimulatedMatch({
            mapSize: spec.mapSize,
            movesPerTurn: spec.movesPerTurn,
            strategies: spec.strategies,
            seed: spec.seed,
            budgetMs: spec.budgetMs,
            label: spec.label,
            collectLog: collectLogs
        });

        completedEntries.push({ spec, metrics, record });

        if (onProgress) {
            onProgress({
                phase: 'match_complete',
                completed: completedEntries.length,
                total,
                currentSpec: spec,
                lastMatch: completedEntries[completedEntries.length - 1],
                summary: summarizeTournamentResults(entrants, completedEntries)
            });
        }
    }

    const summary = summarizeTournamentResults(entrants, completedEntries);
    const result = {
        aborted: Boolean(signal && signal.aborted),
        config: {
            entrants: [...entrants],
            mapSize,
            movesPerTurn,
            baseSeed: String(baseSeed),
            seedPairsPerMatchup,
            budgetMs,
            scheduledGames: total
        },
        ...summary,
        records: collectLogs ? completedEntries.map(e => e.record).filter(Boolean) : []
    };

    if (onProgress) {
        onProgress({
            phase: result.aborted ? 'aborted' : 'done',
            completed: completedEntries.length,
            total,
            currentSpec: null,
            summary
        });
    }

    return result;
}
