import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
/**
 * Fable 5.2 High: bakeoff bot for The Game of Land (strategy id: fable-5-2-high).
 *
 * Strategy: beam search over the bot's own turn (up to 3 planned moves) on an
 * exact rule simulation (flood-fill enclosures, steals, majority stop), scored
 * by a static potential evaluation: tiles owned, mystery-box expectation, and
 * for every unowned tile the cost in moves for each player to complete it
 * (empty vertex 1, vulnerable enemy puck 2, protected enemy puck = never),
 * with tiles only one player can still complete valued highest and potential
 * fading when it exceeds the moves left before the board fills. The best plans
 * are then re-scored after the next player's strongest reply turn.
 *
 * Enclosures: an exact finder enumerates wall closures costing up to 3 moves
 * (including steal + place on a vulnerable enemy puck) for any player. Our own
 * closures are injected as plans, the next player's closures are used as
 * replies when scoring plans, and one extra plan greedily plugs gaps or steals
 * vulnerable wall pucks until the remaining exact threat is smallest.
 *
 * Pure local JavaScript: no clock, no cross-game state, fixed work budgets
 * (scaled by context.budgetMs), randomness only through context.rng.
 */

import { buildBoardGraph } from '../AIEngine.js';

// ---------------------------------------------------------------------------
// Tunables
// ---------------------------------------------------------------------------
const WIN = 40;        // value of a majority win, in tiles
const BOX_BASE = presentValue(.5, 1.5, .8);  // expected tile swing of opening a mystery box (bomb excluded)
const BOX_POT = 0.6;   // extra potential weight of an unopened pentagon
const SHARE = 0.6;     // average share of a tile's cost actually paid (neighbors share vertices)
const SLACK = 2;       // extra moves of budget beyond an even split of the empty vertices
const FADE = 6;        // moves over budget across which potential fades to zero
const BEAM_K = 10;     // beam width per level of our own turn
const BEAM_C = 16;     // global candidate moves tried per beam node (plus local ones)
const REPLY_M = 6;     // number of best plans checked against the opponent's reply
const REPLY_K = 5;     // beam width of the reply search
const REPLY_C = 12;    // candidates per node of the reply search
const OPTIMISM = 0.15; // weight of the pre-reply value when ranking checked plans
const ENC_TESTS = 400;   // cap on exact enclosure simulations per finder call
const ENC_PLANS = 3;     // own enclosure plans injected into the search
const ENC_DEFENSES = 12; // defensive first moves tried against an enclosure threat
const ENC_WALK = 80;     // wall pucks walked from a threat when looking for vulnerable ones

const graphCache = new WeakMap();

function getGraph(connectivity) {
    let g = graphCache.get(connectivity);
    if (g) return g;
    const bg = buildBoardGraph(connectivity);
    if (!bg) return null;

    const V = bg.vertexCount;
    const F = bg.faceCount;
    const fOff = new Int32Array(F + 1);
    let tot = 0;
    for (let f = 0; f < F; f++) { fOff[f] = tot; tot += bg.faceVertices[f].length; }
    fOff[F] = tot;
    const fV = new Int16Array(tot);
    const fSize = new Uint8Array(F);
    const isPent = new Uint8Array(F);
    for (let f = 0; f < F; f++) {
        const vs = bg.faceVertices[f];
        fSize[f] = vs.length;
        isPent[f] = bg.faceIsPentagon[f];
        for (let i = 0; i < vs.length; i++) fV[fOff[f] + i] = vs[i];
    }
    // Goldberg boards are trivalent: 3 faces and 3 neighbors per vertex (-1 padded).
    const vF = new Int16Array(V * 3).fill(-1);
    const vN = new Int16Array(V * 3).fill(-1);
    for (let v = 0; v < V; v++) {
        const fs = bg.vertexToFaces[v];
        const ns = bg.vertexNeighbors[v];
        for (let k = 0; k < 3 && k < fs.length; k++) vF[v * 3 + k] = fs[k];
        for (let k = 0; k < 3 && k < ns.length; k++) vN[v * 3 + k] = ns[k];
    }
    const eOff = new Int32Array(F + 1);
    let et = 0;
    for (let f = 0; f < F; f++) { eOff[f] = et; et += bg.faceNeighbors[f].length; }
    eOff[F] = et;
    const eN = new Int16Array(et);
    const eA = new Int16Array(et);
    const eB = new Int16Array(et);
    for (let f = 0; f < F; f++) {
        const es = bg.faceNeighbors[f];
        for (let i = 0; i < es.length; i++) {
            eN[eOff[f] + i] = es[i].neighbor;
            eA[eOff[f] + i] = es[i].v1;
            eB[eOff[f] + i] = es[i].v2;
        }
    }

    g = {
        fallout: new Set(connectivity.fallout),
        V, F, fOff, fV, fSize, isPent, vF, vN, eOff, eN, eA, eB,
        // flood-fill scratch
        vis: new Uint8Array(F), queue: new Int16Array(F),
        // evaluation scratch (per-player parts sized lazily)
        pn: 0, filled: new Uint8Array(F), totProt: new Uint8Array(F), cnt: null, prot: null, val: null,
        // enclosure-finder scratch
        comp: new Int16Array(V), cc: new Uint8Array(V), stk: new Int16Array(V)
    };
    graphCache.set(connectivity, g);
    return g;
}

