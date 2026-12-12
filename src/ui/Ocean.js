import * as THREE from 'three';

// Planet-space swells keep the reflection continuous around the globe,
// including across the projection seam and both poles.
export function oceanMaterial() {
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .39 });
    const clock = { value: 0 };
    material.userData.clock = clock;
    material.onBeforeCompile = shader => {
        shader.uniforms.oceanTime = clock;
        shader.vertexShader = 'varying vec3 seaNormal; varying vec3 coastPosition;\n' + shader.vertexShader.replace(
            '#include <begin_vertex>', '#include <begin_vertex>\ncoastPosition = position; seaNormal = normalMatrix * position;');
        shader.fragmentShader = `
            varying vec3 seaNormal, coastPosition;
            uniform float oceanTime;
            float swell(vec3 p) {
                float t = oceanTime * .65;
                vec3 q = sin(p.yzx * 13. + t) + cos(p.zxy * 7. - t);
                return dot(sin(p * 57. + 1.6*q + t), cos(p.yzx * 45. + q - t)) * .33;
            }
        ` + shader.fragmentShader.replace('#include <color_fragment>', `
            #include <color_fragment>
            vec3 sea = normalize(coastPosition);
            float wave = swell(sea);
            bool water = diffuseColor.b > diffuseColor.r * 2. && diffuseColor.g > .01;
            if (water) {
                float current = sin(9.*sea.y + 3.*sin(sea.x*7.)) * cos(sea.z*12. + sea.x*5.);
                float foam = .48 + .21*current + .19*wave + .11*swell(sea*3.1);
                diffuseColor.rgb = mix(vec3(.004,.039,.132), vec3(.012,.26,.39), foam);
            }
        `).replace('#include <normal_fragment_maps>', `
            #include <normal_fragment_maps>
            if (water) {
                vec3 ripple = vec3(wave, swell(sea.zxy * 2.), swell(sea.yzx * 3.1));
                normal = normalize(normalize(seaNormal) + ripple*.062);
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
