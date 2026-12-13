// Shared Astra search. Both policies see the same public board and use the
// same enclosure rules. Each supplies its own tactics and reply evaluation.
import { PRESENT_ODDS, presentValue } from './Presents.js';
import { buildBoardGraph, isVertexProtected, simulateCaptures } from './AIEngine.js';
import { evaluateGameEnd } from './GameEngine.js';

const WIN = 100000;
// Value of an unfinished tile indexed by the number of clicks to finish it.
const DEVELOPMENT = [86, 64, 46, 32, 20, 10, 4, 1.8, 0.8, 0.3, 0.1, 0, 0, 0, 0];
const RING = Float64Array.from({ length: 80 }, (_, cost) => 0.86 ** cost);

function owners(array, size) {
    return {
        size,
        get: i => array[i] < 0 ? undefined : array[i],
        has: i => array[i] >= 0
    };
}

function snapshot(context, graph, count) {
    const vertices = new Int8Array(graph.vertexCount).fill(-1);
    const faces = new Int8Array(graph.faceCount).fill(-1);
    const locked = new Uint8Array(graph.vertexCount);
    const scores = new Int16Array(count);
    for (const [v, owner] of context.vertexOwners) vertices[v] = owner;
    for (const [f, owner] of context.faceOwners) {
        faces[f] = owner;
        scores[owner]++;
        for (const v of graph.faceVertices[f]) if (vertices[v] === owner) locked[v] = 1;
    }
    if (context.scores?.length === count) scores.set(context.scores);
    return { vertices, faces, locked, scores, filled: context.vertexOwners.size,
        claimed: context.faceOwners.size, reward: 0,
        hash: 0, first: -1, value: 0, terminal: false };
}

// Enemy protected pucks force all their incident faces to lie on the same side
// of any feasible wall. Contract those faces to discover attackable continents,
// including their compulsory outer layer. Also try adding neighboring regions.
function enclosureTargets(env, state, player) {
    const g = env.graph;
    const parent = Int32Array.from(g.faceVertices, (_, i) => i);
    function root(i) {
        while (parent[i] !== i) {
            parent[i] = parent[parent[i]];
            i = parent[i];
        }
        return i;
    }
    for (let v = 0; v < g.vertexCount; v++) {
        if (!state.locked[v] || state.vertices[v] === player) continue;
        const adjacent = g.vertexToFaces[v];
        for (let i = 1; i < adjacent.length; i++) parent[root(adjacent[i])] = root(adjacent[0]);
    }
    const groups = new Map();
    for (let f = 0; f < g.faceCount; f++) {
        const key = root(f);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(f);
    }

    const targets = [];
    const seen = new Set();
    const inside = new Uint8Array(g.faceCount);
    function consider(region) {
        if (region.length < 2 || region.length >= g.faceCount / 2) return;
        let gain = 0;
        for (const f of region) {
            inside[f] = 1;
            if (state.faces[f] !== player && !g.fallout.has(f)) gain++;
        }
        if (gain >= 2 || (gain && region.some(f => state.faces[f] >= 0 && state.faces[f] !== player))) {
            const rim = new Set();
            let cost = 0;
            for (const f of region) {
                for (const edge of g.faceNeighbors[f]) {
                    if (inside[edge.neighbor]) continue;
                    for (const v of [edge.v1, edge.v2]) {
                        if (rim.has(v)) continue;
                        rim.add(v);
                        if (state.vertices[v] !== player) cost += state.vertices[v] < 0 ? 1 : 2;
                    }
                }
                if (cost > 8) break;
            }
            if (cost > 0 && cost <= 8) {
                const key = [...region].sort((a, b) => a - b).join(',');
                if (!seen.has(key)) {
                    seen.add(key);
                    targets.push({ player, region, rim: [...rim], rank: gain * RING[cost] });
                }
            }
        }
        for (const f of region) inside[f] = 0;
    }
    for (const [id, region] of groups) {
        consider(region);
        if (region.length >= g.faceCount / 2) continue;
        const neighbors = new Set();
        for (const f of region) {
            for (const edge of g.faceNeighbors[f]) {
                const neighbor = root(edge.neighbor);
                if (neighbor !== id) neighbors.add(neighbor);
            }
        }
        // Adjacent pairs, three-face pockets, and a ring one tile farther out.
        for (const neighbor of neighbors) {
            if (neighbor > id) consider(region.concat(groups.get(neighbor)));
        }
        if (region.length === 1) {
            const edges = g.faceNeighbors[region[0]];
            for (let i = 0; i < edges.length; i++) {
                const a = root(edges[i].neighbor);
                const b = root(edges[(i + 1) % edges.length].neighbor);
                if (a !== b && id < a && id < b) consider(region.concat(groups.get(a), groups.get(b)));
            }
            if (neighbors.size === edges.length) consider(region.concat(...[...neighbors].map(n => groups.get(n))));
        }
    }

    // Trace open chains between existing walls. Flood fill certifies the
    // enclosed area, regardless of its shape or of other pucks inside.
    const reach = new Uint8Array(g.vertexCount);
    for (let v = 0; v < reach.length; v++) {
        for (const n of g.vertexNeighbors[v]) if (state.vertices[n] === player) reach[v]++;
    }
    const path = [];
    const inPath = new Uint8Array(g.vertexCount);
    const vo = owners(state.vertices, state.filled);
    const fo = owners(state.faces, state.claimed);
    let probes = Math.min(160, Math.floor(14000 / g.faceCount) + 12);
    function trace(v, cost) {
        if (probes <= 0 || state.vertices[v] === player || state.locked[v] || inPath[v]) return;
        cost += state.vertices[v] < 0 ? 1 : 2;
        if (cost > 5) return;
        path.push(v);
        inPath[v] = 1;
        const closes = path.length === 1 ? reach[v] >= 2 : reach[v] && v > path[0];
        if (closes) {
            probes--;
            const capture = simulateCaptures(g, vo, fo, player, path);
            for (const region of capture.capturedComponents) consider(region);
        }
        if (cost < 5 && (path.length === 1 || !reach[v])) {
            for (const next of g.vertexNeighbors[v]) trace(next, cost);
        }
        path.pop();
        inPath[v] = 0;
    }
    for (let v = 0; v < reach.length && probes > 0; v++) if (reach[v]) trace(v, 0);
    targets.sort((a, b) => b.rank - a.rank);
    return targets.slice(0, 14);
}

