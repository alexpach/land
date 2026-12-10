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
            for (let k = 0; k < tail; k++) {
                const fIdx = queue[k];
                const prevOwner = faceOwners.get(fIdx);
                if (prevOwner !== playerId) {
                    capturedFaces.push(fIdx);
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
        }
    }

    return {
        capturedFaces,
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

        const bonusEV = 85;
        const bombLossEV = 35 + ownAdjacent * 115;
        const bombCollateralEV = oppAdjacent * 80;
        score += bonusEV + bombCollateralEV - bombLossEV;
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
function applyRolloutMove(graph, vo, fo, mb, scores, playerId, v, winT, visited, queue) {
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
                        if (Math.random() < 0.25) {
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
                        } else {
                            bonusMoves += Math.floor(Math.random() * 3) + 1;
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
    const { vertexOwners, faceOwners, playerId, movesRemaining } = state;
    const faces = analyzeFaces(graph, vertexOwners, faceOwners, playerId);

    const oneMoveCaptures = [];
    for (const fa of faces) {
        if (fa.directMovesNeeded === 1 && fa.freeVerts.length === 1) {
            oneMoveCaptures.push(fa.freeVerts[0]);
        }
    }
    if (oneMoveCaptures.length > 0 && Math.random() < 0.45) {
        return oneMoveCaptures[Math.floor(Math.random() * oneMoveCaptures.length)];
    }

    if (Math.random() < 0.35) {
        const started = [];
        for (const fa of faces) {
            if (fa.myCount > 0 && fa.freeVerts.length > 0) {
                started.push(...fa.freeVerts);
            }
        }
        if (started.length > 0) {
            return started[Math.floor(Math.random() * started.length)];
        }
    }

    const available = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v)) available.push(v);
    }
    if (available.length > 0) {
        return available[Math.floor(Math.random() * available.length)];
    }

    // Easy AI rarely spots full-board takeover chains
    if (Math.random() < 0.4) {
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
        s += Math.random() * 2;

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
    // 2. EMERGENCY 1-MOVE OPPONENT WIN BLOCK
    // -------------------------------------------------------------------------
    let urgentWinBlockV = -1;
    const oppThreatSet = new Set();

    for (let p = 0; p < players.length; p++) {
        const oppId = players[p].id;
        if (oppId === playerId) continue;
        const oppScore = scores[oppId] || 0;
        const oppClosers = getOneMoveClosers(graph, vertexOwners, oppId);

        for (let i = 0; i < oppClosers.length; i++) {
            const v = oppClosers[i];
            const oppSim = simulateCaptures(graph, vertexOwners, faceOwners, oppId, [v]);
            if (oppSim.capturedFaces.length === 0) continue;
            oppThreatSet.add(v);
            if (oppScore + oppSim.capturedFaces.length >= winThreshold) {
                urgentWinBlockV = v;
            }
        }
    }

    if (urgentWinBlockV !== -1) {
        return urgentWinBlockV;
    }

    // Take clear safe positive-EV captures immediately (fast & avoids bomb traps!)
    if (bestImmediateV !== -1 && bestImmediateScore >= 120) {
        return bestImmediateV;
    }

    // -------------------------------------------------------------------------
    // 3. DIRECT 2-MOVE STEAL-AND-CAPTURE COMBO (N-1 OWNED, 1 VULNERABLE BLOCKER)
    // -------------------------------------------------------------------------
    const faces = analyzeFaces(graph, vertexOwners, faceOwners, playerId);
    if (movesRemaining >= 2) {
        let bestStealV = -1;
        let bestStealScore = 0;
        for (const fa of faces) {
            if (!fa.canDirectCapture || fa.vulnOppVerts.length !== 1 || fa.freeVerts.length > 0) continue;
            const blockerV = fa.vulnOppVerts[0].v;
            const sim = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [blockerV]);
            const val = scoreCaptureResult(graph, sim, state);
            if (val >= 120 && val > bestStealScore) {
                bestStealScore = val;
                bestStealV = blockerV;
            }
        }
        if (bestStealV !== -1) {
            return bestStealV;
        }
    }

    // -------------------------------------------------------------------------
    // 4. CANDIDATE SHORTLISTING + TIME-BOXED MONTE CARLO ROLLOUT SEARCH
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

    // Rank empty vertices with fast tactical prior to select the top K candidates for rollout
    const maxCandidates = graph.vertexCount <= 100 ? 14 : (graph.vertexCount <= 220 ? 10 : 8);
    const prioritized = empty.map(v => {
        let dMine = 0;
        let dOpp = 0;
        const nbrs = graph.vertexNeighbors[v];
        for (let i = 0; i < nbrs.length; i++) {
            const o = vertexOwners.get(nbrs[i]);
            if (o === playerId) dMine++;
            else if (o !== undefined) dOpp++;
        }

        let prior = (dMine >= 2 ? 42 : dMine * 14) + (dOpp >= 2 ? 40 : dOpp * 12);
        if (oppThreatSet.has(v)) prior += 35;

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
            if (oppC >= fvs.length - 2 && myC === 0) prior += 26;
            else if (myC >= fvs.length - 2 && oppC === 0) prior += 24;
            else if (myC > 0 && oppC === 0) prior += 10;
            else if (oppC > 0 && myC === 0) prior += 8;
        }

        prior += Math.random() * 5;
        return { v, prior };
    }).sort((a, b) => b.prior - a.prior);

    const candidates = prioritized.slice(0, Math.min(maxCandidates, prioritized.length)).map(x => x.v);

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

    // Adaptive rollout budget (keeps every move crisp & under ~30ms even on Large/XXL maps!)
    const rolloutsPerCand = graph.vertexCount <= 100 ? 12 : (graph.vertexCount <= 220 ? 8 : 5);
    const maxPlayoutSteps = Math.min(graph.vertexCount, 120);
    const defaultTurnMoves = Math.max(3, movesRemaining);
    const startTime = Date.now();
    const timeBudgetMs = 45;

    const totals = new Float64Array(candidates.length);
    const counts = new Int32Array(candidates.length);

    // Round-robin rollouts so every candidate gets equal samples even if time budget triggers
    for (let r = 0; r < rolloutsPerCand; r++) {
        if (r >= 3 && (Date.now() - startTime) > timeBudgetMs) break;

        for (let ci = 0; ci < candidates.length; ci++) {
            const cand = candidates[ci];
            const vo = baseV.slice();
            const fo = baseF.slice();
            const mb = baseM.slice();
            const sc = baseScores.slice();

            const res0 = applyRolloutMove(graph, vo, fo, mb, sc, playerId, cand, winThreshold, visited, queue);
            if (res0.won) {
                totals[ci] += 120;
                counts[ci]++;
                continue;
            }

            // Collect remaining empty vertices and shuffle
            const rem = [];
            for (let v = 0; v < graph.vertexCount; v++) {
                if (vo[v] === -1) rem.push(v);
            }
            for (let i = rem.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = rem[i];
                rem[i] = rem[j];
                rem[j] = tmp;
            }

            let cur = playerId;
            let ml = movesRemaining - 1 + res0.bonus;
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
                const res = applyRolloutMove(graph, vo, fo, mb, sc, cur, mv, winThreshold, visited, queue);
                ml = ml - 1 + res.bonus;
                if (res.won) {
                    winner = cur;
                    break;
                }
            }

            // Simulate fast full-board takeover phase (mirrors canAnyPlayerCompleteLand)
            // so MCTS accurately values real protected territory over fake vulnerable single-puck blocks!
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
                                    // Check if oOwner is protected on otherV
                                    let prot = false;
                                    const adjF = graph.vertexToFaces[otherV];
                                    for (let a = 0; a < adjF.length; a++) {
                                        if (fo[adjF[a]] === oOwner) { prot = true; break; }
                                    }
                                    if (prot) continue;
                                }
                                const res = applyRolloutMove(graph, vo, fo, mb, sc, p, otherV, winThreshold, visited, queue);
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

    let bestIdx = 0;
    let bestAvg = -Infinity;
    for (let ci = 0; ci < candidates.length; ci++) {
        const avg = counts[ci] > 0 ? totals[ci] / counts[ci] : -Infinity;
        if (avg > bestAvg) {
            bestAvg = avg;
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
    scores = []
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
        playerCount: players.length || scores.length || 2
    };

    if (difficulty === 'easy') {
        return chooseEasyMove(graph, state);
    }
    if (difficulty === 'medium') {
        return chooseMediumMove(graph, state);
    }
    return chooseHardMove(graph, state);
}
