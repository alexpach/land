import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
/**
 * Claude Sonnet 5.5 High: "Need-Tempo Planner" for The Game of Land.
 *
 * Policy (self-contained, deterministic given ctx.rng):
 *  - Static evaluation = captured faces + sum over faces of g(need), where need is
 *    the number of moves a player still needs to own every vertex of a face
 *    (free vertex = 1, vulnerable enemy puck = 2 steal+place, protected enemy puck = blocked).
 *  - Beam search over the rest of MY turn (place or steal moves, exact flood-fill captures),
 *    then the opponent's best reply turn (beam search minimising my value).
 *  - Two-move loop starters and "minimal closures" (greedily pruned sets of gap vertices that
 *    enclose >= 3 faces, including steal+place) get ranking bonuses for both sides, so big rings
 *    are built early and enemy rings are blocked before the last gap.
 *  - Search depth is capped at 3 plies per turn and beams shrink on large boards for ~10-50 ms moves.
 */

import { buildBoardGraph } from '../AIEngine.js';

const FACE_VALUE = 200;
const NEED_C = 160;
const NEED_R = 0.45;
const INF = 99;
const NEED_G = (() => {
    const t = new Float64Array(INF + 1);
    for (let n = 1; n < INF; n++) t[n] = n <= 6 ? NEED_C * Math.pow(NEED_R, n) : 0;
    t[0] = NEED_C;
    return t;
})();
const WIN = 1e6;

const CFG = {
    myBeam: 12,
    myLeaves: 40,
    oppBeam: 8,
    followBeam: 6,
    ringCost: 4,
    ringScale: 0.5,
    loopCap: 140,
    // Aimless steal (no ring/loop purpose): victim re-places for one move, so it only wastes my tempo.
    stealPenalty: 30
};

const CFG_BIG = { ...CFG, myBeam: 8, myLeaves: 24, oppBeam: 6, followBeam: 4 };

function makeState(g, ctx) {
    const { vertexOwners, faceOwners, mysteryBoxData, scores, players } = ctx;
    const np = players?.length || scores?.length || 2;
    const vo = new Int8Array(g.vertexCount).fill(-1);
    for (const [k, o] of vertexOwners) vo[k] = o;
    const fo = new Int8Array(g.faceCount).fill(-1);
    for (const [k, o] of faceOwners) fo[k] = o;
    const box = new Uint8Array(g.faceCount);
    for (let f = 0; f < g.faceCount; f++) {
        if (!g.faceIsPentagon[f]) continue;
        box[f] = !mysteryBoxData || (mysteryBoxData.has(f) && mysteryBoxData.get(f) !== false) ? 1 : 0;
    }
    const sc = new Int16Array(np);
    for (let i = 0; i < np; i++) sc[i] = scores?.[i] || 0;
    return { vo, fo, box, sc, ev: new Float64Array(np), winner: -1, np };
}

function cloneState(s) {
    return { vo: s.vo.slice(), fo: s.fo.slice(), box: s.box.slice(), sc: s.sc.slice(), ev: s.ev.slice(), winner: s.winner, np: s.np };
}

function isProtected(g, fo, v, owner) {
    const af = g.vertexToFaces[v];
    for (let i = 0; i < af.length; i++) if (fo[af[i]] === owner) return true;
    return false;
}

function need(g, vo, fo, f, p) {
    const vs = g.faceVertices[f];
    let n = 0;
    for (let i = 0; i < vs.length; i++) {
        const o = vo[vs[i]];
        if (o === p) continue;
        if (o === -1) n += 1;
        else if (isProtected(g, fo, vs[i], o)) return INF;
        else n += 2;
    }
    return n;
}

/** Perspective-`me` face term (mine progress minus average opponent progress). */
function faceTerm(g, st, f, me) {
    const owner = st.fo[f];
    if (owner !== -1) return 0;
    let t = NEED_G[need(g, st.vo, st.fo, f, me)];
    const np = st.np;
    let o = 0;
    for (let q = 0; q < np; q++) if (q !== me) o += NEED_G[need(g, st.vo, st.fo, f, q)];
    return t - o / Math.max(1, np - 1);
}

