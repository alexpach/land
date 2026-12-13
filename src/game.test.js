import manifest from '../package.json' with { type: 'json' };
import { describe, it, expect } from 'vitest';
import { Mesh, PerspectiveCamera, SphereGeometry, Vector2, Vector3 } from 'three';
import { GoldbergGeometry } from './geometry/GoldbergGeometry.js';
import { buildBoardGraph, simulateCaptures, chooseAIMove, isVertexProtected } from './game/AIEngine.js';
import {
    buildCoordinateLabels,
    formatTileCoord,
    formatVertexCoord,
    rollMysteryBoxReward,
    computeBlastArea,
    getPlayerValidMoves,
    evaluateGameEnd,
    applyMovePenalty,
    resolveTurnMaxMoves
} from './game/GameEngine.js';
import { projectOrtelius, wrapLongitude, rotateSpherePoint, buildOrteliusFacePolygons } from './ui/OrteliusMapView.js';
import { canvasPointer, fitGlobeCamera, pickGlobePin } from './ui/GlobePicking.js';
import { GameLogger } from './game/GameLogger.js';
import {
    BAKEOFF_ENTRANTS,
    DEFAULT_BOT_BUDGET_MS,
    chooseStrategyMove,
    dispatchStrategyMove,
    getDefaultTournamentEntrants,
    getSelectableAIStrategies,
    isStrategyInstalled,
    registerDiscoveredBotModules,
    registerStrategyModule,
    unregisterStrategy
} from './game/StrategyRegistry.js';
import {
    buildRoundRobinSchedule,
    createSeededRng,
    runSimulatedMatch,
    runTournamentAsync,
    summarizeTournamentResults
} from './game/TournamentEngine.js';

function createSmallBoard() {
    const geom = new GoldbergGeometry(2, 1); // Small map: 42 faces, 80 vertices
    return geom.userData.connectivity;
}

