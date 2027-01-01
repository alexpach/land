import manifest from '../package.json' with { type: 'json' };
import { describe, expect, it } from 'vitest';
import { Vector3, Color } from 'three';
import { buildBoardGraph } from './game/AIEngine.js';
import { specialMove } from './game/SpecialStrategy.js';
import { canPass, closingMove, computeEnclosedCaptures } from './game/GameEngine.js';
import { createSeededRng, getBoard, runSimulatedMatch } from './game/TournamentEngine.js';
import { createWorld, advanceFleet, periscopes, claimTile, canLaunch, legalStrike, torpedoRoutes, resolveStrike, winningScore, worldEnd } from './game/World.js';
import { waterPath } from './ui/WaterRoute.js';
import { BAKEOFF_ENTRANTS, BUILTIN_STRATEGIES, DEFAULT_AI_STRATEGY, isLegalMove, dispatchStrategyMove, getSelectableAIStrategies, registerDiscoveredBotModules, registerStrategyModule, unregisterStrategy } from './game/StrategyRegistry.js';
import { landscapeType, buildLandscape, flightPath } from './ui/Landscape.js';
import * as astra63 from './game/bots/astra-6-3-high.js';
import { createDemoWorld, DEMO_MAP } from './game/DemoWorld.js';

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
    it('builds a repeatable four-player demo with every landscape and visible wildlife', () => {
        const { connectivity } = getBoard(DEMO_MAP);
        const presents = new Map();
        connectivity.faces.forEach((face, f) => {
            if (face.type === 'pentagon') presents.set(f, presents.size);
        });
        const demo = createDemoWorld(connectivity, new Map(presents));
        const again = createDemoWorld(connectivity, new Map(presents));
        expect(demo.players).toHaveLength(4);
        expect(new Set(demo.faceOwners.values()).size).toBe(4);
        expect(demo.faceOwners).toEqual(again.faceOwners);
        expect(demo.vertexOwners).toEqual(again.vertexOwners);
        expect(demo.silos.size).toBeGreaterThan(0);
        expect(demo.silos.size).toBeLessThan(presents.size);
        for (const f of demo.silos) expect(demo.mysteryBoxData.get(f)).toBe(false);
        expect(periscopes(demo).size).toBeGreaterThan(0);
        for (const f of demo.fallout) {
            expect(demo.faceOwners.has(f)).toBe(false);
            for (const v of connectivity.faces[f].indices) expect(demo.vertexOwners.has(v)).toBe(false);
        }
        const land = buildLandscape(demo);
        const types = connectivity.faces.map((_, f) => landscapeType(demo, f, land.regions));
        expect(new Set(types)).toEqual(new Set(['peak', 'hill', 'grove', 'water', 'silo', 'crater']));
        expect(land.terrain.herds).toBeGreaterThan(0);
        land.dispose();
    });

    it('transfers the actual silo, respects ownership, and scars only the target forever', () => {
        const w = setup();
        const source = [...w.mysteryBoxData.keys()][0];
        w.pentagonDeck = ['NUKE'];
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

    it('recognizes the turn 79 position despite 17 empty strike sites', () => {
        // Medium game a9fgo6, after event 430. A dot marks an unoccupied index.
        const decode = line => new Map([...line].flatMap((c,i) => c === '.' ? [] : [[i, Number(c)]]));
        const {connectivity} = getBoard('Medium');
        const vertexOwners = decode('00000.000....00...000000001000110111000010000...000000000000000111111...111111111000000001110001000111101111111111111111111111100010000000000000111101111111..11.1111110000000010000');
        const faceOwners = decode('0.0000.000000000000...0.1.110..00000000.0.01111.111.1.1000..1.11.00.011.1111111.11.10.0011.0');
        const fallout = new Set([1,47]);
        const w = { ...setup(), connectivity, vertexOwners, faceOwners, scores:[39,29], fallout, turn:79 };
        const args = [connectivity, vertexOwners, faceOwners];
        expect(vertexOwners.size).toBe(163);
        expect(canPass(...args, fallout)).toBe(true);
        expect(isLegalMove(...args, 0, -1, fallout)).toBe(true);
        expect(closingMove(...args, 0, fallout)).toBe(26);
        expect(closingMove(...args, 1, fallout)).toBe(169);
        expect(worldEnd(w).isGameOver).toBe(false);
        expect(worldEnd(w, 2)).toMatchObject({ isGameOver:true, winnerId:0, reason:'no_moves' });
        vertexOwners.delete(26);
        expect(canPass(...args, fallout)).toBe(false);
        vertexOwners.set(26, 0);
        expect(computeEnclosedCaptures(...args, 0, fallout).capturedFaces).toEqual([20]);
        claimTile(w, 0, 20);
        expect(w.scores).toEqual([40,29]);
        expect(closingMove(...args, 0, fallout)).toBe(-1);
        expect(worldEnd(w).isGameOver).toBe(false);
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

    it('banks a present torpedo once without moving or removing a submarine', () => {
        const w = setup();
        const f = [...w.mysteryBoxData.keys()][0];
        const fleet = structuredClone(w.submarines);
        w.pentagonDeck = ['TORPEDO'];
        w.players[0].torpedoes = 1;
        expect(claimTile(w, 0, f)).toMatchObject({ caught: false, reward: { type: 'TORPEDO', moveDelta: 0 } });
        expect(w.players[0].torpedoes).toBe(2);
        expect(w.silos.has(f)).toBe(false);
        expect(w.submarines).toEqual(fleet);
        expect(claimTile(w, 1, f).reward).toBeUndefined();
        expect(w.players[1].torpedoes).toBe(0);
        expect(w.players[0].torpedoes).toBe(2);
    });

    it('retires a caught sub and spares the adjacent puck in open water', () => {
        const w = setup();
        const graph = buildBoardGraph(w.connectivity);
        const f = w.submarines[0].face;
        expect(claimTile(w, 0, f).caught).toBe(true);
        expect(w.players[0].torpedoes).toBe(1);
        advanceFleet(w);
        expect(w.submarines).toHaveLength(1);
        const target = graph.faceVertices[f][0];
        w.players[0].lastPuckIndex = target;
        const hit = [target, ...graph.vertexNeighbors[target].filter(v => graph.faceVertices[f].includes(v))];
        for (const v of graph.vertexNeighbors[target]) w.vertexOwners.set(v, 0);
        w.vertexOwners.set(target, 1);
        const survivors = [...w.vertexOwners.keys()].filter(v => !hit.includes(v));
        expect(resolveStrike(w, 0, { type: 'torpedo', target: -1 })).toBeNull();
        expect(resolveStrike(w, 0, { type: 'torpedo', target }).removedVertices).toEqual(hit);
        expect(w.players[0].torpedoes).toBe(0);
        expect([...w.vertexOwners.keys()]).toEqual(survivors);
        expect(w.scores).toEqual([1, 0]);
        expect(w.faceOwners.get(f)).toBe(0);
    });

    it('spares an inland neighbor while counting both players’ coastal losses', () => {
        const w = setup();
        const records = [];
        w.log = (...args) => records.push(args);
        // Faces 0, 1 and 2 surround vertex 0. Vertex 1 borders water tile 3.
        w.faceOwners = new Map([[0, 0], [1, 1], [2, 0]]);
        w.scores = [2, 1];
        w.vertexOwners = new Map([[0, 0], [1, 1], [2, 0], [3, 1]]);
        Object.assign(w.players[0], { torpedoes: 1, lastPuckIndex: 2 });
        expect(resolveStrike(w, 0, { type: 'torpedo', target: 0 })).toBeNull();
        expect(w.players[0].torpedoes).toBe(1);
        const hit = resolveStrike(w, 0, { type: 'torpedo', target: 1 });
        expect(hit.losses).toEqual([1, 2]);
        expect(records[0][3]).toMatchObject({ losses:[1,2], destroyedPucks:3, scores:[2,1], destroyedTiles:0 });
        expect([...w.vertexOwners]).toEqual([[0, 0]]);
    });

    it('launches at the nearest shore and follows only connected blue tiles in both views', () => {
        const w = setup();
        // On Small, leave a bent channel between beaches on 2 and 21.
        w.faceOwners = new Map([[2, 0], [21, 1]]);
        w.connectivity.faces.forEach((_, f) => {
            if (![2, 0, 3, 19, 21].includes(f)) w.fallout.add(f);
        });
        w.vertexOwners = new Map([[16, 0], [27, 1], [1, 1]]);
        const shot = { type: 'torpedo', target: 27 };
        const player = w.players[0];
        player.torpedoes = 1;
        expect(canLaunch(w, 0)).toBe(false);
        player.lastPuckIndex = 16;
        expect(legalStrike(w, 0, { ...shot, target: 1 })).toBe(false);
        for (const obstruction of [w.fallout, w.faceOwners, w.mysteryBoxData]) {
            if (obstruction === w.fallout) obstruction.add(3);
            else obstruction.set(3, 0);
            expect(resolveStrike(w, 0, shot)).toBeNull();
            expect(player.torpedoes).toBe(1);
            obstruction.delete(3);
        }
        w.fallout.add(3);
        player.lastPuckIndex = 27;
        expect([...torpedoRoutes(w, 0).keys()]).toEqual([27]);
        player.lastPuckIndex = 16;
        w.fallout.delete(3);
        const arrival = torpedoRoutes(w, 0).get(27);
        const path = waterPath(w.connectivity, arrival, 27);
        const { vertices } = w.connectivity;
        expect(path(0).distanceTo(vertices[16].clone().lerp(vertices[0], .5))).toBeLessThan(1e-6);
        expect(path(1).distanceTo(vertices[27])).toBeLessThan(1e-6);
        const logs = [];
        w.log = (...args) => logs.push(args);
        expect(resolveStrike(w, 0, shot).removedVertices).toEqual([27]);
        expect(logs[0][3].water).toEqual([0, 3, 19]);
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

    it('lets Astra 6.3 take a loaded silo before spending a shot on it', () => {
        const w = setup();
        const [source, target] = w.mysteryBoxData.keys();
        w.pentagonDeck = ['NUKE', 'NUKE'];
        claimTile(w, 0, source);
        claimTile(w, 1, target);
        // After earlier strikes, only two gaps remain around the rival silo.
        const [a, b, ...rim] = w.connectivity.faces[target].indices;
        for (const v of rim) w.vertexOwners.set(v, 0);
        for (const v of [a, b]) w.vertexOwners.delete(v);
        registerStrategyModule(DEFAULT_AI_STRATEGY, astra63);
        try {
            const choose = movesRemaining => dispatchStrategyMove(DEFAULT_AI_STRATEGY,
                { ...w, world: w, playerId: 0, movesRemaining });
            const first = choose(2);
            expect(first.isLegal).toBe(true);
            expect([a, b]).toContain(first.move);
            w.vertexOwners.set(first.move, 0);
            expect(choose(1).move).toBe(first.move === a ? b : a);
        } finally {
            unregisterStrategy(DEFAULT_AI_STRATEGY);
        }
    });

    it('breaks a long opening stalemate by extending a wall on an empty corner', () => {
        const w = setup();
        const graph = buildBoardGraph(w.connectivity);
        w.vertexOwners.set(0, 0);
        w.vertexOwners.set(graph.vertexNeighbors[0][0], 1);
        const ctx = { ...w, playerId: 0, movesRemaining: 3 };
        expect(specialMove({ ...ctx, turnsSinceCapture: 8 })).toBeNull();
        const v = specialMove({ ...ctx, turnsSinceCapture: 16 });
        expect(w.vertexOwners.has(v)).toBe(false);
        expect(graph.vertexNeighbors[0]).toContain(v);
    });

    it('gives every installed strategy the same launch and full-board pass choices', () => {
        const modules = import.meta.glob('./game/bots/*.js', { eager: true });
        const installed = Object.fromEntries(Object.entries(modules).map(([key, mod]) => [key.replace('./game/', './'), mod]));
        registerDiscoveredBotModules(installed);
        const entries = getSelectableAIStrategies();
        try {
            expect(entries).toHaveLength(BUILTIN_STRATEGIES.length + BAKEOFF_ENTRANTS.length);
            expect(entries.find(s => s.id === DEFAULT_AI_STRATEGY)).toMatchObject({ name: 'Astra 6.3' });
            expect(entries.some(s => s.id === 'astra-6-2-high')).toBe(true);
            for (const { id } of entries) {
                const w = setup();
                const source = [...w.mysteryBoxData.keys()][0];
                const target = w.connectivity.faces.findIndex(f => f.type === 'hexagon');
                const choose = () => dispatchStrategyMove(id, { ...w, world: w, playerId: 0, movesRemaining: 2 });
                w.pentagonDeck = ['NUKE'];
                claimTile(w, 0, source);
                claimTile(w, 1, target);
                expect(choose()).toMatchObject({ isLegal: true, move: { type: 'nuke', source, target } });
                w.silos.clear();
                w.players[0].torpedoes = 1;
                w.players[0].lastPuckIndex = w.connectivity.faces[source].indices[0];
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

    it('scales ranges, tree cover and wildlife by contiguous area without splitting shared edges', () => {
        const w = setup();
        const graph = buildBoardGraph(w.connectivity);
        const island = new Set([0]);
        for (const f of island) {
            for (const {neighbor} of graph.faceNeighbors[f]) if (island.size < 18) island.add(neighbor);
        }
        for (const f of island) w.faceOwners.set(f, 0);
        const land = buildLandscape(w);
        expect(land.regions.get(0).faces).toHaveLength(18);
        expect(land.regions.get(0).peaks.size).toBeGreaterThan(2);
        expect(land.terrain.herds).toBeGreaterThan(0);
        expect(land.terrain.treeCount).toBeGreaterThan(100);
        const { mesh, tileLookup } = land.terrain;
        const indicesFor = f => new Set(tileLookup.flatMap((tile, i) =>
            tile === f ? Array.from(mesh.geometry.index.array.subarray(3*i, 3*i+3)) : []));
        const left = indicesFor(0);
        const right = indicesFor(graph.faceNeighbors[0][0].neighbor);
        expect([...left].filter(v => right.has(v)).length).toBeGreaterThan(10);
        land.terrain.animate(1.4);
        land.root.traverse(m => {
            if (m.isInstancedMesh) expect(m.instanceMatrix.array.every(Number.isFinite)).toBe(true);
        });
        land.dispose();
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
        expect(first.config.version).toBe(manifest.version);
        expect(first.config.ruleset).toBe('balanced-deck-v1');
        const presents = first.events.filter(e => e.action === 'MYSTERY_BOX');
        expect(presents.some(e => e.details.result === 'TORPEDO')).toBe(true);
        expect(first.summary.silosBuiltByPlayer).toEqual(first.players.map(p =>
            presents.filter(e => e.playerIndex === p.id && e.details.result === 'NUKE').length));
        expect(first.summary.winThreshold).toBe(Math.floor((42 - first.summary.fallout.length) / 2) + 1);
        expect(first.summary.illegalMovesByPlayer).toEqual([0, 0]);
    });
});
