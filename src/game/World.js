import { buildBoardGraph } from './AIEngine.js';
import { evaluateGameEnd, formatTileCoord, formatVertexCoord } from './GameEngine.js';
import { createShuffledFairDeck, countDeckRemaining, resolveFairPentagonReward } from './FairRules.js';

// Live games and tournaments share this state. Only public fields cross the bot boundary.
export function createWorld({ connectivity, vertexOwners, faceOwners, mysteryBoxData, players, scores,
    rng = Math.random, log = () => {} }) {
    const pentagonDeck = createShuffledFairDeck(rng);
    const world = {
        connectivity, vertexOwners, faceOwners, mysteryBoxData, players, scores, rng, log,
        silos: new Set(), fallout: new Set(), sightings: [], turn: 1, lastCaptureTurn: 1,
        lastProgressTurn: 1, submarines: [],
        pentagonDeck,
        deckCounts: countDeckRemaining(pentagonDeck)
    };
    for (const player of players) player.torpedoes = 0;
    spawnFleet(world);
    return world;
}

function ocean(w, f) {
    return w.connectivity.faces[f].type === 'hexagon' && !w.faceOwners.has(f) &&
        !w.fallout.has(f) && !(w.mysteryBoxData?.has(f) && w.mysteryBoxData.get(f) !== false);
}

function interval(w) {
    return 3 + Math.floor(w.rng() * 3);
}

function spawnFleet(w) {
    const taken = new Set(w.submarines.map(s => s.face));
    const water = w.connectivity.faces.map((_, f) => f).filter(f => ocean(w, f) && !taken.has(f));
    while (water.length && w.submarines.length < w.players.length) {
        const [face] = water.splice(Math.floor(w.rng() * water.length), 1);
        w.submarines.push({ face, next: w.turn + interval(w) });
    }
}

export function advanceFleet(w) {
    w.turn++;
    const graph = buildBoardGraph(w.connectivity);
    const taken = new Set(w.submarines.map(s => s.face));
    for (const sub of w.submarines) {
        const choices = graph.faceNeighbors[sub.face].map(e => e.neighbor)
            .filter(f => ocean(w, f) && !taken.has(f));
        if (choices.length) {
            taken.delete(sub.face);
            sub.face = choices[Math.floor(w.rng() * choices.length)];
            taken.add(sub.face);
        }
        if (sub.next === w.turn) {
            sub.next += interval(w);
            w.sightings.push({ face: sub.face, turn: w.turn });
            w.log(null, 'PERISCOPE', sub.face, { coord: formatTileCoord(w.connectivity, sub.face) });
        }
    }
}

export function periscopes(w) {
    return new Set(w.sightings.filter(s => s.turn === w.turn && ocean(w, s.face)).map(s => s.face));
}

function removeSub(w, f) {
    const index = w.submarines.findIndex(s => s.face === f);
    if (index < 0) return false;
    w.submarines.splice(index, 1);
    return true;
}

function applyDamage(w, actor, action, target, removedVertices, unclaimedFaces, details) {
    const losses = w.players.map(() => 0);
    for (const v of removedVertices) {
        losses[w.vertexOwners.get(v)]++;
        w.vertexOwners.delete(v);
    }
    for (const { faceIdx, prevOwner } of unclaimedFaces) {
        w.faceOwners.delete(faceIdx);
        w.silos.delete(faceIdx);
        w.scores[prevOwner]--;
    }
    w.log(actor, action, target, {
        ...details, removedVertices, losses, unclaimedFaces, scores: [...w.scores], destroyedPucks: removedVertices.length, destroyedTiles: unclaimedFaces.length
    });
    return { removedVertices, unclaimedFaces, losses };
}

export function claimTile(w, playerId, f) {
    const actor = w.players[playerId];
    const previous = w.faceOwners.get(f);
    if (previous === playerId || w.fallout.has(f)) return null;
    if (previous !== undefined) w.scores[previous]--;
    w.scores[playerId]++;
    w.faceOwners.set(f, playerId);
    w.lastCaptureTurn = w.turn;
    w.lastProgressTurn = w.turn;
    const face = w.connectivity.faces[f];
    for (const v of face.indices) w.vertexOwners.set(v, playerId);
    const coord = formatTileCoord(w.connectivity, f);
    w.log(actor, 'CAPTURE_LAND', null, { tileId: f, coord, vertexCount: face.indices.length, type: face.type });
    if (w.silos.has(f)) w.log(actor, 'SILO_CAPTURED', f, { coord, previous });
    const caught = removeSub(w, f);
    if (caught) {
        actor.torpedoes++;
        w.log(actor, 'SUBMARINE_CAPTURED', f, { coord, message: '+1 TORPEDO' });
    }
    const instanceId = w.mysteryBoxData.get(f);
    if (instanceId === undefined || instanceId === false) return { caught };
    w.mysteryBoxData.set(f, false);
    const card = w.pentagonDeck?.length ? w.pentagonDeck.pop() : 'BONUS';
    w.deckCounts = countDeckRemaining(w.pentagonDeck);
    const reward = resolveFairPentagonReward(card);
    if (reward.type === 'TORPEDO') actor.torpedoes++;
    if (reward.type === 'NUKE') w.silos.add(f);
    return { caught, instanceId, reward };
}

