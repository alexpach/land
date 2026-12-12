import { buildBoardGraph } from './AIEngine.js';
import { evaluateGameEnd, computeBlastArea, formatTileCoord, formatVertexCoord, rollMysteryBoxReward } from './GameEngine.js';

// Live games and tournaments share this state. Only public fields cross the bot boundary.
export function createWorld({ connectivity, vertexOwners, faceOwners, mysteryBoxData, players, scores,
    rng = Math.random, log = () => {} }) {
    const world = {
        connectivity, vertexOwners, faceOwners, mysteryBoxData, players, scores, rng, log,
        silos: new Set(), fallout: new Set(), sightings: [], turn: 1, lastCaptureTurn: 1, submarines: []
    };
    for (const player of players) player.torpedoes = 0;
    spawnFleet(world);
    return world;
}

function ocean(w, f) {
    return w.connectivity.faces[f].type === 'hexagon' && !w.faceOwners.has(f) &&
        !w.fallout.has(f) && !(w.mysteryBoxData.has(f) && w.mysteryBoxData.get(f) !== false);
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
    const reward = rollMysteryBoxReward({ rng: w.rng });
    let damage;
    if (reward.type === 'NUKE') w.silos.add(f);
    if (reward.type === 'BOMB') {
        const blast = computeBlastArea(w.connectivity, f, w.vertexOwners, w.faceOwners);
        damage = applyDamage(w, actor, 'BOMB_TRIGGERED', f, blast.removedVertices, blast.unclaimedFaces, { coord });
    }
    return { caught, instanceId, reward, damage };
}

export function winningScore(w) {
    return Math.floor((w.connectivity.faces.length - w.fallout.size) / w.players.length) + 1;
}

export function worldEnd(w, skips = 0) {
    return evaluateGameEnd(w.connectivity, w.vertexOwners, w.faceOwners, w.scores, w.players.length,
        skips, w.players.some(p => canLaunch(w, p.id)), w.fallout);
}

export function canLaunch(w, id) {
    return (w.players[id].torpedoes > 0 && w.vertexOwners.size > 0) ||
        [...w.silos].some(f => w.faceOwners.get(f) === id);
}

export function legalStrike(w, id, move) {
    if (!Number.isInteger(move?.target)) return false;
    if (move.type === 'torpedo') return w.players[id]?.torpedoes > 0 && w.vertexOwners.has(move.target);
    return move.type === 'nuke' && w.silos?.has(move.source) && w.faceOwners.get(move.source) === id &&
        move.target >= 0 && move.target < w.connectivity.faces.length;
}

export function resolveStrike(w, id, move) {
    if (!legalStrike(w, id, move)) return null;
    const { source, target } = move;
    const actor = w.players[id];
    const graph = buildBoardGraph(w.connectivity);
    if (move.type === 'torpedo') {
        actor.torpedoes--;
        const pucks = [target, ...graph.vertexNeighbors[target]].filter(v => w.vertexOwners.has(v));
        return applyDamage(w, actor, 'TORPEDO_STRIKE', target, pucks, [], {
            coord: formatVertexCoord(w.connectivity, target), victimId: w.vertexOwners.get(target)
        });
    }
    w.silos.delete(source);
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
