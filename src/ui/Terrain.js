import * as THREE from 'three';
import { SimplexNoise } from 'three/addons/math/SimplexNoise.js';
import { buildBoardGraph } from '../game/AIEngine.js';
import { createSeededRng } from '../game/Random.js';

const noise = new SimplexNoise({ random: createSeededRng('land-relief') });
const smooth = THREE.MathUtils.smoothstep;
const up = new THREE.Vector3(0, 1, 0);
const tau = Math.PI * 2;
const sample = (p, k) => noise.noise3d(p.x * k, p.y * k, p.z * k);

// Walk the actual political boundaries. A chain connected by a narrow neck is
// still one island, while even a large overseas holding grows independently.
export function regionsFor(world) {
    const { faceNeighbors } = buildBoardGraph(world.connectivity);
    const { faceOwners, silos } = world;
    const regions = new Map();
    for (const start of faceOwners.keys()) {
        if (regions.has(start)) continue;
        const owner = faceOwners.get(start);
        const region = { owner, faces: [start], peaks: new Set(), hills: new Set() };
        regions.set(start, region);
        const neighbors = new Map();
        for (const f of region.faces) {
            const adjacent = faceNeighbors[f].map(e => e.neighbor).filter(n => faceOwners.get(n) === owner);
            neighbors.set(f, adjacent);
            for (const n of adjacent) {
                if (regions.has(n)) continue;
                regions.set(n, region);
                region.faces.push(n);
            }
        }
        const size = region.faces.length;
        if (size < 3) continue;
        // Grow ridges out from well sheltered areas. Favor a continuation
        // of an existing ridge, leaving shallow valleys between ranges.
        const degree = f => neighbors.get(f).length;
        const ranked = region.faces.filter(f => !silos.has(f)).sort((a,b) => degree(b) - degree(a) || a - b);
        const count = size < 5 ? 0 : Math.max(1, Math.round(size * .24));
        for (let i = 0; i < count && ranked.length; i++) {
            const weight = f => {
                const links = neighbors.get(f).filter(n => region.peaks.has(n)).length;
                return degree(f) + (links === 1 && i % 5 ? 2.6 : -links * 1.5) + .45 * Math.sin(f * 45);
            };
            const next = ranked.reduce((a, b) => weight(a) >= weight(b) ? a : b);
            region.peaks.add(next);
            ranked.splice(ranked.indexOf(next), 1);
        }
        for (const f of ranked.slice(0, Math.ceil(size * .31))) region.hills.add(f);
        region.pastures = new Set(ranked.filter(f => !region.hills.has(f))
            .filter((_, i) => size >= 12 && i % 14 === 0));
    }
    return regions;
}

const palette = {
    sand: 0xf5d895, wet: 0xc8ab75, grass: 0x9eba54, meadow: 0x67a842, pine: 0x326b3d,
    tundra: 0x99935c, granite: 0x726c66, stone: 0xaba399, ice: 0xb9d3e2, snow: 0xfffdfa,
    ash: 0x52515a, dust: 0x969599
};
for (const k in palette) palette[k] = new THREE.Color(palette[k]);

function faceCenter(board, f) {
    const indices = board.faces[f].indices;
    return indices.reduce((v, i) => v.add(board.vertices[i]), new THREE.Vector3()).divideScalar(indices.length);
}