// Three faces meet at each vertex. A split among those faces cuts exactly
// two dual edges. Giving an edge the sum of its two puck costs therefore
// makes the minimum cut the cheapest enclosing wall (up to a factor of two).
function cutNetwork(g, state, player) {
    const source = g.faceCount, sink = source + 1, count = sink + 1;
    const head = new Int32Array(count).fill(-1);
    const to = [], next = [], base = [], outward = [], inward = [];
    function add(a, b, forward, reverse) {
        const i = to.length;
        to.push(b, a);
        next.push(head[a], head[b]);
        base.push(forward, reverse);
        head[a] = i;
        head[b] = i + 1;
        return i;
    }
    const cost = state.vertices.map((owner, v) =>
        owner === player ? (state.locked[v] ? 0 : 1) : owner < 0 ? 10 : 32);
    for (let f = 0; f < g.faceCount; f++) {
        for (const { neighbor, v1, v2 } of g.faceNeighbors[f]) {
            if (neighbor <= f) continue;
            const blocked = [v1, v2].some(v => state.locked[v] && state.vertices[v] !== player);
            const price = blocked ? 8192 : cost[v1] + cost[v2] + 1;
            add(f, neighbor, price, price);
        }
        const landValue = g.fallout.has(f) || state.faces[f] === player ? 0 : state.faces[f] < 0 ? 5 : 14;
        inward.push(add(source, f, landValue, 0));
        outward.push(add(f, sink, 0, 0));
    }
    const initial = Int32Array.from(base);
    const cap = new Int32Array(base.length);
    const level = new Int32Array(count), cursor = new Int32Array(count), queue = new Int32Array(count);
    function augment(f, flow) {
        if (f === sink) return flow;
        while (cursor[f] !== -1) {
            const edge = cursor[f], n = to[edge];
            if (cap[edge] && level[n] === level[f] + 1) {
                const pushed = augment(n, Math.min(flow, cap[edge]));
                if (pushed) { cap[edge] -= pushed; cap[edge ^ 1] += pushed; return pushed; }
            }
            cursor[f] = next[edge];
        }
        return 0;
    }
    return function cut(order, inner, outer) {
        cap.set(initial);
        for (let i = 0; i < inner; i++) cap[inward[order[i]]] = 8192;
        for (let i = outer; i < order.length; i++) cap[outward[order[i]]] = 8192;
        let flow = 0;
        while (flow < 8192) {
            level.fill(-1);
            level[source] = 0;
            let first = 0, last = 0;
            queue[last++] = source;
            while (first < last) {
                const f = queue[first++];
                for (let e = head[f]; e !== -1; e = next[e]) {
                    const n = to[e];
                    if (cap[e] && level[n] < 0) { level[n] = level[f] + 1; queue[last++] = n; }
                }
            }
            if (level[sink] < 0) return order.filter(f => level[f] >= 0);
            cursor.set(head);
            let pushed;
            do { pushed = augment(source, 8192); flow += pushed; } while (pushed && flow < 8192);
        }
        return [];
    };
}