function evalState(g, st, me) {
    if (st.winner >= 0) return st.winner === me ? WIN : -WIN;
    const np = st.np;
    let v = 0;
    let opp = 0;
    for (let q = 0; q < np; q++) {
        if (q === me) v += FACE_VALUE * st.sc[q] + st.ev[q];
        else opp += FACE_VALUE * st.sc[q] + st.ev[q];
    }
    v -= opp / Math.max(1, np - 1);
    for (let f = 0; f < g.faceCount; f++) v += faceTerm(g, st, f, me);
    return v;
}

function ownNeighbors(g, vo, v, p) {
    const nb = g.vertexNeighbors[v];
    let c = 0;
    for (let i = 0; i < nb.length; i++) if (vo[nb[i]] === p) c++;
    return c;
}

/** Place `p` on empty `v`, resolve enclosures (smallest first, stop on win). Returns faces captured. */
function placeAndCapture(g, st, p, v, winT, scratch) {
    const { vo, fo, sc } = st;
    vo[v] = p;
    if (ownNeighbors(g, vo, v, p) < 2) return 0;

    const fc = g.faceCount;
    const { visited, queue } = scratch;
    visited.fill(0);
    const half = fc / 2;
    const comps = [];
    for (let i = 0; i < fc; i++) {
        if (visited[i]) continue;
        let head = 0;
        let tail = 0;
        queue[tail++] = i;
        visited[i] = 1;
        while (head < tail) {
            const cur = queue[head++];
            const edges = g.faceNeighbors[cur];
            for (let e = 0; e < edges.length; e++) {
                const ed = edges[e];
                if (visited[ed.neighbor]) continue;
                if (vo[ed.v1] === p && vo[ed.v2] === p) continue;
                visited[ed.neighbor] = 1;
                queue[tail++] = ed.neighbor;
            }
        }
        if (tail < half) {
            const faces = [];
            for (let k = 0; k < tail; k++) if (fo[queue[k]] !== p) faces.push(queue[k]);
            if (faces.length) comps.push({ size: tail, faces });
        }
    }
    if (!comps.length) return 0;
    comps.sort((a, b) => a.size - b.size);

    let captured = 0;
    for (const comp of comps) {
        for (const f of comp.faces) {
            if (st.winner >= 0) return captured;
            const prev = fo[f];
            if (prev === p || g.fallout.has(f)) continue;
            if (prev !== -1) sc[prev]--;
            sc[p]++;
            captured++;
            fo[f] = p;
            const vs = g.faceVertices[f];
            for (let m = 0; m < vs.length; m++) vo[vs[m]] = p;
            if (g.faceIsPentagon[f] && st.box[f]) {
                st.box[f] = 0;
                let ownAdj = 0;
                let oppAdj = 0;
                const seen = new Set();
                for (let m = 0; m < vs.length; m++) {
                    for (const af of g.vertexToFaces[vs[m]]) {
                        if (af === f || seen.has(af)) continue;
                        seen.add(af);
                        const o = fo[af];
                        if (o === p) ownAdj++;
                        else if (o !== -1) oppAdj++;
                    }
                }
                st.ev[p] += presentValue(30, 55, 30) - PRESENT_ODDS.BOMB * FACE_VALUE * (1 + ownAdj - oppAdj);
            }
        }
        if (sc[p] >= winT) {
            st.winner = p;
            return captured;
        }
    }
    return captured;
}

function applyMove(g, st, p, v, winT, scratch) {
    if (st.vo[v] === -1) return placeAndCapture(g, st, p, v, winT, scratch);
    st.vo[v] = -1; // steal
    return 0;
}

function localTerm(g, st, v, me) {
    const af = g.vertexToFaces[v];
    let t = 0;
    for (let i = 0; i < af.length; i++) t += faceTerm(g, st, af[i], me);
    return t;
}

/**
 * Two-move loop starters: pairs of adjacent empty vertices that together enclose >= 2 new faces
 * for `p`. Returns Map(vertex -> bonus).
 */