describe('AIEngine', () => {
    it('builds consistent adjacency graph for Goldberg sphere', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);

        expect(graph.faceCount).toBe(42);
        expect(graph.vertexCount).toBe(80);
        for (let v = 0; v < graph.vertexCount; v++) {
            expect(graph.vertexToFaces[v].length).toBe(3);
            expect(graph.vertexNeighbors[v].length).toBe(3);
        }
    });

    it('detects immediate single-face capture on Hard and Medium', () => {
        const connectivity = createSmallBoard();
        const face = connectivity.faces[0];
        const vertexOwners = new Map();
        const faceOwners = new Map();

        for (let i = 0; i < face.indices.length - 1; i++) {
            vertexOwners.set(face.indices[i], 0);
        }
        const missing = face.indices[face.indices.length - 1];

        const players = [{ id: 0 }, { id: 1 }];
        const hardMove = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 3, players, scores: [0, 0]
        });
        const medMove = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'medium', movesRemaining: 3, players, scores: [0, 0]
        });

        expect(hardMove).toBe(missing);
        expect(medMove).toBe(missing);
    });

    it('detects multi-tile flood-fill enclosure (loop around 2 adjacent faces)', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);

        const f1 = connectivity.faces.findIndex(f => f.type === 'hexagon');
        const edge = graph.faceNeighbors[f1][0];
        const f2 = edge.neighbor;

        const boundary = Array.from(new Set([
            ...graph.faceVertices[f1],
            ...graph.faceVertices[f2]
        ]));

        const vertexOwners = new Map();
        const faceOwners = new Map();
        for (let i = 0; i < boundary.length - 1; i++) {
            vertexOwners.set(boundary[i], 0);
        }
        const closingVertex = boundary[boundary.length - 1];

        const sim = simulateCaptures(graph, vertexOwners, faceOwners, 0, [closingVertex]);
        expect(sim.capturedFaces).toContain(f1);
        expect(sim.capturedFaces).toContain(f2);
        expect(sim.capturedFaces.length).toBeGreaterThanOrEqual(2);

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 1, players: [{ id: 0 }, { id: 1 }], scores: [0, 0]
        });
        expect(move).toBe(closingVertex);
    });

    it('blocks an opponent immediate winning move', () => {
        const connectivity = createSmallBoard();
        const face = connectivity.faces[0];
        const vertexOwners = new Map();
        const faceOwners = new Map();

        for (let i = 0; i < face.indices.length - 1; i++) {
            vertexOwners.set(face.indices[i], 1);
        }
        const threatVertex = face.indices[face.indices.length - 1];

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 3, players: [{ id: 0 }, { id: 1 }], scores: [10, 21]
        });
        expect(move).toBe(threatVertex);
    });

    it('executes steal-and-capture when a vulnerable opponent puck blocks completion', () => {
        const connectivity = createSmallBoard();
        const face = connectivity.faces[0];
        const vertexOwners = new Map();
        const faceOwners = new Map();

        for (let i = 0; i < face.indices.length - 1; i++) {
            vertexOwners.set(face.indices[i], 0);
        }
        const blocker = face.indices[face.indices.length - 1];
        vertexOwners.set(blocker, 1);

        const graph = buildBoardGraph(connectivity);
        expect(isVertexProtected(graph, blocker, 1, faceOwners)).toBe(false);

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 2, players: [{ id: 0 }, { id: 1 }], scores: [0, 0]
        });
        expect(move).toBe(blocker);
    });

    it('avoids bombing own large cluster on a risky pentagon when a safe hexagon capture exists', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);

        const pentIdx = connectivity.faces.findIndex(f => f.type === 'pentagon');
        const pentVerts = graph.faceVertices[pentIdx];
        const vertexOwners = new Map();
        const faceOwners = new Map();
        const mysteryBoxData = new Map([[pentIdx, 0]]);

        const adjHexes = graph.faceNeighbors[pentIdx].map(e => e.neighbor).slice(0, 3);
        for (const h of adjHexes) {
            faceOwners.set(h, 0);
            for (const v of graph.faceVertices[h]) {
                vertexOwners.set(v, 0);
            }
        }
        const pentCloseV = pentVerts.find(v => !vertexOwners.has(v));
        for (const v of pentVerts) {
            if (v !== pentCloseV) vertexOwners.set(v, 0);
        }

        const usedVerts = new Set(vertexOwners.keys());
        usedVerts.add(pentCloseV);
        const safeHexIdx = connectivity.faces.findIndex((f, idx) =>
            f.type === 'hexagon' && !adjHexes.includes(idx) &&
            f.indices.every(v => !usedVerts.has(v))
        );
        const safeVerts = graph.faceVertices[safeHexIdx];
        for (let i = 0; i < safeVerts.length - 1; i++) {
            vertexOwners.set(safeVerts[i], 0);
        }
        const safeCloseV = safeVerts[safeVerts.length - 1];

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, mysteryBoxData,
            playerId: 0, difficulty: 'hard', movesRemaining: 1,
            players: [{ id: 0 }, { id: 1 }], scores: [3, 2]
        });
        expect(move).not.toBe(pentCloseV);
        expect(move).toBe(safeCloseV);
    });

    it('shatters an opponent multi-tile hollow ring when our blocker is vulnerable to takeover', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);

        // Build a 3-face cluster (center face + 2 of its neighbors) and find its outer boundary
        const f0 = connectivity.faces.findIndex(f => f.type === 'pentagon');
        const cluster = [f0, graph.faceNeighbors[f0][0].neighbor, graph.faceNeighbors[f0][1].neighbor];
        const clusterSet = new Set(cluster);

        // Outer boundary vertices are vertices belonging to a cluster face AND at least one non-cluster face
        const boundaryVerts = new Set();
        for (const f of cluster) {
            for (const v of graph.faceVertices[f]) {
                if (graph.vertexToFaces[v].some(adj => !clusterSet.has(adj))) {
                    boundaryVerts.add(v);
                }
            }
        }
        const boundary = Array.from(boundaryVerts);
        const vertexOwners = new Map();
        const faceOwners = new Map();

        // Player 1 owns all boundary vertices except one gap, where Player 0 placed a vulnerable blocker
        const gapV = boundary[0];
        for (let i = 1; i < boundary.length; i++) {
            vertexOwners.set(boundary[i], 1);
        }
        vertexOwners.set(gapV, 0);

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 3, players: [{ id: 0 }, { id: 1 }], scores: [0, 0]
        });
        // Hard AI must steal one of Player 1's vulnerable boundary pucks to break the ring
        expect(vertexOwners.get(move)).toBe(1);
        expect(boundary).toContain(move);
    });

    it('steals a vulnerable opponent blocker mid-game to close a multi-tile loop', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);

        const f1 = connectivity.faces.findIndex(f => f.type === 'hexagon');
        const f2 = graph.faceNeighbors[f1][0].neighbor;
        const cluster = [f1, f2];
        const clusterSet = new Set(cluster);

        const boundary = [];
        for (const f of cluster) {
            for (const v of graph.faceVertices[f]) {
                if (graph.vertexToFaces[v].some(adj => !clusterSet.has(adj)) && !boundary.includes(v)) {
                    boundary.push(v);
                }
            }
        }

        const vertexOwners = new Map();
        const faceOwners = new Map();

        // Give Player 0 one unrelated owned face so myLandCount > 0 (mid-game)
        const unrelatedFace = connectivity.faces.findIndex((f, idx) =>
            !clusterSet.has(idx) && f.indices.every(v => !boundary.includes(v))
        );
        faceOwners.set(unrelatedFace, 0);
        for (const v of graph.faceVertices[unrelatedFace]) {
            vertexOwners.set(v, 0);
        }

        // Player 0 owns the whole 2-tile loop boundary except 1 vertex blocked by a vulnerable Player 1 puck
        const blocker = boundary[0];
        for (let i = 1; i < boundary.length; i++) {
            vertexOwners.set(boundary[i], 0);
        }
        vertexOwners.set(blocker, 1);

        const move = chooseAIMove({
            connectivity, vertexOwners, faceOwners, playerId: 0,
            difficulty: 'hard', movesRemaining: 2, players: [{ id: 0 }, { id: 1 }], scores: [1, 0]
        });
        expect(move).toBe(blocker);
    });
});