function sphereTargets(env, state) {
    const { graph: g, connectivity } = env;
    const points = connectivity.vertices;
    if (!Number.isFinite(points[0]?.x)) return;
    const centers = g.faceVertices.map(corners => {
        let x = 0, y = 0, z = 0;
        for (const v of corners) { x += points[v].x; y += points[v].y; z += points[v].z; }
        const norm = Math.hypot(x, y, z) || 1;
        return [x / norm, y / norm, z / norm];
    });
    const order = Array.from({ length: g.faceCount }, (_, f) => f);
    const dot = new Float64Array(g.faceCount);
    const half = Math.ceil(g.faceCount / 2) - 1;
    const sample = Math.max(1, Math.ceil(g.faceCount / (g.faceCount > 100 ? 14 : 42)));
    const players = [env.me, env.next];
    const cuts = players.map(p => cutNetwork(g, state, p));
    const lists = [[], []], keys = [new Set(), new Set()];
    const degree = new Uint8Array(g.vertexCount);
    for (let i = 0; i < centers.length; i += sample) {
        const [x, y, z] = centers[i];
        for (let f = 0; f < centers.length; f++) {
            const c = centers[f];
            dot[f] = c[0] * x + c[1] * y + c[2] * z;
        }
        order.sort((a, b) => dot[b] - dot[a] || a - b);
        for (let j = 0; j < players.length; j++) {
            const p = players[j];
            for (const fraction of [0.13, 0.55]) {
                const region = cuts[j](order, Math.max(1, Math.floor(half * fraction)), half);
                if (region.length < 2) continue;
                const key = region.sort((a, b) => a - b).join(',');
                if (keys[j].has(key)) continue;
                keys[j].add(key);
                degree.fill(0);
                let gain = 0, stolen = 0;
                for (const f of region) {
                    for (const v of g.faceVertices[f]) degree[v]++;
                    if (state.faces[f] !== p && !g.fallout.has(f)) {
                        gain++;
                        if (state.faces[f] >= 0) stolen++;
                    }
                }
                const rim = [];
                let cost = 0;
                for (let v = 0; v < degree.length; v++) {
                    if (!degree[v] || degree[v] === g.vertexToFaces[v].length) continue;
                    rim.push(v);
                    if (state.vertices[v] !== p) cost += state.vertices[v] < 0 ? 1 : 2;
                }
                if (cost > 0 && cost < RING.length && gain > 1) {
                    lists[j].push({ player: p, region, rim, rank: (gain + 1.4 * stolen) * RING[cost] });
                }
            }
        }
    }
    for (const list of lists) {
        list.sort((a, b) => b.rank - a.rank);
        env.targets.push(...list.slice(0, 20));
    }
}

