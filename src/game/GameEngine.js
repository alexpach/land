/**
 * Core Game Rules & Mechanics Engine for The Game of Land.
 * Pure, DOM/Three.js-free module shared by UI, AI, and unit tests.
 */

import { buildBoardGraph, isVertexProtected, simulateCaptures } from './AIEngine.js';

const coordCache = new WeakMap();

/**
 * Build human-readable coordinate labels for all faces (P01..P12, H01..Hnn)
 * and vertices (V00..Vnn). Cached per connectivity object.
 */
export function buildCoordinateLabels(connectivity) {
    if (!connectivity || !connectivity.faces || !connectivity.vertices) {
        return { faceLabels: [], vertexLabels: [] };
    }
    if (coordCache.has(connectivity)) {
        return coordCache.get(connectivity);
    }

    let pCount = 0;
    let hCount = 0;
    const faceLabels = connectivity.faces.map(f => {
        if (f.type === 'pentagon' || f.indices.length === 5) {
            pCount++;
            return `P${String(pCount).padStart(2, '0')}`;
        }
        hCount++;
        return `H${String(hCount).padStart(2, '0')}`;
    });

    const vPad = String(connectivity.vertices.length).length;
    const vertexLabels = connectivity.vertices.map((_, idx) => `V${String(idx).padStart(vPad, '0')}`);

    const result = { faceLabels, vertexLabels };
    coordCache.set(connectivity, result);
    return result;
}

export function formatTileCoord(connectivity, faceIdx) {
    if (faceIdx === null || faceIdx === undefined || faceIdx < 0) return '';
    const { faceLabels } = buildCoordinateLabels(connectivity);
    return faceLabels[faceIdx] || `T${faceIdx}`;
}

export function formatVertexCoord(connectivity, vertexIdx) {
    if (vertexIdx === null || vertexIdx === undefined || vertexIdx < 0) return '';
    const { vertexLabels } = buildCoordinateLabels(connectivity);
    return vertexLabels[vertexIdx] || `V${vertexIdx}`;
}

/**
 * Check if a vertex puck owned by `ownerId` is protected by an adjacent owned land.
 */
export function isPuckProtected(connectivity, vertexIdx, ownerId, faceOwners) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return false;
    return isVertexProtected(graph, vertexIdx, ownerId, faceOwners);
}

/**
 * Compute all faces newly captured by `playerId` via edge-wall flood-fill enclosure
 * (any enclosed component < 50% of total faces is captured).
 */
export function computeEnclosedCaptures(connectivity, vertexOwners, faceOwners, playerId, fallout) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) {
        return { capturedFaces: [], capturedComponents: [], stolenFaces: [], stolenPucks: 0, pentagonsCaptured: [] };
    }
    return simulateCaptures(graph, vertexOwners, faceOwners, playerId, [], fallout);
}

/**
 * Apply a negative-move Mystery Box penalty.
 * Consumes remaining moves in the current turn first, and carries any unused
 * penalty moves over to the player's next turn so penalties are never wasted.
 */
export function applyMovePenalty(movesInTurn, maxMovesPerTurn, penaltyAmount = 1) {
    const remaining = Math.max(0, maxMovesPerTurn - movesInTurn);
    const appliedNow = Math.min(remaining, penaltyAmount);
    const carryover = Math.max(0, penaltyAmount - appliedNow);
    return {
        newMaxMoves: maxMovesPerTurn - appliedNow,
        appliedNow,
        carryover
    };
}

/**
 * Compute a player's starting move budget for a new turn after applying any
 * carried-over move penalties (always leaving at least 1 move per turn, carrying
 * any excess forward if stacked).
 */
export function resolveTurnMaxMoves(defaultMaxMoves, pendingPenalty = 0) {
    const usablePenalty = Math.min(Math.max(0, pendingPenalty), Math.max(0, defaultMaxMoves - 1));
    return {
        maxMoves: Math.max(1, defaultMaxMoves - usablePenalty),
        appliedPenalty: usablePenalty,
        remainingPenalty: Math.max(0, pendingPenalty - usablePenalty)
    };
}

// Damage can leave empty corners deep inside land. They stay reusable, but
// players needn't fill them just to pass or finish a game.
export function canPass(connectivity, vertexOwners, faceOwners, fallout = buildBoardGraph(connectivity).fallout) {
    return connectivity.faces.every((face, f) => faceOwners.has(f) || fallout.has(f) ||
        face.indices.every(v => vertexOwners.has(v)));
}

// Find a placement or a steal followed by a placement that closes a loop.
// Check multi-corner openings inside damaged land before declaring a deadlock.
export function closingMove(connectivity, vertexOwners, faceOwners, playerId, fallout) {
    const graph = buildBoardGraph(connectivity);
    const { emptyVertices, stealableVertices } = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, playerId);
    const closes = extra => simulateCaptures(graph, vertexOwners, faceOwners, playerId, extra, fallout).capturedFaces.length > 0;
    for (const v of [...emptyVertices, ...stealableVertices]) {
        if (closes([v])) return v;
    }
    if (emptyVertices.length > 1 && closes(emptyVertices)) {
        // Adding friendly walls can only subdivide an enclosure. Discard gaps
        // unrelated to this capture so the suggested corner actually helps.
        let plan = emptyVertices;
        for (const v of emptyVertices) {
            const smaller = plan.filter(i => i !== v);
            if (smaller.length && closes(smaller)) plan = smaller;
        }
        return plan[0];
    }
    return -1;
}

