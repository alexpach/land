import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
import { buildBoardGraph, isVertexProtected, simulateCaptures } from '../AIEngine.js';

/** A bounded tactical policy that favors safe territory and short enclosures. */
export function chooseMove(context) {
    const action = specialMove(context);
    if (action) return action;
    const {
        connectivity, vertexOwners, faceOwners, playerId, scores = [], players = [],
        movesRemaining = 1, rng = Math.random
    } = context;
    const graph = buildBoardGraph(connectivity);
    if (!graph) return -1;
    const opponents = players.map(p => p.id).filter(id => id !== playerId);
    const legal = [];
    for (let v = 0; v < graph.vertexCount; v++) {
        if (!vertexOwners.has(v)) legal.push(v);
        else {
            const owner = vertexOwners.get(v);
            if (owner !== playerId && !isVertexProtected(graph, v, owner, faceOwners)) legal.push(v);
        }
    }
    if (!legal.length) return -1;

    const myScore = scores[playerId] || 0;
    const threshold = Math.floor((graph.faceCount - graph.fallout.size) / Math.max(2, players.length || scores.length || 2)) + 1;
    const empty = legal.filter(v => !vertexOwners.has(v));
    const steal = legal.filter(v => vertexOwners.has(v));
    const faceOwnersAfter = faceOwners;
    let best = legal[0];
    let bestScore = -Infinity;
    const evaluatePlace = (v, owners = vertexOwners) => {
        const sim = simulateCaptures(graph, owners, faceOwnersAfter, playerId, [v]);
        let value = sim.capturedFaces.length * 115 + sim.stolenFaces.length * 45 + sim.stolenPucks * 2;
        if (sim.stolenFaces.some(f => context.silos?.has(f))) value += 130;
        if (myScore + sim.capturedFaces.length >= threshold) value += 100000;
        for (const f of sim.pentagonsCaptured) {
            if (context.mysteryBoxData?.has(f) && context.mysteryBoxData.get(f) !== false) {
                value += presentValue(10, 30, 18) - PRESENT_ODDS.BOMB * 115;
            }
        }
        let mine = 0, enemy = 0;
        for (const n of graph.vertexNeighbors[v]) {
            const owner = owners.get(n);
            if (owner === playerId) mine++;
            else if (owner !== undefined) enemy++;
        }
        value += mine * 4 - enemy * 2;
        // A puck completing a face is protected immediately after capture.
        for (const f of graph.vertexToFaces[v]) {
            if (faceOwners.has(f)) continue;
            const vs = graph.faceVertices[f];
            const mineCount = vs.reduce((n, x) => n + (owners.get(x) === playerId || x === v ? 1 : 0), 0);
            if (mineCount === vs.length) value += 10;
        }
        return value;
    };

    // Exact immediate captures, including winning enclosures.
    for (const v of empty) {
        const value = evaluatePlace(v);
        if (value > bestScore) { bestScore = value; best = v; }
    }
    if (bestScore >= 115) return best;

    // Look for two-placement enclosures by restricting the first move to
    // vertices near existing activity, then checking likely closure points.
    if (movesRemaining >= 2 && empty.length) {
        const shortlist = empty.map(v => {
            let contact = 0;
            for (const n of graph.vertexNeighbors[v]) if (vertexOwners.has(n)) contact++;
            return { v, contact };
        }).sort((a, b) => b.contact - a.contact).slice(0, 20).map(x => x.v);
        for (const first of shortlist) {
            const after = new Map(vertexOwners);
            after.set(first, playerId);
            const secondChoices = new Set();
            for (const n of graph.vertexNeighbors[first]) if (!after.has(n)) secondChoices.add(n);
            for (const f of graph.vertexToFaces[first]) {
                for (const v of graph.faceVertices[f]) if (!after.has(v)) secondChoices.add(v);
            }
            for (const second of secondChoices) {
                const sim = simulateCaptures(graph, after, faceOwners, playerId, [second]);
                const gain = sim.capturedFaces.length;
                if (!gain) continue;
                const takesSilo = sim.stolenFaces.some(f => context.silos?.has(f));
                const score = 200 + gain * 115 + sim.stolenFaces.length * 45 + (takesSilo ? 130 : 0) + (myScore + gain >= threshold ? 100000 : 0);
                if (score > bestScore) { bestScore = score; best = first; }
            }
        }
        if (bestScore >= 200) return best;
    }

    // Opportunistic takeovers disrupt unprotected opponent walls. Prefer a
    // steal that erases several opponent-owned edges, especially near our own.
    const stealShortlist = steal.map(v => {
        let contact = 0;
        for (const n of graph.vertexNeighbors[v]) if (vertexOwners.get(n) === playerId) contact++;
        return { v, contact };
    }).sort((a, b) => b.contact - a.contact).slice(0, 12).map(x => x.v);
    const oppBestBefore = maxImmediateGain(graph, vertexOwners, faceOwners, opponents);
    const urgentOpponents = opponents.filter(id =>
        (scores[id] || 0) + maxImmediateGain(graph, vertexOwners, faceOwners, [id]) >= threshold
    );
    for (const v of stealShortlist) {
        const victim = vertexOwners.get(v);
        const after = new Map(vertexOwners);
        after.delete(v);
        let ownAdj = 0, enemyAdj = 0;
        for (const n of graph.vertexNeighbors[v]) {
            if (after.get(n) === playerId) ownAdj++;
            else if (after.has(n)) enemyAdj++;
        }
        const oppBestAfter = maxImmediateGain(graph, after, faceOwners, opponents);
        const disruption = Math.max(0, oppBestBefore - oppBestAfter);
        const preventsWin = urgentOpponents.some(id =>
            (scores[id] || 0) + maxImmediateGain(graph, after, faceOwners, [id]) < threshold
        );
        // Ignore single-tile disruptions unless the steal blocks an immediate
        // win. This keeps ordinary wall-breaking from displacing land building.
        const value = disruption >= 2 || preventsWin ? -20 + ownAdj * 2 + disruption * 30 : -100;
        if (value > bestScore) { bestScore = value; best = v; }
    }

    // Pick frontier positions that can participate in faces with a few owned
    // corners, with a seeded tie break for reproducibility.
    if (bestScore < 0) {
        for (const v of empty) {
            let potential = 0;
            for (const f of graph.vertexToFaces[v]) {
                if (faceOwners.has(f)) continue;
                const vs = graph.faceVertices[f];
                const mine = vs.reduce((n, x) => n + (vertexOwners.get(x) === playerId ? 1 : 0), 0);
                const enemy = vs.reduce((n, x) => n + (vertexOwners.has(x) && vertexOwners.get(x) !== playerId ? 1 : 0), 0);
                potential += (mine * 2 - enemy) / vs.length;
            }
            const value = potential + rng() * 0.01;
            if (value > bestScore) { bestScore = value; best = v; }
        }
    }
    return best;
}

function maxImmediateGain(graph, vertexOwners, faceOwners, playerIds) {
    let maximum = 0;
    for (const playerId of playerIds) {
        for (let v = 0; v < graph.vertexCount; v++) {
            if (vertexOwners.has(v)) continue;
            const gain = simulateCaptures(graph, vertexOwners, faceOwners, playerId, [v]).capturedFaces.length;
            if (gain > maximum) maximum = gain;
        }
    }
    return maximum;
}
