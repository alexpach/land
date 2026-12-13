import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
/**
 * Claude Mythos 5.2 High: turn-planning bot for The Game of Land.
 *
 * Policy:
 * 1. Enumerate exact capture plans that finish inside the moves left this turn
 *    (single faces, wall chains up to three vertices, multi-gap rings, and
 *    steal-then-place takeovers), verified by the engine's flood-fill rule.
 * 2. Enumerate the same plans for every opponent with their next-turn budget.
 *    These are the threats a quiet move can deny by blocking or stealing.
 * 3. Search the rest of the turn (capture plans first, then quiet moves) and
 *    score each end-of-turn position: territory, mystery-box expectation, the
 *    best capture combination the opponent keeps, and a per-face tempo and
 *    frozen-frontier potential.
 *
 * Everything is deterministic for a given context and rng: widths, plan
 * counts and a leaf-evaluation cap are fixed per board size, and no clock is
 * read.
 */

import { buildBoardGraph } from '../AIEngine.js';

const INF = 99;
// Potential of an unowned face by remaining capture cost (index = moves needed).
// Convex for us (finish faces), and discounted for the opponent: removing an
// enemy puck is a one-for-one tempo trade they can undo, so it must not beat
// building. A full-weight version stole every enemy puck forever (0-0 games).
const POT_ME = [90, 62, 46, 32, 20, 9, 0, 0];
const POT_OP = [45, 31, 23, 16, 10, 4.5, 0, 0];
const SEC = 22;          // face only one side can still capture
const PENT_MULT = 1.3;   // unopened pentagons are cheaper and carry a box
const W_THREAT = 1.0;    // weight of what the opponent can capture next turn
// Share of a threat that survives per move it costs beyond the first. A plan
// that eats the whole enemy turn is slightly less dangerous, and the slope
// lets the search see that removing one wall puck is progress toward a
// two-move defense (one steal alone never drops a cheap enclosure).
const THREAT_COST_STEP = 0.06;
const DEMAND = 12;       // bonus per unit of threat the opponent cannot answer
// A big enclosure that only waits on one of our unprotected pucks comes back
// every turn: the enemy re-places whatever wall pucks we steal. The standoff
// ends only when that puck touches our land, so a share of the threat stays
// charged by how many moves the nearest adjoining tile still needs (index).
const GUARD_MIN = 500;
const GUARD_CAP = 6000;
const GUARD_LEFT = [0, 0.06, 0.1, 0.13, 0.15];
const BOX_BASE = presentValue(40, 130, 65) - 100 * PRESENT_ODDS.BOMB;     // mystery-box expectation in hundredths of a tile
const BOX_OWN = 100 * PRESENT_ODDS.BOMB;      // bomb exposure per adjacent own tile
const BOX_OPP = 88 * PRESENT_ODDS.BOMB;      // bomb collateral per adjacent enemy tile
const TURN_MOVES = 3;    // assumed opponent turn budget (not in the context)

const topoCache = new WeakMap();

function getTopo(connectivity) {
    let T = topoCache.get(connectivity);
    if (T) return T;
    const g = buildBoardGraph(connectivity);
    if (!g) return null;
    const V = g.vertexCount;
    const F = g.faceCount;
    const eStart = new Int32Array(F + 1);
    let n = 0;
    for (let f = 0; f < F; f++) {
        eStart[f] = n;
        n += g.faceNeighbors[f].length;
    }
    eStart[F] = n;
    const eN = new Int32Array(n);
    const eA = new Int32Array(n);
    const eB = new Int32Array(n);
    const fadj = new Array(F);
    for (let f = 0; f < F; f++) {
        const edges = g.faceNeighbors[f];
        const uniq = [];
        for (let i = 0; i < edges.length; i++) {
            const e = eStart[f] + i;
            eN[e] = edges[i].neighbor;
            eA[e] = edges[i].v1;
            eB[e] = edges[i].v2;
            if (!uniq.includes(edges[i].neighbor)) uniq.push(edges[i].neighbor);
        }
        fadj[f] = uniq;
    }
    T = {
        V, F, fallout: g.fallout, half: F / 2,
        nbr: g.vertexNeighbors, vf: g.vertexToFaces, fv: g.faceVertices, pent: g.faceIsPentagon,
        eStart, eN, eA, eB, fadj,
        stamp: new Int32Array(F), queue: new Int32Array(F), cap: new Int32Array(F), tick: 0,
        fmark: new Int32Array(F), ftick: 0,
        prot: new Uint8Array(V), tmpV: new Int32Array(V), tmpO: new Int8Array(V), lastN: 0
    };
    topoCache.set(connectivity, T);
    return T;
}

