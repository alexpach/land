import { describe, expect, it } from 'vitest';
import { getBoard, runSimulatedMatch } from './game/TournamentEngine.js';
import { createWorld, claimTile } from './game/World.js';
import { createSeededRng } from './game/Random.js';
import { dispatchStrategyMove, registerStrategyModule, unregisterStrategy } from './game/StrategyRegistry.js';
import * as landzeroNano from './game/bots/landzero-nano.js';

describe('LandZero Nano (Dual-Expert MoE Geodesic GNN + Gumbel MCTS)', () => {
    it('reproduces identical Classic 1v1 matches deterministically with zero illegal moves and beats Hard', () => {
        registerStrategyModule('landzero-nano', landzeroNano, { name: 'LandZero Nano', kind: 'model' });
        try {
            const runA = runSimulatedMatch({
                mapSize: 'Small',
                movesPerTurn: 3,
                strategies: ['landzero-nano', 'hard'],
                seed: 'lzn-classic-det-1',
                budgetMs: 100,
                collectLog: false
            });
            const runB = runSimulatedMatch({
                mapSize: 'Small',
                movesPerTurn: 3,
                strategies: ['landzero-nano', 'hard'],
                seed: 'lzn-classic-det-1',
                budgetMs: 100,
                collectLog: false
            });
            expect(runA.metrics.illegalMovesByPlayer).toEqual([0, 0]);
            expect(runA.metrics.scores).toEqual(runB.metrics.scores);
            expect(runA.metrics.turns).toBe(runB.metrics.turns);
            expect(runA.metrics.winner).toBe(0);
        } finally {
            unregisterStrategy('landzero-nano');
        }
    }, 30000);

    it('detects instant 1-click and 2-click steal-and-replace winning closures', () => {
        const { connectivity } = getBoard('Small');
        const face = connectivity.faces[0];
        const vertexOwners = new Map();
        const faceOwners = new Map();
        for (let i = 0; i < face.indices.length - 1; i++) {
            vertexOwners.set(face.indices[i], 0);
        }
        const closingV = face.indices[face.indices.length - 1];
        registerStrategyModule('landzero-nano', landzeroNano, { name: 'LandZero Nano', kind: 'model' });
        try {
            const oneClick = dispatchStrategyMove('landzero-nano', {
                connectivity, vertexOwners, faceOwners, mysteryBoxData: new Map(),
                silos: new Set(), fallout: new Set(), sightings: [],
                playerId: 0, movesRemaining: 1, players: [{ id: 0 }, { id: 1 }],
                scores: [21, 5], turn: 12, turnsSinceCapture: 0, rng: createSeededRng('win1')
            });
            expect(oneClick.isLegal).toBe(true);
            expect(oneClick.move).toBe(closingV);

            // Vulnerable opponent blocker on closing vertex: 2-click steal-and-replace win!
            vertexOwners.set(closingV, 1);
            const twoClick = dispatchStrategyMove('landzero-nano', {
                connectivity, vertexOwners, faceOwners, mysteryBoxData: new Map(),
                silos: new Set(), fallout: new Set(), sightings: [],
                playerId: 0, movesRemaining: 2, players: [{ id: 0 }, { id: 1 }],
                scores: [21, 5], turn: 12, turnsSinceCapture: 0, rng: createSeededRng('win2')
            });
            expect(twoClick.isLegal).toBe(true);
            expect(twoClick.move).toBe(closingV);
        } finally {
            unregisterStrategy('landzero-nano');
        }
    });

    it('scales cleanly across 3P, 4P, and 6P multiplayer games with zero illegal moves', () => {
        registerStrategyModule('landzero-nano', landzeroNano, { name: 'LandZero Nano', kind: 'model' });
        try {
            for (const strategies of [
                ['landzero-nano', 'hard', 'medium'],
                ['landzero-nano', 'hard', 'medium', 'easy'],
                ['landzero-nano', 'hard', 'medium', 'easy', 'medium', 'easy']
            ]) {
                const { metrics } = runSimulatedMatch({
                    mapSize: 'Small',
                    movesPerTurn: 3,
                    strategies,
                    seed: `lzn-mp-${strategies.length}`,
                    budgetMs: 60,
                    collectLog: false
                });
                expect(metrics.illegalMovesByPlayer[0]).toBe(0);
            }
        } finally {
            unregisterStrategy('landzero-nano');
        }
    }, 30000);
});