function environment(context, graph, state, count) {
    const me = context.playerId;
    const weights = new Float64Array(count);
    const next = (me + 1) % count;
    const leader = Math.max(...Array.from(state.scores, (s, p) => p === me ? 0 : s));
    for (let p = 0; p < count; p++) {
        weights[p] = p === me ? 1 : -((count === 2) ? 1 :
            (0.38 + (state.scores[p] === leader ? 0.20 : 0) + (p === next ? 0.12 : 0)));
    }
    const box = graph.faceIsPentagon.map((pent, f) => pent && (!context.mysteryBoxData ||
        (context.mysteryBoxData.has(f) && context.mysteryBoxData.get(f) !== false)));
    const salt = new Int32Array(graph.vertexCount * count * 2);
    let sequence = 0x912712ad;
    for (let i = 0; i < salt.length; i++) {
        sequence ^= sequence << 13;
        sequence ^= sequence >>> 17;
        sequence ^= sequence << 5;
        salt[i] = sequence;
    }
    const noise = Float64Array.from(graph.vertexNeighbors, () => (context.rng?.() ?? 0.5) * 0.12);
    return { graph, connectivity: context.connectivity, me, next, count, weights, box, noise, salt,
        majority: Math.floor((graph.faceCount - graph.fallout.size) / count) + 1, targets: [], pending: [] };
}

// Evaluate land, protected footholds, and the cost of finishing each accessible
// face. In the same traversal calculate the change for every quiet legal click.
function evaluate(env, state, actor, delta) {
    const { graph: g, weights, count } = env;
    const { vertices, faces, locked } = state;
    let value = state.reward;
    if (delta) delta.fill(0);
    for (let p = 0; p < count; p++) value += weights[p] * (state.scores[p] * 155 + (state.scores[p] ? 55 : 0));
    for (let v = 0; v < vertices.length; v++) {
        const owner = vertices[v];
        if (owner >= 0) value += weights[owner] * (locked[v] ? 15 : 7);
        if (delta) delta[v] = owner < 0 ? weights[actor] * 7 : -weights[owner] * 7;
    }
    const counts = new Uint8Array(count);
    const guards = new Uint8Array(count);
    for (let f = 0; f < faces.length; f++) {
        if (faces[f] >= 0 || g.fallout.has(f)) continue;
        counts.fill(0);
        guards.fill(0);
        const corners = g.faceVertices[f];
        let occupied = 0, protectedCount = 0;
        for (const v of corners) {
            if (vertices[v] < 0) continue;
            occupied++;
            counts[vertices[v]]++;
            if (locked[v]) {
                guards[vertices[v]]++;
                protectedCount++;
            }
        }
        for (let p = 0; p < count; p++) {
            if (guards[p] < protectedCount) continue;
            const cost = corners.length + occupied - 2 * counts[p];
            const scale = weights[p] * (env.box[f] ? 1.37 : 1);
            value += scale * (DEVELOPMENT[cost] + (guards[p] ? 62 : 0));
            if (!delta) continue;
            const improve = scale * (DEVELOPMENT[Math.max(0, cost - 1)] - DEVELOPMENT[cost]);
            const worsen = scale * (DEVELOPMENT[cost + 1] - DEVELOPMENT[cost]);
            for (const v of corners) {
                const owner = vertices[v];
                delta[v] += (owner < 0 ? actor === p : owner !== p) ? improve : worsen;
            }
        }
    }

    // Only the strongest overlapping enclosure prospects count in the total.
    // Each individual threat still contributes its missing corners to move ordering.
    const best = new Float64Array(count);
    const plans = delta ? [] : null;
    for (const { player, rim, region } of env.targets) {
        let cost = 0;
        for (const v of rim) {
            if (vertices[v] === player) continue;
            cost += locked[v] ? RING.length : vertices[v] < 0 ? 1 : 2;
            if (cost >= RING.length) break;
        }
        if (!cost || cost >= RING.length) continue;
        let gain = 0, stolen = 0;
        for (const f of region) {
            if (faces[f] !== player && !g.fallout.has(f)) {
                gain++;
                if (faces[f] >= 0) stolen++;
            }
        }
        if (!gain) continue;
        // Give a large enclosure value before it can be closed in one turn.
        // The first tile is already counted in the local development score.
        const weight = player === env.me ? env.region.attack : env.region.defense;
        const prize = weight * (gain - 1 + 1.4 * stolen) +
            (gain + state.scores[player] >= env.majority ? env.region.majority : 0);
        const potential = RING[cost] * prize;
        best[player] = Math.max(best[player], potential);
        if (plans) plans.push({ player, rim, potential });
    }
    for (let p = 0; p < count; p++) value += weights[p] * best[p];
    if (plans) {
        // Compute the maximum *after* each possible click. A quiet click
        // changes a perimeter's cost by at most one. Lower ranked plans
        // cannot overtake the leader outside this narrow band.
        const marked = new Uint8Array(g.vertexCount);
        const after = new Float64Array(g.vertexCount);
        for (const p of [env.me, env.next]) {
            if (best[p] <= 0) continue;
            after.fill(0);
            for (const { player, rim, potential } of plans) {
                if (p !== player || potential < 0.86 ** 2 * best[p]) continue;
                for (const v of rim) marked[v] = 1;
                for (let v = 0; v < vertices.length; v++) {
                    const owner = vertices[v];
                    const improves = owner < 0 ? actor === p : owner !== p;
                    const result = !marked[v] ? potential : improves ? potential / 0.86 : potential * 0.86;
                    if (result > after[v]) after[v] = result;
                }
                for (const v of rim) marked[v] = 0;
            }
            for (let v = 0; v < vertices.length; v++) delta[v] += weights[p] * (after[v] - best[p]);
        }
    }
    return value;
}

