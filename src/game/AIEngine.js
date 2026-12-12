/**
 * Strategic AI Engine for The Game of Land.
 * Pure logic with zero Three.js / DOM dependencies so it can be unit-tested
 * and benchmarked directly.
 *
 * Architecture:
 * - Cached O(1) Goldberg sphere graph (`buildBoardGraph`)
 * - Exact flood-fill enclosure simulator (`simulateCaptures`) matching main.js
 * - Three distinct difficulty tiers:
 *   - Easy   ("The Novice"):     Casual play, spots ~50% of 1-move captures.
 *   - Medium ("The Tactician"):  Exact 1-move captures & win/sweep blocks, focused
 *                                uncontested face completion + frontier contesting.
 *   - Hard   ("The Strategist"): Exact tactical overrides (wins, win-blocks,
 *                                multi-tile enclosures, steal-and-capture, bomb
 *                                guard) + time-boxed Monte Carlo rollout search
 *                                over top tactical candidates (captures true
 *                                spherical percolation & global loop geometry).
 */

const graphCache = new WeakMap();

/**
 * Build (or retrieve cached) O(1) adjacency structures for a Goldberg board.
 */
export function buildBoardGraph(connectivity) {
    if (!connectivity || !connectivity.faces || !connectivity.vertices) {
        return null;
    }
    if (graphCache.has(connectivity)) {
        return graphCache.get(connectivity);
    }

    const vertexCount = connectivity.vertices.length;
    const faces = connectivity.faces;
    const faceCount = faces.length;
    const edgeToFaces = connectivity.edgeToFaces || {};

    const vertexToFaces = Array.from({ length: vertexCount }, () => []);
    const vertexNeighborSets = Array.from({ length: vertexCount }, () => new Set());
    const faceNeighbors = Array.from({ length: faceCount }, () => []);
    const faceVertices = new Array(faceCount);
    const faceIsPentagon = new Uint8Array(faceCount);

    for (let fIdx = 0; fIdx < faceCount; fIdx++) {
        const face = faces[fIdx];
        const indices = face.indices;
        faceVertices[fIdx] = indices;
        faceIsPentagon[fIdx] = face.type === 'pentagon' || indices.length === 5 ? 1 : 0;

        for (let j = 0; j < indices.length; j++) {
            const v1 = indices[j];
            const v2 = indices[(j + 1) % indices.length];
            vertexToFaces[v1].push(fIdx);
            vertexNeighborSets[v1].add(v2);
            vertexNeighborSets[v2].add(v1);

            const key = v1 < v2 ? `${v1}_${v2}` : `${v2}_${v1}`;
            const adjFaces = edgeToFaces[key];
            if (adjFaces) {
                for (let k = 0; k < adjFaces.length; k++) {
                    const nFace = adjFaces[k];
                    if (nFace !== fIdx) {
                        faceNeighbors[fIdx].push({ neighbor: nFace, v1, v2 });
                    }
                }
            }
        }
    }

    const vertexNeighbors = vertexNeighborSets.map(s => Array.from(s));
    const graph = {
        vertexCount,
        faceCount,
        vertexToFaces,
        vertexNeighbors,
        faceNeighbors,
        faceVertices,
        faceIsPentagon
    };
    graphCache.set(connectivity, graph);
    return graph;
}

/**
 * A puck is protected iff at least one adjacent face is owned by its owner.
 */
export function isVertexProtected(graph, vertexIdx, ownerId, faceOwners) {
    const adjFaces = graph.vertexToFaces[vertexIdx];
    for (let i = 0; i < adjFaces.length; i++) {
        if (faceOwners.get(adjFaces[i]) === ownerId) {
            return true;
        }
    }
    return false;
}

function countOwnedNeighbors(graph, vertexIdx, playerId, vertexOwners) {
    const nbrs = graph.vertexNeighbors[vertexIdx];
    let count = 0;
    for (let i = 0; i < nbrs.length; i++) {
        if (vertexOwners.get(nbrs[i]) === playerId) count++;
    }
    return count;
}

/**
 * Compute all faces captured by `playerId` via flood-fill enclosure
 * (exact match of captureTerritory in main.js) assuming `extraOwnedVertices`
 * are also owned by `playerId`.
 */
export function simulateCaptures(graph, vertexOwners, faceOwners, playerId, extraOwnedVertices = []) {
    const { faceCount, faceNeighbors, faceVertices, faceIsPentagon } = graph;
    const extraSet = extraOwnedVertices.length > 0 ? new Set(extraOwnedVertices) : null;

    const isMine = (v) => (extraSet && extraSet.has(v)) || vertexOwners.get(v) === playerId;

    const visited = new Uint8Array(faceCount);
    const queue = new Int32Array(faceCount);
    const halfFaces = faceCount / 2;

    const capturedFaces = [];
    const capturedComponents = [];
    const rawComponents = [];
    const stolenFaces = [];
    let stolenPucks = 0;
    const pentagonsCaptured = [];

    for (let i = 0; i < faceCount; i++) {
        if (visited[i]) continue;

        let head = 0;
        let tail = 0;
        queue[tail++] = i;
        visited[i] = 1;

        while (head < tail) {
            const cur = queue[head++];
            const edges = faceNeighbors[cur];
            for (let e = 0; e < edges.length; e++) {
                const { neighbor, v1, v2 } = edges[e];
                if (visited[neighbor]) continue;
                if (isMine(v1) && isMine(v2)) continue;
                visited[neighbor] = 1;
                queue[tail++] = neighbor;
            }
        }

        if (tail < halfFaces) {
            const compFaces = [];
            for (let k = 0; k < tail; k++) {
                const fIdx = queue[k];
                const prevOwner = faceOwners.get(fIdx);
                if (prevOwner !== playerId) {
                    compFaces.push(fIdx);
                    if (prevOwner !== undefined) {
                        stolenFaces.push(fIdx);
                    }
                    if (faceIsPentagon[fIdx]) {
                        pentagonsCaptured.push(fIdx);
                    }
                    const verts = faceVertices[fIdx];
                    for (let m = 0; m < verts.length; m++) {
                        const vOwner = vertexOwners.get(verts[m]);
                        if (vOwner !== undefined && vOwner !== playerId) {
                            stolenPucks++;
                        }
                    }
                }
            }
            if (compFaces.length > 0) {
                rawComponents.push({ size: tail, faces: compFaces });
            }
        }
    }

    // Order smallest enclosed components first so a closing tile capture resolves
    // before any complement-of-hemisphere component when stopping at majority win.
    rawComponents.sort((a, b) => a.size - b.size);
    for (let i = 0; i < rawComponents.length; i++) {
        const comp = rawComponents[i].faces;
        capturedComponents.push(comp);
        for (let k = 0; k < comp.length; k++) {
            capturedFaces.push(comp[k]);
        }
    }

    return {
        capturedFaces,
        capturedComponents,
        stolenFaces,
        stolenPucks,
        pentagonsCaptured
    };
}