// A single shared triangulation allows both height and lighting normals to
// flow across the old hex edges. Sample noise in planet space, never in UVs.
export function createTerrain(world, regions, root) {
    const board = world.connectivity;
    const { faceNeighbors } = buildBoardGraph(board);
    const { vertices } = board;
    const unit = vertices[board.edgeList[0][0]].distanceTo(vertices[board.edgeList[0][1]]);
    const centers = board.faces.map((_, f) => faceCenter(board, f));
    const positions = [], colors = [], triangles = [], corners = [], tileLookup = [];
    const segments = board.faces.length <= 100 ? 16 : board.faces.length <= 180 ? 12 : 9;
    const shared = new Map();
    const rim = new Float32Array(vertices.length);
    const vegetation = [];
    const trails = [];
    const meadows = [];
    const ridges = new Map();
    const boundaries = new Map();
    for (const [f, region] of regions) {
        const r = centers[f].distanceTo(vertices[board.faces[f].indices[0]]);
        const peak = region.peaks.has(f);
        const growth = Math.min(1, region.faces.length / 32);
        const relief = peak ? .79 + growth * .38 : region.hills.has(f) ? .26 + growth * .13 : .04;
        const sources = [{ center: centers[f], height: relief, width: r * (peak ? 1.22 : .94) }];
        const edges = [];
        for (const { neighbor: n, v1, v2 } of faceNeighbors[f]) {
            if (regions.get(n) !== region) {
                edges.push({ line: new THREE.Line3(vertices[v1], vertices[v2]), beach: !regions.has(n) && !world.fallout.has(n) });
            } else if (peak && region.peaks.has(n)) {
                sources.push({ center: vertices[v1].clone().lerp(vertices[v2], .5), height: relief * .69, width: r });
            }
        }
        ridges.set(f, sources);
        boundaries.set(f, edges);
    }

    const temp = new THREE.Vector3();
    for (const f of [...regions.keys(), ...world.fallout]) {
        const region = regions.get(f);
        const ash = !region;
        const center = centers[f];
        const indices = board.faces[f].indices;
        const radius = center.distanceTo(vertices[indices[0]]);
        const near = ash ? [] : [f, ...faceNeighbors[f].map(e => e.neighbor).filter(n => regions.get(n) === region)];
        const coast = near.flatMap(n => boundaries.get(n));
        const sources = near.flatMap(n => ridges.get(n));
        const size = region?.faces.length ?? 0;
        const rng = createSeededRng(4001 + f);
        const color = new THREE.Color();
        const samples = [];
        const grazing = region?.pastures?.has(f);
        const trail = [];
        const trailRow = Math.round(segments * .45);
        const owner = world.players[region?.owner]?.color;
        const silo = world.silos.has(f);
        const samplePoint = (p, key) => {
            if (key && shared.has(key)) return shared.get(key);
            const d = center.distanceTo(p) / radius;
            const broad = sample(p, 1.35 / unit);
            const detail = sample(p, 5.2 / unit);
            const grain = sample(p, 12 / unit);
            let h;
            if (ash) {
                h = .026 + .135 * Math.exp(-42 * (d - .56) ** 2) + .019 * detail;
                color.copy(palette.ash).lerp(palette.dust, smooth(d, .25, .66)).multiplyScalar(1 + grain * .23);
            } else {
                let shore = unit, beach = false;
                for (const edge of coast) {
                    edge.line.closestPointToPoint(p, true, temp);
                    const distance = temp.distanceTo(p);
                    if (distance < shore) {
                        shore = distance;
                        beach = edge.beach;
                    }
                }
                shore /= unit;
                let rise = 0;
                for (const s of sources) {
                    const t = p.distanceTo(s.center) / s.width;
                    const shape = Math.max(0, 1 - t + .13 * broad * Math.min(1, t * 3));
                    rise = Math.max(rise, s.height * shape * shape * (1.45 - .45 * shape));
                }
                const ridge = 1 - Math.abs(sample(p, 3.1 / unit));
                const inland = smooth(shore, 0, .37);
                const crags = .78 + .25 * ridge + .125 * detail + .05 * grain;
                h = .008 + .056 * smooth(shore, 0, .21) + inland * (.036 + broad * .046 + detail * .012 + rise * crags);
                if (silo) h = THREE.MathUtils.lerp(.093, h, smooth(d, .49, .77));
                const alpine = h + .054 * broad + .043 * detail + .032 * grain;
                color.copy(palette.meadow).lerp(palette.grass, smooth(broad + detail * .28, -.5, .8));
                color.lerp(palette.pine, smooth(-broad, .06, .9) * .82);
                color.lerp(palette.tundra, smooth(alpine, .24, .47));
                color.lerp(palette.granite, smooth(alpine, .34, .54));
                color.lerp(palette.stone, smooth(detail, -.6, .75) * smooth(h, .38, .6));
                color.lerp(palette.ice, smooth(alpine, .62, .75));
                color.lerp(palette.snow, smooth(alpine, .735, .86));
                if (beach) {
                    color.lerp(palette.sand, 1 - smooth(shore + .041 * broad + .019 * detail, .135, .23));
                    color.lerp(palette.wet, 1 - smooth(shore, 0, .1));
                }
                color.multiplyScalar(1 + .09 * grain + .13 * detail - smooth(h, .6, .84) * .21);
                if (shore < .045) color.copy(owner).multiplyScalar(1.25);
                if (shore > .24 && !silo && h < .47 && d < .8) {
                    samples.push({ index: positions.length / 3, h, broad, d });
                }
            }
            const index = positions.length / 3;
            p.setLength(p.length() + unit * h);
            positions.push(p.x, p.y, p.z);
            colors.push(color.r, color.g, color.b);
            if (key) shared.set(key, index);
            return index;
        };
        const add = (a,b,c) => { triangles.push(a,b,c); tileLookup.push(f); };
        for (let j = 0; j < indices.length; j++) {
            const a = indices[j], b = indices[(j + 1) % indices.length];
            let prev;
            for (let row = 0; row <= segments; row++) {
                const line = [];
                for (let i = 0; i <= row; i++) {
                    let key;
                    if (row === segments) {
                        const v = i === 0 ? a : i === segments ? b : null;
                        const group = ash ? 'ash' + f : region.owner;
                        key = group + ':' + (v !== null ? 'v' + v : a < b ? [a,b,i] : [b,a,segments - i]);
                    } else if (!row || i === 0 || i === row) {
                        key = f + '/' + row + '/' + (row ? (i ? b : a) : '');
                    }
                    const p = center.clone().multiplyScalar((segments - row) / segments)
                        .addScaledVector(vertices[a], (row - i) / segments).addScaledVector(vertices[b], i / segments);
                    const index = samplePoint(p, key);
                    line.push(index);
                    if (grazing && row === trailRow && i < row) trail.push(new THREE.Vector3().fromArray(positions, index * 3));
                    // Leave room for counters and empty-corner rings on steep slopes.
                    if (row >= segments - 2) {
                        const end = i < 3 ? a : i > row - 3 ? b : -1;
                        if (end >= 0) {
                            const p = temp.fromArray(positions, index * 3);
                            const radial = p.length();
                            if (p.setLength(vertices[end].length()).distanceTo(vertices[end]) < .12 * unit)
                                rim[end] = Math.max(rim[end], radial);
                        }
                    }
                    if (row === segments && !i) {
                        const anchor = new THREE.Vector3().fromArray(positions, index * 3);
                        if (!corners[a] || anchor.lengthSq() > corners[a].lengthSq()) corners[a] = anchor;
                    }
                    if (i) add(prev[i - 1], line[i - 1], index);
                    if (i && i < row) add(prev[i - 1], index, prev[i]);
                }
                prev = line;
            }
        }
        if (trail.length) trails.push({ radius, curve: new THREE.CatmullRomCurve3(trail, true) });
        if (!samples.length) continue;
        // Sample clusters from the actual ground so tree trunks stay rooted on slopes.
        const planted = [];
        const density = 5 + Math.min(board.faces.length > 180 ? 10 : 17, Math.ceil(size * .82));
        for (let i = 0; i < density * 4 && planted.length < density; i++) {
            const spot = samples[Math.floor(rng() * samples.length)];
            if (grazing && spot.d > .21 && spot.d < .65) continue;
            if (spot.broad > .22 && planted.length >= 3 && rng() < .86) continue;
            const p = new THREE.Vector3().fromArray(positions, spot.index * 3);
            if (planted.some(other => other.distanceToSquared(p) < (.138 * radius) ** 2)) continue;
            planted.push(p);
            vegetation.push({ p, radius, rng, rock: spot.h > .33 || rng() < .12, pine: spot.h > .19 || spot.broad < -.14 });
            for (let k = 0; k < 3; k++) colors[spot.index * 3 + k] *= .47;
        }
        if (size >= 9 && !region.peaks.has(f)) meadows.push({ center, radius, region, f });
    }
    const supports = corners.map((v, i) => v.clone().setLength(Math.max(v.length(), rim[i])));
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(triangles);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, groundMaterial(unit));
    mesh.receiveShadow = mesh.castShadow = true;
    root.add(mesh);
    plant(root, vegetation, board.faces.length > 180);
    const fly = wildlife(root, meadows);
    const run = herds(root, trails);
    const animate = time => { fly(time); run(time); };
    return { mesh, tileLookup, corners, supports, centers, animate, herds: trails.length, treeCount: vegetation.filter(v => !v.rock).length };
}