describe('GameEngine', () => {
    it('generates stable coordinate labels for pentagons, hexagons, and vertices', () => {
        const connectivity = createSmallBoard();
        const { faceLabels, vertexLabels } = buildCoordinateLabels(connectivity);
        expect(faceLabels.filter(l => l.startsWith('P')).length).toBe(12);
        expect(faceLabels.filter(l => l.startsWith('H')).length).toBe(30);
        expect(vertexLabels.length).toBe(80);
        expect(formatVertexCoord(connectivity, 5)).toBe('V05');
        expect(formatTileCoord(connectivity, 0)).toMatch(/^[PH]\d{2}$/);
    });

    it('rolls all five rewards in the specified proportions', () => {
        const counts = {};
        for (let percent = 0; percent < 100; percent++) {
            const { type } = rollMysteryBoxReward({ rng: () => percent / 100 });
            counts[type] = (counts[type] || 0) + 1;
        }
        expect(counts).toEqual({ BONUS: 25, PENALTY: 15, BOMB: 10, NUKE: 35, TORPEDO: 15 });
    });

    it('retains the adjacent land damage of a box bomb', () => {
        const connectivity = createSmallBoard();
        const f = 5;
        const neighbor = buildBoardGraph(connectivity).faceNeighbors[f][0].neighbor;
        const pucks = new Map(connectivity.faces[f].indices.map(v => [v, 1]));
        const damage = computeBlastArea(connectivity, f, pucks, new Map([[f, 1], [neighbor, 0]]));
        expect(damage.removedVertices).toHaveLength(pucks.size);
        expect(damage.unclaimedFaces).toHaveLength(2);
    });

    it('detects no-valid-moves deadlock and ends game cleanly', () => {
        const connectivity = createSmallBoard();
        const vertexOwners = new Map();
        const faceOwners = new Map();

        // Fill entire board with Player 1's protected pucks so Player 0 has zero moves
        for (let f = 0; f < connectivity.faces.length; f++) {
            faceOwners.set(f, 1);
            for (const v of connectivity.faces[f].indices) {
                vertexOwners.set(v, 1);
            }
        }

        const moves = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, 0);
        expect(moves.hasAnyMove).toBe(false);

        const end = evaluateGameEnd(connectivity, vertexOwners, faceOwners, [0, 42], 2, 2);
        expect(end.isGameOver).toBe(true);
        expect(end.winnerId).toBe(1);
    });

    it('carries negative move penalty over to next turn when no moves remain in current turn', () => {
        // 0 moves remaining in current turn (3/3 used) -> full carryover of 1 to next turn
        const penEnd = applyMovePenalty(3, 3, 1);
        expect(penEnd.newMaxMoves).toBe(3);
        expect(penEnd.appliedNow).toBe(0);
        expect(penEnd.carryover).toBe(1);

        // 2 moves remaining (1/3 used) -> applied immediately, no carryover
        const penMid = applyMovePenalty(1, 3, 1);
        expect(penMid.newMaxMoves).toBe(2);
        expect(penMid.appliedNow).toBe(1);
        expect(penMid.carryover).toBe(0);

        // Next turn applies carried-over penalty (3 -> 2), always keeping at least 1 move
        const nextBudget = resolveTurnMaxMoves(3, penEnd.carryover);
        expect(nextBudget.maxMoves).toBe(2);
        expect(nextBudget.appliedPenalty).toBe(1);
        expect(nextBudget.remainingPenalty).toBe(0);

        // Heavy stacked penalty leaves at least 1 move and carries remainder
        const stacked = resolveTurnMaxMoves(3, 3);
        expect(stacked.maxMoves).toBe(1);
        expect(stacked.appliedPenalty).toBe(2);
        expect(stacked.remainingPenalty).toBe(1);
    });

    it('orders enclosed capture components smallest-first so majority win stops before sweeping the back hemisphere', () => {
        const connectivity = createSmallBoard();
        const graph = buildBoardGraph(connectivity);
        const vertexOwners = new Map();
        const faceOwners = new Map();

        // Grow a connected 21-tile continent for Player 0 via BFS from face 0
        const continent = [0];
        const inCont = new Set([0]);
        for (let i = 0; i < continent.length && continent.length < 21; i++) {
            for (const e of graph.faceNeighbors[continent[i]]) {
                if (!inCont.has(e.neighbor) && continent.length < 21) {
                    inCont.add(e.neighbor);
                    continent.push(e.neighbor);
                }
            }
        }
        for (const f of continent) {
            faceOwners.set(f, 0);
            for (const v of graph.faceVertices[f]) vertexOwners.set(v, 0);
        }

        // Complete one adjacent 22nd tile so both the 1-tile capture AND the 20-tile back hemisphere are enclosed
        const nextFace = graph.faceNeighbors[continent[continent.length - 1]].find(e => !inCont.has(e.neighbor)).neighbor;
        for (const v of graph.faceVertices[nextFace]) vertexOwners.set(v, 0);

        const sim = simulateCaptures(graph, vertexOwners, faceOwners, 0, []);
        expect(sim.capturedComponents.length).toBeGreaterThanOrEqual(2);
        expect(sim.capturedComponents[0]).toEqual([nextFace]);
        expect(sim.capturedComponents[0].length).toBe(1);
    });
});

