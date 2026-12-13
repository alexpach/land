import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
import { buildBoardGraph, simulateCaptures, isVertexProtected } from '../AIEngine.js';

// Search complete turns, using the same enclosure calculation as the game.
// A small beam keeps work bounded even on the largest boards.
export function chooseMove(context) {
    const action = specialMove(context);
    if (action) return action;
    const { connectivity, vertexOwners, faceOwners, playerId, mysteryBoxData, players = [], scores = [] } = context;
    const graph = buildBoardGraph(connectivity);
    if (!graph) return -1;
    const rng = context.rng || (() => 0.5);
    const count = players.length || scores.length || 2;
    // Fallout changes during play, while the topology graph is cached.
    const fallout = context.fallout || graph.fallout;
    const threshold = Math.floor((graph.faceCount - fallout.size) / count) + 1;
    const moves = Math.max(1, Math.min(3, context.movesRemaining || 1));
    const initialScores = Array.from({ length: count }, (_, p) => scores[p] || 0);
    const tie = Array.from({ length: graph.vertexCount }, () => rng() * 0.001);
    const protectedAt = (vo, fo, v) => {
        const owner = vo.get(v);
        return owner !== undefined && isVertexProtected(graph, v, owner, fo);
    };
    const legal = (vo, fo, v, p) => !vo.has(v) || (vo.get(v) !== p && !protectedAt(vo, fo, v));
    const boxCost = (f, fo, p) => {
        if (!graph.faceIsPentagon[f] || !mysteryBoxData || !mysteryBoxData.has(f) || mysteryBoxData.get(f) === false) return 0;
        const affected = new Set();
        for (const v of graph.faceVertices[f]) for (const a of graph.vertexToFaces[v]) affected.add(a);
        let own = 0, enemy = 0;
        for (const a of affected) {
            if (fo.get(a) === p) own++;
            else if (fo.has(a)) enemy++;
        }
        return PRESENT_ODDS.BOMB * (own * 1.1 - enemy * 0.7) - presentValue(.15, .25, .15);
    };
    // Value near-complete faces, weighted strongly toward protected anchors.
    function position(vo, fo, p) {
        let result = 0;
        for (let f = 0; f < graph.faceCount; f++) {
            if (fallout.has(f) || fo.get(f) === p) continue;
            let mine = 0, protectedMine = 0, hostile = 0, protectedHostile = 0;
            for (const v of graph.faceVertices[f]) {
                const o = vo.get(v);
                if (o === p) { mine++; if (protectedAt(vo, fo, v)) protectedMine++; }
                else if (o !== undefined) { hostile++; if (protectedAt(vo, fo, v)) protectedHostile++; }
            }
            if (protectedHostile) continue;
            const n = graph.faceVertices[f].length;
            const cost = n - mine + hostile;
            if (!mine || cost > 5) continue;
            const base = [0, 0.78, 0.45, 0.25, 0.12, 0.055][cost] || 0;
            const stability = 0.58 + 0.42 * protectedMine / mine;
            result += base * stability * (fo.has(f) ? 1.4 : 1) * (graph.faceIsPentagon[f] ? 1.06 : 1);
        }
        return result;
    }
    function candidates(vo, fo, p, limit) {
        const list = [];
        for (let v = 0; v < graph.vertexCount; v++) {
            if (!legal(vo, fo, v, p)) continue;
            const owner = vo.get(v);
            let s = tie[v];
            if (owner !== undefined) {
                // A steal is useful only near activity, and leaves the spot empty.
                for (const f of graph.vertexToFaces[v]) {
                    let m = 0, e = 0;
                    for (const u of graph.faceVertices[f]) {
                        if (vo.get(u) === p) m++;
                        else if (vo.get(u) === owner) e++;
                    }
                    s += m * m * 0.1 + e * e * 0.08;
                }
                s -= 0.35;
            } else {
                let adjacent = 0;
                for (const u of graph.vertexNeighbors[v]) if (vo.get(u) === p) adjacent++;
                s += adjacent * 0.18 + (adjacent >= 2 ? 0.25 : 0);
                for (const f of graph.vertexToFaces[v]) {
                    if (fallout.has(f) || fo.get(f) === p) continue;
                    let m = 0, hostile = 0, blocked = false, stable = 0;
                    for (const u of graph.faceVertices[f]) {
                        const o = vo.get(u);
                        if (o === p) { m++; if (protectedAt(vo, fo, u)) stable++; }
                        else if (o !== undefined) { hostile++; if (protectedAt(vo, fo, u)) blocked = true; }
                    }
                    if (!blocked) {
                        const need = graph.faceVertices[f].length - m + hostile;
                        const weight = [0, 2.2, 1.15, 0.59, 0.29, 0.15, 0.07][need] || 0;
                        s += weight * (0.7 + stable * 0.12) * (fo.has(f) ? 1.35 : 1);
                        if (graph.faceIsPentagon[f] && need >= 3) s += 0.08;
                    }
                }
            }
            list.push({ v, s });
        }
        list.sort((a, b) => b.s - a.s);
        return list.slice(0, limit).map(x => x.v);
    }
    function apply(node, p, v) {
        const vo = new Map(node.vo), fo = new Map(node.fo), sc = node.sc.slice();
        let bonus = node.bonus;
        if (vo.has(v)) vo.delete(v);
        else {
            vo.set(v, p);
            let adjacent = 0;
            for (const u of graph.vertexNeighbors[v]) if (vo.get(u) === p) adjacent++;
            if (adjacent >= 2) {
                const sim = simulateCaptures(graph, vo, fo, p, [], fallout);
                for (const f of sim.capturedFaces) {
                    const prev = fo.get(f);
                    if (prev === p) continue;
                    bonus -= boxCost(f, fo, p);
                    if (prev !== undefined) sc[prev]--;
                    sc[p]++;
                    fo.set(f, p);
                    for (const u of graph.faceVertices[f]) vo.set(u, p);
                    if (sc[p] >= threshold) break;
                }
            }
        }
        return { vo, fo, sc, bonus, first: node.first === undefined ? v : node.first };
    }
    function value(node, p) {
        let strongest = 0;
        for (let i = 0; i < count; i++) if (i !== p) strongest = Math.max(strongest, node.sc[i]);
        if (node.sc[p] >= threshold) return 10000 + node.sc[p];
        return (node.sc[p] - initialScores[p]) * 3.4 +
            (Math.max(...initialScores.filter((_, i) => i !== p), 0) - strongest) * 2.5 +
            position(node.vo, node.fo, p) + node.bonus;
    }
    const root = { vo: vertexOwners, fo: faceOwners, sc: initialScores, bonus: 0 };
    const legalAll = candidates(vertexOwners, faceOwners, playerId, graph.vertexCount);
    if (!legalAll.length) return -1;
    // Exact one-move opponent enclosures, including a steal followed by placement.
    // Blocking a winning closure outranks all moves other than winning ourselves.
    const threats = [];
    for (let p = 0; p < count; p++) {
        if (p === playerId) continue;
        for (let v = 0; v < graph.vertexCount; v++) {
            if (!legal(vertexOwners, faceOwners, v, p)) continue;
            let degree = 0;
            for (const u of graph.vertexNeighbors[v]) if (vertexOwners.get(u) === p) degree++;
            if (degree < 2) continue;
            const sim = simulateCaptures(graph, vertexOwners, faceOwners, p, [v], fallout);
            if (!sim.capturedFaces.length) continue;
            const win = initialScores[p] + sim.capturedFaces.length >= threshold;
            const severity = (win ? 1000 : 0) + sim.capturedFaces.length * 2 + sim.stolenFaces.length * 2;
            threats.push({ p, v, severity, faces: sim.capturedFaces });
        }
    }
    let beam = [root];
    let best = null;
    const width = graph.vertexCount > 400 ? 8 : 14;
    for (let depth = 0; depth < moves; depth++) {
        const next = [];
        for (const node of beam) {
            const choices = candidates(node.vo, node.fo, playerId, depth ? 9 : 22);
            // Include all tactically relevant closure and blocking vertices.
            if (depth === 0) {
                for (const t of threats) if (legal(node.vo, node.fo, t.v, playerId) && !choices.includes(t.v)) choices.push(t.v);
                for (let v = 0; v < graph.vertexCount; v++) {
                    if (!legal(node.vo, node.fo, v, playerId)) continue;
                    let d = 0;
                    for (const u of graph.vertexNeighbors[v]) if (node.vo.get(u) === playerId) d++;
                    if (d >= 2 && !choices.includes(v)) choices.push(v);
                }
            }
            for (const v of choices) {
                const child = apply(node, playerId, v);
                let score = value(child, playerId);
                // A final-move steal leaves the corner free for its former owner
                // to reclaim immediately. Discount its temporary disruption.
                if (depth === moves - 1 && node.vo.has(v)) score -= 0.8;
                // Penalize remaining threats at the end of our current turn.
                if (depth === moves - 1 && score < 10000) {
                    for (const t of threats) {
                        const o = child.vo.get(t.v);
                        if (o === t.p || (o !== undefined && protectedAt(child.vo, child.fo, t.v))) continue;
                        const sim = simulateCaptures(graph, child.vo, child.fo, t.p, [t.v], fallout);
                        const n = sim.capturedFaces.length;
                        if (n) score -= (child.sc[t.p] + n >= threshold ? 900 : Math.min(7, n * 1.5 + sim.stolenFaces.length));
                    }
                }
                child.value = score + tie[child.first];
                next.push(child);
                if (score >= 10000 && (!best || score > best.value)) best = child;
            }
        }
        if (!next.length) break;
        next.sort((a, b) => b.value - a.value);
        beam = next.slice(0, width);
        if (best) return best.first;
    }
    return beam.length && beam[0].first !== undefined ? beam[0].first : legalAll[0];
}
