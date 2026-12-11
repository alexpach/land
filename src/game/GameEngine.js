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
export function computeEnclosedCaptures(connectivity, vertexOwners, faceOwners, playerId) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) {
        return { capturedFaces: [], capturedComponents: [], stolenFaces: [], stolenPucks: 0, pentagonsCaptured: [] };
    }
    return simulateCaptures(graph, vertexOwners, faceOwners, playerId, []);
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

/**
 * Determine if ANY player can steal a vulnerable puck to complete a land on a full board.
 */
export function canAnyPlayerCompleteLand(connectivity, vertexOwners, faceOwners) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return false;

    for (let fIdx = 0; fIdx < graph.faceCount; fIdx++) {
        if (faceOwners.has(fIdx)) continue;
        const verts = graph.faceVertices[fIdx];
        const counts = new Map();

        for (let i = 0; i < verts.length; i++) {
            const v = verts[i];
            if (vertexOwners.has(v)) {
                const owner = vertexOwners.get(v);
                counts.set(owner, (counts.get(owner) || 0) + 1);
            }
        }

        for (const [playerId, count] of counts) {
            if (count === verts.length - 1) {
                const missingV = verts.find(v => vertexOwners.get(v) !== playerId);
                if (missingV !== undefined && vertexOwners.has(missingV)) {
                    const victimId = vertexOwners.get(missingV);
                    if (!isVertexProtected(graph, missingV, victimId, faceOwners)) {
                        return true;
                    }
                }
            }
        }
    }
    return false;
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
export function evaluateGameEnd(connectivity, vertexOwners, faceOwners, scores, playerCount, consecutiveSkips = 0) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return { isGameOver: false, winnerId: -1, tiePlayers: [], reason: null };

    const winThreshold = Math.floor(graph.faceCount / playerCount) + 1;
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] >= winThreshold) {
            return { isGameOver: true, winnerId: i, tiePlayers: [], reason: 'majority' };
        }
    }

    const allFacesClaimed = faceOwners.size === graph.faceCount;
    const allVerticesClaimed = vertexOwners.size === graph.vertexCount;
    const deadlocked = consecutiveSkips >= playerCount;

    let ended = false;
    let reason = null;
    if (allFacesClaimed) {
        ended = true;
        reason = 'all_faces';
    } else if (deadlocked) {
        ended = true;
        reason = 'no_moves';
    } else if (allVerticesClaimed && !canAnyPlayerCompleteLand(connectivity, vertexOwners, faceOwners)) {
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
 *  - NUKE (player chooses any tile on the board to obliterate)
 *  - TORPEDO (underwater strike destroys a random puck of another player)
 */
export function rollMysteryBoxReward({ hasOpponentPucks = true, rng = Math.random } = {}) {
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

    if (r < 0.84) {
        return {
            type: 'NUKE',
            moveDelta: 0,
            message: 'NUKE READY!',
            color: '#FF00FF'
        };
    }

    // TORPEDO — if no opponent has any pucks yet, convert cleanly to +1 MOVE
    if (!hasOpponentPucks) {
        return {
            type: 'BONUS',
            moveDelta: 1,
            message: '+1 MOVE!',
            color: '#00FF66'
        };
    }

    return {
        type: 'TORPEDO',
        moveDelta: 0,
        message: 'TORPEDO!',
        color: '#00EEFF'
    };
}

/**
 * Compute all vertices and faces destroyed when a BOMB or NUKE detonates on `targetFaceIdx`.
 */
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

/**
 * Pick a random puck belonging to another player for a TORPEDO strike,
 * along with any adjacent faces that become unclaimed when that puck is destroyed.
 */
export function pickRandomTorpedoTarget(connectivity, vertexOwners, faceOwners, playerId, rng = Math.random) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return null;

    const enemyVerts = [];
    for (const [vIdx, owner] of vertexOwners) {
        if (owner !== playerId) {
            enemyVerts.push({ vertexIdx: vIdx, victimId: owner });
        }
    }
    if (enemyVerts.length === 0) return null;

    const chosen = enemyVerts[Math.floor(rng() * enemyVerts.length)];
    const unclaimedFaces = [];
    const adjFaces = graph.vertexToFaces[chosen.vertexIdx];
    for (let i = 0; i < adjFaces.length; i++) {
        const fIdx = adjFaces[i];
        if (faceOwners.get(fIdx) === chosen.victimId) {
            unclaimedFaces.push({ faceIdx: fIdx, prevOwner: chosen.victimId });
        }
    }

    return {
        vertexIdx: chosen.vertexIdx,
        victimId: chosen.victimId,
        unclaimedFaces
    };
}

/**
 * Evaluate the highest-impact target tile for an AI launching a NUKE,
 * including whether it's worth firing now vs saving for a later turn.
 */
export function evaluateBestNukeTarget(connectivity, vertexOwners, faceOwners, playerId) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return { faceIdx: -1, score: -Infinity, enemyTiles: 0, enemyPucks: 0, worthFiring: false };

    let bestFace = 0;
    let bestScore = -Infinity;
    let bestEnemyTiles = 0;
    let bestEnemyPucks = 0;

    for (let fIdx = 0; fIdx < graph.faceCount; fIdx++) {
        const blast = computeBlastArea(connectivity, fIdx, vertexOwners, faceOwners);
        let score = 0;
        let enemyTiles = 0;
        let enemyPucks = 0;

        for (const { prevOwner } of blast.unclaimedFaces) {
            if (prevOwner === playerId) score -= 140;
            else {
                score += 110;
                enemyTiles++;
            }
        }
        for (const vIdx of blast.removedVertices) {
            const owner = vertexOwners.get(vIdx);
            if (owner === playerId) score -= 20;
            else {
                score += 18;
                enemyPucks++;
            }
        }

        const directOwner = faceOwners.get(fIdx);
        if (directOwner !== undefined && directOwner !== playerId) score += 25;

        if (score > bestScore) {
            bestScore = score;
            bestFace = fIdx;
            bestEnemyTiles = enemyTiles;
            bestEnemyPucks = enemyPucks;
        }
    }

    const fillRatio = vertexOwners.size / graph.vertexCount;
    // Fire immediately if we destroy >= 2 enemy tiles, OR >= 1 enemy tile & net positive score,
    // OR late game (>= 75% full) whenever net blast value is clearly positive!
    const worthFiring =
        (bestEnemyTiles >= 2 && bestScore >= 120) ||
        (bestScore >= 110 && (bestEnemyTiles >= 1 || bestEnemyPucks >= 3)) ||
        (fillRatio >= 0.75 && bestScore >= 55);
    return {
        faceIdx: bestFace,
        score: bestScore,
        enemyTiles: bestEnemyTiles,
        enemyPucks: bestEnemyPucks,
        worthFiring
    };
}

/**
 * Choose the highest-impact target tile index for an AI launching a NUKE.
 */
export function chooseBestNukeTarget(connectivity, vertexOwners, faceOwners, playerId) {
    return evaluateBestNukeTarget(connectivity, vertexOwners, faceOwners, playerId).faceIdx;
}
