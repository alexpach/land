import * as THREE from 'three';
import { buildBoardGraph } from '../game/AIEngine.js';
import { makeWake } from './WaterEffects.js';

const ground = ['bear', 'rabbit', 'deer'];
const up = new THREE.Vector3(0,1,0);

// First group at three tiles, then 11, 24, 42, ... . A large continent
// stays quieter per tile than a chain of small islands.
export function groupCount(size) {
    let groups = 0;
    for (let threshold = 3; threshold <= size; threshold += 3 + 5 * groups) groups++;
    return groups;
}

export function wildlifeSites(world, regions) {
    const sites = new Map();
    const graph = buildBoardGraph(world.connectivity);
    const islands = new Set(regions.values());
    // Reserve at most one existing wildlife slot worldwide. Summit height is
    // measured in tile edge lengths, so the cutoff works on every map size.
    let nest = null;
    for (const region of islands) {
        if (groupCount(region.faces.length) < 2 || !region.summit || region.summit.height < 1.1) continue;
        if (!nest || region.summit.height > nest.summit.height) nest = region;
    }
    for (const region of islands) {
        const count = groupCount(region.faces.length);
        if (!count) continue;
        const tiles = region.faces.filter(f => !world.silos.has(f)).sort((a,b) => a-b);
        const meadow = tiles.filter(f => !region.peaks.has(f) && !region.hills.has(f));
        const coast = new Set();
        for (const f of tiles) {
            for (const {neighbor} of graph.faceNeighbors[f]) {
                if (!graph.faceIsPentagon[neighbor] && !world.faceOwners.has(neighbor) &&
                    !world.fallout.has(neighbor) && !sites.has(neighbor)) coast.add(neighbor);
            }
        }
        const seed = Math.min(...region.faces);
        const offset = seed + region.owner;
        const marine = [...coast].sort((a,b) => a-b);
        for (let i = 0; i < count; i++) {
            if (region === nest && i === 1) {
                sites.set(region.summit.face, 'eagle');
                continue;
            }
            const coastal = count === 1 ? seed % 4 === 0 : i % 2 === 1 && (offset + Math.floor(i / 2)) % 2 === 1;
            const dolphin = marine.length && (coastal || !meadow.length);
            const choices = dolphin ? marine : meadow;
            if (!choices.length) break;
            const fraction = dolphin || region.owner % 2 ? .55 : .35;
            const [tile] = choices.splice(Math.floor(choices.length * fraction), 1);
            sites.set(tile, dolphin ? 'dolphin' : ground[(offset + i) % ground.length]);
        }
    }
    return sites;
}

