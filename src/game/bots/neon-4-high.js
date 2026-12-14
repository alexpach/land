import { PRESENT_ODDS, presentValue, rollMysteryBoxReward } from '../Presents.js';
import { canPass, closingMove } from '../GameEngine.js';
import { torpedoHits, torpedoRoutes } from '../World.js';
/**
 * Neon 4 High - Autonomous Strategic Bot for The Game of Land.
 *
 * Architecture:
 *  1. Cached flat-array Goldberg polyhedron graph (WeakMap per connectivity).
 *  2. Exact typed-array flood-fill capture engine with permanent fallout
 *     (smallest-component-first ordering, majority-win cutoff, Mystery Box EV).
 *  3. Exact Tactical Layer:
 *     - 1/2/3-move forced win solver (empty placements + takeover-to-close)
 *     - Urgent defense: 1-move wins, vulnerable-blocker ring-shatter (2-move
 *       and 3-move opponent bypass counters), and 1/2-move multi-tile blocks
 *     - High-EV offense: safe multi-tile captures, exact 2-move global loops,
 *       and steal-to-close multi-tile combos
 *     - Suicide-bomb avoidance on unopened pentagons bordering >= 2 own tiles
 *  4. Fixed-Budget PUCT (UCB1 + Tactical Prior) Monte Carlo Search with
 *     Smart Local-Frontier Playouts (preferring cycle closers and connected
 *     arc growth, simulating Mystery Boxes + full-board takeover endgames).
 *
 * Strictly synchronous, read-only on live state, 100% deterministic under
 * `context.rng` with fixed iteration counts (no clock-dependent branching),
 * and well within the 100 ms decision budget across Small through XXL maps.
 */

const graphCache = new WeakMap();
const scratchCache = new WeakMap();

function getGraph(connectivity) {
    if (!connectivity || !connectivity.faces || !connectivity.vertices) return null;
    if (graphCache.has(connectivity)) return graphCache.get(connectivity);

    const faces = connectivity.faces;
    const faceCount = faces.length;
    const vertexCount = connectivity.vertices.length;

    const faceVertices = new Array(faceCount);
    const faceIsPentagon = new Uint8Array(faceCount);
    const vToF = Array.from({ length: vertexCount }, () => []);
    const vNbrSets = Array.from({ length: vertexCount }, () => new Set());
    const edgeToFaces = new Map();

    for (let f = 0; f < faceCount; f++) {
        const idx = faces[f].indices;
        const len = idx.length;
        faceVertices[f] = Int32Array.from(idx);
        faceIsPentagon[f] = (faces[f].type === 'pentagon' || len === 5) ? 1 : 0;

        for (let i = 0; i < len; i++) {
            const u = idx[i];
            const v = idx[(i + 1) % len];
            vToF[u].push(f);
            vNbrSets[u].add(v);
            vNbrSets[v].add(u);

            const lo = u < v ? u : v;
            const hi = u < v ? v : u;
            const key = lo * 10000 + hi;
            let pair = edgeToFaces.get(key);
            if (!pair) {
                pair = [f, -1, lo, hi];
                edgeToFaces.set(key, pair);
            } else {
                pair[1] = f;
            }
        }
    }

    const vertexToFaces = vToF.map(arr => Int32Array.from(arr));
    const vertexNeighbors = vNbrSets.map(s => Int32Array.from(s));
    const faceNeighbors = Array.from({ length: faceCount }, () => []);

    for (const [f1, f2, v1, v2] of edgeToFaces.values()) {
        if (f2 !== -1) {
            faceNeighbors[f1].push({ neighbor: f2, v1, v2 });
            faceNeighbors[f2].push({ neighbor: f1, v1, v2 });
        }
    }

    const graph = {
        faceCount,
        vertexCount,
        faceVertices,
        faceIsPentagon,
        vertexToFaces,
        vertexNeighbors,
        faceNeighbors
    };
    graphCache.set(connectivity, graph);
    return graph;
}

function getScratch(graph) {
    let sc = scratchCache.get(graph);
    if (!sc) {
        sc = {
            visited: new Uint8Array(graph.faceCount),
            queue: new Int32Array(graph.faceCount),
            compStarts: new Int32Array(graph.faceCount),
            compSizes: new Int32Array(graph.faceCount),
            compPhysSizes: new Int32Array(graph.faceCount),
            compOrder: new Int32Array(graph.faceCount),
            compFacesBuf: new Int32Array(graph.faceCount),
            remBuf: new Int32Array(graph.vertexCount),
            affBuf: new Uint8Array(graph.faceCount)
        };
        scratchCache.set(graph, sc);
    }
    return sc;
}

function isProtectedArr(graph, v, owner, fo) {
    const adj = graph.vertexToFaces[v];
    for (let i = 0; i < adj.length; i++) {
        if (fo[adj[i]] === owner) return true;
    }
    return false;
}

function countNbrOwnerArr(graph, v, owner, vo) {
    const nbrs = graph.vertexNeighbors[v];
    let c = 0;
    for (let i = 0; i < nbrs.length; i++) {
        if (vo[nbrs[i]] === owner) c++;
    }
    return c;
}

function countBombExposureArr(graph, pentIdx, playerId, fo) {
    let ownAdj = 0;
    let oppAdj = 0;
    const fNbrs = graph.faceNeighbors[pentIdx];
    for (let i = 0; i < fNbrs.length; i++) {
        const o = fo[fNbrs[i].neighbor];
        if (o === playerId) ownAdj++;
        else if (o !== -1) oppAdj++;
    }
    return { ownAdj, oppAdj };
}

/**
 * Expected value (in tile-score points, 100 = 1 normal tile) of capturing a set of faces.
 */
function scoreCaptureEV(graph, res, playerId, fo, scores, winThreshold) {
    if (!res || res.captured === 0) return -9999;
    if (res.won) return 100000;

    let ev = res.captured * 115 + res.stolen * 135 + (res.stolenSilos || 0) * 320;
    for (let i = 0; i < res.openedPentagons.length; i++) {
        const pIdx = res.openedPentagons[i];
        const { ownAdj, oppAdj } = countBombExposureArr(graph, pIdx, playerId, fo);
        const upside = presentValue(50, 110, 65);
        const bombLoss = (1 + ownAdj * 1.15 - oppAdj * 0.7) * 110;
        const downside = PRESENT_ODDS.BOMB * Math.max(0, bombLoss);
        ev += upside - downside;
        if (ownAdj >= 2 && oppAdj === 0) {
            ev -= ownAdj * 85;
            if ((scores[playerId] || 0) >= winThreshold - 5) ev -= 80;
        }
    }
    return ev;
}

/**
 * Exact typed-array capture probe (does NOT mutate caller's arrays).
 * Matches v1.2.0 smallest-component-first ordering and majority-win cutoff.
 */