function cloneState(S) {
    return { vo: S.vo.slice(), fo: S.fo.slice(), box: S.box.slice(), sc: S.sc.slice() };
}

/**
 * Engine capture rule: flood faces through every edge that is not a wall of
 * `p`; each component smaller than half the globe is enclosed. Writes the
 * faces `p` would gain into T.cap and returns their count.
 */
function probe(T, vo, fo, p) {
    const { F, eStart, eN, eA, eB, stamp, queue, cap, half } = T;
    const tick = ++T.tick;
    let capN = 0;
    for (let i = 0; i < F; i++) {
        if (stamp[i] === tick) continue;
        let head = 0;
        let tail = 0;
        queue[tail++] = i;
        stamp[i] = tick;
        while (head < tail) {
            const cur = queue[head++];
            for (let e = eStart[cur], end = eStart[cur + 1]; e < end; e++) {
                const nb = eN[e];
                if (stamp[nb] === tick) continue;
                if (vo[eA[e]] === p && vo[eB[e]] === p) continue;
                stamp[nb] = tick;
                queue[tail++] = nb;
            }
        }
        if (tail < half) {
            for (let k = 0; k < tail; k++) {
                if (!T.fallout.has(queue[k]) && fo[queue[k]] !== p) cap[capN++] = queue[k];
            }
        }
    }
    return capN;
}

function boxEV(T, S, p, f) {
    const adj = T.fadj[f];
    let own = 0;
    let opp = 0;
    for (let i = 0; i < adj.length; i++) {
        const o = S.fo[adj[i]];
        if (o === p) own++;
        else if (o !== -1) opp++;
    }
    return BOX_BASE - BOX_OWN * own + BOX_OPP * opp;
}

/** Place a puck for `p`, resolve captures, return the mystery-box expectation gained. */
function place(T, S, p, v) {
    S.vo[v] = p;
    const n = probe(T, S.vo, S.fo, p);
    T.lastN = n;
    if (n === 0) return 0;
    const cap = T.cap;
    for (let i = 0; i < n; i++) {
        const f = cap[i];
        const prev = S.fo[f];
        if (prev >= 0) S.sc[prev]--;
        S.sc[p]++;
        S.fo[f] = p;
        const vs = T.fv[f];
        for (let j = 0; j < vs.length; j++) S.vo[vs[j]] = p;
    }
    let ev = 0;
    for (let i = 0; i < n; i++) {
        const f = cap[i];
        if (T.pent[f] && S.box[f]) {
            S.box[f] = 0;
            ev += boxEV(T, S, p, f);
        }
    }
    return ev;
}

function isProtected(T, S, v, owner) {
    const fs = T.vf[v];
    for (let i = 0; i < fs.length; i++) {
        if (S.fo[fs[i]] === owner) return true;
    }
    return false;
}

/** Moves `p` needs to own vertex `v`: 0 own, 1 empty, 2 vulnerable enemy, INF protected enemy. */
function vcost(T, S, p, v) {
    const o = S.vo[v];
    if (o === p) return 0;
    if (o === -1) return 1;
    return isProtected(T, S, v, o) ? INF : 2;
}

/**
 * All distinct captures `p` can complete with at most `k` moves from state S.
 * A minimal closing set is a union of wall chains anchored on p's pucks, so
 * chains up to three vertices plus combinations of separate gaps cover every
 * closure reachable in three moves.
 */