// Batch the forest by geometry, including shaded trunks, layered fir crowns,
// clusters of broadleaf foliage and granite outcrops.
function plant(root, vegetation, distant) {
    const batches = new Map();
    const dummy = new THREE.Object3D();
    const batch = (type, color, origin, q, x, y, z, sx, sy, sz, yaw) => {
        dummy.position.set(x,y,z).applyQuaternion(q).add(origin);
        dummy.quaternion.copy(q);
        dummy.rotateY(yaw);
        dummy.scale.set(sx,sy,sz);
        dummy.updateMatrix();
        if (!batches.has(type)) batches.set(type, []);
        batches.get(type).push([dummy.matrix.clone(), color]);
    };
    for (const { p, rng, radius, rock, pine } of vegetation) {
        const q = new THREE.Quaternion().setFromUnitVectors(up, p.clone().normalize());
        const s = radius * (.68 + .62 * rng());
        const yaw = tau * rng();
        if (rock) {
            batch('stone', new THREE.Color(0x928d79).multiplyScalar(.6 + rng()), p,q,0,.027*s,0,.101*s,.084*s,.075*s,yaw);
            continue;
        }
        batch('trunk', new THREE.Color(0x563b25), p,q,0,.063*s,0,.018*s,.17*s,.018*s,yaw);
        const shade = new THREE.Color(pine ? 0x12523b : rng() < .5 ? 0x477d2d : 0x639032).multiplyScalar(.72 + .6 * rng());
        for (let i = 0; i < 3; i++) {
            const width = s * (pine ? .105 - .019*i : .087);
            const dx = pine ? 0 : (i-1)*s*.047;
            const height = pine ? .16 + .075*i : .154 + .06 * (i===1);
            batch(pine ? 'fir' : 'leaf', shade.clone().multiplyScalar(.78 + .28*i), p,q,dx,height*s,0,
                width, s*(pine ? .204 : .098), width, yaw + i);
        }
    }
    for (const [type, items] of batches) {
        const geo = type === 'fir' ? new THREE.ConeGeometry(1,1,distant ? 8 : 14) :
            type === 'trunk' ? new THREE.CylinderGeometry(.7,1,1,6) : new THREE.IcosahedronGeometry(1,type === 'leaf' && !distant ? 1 : 0);
        if (type === 'leaf' || type === 'fir') {
            const pos = geo.attributes.position;
            const v = new THREE.Vector3();
            for (let i = 0; i < pos.count; i++) {
                v.fromBufferAttribute(pos, i);
                const jag = sample(v, 2.9);
                v.multiplyScalar(1 + .19 * jag);
                if (type === 'fir' && v.y < 0) v.y += .11 * Math.sin(5 * Math.atan2(v.z, v.x));
                pos.setXYZ(i, v.x, v.y, v.z);
            }
            geo.computeVertexNormals();
        }
        const trees = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({roughness: .95}), items.length);
        items.forEach(([matrix, color], i) => { trees.setMatrixAt(i, matrix); trees.setColorAt(i,color); });
        trees.castShadow = trees.receiveShadow = true;
        root.add(trees);
    }
}