function probeCapture(graph, baseV, baseF, baseM, baseScores, playerId, extraVerts, winThreshold, scratch, falloutArr, silosArr) {
    const vo = baseV.slice();
    const fo = baseF.slice();
    const mb = baseM.slice();
    const sc = baseScores.slice();

    let totalCap = 0;
    let totalStolen = 0;
    let totalStolenSilos = 0;
    const openedPentagons = [];
    const capturedList = [];
    let won = false;

    const { faceCount, faceNeighbors, faceVertices, faceIsPentagon } = graph;
    const { visited, queue, compStarts, compSizes, compPhysSizes, compOrder, compFacesBuf } = scratch;
    const halfFaces = faceCount / 2;

    for (let ei = 0; ei < extraVerts.length; ei++) {
        const v = extraVerts[ei];
        vo[v] = playerId;
        if (countNbrOwnerArr(graph, v, playerId, vo) < 2) continue;

        visited.fill(0);
        let numComps = 0;
        let bufPos = 0;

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
                    const ed = edges[e];
                    if (visited[ed.neighbor]) continue;
                    if (vo[ed.v1] === playerId && vo[ed.v2] === playerId) continue;
                    visited[ed.neighbor] = 1;
                    queue[tail++] = ed.neighbor;
                }
            }

            if (tail < halfFaces) {
                const start = bufPos;
                let newlyOwned = 0;
                for (let k = 0; k < tail; k++) {
                    const fIdx = queue[k];
                    if (fo[fIdx] !== playerId && !falloutArr[fIdx]) {
                        compFacesBuf[bufPos++] = fIdx;
                        newlyOwned++;
                    }
                }
                if (newlyOwned > 0) {
                    compStarts[numComps] = start;
                    compSizes[numComps] = newlyOwned;
                    compPhysSizes[numComps] = tail;
                    compOrder[numComps] = numComps;
                    numComps++;
                }
            }
        }

        for (let i = 1; i < numComps; i++) {
            const key = compOrder[i];
            const ks = compPhysSizes[key];
            let j = i - 1;
            while (j >= 0 && compPhysSizes[compOrder[j]] > ks) {
                compOrder[j + 1] = compOrder[j];
                j--;
            }
            compOrder[j + 1] = key;
        }

        for (let ci = 0; ci < numComps; ci++) {
            const idx = compOrder[ci];
            const start = compStarts[idx];
            const len = compSizes[idx];
            for (let k = 0; k < len; k++) {
                const fIdx = compFacesBuf[start + k];
                const prev = fo[fIdx];
                if (prev === playerId || falloutArr[fIdx]) continue;
                if (prev !== -1) {
                    sc[prev]--;
                    totalStolen++;
                    if (silosArr && silosArr[fIdx]) totalStolenSilos++;
                }
                sc[playerId]++;
                totalCap++;
                fo[fIdx] = playerId;
                capturedList.push(fIdx);
                const fvs = faceVertices[fIdx];
                for (let m = 0; m < fvs.length; m++) vo[fvs[m]] = playerId;
                if (faceIsPentagon[fIdx] && mb[fIdx]) {
                    mb[fIdx] = 0;
                    openedPentagons.push(fIdx);
                }
            }
            if (sc[playerId] >= winThreshold) {
                won = true;
                break;
            }
        }
        if (won) break;
    }

    return { captured: totalCap, stolen: totalStolen, stolenSilos: totalStolenSilos, openedPentagons, capturedList, won, vo, fo };
}

/**
 * Find the best 2-move global empty loop closure for `targetPlayer`.
 */
function findBestTwoMoveLoop(graph, vo, fo, mb, scores, targetPlayer, winThreshold, suicideSet, scratch, falloutArr, silosArr, maxPairs = 140) {
    const vc = graph.vertexCount;
    const d2 = [];
    const d1 = [];
    for (let v = 0; v < vc; v++) {
        if (vo[v] !== -1) continue;
        if (suicideSet && suicideSet.has(v)) continue;
        const d = countNbrOwnerArr(graph, v, targetPlayer, vo);
        if (d >= 2) d2.push(v);
        else if (d === 1) d1.push(v);
    }

    let best = null;
    let checks = 0;

    // 1. Pairs of deg>=2 empty vertices
    for (let i = 0; i < d2.length && checks < maxPairs; i++) {
        for (let j = i + 1; j < d2.length && checks < maxPairs; j++) {
            checks++;
            const v1 = d2[i];
            const v2 = d2[j];
            const res = probeCapture(graph, vo, fo, mb, scores, targetPlayer, [v1, v2], winThreshold, scratch, falloutArr, silosArr);
            if (res.captured >= 2 || res.stolen >= 1 || res.won) {
                const ev = scoreCaptureEV(graph, res, targetPlayer, fo, scores, winThreshold);
                if (!best || ev > best.ev) {
                    best = { v1, v2, res, ev };
                }
            }
        }
    }

    // 2. Adjacent empty pairs (deg>=1 each) - closes 2-gap rings & bays
    for (let i = 0; i < d1.length && checks < maxPairs; i++) {
        const v1 = d1[i];
        const nbrs = graph.vertexNeighbors[v1];
        for (let k = 0; k < nbrs.length && checks < maxPairs; k++) {
            const v2 = nbrs[k];
            if (v2 <= v1 || vo[v2] !== -1) continue;
            if (suicideSet && suicideSet.has(v2)) continue;
            if (countNbrOwnerArr(graph, v2, targetPlayer, vo) < 1) continue;
            checks++;
            const res = probeCapture(graph, vo, fo, mb, scores, targetPlayer, [v1, v2], winThreshold, scratch, falloutArr, silosArr);
            if (res.captured >= 2 || res.stolen >= 1 || res.won) {
                const ev = scoreCaptureEV(graph, res, targetPlayer, fo, scores, winThreshold);
                if (!best || ev > best.ev) {
                    best = { v1, v2, res, ev };
                }
            }
        }
    }

    return best;
}

/**
 * Find a 3-move connected empty bridge (v1-v2-v3) that wins this turn or
 * closes a massive >=4-tile hollow ring / bay.
 */
function findBestThreeMoveLoop(graph, vo, fo, mb, scores, targetPlayer, winThreshold, suicideSet, scratch, falloutArr, silosArr, maxChecks = 90) {
    const vc = graph.vertexCount;
    const anchors = [];
    for (let v = 0; v < vc; v++) {
        if (vo[v] !== -1) continue;
        if (suicideSet && suicideSet.has(v)) continue;
        if (countNbrOwnerArr(graph, v, targetPlayer, vo) >= 1) {
            anchors.push(v);
        }
    }

    let best = null;
    let checks = 0;
    const seen = new Set();

    for (let i = 0; i < anchors.length && checks < maxChecks; i++) {
        const v1 = anchors[i];
        const n1 = graph.vertexNeighbors[v1];
        for (let a = 0; a < n1.length && checks < maxChecks; a++) {
            const v2 = n1[a];
            if (vo[v2] !== -1) continue;
            if (suicideSet && suicideSet.has(v2)) continue;
            const n2 = graph.vertexNeighbors[v2];
            for (let b = 0; b < n2.length && checks < maxChecks; b++) {
                const v3 = n2[b];
                if (v3 === v1 || vo[v3] !== -1) continue;
                if (suicideSet && suicideSet.has(v3)) continue;
                if (countNbrOwnerArr(graph, v3, targetPlayer, vo) < 1) continue;

                // Canonical triple key to avoid duplicate probes
                let x = v1, y = v2, z = v3;
                if (x > y) { const t = x; x = y; y = t; }
                if (y > z) { const t = y; y = z; z = t; }
                if (x > y) { const t = x; x = y; y = t; }
                const key = (x * 1000 + y) * 1000 + z;
                if (seen.has(key)) continue;
                seen.add(key);

                checks++;
                const res = probeCapture(graph, vo, fo, mb, scores, targetPlayer, [v1, v2, v3], winThreshold, scratch, falloutArr, silosArr);
                if (res.won || res.captured >= 4 || (res.captured >= 3 && res.stolen >= 1) || res.stolenSilos >= 1) {
                    const ev = scoreCaptureEV(graph, res, targetPlayer, fo, scores, winThreshold);
                    if (!best || ev > best.ev) {
                        best = { v1, v2, v3, res, ev };
                    }
                }
            }
        }
    }

    return best;
}

/**
 * Find a vulnerable opponent wall puck whose removal breaks an opponent's
 * threatened multi-tile enclosure (used when our own blocker is vulnerable).
 */