/**
 * Inspect all legal moves currently available to `playerId`.
 * Used to detect when a player has no valid moves left and prevent deadlocks.
 */
export function getPlayerValidMoves(connectivity, vertexOwners, faceOwners, playerId) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) {
        return { emptyVertices: [], stealableVertices: [], hasAnyMove: false };
    }

    const emptyVertices = [];
    const stealableVertices = [];

    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v)) {
            emptyVertices.push(v);
        } else {
            const owner = vertexOwners.get(v);
            if (owner !== playerId && !isVertexProtected(graph, v, owner, faceOwners)) {
                stealableVertices.push(v);
            }
        }
    }

    return {
        emptyVertices,
        stealableVertices,
        hasAnyMove: emptyVertices.length > 0 || stealableVertices.length > 0
    };
}

/**
 * Evaluate whether the game has reached a win or endgame condition.
 */
export function evaluateGameEnd(connectivity, vertexOwners, faceOwners, scores, playerCount, consecutiveSkips = 0, canLaunch = false, fallout = buildBoardGraph(connectivity)?.fallout) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return { isGameOver: false, winnerId: -1, tiePlayers: [], reason: null };

    const playable = graph.faceCount - (fallout?.size ?? 0);
    const winThreshold = Math.floor(playable / playerCount) + 1;
    const allFacesClaimed = faceOwners.size === playable;
    const deadlocked = consecutiveSkips >= playerCount;

    let ended = false;
    let reason = null;
    if (scores.some(score => score >= winThreshold)) {
        ended = true;
        reason = 'majority';
    } else if (allFacesClaimed) {
        ended = true;
        reason = 'all_faces';
    } else if (deadlocked) {
        ended = true;
        reason = 'no_moves';
    } else if (!canLaunch && canPass(connectivity, vertexOwners, faceOwners, fallout) &&
        scores.every((_, id) => closingMove(connectivity, vertexOwners, faceOwners, id, fallout) === -1)) {
        ended = true;
        reason = 'board_full';
    }

    if (!ended) {
        return { isGameOver: false, winnerId: -1, tiePlayers: [], reason: null };
    }

    let maxScore = -1;
    let winners = [];
    scores.forEach((score, idx) => {
        if (score > maxScore) {
            maxScore = score;
            winners = [idx];
        } else if (score === maxScore) {
            winners.push(idx);
        }
    });

    if (winners.length === 1) {
        return { isGameOver: true, winnerId: winners[0], tiePlayers: [], reason };
    }
    return { isGameOver: true, winnerId: -1, tiePlayers: winners, reason };
}

/**
 * Roll a Mystery Box surprise reward.
 * Rewards:
 *  - BONUS (+1, +2, or +3 moves)
 *  - PENALTY (-1 or -2 moves)
 *  - BOMB (local explosion on the captured pentagon)
 *  - NUKE (a single-use silo on the captured tile)
 */
export function rollMysteryBoxReward({ rng = Math.random } = {}) {
    const r = rng();

    if (r < 0.36) {
        const delta = Math.floor(rng() * 3) + 1; // +1, +2, +3
        return {
            type: 'BONUS',
            moveDelta: delta,
            message: `+${delta} MOVE${delta > 1 ? 'S' : ''}!`,
            color: '#00FF66'
        };
    }

    if (r < 0.52) {
        const loss = rng() < 0.6 ? 1 : 2; // -1 or -2
        return {
            type: 'PENALTY',
            moveDelta: -loss,
            message: `-${loss} MOVE${loss > 1 ? 'S' : ''}!`,
            color: '#FF8800'
        };
    }

    if (r < 0.68) {
        return {
            type: 'BOMB',
            moveDelta: 0,
            message: 'BOMB!',
            color: '#FF2222'
        };
    }

    return { type: 'NUKE', moveDelta: 0, message: 'SILO READY!', color: '#ff88ce' };
}

// A box bomb retains its original area effect. Only a bomb unclaims neighbors.
export function computeBlastArea(connectivity, targetFaceIdx, vertexOwners, faceOwners) {
    const graph = buildBoardGraph(connectivity);
    if (!graph || targetFaceIdx < 0 || targetFaceIdx >= graph.faceCount) {
        return { removedVertices: [], unclaimedFaces: [], scoreDeltas: new Map() };
    }

    const verts = graph.faceVertices[targetFaceIdx];
    const removedVertices = [];
    const affectedFaces = new Set([targetFaceIdx]);

    for (let i = 0; i < verts.length; i++) {
        const vIdx = verts[i];
        if (vertexOwners.has(vIdx)) {
            removedVertices.push(vIdx);
        }
        const adj = graph.vertexToFaces[vIdx];
        for (let j = 0; j < adj.length; j++) {
            affectedFaces.add(adj[j]);
        }
    }

    const unclaimedFaces = [];
    const scoreDeltas = new Map();
    for (const fIdx of affectedFaces) {
        if (faceOwners.has(fIdx)) {
            const owner = faceOwners.get(fIdx);
            unclaimedFaces.push({ faceIdx: fIdx, prevOwner: owner });
            scoreDeltas.set(owner, (scoreDeltas.get(owner) || 0) - 1);
        }
    }

    return { removedVertices, unclaimedFaces, scoreDeltas };
}