function findPlans(T, S, p, k, winT) {
    const { V, F, nbr, fv, pent } = T;
    const { vo, fo, box, sc } = S;
    const vc = new Int8Array(V);
    const deg = new Int8Array(V);
    for (let v = 0; v < V; v++) vc[v] = vcost(T, S, p, v);
    const front = [];
    for (let v = 0; v < V; v++) {
        if (vc[v] === 0 || vc[v] >= INF) continue;
        const ns = nbr[v];
        let d = 0;
        for (let i = 0; i < ns.length; i++) if (vo[ns[i]] === p) d++;
        deg[v] = d;
        if (d > 0) front.push(v);
    }

    const best = new Map();
    const saved = [];
    const tryPlan = (verts, cost) => {
        for (let i = 0; i < verts.length; i++) {
            saved[i] = vo[verts[i]];
            vo[verts[i]] = p;
        }
        const n = probe(T, vo, fo, p);
        for (let i = 0; i < verts.length; i++) vo[verts[i]] = saved[i];
        if (n === 0) return false;
        const faces = Array.from(T.cap.subarray(0, n)).sort((a, b) => a - b);
        const key = faces.join(',');
        const prev = best.get(key);
        if (prev && prev.cost <= cost) return true;
        let value = 0;
        for (let i = 0; i < n; i++) {
            const f = faces[i];
            value += fo[f] !== -1 ? 200 : 100;
            if (pent[f] && box[f]) value += boxEV(T, S, p, f);
        }
        if (sc[p] + n >= winT) value += 100000;
        best.set(key, { verts: verts.slice(), cost, faces, value });
        return true;
    };

    for (let f = 0; f < F; f++) {
        if (fo[f] !== -1) continue;
        const vs = fv[f];
        const need = [];
        let c = 0;
        for (let i = 0; i < vs.length; i++) {
            const w = vc[vs[i]];
            if (w) {
                c += w;
                need.push(vs[i]);
            }
        }
        if (need.length > 0 && c <= k) tryPlan(need, c);
    }

    const gap1 = [];
    const gap2 = [];
    for (let fi = 0; fi < front.length; fi++) {
        const a = front[fi];
        const ca = vc[a];
        if (ca > k) continue;
        if (deg[a] >= 2 && !tryPlan([a], ca)) gap1.push(a);
        const na = nbr[a];
        for (let i = 0; i < na.length; i++) {
            const b = na[i];
            const cb = vc[b];
            if (cb === 0 || ca + cb > k) continue;
            if (deg[b] > 0 && a < b && !tryPlan([a, b], ca + cb)) gap2.push([a, b, ca + cb]);
            if (ca + cb >= k) continue;
            const nb = nbr[b];
            for (let j = 0; j < nb.length; j++) {
                const c = nb[j];
                if (c <= a) continue;
                const cc = vc[c];
                if (cc === 0 || deg[c] === 0 || ca + cb + cc > k) continue;
                tryPlan([a, b, c], ca + cb + cc);
            }
        }
    }

    const g1 = gap1.length > 12 ? gap1.slice(0, 12) : gap1;
    for (let i = 0; i < g1.length; i++) {
        for (let j = i + 1; j < g1.length; j++) {
            const c2 = vc[g1[i]] + vc[g1[j]];
            if (c2 > k) continue;
            if (tryPlan([g1[i], g1[j]], c2) || c2 >= k) continue;
            for (let l = j + 1; l < g1.length; l++) {
                const c3 = c2 + vc[g1[l]];
                if (c3 <= k) tryPlan([g1[i], g1[j], g1[l]], c3);
            }
        }
    }
    const g2n = Math.min(gap2.length, 16);
    for (let i = 0; i < g2n; i++) {
        const [a, b, c2] = gap2[i];
        for (let j = 0; j < g1.length; j++) {
            const c = g1[j];
            if (c === a || c === b || c2 + vc[c] > k) continue;
            tryPlan([a, b, c], c2 + vc[c]);
        }
    }
    return Array.from(best.values());
}

