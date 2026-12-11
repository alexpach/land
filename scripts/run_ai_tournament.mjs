/**
 * Headless AI Test-Game Runner & Log Recorder for The Game of Land.
 * Uses the exact GoldbergGeometry, GameEngine, AIEngine, and GameLogger modules
 * so every simulated match mirrors live browser gameplay (including multi-tile
 * enclosures, saveable Nukes, Torpedoes, Negative Moves, Bombs, and Deadlocks).
 *
 * Usage:
 *   npm run sim                                      # Run 10-game default suite & save logs
 *   npm run sim -- --players=hard,medium --games=10  # Custom matchup
 *   npm run sim -- --players=easy,medium,hard --map=Medium --moves=3 --games=6
 *   npm run sim -- --no-save                         # Skip writing files to logs/
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoldbergGeometry } from '../src/geometry/GoldbergGeometry.js';
import { buildBoardGraph, chooseAIMove } from '../src/game/AIEngine.js';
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
} from '../src/game/GameEngine.js';
import { GameLogger } from '../src/game/GameLogger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGS_DIR = path.resolve(__dirname, '../logs');

const MAP_DETAILS = {
    Small: 1,
    Medium: 2,
    Large: 3,
    'Extra-Large': 4,
    XXL: 5
};

const COLORS = ['#ff3333', '#33ff33', '#3333ff', '#ffff33'];
const boardCache = new Map();

function getBoard(mapSize) {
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
export function runTestGame({
    mapSize = 'Small',
    movesPerTurn = 3,
    difficulties = ['hard', 'medium'],
    label = '',
    saveLog = true
} = {}) {
    const { connectivity, graph } = getBoard(mapSize);
    const vertexOwners = new Map();
    const faceOwners = new Map();
    const mysteryBoxData = new Map();
    connectivity.faces.forEach((f, idx) => {
        if (f.type === 'pentagon') mysteryBoxData.set(idx, idx);
    });

    const players = difficulties.map((diff, idx) => ({
        id: idx,
        name: `P${idx + 1} (${diff})`,
        type: 'ai',
        difficulty: diff,
        color: COLORS[idx % COLORS.length],
        nukes: 0
    }));

    const scores = new Array(players.length).fill(0);
    let consecutiveNoMoveTurns = 0;

    // Suppress console.log spam from GameLogger during batch sims
    const origLog = console.log;
    console.log = () => {};

    const logger = new GameLogger();
    const config = {
        mapSize,
        totalFaces: graph.faceCount,
        totalVertices: graph.vertexCount,
        maxMoves: movesPerTurn,
        source: 'ai-tournament',
        label
    };
    logger.reset(config, players);
    logger.log(null, 'GAME_START', null, config);

    let currentIdx = 0;
    let firstCaptureTurn = null;
    let maxMultiCapture = 0;
    let endReason = 'turn_cap';
    let finalWinner = -1;
    let finalTies = [];
    const moveTimesByDiff = {};
    const nukesSavedByPlayer = new Array(players.length).fill(0);
    const nukesFiredByPlayer = new Array(players.length).fill(0);
    const multiCapByPlayer = new Array(players.length).fill(0);

    const recordMoveTime = (diff, ms) => {
        if (!moveTimesByDiff[diff]) moveTimesByDiff[diff] = { totalMs: 0, count: 0 };
        moveTimesByDiff[diff].totalMs += ms;
        moveTimesByDiff[diff].count++;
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
        logger.log(actor, actionType, targetFaceIdx, {
            coord: formatTileCoord(connectivity, targetFaceIdx),
            destroyedTiles: blast.unclaimedFaces.length,
            destroyedPucks: blast.removedVertices.length
        });
    };

    const maxTurns = Math.max(120, graph.vertexCount * 2);
    let isGameOver = false;

    for (let turn = 1; turn <= maxTurns && !isGameOver; turn++) {
        const player = players[currentIdx];
        if (turn > 1) {
            logger.incrementTurn();
            logger.log(player, 'TURN_START');
        }

        const valid = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, player.id);
        if (!valid.hasAnyMove) {
            consecutiveNoMoveTurns++;
            logger.log(player, 'NO_MOVES', null, { message: 'No valid moves available' });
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

        // Fire a saved Nuke if a worthwhile enemy target exists (matches main.js)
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
            const t0 = performance.now();
            const v = chooseAIMove({
                connectivity,
                vertexOwners,
                faceOwners,
                mysteryBoxData,
                playerId: player.id,
                difficulty: player.difficulty,
                movesRemaining: maxMovesInTurn - movesInTurn,
                players,
                scores
            });
            recordMoveTime(player.difficulty, performance.now() - t0);

            if (v === -1) {
                consecutiveNoMoveTurns++;
                logger.log(player, 'NO_MOVES', null, { message: 'No valid moves available' });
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
                    logger.log(player, 'TAKEOVER', v, { victimId: ownerId });
                } else {
                    break;
                }
            } else {
                vertexOwners.set(v, player.id);
                consecutiveNoMoveTurns = 0;
                movesInTurn++;
                logger.log(player, 'PLACE', v);

                const sim = computeEnclosedCaptures(connectivity, vertexOwners, faceOwners, player.id);
                const winThreshold = Math.floor(graph.faceCount / players.length) + 1;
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

                            logger.log(player, 'CAPTURE_LAND', null, {
                                tileId: faceIdx,
                                coord: formatTileCoord(connectivity, faceIdx),
                                vertexCount: face.indices.length,
                                type: face.type
                            });

                            // Mystery Box trigger
                            if (face.type === 'pentagon' && mysteryBoxData.has(faceIdx) && mysteryBoxData.get(faceIdx) !== false) {
                                mysteryBoxData.set(faceIdx, false);
                                let hasOppPucks = false;
                                for (const owner of vertexOwners.values()) {
                                    if (owner !== player.id) { hasOppPucks = true; break; }
                                }
                                const reward = rollMysteryBoxReward({ hasOpponentPucks: hasOppPucks });

                                if (reward.type === 'BOMB') {
                                    detonate(faceIdx, player, 'BOMB_TRIGGERED');
                                } else if (reward.type === 'BONUS') {
                                    maxMovesInTurn += reward.moveDelta;
                                    logger.log(player, 'MYSTERY_BOX', faceIdx, { result: 'BONUS', message: reward.message });
                                } else if (reward.type === 'PENALTY') {
                                    const pen = applyMovePenalty(movesInTurn, maxMovesInTurn, Math.abs(reward.moveDelta || 1));
                                    maxMovesInTurn = pen.newMaxMoves;
                                    if (pen.carryover > 0) player.nextTurnPenalty = (player.nextTurnPenalty || 0) + pen.carryover;
                                    logger.log(player, 'MYSTERY_BOX', faceIdx, {
                                        result: 'PENALTY',
                                        message: pen.carryover > 0 ? `-${pen.carryover} MOVE NEXT TURN!` : reward.message,
                                        appliedNow: pen.appliedNow,
                                        carryover: pen.carryover
                                    });
                                } else if (reward.type === 'NUKE') {
                                    player.nukes++;
                                    nukesSavedByPlayer[player.id]++;
                                    logger.log(player, 'MYSTERY_BOX', faceIdx, { result: 'NUKE', message: `Saved NUKE (total: ${player.nukes})` });
                                } else if (reward.type === 'TORPEDO') {
                                    logger.log(player, 'MYSTERY_BOX', faceIdx, { result: 'TORPEDO', message: reward.message });
                                    const strike = pickRandomTorpedoTarget(connectivity, vertexOwners, faceOwners, player.id);
                                    if (strike) {
                                        vertexOwners.delete(strike.vertexIdx);
                                        for (const { faceIdx: uf, prevOwner: po } of strike.unclaimedFaces) {
                                            faceOwners.delete(uf);
                                            if (scores[po] > 0) scores[po]--;
                                        }
                                        logger.log(player, 'TORPEDO_STRIKE', strike.vertexIdx, {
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

    logger.log(null, 'GAME_OVER', null, {
        winner: finalWinner,
        ties: finalTies,
        scores: [...scores],
        reason: endReason
    });

    console.log = origLog;

    const record = {
        gameId: logger.gameId,
        startedAt: logger.startedAt,
        updatedAt: new Date().toISOString(),
        status: 'completed',
        config,
        players: logger.players,
        summary: {
            ...logger.summary,
            reason: endReason,
            firstCaptureTurn,
            maxMultiCapture,
            nukesSavedByPlayer,
            nukesFiredByPlayer,
            multiCapByPlayer
        },
        events: [...logger.getHistory()].reverse().map(ev => ({
            ...ev,
            timestamp: ev.timestamp instanceof Date ? ev.timestamp.toISOString() : ev.timestamp
        }))
    };

    let savedPath = null;
    if (saveLog) {
        if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
        const safeLabel = label ? `_${label.replace(/[^a-zA-Z0-9_-]/g, '')}` : '';
        savedPath = path.join(LOGS_DIR, `${record.gameId}${safeLabel}.json`);
        fs.writeFileSync(savedPath, JSON.stringify(record, null, 2));
    }

    return {
        record,
        savedPath,
        metrics: {
            winner: finalWinner,
            ties: finalTies,
            scores: [...scores],
            turns: logger.turnNumber,
            firstCaptureTurn,
            maxMultiCapture,
            endReason,
            moveTimesByDiff,
            nukesSavedByPlayer,
            nukesFiredByPlayer,
            multiCapByPlayer
        }
    };
}

function parseArgs(argv) {
    const opts = { preset: 'suite', players: null, map: 'Small', moves: 3, games: 10, save: true, tag: '' };
    for (const arg of argv) {
        if (arg === '--no-save') opts.save = false;
        else if (arg.startsWith('--preset=')) opts.preset = arg.split('=')[1];
        else if (arg.startsWith('--players=')) {
            opts.players = arg.split('=')[1].split(',').map(s => s.trim().toLowerCase());
            opts.preset = 'custom';
        } else if (arg.startsWith('--map=')) opts.map = arg.split('=')[1];
        else if (arg.startsWith('--moves=')) opts.moves = parseInt(arg.split('=')[1], 10) || 3;
        else if (arg.startsWith('--games=')) opts.games = parseInt(arg.split('=')[1], 10) || 10;
        else if (arg.startsWith('--tag=')) opts.tag = arg.split('=')[1];
    }
    return opts;
}

function buildDefault10GameSuite() {
    return [
        { label: '01_easy_vs_med', mapSize: 'Small', movesPerTurn: 3, difficulties: ['easy', 'medium'] },
        { label: '02_med_vs_easy', mapSize: 'Small', movesPerTurn: 3, difficulties: ['medium', 'easy'] },
        { label: '03_easy_vs_hard', mapSize: 'Small', movesPerTurn: 3, difficulties: ['easy', 'hard'] },
        { label: '04_hard_vs_easy', mapSize: 'Small', movesPerTurn: 3, difficulties: ['hard', 'easy'] },
        { label: '05_med_vs_hard', mapSize: 'Small', movesPerTurn: 3, difficulties: ['medium', 'hard'] },
        { label: '06_hard_vs_med', mapSize: 'Small', movesPerTurn: 3, difficulties: ['hard', 'medium'] },
        { label: '07_3p_E_M_H', mapSize: 'Small', movesPerTurn: 3, difficulties: ['easy', 'medium', 'hard'] },
        { label: '08_3p_H_M_E', mapSize: 'Small', movesPerTurn: 3, difficulties: ['hard', 'medium', 'easy'] },
        { label: '09_hard_vs_hard_S', mapSize: 'Small', movesPerTurn: 3, difficulties: ['hard', 'hard'] },
        { label: '10_hard_vs_hard_M', mapSize: 'Medium', movesPerTurn: 3, difficulties: ['hard', 'hard'] }
    ];
}

// CLI execution
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
    const opts = parseArgs(process.argv.slice(2));
    const schedule = opts.preset === 'suite'
        ? buildDefault10GameSuite()
        : Array.from({ length: opts.games }, (_, i) => {
            // Rotate turn order across games so first-player advantage balances out
            const rot = i % opts.players.length;
            const rotated = [...opts.players.slice(rot), ...opts.players.slice(0, rot)];
            return {
                label: `${opts.tag || 'custom'}_${String(i + 1).padStart(2, '0')}`,
                mapSize: opts.map,
                movesPerTurn: opts.moves,
                difficulties: rotated
            };
        });

    const overallByDiff = {};
    const ensureDiff = (d) => {
        if (!overallByDiff[d]) {
            overallByDiff[d] = { games: 0, wins: 0, ties: 0, scoreSum: 0, captures: 0, takeovers: 0, nukesSaved: 0, nukesFired: 0, torpedoes: 0, bombs: 0, multiCaps: 0, moveMs: 0, moveCount: 0 };
        }
        return overallByDiff[d];
    };

    console.log(`\nRunning ${schedule.length} test game(s) [saveLogs=${opts.save}]...\n`);

    for (let i = 0; i < schedule.length; i++) {
        const spec = schedule[i];
        const { record, savedPath, metrics } = runTestGame({ ...spec, saveLog: opts.save });
        const winnerStr = metrics.winner !== -1
            ? `${record.players[metrics.winner].name}`
            : `TIE(${metrics.ties.map(id => record.players[id].name).join(' & ')})`;

        const pSummary = record.players.map((p, idx) => `${p.difficulty}:${metrics.scores[idx]}`).join(' | ');
        const nukesInfo = `nukes=${metrics.nukesFiredByPlayer.reduce((a, b) => a + b, 0)}/${metrics.nukesSavedByPlayer.reduce((a, b) => a + b, 0)}`;
        const stVals = Object.values(record.summary.statsByPlayer);
        const torpTotal = stVals.reduce((a, s) => a + (s.torpedoes || 0), 0);
        const bombTotal = stVals.reduce((a, s) => a + (s.bombs || 0), 0);
        const tkTotal = stVals.reduce((a, s) => a + (s.takeovers || 0), 0);

        console.log(
            `#${String(i + 1).padStart(2, '0')} [${spec.mapSize.padEnd(6)}] ${spec.difficulties.join(' vs ').padEnd(20)} ` +
            `=> ${pSummary.padEnd(28)} | Win: ${winnerStr.padEnd(15)} | T=${String(metrics.turns).padStart(2)} ` +
            `1stCap=T${metrics.firstCaptureTurn ?? '-'} maxMulti=${metrics.maxMultiCapture} tk=${tkTotal} ${nukesInfo} torp=${torpTotal} bomb=${bombTotal} (${metrics.endReason})`
        );
        if (savedPath) {
            console.log(`    log: ${path.relative(process.cwd(), savedPath)}`);
        }

        // Accumulate per-difficulty stats
        record.players.forEach((p, idx) => {
            const agg = ensureDiff(p.difficulty);
            const st = record.summary.statsByPlayer[idx] || {};
            agg.games++;
            agg.scoreSum += metrics.scores[idx];
            agg.captures += st.captures || 0;
            agg.takeovers += st.takeovers || 0;
            agg.bombs += st.bombs || 0;
            agg.torpedoes += st.torpedoes || 0;
            agg.nukesSaved += metrics.nukesSavedByPlayer[idx] || 0;
            agg.nukesFired += metrics.nukesFiredByPlayer[idx] || 0;
            agg.multiCaps += metrics.multiCapByPlayer[idx] || 0;
            if (metrics.winner === idx) agg.wins++;
            else if (metrics.winner === -1 && metrics.ties.includes(idx)) agg.ties++;
        });
        for (const [d, mt] of Object.entries(metrics.moveTimesByDiff)) {
            const agg = ensureDiff(d);
            agg.moveMs += mt.totalMs;
            agg.moveCount += mt.count;
        }
    }

    console.log('\n=== AGGREGATE PERFORMANCE BY AI LEVEL ===');
    for (const d of ['easy', 'medium', 'hard']) {
        const agg = overallByDiff[d];
        if (!agg) continue;
        const winPct = ((agg.wins / agg.games) * 100).toFixed(0);
        const avgScore = (agg.scoreSum / agg.games).toFixed(1);
        const avgMs = agg.moveCount ? (agg.moveMs / agg.moveCount).toFixed(2) : '0';
        console.log(
            `  ${d.toUpperCase().padEnd(6)} | entries=${agg.games} | W=${agg.wins} (${winPct}%) T=${agg.ties} | ` +
            `avgScore=${avgScore} | caps=${agg.captures} multiCaps=${agg.multiCaps} tk=${agg.takeovers} ` +
            `nukes=${agg.nukesFired}/${agg.nukesSaved} torp=${agg.torpedoes} bomb=${agg.bombs} | avgMove=${avgMs}ms`
        );
    }
    console.log('');
}
