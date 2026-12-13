import * as THREE from 'three';

// Broken, widening wave fronts. The patch is transparent between disturbances.
export function makeWake(parent) {
    const age = { value: 0 };
    const material = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, uniforms: { age },
        vertexShader: `
            varying vec2 at;
            void main() {
                at = uv * 2. - 1.;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
            }`,
        fragmentShader: `
            varying vec2 at;
            uniform float age;
            void main() {
                float angle = atan(at.y, at.x);
                float r = length(at) + .026 * sin(5.*angle + age*5.) + .017 * sin(11.*angle);
                float d = r - age*.87;
                float arc = smoothstep(-.6,.55, sin(3.*angle + 9.*r) + .47*cos(7.*angle));
                float foam = exp(-550.*d*d) + .56 * exp(-760.*(d+.17)*(d+.17));
                gl_FragColor = vec4(.72,.95,1.,foam * arc * (1.-age) * .88);
            }`
    });
    const wave = new THREE.Mesh(new THREE.PlaneGeometry(1.55,1.55), material);
    wave.rotation.x = -Math.PI / 2;
    wave.position.y = .028;
    wave.visible = false;
    parent.add(wave);
    return t => {
        wave.visible = t >= 0 && t < 1;
        age.value = t;
    };
}