/** Opponent capture plans as threats, with the vertex set a quiet move must touch to change them. */
function buildThreats(T, S, ctx) {
    const out = [];
    for (const opp of ctx.opps) {
        const plans = findPlans(T, S, opp, ctx.budget[opp], ctx.winT);
        for (const pl of plans) {
            const mask = new Uint8Array(T.V);
            const need = pl.verts.slice();
            for (const v of need) mask[v] = 1;
            for (const f of pl.faces) {
                const vs = T.fv[f];
                for (let i = 0; i < vs.length; i++) {
                    const v = vs[i];
                    if (!mask[v] && S.vo[v] === opp) {
                        mask[v] = 1;
                        need.push(v);
                    }
                }
            }
            out.push({ opp, need, nv: pl.verts.length, mask, cost: pl.cost, value: pl.value, faces: pl.faces });
            if (pl.value < GUARD_MIN) continue;
            for (const v of pl.verts) {
                if (S.vo[v] !== ctx.me) continue;
                const w = Math.min(pl.value, GUARD_CAP);
                if (w > (ctx.guard.get(v) || 0)) ctx.guard.set(v, w);
            }
        }
    }
    out.sort((a, b) => b.value - a.value || a.cost - b.cost);
    if (out.length > ctx.NT) out.length = ctx.NT;
    return out;
}

/** Re-check one threat against a changed state. Returns the updated threat or null. */
function revalidate(T, S, ctx, t) {
    const { vo, fo, box, sc } = S;
    const p = t.opp;
    const lim = ctx.budget[p];
    const add = T.tmpV;
    const saved = T.tmpO;
    // First the original closing set alone, then with every wall puck we removed.
    for (let pass = 0; pass < 2; pass++) {
        const count = pass === 0 ? t.nv : t.need.length;
        let cost = 0;
        let na = 0;
        for (let i = 0; i < count; i++) {
            const v = t.need[i];
            const w = vcost(T, S, p, v);
            if (w) {
                cost += w;
                add[na++] = v;
            }
        }
        if (cost > lim) return null;
        for (let i = 0; i < na; i++) {
            saved[i] = vo[add[i]];
            vo[add[i]] = p;
        }
        const n = probe(T, vo, fo, p);
        for (let i = 0; i < na; i++) vo[add[i]] = saved[i];
        if (n === 0) continue;
        let value = 0;
        const faces = new Array(n);
        for (let i = 0; i < n; i++) {
            const f = T.cap[i];
            faces[i] = f;
            value += fo[f] !== -1 ? 200 : 100;
            if (T.pent[f] && box[f]) value += boxEV(T, S, p, f);
        }
        if (sc[p] + n >= ctx.winT) value += 100000;
        return { opp: p, need: t.need, nv: t.nv, mask: t.mask, cost, value, faces };
    }
    return null;
}

function threatWeight(t) {
    return t.value * (1 - THREAT_COST_STEP * Math.max(0, t.cost - 1));
}

function packThreats(T, ctx, items) {
    const left = ctx.budget.slice();
    const tick = ++T.ftick;
    const fmark = T.fmark;
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.cost > left[it.opp]) continue;
        let clash = false;
        for (let j = 0; j < it.faces.length; j++) {
            if (fmark[it.faces[j]] === tick) {
                clash = true;
                break;
            }
        }
        if (clash) continue;
        for (let j = 0; j < it.faces.length; j++) fmark[it.faces[j]] = tick;
        left[it.opp] -= it.cost;
        total += threatWeight(it);
    }
    return total;
}

/** Best capture value the opponents keep after our turn (`changed` = vertices we touched, null = all). */
function threatTotal(T, S, ctx, threats, changed) {
    const items = [];
    for (let ti = 0; ti < threats.length; ti++) {
        const t = threats[ti];
        let touched = changed === null;
        if (!touched) {
            for (let i = 0; i < changed.length; i++) {
                if (t.mask[changed[i]]) {
                    touched = true;
                    break;
                }
            }
        }
        const it = touched ? revalidate(T, S, ctx, t) : t;
        if (it) items.push(it);
    }
    if (items.length === 0) return 0;
    if (items.length === 1) return threatWeight(items[0]);
    items.sort((a, b) => b.value - a.value);
    const byValue = packThreats(T, ctx, items);
    items.sort((a, b) => b.value / (b.cost + 0.5) - a.value / (a.cost + 0.5));
    return Math.max(byValue, packThreats(T, ctx, items));
}

