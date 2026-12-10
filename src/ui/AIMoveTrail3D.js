/**
 * Subtle surface radial glow marking the AI's last turn's moves on the 3D globe.
 * Scaled proportionally to the map's actual puck radius (`nodeRadius`), flush on
 * the surface with additive radial falloff and depth-testing so it stays clean
 * and never bleeds through the back of the sphere.
 */

import * as THREE from 'three';

function createSoftGlowTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, c * 0.15, c, c, c);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.75)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.32)');
    grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
}

export class AIMoveTrail3D {
    constructor(parentGroup) {
        this.parentGroup = parentGroup;
        this.meshes = [];
        this.entries = []; // { vertexIdx, step, color } shared with 2D OrteliusMapView
        this._glowTexture = null;
    }

    _getTexture() {
        if (!this._glowTexture) {
            this._glowTexture = createSoftGlowTexture();
        }
        return this._glowTexture;
    }

    clear() {
        for (const mesh of this.meshes) {
            this.parentGroup.remove(mesh);
            mesh.geometry.dispose();
            mesh.material.dispose();
        }
        this.meshes = [];
        this.entries = [];
    }

    addMove(vertexIdx, positionVec3, stepNumber, hexColor = '#ffffff', nodeRadius = 0.04) {
        this.entries.push({ vertexIdx, step: stepNumber, color: hexColor });

        if (!positionVec3) return;

        // Soft radial halo hugging the puck (~2.4x puck diameter, flush on sphere surface)
        const diameter = Math.max(0.06, nodeRadius * 4.8);
        const geometry = new THREE.PlaneGeometry(diameter, diameter);
        const material = new THREE.MeshBasicMaterial({
            map: this._getTexture(),
            color: new THREE.Color(hexColor),
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geometry, material);
        const normal = positionVec3.clone().normalize();
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        mesh.position.copy(positionVec3).add(normal.clone().multiplyScalar(nodeRadius * 0.25));

        this.parentGroup.add(mesh);
        this.meshes.push(mesh);
    }

    getEntries() {
        return this.entries;
    }
}