describe('Globe viewport and touch picking', () => {
    const rect = { left: 12, top: 30, width: 390, height: 820 };

    function portraitCamera() {
        const camera = new PerspectiveCamera(75, 1, 0.1, 100);
        camera.position.z = 5;
        fitGlobeCamera(camera, rect);
        camera.updateMatrixWorld();
        return camera;
    }

    it('projects equal horizontal and vertical offsets to equal portrait canvas distances', () => {
        const camera = portraitCamera();
        const x = new Vector3(1, 0, 0).project(camera).x * rect.width;
        const y = new Vector3(0, 1, 0).project(camera).y * rect.height;

        expect(x).toBeCloseTo(y, 8);
        expect(canvasPointer(12, 30, rect, new Vector2()).toArray()).toEqual([-1, 1]);
    });

    it('accepts a nearby touch and skips an occluded pin closer to the tap', () => {
        const camera = portraitCamera();
        const globe = new Mesh(new SphereGeometry(2, 32, 24));
        const supports = [
            new Vector3(0, 0, -2),
            new Vector3(0.18, 0, 2).setLength(2)
        ];
        globe.geometry.userData.connectivity = { vertices: supports };
        const touch = {
            clientX: rect.left + rect.width / 2,
            clientY: rect.top + rect.height / 2,
            rect, camera, globe, terrain: { mesh: globe, supports },
            pinRadius: 0.04, canTarget: () => true
        };

        expect(pickGlobePin(touch)).toBe(1);
        expect(pickGlobePin({ ...touch, canTarget: index => index === 0 })).toBeNull();
        expect(pickGlobePin({ ...touch, clientY: touch.clientY + 30 })).toBeNull();
    });
});