function applyCapture(env, child, capture, player) {
    const g = env.graph;
    child.faces = child.faces.slice();
    child.locked = child.locked.slice();
    child.scores = child.scores.slice();
    for (const component of capture.capturedComponents) {
        for (const f of component) {
            const old = child.faces[f];
            if (old >= 0) child.scores[old]--;
            else child.claimed++;
            child.scores[player]++;
            child.faces[f] = player;
            for (const v of g.faceVertices[f]) {
                if (child.vertices[v] < 0) child.filled++;
                child.vertices[v] = player;
                child.locked[v] = 1;
            }
            if (env.box[f] && old < 0) {
                let exposure = 1;
                for (const { neighbor } of g.faceNeighbors[f]) {
                    const owner = child.faces[neighbor];
                    if (owner >= 0) exposure += owner === player ? 1 : -1;
                }
                // Move and inventory rewards, less the local blast risk.
                child.reward += env.weights[player] * (presentValue(115, 240, 120) - PRESENT_ODDS.BOMB * 180 * exposure);
            }
        }
        if (child.scores[player] >= env.majority) break;
    }
}

function turnSearch(env, start, actor, depth, width, firstPly = false) {
    const g = env.graph;
    const sign = actor === env.me ? 1 : -1;
    const delta = new Float64Array(g.vertexCount);
    let beam = [start];
    let twoClickResults = [];
    for (let ply = 0; ply < depth; ply++) {
        const pool = twoClickResults;
        twoClickResults = [];
        const seen = new Set();
        for (const node of beam) {
            if (node.terminal) { pool.push(node); continue; }
            const base = evaluate(env, node, actor, delta);
            const candidates = [];
            const stealCost = node.filled > 0.90 * g.vertexCount ? 25 : 125;
            const vo = owners(node.vertices, node.filled);
            const fo = owners(node.faces, node.claimed);
            for (let v = 0; v < g.vertexCount; v++) {
                const old = node.vertices[v];
                if (old === actor || node.locked[v]) continue;
                const token = (actor * 2 + Number(old >= 0)) * g.vertexCount + v;
                const hash = node.hash ^ env.salt[token];
                if (seen.has(hash)) continue;
                let capture = null;
                if (old < 0) {
                    let links = 0;
                    for (const n of g.vertexNeighbors[v]) if (node.vertices[n] === actor) links++;
                    if (links >= 2 || (node === start && env.pending[actor])) {
                        const sim = simulateCaptures(g, vo, fo, actor, [v]);
                        if (sim.capturedFaces.length) capture = sim;
                    }
                }
                const positional = old < 0 ? 0 : -stealCost;
                const estimated = sign * (base + delta[v]) + positional + env.noise[v];
                candidates.push({ v, old, hash, capture, estimated });
            }
            candidates.sort((a, b) => b.estimated - a.estimated);
            // A steal may look weak on its own and be pruned before a winning
            // replacement is scored. Queue such lines at their actual depth.
            if (env.replacementProbes && depth - ply >= 2) {
                const bridges = [];
                let probes = 0;
                for (const candidate of candidates) {
                    const { v, old, hash } = candidate;
                    if (old < 0) continue;
                    let links = 0;
                    for (const n of g.vertexNeighbors[v]) {
                        if (node.vertices[n] === actor) links++;
                    }
                    if (links < 2) continue;

                    const capture = simulateCaptures(g, vo, fo, actor, [v]);
                    if (capture.capturedFaces.length) {
                        // The first token removes the blocker. The second places our puck.
                        const placementToken = actor * 2 * g.vertexCount + v;
                        bridges.push({
                            ...candidate,
                            hash: hash ^ env.salt[placementToken],
                            capture,
                            replace: true
                        });
                    }
                    if (++probes >= env.replacementProbes) break;
                }
                candidates.push(...bridges);
            }
            const limit = Math.max(8, width + 3);
            for (let i = 0; i < candidates.length; i++) {
                const { v, old, hash, capture, estimated, replace = false } = candidates[i];
                if (i >= limit && !capture && !(old >= 0 && depth - ply >= 2 &&
                    g.vertexNeighbors[v].filter(n => node.vertices[n] === actor).length >= 2)) continue;
                if (!replace) seen.add(hash);

                const child = { ...node, vertices: node.vertices.slice(), hash,
                    first: firstPly && ply === 0 ? v : node.first };
                child.vertices[v] = replace || old < 0 ? actor : -1;
                if (!replace) child.filled += old < 0 ? 1 : -1;
                if (old >= 0) child.reward -= sign * stealCost;
                if (capture) applyCapture(env, child, capture, actor);

                // Rebuilding on our own shore protects a puck even without a
                // new capture. A quiet placement normally shares the lock array.
                const secured = child.vertices[v] === actor && !child.locked[v] &&
                    isVertexProtected(g, v, actor, fo);
                if (secured) {
                    if (!capture) child.locked = child.locked.slice();
                    child.locked[v] = 1;
                }
                child.value = capture || secured ? evaluate(env, child, actor, null) : sign * estimated;
                if (child.scores[actor] >= env.majority) {
                    const finishPly = ply + Number(replace);
                    child.value = sign * (WIN - finishPly * 20) + 0.001 * child.value;
                    child.terminal = true;
                } else if (child.filled === g.vertexCount || child.claimed === g.faceCount - g.fallout.size) {
                    const end = evaluateGameEnd(env.connectivity, owners(child.vertices, child.filled),
                        owners(child.faces, child.claimed), child.scores, env.count);
                    if (end.isGameOver) {
                        child.value = end.winnerId < 0 ? 0 : (end.winnerId === env.me ? WIN : -WIN);
                        child.terminal = true;
                    }
                }
                child.value += sign * env.noise[v] * 0.01;
                if (replace) twoClickResults.push(child);
                else pool.push(child);
            }
        }
        if (!pool.length) break;
        pool.sort((a, b) => sign * (b.value - a.value));
        if (env.replacementProbes) {
            beam = [];
            const selected = new Set();
            for (const node of pool) {
                if (selected.has(node.hash)) continue;
                selected.add(node.hash);
                beam.push(node);
                if (beam.length === width) break;
            }
        } else beam = pool.slice(0, width);
        if (beam[0].value * sign > WIN / 2) break;
    }
    return beam;
}