function hasUnopenedBox(pentagonFaceIdx, mysteryBoxData) {
    if (!mysteryBoxData) return true;
    return mysteryBoxData.has(pentagonFaceIdx) && mysteryBoxData.get(pentagonFaceIdx) !== false;
}

/**
 * Count how many owned tiles and opponent tiles would be destroyed if a pentagon
 * mystery box explodes (25% chance).
 */
function countBombExposure(graph, pentagonFaceIdx, playerId, faceOwners) {
    const affected = new Set([pentagonFaceIdx]);
    const verts = graph.faceVertices[pentagonFaceIdx];
    for (let i = 0; i < verts.length; i++) {
        const adjFaces = graph.vertexToFaces[verts[i]];
        for (let j = 0; j < adjFaces.length; j++) {
            affected.add(adjFaces[j]);
        }
    }
    let ownAdjacent = 0;
    let oppAdjacent = 0;
    for (const fIdx of affected) {
        if (fIdx === pentagonFaceIdx) continue;
        const owner = faceOwners.get(fIdx);
        if (owner === playerId) ownAdjacent++;
        else if (owner !== undefined) oppAdjacent++;
    }
    return { ownAdjacent, oppAdjacent };
}

/**
 * Expected value of a simulated capture result for `evalPlayerId`.
 */
function scoreCaptureResult(graph, sim, state, evalPlayerId = state.playerId) {
    const { faceOwners, mysteryBoxData, scores, playerCount } = state;
    const winThreshold = Math.floor(graph.faceCount / playerCount) + 1;
    const currentScore = scores[evalPlayerId] || 0;

    if (sim.capturedFaces.length === 0) return 0;

    if (currentScore + sim.capturedFaces.length >= winThreshold) {
        return 100000 + sim.capturedFaces.length * 100;
    }

    let score = sim.capturedFaces.length * 170;
    if (sim.capturedFaces.length >= 2) {
        score += (sim.capturedFaces.length - 1) * 90;
    }
    score += sim.stolenFaces.length * 230;
    score += sim.stolenPucks * 20;

    for (const pIdx of sim.pentagonsCaptured) {
        if (!hasUnopenedBox(pIdx, mysteryBoxData)) continue;
        const { ownAdjacent, oppAdjacent } = countBombExposure(graph, pIdx, evalPlayerId, faceOwners);

        // v1.1.0 Mystery Box EV:
        // 36% Bonus (+2 avg moves), 16% Nuke (+1.5 tiles EV), 16% Torpedo (+0.5 tiles EV),
        // 16% Penalty (-1.4 avg moves), 16% Bomb (-1 - ownAdjacent tiles, +oppAdjacent collateral)
        const positiveEV = 135;
        const penaltyEV = 30;
        const bombLossEV = 25 + ownAdjacent * 85;
        const bombCollateralEV = oppAdjacent * 55;
        score += positiveEV - penaltyEV + bombCollateralEV - bombLossEV;
    }

    return score;
}

/**
 * Only empty vertices with >= 2 neighbors owned by `playerId` can close a new wall cycle in 1 move.
 */
function getOneMoveClosers(graph, vertexOwners, playerId) {
    const closers = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (vertexOwners.has(v)) continue;
        if (countOwnedNeighbors(graph, v, playerId, vertexOwners) >= 2) {
            closers.push(v);
        }
    }
    return closers;
}

/**
 * Find exact best 2-move empty-vertex enclosure pair (v1, v2) across the sphere.
 * Used for both offensive >=3-tile loop closing and defensive anti-ring cutting!
 */
function findBestTwoMoveLoop(graph, vertexOwners, faceOwners, playerId, state, excludeSet = null, maxPairs = 140) {
    const deg2 = [];
    const deg1 = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (vertexOwners.has(v)) continue;
        if (excludeSet && excludeSet.has(v)) continue;
        const d = countOwnedNeighbors(graph, v, playerId, vertexOwners);
        if (d >= 2) deg2.push(v);
        else if (d === 1) deg1.push(v);
    }

    let best = null;
    let tested = 0;

    const testPair = (v1, v2) => {
        if (tested >= maxPairs) return;
        tested++;
        const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v1, v2]);
        if (sim.capturedFaces.length < 2) return;
        const val = scoreCaptureResult(graph, sim, state, playerId);
        if (!best || val > best.score) {
            best = { v1, v2, sim, score: val };
        }
    };

    // Case A: pairs of deg >= 2 vertices (bridges two separate gaps anywhere on the sphere)
    const limA = Math.min(deg2.length, 14);
    for (let i = 0; i < limA && tested < maxPairs; i++) {
        for (let j = i + 1; j < limA && tested < maxPairs; j++) {
            testPair(deg2[i], deg2[j]);
        }
    }

    // Case B: adjacent pairs where both have deg >= 1 (2-vertex gap along a ring)
    const deg1Plus = [...deg2, ...deg1];
    const deg1PlusSet = new Set(deg1Plus);
    for (let i = 0; i < deg1Plus.length && tested < maxPairs; i++) {
        const v1 = deg1Plus[i];
        const nbrs = graph.vertexNeighbors[v1];
        for (let j = 0; j < nbrs.length && tested < maxPairs; j++) {
            const v2 = nbrs[j];
            if (v2 > v1 && deg1PlusSet.has(v2)) {
                testPair(v1, v2);
            }
        }
    }

    return best;
}

/**
 * Given an opponent's threatened enclosure (when `oppId` gets `threatVerts`),
 * find a VULNERABLE puck owned by `oppId` on that ring whose removal SHATTERS
 * the loop (dramatically reducing captured tiles).
 * This defeats the human tactic of `TAKEOVER(blocker) + PLACE(blocker)` to close a 4–12 tile ring!
 */