function findRingWallBreaker(graph, vo, fo, mb, scores, oppId, bypassVerts, origCapCount, capturedFaces, winThreshold, scratch, falloutArr, silosArr) {
    const candidates = new Set();
    for (let i = 0; i < capturedFaces.length; i++) {
        const fvs = graph.faceVertices[capturedFaces[i]];
        for (let k = 0; k < fvs.length; k++) {
            const u = fvs[k];
            if (vo[u] === oppId && !isProtectedArr(graph, u, oppId, fo)) {
                candidates.add(u);
            }
        }
    }
    for (let i = 0; i < bypassVerts.length; i++) {
        const nbrs = graph.vertexNeighbors[bypassVerts[i]];
        for (let k = 0; k < nbrs.length; k++) {
            const u = nbrs[k];
            if (vo[u] === oppId && !isProtectedArr(graph, u, oppId, fo)) {
                candidates.add(u);
            }
        }
    }

    let bestU = -1;
    let bestDrop = 0;
    for (const u of candidates) {
        const voTest = vo.slice();
        voTest[u] = -1;
        const after = probeCapture(graph, voTest, fo, mb, scores, oppId, bypassVerts, winThreshold, scratch, falloutArr, silosArr);
        const drop = origCapCount - after.captured;
        if (drop > bestDrop) {
            bestDrop = drop;
            bestU = u;
        }
    }
    return bestU;
}

/**
 * Fast in-place rollout move applicator for PUCT playouts.
 * Models exact enclosure captures, majority-win cutoff, and all 5 Mystery Box outcomes.
 */
function applyRolloutMove(graph, vo, fo, mb, sc, playerId, v, winThreshold, scratch, rng, falloutArr) {
    vo[v] = playerId;
    if (countNbrOwnerArr(graph, v, playerId, vo) < 2) {
        return { bonus: 0, won: false };
    }

    const { faceCount, faceNeighbors, faceVertices, faceIsPentagon, vertexToFaces } = graph;
    const { visited, queue, compStarts, compSizes, compPhysSizes, compOrder, compFacesBuf, affBuf } = scratch;
    visited.fill(0);
    const halfFaces = faceCount / 2;
    let numComps = 0;
    let bufPos = 0;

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
                const ed = edges[e];
                if (visited[ed.neighbor]) continue;
                if (vo[ed.v1] === playerId && vo[ed.v2] === playerId) continue;
                visited[ed.neighbor] = 1;
                queue[tail++] = ed.neighbor;
            }
        }

        if (tail < halfFaces) {
            const start = bufPos;
            let newlyOwned = 0;
            for (let k = 0; k < tail; k++) {
                const fIdx = queue[k];
                if (fo[fIdx] !== playerId && !falloutArr[fIdx]) {
                    compFacesBuf[bufPos++] = fIdx;
                    newlyOwned++;
                }
            }
            if (newlyOwned > 0) {
                compStarts[numComps] = start;
                compSizes[numComps] = newlyOwned;
                compPhysSizes[numComps] = tail;
                compOrder[numComps] = numComps;
                numComps++;
            }
        }
    }

    for (let i = 1; i < numComps; i++) {
        const key = compOrder[i];
        const ks = compPhysSizes[key];
        let j = i - 1;
        while (j >= 0 && compPhysSizes[compOrder[j]] > ks) {
            compOrder[j + 1] = compOrder[j];
            j--;
        }
        compOrder[j + 1] = key;
    }

    let bonusMoves = 0;
    for (let ci = 0; ci < numComps; ci++) {
        const idx = compOrder[ci];
        const start = compStarts[idx];
        const len = compSizes[idx];

        for (let k = 0; k < len; k++) {
            const fIdx = compFacesBuf[start + k];
            const prev = fo[fIdx];
            if (prev === playerId || falloutArr[fIdx]) continue;

            if (prev !== -1) sc[prev]--;
            sc[playerId]++;
            fo[fIdx] = playerId;

            const fvs = faceVertices[fIdx];
            for (let m = 0; m < fvs.length; m++) vo[fvs[m]] = playerId;

            if (faceIsPentagon[fIdx] && mb[fIdx]) {
                mb[fIdx] = 0;
                const reward = rollMysteryBoxReward({ rng });
                bonusMoves += reward.moveDelta;
                if (reward.type === 'BOMB') {
                    affBuf.fill(0);
                    affBuf[fIdx] = 1;
                    for (let m = 0; m < fvs.length; m++) {
                        const fv = fvs[m];
                        if (vo[fv] !== -1) {
                            vo[fv] = -1;
                            const adj = vertexToFaces[fv];
                            for (let a = 0; a < adj.length; a++) affBuf[adj[a]] = 1;
                        }
                    }
                    for (let af = 0; af < faceCount; af++) {
                        if (affBuf[af] && fo[af] !== -1) {
                            sc[fo[af]]--;
                            fo[af] = -1;
                        }
                    }
                } // Silo and torpedo value is included in capture scoring.
            }
        }

        if (sc[playerId] >= winThreshold) {
            return { bonus: bonusMoves, won: true };
        }
    }

    return { bonus: bonusMoves, won: false };
}

/**
 * Pick the smartest full-board takeover when 0 empty vertices remain.
 * Never returns -1 if any stealable vertex exists (strict model legality).
 */
function pickFullBoardTakeover(graph, vo, fo, mb, scores, playerId, movesRemaining, winThreshold, allStealable, scratch, rng, falloutArr, silosArr) {
    // If >= 2 moves left, check for immediate steal-and-capture (preferring win / multi-tile)
    if (movesRemaining >= 2) {
        let bestV = -1;
        let bestEV = -Infinity;
        for (let i = 0; i < allStealable.length; i++) {
            const v = allStealable[i];
            if (countNbrOwnerArr(graph, v, playerId, vo) < 2) continue;
            const res = probeCapture(graph, vo, fo, mb, scores, playerId, [v], winThreshold, scratch, falloutArr, silosArr);
            if (res.captured > 0) {
                const ev = scoreCaptureEV(graph, res, playerId, fo, scores, winThreshold);
                if (ev > bestEV) {
                    bestEV = ev;
                    bestV = v;
                }
            }
        }
        if (bestV !== -1) return bestV;
    }

    // Otherwise pick a vulnerable opponent puck that disrupts the opponent's strongest threat
    // while minimizing the chance of giving the opponent a free recapture next turn
    // (seeded noise breaks deterministic two-vertex oscillation on deadlocked full boards)
    let bestV = allStealable[0];
    let bestScore = -Infinity;
    for (let i = 0; i < allStealable.length; i++) {
        const v = allStealable[i];
        const owner = vo[v];
        const dMine = countNbrOwnerArr(graph, v, playerId, vo);
        const dOpp = countNbrOwnerArr(graph, v, owner, vo);
        let s = dMine * 10 + rng() * 14;
        if (movesRemaining === 1) {
            s -= dOpp >= 2 ? 45 : dOpp * 8;
        } else {
            s += dOpp * 5;
        }
        const adj = graph.vertexToFaces[v];
        for (let k = 0; k < adj.length; k++) {
            const f = adj[k];
            if (fo[f] !== -1 || falloutArr[f]) continue;
            const fvs = graph.faceVertices[f];
            let mc = 0, oc = 0;
            for (let m = 0; m < fvs.length; m++) {
                if (vo[fvs[m]] === playerId) mc++;
                else if (vo[fvs[m]] === owner) oc++;
            }
            if (mc === fvs.length - 1) s += movesRemaining >= 2 ? 85 : -25;
            if (oc === fvs.length - 1) s += 35;
        }
        if (s > bestScore) {
            bestScore = s;
            bestV = v;
        }
    }
    return bestV;
}

/**
 * Evaluate tactical nuke and torpedo launches using exact board state and
 * threat context. Returns a launch action or null if no launch is worthwhile.
 */
