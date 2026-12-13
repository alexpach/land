import { Color } from 'three';
import { createSeededRng } from './Random.js';
import { createWorld } from './World.js';

// A curated Large globe. Keep the face IDs stable so the title screen and
// standalone screenshot view always share the same coasts and landmarks.
export const DEMO_MAP = 'Large';
const islands = [
    { color: 0xff3546, faces: [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 63, 64, 48, 50, 67, 76, 78, 79] },
    { color: 0x42ef67, faces: [21, 23, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 148, 108, 111, 106, 137, 136, 134] },
    { color: 0xffc21a, faces: [19, 15, 16, 20, 26, 27, 17, 30, 29, 28, 31, 33, 34, 92, 93, 95, 96, 66] },
    { color: 0xbe61ff, faces: [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 81, 82, 85, 83, 86, 155, 112, 109, 116, 117, 120, 115, 119] }
];

export function createDemoWorld(connectivity, mysteryBoxData) {
    const players = islands.map(({ color }, id) => ({ id, color: new Color(color) }));
    const world = createWorld({
        connectivity, mysteryBoxData, players, scores: players.map(() => 0),
        faceOwners: new Map(), vertexOwners: new Map(), rng: createSeededRng('land-demo')
    });
    for (const [id, { faces }] of islands.entries()) {
        for (const f of faces) {
            world.faceOwners.set(f, id);
            world.scores[id]++;
            for (const v of connectivity.faces[f].indices) world.vertexOwners.set(v, id);
            if (mysteryBoxData.has(f)) {
                mysteryBoxData.set(f, false);
                world.silos.add(f);
            }
        }
    }
    for (const f of [149, 97]) {
        world.fallout.add(f);
        for (const v of connectivity.faces[f].indices) world.vertexOwners.delete(v);
    }
    world.submarines = [61, 45, 84].map(face => ({ face, next: 5 }));
    world.sightings = world.submarines.map(({ face }) => ({ face, turn: world.turn }));
    players[0].torpedoes = 1;
    return world;
}
