import { describe, expect, it } from 'vitest';
import { getBoard, runSimulatedMatch } from './game/TournamentEngine.js';
import { createWorld, claimTile } from './game/World.js';
import { createSeededRng } from './game/Random.js';
import {
    FAIR_DECK_COMPOSITION,
    FAIR_MAX_STEALS_PER_TURN,
    createShuffledFairDeck,
    countDeckRemaining,
    resolveFairTurnMoves,
    resolveFairNoProgressTurns,
    computeBoardPositionKey
} from './game/FairRules.js';
import { dispatchStrategyMove, registerStrategyModule, unregisterStrategy } from './game/StrategyRegistry.js';

describe('Balanced Ruleset (Default)', () => {
    it('balances Turn 1 in 2P (1 move) and ramps Turn 1..k in 3+P', () => {
        expect(resolveFairTurnMoves(3, 0, 1, 2).maxMoves).toBe(1);
        expect(resolveFairTurnMoves(3, 0, 2, 2).maxMoves).toBe(3);

        expect(resolveFairTurnMoves(3, 0, 1, 4).maxMoves).toBe(1);
        expect(resolveFairTurnMoves(3, 0, 2, 4).maxMoves).toBe(2);
        expect(resolveFairTurnMoves(3, 0, 3, 4).maxMoves).toBe(3);
        expect(resolveFairTurnMoves(3, 0, 4, 4).maxMoves).toBe(3);
    });

    it('uses a shuffled 12-card fair pentagon deck (4 Silos, 4 Torpedoes, 4 +1 Bonuses) with public HUD counts and active submarines', () => {
        const { connectivity } = getBoard('Small');
        const mysteryBoxData = new Map();
        const pents = [];
        connectivity.faces.forEach((f, idx) => {
            if (f.type === 'pentagon') {
                mysteryBoxData.set(idx, idx);
                pents.push(idx);
            }
        });
        const deck = createShuffledFairDeck(createSeededRng('deck-check'));
        expect(deck).toHaveLength(12);
        expect(countDeckRemaining(deck)).toEqual(FAIR_DECK_COMPOSITION);

        const w = createWorld({
            connectivity, vertexOwners: new Map(), faceOwners: new Map(), mysteryBoxData,
            players: [{ id: 0 }, { id: 1 }], scores: [0, 0], rng: createSeededRng('world-deck')
        });
        expect(w.submarines).toHaveLength(2);
        expect(w.deckCounts).toEqual({ NUKE: 4, TORPEDO: 4, BONUS: 4 });

        const drawn = { NUKE: 0, TORPEDO: 0, BONUS: 0 };
        for (const f of pents) {
            const res = claimTile(w, 0, f);
            expect(['NUKE', 'TORPEDO', 'BONUS']).toContain(res.reward.type);
            drawn[res.reward.type]++;
        }
        expect(drawn).toEqual({ NUKE: 4, TORPEDO: 4, BONUS: 4 });
        expect(w.deckCounts).toEqual({ NUKE: 0, TORPEDO: 0, BONUS: 0 });
    });

    it('enforces max 1 steal per turn and forwards public deckCounts to bots', () => {
        const { connectivity } = getBoard('Small');
        const vertexOwners = new Map([[0, 1]]);
        const faceOwners = new Map();
        const w = createWorld({
            connectivity, vertexOwners, faceOwners, mysteryBoxData: new Map(),
            players: [{ id: 0 }, { id: 1 }], scores: [0, 0], rng: createSeededRng('steal-cap')
        });
        let seenDeck = null;
        registerStrategyModule('steal-tester', {
            chooseMove(ctx) {
                seenDeck = ctx.deckCounts;
                return 0; // attempt steal of vertex 0
            }
        }, { name: 'Steal Tester', kind: 'model' });
        try {
            const first = dispatchStrategyMove('steal-tester', {
                connectivity, world: w, vertexOwners, faceOwners, mysteryBoxData: new Map(),
                playerId: 0, movesRemaining: 3, stealsRemaining: FAIR_MAX_STEALS_PER_TURN,
                players: w.players, scores: w.scores
            });
            expect(first.isLegal).toBe(true);
            expect(seenDeck).toEqual({ NUKE: 4, TORPEDO: 4, BONUS: 4 });

            const second = dispatchStrategyMove('steal-tester', {
                connectivity, world: w, vertexOwners, faceOwners, mysteryBoxData: new Map(),
                playerId: 0, movesRemaining: 2, stealsRemaining: 0,
                players: w.players, scores: w.scores
            });
            expect(second.isLegal).toBe(false);
        } finally {
            unregisterStrategy('steal-tester');
        }
    });

    it('scales no-progress draw threshold by player count and computes distinct repetition keys', () => {
        expect(resolveFairNoProgressTurns(2)).toBe(36);
        expect(resolveFairNoProgressTurns(3)).toBe(54);
        expect(resolveFairNoProgressTurns(4)).toBe(72);

        const { connectivity } = getBoard('Small');
        const v = new Map([[0, 0]]);
        const f = new Map();
        const k0 = computeBoardPositionKey(connectivity, v, f, new Set(), new Set(), 0);
        const k1 = computeBoardPositionKey(connectivity, v, f, new Set(), new Set(), 1);
        expect(k0).not.toBe(k1);
    });

    it('runs full Balanced Rules matches cleanly with zero Bombs/Penalties and exact Turn-1 move count', () => {
        const { record, metrics } = runSimulatedMatch({
            mapSize: 'Small',
            movesPerTurn: 3,
            strategies: ['hard', 'medium'],
            seed: 'balanced-e2e-1',
            collectLog: true
        });
        expect(metrics.illegalMovesByPlayer).toEqual([0, 0]);
        // Turn 1 in 2P has exactly 1 PLACE/TAKEOVER event before Turn 2 starts
        const turn1Actions = record.events.filter(e => e.turn === 1 && (e.action === 'PLACE' || e.action === 'TAKEOVER'));
        expect(turn1Actions).toHaveLength(1);
        // Zero Bombs or Penalties
        expect(record.events.filter(e => e.action === 'BOMB_TRIGGERED')).toHaveLength(0);
        for (const ev of record.events.filter(e => e.action === 'MYSTERY_BOX')) {
            expect(['NUKE', 'TORPEDO', 'BONUS']).toContain(ev.details.result);
        }
    });
});