// Small flocks follow the island's tangent plane. Each bird banks into the
// turn with independently hinged wings and a tapered, forward-facing body.
function wildlife(root, meadows) {
    const groups = new Map();
    for (const field of meadows) {
        if (!groups.has(field.region)) groups.set(field.region, []);
        groups.get(field.region).push(field);
    }
    const flock = [];
    for (const [region, fields] of groups) {
        fields.sort((a,b) => a.f-b.f);
        for (let j = 0; j < Math.ceil(region.faces.length / 18); j++) {
            const {center, radius, f} = fields[Math.floor(j * fields.length / Math.ceil(region.faces.length / 18))];
            const q = new THREE.Quaternion().setFromUnitVectors(up, center.clone().normalize());
            for (let k = -1; k <= 1; k++) flock.push({center, radius, q, phase: f * 5.2, k});
        }
    }
    if (!flock.length) return () => {};
    const positions = new THREE.BufferAttribute(new Float32Array(flock.length * 27), 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', positions);
    const birds = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xfff7e2, side: THREE.DoubleSide }));
    birds.frustumCulled = false;
    root.add(birds);
    const v = new THREE.Vector3();
    const animate = time => {
        let index = 0;
        for (const {center, radius, q, phase, k} of flock) {
            const t = time * .64 + phase + Math.abs(k) * .19;
            const r = 1.23 + .17 * k;
            const flap = .077 * Math.sin(time * 6.2 + phase + k * 4);
            const point = (x,y,z) => {
                v.set((r+x)*Math.cos(t) - z*Math.sin(t), .79 + .07*Math.sin(t*2) + y, (r+x)*Math.sin(t) + z*Math.cos(t));
                v.multiplyScalar(radius).applyQuaternion(q).add(center);
                positions.setXYZ(index++, v.x,v.y,v.z);
            };
            point(0,0,.097); point(-.023,0,-.081); point(.023,0,-.081);
            for (const sign of [-1,1]) {
                point(0,0,.045); point(.136*sign,flap+.026*sign,-.048); point(0,0,-.035);
            }
        }
        positions.needsUpdate = true;
    };
    animate(0);
    return animate;
}