function pickTacticalStrike(context, graph, vo, fo, mb, sc, playerId, remMoves, winThreshold, falloutCount, falloutArr, silosArr, fullBoard, urgentOppWin, bigThreatFaces, scratch) {
    const { silos, players } = context;
    if (!silos) return null;
    const fc = graph.faceCount;
    const playerCount = Math.max(2, players.length || sc.length || 2);
    const valPuck = v => vo[v] === -1 ? 0 : (vo[v] === playerId ? -1.6 : 1);

    let best = null;
    let bestValue = fullBoard ? 0 : 2.5;

    // 1. Loaded Silo (Nuke) evaluation
    let source = -1;
    for (const f of silos) {
        if (f >= 0 && f < fc && fo[f] === playerId) {
            source = f;
            break;
        }
    }
    if (source !== -1) {
        const nextGoal = Math.floor((fc - falloutCount - 1) / playerCount) + 1;
        for (let f = 0; f < fc; f++) {
            const owner = fo[f];
            if (owner === playerId || falloutArr[f]) continue;
            // Never lower the goal if doing so immediately hands a rival the win
            let rivalWins = false;
            for (let p = 0; p < playerCount; p++) {
                if (p === playerId) continue;
                const adjScore = sc[p] - (p === owner ? 1 : 0);
                if (adjScore >= nextGoal) {
                    rivalWins = true;
                    break;
                }
            }
            if (rivalWins) continue;

            // Immediate win via goal reduction!
            if (sc[playerId] >= nextGoal) {
                return { type: 'nuke', source, target: f };
            }

            const territory = owner === -1 ? 0 : 3 + sc[owner] / fc + (silosArr[f] ? 5 : 0);
            const fvs = graph.faceVertices[f];
            let score = territory;
            let enemyPucks = 0;
            for (let k = 0; k < fvs.length; k++) {
                const v = fvs[k];
                score += valPuck(v);
                if (vo[v] !== -1 && vo[v] !== playerId) enemyPucks++;
            }

            // Defensive bonus if nuking this tile breaks an opponent's giant/winning ring
            if (bigThreatFaces && bigThreatFaces.has(f) && enemyPucks >= 2) {
                score += urgentOppWin ? 10 : 3.5;
            }

            if (score > bestValue) {
                bestValue = score;
                best = { type: 'nuke', source, target: f };
            }
        }
    }

    // 2. Coastal Torpedo evaluation
    const routes = torpedoRoutes(context, playerId);
    if (routes.size > 0) {
        for (const v of routes.keys()) {
            if (vo[v] === playerId) continue;
            const hits = torpedoHits(context, routes, v);
            let score = 0;
            let enemyHits = 0;
            let hitsThreat = false;
            for (let i = 0; i < hits.length; i++) {
                const h = hits[i];
                score += valPuck(h);
                if (vo[h] !== -1 && vo[h] !== playerId) {
                    enemyHits++;
                    if (bigThreatFaces) {
                        const adjF = graph.vertexToFaces[h];
                        for (let k = 0; k < adjF.length; k++) {
                            if (bigThreatFaces.has(adjF[k])) {
                                hitsThreat = true;
                                break;
                            }
                        }
                    }
                }
            }

            if (hitsThreat && enemyHits >= 1) {
                score += urgentOppWin ? 8.5 : 2.5;
            }

            // Offensive bonus: does clearing these protected shoreline pucks unlock
            // an immediate capture for us on this turn?
            if (remMoves >= 1 && enemyHits >= 1 && score > -1.0) {
                let canClose = false;
                for (let i = 0; i < hits.length; i++) {
                    const h = hits[i];
                    if (vo[h] !== playerId && countNbrOwnerArr(graph, h, playerId, vo) >= 2) {
                        canClose = true;
                        break;
                    }
                }
                if (canClose) {
                    const voAfter = vo.slice();
                    for (let i = 0; i < hits.length; i++) voAfter[hits[i]] = -1;
                    let bestUnlock = 0;
                    for (let i = 0; i < hits.length; i++) {
                        const h = hits[i];
                        if (countNbrOwnerArr(graph, h, playerId, voAfter) < 2) continue;
                        const cap = probeCapture(graph, voAfter, fo, mb, sc, playerId, [h], winThreshold, scratch, falloutArr, silosArr);
                        if (cap.won) {
                            bestUnlock = 50;
                            break;
                        }
                        if (cap.captured > 0) {
                            const u = cap.captured * 1.4 + cap.stolen * 1.6 + (cap.stolenSilos || 0) * 4;
                            if (u > bestUnlock) bestUnlock = u;
                        }
                    }
                    score += bestUnlock;
                }
            }

            if (score > bestValue) {
                bestValue = score;
                best = { type: 'torpedo', target: v };
            }
        }
    }

    return best;
}

/**
 * Synchronous entrant entry point: returns a legal vertex index (place or steal),
 * a special action ({ type: 'nuke'|'torpedo', ... }), or -1 only when canPass permits.
 */