function findVulnerableRingBreaker(graph, vertexOwners, faceOwners, oppId, threatVerts, baseCapturedCount, capturedFaces) {
    // Collect all vulnerable pucks of `oppId` touching the captured region's faces
    const candidateWallVerts = new Set();
    for (let i = 0; i < capturedFaces.length; i++) {
        const fvs = graph.faceVertices[capturedFaces[i]];
        for (let j = 0; j < fvs.length; j++) {
            const v = fvs[j];
            if (vertexOwners.get(v) === oppId && !isVertexProtected(graph, v, oppId, faceOwners)) {
                candidateWallVerts.add(v);
            }
        }
    }

    if (candidateWallVerts.size === 0) return -1;

    // Test removing each candidate vulnerable wall puck to see which breaks the most tiles
    const tempOwners = new Map(vertexOwners);
    let bestBreaker = -1;
    let bestReduction = 0;

    for (const wallV of candidateWallVerts) {
        tempOwners.delete(wallV);
        const afterSim = simulateCaptures(graph, tempOwners, faceOwners, oppId, threatVerts);
        tempOwners.set(wallV, oppId);

        const reduction = baseCapturedCount - afterSim.capturedFaces.length;
        if (reduction > bestReduction) {
            bestReduction = reduction;
            bestBreaker = wallV;
        }
    }

    return bestReduction >= 2 ? bestBreaker : -1;
}

/**
 * Analyze every unowned face from `playerId`'s perspective.
 */
function analyzeFaces(graph, vertexOwners, faceOwners, playerId) {
    const { faceCount, faceVertices, faceIsPentagon } = graph;
    const analysis = [];

    for (let fIdx = 0; fIdx < faceCount; fIdx++) {
        if (faceOwners.get(fIdx) === playerId) continue;

        const verts = faceVertices[fIdx];
        const size = verts.length;
        let myCount = 0;
        let myProtectedCount = 0;
        const freeVerts = [];
        const vulnOppVerts = [];
        const protOppVerts = [];
        const oppCounts = new Map();

        for (let i = 0; i < size; i++) {
            const v = verts[i];
            const owner = vertexOwners.get(v);
            if (owner === undefined) {
                freeVerts.push(v);
            } else if (owner === playerId) {
                myCount++;
                if (isVertexProtected(graph, v, playerId, faceOwners)) {
                    myProtectedCount++;
                }
            } else {
                oppCounts.set(owner, (oppCounts.get(owner) || 0) + 1);
                if (isVertexProtected(graph, v, owner, faceOwners)) {
                    protOppVerts.push({ v, owner });
                } else {
                    vulnOppVerts.push({ v, owner });
                }
            }
        }

        const canDirectCapture = protOppVerts.length === 0;
        const directMovesNeeded = canDirectCapture
            ? freeVerts.length + vulnOppVerts.length * 2
            : Infinity;

        analysis.push({
            fIdx,
            size,
            isPentagon: faceIsPentagon[fIdx] === 1,
            currentOwner: faceOwners.get(fIdx),
            myCount,
            myProtectedCount,
            freeVerts,
            vulnOppVerts,
            protOppVerts,
            oppCounts,
            canDirectCapture,
            directMovesNeeded
        });
    }

    return analysis;
}

/**
 * Full-board critical takeover ONLY when movesRemaining >= 2 so we never leave
 * a free empty vertex for the opponent on our final move.
 * If `allowDefensiveSabotage` is true (Hard AI) and we have no N-1 capture of
 * our own, we steal+replace a vulnerable opponent puck on an opponent's N-1 face
 * to permanently kill their takeover threat!
 */
function findCriticalTakeover(graph, vertexOwners, faceOwners, playerId, movesRemaining = 2, allowDefensiveSabotage = false) {
    if (movesRemaining < 2) return -1;
    const faces = analyzeFaces(graph, vertexOwners, faceOwners, playerId);
    let bestV = -1;
    let bestScore = -Infinity;

    // 1. Offensive N-1 takeover (prefer multi-tile captures & pentagons!)
    for (const fa of faces) {
        if (fa.myCount === fa.size - 1 && fa.vulnOppVerts.length === 1) {
            const v = fa.vulnOppVerts[0].v;
            const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v]);
            const val = sim.capturedFaces.length * 120 + sim.stolenFaces.length * 180 + (fa.isPentagon ? 45 : 0);
            if (val > bestScore) {
                bestScore = val;
                bestV = v;
            }
        }
    }
    if (bestV !== -1) return bestV;

    // 2. Defensive N-1 sabotage: steal a vulnerable opponent puck on an opponent's N-1 face
    //    (followed by placing our own puck there on the next move -> permanently kills their capture!)
    if (allowDefensiveSabotage) {
        let bestDefV = -1;
        let bestDefScore = -Infinity;
        for (const fa of faces) {
            if (fa.currentOwner !== undefined) continue;
            for (const [oppId, cnt] of fa.oppCounts) {
                if (cnt !== fa.size - 1) continue;
                // Check if the missing vertex is vulnerable (otherwise opponent can't capture anyway)
                const missingVert = graph.faceVertices[fa.fIdx].find(v => vertexOwners.get(v) !== oppId);
                if (missingVert === undefined) continue;
                const missingOwner = vertexOwners.get(missingVert);
                if (missingOwner !== undefined && isVertexProtected(graph, missingVert, missingOwner, faceOwners)) {
                    continue;
                }
                // Find a vulnerable puck of `oppId` on this face to steal + replace!
                for (const { v, owner } of fa.vulnOppVerts) {
                    if (owner !== oppId) continue;
                    const s = 100 + (fa.isPentagon ? 50 : 0);
                    if (s > bestDefScore) {
                        bestDefScore = s;
                        bestDefV = v;
                    }
                }
            }
        }
        if (bestDefV !== -1) return bestDefV;
    }

    return -1;
}

/**
 * Fast typed-array move applicator for Monte Carlo rollouts.
 */