// Fine detail follows the relief in object space. Blend out subpixel grain
// with screen derivatives to avoid shimmer when the planet rotates.
function groundMaterial(unit) {
    const material = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.94});
    material.onBeforeCompile = shader => {
        shader.uniforms.tileScale = {value: 1 / unit};
        shader.vertexShader = 'varying vec3 groundPoint;\n' + shader.vertexShader.replace(
            '#include <begin_vertex>', '#include <begin_vertex>\ngroundPoint = position;');
        shader.fragmentShader = `
            varying vec3 groundPoint;
            uniform float tileScale;
            float hashGround(vec3 p) {
                p = fract(p * vec3(.1031,.1030,.0973));
                p += dot(p, p.yzx + 33.33);
                return fract((p.x + p.y) * p.z);
            }
            float grainAt(vec3 p) {
                vec3 i = floor(p), f = fract(p);
                f = f * f * (3. - 2. * f);
                vec3 d = vec3(1.,0.,0.);
                return mix(
                    mix(mix(hashGround(i),hashGround(i+d.xyy),f.x),
                        mix(hashGround(i+d.yxy),hashGround(i+d.xxy),f.x), f.y),
                    mix(mix(hashGround(i+d.yyx),hashGround(i+d.xyx),f.x),
                        mix(hashGround(i+d.yxx),hashGround(i+d.xxx),f.x), f.y), f.z) - .5;
            }
        ` + shader.fragmentShader.replace('#include <color_fragment>', `
            #include <color_fragment>
            vec3 g = groundPoint * tileScale;
            float footprint = length(fwidth(g));
            float speckle = grainAt(g*23.)*.38 + grainAt(g*71.)*.51 * (1.-smoothstep(.013,.046,footprint))
                + grainAt(g*164.)*.44 * (1.-smoothstep(.004,.019,footprint));
            diffuseColor.rgb *= 1.+speckle;
        `).replace('#include <normal_fragment_maps>', `
            #include <normal_fragment_maps>
            normal = normalize(normal + vec3(dFdx(speckle),dFdy(speckle),0.) * .48);
        `);
    };
    return material;
}

// Small deer run in pairs on closed paths sampled directly from the meadow
// triangles. Animate all articulated parts in one instanced draw.
function herds(root, trails) {
    if (!trails.length) return () => {};
    const parts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),
        new THREE.MeshStandardMaterial({roughness:.92}), trails.length * 2 * 12);
    parts.castShadow = true;
    parts.frustumCulled = false;
    root.add(parts);
    const animal = new THREE.Object3D(), joint = new THREE.Object3D();
    const matrix = new THREE.Matrix4();
    const brown = new THREE.Color(0x964b1f), cream = new THREE.Color(0xffe4ae), hoof = new THREE.Color(0x381f16);
    const forward = new THREE.Vector3();
    let index;
    const part = (x, y, z, w, h, length, color, tilt = 0) => {
        joint.position.set(x,y,z);
        joint.scale.set(w,h,length);
        joint.rotation.x = tilt;
        joint.updateMatrix();
        matrix.multiplyMatrices(animal.matrix, joint.matrix);
        parts.setMatrixAt(index, matrix);
        parts.setColorAt(index++, color);
    };
    const animate = time => {
        index = 0;
        for (const {curve, radius} of trails) {
            for (let i = 0; i < 2; i++) {
                const t = (time * .12 + i * .18) % 1;
                const stride = time * 12 + i * 2.3;
                curve.getPointAt(t, animal.position);
                animal.up.copy(animal.position).normalize();
                animal.lookAt(curve.getPointAt((t + .012) % 1, forward));
                animal.scale.setScalar(radius * (i ? .89 : 1));
                animal.updateMatrix();
                const y = .107 + Math.abs(Math.sin(stride)) * .014;
                part(0,y,0,.04,.047,.101,brown);
                part(0,y+.042,.08,.028,.07,.028,brown,.53);
                part(0,y+.096,.124,.028,.029,.047,brown);
                part(0,y+.089,.168,.014,.014,.014,hoof);
                part(0,y+.025,-.096,.019,.026,.026,cream);
                part(0,y-.021,.004,.032,.022,.075,cream);
                for (const side of [-1,1]) {
                    part(side*.021,y+.13,.104,.01,.026,.013,brown,-.35);
                    for (const end of [-1,1]) {
                        const swing = .63 * Math.sin(stride + side * .65) * end;
                        part(side*.02,y-.055,end*.065 - Math.sin(swing)*.048,.009,.061,.012,hoof,swing);
                    }
                }
            }
        }
        parts.instanceMatrix.needsUpdate = true;
        parts.instanceColor.needsUpdate = true;
    };
    animate(0);
    return animate;
}
