import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { buildBoardGraph, isVertexProtected, simulateCaptures } from '../AIEngine.js';
import { planAstraTurn } from '../AstraSearch.js';
import { specialMove } from '../SpecialStrategy.js';

// Compare enclosures we can finish this turn before spending a shot. A small
// set of missing corners can close a much larger loop than the tile we saw.
function bestEnclosure(ctx) {
    const { vertexOwners, faceOwners, playerId: me, movesRemaining, silos, fallout } = ctx;
    const graph = buildBoardGraph(ctx.connectivity);
    const goal = Math.floor((graph.faceCount - fallout.size) / ctx.players.length) + 1;
    const visible = new Set(ctx.sightings.filter(s => s.turn === ctx.turn).map(s => s.face));
    const seen = new Set();
    let best = null;

    function consider(corners) {
        const missing = [];
        let cost = 0;
        for (const v of corners) {
            const owner = vertexOwners.get(v);
            if (owner === me) continue;
            if (owner !== undefined && isVertexProtected(graph, v, owner, faceOwners)) return;
            cost += owner === undefined ? 1 : 2;
            if (cost > movesRemaining) return;
            missing.push(v);
        }
        if (!missing.length) return;
        const key = missing.sort((a, b) => a - b).join(',');
        if (seen.has(key)) return;
        seen.add(key);

        const { capturedFaces, stolenFaces } = simulateCaptures(graph, vertexOwners, faceOwners, me, missing);
        if (!capturedFaces.length) return;
        const wins = ctx.scores[me] + capturedFaces.length >= goal;
        const takesSilo = stolenFaces.some(f => silos.has(f));
        const catchesSub = capturedFaces.some(f => visible.has(f));
        const boxes = capturedFaces.filter(f => ctx.mysteryBoxData?.has(f) && ctx.mysteryBoxData.get(f) !== false);
        const boxValue = boxes.reduce((value, f) => {
            // Prefer a certain win to one that depends on a present.
            if (wins) return value - 10000 * PRESENT_ODDS.BOMB;
            let loss = 1;
            for (const { neighbor } of graph.faceNeighbors[f]) {
                if (capturedFaces.includes(neighbor) || faceOwners.get(neighbor) === me) loss++;
                else if (faceOwners.has(neighbor)) loss--;
            }
            return value + presentValue(16, 90, 65) - 100 * PRESENT_ODDS.BOMB * loss;
        }, 0);
        const score = (wins ? 10000 : 0) + capturedFaces.length * 100 + stolenFaces.length * 80 +
            (takesSilo ? 130 : 0) + (catchesSub ? 65 : 0) + boxValue - cost * 16;
        if (!best || score > best.score) {
            // Remove a blocking puck first so we can replace it on the next click.
            const move = missing.find(v => vertexOwners.has(v)) ?? missing[0];
            best = { move, score, wins, takesSilo, catchesSub, gain: capturedFaces.length + stolenFaces.length };
        }
    }

    for (let f = 0; f < graph.faceCount; f++) {
        if (fallout.has(f) || faceOwners.get(f) === me) continue;
        const corners = graph.faceVertices[f];
        consider(corners);
        for (const { neighbor } of graph.faceNeighbors[f]) {
            if (neighbor <= f || fallout.has(neighbor) || faceOwners.get(neighbor) === me) continue;
            consider(new Set([...corners, ...graph.faceVertices[neighbor]]));
        }
    }
    // A long perimeter need not complete even one tile along its length.
    visitBridges(ctx, me, movesRemaining, consider);
    return best;
}