function loopStarters(g, st, p, winT, scratch, cap) {
    const out = new Map();
    let tested = 0;
    const { vo } = st;
    for (let u = 0; u < g.vertexCount && tested < cap; u++) {
        if (vo[u] !== -1) continue;
        if (ownNeighbors(g, vo, u, p) < 1) continue;
        const nb = g.vertexNeighbors[u];
        for (let j = 0; j < nb.length && tested < cap; j++) {
            const w = nb[j];
            if (w < u || vo[w] !== -1) continue;
            if (ownNeighbors(g, vo, w, p) < 1) continue;
            tested++;
            const c = cloneState(st);
            c.vo[u] = p;
            const n = placeAndCapture(g, c, p, w, winT, scratch);
            if (n >= 2 || c.winner === p) {
                const bonus = (c.winner === p ? 400 : 0) + n * 55;
                out.set(u, Math.max(out.get(u) || 0, bonus));
                out.set(w, Math.max(out.get(w) || 0, bonus));
            }
        }
    }
    return out;
}


/** Flood from `seed` through face adjacency blocked by p-p walls; returns enclosed face list or null. */
function floodFrom(g, vo, p, seed, scratch) {
    const { visited, queue } = scratch;
    visited.fill(0);
    let head = 0;
    let tail = 0;
    queue[tail++] = seed;
    visited[seed] = 1;
    const half = g.faceCount / 2;
    while (head < tail) {
        const cur = queue[head++];
        const edges = g.faceNeighbors[cur];
        for (let e = 0; e < edges.length; e++) {
            const ed = edges[e];
            if (visited[ed.neighbor]) continue;
            if (vo[ed.v1] === p && vo[ed.v2] === p) continue;
            visited[ed.neighbor] = 1;
            queue[tail++] = ed.neighbor;
            if (tail >= half) return null;
        }
    }
    return tail < half ? Array.from(queue.subarray(0, tail)) : null;
}

/**
 * Minimal closures: place EVERY plausible empty vertex for `p`, find the faces that would be
 * enclosed, then greedily prune vertices that are not needed to keep each region enclosed.
 * Returns [{gain, cost, verts}] (cost = empty vertices still required).
 */
function minClosures(g, st, p, maxGap, scratch) {
    const { vo, fo } = st;
    // Frontier: empties (or vulnerable enemy pucks) within two steps of an owned puck.
    const usable = (v) => vo[v] === -1 || (vo[v] !== p && !isProtected(g, fo, v, vo[v]));
    const inF = new Uint8Array(g.vertexCount);
    const near = [];
    for (let v = 0; v < g.vertexCount; v++) {
        if (!usable(v)) continue;
        if (ownNeighbors(g, vo, v, p) >= 1) { inF[v] = 1; near.push(v); }
    }
    const F = near.slice();
    for (const v of near) {
        for (const n of g.vertexNeighbors[v]) {
            if (usable(n) && !inF[n]) { inF[n] = 1; F.push(n); }
        }
    }
    if (F.length === 0) return [];
    const work = vo.slice();
    for (const v of F) work[v] = p;

    // Which faces does the superset enclose?
    const covered = new Uint8Array(g.faceCount);
    const out = [];
    for (let seed = 0; seed < g.faceCount; seed++) {
        if (covered[seed] || fo[seed] === p) continue;
        const region = floodFrom(g, work, p, seed, scratch);
        if (!region) { covered[seed] = 1; continue; }
        // Distance of each frontier vertex from the seed face (vertex BFS), farthest pruned first.
        const dist = new Int16Array(g.vertexCount).fill(-1);
        const q = [];
        for (const v of g.faceVertices[seed]) { dist[v] = 0; q.push(v); }
        for (let h = 0; h < q.length; h++) {
            for (const n of g.vertexNeighbors[q[h]]) if (dist[n] === -1) { dist[n] = dist[q[h]] + 1; q.push(n); }
        }
        const order = F.slice().sort((x, y) => dist[y] - dist[x] || x - y);
        const keep = work.slice();
        for (const v of order) {
            const prev = keep[v];
            keep[v] = vo[v];
            if (!floodFrom(g, keep, p, seed, scratch)) keep[v] = prev;
        }
        const reg = floodFrom(g, keep, p, seed, scratch);
        if (!reg) { covered[seed] = 1; continue; }
        let gain = 0;
        for (const f of reg) { covered[f] = 1; if (fo[f] !== p) gain++; }
        const verts = [];
        let cost = 0;
        for (const v of order) if (keep[v] === p && vo[v] !== p) { verts.push(v); cost += vo[v] === -1 ? 1 : 2; }
        if (gain >= 2 && verts.length > 0 && cost <= maxGap) out.push({ gain, cost, verts });
    }
    return out;
}