// Check affordable walls before the beam prunes a setup steal. On a crowded
// board, also cash in a multi-tile enclosure while its rim is still available.
function tacticalWall(env, state, moves) {
    const g = env.graph, p = env.me;
    const vo = owners(state.vertices, state.filled), fo = owners(state.faces, state.claimed);
    const seen = new Set();
    const crowded = state.filled >= 0.8 * g.vertexCount;
    let choice = -1, best = -Infinity;
    function check(rim) {
        let cost = 0;
        const gaps = [];
        for (const v of rim) {
            if (state.vertices[v] === p) continue;
            if (state.locked[v]) return;
            cost += state.vertices[v] < 0 ? 1 : 2;
            if (cost > moves) return;
            gaps.push(v);
        }
        if (!gaps.length) return;
        const key = gaps.sort((a, b) => a - b).join(',');
        if (seen.has(key)) return;
        seen.add(key);
        const sim = simulateCaptures(g, vo, fo, p, gaps);
        let score = state.scores[p], boxes = 0;
        for (const component of sim.capturedComponents) {
            score += component.length;
            for (const f of component) boxes += env.box[f];
            if (score >= env.majority) break;
        }
        const gain = score - state.scores[p];
        const wins = score >= env.majority;
        if (!wins && (!crowded || gain < 2)) return;
        const rank = wins ? WIN - 10 * boxes - cost : 10 * (gain + sim.stolenFaces.length) - boxes - cost;
        if (rank > best) {
            best = rank;
            choice = gaps.find(v => state.vertices[v] >= 0) ?? gaps[0];
        }
    }
    for (let f = 0; f < g.faceCount; f++) if (state.faces[f] !== p) check(g.faceVertices[f]);
    for (const target of env.targets) if (target.player === p) check(target.rim);
    return choice;
}