export function chooseMove(context) {
    const {
        connectivity,
        vertexOwners,
        faceOwners,
        mysteryBoxData = null,
        playerId,
        movesRemaining = 1,
        players = [],
        scores = [],
        fallout = null,
        silos = null,
        sightings = [],
        turn = 1,
        turnsSinceCapture = 0,
        rng: providedRng = null
    } = context || {};

    const graph = getGraph(connectivity);
    if (!graph) return -1;

    const rng = typeof providedRng === 'function' ? providedRng : Math.random;
    const scratch = getScratch(graph);
    const vc = graph.vertexCount;
    const fc = graph.faceCount;
    const falloutArr = new Uint8Array(fc);
    let falloutCount = 0;
    if (fallout) {
        for (const f of fallout) {
            if (f >= 0 && f < fc && !falloutArr[f]) {
                falloutArr[f] = 1;
                falloutCount++;
            }
        }
    }
    const silosArr = new Uint8Array(fc);
    if (silos) {
        for (const f of silos) {
            if (f >= 0 && f < fc) silosArr[f] = 1;
        }
    }
    const playerCount = Math.max(2, players.length || scores.length || 2);
    const winThreshold = Math.floor((fc - falloutCount) / playerCount) + 1;
    const remMoves = Math.max(1, movesRemaining | 0);
    const fullBoard = canPass(connectivity, vertexOwners, faceOwners, fallout || undefined);

    // Local read-only snapshot in typed arrays
    const vo = new Int8Array(vc).fill(-1);
    if (vertexOwners) {
        for (const [k, o] of vertexOwners) {
            if (k >= 0 && k < vc) vo[k] = o;
        }
    }

    const fo = new Int8Array(fc).fill(-1);
    if (faceOwners) {
        for (const [k, o] of faceOwners) {
            if (k >= 0 && k < fc) fo[k] = o;
        }
    }

    const mb = new Uint8Array(fc);
    for (let f = 0; f < fc; f++) {
        if (graph.faceIsPentagon[f]) {
            if (!mysteryBoxData) mb[f] = 1;
            else mb[f] = (mysteryBoxData.has(f) && mysteryBoxData.get(f) !== false) ? 1 : 0;
        }
    }

    const sc = new Int16Array(playerCount);
    for (let p = 0; p < playerCount; p++) {
        sc[p] = scores[p] || 0;
    }

    const allEmpty = [];
    const allStealable = [];
    let myVertCount = 0;
    let myLandCount = sc[playerId];

    for (let v = 0; v < vc; v++) {
        const o = vo[v];
        if (o === -1) allEmpty.push(v);
        else if (o === playerId) myVertCount++;
        else if (!isProtectedArr(graph, v, o, fo)) allStealable.push(v);
    }

    if (fullBoard) {
        const strike = pickTacticalStrike(context, graph, vo, fo, mb, sc, playerId, remMoves, winThreshold, falloutCount, falloutArr, silosArr, true, false, null, scratch);
        if (strike) return strike;
        const v = closingMove(connectivity, vertexOwners, faceOwners, playerId, fallout || undefined);
        return (v >= 0 && vo[v] !== -1 && remMoves < 2) ? -1 : v;
    }
    if (allEmpty.length === 0 && allStealable.length === 0) return -1;
    if (allEmpty.length === 0) {
        const strike = pickTacticalStrike(context, graph, vo, fo, mb, sc, playerId, remMoves, winThreshold, falloutCount, falloutArr, silosArr, true, false, null, scratch);
        if (strike) return strike;
        return pickFullBoardTakeover(graph, vo, fo, mb, sc, playerId, remMoves, winThreshold, allStealable, scratch, rng, falloutArr, silosArr);
    }
    if (allEmpty.length === 1 && allStealable.length === 0) return allEmpty[0];

    const fillRatio = (vc - allEmpty.length) / vc;

    // -------------------------------------------------------------------------
    // 1. IMMEDIATE 1-MOVE CAPTURES & SUICIDE-BOMB IDENTIFICATION
    // -------------------------------------------------------------------------
    let bestImmV = -1;
    let bestImmEV = -Infinity;
    let bestImmRes = null;
    const suicideSet = new Set();

    for (let i = 0; i < allEmpty.length; i++) {
        const v = allEmpty[i];
        if (countNbrOwnerArr(graph, v, playerId, vo) < 2) continue;
        const res = probeCapture(graph, vo, fo, mb, sc, playerId, [v], winThreshold, scratch, falloutArr, silosArr);
        if (res.captured === 0) continue;
        if (res.won) return v;

        const ev = scoreCaptureEV(graph, res, playerId, fo, sc, winThreshold);
        if (ev < 25 && res.openedPentagons.length > 0 && res.stolen === 0) {
            suicideSet.add(v);
        }
        if (ev > bestImmEV) {
            bestImmEV = ev;
            bestImmV = v;
            bestImmRes = res;
        }
    }

    // -------------------------------------------------------------------------
    // 2. EXACT OPPONENT THREAT SCAN (1-MOVE WIN, VULNERABLE-BLOCKER BYPASS,
    //    2-MOVE HOLLOW RINGS, AND 3-MOVE REPAIR THREATS)
    // -------------------------------------------------------------------------
    let urgentWinBlockV = -1;
    let ringBreakerV = -1;
    let ringBreakerScore = 0;
    let bigSweepV = -1;
    let bigSweepScore = 0;
    const oppThreatSet = new Set();
    const bigThreatFaces = new Set();

    for (let oppId = 0; oppId < playerCount; oppId++) {
        if (oppId === playerId) continue;

        // 2a. Opponent 1-move empty closers
        const oppD2Empty = [];
        for (let i = 0; i < allEmpty.length; i++) {
            const v = allEmpty[i];
            if (countNbrOwnerArr(graph, v, oppId, vo) >= 2) {
                oppD2Empty.push(v);
                const oppRes = probeCapture(graph, vo, fo, mb, sc, oppId, [v], winThreshold, scratch, falloutArr, silosArr);
                if (oppRes.captured === 0) continue;
                oppThreatSet.add(v);
                if (oppRes.won) {
                    urgentWinBlockV = v;
                    for (let ci = 0; ci < oppRes.capturedList.length; ci++) bigThreatFaces.add(oppRes.capturedList[ci]);
                }
                let safeOppPents = 0;
                for (let pi = 0; pi < oppRes.openedPentagons.length; pi++) {
                    const exp = countBombExposureArr(graph, oppRes.openedPentagons[pi], oppId, fo);
                    if (exp.ownAdj <= 1) safeOppPents++;
                }
                if (oppRes.captured >= 2 || oppRes.stolen >= 1 || safeOppPents >= 1 || oppRes.stolenSilos >= 1) {
                    const sw = oppRes.captured * 185 + oppRes.stolen * 270 + safeOppPents * 165 + oppRes.stolenSilos * 360;
                    if (oppRes.captured >= 3 || oppRes.won) {
                        for (let ci = 0; ci < oppRes.capturedList.length; ci++) bigThreatFaces.add(oppRes.capturedList[ci]);
                    }
                    if (sw > bigSweepScore) {
                        bigSweepScore = sw;
                        bigSweepV = v;
                    }
                }
            }
        }

        // 2b. Opponent bypassing OUR vulnerable blocker (TAKEOVER+PLACE = 2 moves,
        //     or TAKEOVER+PLACE+PLACE = 3 moves for massive >=4-tile rings!)
        for (let v = 0; v < vc; v++) {
            if (vo[v] !== playerId || isProtectedArr(graph, v, playerId, fo)) continue;
            const dOpp = countNbrOwnerArr(graph, v, oppId, vo);
            if (dOpp < 1) continue;

            let hit2Move = false;
            if (dOpp >= 2) {
                const bypass = probeCapture(graph, vo, fo, mb, sc, oppId, [v], winThreshold, scratch, falloutArr, silosArr);
                if (bypass.won || bypass.captured >= 3 || bypass.stolen >= 1 || bypass.stolenSilos >= 1) {
                    hit2Move = true;
                    for (let ci = 0; ci < bypass.capturedList.length; ci++) bigThreatFaces.add(bypass.capturedList[ci]);
                    const bsBase = (bypass.won ? 60000 : 0) + bypass.captured * 200 + bypass.stolen * 280 + bypass.stolenSilos * 360;

                    // First try to PERMANENTLY PROTECT our vulnerable blocker v by capturing
                    // an adjacent tile in 1 move (ends giant-ring steal loops permanently!).
                    let protectV = -1;
                    const adjFaces = graph.vertexToFaces[v];
                    for (let af = 0; af < adjFaces.length && protectV === -1; af++) {
                        const fIdx = adjFaces[af];
                        if (fo[fIdx] !== -1 || falloutArr[fIdx]) continue;
                        const fvs = graph.faceVertices[fIdx];
                        let gap = -1;
                        let gaps = 0;
                        for (let k = 0; k < fvs.length; k++) {
                            if (vo[fvs[k]] !== playerId) {
                                gap = fvs[k];
                                gaps++;
                            }
                        }
                        if (gaps === 1 && gap !== -1 && vo[gap] === -1 && !suicideSet.has(gap)) {
                            protectV = gap;
                        }
                    }

                    if (protectV !== -1 && bsBase + 500 > ringBreakerScore) {
                        ringBreakerScore = bsBase + 500;
                        ringBreakerV = protectV;
                    } else {
                        const breaker = findRingWallBreaker(
                            graph, vo, fo, mb, sc, oppId, [v],
                            bypass.captured, bypass.capturedList, winThreshold, scratch, falloutArr, silosArr
                        );
                        if (breaker !== -1 && bsBase > ringBreakerScore) {
                            ringBreakerScore = bsBase;
                            ringBreakerV = breaker;
                        }
                    }
                }
            }

            // 3-move ring repair check: only for huge >=4-tile rings or winning rings
            if (!hit2Move) {
                const gapSet = new Set(oppD2Empty);
                const nbrs = graph.vertexNeighbors[v];
                for (let k = 0; k < nbrs.length; k++) {
                    const n = nbrs[k];
                    if (vo[n] === -1 && countNbrOwnerArr(graph, n, oppId, vo) >= 1) {
                        gapSet.add(n);
                    }
                }
                for (const e of gapSet) {
                    const sim3 = probeCapture(graph, vo, fo, mb, sc, oppId, [v, e], winThreshold, scratch, falloutArr, silosArr);
                    if (sim3.won || sim3.captured >= 4 || sim3.stolenSilos >= 1) {
                        const soloE = probeCapture(graph, vo, fo, mb, sc, oppId, [e], winThreshold, scratch, falloutArr, silosArr).captured;
                        if (!sim3.won && sim3.stolenSilos === 0 && sim3.captured < soloE + 3) continue;
                        const sw3 = (sim3.won ? 50000 : 0) + sim3.captured * 180 + sim3.stolen * 240 + sim3.stolenSilos * 360;
                        oppThreatSet.add(e);
                        for (let ci = 0; ci < sim3.capturedList.length; ci++) bigThreatFaces.add(sim3.capturedList[ci]);
                        if (sw3 > bigSweepScore) {
                            bigSweepScore = sw3;
                            bigSweepV = e;
                        }
                    }
                }
            }
        }

        // 2c. Opponent 2-move global hollow ring threat (>=3 tiles, land steal, or win)
        const oppTwo = findBestTwoMoveLoop(graph, vo, fo, mb, sc, oppId, winThreshold, null, scratch, falloutArr, silosArr, 110);
        if (oppTwo && (oppTwo.res.won || oppTwo.res.captured >= 3 || oppTwo.res.stolen >= 1 || oppTwo.res.stolenSilos >= 1)) {
            const sw2 = (oppTwo.res.won ? 42000 : 0) + oppTwo.res.captured * 175 + oppTwo.res.stolen * 255 + oppTwo.res.stolenSilos * 360;
            oppThreatSet.add(oppTwo.v1);
            oppThreatSet.add(oppTwo.v2);
            for (let ci = 0; ci < oppTwo.res.capturedList.length; ci++) bigThreatFaces.add(oppTwo.res.capturedList[ci]);
            const a1 = countNbrOwnerArr(graph, oppTwo.v1, playerId, vo) * 2 + countNbrOwnerArr(graph, oppTwo.v1, oppId, vo);
            const a2 = countNbrOwnerArr(graph, oppTwo.v2, playerId, vo) * 2 + countNbrOwnerArr(graph, oppTwo.v2, oppId, vo);
            const cutV = a1 >= a2 ? oppTwo.v1 : oppTwo.v2;
            if (sw2 > bigSweepScore) {
                bigSweepScore = sw2;
                bigSweepV = cutV;
            }
        }
    }

    // 2d. Tactical free special actions (Nuke / Torpedo): check before spending a move!
    const urgentOppWin = urgentWinBlockV !== -1 || ringBreakerScore >= 60000 || bigSweepScore >= 40000;
    const tacticalStrike = pickTacticalStrike(
        context, graph, vo, fo, mb, sc, playerId, remMoves, winThreshold,
        falloutCount, falloutArr, silosArr, false, urgentOppWin,
        bigThreatFaces.size > 0 ? bigThreatFaces : null, scratch
    );
    if (tacticalStrike) return tacticalStrike;

    if (urgentWinBlockV !== -1) return urgentWinBlockV;

    // -------------------------------------------------------------------------
    // 3. EXACT OFFENSIVE 2-MOVE WIN & MULTI-TILE COMBOS (EMPTY & STEAL-TO-CLOSE)
    // -------------------------------------------------------------------------
    // 3a. Steal-to-win or 2-move empty win takes priority over defense!
    if (remMoves >= 2) {
        for (let i = 0; i < allStealable.length; i++) {
            const u = allStealable[i];
            if (countNbrOwnerArr(graph, u, playerId, vo) < 2) continue;
            const res = probeCapture(graph, vo, fo, mb, sc, playerId, [u], winThreshold, scratch, falloutArr, silosArr);
            if (res.won) return u;
        }
    }

    const myTwo = remMoves >= 2
        ? findBestTwoMoveLoop(graph, vo, fo, mb, sc, playerId, winThreshold, suicideSet, scratch, falloutArr, silosArr, 130)
        : null;
    if (myTwo && myTwo.res.won) {
        const a1 = countNbrOwnerArr(graph, myTwo.v1, playerId, vo);
        const a2 = countNbrOwnerArr(graph, myTwo.v2, playerId, vo);
        return a1 >= a2 ? myTwo.v1 : myTwo.v2;
    }

    const myThree = remMoves >= 3
        ? findBestThreeMoveLoop(graph, vo, fo, mb, sc, playerId, winThreshold, suicideSet, scratch, falloutArr, silosArr, 90)
        : null;
    if (myThree && myThree.res.won) {
        return myThree.v1;
    }

    // Shatter opponent's ring wall (or protect our blocker) if they can bypass our vulnerable blocker next turn
    if (ringBreakerV !== -1 && (ringBreakerScore >= 60000 || (!bestImmRes || bestImmEV < ringBreakerScore * 0.92))) {
        return ringBreakerV;
    }

    // Block opponent's forced 2-move or 3-move WINNING loop before taking non-winning captures!
    if (bigSweepV !== -1 && bigSweepScore >= 40000 && !suicideSet.has(bigSweepV)) {
        return bigSweepV;
    }

    // Immediate safe multi-tile capture (>= 2 tiles or land steal)
    if (bestImmV !== -1 && bestImmRes && (bestImmRes.captured >= 2 || bestImmRes.stolen >= 1) && bestImmEV >= 120) {
        if (bigSweepV !== -1 && remMoves === 1 && bigSweepScore > bestImmEV * 1.35 && !suicideSet.has(bigSweepV)) {
            return bigSweepV;
        }
        return bestImmV;
    }

    // Strong 2-move global empty loop (>= 3 tiles or land steal)
    if (myTwo && (myTwo.res.captured >= 3 || myTwo.res.stolen >= 1) && myTwo.ev >= 360) {
        if (!bestImmRes || myTwo.ev > bestImmEV * 1.75) {
            const a1 = countNbrOwnerArr(graph, myTwo.v1, playerId, vo);
            const a2 = countNbrOwnerArr(graph, myTwo.v2, playerId, vo);
            return a1 >= a2 ? myTwo.v1 : myTwo.v2;
        }
    }

    // Massive 3-move connected hollow-ring closure (>= 4 tiles or >= 3 with steal)
    if (myThree && myThree.ev >= 480) {
        if (!bestImmRes || myThree.ev > bestImmEV * 2.3) {
            return myThree.v1;
        }
    }

    // Steal-to-close multi-tile loops (or tight-endgame 1-tile steals when >= 2 moves remain)
    const tightBoard = playerCount <= 2 ? (fillRatio >= 0.84 || myLandCount === 0) : fillRatio >= 0.84;
    if (remMoves >= 2) {
        let bestStealV = -1;
        let bestStealEV = 0;
        for (let i = 0; i < allStealable.length; i++) {
            const u = allStealable[i];
            if (countNbrOwnerArr(graph, u, playerId, vo) < 2) continue;
            const res = probeCapture(graph, vo, fo, mb, sc, playerId, [u], winThreshold, scratch, falloutArr, silosArr);
            if (res.captured === 0) continue;
            const isMulti = res.captured >= 2 || res.stolen >= 1;
            if (!isMulti && !tightBoard) continue;
            const ev = scoreCaptureEV(graph, res, playerId, fo, sc, winThreshold);
            if (ev >= 105 && ev > bestStealEV) {
                bestStealEV = ev;
                bestStealV = u;
            }
        }
        if (bestStealV !== -1 && (!bestImmRes || bestStealEV > bestImmEV * 1.15)) {
            return bestStealV;
        }
    }

    // Block imminent opponent multi-tile sweep (>= 2 tiles 1-move, or >= 3 tiles 2-move hollow ring)
    if (bigSweepV !== -1 && bigSweepScore >= 330 && !suicideSet.has(bigSweepV)) {
        if (!bestImmRes || bestImmEV < bigSweepScore * 0.85) {
            return bigSweepV;
        }
    }

    // Take safe positive-EV 1-tile captures!
    if (bestImmV !== -1 && bestImmEV >= 95) {
        return bestImmV;
    }

    // 3b. Finishable submarine sighting hunt (after forced wins & urgent defense!)
    if (sightings && sightings.length > 0) {
        const likelySubs = new Set();
        for (let i = 0; i < sightings.length; i++) {
            const { face, turn: seen } = sightings[i];
            if (turn === seen) likelySubs.add(face);
            else if (turn === seen + 1) {
                const fNbrs = graph.faceNeighbors[face];
                for (let k = 0; k < fNbrs.length; k++) {
                    const nb = fNbrs[k].neighbor;
                    if (!graph.faceIsPentagon[nb] && !falloutArr[nb]) likelySubs.add(nb);
                }
            }
        }
        for (const f of likelySubs) {
            if (fo[f] !== -1 || falloutArr[f]) continue;
            const fvs = graph.faceVertices[f];
            const gaps = [];
            let allEmptyGaps = true;
            for (let k = 0; k < fvs.length; k++) {
                const v = fvs[k];
                if (vo[v] !== playerId) {
                    if (vo[v] !== -1 || suicideSet.has(v)) {
                        allEmptyGaps = false;
                        break;
                    }
                    gaps.push(v);
                }
            }
            if (allEmptyGaps && gaps.length > 0 && gaps.length <= remMoves) {
                return gaps[0];
            }
        }
    }

    // 3c. Stall-breaker (only when no urgent win/defense/capture exists)
    const crowded = (vc - allEmpty.length) > vc * 0.6;
    const stallLimit = Math.max(8, playerCount * 2) * (crowded ? 1 : 2);
    if (turnsSinceCapture >= stallLimit) {
        let bestEmpty = -1;
        let bestSupport = -1;
        for (let i = 0; i < allEmpty.length; i++) {
            const v = allEmpty[i];
            if (suicideSet.has(v)) continue;
            const support = countNbrOwnerArr(graph, v, playerId, vo);
            if (support >= bestSupport) {
                bestSupport = support;
                bestEmpty = v;
            }
        }
        if (bestEmpty !== -1) return bestEmpty;
    }

    // -------------------------------------------------------------------------
    // 4. OPENING ANCHOR (fast uncontested Turn 1-2 pentagon capture)
    // -------------------------------------------------------------------------
    if (myLandCount === 0 && myVertCount < 5 && fillRatio < 0.38) {
        let openV = -1;
        let openBest = -Infinity;
        for (let f = 0; f < fc; f++) {
            if (fo[f] !== -1 || falloutArr[f]) continue;
            const fvs = graph.faceVertices[f];
            let mc = 0, oc = 0;
            const free = [];
            for (let k = 0; k < fvs.length; k++) {
                const o = vo[fvs[k]];
                if (o === -1) {
                    if (!suicideSet.has(fvs[k])) free.push(fvs[k]);
                } else if (o === playerId) mc++;
                else oc++;
            }
            if (oc > 0 || free.length === 0) continue;
            const isPent = graph.faceIsPentagon[f] && mb[f];
            const baseP = (isPent ? 62 : 20) + mc * 48 - free.length * 10;
            for (let k = 0; k < free.length; k++) {
                const v = free[k];
                const dM = countNbrOwnerArr(graph, v, playerId, vo);
                let dO = 0;
                const nbrs = graph.vertexNeighbors[v];
                for (let j = 0; j < nbrs.length; j++) {
                    if (vo[nbrs[j]] !== -1 && vo[nbrs[j]] !== playerId) dO++;
                }
                const s = baseP + dM * 26 - dO * 15 + rng() * 0.5;
                if (s > openBest) {
                    openBest = s;
                    openV = v;
                }
            }
        }
        if (openV !== -1) return openV;
    }

    // -------------------------------------------------------------------------
    // 5. FIXED-BUDGET PUCT (UCB1 + PRIOR) MONTE CARLO SEARCH WITH TACTICAL PLAYOUTS
    //    Concentrates deep full-game rollouts onto the strongest candidates while
    //    staying 100% deterministic and well inside the 100 ms decision budget.
    // -------------------------------------------------------------------------
    const safeEmpty = [];
    for (let i = 0; i < allEmpty.length; i++) {
        if (!suicideSet.has(allEmpty[i])) safeEmpty.push(allEmpty[i]);
    }
    if (safeEmpty.length === 0) {
        return bestImmV !== -1 ? bestImmV : allEmpty[0];
    }
    if (safeEmpty.length === 1) {
        return safeEmpty[0];
    }

    // Score and shortlist top tactical candidates
    const maxCandidates = vc <= 100 ? 14 : (vc <= 220 ? 12 : (vc <= 360 ? 10 : 8));
    const prioritized = [];

    for (let i = 0; i < safeEmpty.length; i++) {
        const v = safeEmpty[i];
        let dMine = 0;
        let dMineProt = 0;
        let dOpp = 0;
        const nbrs = graph.vertexNeighbors[v];
        for (let k = 0; k < nbrs.length; k++) {
            const n = nbrs[k];
            const o = vo[n];
            if (o === playerId) {
                dMine++;
                if (isProtectedArr(graph, n, playerId, fo)) dMineProt++;
            } else if (o !== -1) {
                dOpp++;
            }
        }

        let prior = dMine * 20 + dMineProt * 10 + dOpp * 18 + (dMine >= 2 ? 30 : 0) + (dOpp >= 2 ? 26 : 0);
        if (oppThreatSet.has(v)) prior += 38;

        const adjF = graph.vertexToFaces[v];
        let myStartedTouch = 0;
        for (let k = 0; k < adjF.length; k++) {
            const fIdx = adjF[k];
            if (fo[fIdx] !== -1 || falloutArr[fIdx]) continue;
            const fvs = graph.faceVertices[fIdx];
            let mc = 0, oc = 0;
            for (let m = 0; m < fvs.length; m++) {
                const o = vo[fvs[m]];
                if (o === playerId) mc++;
                else if (o !== -1) oc++;
            }
            if (mc > 0 && oc === 0) myStartedTouch++;
            if (mc >= fvs.length - 2 && oc === 0) prior += 48;
            else if (mc > 0 && oc === 0) prior += 24 + mc * 8;
            else if (oc >= fvs.length - 1 && mc === 0) prior += 34;
            else if (oc >= fvs.length - 2 && mc === 0) prior += 16;
            else if (mc === 0 && oc === 0) prior += 12;

            if (graph.faceIsPentagon[fIdx] && mb[fIdx]) {
                const { ownAdj, oppAdj } = countBombExposureArr(graph, fIdx, playerId, fo);
                if (ownAdj === 0 && oc === 0) prior += 20;
                else if (ownAdj >= 2 && oppAdj === 0) prior -= 48;
            }
        }
        if (myStartedTouch >= 2) prior += 18;
        prior += rng() * 1.2;
        prioritized.push({ v, prior });
    }

    prioritized.sort((a, b) => b.prior - a.prior);
    const numCands = Math.min(maxCandidates, prioritized.length);
    const candidates = new Int32Array(numCands);
    const rawPriors = new Float64Array(numCands);
    let minPrior = Infinity;
    let maxPrior = -Infinity;
    for (let i = 0; i < numCands; i++) {
        candidates[i] = prioritized[i].v;
        rawPriors[i] = prioritized[i].prior;
        if (rawPriors[i] < minPrior) minPrior = rawPriors[i];
        if (rawPriors[i] > maxPrior) maxPrior = rawPriors[i];
    }

    // Softmax-normalized prior probabilities for PUCT exploration
    const priorProb = new Float64Array(numCands);
    const priorSpan = Math.max(25, maxPrior - minPrior);
    let probSum = 0;
    for (let i = 0; i < numCands; i++) {
        const w = Math.exp(((rawPriors[i] - maxPrior) / priorSpan) * 2.2);
        priorProb[i] = w;
        probSum += w;
    }
    for (let i = 0; i < numCands; i++) priorProb[i] /= probSum;

    // Strictly bounded deterministic rollout counts (~18-30 ms on Small, ~25-45 ms on Medium)
    const totalRollouts = vc <= 100
        ? 1800
        : (vc <= 220 ? 960 : (vc <= 360 ? 420 : 180));
    const initPerCand = Math.min(14, Math.max(6, Math.floor(totalRollouts / (numCands * 4))));
    const maxPlayoutSteps = Math.min(vc, 115);
    const defaultTurnMoves = Math.max(3, remMoves);

    const rewardSum = new Float64Array(numCands);
    const visitCount = new Int32Array(numCands);
    const remBuf = scratch.remBuf;
    const cPuct = 1.65;

    let totalVisits = 0;

    for (let iter = 0; iter < totalRollouts; iter++) {
        // Select candidate: uniform warmup first, then PUCT (Q + c * P * sqrt(N) / (1 + n))
        let ci = 0;
        if (iter < numCands * initPerCand) {
            ci = iter % numCands;
        } else {
            const sqrtN = Math.sqrt(totalVisits);
            let bestUcb = -Infinity;
            for (let i = 0; i < numCands; i++) {
                const n = visitCount[i];
                const q = n > 0 ? rewardSum[i] / n : 0;
                const u = cPuct * priorProb[i] * sqrtN / (1 + n);
                const val = q + u;
                if (val > bestUcb) {
                    bestUcb = val;
                    ci = i;
                }
            }
        }

        const cand = candidates[ci];
        const voSim = vo.slice();
        const foSim = fo.slice();
        const mbSim = mb.slice();
        const scSim = sc.slice();

        const res0 = applyRolloutMove(graph, voSim, foSim, mbSim, scSim, playerId, cand, winThreshold, scratch, rng, falloutArr);
        let reward = 0;

        if (res0.won) {
            reward = 1.15;
        } else {
            // Collect and shuffle remaining empties into scratch remBuf
            let remLen = 0;
            for (let v = 0; v < vc; v++) {
                if (voSim[v] === -1) remBuf[remLen++] = v;
            }
            for (let i = remLen - 1; i > 0; i--) {
                const j = Math.floor(rng() * (i + 1));
                const tmp = remBuf[i];
                remBuf[i] = remBuf[j];
                remBuf[j] = tmp;
            }

            let cur = playerId;
            let ml = Math.max(0, remMoves - 1 + res0.bonus);
            let idx = 0;
            let winner = -1;
            let lastMove = cand;

            for (let step = 0; step < maxPlayoutSteps && idx < remLen; step++) {
                if (ml <= 0) {
                    cur = (cur + 1) % playerCount;
                    ml = defaultTurnMoves;
                }
                while (idx < remLen && voSim[remBuf[idx]] !== -1) idx++;
                if (idx >= remLen) break;

                // Smart tactical playout selection (fast local + 5-slot window):
                // Priority 1: deg_cur >= 2 (cycle closer)
                // Priority 2: deg_opp >= 2 (block enemy cycle closer)
                // Priority 3: deg_cur == 1 (connected shoreline/arc growth)
                let mv = -1;
                if (lastMove !== -1 && rng() < 0.78) {
                    const lnbrs = graph.vertexNeighbors[lastMove];
                    for (let k = 0; k < lnbrs.length; k++) {
                        const nv = lnbrs[k];
                        if (voSim[nv] === -1 && countNbrOwnerArr(graph, nv, cur, voSim) >= 2) {
                            mv = nv;
                            break;
                        }
                    }
                }
                if (mv === -1) {
                    let pickPos = idx;
                    let bestRank = -1;
                    const lookEnd = Math.min(remLen, idx + 5);
                    for (let k = idx; k < lookEnd; k++) {
                        const rv = remBuf[k];
                        if (voSim[rv] !== -1) continue;
                        const rnbrs = graph.vertexNeighbors[rv];
                        let dCur = 0;
                        let dOpp = 0;
                        for (let j = 0; j < rnbrs.length; j++) {
                            const ro = voSim[rnbrs[j]];
                            if (ro === cur) dCur++;
                            else if (ro !== -1) dOpp++;
                        }
                        const rank = dCur >= 2 ? 3 : (dOpp >= 2 ? 2 : (dCur === 1 ? 1 : 0));
                        if (rank > bestRank) {
                            bestRank = rank;
                            pickPos = k;
                            if (rank === 3) break;
                        }
                    }
                    mv = remBuf[pickPos];
                    remBuf[pickPos] = remBuf[idx];
                    remBuf[idx] = mv;
                    idx++;
                }

                const res = applyRolloutMove(graph, voSim, foSim, mbSim, scSim, cur, mv, winThreshold, scratch, rng, falloutArr);
                lastMove = mv;
                ml = Math.max(0, ml - 1 + res.bonus);
                if (res.won) {
                    winner = cur;
                    break;
                }
            }

            // Full-board takeover endgame simulation
            if (winner === -1) {
                for (let tk = 0; tk < 14; tk++) {
                    let acted = false;
                    for (let pOff = 0; pOff < playerCount && !acted; pOff++) {
                        const p = (cur + pOff) % playerCount;
                        for (let f = 0; f < fc; f++) {
                            if (foSim[f] !== -1 || falloutArr[f]) continue;
                            const fvs = graph.faceVertices[f];
                            let pCnt = 0;
                            let otherV = -1;
                            for (let m = 0; m < fvs.length; m++) {
                                if (voSim[fvs[m]] === p) pCnt++;
                                else otherV = fvs[m];
                            }
                            if (pCnt === fvs.length - 1 && otherV !== -1) {
                                const oOwner = voSim[otherV];
                                if (oOwner !== -1 && isProtectedArr(graph, otherV, oOwner, foSim)) continue;
                                const res = applyRolloutMove(graph, voSim, foSim, mbSim, scSim, p, otherV, winThreshold, scratch, rng, falloutArr);
                                if (res.won) winner = p;
                                cur = (p + 1) % playerCount;
                                acted = true;
                                break;
                            }
                        }
                    }
                    if (!acted || winner !== -1) break;
                }
            }

            if (winner === playerId) {
                reward = 1.0;
            } else if (winner !== -1) {
                reward = -1.0;
            } else {
                let bestOpp = 0;
                for (let p = 0; p < playerCount; p++) {
                    if (p !== playerId && scSim[p] > bestOpp) bestOpp = scSim[p];
                }
                const diff = scSim[playerId] - bestOpp;
                const margin = Math.max(-1, Math.min(1, diff / Math.max(6, winThreshold * 0.45)));
                reward = margin * 0.7 + (diff > 0 ? 0.3 : diff < 0 ? -0.3 : 0);
            }
        }

        rewardSum[ci] += reward;
        visitCount[ci]++;
        totalVisits++;
    }

    // Choose candidate with highest robust mean value (with tiny prior tie-breaker)
    let bestIdx = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < numCands; i++) {
        const mean = visitCount[i] > 0 ? rewardSum[i] / visitCount[i] : -2;
        const visitBonus = (visitCount[i] / totalVisits) * 0.08;
        const priorTie = priorProb[i] * 0.04;
        const combined = mean + visitBonus + priorTie;
        if (combined > bestScore) {
            bestScore = combined;
            bestIdx = i;
        }
    }

    return candidates[bestIdx];
}
