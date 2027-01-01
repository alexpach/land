import { buildBoardGraph, simulateCaptures, isVertexProtected } from './AIEngine.js';
import { canPass, closingMove } from './GameEngine.js';
import { torpedoHits, torpedoRoutes } from './World.js';

// Optional policy shared by the installed bots. It sees only the same public
// snapshot as the individual puck planners. Returning null defers to that planner.
export function specialMove(ctx) {
    const { connectivity, silos, playerId: me, faceOwners, vertexOwners, players, scores, sightings, turn } = ctx;
    if (!silos) return null;
    const graph = buildBoardGraph(connectivity);
    const source = [...silos].find(f => faceOwners.get(f) === me);
    const full = canPass(connectivity, vertexOwners, faceOwners, ctx.fallout);
    const value = v => !vertexOwners.has(v) ? 0 : vertexOwners.get(v) === me ? -1.6 : 1;
    let best = null;
    let bestValue = full ? 0 : 2.5;
    if (source !== undefined) {
        const nextGoal = Math.floor((graph.faceCount - ctx.fallout.size - 1) / players.length) + 1;
        for (let f = 0; f < graph.faceCount; f++) {
            const owner = faceOwners.get(f);
            if (owner === me || ctx.fallout.has(f)) continue;
            if (scores.some((s, p) => p !== me && s - Number(p === owner) >= nextGoal)) continue;
            const territory = owner === undefined ? 0 : 3 + scores[owner] / graph.faceCount + (silos.has(f) ? 5 : 0);
            const score = graph.faceVertices[f].reduce((s, v) => s + value(v), territory);
            if (scores[me] >= nextGoal) return { type: 'nuke', source, target: f };
            if (score > bestValue) {
                bestValue = score;
                best = { type: 'nuke', source, target: f };
            }
        }
    }
    const routes = torpedoRoutes(ctx, me);
    for (const v of routes.keys()) {
        if (vertexOwners.get(v) === me) continue;
        const score = torpedoHits(ctx, routes, v).reduce((s, n) => s + value(n), 0);
        if (score > bestValue) {
            bestValue = score;
            best = { type: 'torpedo', target: v };
        }
    }
    if (best) return best;
    if (full) {
        const v = closingMove(connectivity, vertexOwners, faceOwners, me, ctx.fallout);
        return vertexOwners.has(v) && (ctx.movesRemaining < 2 || ctx.stealsRemaining === 0) ? -1 : v;
    }

    // Prefer a finishable sighting, then check the next turn's possible water.
    const likely = new Set();
    for (const { face, turn: seen } of sightings) {
        if (turn === seen) likely.add(face);
        if (turn === seen + 1) {
            for (const { neighbor } of graph.faceNeighbors[face]) {
                if (!graph.faceIsPentagon[neighbor] && !ctx.fallout.has(neighbor)) likely.add(neighbor);
            }
        }
    }
    for (const f of likely) {
        if (faceOwners.has(f) || ctx.fallout.has(f)) continue;
        const gaps = graph.faceVertices[f].filter(v => vertexOwners.get(v) !== me);
        if (gaps.length && gaps.length <= ctx.movesRemaining && gaps.every(v => !vertexOwners.has(v))) return gaps[0];
    }
    // A surrounding loop can take a loaded silo even when its corners are protected.
    if ([...silos].some(f => faceOwners.get(f) !== me)) {
        for (let v = 0; v < graph.vertexCount; v++) {
            if (vertexOwners.has(v) || graph.vertexNeighbors[v].filter(n => vertexOwners.get(n) === me).length < 2) continue;
            const capture = simulateCaptures(graph, vertexOwners, faceOwners, me, [v]);
            if (capture.stolenFaces.some(f => silos.has(f))) return v;
        }
    }
    // Repeated steals can also stall an opening. Give sparse boards twice as
    // long before preferring a fresh corner over another exchange.
    const crowded = vertexOwners.size > graph.vertexCount * .6;
    const stallLimit = Math.max(8, players.length * 2) * (crowded ? 1 : 2);
    if (graph.vertexCount - vertexOwners.size <= 4 || ctx.turnsSinceCapture >= stallLimit) {
        let empty = -1;
        let bestSupport = -1;
        let steal = -1;
        for (let v = 0; v < graph.vertexCount; v++) {
            const owner = vertexOwners.get(v);
            if (owner !== undefined && (owner === me || ctx.movesRemaining < 2 || ctx.stealsRemaining === 0 || isVertexProtected(graph, v, owner, faceOwners))) continue;
            const support = graph.vertexNeighbors[v].filter(n => vertexOwners.get(n) === me).length;
            if (owner === undefined && support >= bestSupport) {
                bestSupport = support;
                empty = v;
            }
            if (support < 2) continue;
            if (!simulateCaptures(graph, vertexOwners, faceOwners, me, [v]).capturedFaces.length) continue;
            if (owner === undefined) return v;
            steal = v;
        }
        return steal >= 0 ? steal : empty;
    }
    return null;
}