function ensureScratch(g, n) {
    if (g.pn === n) return;
    g.pn = n;
    g.cnt = new Uint8Array(n * g.F);
    g.prot = new Uint8Array(n * g.F);
    g.val = new Float64Array(n);
}

// ---------------------------------------------------------------------------
// Exact state
// ---------------------------------------------------------------------------
function cloneState(s) {
    return {
        vo: s.vo.slice(), fo: s.fo.slice(), box: s.box.slice(),
        tiles: s.tiles.slice(), bon: s.bon.slice(), dirty: s.dirty.slice(), won: s.won
    };
}

function isProtected(g, s, v, owner) {
    const vF = g.vF;
    const fo = s.fo;
    const b = v * 3;
    return (vF[b] >= 0 && fo[vF[b]] === owner) || (vF[b + 1] >= 0 && fo[vF[b + 1]] === owner) || (vF[b + 2] >= 0 && fo[vF[b + 2]] === owner);
}

/** Expected mystery-box swing for `p` opening pentagon `f` (bomb risk by adjacency). */
function openBox(g, fo, bon, p, f) {
    let own = 0;
    for (let e = g.eOff[f]; e < g.eOff[f + 1]; e++) {
        const o = fo[g.eN[e]];
        if (o === p) own++;
        else if (o >= 0) bon[o] -= PRESENT_ODDS.BOMB;
    }
    bon[p] += BOX_BASE - PRESENT_ODDS.BOMB * (1 + own);
}

/** Exact placement with flood-fill enclosure capture, smallest component first, stop at majority. */
function applyPlace(g, s, p, v, T) {
    const vo = s.vo;
    vo[v] = p;
    const vN = g.vN;
    let deg = 0;
    for (let k = 0; k < 3; k++) {
        const nb = vN[v * 3 + k];
        if (nb >= 0 && vo[nb] === p) deg++;
    }
    if (deg < 2 && !s.dirty[p]) return 0;
    s.dirty[p] = 0;

    const F = g.F;
    const { eOff, eN, eA, eB, vis, queue } = g;
    const fo = s.fo;
    vis.fill(0);
    const half = F / 2;
    let tail = 0;
    let comps = null;
    for (let i = 0; i < F; i++) {
        if (vis[i]) continue;
        const start = tail;
        let head = tail;
        queue[tail++] = i;
        vis[i] = 1;
        while (head < tail) {
            const cur = queue[head++];
            for (let e = eOff[cur]; e < eOff[cur + 1]; e++) {
                const nb = eN[e];
                if (vis[nb]) continue;
                if (vo[eA[e]] === p && vo[eB[e]] === p) continue;
                vis[nb] = 1;
                queue[tail++] = nb;
            }
        }
        const size = tail - start;
        if (size < half) {
            for (let k = start; k < tail; k++) {
                if (fo[queue[k]] !== p) {
                    if (!comps) comps = [];
                    comps.push(size * 4096 + start);
                    break;
                }
            }
        }
    }
    if (!comps) return 0;
    if (comps.length > 1) comps.sort((a, b) => (a >> 12) - (b >> 12) || a - b);

    const { fOff, fV, isPent } = g;
    let captured = 0;
    for (let c = 0; c < comps.length; c++) {
        const size = comps[c] >> 12;
        const start = comps[c] & 4095;
        for (let k = start; k < start + size; k++) {
            const f = queue[k];
            const prev = fo[f];
            if (prev === p || g.fallout.has(f)) continue;
            if (prev >= 0) s.tiles[prev]--;
            s.tiles[p]++;
            fo[f] = p;
            captured++;
            for (let i = fOff[f]; i < fOff[f + 1]; i++) vo[fV[i]] = p;
            if (isPent[f] && s.box[f]) {
                s.box[f] = 0;
                openBox(g, fo, s.bon, p, f);
            }
        }
        if (s.tiles[p] >= T) { s.won = p; break; }
    }
    if (captured) s.dirty[p] = 1;
    return captured;
}