// One batch for all articulated body parts. Local +Z is forward, +Y is up.
export function createWildlife(root, sites, trails, centers, board) {
    if (!sites.size) return () => {};
    const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),
        new THREE.MeshStandardMaterial({ roughness:.82, flatShading:true }), sites.size * 24);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    root.add(mesh);
    const instances = [];
    for (const [face, kind] of sites) {
        const center = centers[face];
        const radius = center.distanceTo(board.vertices[board.faces[face].indices[0]]);
        const orientation = new THREE.Quaternion().setFromUnitVectors(up, center.clone().normalize());
        const instance = { kind, face, center, radius, orientation, curve:trails.get(face) };
        if (kind === 'dolphin') {
            const anchor = new THREE.Group();
            root.add(anchor);
            anchor.position.copy(center);
            anchor.quaternion.copy(orientation);
            anchor.scale.setScalar(radius*.58);
            instance.splash = makeWake(anchor);
            instance.anchor = anchor;
        }
        instances.push(instance);
    }

    const body = new THREE.Object3D();
    const joint = new THREE.Object3D();
    const matrix = new THREE.Matrix4();
    const forward = new THREE.Vector3();
    const tint = new THREE.Color();
    const white = 0xfff6dd, black = 0x15141a, brown = 0x64311f;
    let index;
    const part = (x,y,z,w,h,d,color,pitch=0,roll=0,yaw=0) => {
        joint.position.set(x,y,z);
        joint.rotation.set(pitch,yaw,roll);
        joint.scale.set(w,h,d);
        joint.updateMatrix();
        matrix.multiplyMatrices(body.matrix,joint.matrix);
        mesh.setMatrixAt(index,matrix);
        mesh.setColorAt(index++,tint.setHex(color));
    };

    function bear(t) {
        const step = t*5.4;
        const y = .134 + .009*Math.cos(step*2);
        part(0,y,0,.111,.112,.185,brown);
        part(0,y+.025,.1,.107,.121,.115,0x743b20);
        part(0,y+.04,.194,.09,.083,.094,0x743b20);
        part(0,y+.019,.268,.055,.043,.047,0xc98a56);
        part(0,y+.03,.31,.026,.021,.015,black);
        for (const side of [-1,1]) {
            part(side*.062,y+.104,.181,.031,.035,.025,brown);
            part(side*.062,y+.104,.20,.017,.018,.01,0xc3885d);
            part(side*.043,y+.056,.27,.011,.012,.01,black);
            for (const end of [-1,1]) {
                const swing = side*end*Math.sin(step)*.46;
                part(side*.068,.088,end*.11+swing*.062,.042,.086,.052,0x52281e,-swing);
                part(side*.068,.03,end*.11+swing*.12+.02,.04,.03,.055,0x39241d);
            }
        }
    }

    function rabbit(hop, t) {
        const y = .08;
        part(0,y,-.017,.073,.078,.113,white);
        part(0,y+.052,.084,.061,.062,.057,0xfffdf8);
        part(0,y+.041,.141,.012,.01,.01,0xd18480);
        part(0,y+.02,-.126,.033,.033,.033,0xffffff);
        for (const s of [-1,1]) {
            const tilt = -.27 - .75*hop + .09*Math.sin(t*4+s);
            const z = .075 + Math.sin(tilt)*.078;
            const ey = y+.092+Math.cos(tilt)*.078;
            part(s*.034,ey,z,.024,.095,.02,white,tilt,-s*.16);
            part(s*.034,ey,z+.014,.013,.073,.01,0xf4a2a0,tilt,-s*.16);
            part(s*.042,y+.061,.124,.011,.012,.011,black);
            part(s*.052,.061,-.06,.037,.053,.061,0xe1d8c6);
            part(s*.046,.023,-.03-hop*.094,.023,.022,.058,white);
            part(s*.027,.032,.071+hop*.027,.016,.023,.043,white);
        }
    }

    function eagle(t) {
        const gold = 0xffb719;
        const flap = .16 + Math.sin(7*t)*.53*THREE.MathUtils.smoothstep(Math.cos(1.85*t),-.15,.69);
        part(0,0,0,.065,.056,.186,0x492b1f);
        part(0,.02,.153,.062,.059,.079,white);
        part(0,.018,.236,.03,.024,.045,gold,.14);
        part(0,.002,-.183,.105,.021,.099,white);
        for (const s of [-1,1]) {
            part(s*.047,.036,.192,.01,.01,.011,black);
            const roll = s*flap;
            part(s*.169*Math.cos(flap),.17*Math.sin(flap),0,.2,.033,.106,brown,0,roll);
            const elbow = .316*Math.cos(flap);
            const lift = .316*Math.sin(flap);
            const bend = flap*.6-.14;
            for (let k=0;k<6;k++) {
                const d = .108 - .011*k;
                part(s*(elbow+d*Math.cos(bend)),lift+d*Math.sin(bend),.077-k*.038,
                    .157-.009*k,.016,.032,0x301e1b,0,s*bend,s*(k*.13-.17));
            }
        }
    }

    function dolphin(t) {
        const blue = 0x527b93, fin = 0x355d74;
        const kick = .46*Math.sin(t*7);
        part(0,0,.024,.078,.094,.231,blue);
        part(0,-.052,.043,.067,.051,.184,0xdaeeee);
        part(0,.017,.179,.066,.068,.089,0x668fa3);
        part(0,-.018,.26,.034,.026,.082,blue);
        part(0,.103,-.024,.015,.077,.041,fin,-.44);
        part(0,0,-.158,.049,.055,.134,blue);
        part(0,-.066*Math.sin(kick),-.265,.032,.036,.105,blue,kick);
        for (const s of [-1,1]) {
            part(s*.058,.018,.201,.01,.011,.013,black);
            part(s*.091,-.053,.023,.029,.022,.097,fin,0,-s*.5,s*.81);
            part(s*.063,-.14*Math.sin(kick),-.343,.084,.014,.041,fin,kick,0,s*.33);
        }
    }

    function deer(time, curve, radius) {
        for (let i = 0; i < 2; i++) {
            const t = (time * .12 + i * .18) % 1;
            const stride = time * 12 + i * 2.3;
            curve.getPointAt(t, body.position);
            body.up.copy(body.position).normalize();
            body.lookAt(curve.getPointAt((t + .012) % 1, forward));
            body.scale.setScalar(radius * (i ? .89 : 1));
            body.updateMatrix();
            const y = .107 + Math.abs(Math.sin(stride)) * .014;
            part(0,y,0,.04,.047,.101,0x964b1f);
            part(0,y+.042,.08,.028,.07,.028,0x964b1f,.53);
            part(0,y+.096,.124,.028,.029,.047,0x964b1f);
            part(0,y+.089,.168,.014,.014,.014,0x381f16);
            part(0,y+.025,-.096,.019,.026,.026,0xffe4ae);
            part(0,y-.021,.004,.032,.022,.075,0xffe4ae);
            for (const side of [-1,1]) {
                part(side*.021,y+.13,.104,.01,.026,.013,0x964b1f,-.35);
                for (const end of [-1,1]) {
                    const swing = .63 * Math.sin(stride + side * .65) * end;
                    part(side*.02,y-.055,end*.065 - Math.sin(swing)*.048,.009,.061,.012,0x381f16,swing);
                }
            }
        }
    }

    function animate(time, scopes) {
        index = 0;
        for (const {kind,face,center,radius,orientation,curve,anchor,splash} of instances) {
            const t = time + face*.73;
            body.scale.setScalar(radius);
            if (kind === 'eagle') {
                const angle = t*.77;
                const x = Math.cos(angle), z = Math.sin(angle);
                body.position.set(1.14*x,1.15+.09*Math.sin(angle*2),1.14*z)
                    .multiplyScalar(radius).applyQuaternion(orientation).add(center);
                body.quaternion.copy(orientation);
                body.rotateY(-angle);
                body.rotateZ(.30);
                body.updateMatrix();
                eagle(t);
            } else if (kind === 'dolphin') {
                if (scopes?.has(face)) {
                    splash(1);
                    continue;
                }
                const phase = (time+.72+(face%2)*3+(face%31)*.12) % (8+face%5);
                const u = phase/1.48;
                const x = 1.21*(u-.5);
                const y = .53 - 3.54*(u-.5)**2;
                const impact = phase < 1.1 ? .17 : 1.31;
                anchor.position.set(impact < 1 ? -.47 : .47,0,0).multiplyScalar(radius).applyQuaternion(orientation).add(center);
                splash((phase-impact)/.87);
                if (u>1) continue;
                body.position.set(x,y,0).multiplyScalar(radius).applyQuaternion(orientation).add(center);
                body.quaternion.copy(orientation);
                body.rotateY(Math.PI/2);
                body.rotateX(Math.atan2(7.08*(u-.5),1.21));
                body.updateMatrix();
                dolphin(t);
            } else if (kind === 'deer') {
                deer(time,curve,radius);
            } else {
                const isBear = kind === 'bear';
                const stride = t*1.27;
                const flight = Math.min(1,(stride%1)/.62);
                const hop = isBear ? 0 : 4*flight*(1-flight);
                const u = isBear ? t*.056%1 : ((Math.floor(stride)+flight)*.119)%1;
                curve.getPointAt(u,body.position);
                body.up.copy(body.position).normalize();
                body.lookAt(curve.getPointAt((u+.009)%1,forward));
                body.position.addScaledVector(body.up,hop*radius*.155);
                body.updateMatrix();
                if (isBear) bear(t);
                else rabbit(hop,t);
            }
        }
        mesh.count = index;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    animate(0);
    return animate;
}