describe('OrteliusMapView projection', () => {
    it('satisfies exact Ortelius Oval projection invariants', () => {
        // Equator: x === lon, y === 0
        for (const lon of [-Math.PI, -Math.PI / 2, -0.7, 0, 0.7, Math.PI / 2, Math.PI]) {
            const p = projectOrtelius(lon, 0);
            expect(p.x).toBeCloseTo(lon, 6);
            expect(p.y).toBeCloseTo(0, 6);
        }

        // Poles: y === +-PI/2; inner meridians converge at x === 0
        expect(projectOrtelius(0, Math.PI / 2).x).toBeCloseTo(0, 6);
        expect(projectOrtelius(Math.PI / 4, Math.PI / 2).x).toBeCloseTo(0, 6);
        expect(projectOrtelius(Math.PI / 2, Math.PI / 2).x).toBeCloseTo(0, 6);

        // Outer boundary at |lon| = PI: x === +- (sqrt((PI/2)^2 - lat^2) + PI/2)
        const lat = Math.PI / 6;
        const expectedOuter = Math.sqrt((Math.PI / 2) ** 2 - lat ** 2) + Math.PI / 2;
        expect(projectOrtelius(Math.PI, lat).x).toBeCloseTo(expectedOuter, 6);
        expect(projectOrtelius(-Math.PI, lat).x).toBeCloseTo(-expectedOuter, 6);

        // Longitude wrapping
        expect(wrapLongitude(Math.PI * 1.5)).toBeCloseTo(-Math.PI / 2, 6);
    });

    it('rotates sphere points obliquely by both yaw (left/right) and pitch (up/down)', () => {
        // Pitching +PI/2 tilts the North Pole (0, 1, 0) down to the front center (0, 0, 1)
        const pitchedNorth = rotateSpherePoint({ x: 0, y: 1, z: 0 }, 0, Math.PI / 2);
        expect(pitchedNorth.x).toBeCloseTo(0, 6);
        expect(pitchedNorth.y).toBeCloseTo(0, 6);
        expect(pitchedNorth.z).toBeCloseTo(1, 6);

        // Pitching -PI/2 brings the South Pole (0, -1, 0) to front center (0, 0, 1)
        const pitchedSouth = rotateSpherePoint({ x: 0, y: -1, z: 0 }, 0, -Math.PI / 2);
        expect(pitchedSouth.x).toBeCloseTo(0, 6);
        expect(pitchedSouth.y).toBeCloseTo(0, 6);
        expect(pitchedSouth.z).toBeCloseTo(1, 6);

        // Yawing by PI/2 rotates front equator (0, 0, 1) to (-1, 0, 0)
        const yawed = rotateSpherePoint({ x: 0, y: 0, z: 1 }, Math.PI / 2, 0);
        expect(yawed.x).toBeCloseTo(-1, 6);
        expect(yawed.y).toBeCloseTo(0, 6);
        expect(yawed.z).toBeCloseTo(0, 6);
    });

    it('closes polar-cap faces cleanly to the top/bottom oval rim with no cropping gap', () => {
        const connectivity = createSmallBoard();
        // Test at default orientation and an oblique tilt
        for (const [yaw, pitch] of [[0, 0], [0.35, 0.42], [-0.8, -0.6]]) {
            const vRot = connectivity.vertices.map(v => rotateSpherePoint(v, yaw, pitch));
            let northCaps = 0;
            let southCaps = 0;
            for (const face of connectivity.faces) {
                const res = buildOrteliusFacePolygons(face.indices.map(i => vRot[i]), 8);
                expect(res.fillPolys.length).toBeGreaterThanOrEqual(1);
                if (res.enclosesPole === 1) {
                    northCaps++;
                    const ys = res.fillPolys[0].map(p => p.y);
                    expect(Math.max(...ys)).toBeCloseTo(Math.PI / 2, 5);
                } else if (res.enclosesPole === -1) {
                    southCaps++;
                    const ys = res.fillPolys[0].map(p => p.y);
                    expect(Math.min(...ys)).toBeCloseTo(-Math.PI / 2, 5);
                }
            }
            expect(northCaps).toBeLessThanOrEqual(1);
            expect(southCaps).toBeLessThanOrEqual(1);
            expect(northCaps + southCaps).toBeGreaterThanOrEqual(1);
        }
    });
});