// ---------------------------------------------------------------------------
// Static potential evaluation
// ---------------------------------------------------------------------------
// Value (in tiles) of an unowned face a player can still complete directly, by move cost.
// BASE: anyone may still take or block it. EXCL: the player has a protected puck on it,
// so no opponent can ever complete it directly.
const BASE = new Float64Array(24);
const EXCL = new Float64Array(24);
(() => {
    const b = [0.95, 0.56, 0.32, 0.17, 0.08, 0.03, 0.012, 0.006, 0.003];
    const e = [0.97, 0.85, 0.74, 0.62, 0.50, 0.40, 0.32, 0.26, 0.21, 0.17, 0.14];
    for (let i = 0; i < 24; i++) {
        BASE[i] = i < b.length ? b[i] : 0.002;
        EXCL[i] = i < e.length ? e[i] : 0.1;
    }
})();

const bucketW = new Float64Array(24);
const bucketN = new Int32Array(24);

function evaluate(g, s, n, me) {
    const { V, F, vF, fSize } = g;
    const vo = s.vo; const fo = s.fo; const box = s.box;
    const filled = g.filled; const totProt = g.totProt; const cnt = g.cnt; const prot = g.prot;
    const val = g.val;
    filled.fill(0); totProt.fill(0); cnt.fill(0); prot.fill(0);
    let empties = 0;
    for (let v = 0; v < V; v++) {
        const o = vo[v];
        if (o < 0) { empties++; continue; }
        const b = v * 3;
        const f0 = vF[b]; const f1 = vF[b + 1]; const f2 = vF[b + 2];
        const oF = o * F;
        filled[f0]++; filled[f1]++; filled[f2]++;
        cnt[oF + f0]++; cnt[oF + f1]++; cnt[oF + f2]++;
        if (fo[f0] === o || fo[f1] === o || fo[f2] === o) {
            prot[oF + f0]++; prot[oF + f1]++; prot[oF + f2]++;
            totProt[f0]++; totProt[f1]++; totProt[f2]++;
        }
    }
    const budget = empties / n + SLACK;
    for (let p = 0; p < n; p++) {
        const pF = p * F;
        bucketW.fill(0); bucketN.fill(0);
        let fresh = 0;
        for (let f = 0; f < F; f++) {
            if (fo[f] >= 0) continue;
            const pp = prot[pF + f];
            if (totProt[f] !== pp) continue;
            const own = cnt[pF + f];
            const cost = fSize[f] + filled[f] - 2 * own;
            const w = (pp > 0 ? EXCL[cost] : BASE[cost]) * (box[f] ? 1 + BOX_POT : 1);
            if (own === 0) { fresh += w; continue; } // untouched faces never consume budget
            bucketN[cost]++;
            bucketW[cost] += w;
        }
        let v = s.tiles[p] + s.bon[p] + bucketW[0] + fresh;
        let cum = 0;
        for (let c = 1; c < 24; c++) {
            const k = bucketN[c];
            if (k === 0) continue;
            const step = c * SHARE < 1 ? 1 : c * SHARE;
            const end = cum + k * step;
            if (end <= budget) {
                v += bucketW[c];
            } else {
                // average fade factor over the faces of this bucket
                let acc = 0;
                for (let i = 1; i <= k; i++) {
                    const over = cum + i * step - budget;
                    acc += over <= 0 ? 1 : (over >= FADE ? 0 : 1 - over / FADE);
                }
                v += bucketW[c] * acc / k;
            }
            cum = end;
        }
        val[p] = v;
    }
    let best = -1e9;
    for (let q = 0; q < n; q++) if (q !== me && val[q] > best) best = val[q];
    return val[me] - best;
}