function markProtected(T, S) {
    const { V, vf, prot } = T;
    const { vo, fo } = S;
    for (let v = 0; v < V; v++) {
        const o = vo[v];
        if (o === -1) {
            prot[v] = 0;
            continue;
        }
        const fs = vf[v];
        let pr = 0;
        for (let i = 0; i < fs.length; i++) {
            if (fo[fs[i]] === o) {
                pr = 1;
                break;
            }
        }
        prot[v] = pr;
    }
    return prot;
}

/** Tempo and frontier potential over unowned faces, from `me`'s side (enemies lumped together). */
function evalStatic(T, S, me) {
    const { F, fv, pent } = T;
    const { vo, fo, box } = S;
    const prot = markProtected(T, S);
    let e = 0;
    let demand = 0;
    for (let f = 0; f < F; f++) {
        if (fo[f] !== -1) continue;
        const vs = fv[f];
        let cm = 0;
        let co = 0;
        for (let i = 0; i < vs.length; i++) {
            const v = vs[i];
            const o = vo[v];
            if (o === -1) {
                cm++;
                co++;
            } else if (o === me) {
                co += prot[v] ? INF : 2;
            } else {
                cm += prot[v] ? INF : 2;
            }
        }
        const mult = pent[f] && box[f] ? PENT_MULT : 1;
        if (cm < INF) {
            e += mult * POT_ME[cm < 7 ? cm : 7];
            if (co >= INF) e += SEC;
            if (cm <= 3) demand += 4 - cm;
        }
        if (co < INF) {
            e -= mult * POT_OP[co < 7 ? co : 7];
            if (cm >= INF) e -= SEC;
        }
    }
    if (demand > 3) e += DEMAND * Math.min(4, demand - 3);
    return e;
}

/** Residual charge for standing enclosures whose gap is our own unprotected puck. */
function guardLeft(T, S, ctx) {
    const me = ctx.me;
    let worst = 0;
    for (const [g, w] of ctx.guard) {
        if (S.vo[g] !== me) continue;
        const fs = T.vf[g];
        let best = GUARD_LEFT.length - 1;
        for (let i = 0; i < fs.length && best > 0; i++) {
            const f = fs[i];
            if (S.fo[f] === me) {
                best = 0;
                break;
            }
            if (S.fo[f] !== -1 || T.fallout.has(f)) continue;
            const vs = T.fv[f];
            let c = 0;
            for (let j = 0; j < vs.length && c < best; j++) c += vcost(T, S, me, vs[j]);
            if (c < best) best = c;
        }
        if (w * GUARD_LEFT[best] > worst) worst = w * GUARD_LEFT[best];
    }
    return worst;
}

function evalLeaf(T, S, ctx, threats, changed) {
    const me = ctx.me;
    ctx.nodes++;
    if (S.sc[me] >= ctx.winT) return 1e6;
    let maxOther = 0;
    for (const o of ctx.opps) if (S.sc[o] > maxOther) maxOther = S.sc[o];
    return 100 * (S.sc[me] - maxOther)
        + evalStatic(T, S, me)
        - W_THREAT * threatTotal(T, S, ctx, threats, changed)
        - (ctx.guard.size ? guardLeft(T, S, ctx) : 0);
}