describe('GameLogger', () => {
    it('records events and computes player summary on GAME_OVER', () => {
        const logger = new GameLogger();
        const players = [
            { id: 0, name: 'P1', type: 'ai', difficulty: 'hard', color: '#ff0000' },
            { id: 1, name: 'P2', type: 'ai', difficulty: 'easy', color: '#00ff00' }
        ];
        logger.reset({ mapSize: 'Small', maxMoves: 3 }, players);
        logger.log(players[0], 'PLACE', 10);
        logger.log(players[0], 'CAPTURE_LAND', null, { tileId: 1 });
        logger.log(players[0], 'NUKE_STRIKE', 2);
        logger.log(players[0], 'TORPEDO_STRIKE', 12, { victimId: 1 });
        logger.log(null, 'GAME_OVER', null, { winner: 0, ties: [], scores: [22, 4] });

        expect(logger.status).toBe('completed');
        expect(logger.summary.winner).toBe(0);
        expect(logger.summary.statsByPlayer[0].places).toBe(1);
        expect(logger.summary.statsByPlayer[0].captures).toBe(1);
        expect(logger.summary.statsByPlayer[0].nukes).toBe(1);
        expect(logger.summary.statsByPlayer[0].torpedoes).toBe(1);
    });
});

describe('StrategyRegistry & Dispatch', () => {
    it('keeps uninstalled bakeoff entrants out of the selectable roster until registered', () => {
        const selectableIds = getSelectableAIStrategies().map(s => s.id);
        expect(selectableIds).toContain('easy');
        expect(selectableIds).toContain('medium');
        expect(selectableIds).toContain('hard');
        for (const entrant of BAKEOFF_ENTRANTS) {
            expect(entrant.name).not.toMatch(/\b(low|medium|high|extra high)\b/i);
            expect(isStrategyInstalled(entrant.id)).toBe(false);
            expect(selectableIds).not.toContain(entrant.id);
        }
        expect(BAKEOFF_ENTRANTS.find(e => e.id === 'luna-6-high')).toMatchObject({ name: 'Luna 6', shortName: 'LUNA' });
        expect(BAKEOFF_ENTRANTS.find(e => e.id === 'mythos-5-2-high')).toMatchObject({ name: 'Mythos 5.2', shortName: 'MYTH' });
        expect(BAKEOFF_ENTRANTS.find(e => e.id === 'sonnet-5-5-high')).toMatchObject({ name: 'Sonnet 5.5', shortName: 'SONN' });
        expect(getDefaultTournamentEntrants({ includeHardBaseline: true })).toEqual(['hard']);
        expect(getDefaultTournamentEntrants({ includeHardBaseline: false })).toEqual([]);
    });

    it('registers discovered model modules, isolates live state, and enforces strict -1 for model bots', () => {
        const connectivity = createSmallBoard();
        const vertexOwners = new Map([[0, 0]]);
        const faceOwners = new Map();
        const scores = [0, 0];
        const received = [];

        const registeredCount = registerDiscoveredBotModules({
            './bots/sol-6-2-high.js': {
                chooseMove(ctx) {
                    received.push({
                        hasRng: typeof ctx.rng === 'function',
                        budgetMs: ctx.budgetMs,
                        difficulty: ctx.difficulty
                    });
                    // Attempt to mutate passed state; live maps must stay untouched
                    ctx.vertexOwners.set(99, 1);
                    ctx.scores[0] = 999;
                    return 1;
                }
            },
            './bots/astra-6-2-high.js': {
                notChooseMove() { return 2; }
            }
        });

        try {
            expect(registeredCount).toBe(1);
            expect(isStrategyInstalled('sol-6-2-high')).toBe(true);
            expect(isStrategyInstalled('astra-6-2-high')).toBe(false);
            expect(getSelectableAIStrategies().some(s => s.id === 'sol-6-2-high' && s.name === 'Sol 6.2')).toBe(true);

            const res = dispatchStrategyMove('sol-6-2-high', {
                connectivity,
                vertexOwners,
                faceOwners,
                mysteryBoxData: new Map(),
                playerId: 1,
                difficulty: 'sol-6-2-high',
                movesRemaining: 3,
                players: [{ id: 0 }, { id: 1 }],
                scores,
                rng: createSeededRng('dispatch-seed'),
                budgetMs: DEFAULT_BOT_BUDGET_MS
            });

            expect(res.isLegal).toBe(true);
            expect(res.move).toBe(1);
            expect(received[0]).toEqual({ hasRng: true, budgetMs: 100, difficulty: 'sol-6-2-high' });
            expect(vertexOwners.has(99)).toBe(false);
            expect(scores[0]).toBe(0);

            // Register a bot returning -1 when legal moves exist: must be flagged illegal for models
            registerStrategyModule('test-bad-pass', { chooseMove: () => -1 }, { name: 'Bad Pass Bot', kind: 'model' });
            const badRes = dispatchStrategyMove('test-bad-pass', {
                connectivity,
                vertexOwners,
                faceOwners,
                mysteryBoxData: new Map(),
                playerId: 1,
                movesRemaining: 3,
                players: [{ id: 0 }, { id: 1 }],
                scores
            });
            expect(badRes.isLegal).toBe(false);
            // chooseStrategyMove still provides a safe legal fallback for live play
            const safeFallback = chooseStrategyMove('test-bad-pass', {
                connectivity,
                vertexOwners,
                faceOwners,
                mysteryBoxData: new Map(),
                playerId: 1,
                movesRemaining: 3,
                players: [{ id: 0 }, { id: 1 }],
                scores
            });
            expect(safeFallback).toBeGreaterThanOrEqual(0);
        } finally {
            unregisterStrategy('sol-6-2-high');
            unregisterStrategy('test-bad-pass');
        }

        // Builtins cannot be unregistered
        expect(unregisterStrategy('hard')).toBe(false);
    });

    it('preserves voluntary -1 pass for built-in bots on full boards with no productive steal', () => {
        const connectivity = createSmallBoard();
        const vertexOwners = new Map();
        const faceOwners = new Map();

        // Fill all 80 vertices alternating owners so no face has N-1 vertices of a single owner
        for (let v = 0; v < connectivity.vertices.length; v++) {
            vertexOwners.set(v, v % 2);
        }

        const res = dispatchStrategyMove('medium', {
            connectivity,
            vertexOwners,
            faceOwners,
            mysteryBoxData: new Map(),
            playerId: 0,
            movesRemaining: 1,
            players: [{ id: 0 }, { id: 1 }],
            scores: [0, 0],
            rng: createSeededRng('builtin-pass')
        });
        expect(res.move).toBe(-1);
        expect(res.isLegal).toBe(true);
    });
});