// ---------------------------------------------------------------------------
// Enclosure finder
// ---------------------------------------------------------------------------
/** Read-only: tiles `p` would capture if its walls were checked now (stolen tiles count twice). */
function enclosedGain(g, s, p) {
    const F = g.F;
    const { eOff, eN, eA, eB, vis, queue } = g;
    const vo = s.vo; const fo = s.fo;
    vis.fill(0);
    const half = F / 2;
    let tail = 0;
    let gain = 0;
    for (let i = 0; i < F; i++) {
        if (vis[i]) continue;
        const start = tail;
        let head = tail;
        queue[tail++] = i;
        vis[i] = 1;
        while (head < tail) {
            const cur = queue[head++];
            for (let e = eOff[cur]; e < eOff[cur + 1]; e++) {
                const nb = eN[e];
                if (vis[nb]) continue;
                if (vo[eA[e]] === p && vo[eB[e]] === p) continue;
                vis[nb] = 1;
                queue[tail++] = nb;
            }
        }
        if (tail - start < half) {
            for (let k = start; k < tail; k++) {
                const o = fo[queue[k]];
                if (o !== p && !g.fallout.has(queue[k])) gain += o >= 0 ? 2 : 1;
            }
        }
    }
    return gain;
}

/**
 * Find cheap wall closures for `p`: vertex sets costing at most `budget` (<= 3) moves
 * (empty vertex 1, vulnerable enemy puck 2 = steal + place) that complete a cycle with
 * p's existing puck chains. Every candidate set is verified by exact flood fill.
 * Returns up to `maxOut` sets { gain, cost, verts }, best first.
 */