/** Quiet moves worth searching: threat blocks and steals plus the best local potential swings. */
function quietCands(T, S, ctx, threats) {
    const { V, F, fv, pent } = T;
    const { vo, fo, box } = S;
    const me = ctx.me;
    const prot = markProtected(T, S);
    const gain = new Float64Array(V);
    for (let f = 0; f < F; f++) {
        if (fo[f] !== -1) continue;
        const vs = fv[f];
        let cm = 0;
        let co = 0;
        for (let i = 0; i < vs.length; i++) {
            const v = vs[i];
            const o = vo[v];
            if (o === -1) {
                cm++;
                co++;
            } else if (o === me) {
                co += prot[v] ? INF : 2;
            } else {
                cm += prot[v] ? INF : 2;
            }
        }
        const mult = pent[f] && box[f] ? PENT_MULT : 1;
        let d = 0;
        if (cm < INF && cm >= 1) d += mult * (POT_ME[cm - 1 < 7 ? cm - 1 : 7] - POT_ME[cm < 7 ? cm : 7]);
        if (co < INF) d += mult * (POT_OP[co < 7 ? co : 7] - POT_OP[co + 1 < 7 ? co + 1 : 7]);
        if (d === 0) continue;
        for (let i = 0; i < vs.length; i++) gain[vs[i]] += d;
    }

    const places = [];
    const steals = [];
    for (let v = 0; v < V; v++) {
        const o = vo[v];
        if (o === -1) places.push({ v, g: gain[v] + ctx.rng() * 0.5 });
        else if (o !== me && !prot[v]) steals.push({ v, g: gain[v] + ctx.rng() * 0.5 });
    }
    places.sort((a, b) => b.g - a.g);
    steals.sort((a, b) => b.g - a.g);

    const out = [];
    const seen = new Uint8Array(V);
    const push = (v) => {
        if (!seen[v]) {
            seen[v] = 1;
            out.push(v);
        }
    };
    let blocks = 0;
    for (let ti = 0; ti < threats.length && ti < 6 && blocks < 10; ti++) {
        const t = threats[ti];
        for (let i = 0; i < t.need.length; i++) {
            const v = t.need[i];
            const o = vo[v];
            if (o === -1 || (o === t.opp && !prot[v])) {
                if (!seen[v]) blocks++;
                push(v);
            }
        }
    }
    for (let i = 0; i < places.length && i < ctx.KD; i++) push(places[i].v);
    for (let i = 0; i < steals.length && i < ctx.KS; i++) push(steals[i].v);
    return out;
}

/** Best value reachable with `r` non-planned moves from S; returns { val, first }. */
function quietSearch(T, S, r, depth, changed, threats, ctx) {
    const cands = quietCands(T, S, ctx, threats);
    if (cands.length === 0) {
        return { val: evalLeaf(T, S, ctx, threats, changed), first: -1 };
    }
    const me = ctx.me;
    const scored = [];
    for (let i = 0; i < cands.length; i++) {
        const v = cands[i];
        const S2 = cloneState(S);
        let ev = 0;
        let ch = changed;
        if (S2.vo[v] === -1) {
            ev = place(T, S2, me, v);
            if (T.lastN > 0) ch = null;
            else if (ch !== null) ch = [...ch, v];
        } else {
            S2.vo[v] = -1;
            if (ch !== null) ch = [...ch, v];
        }
        scored.push({ v, S2, ch, ev, val: ev + evalLeaf(T, S2, ctx, threats, ch) });
    }
    scored.sort((a, b) => b.val - a.val);
    if (r <= 1 || scored[0].val >= 1e6) return { val: scored[0].val, first: scored[0].v };

    const width = ctx.widths[depth < ctx.widths.length ? depth : ctx.widths.length - 1];
    let best = { val: -Infinity, first: -1 };
    for (let i = 0; i < scored.length && i < width; i++) {
        // Past the node cap (long bonus-move turns) follow only the best line.
        if (i > 0 && ctx.nodes > ctx.nodeCap) break;
        const s = scored[i];
        const sub = quietSearch(T, s.S2, r - 1, depth + 1, s.ch, threats, ctx);
        if (s.ev + sub.val > best.val) best = { val: s.ev + sub.val, first: s.v };
    }
    return best;
}

/** Search the remaining turn: optional capture plans first, then quiet moves. */
function searchTurn(T, S, r, depth, threats, ctx) {
    let best = quietSearch(T, S, r, 0, [], threats, ctx);
    if (depth >= ctx.plansPerDepth.length) return best;

    const me = ctx.me;
    const plans = findPlans(T, S, me, r, ctx.winT);
    plans.sort((a, b) => b.value / b.cost - a.value / a.cost || a.cost - b.cost);
    const limit = Math.min(plans.length, ctx.plansPerDepth[depth]);
    for (let i = 0; i < limit; i++) {
        if (i > 0 && ctx.nodes > ctx.nodeCap) break;
        const pl = plans[i];
        const S2 = cloneState(S);
        let ev = 0;
        for (let j = 0; j < pl.verts.length; j++) {
            const v = pl.verts[j];
            if (S2.vo[v] === me) continue;
            S2.vo[v] = -1;
            ev += place(T, S2, me, v);
        }
        if (S2.sc[me] >= ctx.winT) return { val: 1e6 - pl.cost, first: pl.verts[0] };
        const left = [];
        for (let j = 0; j < threats.length; j++) {
            const t = revalidate(T, S2, ctx, threats[j]);
            if (t) left.push(t);
        }
        const r2 = r - pl.cost;
        const val = ev + (r2 > 0
            ? searchTurn(T, S2, r2, depth + 1, left, ctx).val
            : evalLeaf(T, S2, ctx, left, []));
        if (val > best.val) best = { val, first: pl.verts[0] };
    }
    return best;
}