export function winningScore(w) {
    return Math.floor((w.connectivity.faces.length - w.fallout.size) / w.players.length) + 1;
}

export function worldEnd(w, skips = 0) {
    return evaluateGameEnd(w.connectivity, w.vertexOwners, w.faceOwners, w.scores, w.players.length,
        skips, w.players.some(p => canLaunch(w, p.id)), w.fallout);
}

// Compare shore edge midpoints to the last placement, even if that puck
// was later lost. Bot snapshots have plain xyz coordinates, not Vector3s.
function launchShore(w, graph, last) {
    const { vertices } = w.connectivity;
    let nearest = null;
    let best = Infinity;
    for (const face of w.faceOwners.keys()) {
        for (const edge of graph.faceNeighbors[face]) {
            if (!ocean(w, edge.neighbor)) continue;
            const a = vertices[edge.v1], b = vertices[edge.v2];
            const distance = ((a.x + b.x) / 2 - last.x) ** 2 +
                ((a.y + b.y) / 2 - last.y) ** 2 + ((a.z + b.z) / 2 - last.z) ** 2;
            if (distance < best) {
                nearest = edge;
                best = distance;
            }
        }
    }
    return nearest;
}

// Start once, before considering any target. Each breadth-first step
// records the shared edge into a blue tile for playback in either view.
export function torpedoRoutes(w, id) {
    const targets = new Map();
    const player = w.players[id];
    const last = w.connectivity.vertices[player?.lastPuckIndex];
    if (!player?.torpedoes || !last || !w.vertexOwners.size) return targets;
    const graph = buildBoardGraph(w.connectivity);
    const shore = launchShore(w, graph, last);
    if (!shore) return targets;
    const seen = new Set();
    const queue = [];
    function enter({ neighbor, v1, v2 }, previous) {
        if (seen.has(neighbor) || !ocean(w, neighbor)) return;
        seen.add(neighbor);
        queue.push({ face: neighbor, v1, v2, previous });
    }
    enter(shore, null);
    for (const step of queue) {
        for (const edge of graph.faceNeighbors[step.face]) {
            if (w.faceOwners.has(edge.neighbor)) {
                for (const v of [edge.v1, edge.v2]) {
                    if (w.vertexOwners.has(v) && !targets.has(v)) targets.set(v, step);
                }
            } else enter(edge, step);
        }
    }
    return targets;
}

export function torpedoHits(w, routes, target) {
    if (!routes.has(target)) return [];
    const neighbors = buildBoardGraph(w.connectivity).vertexNeighbors[target];
    return [target, ...neighbors.filter(v => routes.has(v))];
}

export function canLaunch(w, id) {
    return torpedoRoutes(w, id).size > 0 ||
        [...w.silos].some(f => w.faceOwners.get(f) === id);
}

export function legalStrike(w, id, move) {
    if (!Number.isInteger(move?.target)) return false;
    if (move.type === 'torpedo') return torpedoRoutes(w, id).has(move.target);
    return move.type === 'nuke' && w.silos?.has(move.source) && w.faceOwners.get(move.source) === id &&
        move.target >= 0 && move.target < w.connectivity.faces.length;
}

export function resolveStrike(w, id, move) {
    if (!move) return null;
    const { source, target } = move;
    const actor = w.players[id];
    if (move.type === 'torpedo') {
        const routes = torpedoRoutes(w, id);
        const pucks = torpedoHits(w, routes, target);
        if (!pucks.length) return null;
        const water = [];
        for (let step = routes.get(target); step; step = step.previous) water.push(step.face);
        actor.torpedoes--;
        w.lastProgressTurn = w.turn;
        return applyDamage(w, actor, 'TORPEDO_STRIKE', target, pucks, [], {
            coord: formatVertexCoord(w.connectivity, target), victimId: w.vertexOwners.get(target), water: water.reverse()
        });
    }
    if (!legalStrike(w, id, move)) return null;
    const graph = buildBoardGraph(w.connectivity);
    w.silos.delete(source);
    w.lastProgressTurn = w.turn;
    const prevOwner = w.faceOwners.get(target);
    const pucks = graph.faceVertices[target].filter(v => w.vertexOwners.has(v));
    const lost = prevOwner === undefined ? [] : [{ faceIdx: target, prevOwner }];
    w.fallout.add(target);
    const instanceId = w.mysteryBoxData.get(target);
    if (instanceId !== undefined) w.mysteryBoxData.set(target, false);
    const sunk = removeSub(w, target);
    const damage = applyDamage(w, actor, 'NUKE_STRIKE', target, pucks, lost, {
        source, sunk, winThreshold: winningScore(w), coord: formatTileCoord(w.connectivity, target)
    });
    return { ...damage, instanceId };
}
