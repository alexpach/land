import * as THREE from 'three';
import { regionsFor, createTerrain } from './Terrain.js';
import { periscopes } from '../game/World.js';

const up = new THREE.Vector3(0, 1, 0);

export function landscapeType(world, f, regions = regionsFor(world)) {
    if (world.fallout.has(f)) return 'crater';
    if (world.silos.has(f)) return 'silo';
    const region = regions.get(f);
    if (!region) return 'water';
    return region.peaks.has(f) ? 'peak' : region.hills.has(f) ? 'hill' : 'grove';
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
        if (m.isInstancedMesh) m.dispose();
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

export function buildLandscape(world) {
    const root = new THREE.Group();
    const regions = regionsFor(world);
    const terrain = createTerrain(world, regions, root);
    const doors = new Map();
    const { connectivity, players, faceOwners } = world;
    function anchorAt(f) {
        const center = terrain.centers[f];
        const anchor = new THREE.Group();
        anchor.position.copy(center);
        anchor.quaternion.setFromUnitVectors(up, center.clone().normalize());
        anchor.scale.setScalar(center.distanceTo(connectivity.vertices[connectivity.faces[f].indices[0]]));
        root.add(anchor);
        return anchor;
    }
    for (const f of world.silos) doors.set(f, silo(anchorAt(f), players[faceOwners.get(f)].color));

    // Surfacing doesn't change the coastline. Only rebuild the small markers.
    let markers = [];
    function updateScopes() {
        markers.forEach(dispose);
        markers = [...periscopes(world)].map(f => {
            const anchor = anchorAt(f);
            periscope(anchor);
            return anchor;
        });
    }
    updateScopes();
    return { root, doors, terrain, regions, updateScopes, dispose: () => dispose(root) };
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