// A new cycle can have a continuous gap or several gaps separated by
// existing walls. Enumerate short paths whose two ends touch our pucks,
// then combine disjoint paths within a three-action horizon.
function visitBridges(ctx, player, budget, visit) {
    const { vertexOwners, faceOwners } = ctx;
    const graph = buildBoardGraph(ctx.connectivity);
    const limit = Math.min(3, budget);
    const bridges = [];
    const path = [];
    const seen = new Set();
    // Limit flood fills on large boards. Search single paths first.
    const maxPaths = Math.min(200, Math.ceil(36000 / graph.faceCount));
    function extend(start, v, left) {
        const owner = vertexOwners.get(v);
        if (owner === player) {
            if (v <= start || !path.length) return;
            const key = path.slice().sort((a, b) => a - b).join(',');
            if (seen.has(key)) return;
            seen.add(key);
            visit(path);
            if (left > 0) bridges.push({ gaps: path.slice(), cost: limit - left });
            return;
        }
        if (!left || path.includes(v)) return;
        if (owner !== undefined && (left < 2 || isVertexProtected(graph, v, owner, faceOwners))) return;
        path.push(v);
        for (const n of graph.vertexNeighbors[v]) extend(start, n, left - (owner === undefined ? 1 : 2));
        path.pop();
    }
    for (const [v, owner] of vertexOwners) {
        if (owner !== player) continue;
        if (seen.size >= maxPaths) break;
        for (const n of graph.vertexNeighbors[v]) extend(v, n, limit);
    }
    let remaining = Math.min(160, Math.ceil(16000 / graph.faceCount));
    function combine(start, gaps, left) {
        for (let i = start; remaining > 0 && i < bridges.length; i++) {
            const bridge = bridges[i];
            if (bridge.cost > left || bridge.gaps.some(v => gaps.includes(v))) continue;
            const joined = gaps.concat(bridge.gaps);
            remaining--;
            visit(joined);
            if (left > bridge.cost) combine(i + 1, joined, left - bridge.cost);
        }
    }
    bridges.forEach(({ gaps, cost }, i) => combine(i + 1, gaps, limit - cost));
}

function breakSweep(ctx, plan) {
    const { vertexOwners, faceOwners, playerId: me, players, fallout } = ctx;
    const rival = (me + 1) % players.length;
    const graph = buildBoardGraph(ctx.connectivity);
    const budget = Math.max(1, 3 - (players[rival].nextTurnPenalty ?? 0));
    let threat, danger = Math.max(2, plan?.gain ?? 0);
    visitBridges(ctx, rival, budget, gaps => {
        const sim = simulateCaptures(graph, vertexOwners, faceOwners, rival, gaps, fallout);
        const gain = sim.capturedFaces.length + sim.stolenFaces.length;
        if (gain <= danger || !sim.capturedComponents.some(c => c.length >= 2)) return;
        danger = gain;
        threat = { gaps: gaps.slice(), faces: sim.capturedFaces };
    });
    if (!threat) return;
    // Check that taking a rim puck actually opens the loop. An empty gap
    // can be bypassed, and an interior puck may have no effect at all.
    const board = new Map(vertexOwners);
    const rim = new Set(threat.faces.flatMap(f => graph.faceVertices[f]));
    let best, lowest = danger, attempts = 0;
    for (const v of rim) {
        if (board.get(v) !== rival || isVertexProtected(graph, v, rival, faceOwners)) continue;
        if (++attempts > 32) break;
        board.delete(v);
        const after = simulateCaptures(graph, board, faceOwners, rival, threat.gaps, fallout);
        board.set(v, rival);
        const loss = after.capturedFaces.length + after.stolenFaces.length;
        if (loss <= 1) return v;
        if (loss < lowest) {
            lowest = loss;
            best = v;
        }
    }
    for (const v of threat.gaps) {
        if (vertexOwners.has(v)) continue;
        const rest = threat.gaps.filter(n => n !== v);
        const after = simulateCaptures(graph, board, faceOwners, rival, rest, fallout);
        const loss = after.capturedFaces.length + after.stolenFaces.length;
        if (loss < lowest) {
            lowest = loss;
            best = v;
        }
    }
    return best;
}

const policy = {
    // Score up to four remove-and-replace captures before pruning the first move.
    width: 15, replies: 6, replacementProbes: 4,
    region: { attack: 250, defense: 225, majority: 1050 },
    score(env, option, response, followup) {
        if (followup.terminal) return 0.12 * response.value + 0.88 * followup.value;
        return 0.10 * option.value + 0.46 * response.value + 0.44 * followup.value;
    }
};

export function chooseMove(context) {
    // Preserve exact capture and silo-transfer behavior from Astra 6.3.
    const plan = bestEnclosure(context);
    if (plan?.wins || plan?.takesSilo) return plan.move;

    const action = specialMove(context);
    if (typeof action === 'object' && action !== null) return action;
    if (plan?.catchesSub) return plan.move;
    if (action != null) return action;

    // Only force a defensive interruption for a substantial swing.
    // Smaller threats compete with our own plans in the turn search.
    const defense = breakSweep(context, {
        gain: Math.max(5, plan?.gain ?? 0)
    });
    if (defense !== undefined) return defense;
    if (plan?.gain >= 4) return plan.move;
    return planAstraTurn(context, policy, plan?.move);
}
