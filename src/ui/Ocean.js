import * as THREE from 'three';

// Planet-space swells keep the reflection continuous around the globe,
// including across the projection seam and both poles.
export function oceanMaterial() {
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .64 });
    const clock = { value: 0 };
    material.userData.clock = clock;
    material.onBeforeCompile = shader => {
        shader.uniforms.oceanTime = clock;
        shader.vertexShader = 'varying mat3 seaBasis; varying vec3 coastPosition;\n' + shader.vertexShader.replace(
            '#include <begin_vertex>', '#include <begin_vertex>\ncoastPosition = position; seaBasis = normalMatrix;');
        shader.fragmentShader = `
            varying mat3 seaBasis;
            varying vec3 coastPosition;
            uniform float oceanTime;
            // Sum travelling waves and their gradients in object space. Warping
            // the shorter wavelengths breaks the regularity of long crests.
            vec4 oceanWaves(vec3 p) {
                vec3 warp = .026 * sin(p.yzx*12. + p.zxy*5. + oceanTime*.47);
                vec3 q = p + warp;
                vec3 a = vec3(30., 11., -13.);
                vec3 b = vec3(-19., 46., 27.);
                vec3 c = vec3(94., 41., -52.);
                vec3 d = vec3(-123., 52., 111.);
                vec4 phase = vec4(dot(a,q),dot(b,q),dot(c,q),dot(d,q))
                    - oceanTime * vec4(1.75,2.1,3.2,4.1);
                vec4 waves = sin(phase);
                vec4 slope = cos(phase) * vec4(.0031,.0017,.00068,.00032);
                return vec4(a*slope.x+b*slope.y+c*slope.z+d*slope.w,
                    dot(waves, vec4(.46,.28,.17,.09)));
            }
        ` + shader.fragmentShader.replace('#include <color_fragment>', `
            #include <color_fragment>
            vec3 sea = normalize(coastPosition);
            vec4 swell = oceanWaves(sea);
            bool water = diffuseColor.b > diffuseColor.r * 2. && diffuseColor.g > .01;
            if (water) {
                float shoal = .5 + .25*sin(11.*sea.y+3.*sin(sea.x*6.)) + .21*cos(13.*sea.z + sea.x*6.);
                diffuseColor.rgb = mix(vec3(.003,.043,.159),vec3(.008,.239,.35), shoal);
                diffuseColor.rgb *= 1. + .18*swell.w;
            }
        `).replace('#include <normal_fragment_maps>', `
            #include <normal_fragment_maps>
            if (water) {
                vec3 slope = swell.xyz - sea * dot(sea, swell.xyz);
                normal = normalize(seaBasis * (sea - .7*slope));
                float rim = pow(1. - clamp(dot(normal,normalize(vViewPosition)),0.,1.), 3.);
                diffuseColor.rgb += vec3(.04,.14,.21)*rim;
            }
        `);
    };
    return material;
}

export function atmosphere(radius) {
    const material = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
        vertexShader: `
            varying float limb;
            void main() {
                vec4 p = modelViewMatrix * vec4(position, 1.);
                limb = abs(dot(normalize(normalMatrix * normal), normalize(p.xyz)));
                gl_Position = projectionMatrix * p;
            }`,
        fragmentShader: `
            varying float limb;
            void main() {
                float glow = smoothstep(.02, .49, limb);
                gl_FragColor = vec4(.12, .53, 1., .48 * glow * glow);
            }`
    });
    return new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), material);
}
