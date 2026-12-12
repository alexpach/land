import * as THREE from 'three';
import { buildBoardGraph } from '../game/AIEngine.js';
import { periscopes } from '../game/World.js';

const up = new THREE.Vector3(0, 1, 0);
const tau = 2 * Math.PI;

export function landscapeType(world, f) {
    if (world.fallout.has(f)) return 'crater';
    if (world.silos.has(f)) return 'silo';
    const owner = world.faceOwners.get(f);
    if (owner === undefined) return 'water';
    const edges = buildBoardGraph(world.connectivity).faceNeighbors[f];
    const count = edges.filter(e => world.faceOwners.get(e.neighbor) === owner).length;
    return count >= 5 ? 'peak' : count >= 2 ? 'hill' : 'grove';
}

function part(parent, geometry, color, x, y, z, lit = true) {
    const Material = lit ? THREE.MeshStandardMaterial : THREE.MeshBasicMaterial;
    const mesh = new THREE.Mesh(geometry, new Material(lit ? { color, flatShading: true } : { color }));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
}

function dispose(group) {
    group.removeFromParent();
    group.traverse(m => {
        m.geometry?.dispose();
        m.material?.dispose();
    });
}

function silo(root, color) {
    part(root, new THREE.CylinderGeometry(.43, .52, .18, 12), 0x4c5365, 0, .16, 0);
    part(root, new THREE.CylinderGeometry(.4, .43, .055, 12), color, 0, .27, 0);
    part(root, new THREE.CylinderGeometry(.34, .34, .03, 18), 0x151924, 0, .30, 0);
    const doors = [];
    for (const side of [-1, 1]) {
        const door = new THREE.Group();
        root.add(door);
        const plate = part(door, new THREE.CylinderGeometry(.337, .337, .05, 14, 1, false,
            side < 0 ? Math.PI : 0, Math.PI), 0xffc942, 0, .34, 0);
        plate.position.x = side * .014;
        for (let i = -1; i <= 1; i++) {
            const stripe = part(door, new THREE.BoxGeometry(.11, .01, .078), 0x30313c, side * .143, .37, i * .165);
            stripe.rotation.y = side * .52;
        }
        doors.push(door);
    }
    return doors;
}

function periscope(root) {
    for (const r of [.25, .39]) {
        const ring = part(root, new THREE.TorusGeometry(r, .018, 4, 28), 0x84efff, 0, .034, 0, false);
        ring.rotation.x = Math.PI / 2;
    }
    part(root, new THREE.CylinderGeometry(.075, .085, .36, 10), 0x384354, 0, .21, 0);
    part(root, new THREE.CylinderGeometry(.081, .081, .075, 10), 0xffc933, 0, .29, 0);
    part(root, new THREE.BoxGeometry(.33, .17, .17), 0xf5f4e0, .08, .43, 0);
    part(root, new THREE.BoxGeometry(.04, .13, .14), 0x18354c, .26, .43, 0);
}