describe('TournamentEngine', () => {
    it('builds deterministic head-to-head round-robin schedules with paired seat swaps on each seed', () => {
        const s1 = buildRoundRobinSchedule({
            entrants: ['hard', 'bot-a', 'bot-b'],
            baseSeed: 2026,
            seedPairsPerMatchup: 2,
            mapSize: 'Small',
            movesPerTurn: 3
        });
        const s2 = buildRoundRobinSchedule({
            entrants: ['hard', 'bot-a', 'bot-b'],
            baseSeed: 2026,
            seedPairsPerMatchup: 2,
            mapSize: 'Small',
            movesPerTurn: 3
        });

        expect(s1).toEqual(s2);
        // 3 unordered pairs * 2 seed pairs * 2 seat orders = 12 games
        expect(s1.length).toBe(12);

        for (let k = 0; k < s1.length; k += 2) {
            const gA = s1[k];
            const gB = s1[k + 1];
            expect(gA.seed).toBe(gB.seed);
            expect(gA.seatOrder).toBe('normal');
            expect(gB.seatOrder).toBe('swapped');
            expect(gA.strategies[0]).toBe(gB.strategies[1]);
            expect(gA.strategies[1]).toBe(gB.strategies[0]);
        }
    });

    it('reproduces identical match outcomes for the same seed without built-in illegal moves', () => {
        const run1 = runSimulatedMatch({
            mapSize: 'Small',
            movesPerTurn: 3,
            strategies: ['hard', 'medium'],
            seed: 'quality-check',
            collectLog: false
        });
        const run2 = runSimulatedMatch({
            mapSize: 'Small',
            movesPerTurn: 3,
            strategies: ['hard', 'medium'],
            seed: 'quality-check',
            collectLog: false
        });

        expect(run1.metrics.scores).toEqual(run2.metrics.scores);
        expect(run1.metrics.winner).toBe(run2.metrics.winner);
        expect(run1.metrics.turns).toBe(run2.metrics.turns);
        expect(run1.metrics.endReason).toBe(run2.metrics.endReason);
        expect(run1.metrics.illegalMovesByPlayer).toEqual([0, 0]);
    });

    it('tallies rankings, wins/draws/losses, mean territory, move times, and turn-capped games', () => {
        const summary = summarizeTournamentResults(['hard', 'medium'], [
            {
                spec: { gameIndex: 0, pairIndex: 0, seed: '100', seatOrder: 'normal', strategies: ['hard', 'medium'] },
                metrics: {
                    winner: 0, ties: [], scores: [22, 10], turns: 28, endReason: 'majority', isTurnCapped: false,
                    moveTimesByPlayer: [{ totalMs: 40, count: 10 }, { totalMs: 5, count: 10 }],
                    illegalMovesByPlayer: [0, 0]
                }
            },
            {
                spec: { gameIndex: 1, pairIndex: 0, seed: '100', seatOrder: 'swapped', strategies: ['medium', 'hard'] },
                metrics: {
                    winner: -1, ties: [0, 1], scores: [14, 14], turns: 160, endReason: 'turn_cap', isTurnCapped: true,
                    moveTimesByPlayer: [{ totalMs: 15, count: 10 }, { totalMs: 60, count: 10 }],
                    illegalMovesByPlayer: [0, 0]
                }
            }
        ]);

        expect(summary.totals).toEqual({ completedGames: 2, turnCappedGames: 1, draws: 1 });
        expect(summary.standings[0].id).toBe('hard');
        expect(summary.standings[0].wins).toBe(1);
        expect(summary.standings[0].draws).toBe(1);
        expect(summary.standings[0].losses).toBe(0);
        expect(summary.standings[0].points).toBe(1.5);
        expect(summary.standings[0].meanTerritory).toBeCloseTo(18, 5);
        expect(summary.standings[0].meanMoveMs).toBeCloseTo(5, 5);
        expect(summary.standings[0].turnCappedGames).toBe(1);

        expect(summary.standings[1].id).toBe('medium');
        expect(summary.standings[1].wins).toBe(0);
        expect(summary.standings[1].draws).toBe(1);
        expect(summary.standings[1].losses).toBe(1);
        expect(summary.standings[1].meanTerritory).toBeCloseTo(12, 5);
        expect(summary.standings[1].meanMoveMs).toBeCloseTo(1, 5);

        expect(summary.matches[0].isTurnCapped).toBe(false);
        expect(summary.matches[1].isTurnCapped).toBe(true);
        expect(summary.matches[1].endReason).toBe('turn_cap');
    });

    it('runs an async seeded round-robin tournament end-to-end with progress updates', async () => {
        const phases = [];
        const res = await runTournamentAsync({
            entrants: ['hard', 'easy'],
            mapSize: 'Small',
            movesPerTurn: 3,
            baseSeed: 77,
            seedPairsPerMatchup: 1,
            onProgress: (p) => phases.push(p.phase)
        });

        expect(res.aborted).toBe(false);
        expect(res.config).toMatchObject({ version: manifest.version, ruleset: 'coastal-torpedoes-v1' });
        expect(res.matches.length).toBe(2);
        expect(res.standings.length).toBe(2);
        expect(phases).toContain('match_complete');
        expect(phases[phases.length - 1]).toBe('done');
    });
});
