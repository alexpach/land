import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// One instanced package, including the raised lid, satin bands and bow.
// Geometry is in box widths, with the parcel base on the tile plane.
export function presentMesh(size, count) {
    const pieces = [];
    function add(geo, color) {
        const piece = geo.index ? geo.toNonIndexed() : geo;
        piece.deleteAttribute('uv');
        const tint = new THREE.Color(color);
        const colors = new Float32Array(piece.attributes.position.count * 3);
        for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i);
        piece.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        pieces.push(piece);
    }
    function box(w,h,d,y,color,r=.024) {
        add(new RoundedBoxGeometry(w,h,d,1,r).translate(0,y,0),color);
    }
    box(.95,.71,.95,.355,0xc2142c,.05);
    box(.97,.06,.97,.685,0x760c27);
    box(1.035,.2,1.035,.802,0xed2336,.04);
    for (const [w,d] of [[.165,.965],[.965,.165]]) {
        box(w,.68,d,.34,0xffb712,.009);
        box(w === .165 ? w : 1.05,d === .165 ? .22 : .23,d === .165 ? d : 1.05,.811,0xffc31e,.01);
    }
    // Curled ribbon strips with a highlight along the fold.
    for (const side of [-1,1]) {
        const curve = new THREE.CatmullRomCurve3([
            [0,.994,0],[.19,1.19,0],[.408,1.237,0],[.45,1.105,0],[.325,.988,0],[0,.979,0]
        ].map(([x,y,z]) => new THREE.Vector3(x*side,y,z)));
        const vertices = [], indices = [];
        curve.getPoints(24).forEach((v,i) => {
            for (const offset of [-.086,.086]) vertices.push(v.x,v.y,v.z+offset);
            const n = i*2;
            if (i) indices.push(n-2,n-1,n,n,n-1,n+1);
        });
        const strip = new THREE.BufferGeometry();
        strip.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
        strip.setIndex(indices);
        strip.computeVertexNormals();
        add(strip.rotateY(.55),0xffd53c);
        add(new THREE.TubeGeometry(curve,24,.016,5).translate(0,0,.084).rotateY(.55),0xffed91);
    }
    add(new THREE.SphereGeometry(.126,10,7).scale(1,.77,1).translate(0,1.02,0),0xffb11b);
    const geo = mergeGeometries(pieces).scale(size,size,size);
    const material = new THREE.MeshStandardMaterial({
        vertexColors:true, roughness:.38, metalness:.11, side:THREE.DoubleSide
    });
    const mesh = new THREE.InstancedMesh(geo, material, count);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
}
