import { describe, expect, it } from 'vitest';
import { Vector3, Color } from 'three';
import { buildBoardGraph } from './game/AIEngine.js';
import { computeEnclosedCaptures } from './game/GameEngine.js';
import { createSeededRng, getBoard, runSimulatedMatch } from './game/TournamentEngine.js';
import { createWorld, advanceFleet, periscopes, claimTile, resolveStrike, winningScore, worldEnd } from './game/World.js';
import { dispatchStrategyMove, getSelectableAIStrategies, registerDiscoveredBotModules, registerStrategyModule, unregisterStrategy } from './game/StrategyRegistry.js';
import { landscapeType, buildLandscape, flightPath } from './ui/Landscape.js';

function setup(count = 2) {
    const { connectivity } = getBoard();
    const mysteryBoxData = new Map();
    connectivity.faces.forEach((face, f) => {
        if (face.type === 'pentagon') mysteryBoxData.set(f, mysteryBoxData.size);
    });
    return createWorld({
        connectivity, mysteryBoxData, vertexOwners: new Map(), faceOwners: new Map(),
        players: Array.from({ length: count }, (_, id) => ({ id, color: new Color(0xff3333) })),
        scores: Array(count).fill(0), rng: createSeededRng(43)
    });
}

describe('Land 2.0', () => {
    it('transfers the actual silo, respects ownership, and scars only the target forever', () => {
        const w = setup();
        const source = [...w.mysteryBoxData.keys()][0];
        w.rng = () => .9;
        claimTile(w, 0, source);
        expect(w.silos.has(source)).toBe(true);
        claimTile(w, 1, source);
        const graph = buildBoardGraph(w.connectivity);
        const target = graph.faceNeighbors[source][0].neighbor;
        claimTile(w, 0, target);
        const move = { type: 'nuke', source, target };
        expect(resolveStrike(w, 0, move)).toBeNull();
        expect(resolveStrike(w, 1, move).removedVertices).toHaveLength(6);
        expect(w.scores).toEqual([0, 1]);
        expect(w.faceOwners.get(source)).toBe(1);
        expect(w.silos.size).toBe(0);
        expect(resolveStrike(w, 1, move)).toBeNull();
        expect(winningScore(w)).toBe(21);
        expect(claimTile(w, 1, target)).toBeNull();
        for (const v of graph.faceVertices[target]) w.vertexOwners.set(v, 0);
        expect(computeEnclosedCaptures(w.connectivity, w.vertexOwners, w.faceOwners, 0, w.fallout).capturedFaces).not.toContain(target);
        w.scores[0] = 21;
        expect(worldEnd(w)).toMatchObject({ isGameOver: true, winnerId: 0 });
    });

    it('keeps periscopes visible for just one turn and moves at most one free ocean tile', () => {
        const w = setup(8);
        const graph = buildBoardGraph(w.connectivity);
        const empty = graph.faceVertices.map((_, f) => f).filter(f =>
            !graph.faceIsPentagon[f] && !w.submarines.some(s => s.face === f));
        w.fallout.add(empty[0]);
        w.faceOwners.set(empty[1], 0);
        w.mysteryBoxData.set(empty[2], 0);
        const last = new Map(w.submarines.map(s => [s, 1]));
        for (let i = 0; i < 80; i++) {
            const before = w.submarines.map(s => s.face);
            const due = w.submarines.filter(s => s.next === w.turn + 1);
            advanceFleet(w);
            expect(periscopes(w)).toEqual(new Set(due.map(s => s.face)));
            for (const sub of due) {
                expect([3, 4, 5]).toContain(w.turn - last.get(sub));
                last.set(sub, w.turn);
            }
            expect(new Set(w.submarines.map(s => s.face)).size).toBe(8);
            w.submarines.forEach(({ face }, j) => {
                expect([before[j], ...graph.faceNeighbors[before[j]].map(e => e.neighbor)]).toContain(face);
                expect(graph.faceIsPentagon[face]).toBe(0);
                expect(empty.slice(0, 3)).not.toContain(face);
            });
        }
    });

    it('retires a caught sub and spends exactly one torpedo on a puck and direct neighbors', () => {
        const w = setup();
        const graph = buildBoardGraph(w.connectivity);
        const f = w.submarines[0].face;
        expect(claimTile(w, 0, f).caught).toBe(true);
        expect(w.players[0].torpedoes).toBe(1);
        advanceFleet(w);
        expect(w.submarines).toHaveLength(1);
        const target = graph.faceVertices[f][0];
        const hit = [target, ...graph.vertexNeighbors[target]];
        for (const v of hit) w.vertexOwners.set(v, v === target ? 1 : 0);
        const survivors = [...w.vertexOwners.keys()].filter(v => !hit.includes(v));
        expect(resolveStrike(w, 0, { type: 'torpedo', target: -1 })).toBeNull();
        expect(resolveStrike(w, 0, { type: 'torpedo', target }).removedVertices).toEqual(hit);
        expect(w.players[0].torpedoes).toBe(0);
        expect([...w.vertexOwners.keys()]).toEqual(survivors);
        expect(w.scores).toEqual([1, 0]);
        expect(w.faceOwners.get(f)).toBe(0);
    });

    it('protects engine topology, private positions, timers and inventories against a bot', () => {
        const w = setup();
        const f = w.submarines[0].face;
        w.sightings.push({ face: f, turn: 1 });
        let seen;
        registerStrategyModule('probe', { chooseMove(ctx) {
            seen = ctx;
            ctx.sightings[0].turn = 90;
            ctx.players[0].torpedoes = 100;
            ctx.silos.add(f);
            ctx.faceOwners.set(f, 0);
            return { type: 'nuke', source: f, target: 1 };
        } });
        try {
            const result = dispatchStrategyMove('probe', { ...w, world: w, playerId: 0 });
            expect(result.isLegal).toBe(false);
            expect(seen.submarines).toBeUndefined();
            expect(seen.world).toBeUndefined();
            expect(seen.connectivity).not.toBe(w.connectivity);
            expect(Object.isFrozen(seen.connectivity.faces[0].indices)).toBe(true);
            expect(w.sightings[0].turn).toBe(1);
            expect(w.players[0].torpedoes).toBe(0);
            expect(w.silos.size).toBe(0);
        } finally {
            unregisterStrategy('probe');
        }
    });

    it('gives all eleven strategies the same launch and full-board pass choices', () => {
        const modules = import.meta.glob('./game/bots/*.js', { eager: true });
        const installed = Object.fromEntries(Object.entries(modules).map(([key, mod]) => [key.replace('./game/', './'), mod]));
        registerDiscoveredBotModules(installed);
        const entries = getSelectableAIStrategies();
        try {
            expect(entries).toHaveLength(11);
            for (const { id } of entries) {
                const w = setup();
                const source = [...w.mysteryBoxData.keys()][0];
                const target = w.connectivity.faces.findIndex(f => f.type === 'hexagon');
                const choose = () => dispatchStrategyMove(id, { ...w, world: w, playerId: 0, movesRemaining: 2 });
                w.rng = () => .85;
                claimTile(w, 0, source);
                claimTile(w, 1, target);
                expect(choose()).toMatchObject({ isLegal: true, move: { type: 'nuke', source, target } });
                w.silos.clear();
                w.players[0].torpedoes = 1;
                expect(choose()).toMatchObject({ isLegal: true, move: { type: 'torpedo' } });
                w.players[0].torpedoes = 0;
                w.connectivity.vertices.forEach((_, v) => w.vertexOwners.set(v, 1));
                expect(choose()).toMatchObject({ isLegal: true, move: -1 });
            }
        } finally {
            for (const entry of entries) if (entry.kind === 'model') unregisterStrategy(entry.id);
        }
    });

    it('keeps an enclosed gray tile neutral when the rest of a loop is captured', () => {
        const w = setup();
        const graph = buildBoardGraph(w.connectivity);
        const f = 0;
        const { neighbor } = graph.faceNeighbors[f][0];
        for (const tile of [f, neighbor]) {
            for (const v of graph.faceVertices[tile]) w.vertexOwners.set(v, 1);
        }
        w.fallout.add(f);
        const capture = computeEnclosedCaptures(w.connectivity, w.vertexOwners, w.faceOwners, 1, w.fallout);
        expect(capture.capturedFaces).toEqual([neighbor]);
    });

    it('upgrades connected land, shrinks it on theft and renders finite geometry', () => {
        const w = setup();
        const f = 0;
        const neighbors = buildBoardGraph(w.connectivity).faceNeighbors[f].map(e => e.neighbor);
        w.faceOwners.set(f, 0);
        expect(landscapeType(w, f)).toBe('grove');
        for (const n of neighbors.slice(0, 2)) w.faceOwners.set(n, 0);
        expect(landscapeType(w, f)).toBe('hill');
        for (const n of neighbors) w.faceOwners.set(n, 0);
        expect(landscapeType(w, f)).toBe('peak');
        w.silos.add(neighbors[0]);
        const land = buildLandscape(w);
        expect(land.doors.get(neighbors[0])).toHaveLength(2);
        land.root.traverse(m => {
            if (m.geometry) expect(m.geometry.attributes.position.array.every(Number.isFinite)).toBe(true);
        });
        land.dispose();
        for (const n of neighbors) w.faceOwners.set(n, 1);
        expect(landscapeType(w, f)).toBe('grove');
    });

    it('peaks half a radius above the surface for short, long and antipodal flights', () => {
        const a = new Vector3(0, 2, 0);
        for (const b of [a, new Vector3(.1, 2, 0).setLength(2), a.clone().negate(), new Vector3(0, 0, 2)]) {
            const path = flightPath(a, b);
            expect(path(0).distanceTo(a)).toBeLessThan(1e-8);
            expect(path(.25).length()).toBeCloseTo(2.75);
            expect(path(.5).length()).toBeCloseTo(3);
            expect(path(1).distanceTo(b)).toBeLessThan(1e-8);
        }
    });

    it('records reproducible public game events with a version and final threshold', () => {
        const play = () => runSimulatedMatch({ strategies: ['medium', 'easy'], seed: 'v2' }).record;
        const first = play();
        const actions = r => r.events.map(({ turn, action, targetIndex, details }) => [turn, action, targetIndex, details]);
        expect(actions(first)).toEqual(actions(play()));
        expect(first.config.version).toBe('2.0.0');
        expect(first.summary.winThreshold).toBe(Math.floor((42 - first.summary.fallout.length) / 2) + 1);
        expect(first.summary.illegalMovesByPlayer).toEqual([0, 0]);
    });
});