// Bake the faceted ground, trees and flags into one colored mesh. Coastlines
// depend on neighboring tiles, while the variation is stable across redraws.
export function buildLandscape(world) {
    const root = new THREE.Group();
    const doors = new Map();
    const { connectivity: board, players, faceOwners } = world;
    const scopes = periscopes(world);
    const graph = buildBoardGraph(board);
    const positions = [], colors = [];
    // Both faces reuse exactly the same raised edge, even on pentagon/hexagon joins.
    const seams = new Map();
    const smooth = new Set();
    function edgePoint(a, b, step, joined) {
        if (a > b) return edgePoint(b, a, 3 - step, joined);
        const key = a + '_' + b + '_' + step;
        if (!seams.has(key)) {
            const v = board.vertices[a], other = board.vertices[b];
            const p = v.clone().lerp(other, step / 3);
            const lift = joined && step > 0 && step < 3 ? v.distanceTo(other) * .052 : .001;
            seams.set(key, p.setLength(p.length() + lift));
        }
        return seams.get(key);
    }
    function tri(a, b, c, shade) {
        const color = new THREE.Color(shade);
        for (const p of [a, b, c]) {
            positions.push(p.x, p.y, p.z);
            colors.push(color.r, color.g, color.b);
        }
    }
    for (const f of [...faceOwners.keys(), ...world.fallout, ...scopes]) {
        const kind = landscapeType(world, f);
        const owner = faceOwners.get(f);
        const color = players[owner]?.color;
        const indices = board.faces[f].indices;
        const corners = indices.map(v => board.vertices[v]);
        const center = corners.reduce((c, p) => c.add(p), new THREE.Vector3()).divideScalar(corners.length);
        const normal = center.clone().normalize();
        const radius = center.distanceTo(corners[0]);
        const q = new THREE.Quaternion().setFromUnitVectors(up, normal);
        const point = (x, y, z) => new THREE.Vector3(x, y, z).multiplyScalar(radius).applyQuaternion(q).add(center);
        if (scopes.has(f) || kind === 'silo') {
            const anchor = new THREE.Group();
            anchor.position.copy(center);
            anchor.quaternion.copy(q);
            anchor.scale.setScalar(radius);
            root.add(anchor);
            if (scopes.has(f)) {
                periscope(anchor);
                continue;
            }
            doors.set(f, silo(anchor, color));
        }

        const ash = kind === 'crater';
        const peak = kind === 'peak';
        const hill = kind === 'hill';
        const edges = graph.faceNeighbors[f];
        const joined = edges.map(e => !ash && faceOwners.get(e.neighbor) === owner);
        const coast = edges.map(e => !faceOwners.has(e.neighbor) && !world.fallout.has(e.neighbor));
        const rings = [[], [], [], [], []];
        const n = corners.length * 3;
        for (let i = 0; i < n; i++) {
            const j = Math.floor(i / 3);
            const edge = corners[j].clone().lerp(corners[(j + 1) % corners.length], (i % 3) / 3);
            const beach = coast[j] || (i % 3 === 0 && coast[(j + corners.length - 1) % corners.length]);
            const wave = Math.sin(7.1 * i + 13 * f);
            const ring = (scale, h) => center.clone().lerp(edge, scale).addScaledVector(normal, radius * h);
            const shared = joined[j] && (i % 3 !== 0 || joined[(j + edges.length - 1) % edges.length]);
            rings[0].push(edgePoint(indices[j], indices[(j + 1) % indices.length], i % 3, joined[j]));
            rings[1].push(ring(.928, shared ? .055 : .012));
            rings[2].push(ring(beach ? .75 + wave * .05 : .84, shared ? .066 : .046));
            rings[3].push(ring(.53 + .05 * wave, ash ? .12 : .087));
            rings[4].push(ring(.235 + .045 * wave, peak ? .44 + .095 * wave : hill ? .21 : ash ? .04 : .10));
        }
        const summit = point(.05, peak ? .82 : hill ? .30 : ash ? .015 : .105, -.03);
        for (let i = 0; i < n; i++) {
            const next = (i + 1) % n;
            const beach = coast[Math.floor(i / 3)];
            const interior = joined[Math.floor(i / 3)];
            const grass = (i + f) % 4 ? 0x83c853 : 0x9cd565;
            const shades = ash ? [0x797d84, 0x96989e, 0x737883, 0x515562, 0x383e48]
                : [interior ? 0x83c853 : color, beach ? 0xffda89 : 0x83c853, grass, peak ? 0x807765 : hill ? 0x67ad43 : grass,
                    peak ? 0xfffaff : hill ? 0xb0d85d : 0x78bc4e];
            for (let j = 0; j < 4; j++) {
                const a = rings[j], b = rings[j + 1];
                if (interior && j < 2) {
                    const start = positions.length / 3;
                    for (let k = 0; k < 6; k++) smooth.add(start + k);
                }
                tri(a[i], a[next], b[i], shades[j]);
                tri(b[i], a[next], b[next], shades[j]);
            }
            tri(rings[4][i], rings[4][next], summit, shades[4]);
        }
        if (ash) continue;
        // A small pennant and a thin rim keep the owner's color legible in dense forests.
        const cone = (x, z, h, r, height, shade) => {
            for (let i = 0; i < 6; i++) {
                const foot = a => point(x + r * Math.sin(a), h, z + r * Math.cos(a));
                tri(foot(tau * i / 6), foot(tau * (i + 1) / 6), point(x, h + height, z), shade);
            }
        };
        if (kind !== 'silo') {
            const trees = peak ? 1 : hill ? 2 : 3;
            for (let j = 0; j < trees; j++) {
                const angle = j * 2.1 + f * 3.71;
                const d = hill || peak ? .505 : .26;
                const x = d * Math.cos(angle), z = d * Math.sin(angle);
                const size = .85 + .16 * Math.sin(f + j * 2);
                cone(x, z, .07, .052, .23, 0x865030);
                cone(x, z, .16, .16 * size, .31 * size, 0x146748);
                cone(x, z, .26, .125 * size, .29 * size, 0x2a9653);
            }
        }
        if (joined.every(Boolean)) continue;
        cone(-.49, .18, .06, .035, .47, 0x42362d);
        tri(point(-.49,.51,.18), point(-.49,.32,.18), point(-.21,.43,.18), color);
    }
    if (positions.length) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const radial = new THREE.Vector3();
        for (const index of smooth) {
            radial.fromBufferAttribute(geo.attributes.position, index).normalize();
            geo.attributes.normal.setXYZ(index, radial.x, radial.y, radial.z);
        }
        root.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
            vertexColors: true, side: THREE.DoubleSide
        })));
    }
    return { root, doors, dispose: () => dispose(root) };
}