function closureBonus(closures, turnMoves, scale, out) {
    for (const c of closures) {
        if (c.gain < 3) continue;
        const urgent = c.cost <= turnMoves;
        const val = (FACE_VALUE * c.gain * (urgent ? scale : scale * 0.4)) / c.cost;
        for (const v of c.verts) if (val > (out.get(v) || 0)) out.set(v, val);
    }
    return out;
}

/** Beam search of one player's turn. Returns leaves sorted best-first for `p`. */
function searchTurn(g, st0, p, m, me, beamWidth, winT, scratch, bonusMap, allDepth = false) {
    const sign = p === me ? 1 : -1;
    let beam = [{ st: st0, seq: [], val: evalState(g, st0, me), score: 0, bsum: 0, pen: 0 }];
    for (let d = 0; d < m; d++) {
        const next = [];
        const seen = new Set();
        for (const node of beam) {
            if (node.st.winner >= 0) {
                next.push(node);
                continue;
            }
            const { st } = node;
            const { vo, fo } = st;
            const cands = [];
            for (let v = 0; v < g.vertexCount; v++) {
                const o = vo[v];
                let steal = false;
                if (o === p) continue;
                if (o !== -1) {
                    if (isProtected(g, fo, v, o)) continue;
                    steal = true;
                }
                const before = localTerm(g, st, v, me);
                let key;
                let exact = null;
                if (!steal && ownNeighbors(g, vo, v, p) >= 2) {
                    const c = cloneState(st);
                    const n = placeAndCapture(g, c, p, v, winT, scratch);
                    if (n > 0 || c.winner >= 0) exact = { st: c, val: evalState(g, c, me) };
                }
                if (exact) {
                    key = sign * exact.val;
                } else {
                    vo[v] = steal ? -1 : p;
                    const after = localTerm(g, st, v, me);
                    vo[v] = o;
                    key = sign * (node.val + after - before);
                }
                if (bonusMap && bonusMap.has(v) && (d === 0 || allDepth)) key += bonusMap.get(v);
                const aimless = steal && !(bonusMap && bonusMap.has(v));
                if (aimless) key -= CFG.stealPenalty;
                cands.push({ v, key, exact, steal: aimless });
            }
            cands.sort((a, b) => b.key - a.key);
            const take = Math.min(beamWidth, cands.length);
            for (let i = 0; i < take; i++) {
                const c = cands[i];
                let child;
                let val;
                if (c.exact) {
                    child = c.exact.st;
                    val = c.exact.val;
                } else {
                    child = cloneState(st);
                    applyMove(g, child, p, c.v, winT, scratch);
                    val = evalState(g, child, me);
                }
                const sig = node.seq.concat(c.v).sort((a, b) => a - b).join(',');
                if (seen.has(sig)) continue;
                seen.add(sig);
                const pen = node.pen + (c.steal ? CFG.stealPenalty : 0);
                const bsum = node.bsum - (c.steal ? CFG.stealPenalty : 0) + (bonusMap && bonusMap.has(c.v) && (d === 0 || allDepth) ? bonusMap.get(c.v) : 0);
                next.push({ st: child, seq: node.seq.concat(c.v), val, bsum, pen, score: sign * val + bsum });
            }
        }
        if (!next.length) break;
        next.sort((a, b) => b.score - a.score);
        beam = next.slice(0, beamWidth * 2);
    }
    beam.sort((a, b) => b.score - a.score);
    return beam;
}