function applyRolloutMove(graph, vo, fo, mb, scores, playerId, v, winT, visited, queue, rng = Math.random) {
    vo[v] = playerId;

    // Fast exit: a new capture is only possible if v has >= 2 neighbors owned by playerId
    const nbrs = graph.vertexNeighbors[v];
    let deg = 0;
    for (let i = 0; i < nbrs.length; i++) {
        if (vo[nbrs[i]] === playerId) deg++;
    }
    if (deg < 2) return { bonus: 0, won: false };

    const fc = graph.faceCount;
    visited.fill(0);
    const half = fc / 2;
    let bonusMoves = 0;

    for (let i = 0; i < fc; i++) {
        if (visited[i]) continue;
        let head = 0;
        let tail = 0;
        queue[tail++] = i;
        visited[i] = 1;

        while (head < tail) {
            const cur = queue[head++];
            const edges = graph.faceNeighbors[cur];
            for (let e = 0; e < edges.length; e++) {
                const ed = edges[e];
                if (visited[ed.neighbor]) continue;
                if (vo[ed.v1] === playerId && vo[ed.v2] === playerId) continue;
                visited[ed.neighbor] = 1;
                queue[tail++] = ed.neighbor;
            }
        }

        if (tail < half) {
            for (let k = 0; k < tail; k++) {
                const fIdx = queue[k];
                const prev = fo[fIdx];
                if (prev !== playerId) {
                    if (prev !== -1) scores[prev]--;
                    scores[playerId]++;
                    fo[fIdx] = playerId;
                    const fvs = graph.faceVertices[fIdx];
                    for (let m = 0; m < fvs.length; m++) vo[fvs[m]] = playerId;

                    if (graph.faceIsPentagon[fIdx] && mb[fIdx]) {
                        mb[fIdx] = 0;
                        const r = rng();
                        if (r < 0.36) {
                            // BONUS: +1, +2, or +3 moves
                            bonusMoves += Math.floor(rng() * 3) + 1;
                        } else if (r < 0.52) {
                            // PENALTY: -1 or -2 moves
                            bonusMoves -= (rng() < 0.6 ? 1 : 2);
                        } else if (r < 0.68) {
                            // BOMB (16%): blast pentagon and adjacent claimed faces
                            const aff = new Set([fIdx]);
                            for (let m = 0; m < fvs.length; m++) {
                                const fv = fvs[m];
                                if (vo[fv] !== -1) {
                                    vo[fv] = -1;
                                    const adjF = graph.vertexToFaces[fv];
                                    for (let a = 0; a < adjF.length; a++) aff.add(adjF[a]);
                                }
                            }
                            for (const af of aff) {
                                if (fo[af] !== -1) {
                                    scores[fo[af]]--;
                                    fo[af] = -1;
                                }
                            }
                        } else if (r < 0.84) {
                            // NUKE (16%): approximate by blasting an enemy-owned face if one exists
                            let bestNukeFace = -1;
                            for (let nf = 0; nf < fc; nf++) {
                                if (fo[nf] !== -1 && fo[nf] !== playerId) {
                                    bestNukeFace = nf;
                                    break;
                                }
                            }
                            if (bestNukeFace !== -1) {
                                const nvs = graph.faceVertices[bestNukeFace];
                                const aff = new Set([bestNukeFace]);
                                for (let m = 0; m < nvs.length; m++) {
                                    const fv = nvs[m];
                                    if (vo[fv] !== -1) {
                                        vo[fv] = -1;
                                        const adjF = graph.vertexToFaces[fv];
                                        for (let a = 0; a < adjF.length; a++) aff.add(adjF[a]);
                                    }
                                }
                                for (const af of aff) {
                                    if (fo[af] !== -1) {
                                        scores[fo[af]]--;
                                        fo[af] = -1;
                                    }
                                }
                            }
                        } else {
                            // TORPEDO (16%): destroy a random opponent puck
                            const enemyVs = [];
                            for (let vIdx = 0; vIdx < graph.vertexCount; vIdx++) {
                                if (vo[vIdx] !== -1 && vo[vIdx] !== playerId) enemyVs.push(vIdx);
                            }
                            if (enemyVs.length > 0) {
                                const tv = enemyVs[Math.floor(rng() * enemyVs.length)];
                                const victim = vo[tv];
                                vo[tv] = -1;
                                const adjF = graph.vertexToFaces[tv];
                                for (let a = 0; a < adjF.length; a++) {
                                    if (fo[adjF[a]] === victim) {
                                        scores[victim]--;
                                        fo[adjF[a]] = -1;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (scores[playerId] >= winT) {
                return { bonus: bonusMoves, won: true };
            }
        }
    }

    return { bonus: bonusMoves, won: false };
}

/**
 * Easy ("The Novice"):
 * Casual, beginner-friendly opponent. Spots ~45% of 1-move single-face captures,
 * otherwise plays loosely across open vertices.
 */
function chooseEasyMove(graph, state) {
    const { vertexOwners, faceOwners, playerId, movesRemaining, rng = Math.random } = state;
    const faces = analyzeFaces(graph, vertexOwners, faceOwners, playerId);

    const oneMoveCaptures = [];
    for (const fa of faces) {
        if (fa.directMovesNeeded === 1 && fa.freeVerts.length === 1) {
            oneMoveCaptures.push(fa.freeVerts[0]);
        }
    }
    if (oneMoveCaptures.length > 0 && rng() < 0.45) {
        return oneMoveCaptures[Math.floor(rng() * oneMoveCaptures.length)];
    }

    if (rng() < 0.35) {
        const started = [];
        for (const fa of faces) {
            if (fa.myCount > 0 && fa.freeVerts.length > 0) {
                started.push(...fa.freeVerts);
            }
        }
        if (started.length > 0) {
            return started[Math.floor(rng() * started.length)];
        }
    }

    const available = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v)) available.push(v);
    }
    if (available.length > 0) {
        return available[Math.floor(rng() * available.length)];
    }

    // Easy AI rarely spots full-board takeover chains
    if (rng() < 0.4) {
        return findCriticalTakeover(graph, vertexOwners, faceOwners, playerId, movesRemaining, false);
    }
    return -1;
}

/**
 * Medium ("The Tactician"):
 * Fast, tactical intermediate opponent (zero-lag even on XXL maps).
 * - Takes immediate positive-EV 1-move captures (including multi-tile loops)
 * - Blocks 1-move opponent wins and multi-tile sweeps
 * - Balances expanding its own uncontested faces with contesting opponent fronts
 */
function chooseMediumMove(graph, state) {
    const { vertexOwners, faceOwners, mysteryBoxData, playerId, movesRemaining, players, scores, playerCount } = state;
    const winThreshold = Math.floor(graph.faceCount / playerCount) + 1;

    // 1. Immediate 1-move captures
    const closers = getOneMoveClosers(graph, vertexOwners, playerId);
    let bestCapV = -1;
    let bestCapScore = 0;
    const riskyCaptureVerts = new Set();

    for (let i = 0; i < closers.length; i++) {
        const v = closers[i];
        const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v]);
        if (sim.capturedFaces.length > 0) {
            const val = scoreCaptureResult(graph, sim, state);
            if (val < 30) riskyCaptureVerts.add(v);
            if (val > bestCapScore) {
                bestCapScore = val;
                bestCapV = v;
            }
        }
    }
    if (bestCapV !== -1 && bestCapScore >= 100000) {
        return bestCapV;
    }

    // 2. Block 1-move opponent win or >= 2-tile sweep / land-steal
    for (let p = 0; p < players.length; p++) {
        const oppId = players[p].id;
        if (oppId === playerId) continue;
        const oppScore = scores[oppId] || 0;
        const oppClosers = getOneMoveClosers(graph, vertexOwners, oppId);
        for (let i = 0; i < oppClosers.length; i++) {
            const v = oppClosers[i];
            const oppSim = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [v]);
            if (oppSim.capturedFaces.length === 0) continue;
            if (oppScore + oppSim.capturedFaces.length >= winThreshold || oppSim.capturedFaces.length >= 2 || oppSim.stolenFaces.length >= 1) {
                return v;
            }
        }
    }

    if (bestCapV !== -1 && bestCapScore >= 60) {
        return bestCapV;
    }

    // 3. Score empty vertices: balance completing our faces + contesting enemy build-ups + bridge cutting
    let bestV = -1;
    let bestS = -Infinity;

    for (let v = 0; v < graph.vertexCount; v++) {
        if (vertexOwners.has(v)) continue;
        if (riskyCaptureVerts.has(v)) continue;

        let dMine = 0;
        let dOpp = 0;
        const nbrs = graph.vertexNeighbors[v];
        for (let i = 0; i < nbrs.length; i++) {
            const o = vertexOwners.get(nbrs[i]);
            if (o === playerId) dMine++;
            else if (o !== undefined) dOpp++;
        }

        let s = 0;
        const adjFaces = graph.vertexToFaces[v];
        for (let i = 0; i < adjFaces.length; i++) {
            const fIdx = adjFaces[i];
            if (faceOwners.has(fIdx)) continue;

            const fvs = graph.faceVertices[fIdx];
            let myC = 0;
            let oppC = 0;
            for (let j = 0; j < fvs.length; j++) {
                const o = vertexOwners.get(fvs[j]);
                if (o === playerId) myC++;
                else if (o !== undefined) oppC++;
            }

            if (myC >= fvs.length - 2 && oppC === 0) s += 46;
            else if (myC > 0 && oppC === 0) s += 24 + myC * 7;
            else if (oppC >= fvs.length - 1 && myC === 0) s += 28;
            else if (myC === 0 && oppC === 0) s += 14;

            if (graph.faceIsPentagon[fIdx] && hasUnopenedBox(fIdx, mysteryBoxData)) {
                const { ownAdjacent } = countBombExposure(graph, fIdx, playerId, faceOwners);
                if (ownAdjacent === 0 && oppC === 0) s += 12;
                else if (ownAdjacent >= 2) s -= 45;
            }
        }

        s += dMine * 20 + dOpp * 18;
        if (dMine >= 2) s += 26;
        if (dOpp >= 2) s += 24;
        s += (state.rng || Math.random)() * 2;

        if (s > bestS) {
            bestS = s;
            bestV = v;
        }
    }

    if (bestV !== -1) return bestV;
    if (bestCapV !== -1) return bestCapV;

    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v)) return v;
    }
    return findCriticalTakeover(graph, vertexOwners, faceOwners, playerId, movesRemaining, true);
}