function findEnclosures(g, s, p, budget, maxOut) {
    const { V, vN } = g;
    const vo = s.vo;
    const { comp, cc, stk } = g;

    // Label p's connected puck chains.
    comp.fill(-1);
    let nc = 0;
    for (let v0 = 0; v0 < V; v0++) {
        if (vo[v0] !== p || comp[v0] >= 0) continue;
        let sp = 0;
        stk[sp++] = v0;
        comp[v0] = nc;
        while (sp > 0) {
            const v = stk[--sp];
            for (let k = 0; k < 3; k++) {
                const nb = vN[v * 3 + k];
                if (nb >= 0 && vo[nb] === p && comp[nb] < 0) { comp[nb] = nc; stk[sp++] = nb; }
            }
        }
        nc++;
    }
    if (nc === 0) return [];

    // Move cost of turning each vertex into a p puck (0 = not available).
    for (let v = 0; v < V; v++) {
        const o = vo[v];
        cc[v] = o === p ? 0 : (o < 0 ? 1 : (isProtected(g, s, v, o) ? 0 : 2));
    }
    const compAt = (v, k) => { const nb = vN[v * 3 + k]; return nb >= 0 ? comp[nb] : -1; };
    const touches = (v, c) => compAt(v, 0) === c || compAt(v, 1) === c || compAt(v, 2) === c;
    const shareComp = (a, b) => {
        for (let k = 0; k < 3; k++) { const c = compAt(a, k); if (c >= 0 && touches(b, c)) return true; }
        return false;
    };

    const results = [];
    const tested = new Set();
    let tests = 0;
    const test = (a, b, c) => {
        if (tests >= ENC_TESTS) return;
        let x = a; let y = b; let z = c;
        if (y >= 0 && x > y) { const t = x; x = y; y = t; }
        if (z >= 0 && y > z) { const t = y; y = z; z = t; }
        if (y >= 0 && x > y) { const t = x; x = y; y = t; }
        const key = (x * 1024 + (y + 1)) * 1024 + (z + 1);
        if (tested.has(key)) return;
        tested.add(key);
        tests++;
        const oa = vo[a]; const ob = b >= 0 ? vo[b] : 0; const oc = c >= 0 ? vo[c] : 0;
        vo[a] = p; if (b >= 0) vo[b] = p; if (c >= 0) vo[c] = p;
        const gain = enclosedGain(g, s, p);
        vo[a] = oa; if (b >= 0) vo[b] = ob; if (c >= 0) vo[c] = oc;
        if (gain > 0) {
            const verts = c >= 0 ? [a, b, c] : (b >= 0 ? [a, b] : [a]);
            results.push({ gain, cost: cc[a] + (b >= 0 ? cc[b] : 0) + (c >= 0 ? cc[c] : 0), verts });
        }
    };

    // Links: new-vertex paths joining two different chains, grouped by chain pair.
    const links = new Map();
    const addLink = (x, y, a, b, cost) => {
        const key = x < y ? x * 4096 + y : y * 4096 + x;
        let arr = links.get(key);
        if (!arr) links.set(key, arr = []);
        arr.push({ a, b, cost });
    };

    for (let a = 0; a < V; a++) {
        const ca = cc[a];
        if (ca === 0 || ca > budget) continue;
        const c0 = compAt(a, 0); const c1 = compAt(a, 1); const c2 = compAt(a, 2);
        // one vertex closing a chain onto itself
        if ((c0 >= 0 && (c0 === c1 || c0 === c2)) || (c1 >= 0 && c1 === c2)) test(a, -1, -1);
        if (ca < budget) {
            if (c0 >= 0 && c1 >= 0 && c0 !== c1) addLink(c0, c1, a, -1, ca);
            if (c0 >= 0 && c2 >= 0 && c0 !== c2) addLink(c0, c2, a, -1, ca);
            if (c1 >= 0 && c2 >= 0 && c1 !== c2) addLink(c1, c2, a, -1, ca);
        }
        for (let k = 0; k < 3; k++) {
            const b = vN[a * 3 + k];
            if (b < 0 || cc[b] === 0) continue;
            // adjacent pair a-b
            if (b > a && ca + cc[b] <= budget) {
                if (shareComp(a, b)) test(a, b, -1);
                if (ca + cc[b] < budget) {
                    for (let i = 0; i < 3; i++) {
                        const x = compAt(a, i);
                        if (x < 0) continue;
                        for (let j = 0; j < 3; j++) {
                            const y = compAt(b, j);
                            if (y >= 0 && y !== x) addLink(x, y, a, b, ca + cc[b]);
                        }
                    }
                }
            }
            // path a-b-c of three empty vertices (b in the middle is `a` here)
            if (budget >= 3 && ca === 1 && cc[b] === 1) {
                for (let k2 = k + 1; k2 < 3; k2++) {
                    const c = vN[a * 3 + k2];
                    if (c >= 0 && cc[c] === 1 && shareComp(b, c)) test(b, a, c);
                }
            }
        }
    }

    // Two parallel links between the same pair of chains.
    const singles = new Map(); // chain -> [{ other, v }] for cost-1 single-vertex links
    for (const [key, arr] of links) {
        const x = Math.floor(key / 4096); const y = key % 4096;
        for (let i = 0; i < arr.length; i++) {
            const li = arr[i];
            if (li.b < 0 && li.cost === 1) {
                if (!singles.has(x)) singles.set(x, []);
                if (!singles.has(y)) singles.set(y, []);
                singles.get(x).push({ other: y, v: li.a });
                singles.get(y).push({ other: x, v: li.a });
            }
            for (let j = i + 1; j < arr.length; j++) {
                const lj = arr[j];
                if (li.cost + lj.cost > budget) continue;
                if (li.a === lj.a || li.a === lj.b || (li.b >= 0 && (li.b === lj.a || li.b === lj.b))) continue;
                if (li.b >= 0 && lj.b >= 0) continue; // would need 4 vertices
                if (li.b >= 0) test(li.a, li.b, lj.a);
                else if (lj.b >= 0) test(li.a, lj.a, lj.b);
                else test(li.a, lj.a, -1);
            }
        }
    }
    // Three single-vertex links forming a triangle of chains.
    if (budget >= 3) {
        for (const [x, arr] of singles) {
            for (const l1 of arr) {
                const y = l1.other;
                if (y <= x) continue;
                const arrY = singles.get(y);
                for (const l2 of arrY) {
                    const z = l2.other;
                    if (z <= y || l2.v === l1.v) continue;
                    const back = links.get(x * 4096 + z);
                    if (!back) continue;
                    for (const l3 of back) {
                        if (l3.b < 0 && l3.cost === 1 && l3.a !== l1.v && l3.a !== l2.v) test(l1.v, l2.v, l3.a);
                    }
                }
            }
        }
    }

    results.sort((r1, r2) => r2.gain - r1.gain || r1.cost - r2.cost || r1.verts[0] - r2.verts[0]);
    return results.length > maxOut ? results.slice(0, maxOut) : results;
}