// Travel along a great circle with a parabolic height profile. A fixed axis
// handles opposite tiles without ever cutting through the globe.
export function flightPath(start, end, radius = start.length()) {
    const a = start.clone().normalize(), b = end.clone().normalize();
    const angle = a.angleTo(b);
    const axis = new THREE.Vector3().crossVectors(a, b);
    if (axis.lengthSq() < 1e-12) axis.crossVectors(a, Math.abs(a.y) < .9 ? up : new THREE.Vector3(1, 0, 0));
    axis.normalize();
    const height = radius / 2;
    return t => a.clone().applyAxisAngle(axis, angle * t)
        .multiplyScalar(THREE.MathUtils.lerp(start.length(), end.length(), t) + 4 * t * (1 - t) * height);
}

export function animateLaunch(parent, doors, from, to, radius, size, duration, follow) {
    if (!duration) return Promise.resolve();
    const path = flightPath(from, to, radius);
    const effects = new THREE.Group();
    parent.add(effects);
    const rocket = new THREE.Group();
    effects.add(rocket);
    rocket.scale.setScalar(size);
    part(rocket, new THREE.CylinderGeometry(.09,.105,.47,12), 0xfff9ec, 0, 0, 0);
    part(rocket, new THREE.ConeGeometry(.093,.20,12), 0xff4141, 0, .33, 0);
    part(rocket, new THREE.CylinderGeometry(.108,.14,.11,12), 0xde3445, 0, -.21, 0);
    part(rocket, new THREE.ConeGeometry(.075,.29,10), 0xffbc33, 0, -.4, 0, false).rotation.x = Math.PI;
    const smoke = Array.from({ length: 24 }, (_, i) => {
        const puff = part(effects, new THREE.DodecahedronGeometry(size), i % 2 ? 0xc9d5dc : 0xfff5df, 0, 0, 0);
        puff.material.transparent = true;
        puff.material.depthWrite = false;
        return puff;
    });
    const orient = new THREE.Quaternion().setFromUnitVectors(up, from.clone().normalize());
    const start = performance.now();
    return new Promise(resolve => {
        function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const t = Math.max(0, (progress - .24) / .76);
            doors?.forEach((door, i) => { door.position.x = (i ? 1 : -1) * .36 * Math.min(1, progress / .23); });
            rocket.visible = progress >= .24;
            const here = path(t);
            rocket.position.copy(here);
            const tangent = path(Math.min(1, t + .002)).sub(path(Math.max(0, t - .002)));
            rocket.quaternion.setFromUnitVectors(up, tangent.normalize());
            follow(here, progress);
            smoke.forEach((puff, i) => {
                const age = (progress - .12 - i * .008) / .37;
                puff.visible = age > 0 && age < 1;
                if (!puff.visible) return;
                const spread = (.12 + age * .91) * size;
                puff.position.set(Math.cos(i * 2.4) * spread, size * (.21 + age * (i % 3) * .48),
                    Math.sin(i * 2.4) * spread).applyQuaternion(orient).add(from);
                puff.scale.setScalar(.055 + age * .25);
                puff.material.opacity = 1 - age;
            });
            if (progress < 1) requestAnimationFrame(frame);
            else {
                dispose(effects);
                resolve();
            }
        }
        requestAnimationFrame(frame);
    });
}
