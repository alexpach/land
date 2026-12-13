import { describe, it, expect } from 'vitest';
import { getBoard } from './game/TournamentEngine.js';
import { createDemoWorld, DEMO_MAP } from './game/DemoWorld.js';
import { buildLandscape, isInteriorPuck } from './ui/Landscape.js';
import { groupCount, wildlifeSites } from './ui/Wildlife.js';
import { presentMesh } from './ui/Present.js';

function demo() {
    const { connectivity } = getBoard(DEMO_MAP);
    const boxes = new Map();
    connectivity.faces.forEach((face, f) => {
        if (face.type === 'pentagon') boxes.set(f, boxes.size);
    });
    return createDemoWorld(connectivity, boxes);
}

describe('Globe details', () => {
    it('spaces wildlife groups farther apart as connected land grows', () => {
        expect([0, 2, 3, 10, 11, 23, 24, 41, 42].map(groupCount)).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4]);
    });

    it('places all five species on suitable sites independently of hidden submarines', () => {
        const w = demo();
        const land = buildLandscape(w);
        const { sites } = land.terrain;
        expect(new Set(sites.values())).toEqual(new Set(['bear', 'rabbit', 'deer', 'eagle', 'dolphin']));
        const eagles = [...sites].filter(([, kind]) => kind === 'eagle');
        expect(eagles).toHaveLength(1);
        const [nest] = eagles[0];
        const mountain = land.regions.get(nest);
        expect(mountain.peaks.has(nest)).toBe(true);
        expect(mountain.summit.height).toBeGreaterThanOrEqual(1.1);
        expect(mountain.summit.height).toBe(Math.max(...[...land.regions.values()].map(r => r.summit?.height ?? 0)));
        for (const [f, kind] of sites) {
            expect(w.silos.has(f) || w.fallout.has(f)).toBe(false);
            expect(w.faceOwners.has(f)).toBe(kind !== 'dolphin');
            if (kind === 'dolphin') expect(w.connectivity.faces[f].type).toBe('hexagon');
        }
        w.submarines = [];
        expect(wildlifeSites(w, land.regions)).toEqual(sites);
        for (const time of [0, .62, 2, 8.25, 19]) {
            land.terrain.animate(time, land.scopes);
            land.root.traverse(obj => {
                if (!obj.isInstancedMesh) return;
                expect(obj.count).toBeLessThanOrEqual(obj.instanceMatrix.count);
                expect(obj.instanceMatrix.array.every(Number.isFinite)).toBe(true);
            });
        }
        land.dispose();
    });

    it('never substitutes an eagle for a missing meadow or coastline on low land', () => {
        const w = demo();
        const land = buildLandscape(w);
        for (const region of new Set(land.regions.values())) {
            if (region.summit) region.summit.height = 1.09;
        }
        const kinds = [...wildlifeSites(w, land.regions).values()];
        expect(kinds).not.toContain('eagle');
        expect(kinds).toContain('bear');
        expect(kinds).toContain('dolphin');
        land.dispose();
    });

    it('dives at the last sighting and ends the wake even when the next location is hidden', () => {
        const w = demo();
        const land = buildLandscape(w);
        const f = w.sightings[0].face;
        const marker = land.scopes.get(f);
        expect(marker.level).toBe(1);
        w.turn++;
        land.updateScopes(10);
        land.animateScopes(10.325);
        expect(marker.level).toBeCloseTo(.5);
        expect(marker.ripple).toBeLessThan(1);
        land.animateScopes(11.3);
        expect(land.scopes.size).toBe(0);
        expect(marker.root.parent).toBeNull();
        w.sightings.push({ turn: w.turn, face: f });
        land.updateScopes(12);
        land.animateScopes(12.325);
        expect(land.scopes.get(f).level).toBeCloseTo(.5);
        land.animateScopes(14);
        expect(land.scopes.get(f).ripple).toBe(1);
        expect(land.scopes.get(f).level).toBe(1);
        land.dispose();
    });

    it('hides only occupied corners surrounded entirely by their own land', () => {
        const { connectivity, graph } = getBoard();
        const w = { connectivity, vertexOwners: new Map([[0, 0]]), faceOwners: new Map() };
        const faces = graph.vertexToFaces[0];
        for (const f of faces) w.faceOwners.set(f, 0);
        expect(isInteriorPuck(w, 0)).toBe(true);
        w.faceOwners.set(faces[0], 1);
        expect(isInteriorPuck(w, 0)).toBe(false);
        w.faceOwners.delete(faces[0]);
        expect(isInteriorPuck(w, 0)).toBe(false);
        w.faceOwners.set(faces[0], 0);
        w.vertexOwners.clear();
        expect(isInteriorPuck(w, 0)).toBe(false);
    });

    it('batches wrapped presents with raised bows and valid vertex colors', () => {
        const gifts = presentMesh(1, 12);
        const { position, color } = gifts.geometry.attributes;
        expect(position.count).toEqual(color.count);
        expect(position.array.every(Number.isFinite)).toBe(true);
        gifts.geometry.computeBoundingBox();
        expect(gifts.geometry.boundingBox.max.y).toBeGreaterThan(1);
        gifts.geometry.dispose();
        gifts.material.dispose();
        gifts.dispose();
    });
});
