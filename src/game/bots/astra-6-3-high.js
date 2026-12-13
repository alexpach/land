import { buildBoardGraph, chooseAIMove, isVertexProtected, simulateCaptures } from '../AIEngine.js';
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
        const opensBox = capturedFaces.some(f => ctx.mysteryBoxData?.has(f) && ctx.mysteryBoxData.get(f) !== false);
        const score = (wins ? 10000 : 0) + capturedFaces.length * 100 + stolenFaces.length * 80 +
            (takesSilo ? 130 : 0) + (catchesSub ? 65 : 0) + (opensBox ? (wins ? -200 : 15) : 0) - cost * 16;
        if (!best || score > best.score) {
            // Remove a blocking puck first so we can replace it on the next click.
            const move = missing.find(v => vertexOwners.has(v)) ?? missing[0];
            best = { move, score, wins, takesSilo, catchesSub };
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
    return best;
}

export function chooseMove(ctx) {
    const plan = bestEnclosure(ctx);
    if (plan?.wins || plan?.takesSilo) return plan.move;
    const action = specialMove(ctx);
    if (plan?.catchesSub && typeof action !== 'object') return plan.move;
    return action ?? plan?.move ?? chooseAIMove({ ...ctx, difficulty: 'hard' });
}