function legalFallback(T, S, me) {
    for (let v = 0; v < T.V; v++) if (S.vo[v] === -1) return v;
    for (let v = 0; v < T.V; v++) {
        const o = S.vo[v];
        if (o !== me && !isProtected(T, S, v, o)) return v;
    }
    return -1;
}

export function chooseMove(context) {
    // Launches and passes go straight through. A plain corner from the shared
    // policy is held as a hint: under a standing big enclosure threat the
    // search decides instead, since one off-plan move there loses the region.
    const action = specialMove(context);
    const hint = Number.isInteger(action) && action >= 0;
    if (action && !hint) return action;
    const T = getTopo(context.connectivity);
    if (!T) return hint ? action : -1;
    const me = context.playerId;
    const players = Array.isArray(context.players) ? context.players : [];
    const scoresIn = Array.isArray(context.scores) ? context.scores : [];

    let slots = Math.max(players.length, scoresIn.length, me + 1, 2);
    for (const o of context.vertexOwners.values()) if (o + 1 > slots) slots = o + 1;
    for (const o of context.faceOwners.values()) if (o + 1 > slots) slots = o + 1;

    const S = {
        vo: new Int8Array(T.V).fill(-1),
        fo: new Int8Array(T.F).fill(-1),
        box: new Uint8Array(T.F),
        sc: new Int16Array(slots)
    };
    for (const [v, o] of context.vertexOwners) S.vo[v] = o;
    for (const [f, o] of context.faceOwners) S.fo[f] = o;
    for (let i = 0; i < scoresIn.length; i++) S.sc[i] = scoresIn[i] || 0;
    const boxes = context.mysteryBoxData;
    for (let f = 0; f < T.F; f++) {
        if (T.pent[f]) S.box[f] = boxes ? (boxes.has(f) && boxes.get(f) !== false ? 1 : 0) : 1;
    }

    const fallback = legalFallback(T, S, me);
    if (fallback === -1) return hint ? action : -1;

    const opps = [];
    const budget = new Array(slots).fill(TURN_MOVES);
    const playerCount = Math.max(players.length, scoresIn.length, 2);
    for (let p = 0; p < slots; p++) {
        if (p === me) continue;
        if (p >= playerCount) continue;
        opps.push(p);
        const meta = players.find(pl => pl && pl.id === p);
        const penalty = meta && meta.nextTurnPenalty ? meta.nextTurnPenalty : 0;
        budget[p] = Math.max(1, TURN_MOVES - penalty);
    }

    const small = T.V <= 100;
    const mid = T.V <= 200;
    const ctx = {
        me,
        opps,
        budget,
        winT: Math.floor((T.F - T.fallout.size) / playerCount) + 1,
        rng: typeof context.rng === 'function' ? context.rng : Math.random,
        widths: small ? [10, 5, 3, 1] : mid ? [8, 4, 2, 1] : [5, 2, 1],
        plansPerDepth: small ? [6, 3, 2] : mid ? [5, 3, 2] : [4, 2],
        NT: small ? 20 : mid ? 16 : 10,
        KD: small ? 8 : mid ? 7 : 5,
        KS: small ? 4 : 3,
        guard: new Map(),
        nodes: 0,
        nodeCap: small ? 5000 : mid ? 4000 : 2500
    };

    const r = Math.max(1, context.movesRemaining | 0);
    const threats = buildThreats(T, S, ctx);
    if (hint && ctx.guard.size === 0) return action;
    const best = searchTurn(T, S, r, 0, threats, ctx);

    const v = best.first;
    if (Number.isInteger(v) && v >= 0 && v < T.V) {
        const o = S.vo[v];
        if (o === -1 || (o !== me && !isProtected(T, S, v, o))) return v;
    }
    return fallback;
}