// The turn search returns one legal action. The engine calls the policy
// again after resolving captures, special actions and random rewards.
export function planAstraTurn(context, policy, fallbackMove) {
    const graph = buildBoardGraph(context.connectivity);
    if (!graph) return -1;
    const count = context.players?.length || context.scores?.length || 2;
    const state = snapshot(context, graph, count);
    const env = environment(context, graph, state, count);
    env.replacementProbes = policy.replacementProbes;
    env.region = policy.region;
    let fallback = -1;
    for (let v = 0; v < graph.vertexCount; v++) {
        if (!state.locked[v] && state.vertices[v] !== env.me) { fallback = v; break; }
    }
    if (fallback < 0) return -1;
    for (const p of [env.me, env.next]) {
        env.targets.push(...enclosureTargets(env, state, p));
        env.pending[p] = simulateCaptures(graph, context.vertexOwners, context.faceOwners, p).capturedFaces.length > 0;
    }
    sphereTargets(env, state);
    const remaining = Math.max(1, context.movesRemaining || 1);
    const wall = tacticalWall(env, state, remaining);
    if (wall >= 0) return wall;
    const scale = Math.min(1, Math.max(0.14, (context.budgetMs ?? 100) / 100) *
        Math.min(1, 135 / graph.vertexCount) * Math.min(1, 3 / count));
    const width = Math.max(4, Math.round(policy.width * scale));
    const depth = Math.min(remaining, graph.vertexCount <= 200 ? 4 : 3);
    const options = turnSearch(env, state, env.me, depth, width, true);
    if (options[0].first < 0) return fallbackMove ?? fallback;
    if (options[0].terminal || remaining > depth) return options[0].first;

    const replies = Math.max(2, Math.round(policy.replies * scale));
    const replyWidth = Math.max(2, Math.round(4 * scale));
    const normal = Math.min(4, context.movesPerTurn || Math.max(3, remaining));
    const replyDepth = Math.max(1, normal - (context.players?.[env.next]?.nextTurnPenalty || 0));
    let best = -Infinity, choice = options[0].first;
    for (const option of options.slice(0, replies)) {
        let value = option.value;
        if (!option.terminal) {
            const response = turnSearch(env, option, env.next, replyDepth, replyWidth)[0];
            if (response.terminal || count > 2) {
                value = response.value;
            } else {
                const followup = turnSearch(env, response, env.me, normal, replyWidth)[0];
                value = policy.score(env, option, response, followup);
            }
        }
        if (value > best) { best = value; choice = option.first; }
    }
    return choice;
}