/** Apply an enclosure set for p (steal first where an enemy puck sits) on a clone of s. */
function applySet(g, s, p, verts, T) {
    const c = cloneState(s);
    for (let i = 0; i < verts.length && c.won < 0; i++) {
        const v = verts[i];
        if (c.vo[v] >= 0) c.vo[v] = -1;
        applyPlace(g, c, p, v, T);
    }
    return c;
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------
function isLegal(g, s, p, v) {
    const o = s.vo[v];
    if (o < 0) return true;
    return o !== p && !isProtected(g, s, v, o);
}

/** Apply a move (place or steal) for p on a fresh clone of s. */
function childOf(g, s, p, v, T) {
    const c = cloneState(s);
    if (c.vo[v] < 0) applyPlace(g, c, p, v, T);
    else c.vo[v] = -1;
    return c;
}

function leafValue(g, s, n, p) {
    if (s.won >= 0) return s.won === p ? WIN : -WIN;
    return evaluate(g, s, n, p);
}

/**
 * Beam search over one player's turn (up to 3 planned moves).
 * Returns final-depth nodes sorted best-first for `p`: { rootV, st, val }.
 */
function searchTurn(g, s0, n, p, m, T, K, C, rng) {
    const { V, vF, fOff, fV } = g;
    const l1 = [];
    const vo0 = s0.vo;
    for (let v = 0; v < V; v++) {
        const o = vo0[v];
        if (o >= 0 && (o === p || isProtected(g, s0, v, o))) continue;
        const st = childOf(g, s0, p, v, T);
        l1.push({ v, st, val: leafValue(g, st, n, p) + (rng ? rng() * 1e-6 : 0), rootV: v, a: v, b: -1 });
    }
    l1.sort((x, y) => y.val - x.val);
    const depth = Math.min(m, 3);
    let frontier = l1;
    for (let d = 2; d <= depth && frontier.length > 0; d++) {
        if (frontier[0].st.won === p) break;
        const nextNodes = [];
        const seen = new Set();
        const lim = Math.min(K, frontier.length);
        for (let ni = 0; ni < lim; ni++) {
            const node = frontier[ni];
            if (node.st.won >= 0) { nextNodes.push(node); continue; }
            const used = new Set();
            const cand = [];
            const push = (v) => {
                if (v < 0 || used.has(v)) return;
                used.add(v);
                if (isLegal(g, node.st, p, v)) cand.push(v);
            };
            for (let i = 0; i < l1.length && cand.length < C; i++) push(l1[i].v);
            const lv = node.v;
            push(lv);
            for (let k = 0; k < 3; k++) {
                const f = vF[lv * 3 + k];
                if (f < 0) continue;
                for (let i = fOff[f]; i < fOff[f + 1]; i++) push(fV[i]);
            }
            for (const v of cand) {
                // order-insensitive dedup of the move multiset
                let x = node.a; let y = node.b; let z = v;
                if (y < 0) { y = z; z = -1; if (x > y) { const t = x; x = y; y = t; } } else {
                    if (x > y) { const t = x; x = y; y = t; }
                    if (y > z) { const t = y; y = z; z = t; }
                    if (x > y) { const t = x; x = y; y = t; }
                }
                const canon = (x * 1024 + y) * 1024 + z;
                if (seen.has(canon)) continue;
                seen.add(canon);
                const st = childOf(g, node.st, p, v, T);
                nextNodes.push({ v, st, val: leafValue(g, st, n, p) + (rng ? rng() * 1e-6 : 0), rootV: node.rootV, a: x, b: y });
            }
        }
        if (nextNodes.length === 0) break;
        nextNodes.sort((x, y) => y.val - x.val);
        frontier = nextNodes;
    }
    return frontier;
}

export function chooseMove(context) {
    const action = specialMove(context);
    if (action) return action;
    const {
        connectivity, vertexOwners, faceOwners, mysteryBoxData = null,
        playerId, movesRemaining = 1, players = [], scores = [], rng = Math.random, budgetMs = 100
    } = context;
    const g = getGraph(connectivity);
    if (!g) return -1;
    const { V, F } = g;

    // Player order: `players` array order is turn order. Unknown owner ids found on the
    // board are appended so their pucks are never mistaken for empty vertices.
    const ids = players.length ? players.map(pl => pl.id) : Array.from({ length: Math.max(2, scores.length) }, (_, i) => i);
    if (!ids.includes(playerId)) ids.push(playerId);
    for (const id of vertexOwners.values()) if (!ids.includes(id)) ids.push(id);
    for (const id of faceOwners.values()) if (!ids.includes(id)) ids.push(id);
    const n = ids.length;
    const idxOf = new Map();
    ids.forEach((id, i) => idxOf.set(id, i));
    const me = idxOf.get(playerId);
    const T = Math.floor((F - g.fallout.size) / Math.max(1, players.length || n)) + 1;
    ensureScratch(g, n);

    const root = {
        vo: new Int8Array(V).fill(-1), fo: new Int8Array(F).fill(-1), box: new Uint8Array(F),
        tiles: new Int16Array(n), bon: new Float64Array(n), dirty: new Uint8Array(n), won: -1
    };
    for (const [v, id] of vertexOwners) {
        const i = idxOf.get(id);
        if (i !== undefined && v >= 0 && v < V) root.vo[v] = i;
    }
    for (const [f, id] of faceOwners) {
        const i = idxOf.get(id);
        if (i !== undefined && f >= 0 && f < F) { root.fo[f] = i; root.tiles[i]++; }
    }
    for (let f = 0; f < F; f++) {
        if (g.isPent[f]) root.box[f] = !mysteryBoxData || (mysteryBoxData.has(f) && mysteryBoxData.get(f) !== false) ? 1 : 0;
    }
    root.dirty[me] = 1; // engine re-checks the whole board on every placement

    const m = Math.max(1, movesRemaining | 0);
    const turnMoves = m > 6 ? m : 3;
    const next = me + 1 === n ? 0 : me + 1;
    // Fixed work budget: scaled by the requested time and shrunk on boards larger than Medium.
    const scale = Math.max(0.25, Math.min(2, budgetMs / 100)) * Math.min(1, 200 / V);
    const K = Math.max(2, Math.round(BEAM_K * scale));
    const C = Math.max(4, Math.round(BEAM_C * scale));

    const leaves = searchTurn(g, root, n, me, m, T, K, C, rng);
    if (leaves.length === 0) return -1;
    if (leaves.length === 1 || leaves[0].st.won === me) return leaves[0].rootV;

    const M = Math.min(leaves.length, Math.max(1, Math.round(REPLY_M * scale)));
    const K2 = Math.max(2, Math.round(REPLY_K * scale));
    const C2 = Math.max(4, Math.round(REPLY_C * scale));
    const plans = leaves.slice(0, M);

    // Finish a forced first step with the best continuation for the moves left this turn.
    const addPlan = (rootV, st, left) => {
        if (st.won < 0 && left > 0) {
            const sub = searchTurn(g, st, n, me, left, T, K, C, null);
            if (sub.length > 0) st = sub[0].st;
        }
        plans.push({ rootV, st, val: leafValue(g, st, n, me) });
    };

    // Offense: wall closures (including steal + place) that the beam's pruning would miss.
    const mine = findEnclosures(g, root, me, Math.min(3, m), ENC_PLANS);
    for (const e of mine) {
        if (e.gain < 2 && e.cost < 2) continue; // plain one-move single captures are already searched
        addPlan(e.verts[0], applySet(g, root, me, e.verts, T), m - e.cost);
    }

    // Defense: if the next player can close a multi-tile loop next turn, build one plan that
    // greedily plugs gaps or steals vulnerable wall pucks until the exact threat is smallest.
    if (n > 1) {
        const oppBudget = Math.min(3, turnMoves);
        let st = root;
        let first = -1;
        let left = m;
        let threats = findEnclosures(g, st, next, oppBudget, ENC_PLANS);
        while (left > 0 && threats.length > 0 && threats[0].gain >= 2) {
            const cands = [];
            const addCand = (v) => {
                if (cands.length < ENC_DEFENSES && !cands.includes(v) && isLegal(g, st, me, v)) cands.push(v);
            };
            // The gaps themselves, then the threatening wall walked outward from them: any
            // vulnerable wall puck is a valid break, however far from the gap it sits.
            const walk = [];
            const walked = new Set();
            for (const th of threats) {
                if (th.gain < 2) continue;
                for (const v of th.verts) {
                    addCand(v);
                    if (!walked.has(v)) { walked.add(v); walk.push(v); }
                }
            }
            for (let wi = 0; wi < walk.length && wi < ENC_WALK && cands.length < ENC_DEFENSES; wi++) {
                for (let k = 0; k < 3; k++) {
                    const nb = g.vN[walk[wi] * 3 + k];
                    if (nb < 0 || walked.has(nb) || st.vo[nb] !== next) continue;
                    walked.add(nb);
                    walk.push(nb);
                    addCand(nb);
                }
            }
            let best = null;
            for (const d of cands) {
                const c = childOf(g, st, me, d, T);
                const enc = c.won >= 0 ? [] : findEnclosures(g, c, next, oppBudget, ENC_PLANS);
                let danger = 0;
                // Cheaper closures are more dangerous, so a plug or a steal that only raises the
                // closing cost still counts as progress toward pushing it past one turn.
                for (let i = 0; i < enc.length; i++) danger += enc[i].gain * (i === 0 ? 100 : 1) * (4 - enc[i].cost);
                const val = leafValue(g, c, n, me);
                if (!best || danger < best.danger || (danger === best.danger && val > best.val)) best = { d, st: c, enc, danger, val };
            }
            if (!best) break;
            if (first < 0) first = best.d;
            st = best.st;
            threats = best.enc;
            left--;
            if (st.won >= 0) break;
        }
        if (first >= 0) addPlan(first, st, left);
    }

    // Reply check: score each plan after the next player's strongest turn, found either by
    // the reply beam or by the exact enclosure finder.
    let bestV = plans[0].rootV;
    let bestVal = -Infinity;
    for (let i = 0; i < plans.length; i++) {
        const plan = plans[i];
        let val;
        if (plan.st.won >= 0) {
            val = plan.st.won === me ? WIN : -WIN;
        } else {
            const replies = searchTurn(g, plan.st, n, next, turnMoves, T, K2, C2, null);
            val = replies.length === 0 ? plan.val : leafValue(g, replies[0].st, n, me);
            const encs = findEnclosures(g, plan.st, next, Math.min(3, turnMoves), 2);
            for (const e of encs) {
                const v2 = leafValue(g, applySet(g, plan.st, next, e.verts, T), n, me);
                if (v2 < val) val = v2;
            }
        }
        val += plan.val * OPTIMISM;
        if (val > bestVal) { bestVal = val; bestV = plan.rootV; }
    }
    return bestV;
}
