import { expect, it } from 'vitest';
import { planAstraTurn } from './game/AstraSearch.js';
import { createSeededRng, getBoard } from './game/TournamentEngine.js';

it('protects a rebuilt shore puck in the reply search without locking other branches', () => {
    const { connectivity } = getBoard('Small');
    const [gap, ...rest] = connectivity.faces[0].indices;
    const vertexOwners = new Map(rest.map(v => [v, 0]));
    const context = {
        connectivity, vertexOwners, faceOwners: new Map([[0, 0]]),
        playerId: 0, players: [{ id: 0 }, { id: 1 }], scores: [1, 0],
        movesRemaining: 1, rng: createSeededRng(83)
    };
    // Score every legal first placement to inspect the repaired board and
    // the alternatives where the same corner must still be available.
    const width = connectivity.vertices.length;
    let repaired = false, skipped = false;
    planAstraTurn(context, {
        width, replies: width,
        region: { attack: 130, defense: 95, majority: 620 },
        score(env, option, reply) {
            if (option.first === gap) {
                repaired = true;
                expect(option.locked[gap]).toBe(1);
                expect(reply.vertices[gap]).toBe(0);
            } else {
                skipped = true;
                expect(option.locked[gap]).toBe(0);
            }
            return option.value;
        }
    });
    expect(repaired && skipped).toBe(true);
    expect(vertexOwners.has(gap)).toBe(false);
});