function legalFallback(g, vo, fo, p) {
    let steal = -1;
    for (let v = 0; v < g.vertexCount; v++) {
        if (vo[v] === -1) return v;
        if (steal === -1 && vo[v] !== p && !isProtected(g, fo, v, vo[v])) steal = v;
    }
    return steal;
}

export function chooseMove(ctx) {
    const action = specialMove(ctx);
    if (action) return action;
    const g = buildBoardGraph(ctx.connectivity);
    if (!g) return -1;
    const me = ctx.playerId;
    const st = makeState(g, ctx);
    const fallback = legalFallback(g, st.vo, st.fo, me);
    if (fallback === -1) return -1;

    const np = st.np;
    const winT = Math.floor((g.faceCount - g.fallout.size) / np) + 1;
    const scratch = { visited: new Uint8Array(g.faceCount), queue: new Int32Array(g.faceCount) };
    // Search depth is capped at 3 plies per turn so decision time stays bounded for large move budgets.
    const m = Math.min(3, Math.max(1, ctx.movesRemaining || 1));
    const m0 = 3;
    const big = g.vertexCount > 100;
    const cfg = big ? CFG_BIG : CFG;
    const rng = typeof ctx.rng === 'function' ? ctx.rng : Math.random;

    const order = ctx.players?.length ? ctx.players.map(p => p.id) : Array.from({ length: np }, (_, i) => i);
    const nextPlayer = order[(order.indexOf(me) + 1) % order.length];
    const oppMoves = 3;

    const myLoops = loopStarters(g, st, me, winT, scratch, CFG.loopCap);
    const oppLoops = nextPlayer !== me ? loopStarters(g, st, nextPlayer, winT, scratch, CFG.loopCap) : null;
    // Blocking a loop starter of the opponent is worth part of its bonus to me.
    const bonus = new Map(myLoops);
    if (oppLoops) for (const [v, b] of oppLoops) bonus.set(v, (bonus.get(v) || 0) + b * 0.6);

    const oppRing = new Map();
    if (nextPlayer !== me) closureBonus(minClosures(g, st, nextPlayer, CFG.ringCost, scratch), oppMoves, CFG.ringScale, oppRing);
    const myRing = closureBonus(minClosures(g, st, me, CFG.ringCost + 2, scratch), m, CFG.ringScale * 0.6, new Map());
    for (const [v, b] of oppRing) bonus.set(v, (bonus.get(v) || 0) + b * 0.5);
    for (const [v, b] of myRing) bonus.set(v, (bonus.get(v) || 0) + b);
    const oppBonus = new Map(oppLoops || []);
    for (const [v, b] of oppRing) oppBonus.set(v, Math.max(oppBonus.get(v) || 0, b));

    const leaves = searchTurn(g, st, me, m, me, cfg.myBeam, winT, scratch, bonus);
    if (!leaves.length || !leaves[0].seq.length) return fallback;

    let best = null;
    const top = leaves.slice(0, cfg.myLeaves);
    for (const leaf of top) {
        if (leaf.st.winner === me) return leaf.seq[0];
        let val = leaf.val;
        if (nextPlayer !== me && leaf.st.winner < 0) {
            const reply = searchTurn(g, leaf.st, nextPlayer, oppMoves, me, cfg.oppBeam, winT, scratch, oppBonus, true);
            if (reply.length) {
                let rb = reply[0];
                for (const r of reply) if (r.val < rb.val) rb = r;
                val = rb.val;
                if (cfg.followBeam > 0 && rb.st.winner < 0) {
                    const follow = searchTurn(g, rb.st, me, m0, me, cfg.followBeam, winT, scratch, null);
                    if (follow.length) val = follow[0].val;
                }
            }
        }
        val -= leaf.pen;
        val += rng() * 0.01;
        if (!best || val > best.val) best = { val, mv: leaf.seq[0] };
    }
    const mv = best.mv;
    const ok = st.vo[mv] === -1 || (st.vo[mv] !== me && !isProtected(g, st.fo, mv, st.vo[mv]));
    return ok ? mv : fallback;
}
