import { buildBoardGraph } from '../game/AIEngine.js';
import { makeWake } from './WaterEffects.js';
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

export function isInteriorPuck(world, index) {
    const owner = world.vertexOwners.get(index);
    if (owner === undefined) return false;
    const faces = buildBoardGraph(world.connectivity).vertexToFaces[index];
    return faces.every(f => world.faceOwners.get(f) === owner);
}

function silo(root, color) {
    const green = 0x485c32;
    const steel = 0x202b29;
    const drum = (top, bottom, height, y, tint) =>
        part(root, new THREE.CylinderGeometry(top,bottom,height,12),tint,0,y,0);
    drum(.52,.61,.20,.17,steel);
    drum(.50,.54,.12,.268,green);
    drum(.46,.48,.045,.334,color);
    drum(.435,.46,.048,.365,steel);
    drum(.383,.383,.018,.393,0x080e0d);
    for (const side of [-1,1]) {
        part(root,new THREE.BoxGeometry(.12,.18,.52),green,side*.49,.29,0);
        part(root,new THREE.BoxGeometry(.084,.04,.36),steel,side*.49,.391,0);
        for (const end of [-1,1]) {
            part(root,new THREE.CylinderGeometry(.036,.055,.06,8),0x899374,side*.48,.402,end*.222);
        }
        part(root,new THREE.SphereGeometry(.044,8,5),0xff3820,side*.49,.415,0,false);
    }
    const doors = [];
    for (const side of [-1, 1]) {
        const door = new THREE.Group();
        root.add(door);
        const plate = part(door, new THREE.CylinderGeometry(.36,.37,.06,20,1,false,
            side < 0 ? Math.PI : 0, Math.PI), 0x667744, 0, .421, 0);
        plate.position.x = side * .014;
        for (const y of [-1,1]) {
            part(door,new THREE.BoxGeometry(.24,.022,.038),green,side*.155,.457,y*.165);
        }
        for (let i = -2; i <= 2; i++) {
            const stripe = part(door,new THREE.BoxGeometry(.076,.016,.091),
                i%2 ? 0xf8b928 : steel,side*.078,.471,i*.092);
            stripe.rotation.y = side*.46;
        }
        doors.push(door);
    }
    return doors;
}

function periscope(root) {
    const tube = new THREE.Group();
    root.add(tube);
    const steel = 0x425160;
    part(tube, new THREE.CylinderGeometry(.066,.08,.69,14),steel,0,.018,0);
    part(tube, new THREE.CylinderGeometry(.073,.073,.047,14),0xe1ae42,0,.267,0);
    const bend = new THREE.TorusGeometry(.107,.066,10,12,Math.PI/2);
    part(tube,bend,steel,.107,.355,0).rotation.z = Math.PI/2;
    for (const [x,r,len,color] of [[.16,.084,.18,0xb0b9b9],[.237,.092,.046,0x202b32],[.263,.072,.01,0x0f526c]]) {
        part(tube,new THREE.CylinderGeometry(r,r,len,16),color,x,.462,0).rotation.z = Math.PI/2;
    }
    part(tube,new THREE.SphereGeometry(.018,7,5),0xc9ffff,.27,.489,.023,false);
    return { tube, wake:makeWake(root), root, level:1, ripple:1 };
}

// Only use public sightings. The retiring model dives where it was seen,
// never on the hidden tile that the submarine moved to.
function scopeAnimation(world, anchorAt) {
    const scopes = new Map();
    function sync(time = performance.now()/1000) {
        const visible = periscopes(world);
        for (const [f, marker] of scopes) {
            if (visible.has(f) === marker.rising) continue;
            marker.start = time;
            marker.from = marker.level;
            marker.rising = visible.has(f);
        }
        for (const f of visible) {
            if (scopes.has(f)) continue;
            const marker = periscope(anchorAt(f));
            scopes.set(f, Object.assign(marker, { rising:true, start:time, from:0, level:0 }));
        }
    }
    function animate(time, demo = false) {
        let moving = false;
        for (const [f, m] of scopes) {
            let age = Math.max(0, time - m.start);
            if (demo) {
                const phase = (time + 1.5 + f % 4) % 10;
                m.rising = phase < 6;
                m.from = m.rising ? 0 : 1;
                age = m.rising ? phase : phase - 6;
            }
            m.level = THREE.MathUtils.lerp(m.from, Number(m.rising), THREE.MathUtils.smoothstep(age,0,.65));
            m.tube.visible = m.level > 0;
            m.tube.position.y = -.565 * (1-m.level) + .012 * Math.sin(time*3+f);
            m.tube.rotation.y = -.66 + .58*Math.sin(time*.83+f);
            m.ripple = Math.min(1, age/1.18);
            m.wake(m.ripple);
            if (age < 1.25) moving = true;
            else if (!demo && !m.rising) {
                dispose(m.root);
                scopes.delete(f);
            }
        }
        return moving;
    }
    // Rebuilding terrain mid-turn should not replay a surfacing.
    sync(-2);
    animate(0);
    return { scopes, updateScopes:sync, animateScopes:animate };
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

    return { root, doors, terrain, regions, ...scopeAnimation(world, anchorAt), dispose: () => dispose(root) };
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