/**
 * Hard ("The Strategist"):
 * Combines exact tactical search + time-boxed Monte Carlo rollout evaluation:
 * 1. Exact 1-move immediate win & positive-EV capture check (with suicide-bomb guard)
 * 2. Exact 1-move opponent win & big-sweep blocking
 * 3. Direct 2-move steal-and-capture combos when completing an N-1 face immediately
 * 4. Time-boxed Flat Monte Carlo rollouts over the top tactical candidate vertices
 *    (naturally discovers long-horizon sphere-enclosure loops, percolation cutting,
 *    and optimal offensive/defensive balance across any map size!)
 */
function chooseHardMove(graph, state) {
    const { vertexOwners, faceOwners, mysteryBoxData, playerId, movesRemaining, players, scores, playerCount } = state;
    const winThreshold = Math.floor(graph.faceCount / playerCount) + 1;
    const myScore = scores[playerId] || 0;

    // -------------------------------------------------------------------------
    // 1. EXACT 1-MOVE CAPTURE CHECK + SUICIDE-BOMB GUARD
    // -------------------------------------------------------------------------
    const myClosers = getOneMoveClosers(graph, vertexOwners, playerId);
    let bestImmediateV = -1;
    let bestImmediateScore = -Infinity;
    let bestImmediateSim = null;
    const suicideBombVerts = new Set();

    for (let i = 0; i < myClosers.length; i++) {
        const v = myClosers[i];
        const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v]);
        if (sim.capturedFaces.length > 0) {
            const val = scoreCaptureResult(graph, sim, state);
            if (val < 40) suicideBombVerts.add(v);
            if (val > bestImmediateScore) {
                bestImmediateScore = val;
                bestImmediateV = v;
                bestImmediateSim = sim;
            }
        }
    }

    // Instant win -> take immediately!
    if (bestImmediateV !== -1 && bestImmediateSim && (myScore + bestImmediateSim.capturedFaces.length >= winThreshold)) {
        return bestImmediateV;
    }

    // -------------------------------------------------------------------------
    // 2. RING-BREAKER DEFENSE: 1-MOVE WINS, MULTI-TILE LOOPS, 2-MOVE LOOPS,
    //    AND VULNERABLE-BLOCKER BYPASSES (`TAKEOVER(myBlock) + PLACE(myBlock)`)!
    // -------------------------------------------------------------------------
    let urgentWinBlockV = -1;
    let bigSweepBlockV = -1;
    let bigSweepScore = 0;
    let ringBreakerStealV = -1;
    let ringBreakerScore = 0;
    const oppThreatSet = new Set();

    for (let p = 0; p < players.length; p++) {
        const oppId = players[p].id;
        if (oppId === playerId) continue;
        const oppScore = scores[oppId] || 0;

        // 2a. Opponent 1-move empty closers
        const oppClosers = getOneMoveClosers(graph, vertexOwners, oppId);
        for (let i = 0; i < oppClosers.length; i++) {
            const v = oppClosers[i];
            const oppSim = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [v]);
            if (oppSim.capturedFaces.length === 0) continue;
            oppThreatSet.add(v);
            if (oppScore + oppSim.capturedFaces.length >= winThreshold) {
                urgentWinBlockV = v;
            }
            if (oppSim.capturedFaces.length >= 2 || oppSim.stolenFaces.length >= 1) {
                const sw = oppSim.capturedFaces.length * 180 + oppSim.stolenFaces.length * 260;
                if (sw > bigSweepScore) {
                    bigSweepScore = sw;
                    bigSweepBlockV = v;
                }
            }
        }

        // 2b. CRITICAL ANTI-HUMAN CHECK: Can opponent STEAL one of OUR vulnerable pucks
        //     and immediately re-place there (2 moves) — or re-place + 1 empty gap (3 moves) —
        //     to close a >=3-tile ring or win?!
        const oppTwoDegEmpty = getOneMoveClosers(graph, vertexOwners, oppId);
        for (const [v, owner] of vertexOwners) {
            if (owner !== playerId) continue;
            if (isVertexProtected(graph, v, playerId, faceOwners)) continue;
            const oppDegV = countOwnedNeighbors(graph, v, oppId, vertexOwners);
            if (oppDegV < 1) continue;

            let triggered2Move = false;
            if (oppDegV >= 2) {
                const bypassSim = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [v]);
                const bypassWins = oppScore + bypassSim.capturedFaces.length >= winThreshold;
                if (bypassWins || bypassSim.capturedFaces.length >= 3 || bypassSim.stolenFaces.length >= 1) {
                    triggered2Move = true;
                    const breaker = findVulnerableRingBreaker(
                        graph, vertexOwners, faceOwners, oppId, [v],
                        bypassSim.capturedFaces.length, bypassSim.capturedFaces
                    );
                    if (breaker !== -1) {
                        const bScore = (bypassWins ? 60000 : 0) + bypassSim.capturedFaces.length * 200 + bypassSim.stolenFaces.length * 280;
                        if (bScore > ringBreakerScore) {
                            ringBreakerScore = bScore;
                            ringBreakerStealV = breaker;
                        }
                    }
                }
            }

            // 3-move repair check: TAKEOVER(v) + PLACE(v) + PLACE(e) -> plug empty gap `e`
            // ONLY when `v` and `e` together close a massive >=4-tile hollow ring or winning ring
            // (prevents defensive over-reaction or ping-pong on routine 1–3 tile positions).
            if (!triggered2Move) {
                const gapCandidates = new Set(oppTwoDegEmpty);
                for (const n of graph.vertexNeighbors[v]) {
                    if (!vertexOwners.has(n) && countOwnedNeighbors(graph, n, oppId, vertexOwners) >= 1) {
                        gapCandidates.add(n);
                    }
                }
                for (const e of gapCandidates) {
                    const sim3 = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [v, e]);
                    const wins3 = oppScore + sim3.capturedFaces.length >= winThreshold;
                    if (wins3 || sim3.capturedFaces.length >= 4) {
                        const soloE = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [e]).capturedFaces.length;
                        if (!wins3 && sim3.capturedFaces.length < soloE + 3) continue;
                        const sw3 = (wins3 ? 50000 : 0) + sim3.capturedFaces.length * 180 + sim3.stolenFaces.length * 240;
                        oppThreatSet.add(e);
                        if (sw3 > bigSweepScore) {
                            bigSweepScore = sw3;
                            bigSweepBlockV = e;
                        }
                    }
                }
            }
        }

        // 2c. Opponent 2-move global hollow-ring threat (>=3 tiles or win in 2 empty moves!)
        const oppTwo = findBestTwoMoveLoop(graph, vertexOwners, faceOwners, oppId, state, null, 110);
        if (oppTwo && (oppTwo.sim.capturedFaces.length >= 3 || oppTwo.sim.stolenFaces.length >= 1 || oppScore + oppTwo.sim.capturedFaces.length >= winThreshold)) {
            const oppWins2 = oppScore + oppTwo.sim.capturedFaces.length >= winThreshold;
            const sw2 = (oppWins2 ? 40000 : 0) + oppTwo.sim.capturedFaces.length * 170 + oppTwo.sim.stolenFaces.length * 250;
            oppThreatSet.add(oppTwo.v1);
            oppThreatSet.add(oppTwo.v2);

            // Pick the gap vertex that best helps us (or hurts them)
            const d1 = countOwnedNeighbors(graph, oppTwo.v1, playerId, vertexOwners) * 2 + countOwnedNeighbors(graph, oppTwo.v1, oppId, vertexOwners);
            const d2 = countOwnedNeighbors(graph, oppTwo.v2, playerId, vertexOwners) * 2 + countOwnedNeighbors(graph, oppTwo.v2, oppId, vertexOwners);
            const cutV = d1 >= d2 ? oppTwo.v1 : oppTwo.v2;

            if (sw2 > bigSweepScore) {
                bigSweepScore = sw2;
                bigSweepBlockV = cutV;
            }
        }
    }

    if (urgentWinBlockV !== -1) {
        return urgentWinBlockV;
    }

    // If opponent can bypass our vulnerable blocker next turn for a WIN or >=3-tile ring, shatter their wall!
    if (ringBreakerStealV !== -1 && (ringBreakerScore >= 60000 || (!bestImmediateSim || bestImmediateScore < ringBreakerScore * 0.95))) {
        return ringBreakerStealV;
    }

    // -------------------------------------------------------------------------
    // 3. OFFENSIVE MULTI-TILE COMBOS (2-MOVE EMPTY LOOPS & STEAL-TO-CLOSE LOOPS!)
    // -------------------------------------------------------------------------
    // 3a. Multi-tile immediate 1-move capture (>=2 tiles or land-steal) -> take right away!
    if (bestImmediateV !== -1 && bestImmediateSim && (bestImmediateSim.capturedFaces.length >= 2 || bestImmediateSim.stolenFaces.length >= 1) && bestImmediateScore >= 120) {
        if (bigSweepBlockV !== -1 && movesRemaining === 1 && bigSweepScore > bestImmediateScore * 1.4 && !suicideBombVerts.has(bigSweepBlockV)) {
            return bigSweepBlockV;
        }
        return bestImmediateV;
    }

    // 3b. Exact 2-move global multi-tile loop closure (>=3 tiles or win this turn!)
    if (movesRemaining >= 2) {
        const myTwo = findBestTwoMoveLoop(graph, vertexOwners, faceOwners, playerId, state, suicideBombVerts, 120);
        if (myTwo && (myTwo.sim.capturedFaces.length >= 3 || myTwo.sim.stolenFaces.length >= 1 || myScore + myTwo.sim.capturedFaces.length >= winThreshold)) {
            if (myTwo.score >= 380 && (!bestImmediateSim || myTwo.score > bestImmediateScore * 1.8)) {
                const a1 = countOwnedNeighbors(graph, myTwo.v1, playerId, vertexOwners);
                const a2 = countOwnedNeighbors(graph, myTwo.v2, playerId, vertexOwners);
                return a1 >= a2 ? myTwo.v1 : myTwo.v2;
            }
        }
    }

    // 3c. STEAL-TO-CLOSE MULTI-TILE LOOPS (gives Hard the human's killer T15/T17/T23 weapon!):
    //     Check EVERY vulnerable opponent puck `u` with deg_mine(u) >= 2 via exact flood-fill!
    const faces = analyzeFaces(graph, vertexOwners, faceOwners, playerId);
    const fillRatio = vertexOwners.size / graph.vertexCount;
    let myLandCount = 0;
    let myVertCount = 0;
    for (const o of faceOwners.values()) if (o === playerId) myLandCount++;
    for (const o of vertexOwners.values()) if (o === playerId) myVertCount++;
    const tightBoard = playerCount <= 2 ? (fillRatio >= 0.85 || myLandCount === 0) : fillRatio >= 0.85;

    if (movesRemaining >= 2) {
        let bestStealV = -1;
        let bestStealScore = 0;

        for (const [v, owner] of vertexOwners) {
            if (owner === playerId) continue;
            if (isVertexProtected(graph, v, owner, faceOwners)) continue;
            if (countOwnedNeighbors(graph, v, playerId, vertexOwners) < 2) continue;

            const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v]);
            if (sim.capturedFaces.length === 0) continue;

            const isWin = myScore + sim.capturedFaces.length >= winThreshold;
            const isMulti = sim.capturedFaces.length >= 2 || sim.stolenFaces.length >= 1;
            if (!isWin && !isMulti && !tightBoard) continue;

            // Verify post-steal value (excluding the +20 stolenPucks on `v` itself)
            const postStealVal = scoreCaptureResult(graph, sim, state) - 20;
            if (postStealVal >= 100 && postStealVal > bestStealScore) {
                bestStealScore = postStealVal;
                bestStealV = v;
            }
        }

        if (bestStealV !== -1 && (!bestImmediateSim || bestStealScore > bestImmediateScore * 1.15)) {
            return bestStealV;
        }
    }

    // Block imminent opponent multi-tile sweep (>=2 tiles, or 2-move >=3-tile hollow ring!)
    if (bigSweepBlockV !== -1 && bigSweepScore >= 340 && !suicideBombVerts.has(bigSweepBlockV)) {
        if (!bestImmediateSim || bestImmediateScore < bigSweepScore * 0.85) {
            return bigSweepBlockV;
        }
    }

    // Take clear safe positive-EV 1-tile captures!
    if (bestImmediateV !== -1 && bestImmediateScore >= 95) {
        return bestImmediateV;
    }

    // -------------------------------------------------------------------------
    // 4. CLEAN OPENING FIRST-TILE ANCHOR ONLY (myLandCount === 0 && myVerts < 5)
    //    Gets Hard onto the board by Turn 2–3 cleanly; after that, let MCTS shine!
    // -------------------------------------------------------------------------
    if (myLandCount === 0 && myVertCount < 5 && vertexOwners.size < graph.vertexCount * 0.4) {
        let openV = -1;
        let openBest = -Infinity;
        for (const fa of faces) {
            if (!fa.canDirectCapture || fa.vulnOppVerts.length > 0 || fa.freeVerts.length === 0) continue;
            const safeVerts = fa.freeVerts.filter(v => !suicideBombVerts.has(v));
            if (safeVerts.length === 0) continue;

            // Commit to the single closest uncontested pentagon (5 verts -> Turn 2 capture!)
            let p = (fa.isPentagon ? 55 : 20) + fa.myCount * 45 - fa.freeVerts.length * 10;
            for (const v of safeVerts) {
                const adjMine = countOwnedNeighbors(graph, v, playerId, vertexOwners);
                let adjOpp = 0;
                for (const n of graph.vertexNeighbors[v]) {
                    const o = vertexOwners.get(n);
                    if (o !== undefined && o !== playerId) adjOpp++;
                }
                const s = p + adjMine * 25 - adjOpp * 14 + (state.rng || Math.random)() * 1.0;
                if (s > openBest) {
                    openBest = s;
                    openV = v;
                }
            }
        }
        if (openV !== -1) return openV;
    }

    // -------------------------------------------------------------------------
    // 5. CANDIDATE SHORTLISTING + HIGH-PRECISION MONTE CARLO ROLLOUT SEARCH
    // -------------------------------------------------------------------------
    const empty = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v) && !suicideBombVerts.has(v)) {
            empty.push(v);
        }
    }

    if (empty.length === 0) {
        if (bestImmediateV !== -1) return bestImmediateV;
        for (let v = 0; v < graph.vertexCount; v++) {
            if (!vertexOwners.has(v)) return v;
        }
        return findCriticalTakeover(graph, vertexOwners, faceOwners, playerId, movesRemaining, true);
    }

    if (empty.length === 1) {
        return empty[0];
    }

    // Shortlist top tactical candidates (always includes Medium's top picks + bridge closers!)
    const maxCandidates = graph.vertexCount <= 100 ? 12 : (graph.vertexCount <= 220 ? 10 : 8);
    const prioritized = empty.map(v => {
        let dMine = 0;
        let dOpp = 0;
        const nbrs = graph.vertexNeighbors[v];
        for (let i = 0; i < nbrs.length; i++) {
            const o = vertexOwners.get(nbrs[i]);
            if (o === playerId) dMine++;
            else if (o !== undefined) dOpp++;
        }

        let prior = dMine * 20 + dOpp * 18 + (dMine >= 2 ? 28 : 0) + (dOpp >= 2 ? 26 : 0);
        if (oppThreatSet.has(v)) prior += 32;

        const adjFaces = graph.vertexToFaces[v];
        for (let i = 0; i < adjFaces.length; i++) {
            const fIdx = adjFaces[i];
            if (faceOwners.has(fIdx)) continue;
            const fvs = graph.faceVertices[fIdx];
            let myC = 0;
            let oppC = 0;
            for (let j = 0; j < fvs.length; j++) {
                const o = vertexOwners.get(fvs[j]);
                if (o === playerId) myC++;
                else if (o !== undefined) oppC++;
            }
            if (myC >= fvs.length - 2 && oppC === 0) prior += 44;
            else if (myC > 0 && oppC === 0) prior += 22 + myC * 7;
            else if (oppC >= fvs.length - 1 && myC === 0) prior += 28;
            else if (myC === 0 && oppC === 0) prior += 12;

            if (graph.faceIsPentagon[fIdx] && hasUnopenedBox(fIdx, mysteryBoxData)) {
                const { ownAdjacent } = countBombExposure(graph, fIdx, playerId, faceOwners);
                if (ownAdjacent === 0 && oppC === 0) prior += 14;
                else if (ownAdjacent >= 2) prior -= 40;
            }
        }

        prior += (state.rng || Math.random)() * 2;
        return { v, prior };
    }).sort((a, b) => b.prior - a.prior);

    const selected = prioritized.slice(0, Math.min(maxCandidates, prioritized.length));
    const candidates = selected.map(x => x.v);

    // Prepare typed-array snapshot once
    const baseV = new Int8Array(graph.vertexCount).fill(-1);
    for (const [k, val] of vertexOwners) baseV[k] = val;

    const baseF = new Int8Array(graph.faceCount).fill(-1);
    for (const [k, val] of faceOwners) baseF[k] = val;

    const baseM = new Uint8Array(graph.faceCount);
    for (let f = 0; f < graph.faceCount; f++) {
        if (graph.faceIsPentagon[f]) {
            baseM[f] = hasUnopenedBox(f, mysteryBoxData) ? 1 : 0;
        }
    }

    const baseScores = Int16Array.from(scores.length ? scores : new Array(playerCount).fill(0));
    const visited = new Uint8Array(graph.faceCount);
    const queue = new Int32Array(graph.faceCount);

    // High-precision adaptive rollout budget (~12-35ms per move on Small/Medium, bounded work)
    const rng = state.rng || Math.random;
    const rolloutsPerCand = graph.vertexCount <= 100 ? 36 : (graph.vertexCount <= 220 ? 18 : 8);
    const maxPlayoutSteps = Math.min(graph.vertexCount, 120);
    const defaultTurnMoves = Math.max(3, movesRemaining);
    const startTime = Date.now();
    const timeBudgetMs = Math.max(20, Math.min(100, state.budgetMs || 75));
    const useClockCutoff = !state.deterministic;

    const totals = new Float64Array(candidates.length);
    const counts = new Int32Array(candidates.length);

    for (let r = 0; r < rolloutsPerCand; r++) {
        if (useClockCutoff && r >= 6 && (Date.now() - startTime) > timeBudgetMs) break;

        for (let ci = 0; ci < candidates.length; ci++) {
            const cand = candidates[ci];
            const vo = baseV.slice();
            const fo = baseF.slice();
            const mb = baseM.slice();
            const sc = baseScores.slice();

            const res0 = applyRolloutMove(graph, vo, fo, mb, sc, playerId, cand, winThreshold, visited, queue, rng);
            if (res0.won) {
                totals[ci] += 140;
                counts[ci]++;
                continue;
            }

            const rem = [];
            for (let v = 0; v < graph.vertexCount; v++) {
                if (vo[v] === -1) rem.push(v);
            }
            for (let i = rem.length - 1; i > 0; i--) {
                const j = Math.floor(rng() * (i + 1));
                const tmp = rem[i];
                rem[i] = rem[j];
                rem[j] = tmp;
            }

            let cur = playerId;
            let ml = Math.max(0, movesRemaining - 1 + res0.bonus);
            let idx = 0;
            let winner = -1;

            for (let step = 0; step < maxPlayoutSteps && idx < rem.length; step++) {
                if (ml <= 0) {
                    cur = (cur + 1) % playerCount;
                    ml = defaultTurnMoves;
                }
                while (idx < rem.length && vo[rem[idx]] !== -1) idx++;
                if (idx >= rem.length) break;

                const mv = rem[idx++];
                const res = applyRolloutMove(graph, vo, fo, mb, sc, cur, mv, winThreshold, visited, queue, rng);
                ml = Math.max(0, ml - 1 + res.bonus);
                if (res.won) {
                    winner = cur;
                    break;
                }
            }

            // Simulate full-board takeover phase
            if (winner === -1) {
                for (let tk = 0; tk < 16; tk++) {
                    let acted = false;
                    for (let pOff = 0; pOff < playerCount && !acted; pOff++) {
                        const p = (cur + pOff) % playerCount;
                        for (let f = 0; f < graph.faceCount; f++) {
                            if (fo[f] !== -1) continue;
                            const fvs = graph.faceVertices[f];
                            let pCnt = 0;
                            let otherV = -1;
                            for (let m = 0; m < fvs.length; m++) {
                                if (vo[fvs[m]] === p) pCnt++;
                                else otherV = fvs[m];
                            }
                            if (pCnt === fvs.length - 1 && otherV !== -1) {
                                const oOwner = vo[otherV];
                                if (oOwner !== -1) {
                                    let prot = false;
                                    const adjF = graph.vertexToFaces[otherV];
                                    for (let a = 0; a < adjF.length; a++) {
                                        if (fo[adjF[a]] === oOwner) { prot = true; break; }
                                    }
                                    if (prot) continue;
                                }
                                const res = applyRolloutMove(graph, vo, fo, mb, sc, p, otherV, winThreshold, visited, queue, rng);
                                if (res.won) {
                                    winner = p;
                                }
                                cur = (p + 1) % playerCount;
                                acted = true;
                                break;
                            }
                        }
                    }
                    if (!acted || winner !== -1) break;
                }
            }

            let reward = 0;
            if (winner === playerId) {
                reward = 100;
            } else if (winner !== -1) {
                reward = -100;
            } else {
                const myFinal = sc[playerId];
                let bestOppFinal = 0;
                for (let p = 0; p < playerCount; p++) {
                    if (p !== playerId && sc[p] > bestOppFinal) bestOppFinal = sc[p];
                }
                const diff = myFinal - bestOppFinal;
                reward = diff * 5 + (diff > 0 ? 45 : diff < 0 ? -45 : 0);
            }

            totals[ci] += reward;
            counts[ci]++;
        }
    }

    // Light tactical tie-breaker only; let the 36-rollout MCTS drive global strategy!
    const priorBlend = 0.08;
    let bestIdx = 0;
    let bestCombined = -Infinity;
    for (let ci = 0; ci < candidates.length; ci++) {
        const avg = counts[ci] > 0 ? totals[ci] / counts[ci] : -Infinity;
        const combined = avg + selected[ci].prior * priorBlend;
        if (combined > bestCombined) {
            bestCombined = combined;
            bestIdx = ci;
        }
    }

    return candidates[bestIdx];
}

/**
 * Main entry point: choose the next vertex index to click (place or steal) for an AI player.
 */
export function chooseAIMove({
    connectivity,
    vertexOwners,
    faceOwners,
    mysteryBoxData = null,
    playerId,
    difficulty = 'medium',
    movesRemaining = 1,
    players = [],
    scores = [],
    rng = null,
    budgetMs = 75
}) {
    const graph = buildBoardGraph(connectivity);
    if (!graph) return -1;

    const state = {
        vertexOwners,
        faceOwners,
        mysteryBoxData,
        playerId,
        movesRemaining: Math.max(1, movesRemaining),
        players,
        scores,
        playerCount: players.length || scores.length || 2,
        rng: typeof rng === 'function' ? rng : Math.random,
        deterministic: typeof rng === 'function',
        budgetMs
    };

    if (difficulty === 'easy') {
        return chooseEasyMove(graph, state);
    }
    if (difficulty === 'medium') {
        return chooseMediumMove(graph, state);
    }
    return chooseHardMove(graph, state);
}
