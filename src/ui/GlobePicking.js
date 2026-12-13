import { Raycaster, Vector2, Vector3 } from 'three';

export function canvasPointer(clientX, clientY, rect, target) {
    return target.set(
        (clientX - rect.left) / rect.width * 2 - 1,
        1 - (clientY - rect.top) / rect.height * 2
    );
}

export function fitGlobeCamera(camera, rect) {
    camera.aspect = rect.width / rect.height;
    camera.zoom = Math.min(1.12, 1.42 * camera.aspect);
    camera.updateProjectionMatrix();
}

// Touch targets are measured in CSS pixels, independent of zoom and device pixel ratio.
export function pickGlobePin({
    clientX, clientY, rect, camera, globe, terrain, pinRadius, canTarget
}) {
    const { vertices } = globe.geometry.userData.connectivity;
    const world = new Vector3();
    const projected = new Vector3();
    const candidates = [];
    const radiusSquared = 24 ** 2;

    camera.updateWorldMatrix(true, false);
    globe.updateWorldMatrix(true, false);
    terrain.mesh.updateWorldMatrix(true, false);

    for (let index = 0; index < vertices.length; index++) {
        if (!canTarget(index)) continue;
        const support = terrain.supports[index] ?? vertices[index];
        world.copy(support).setLength(support.length() + pinRadius * 0.48);
        world.applyMatrix4(globe.matrixWorld);
        projected.copy(world).project(camera);
        if (projected.z < -1 || projected.z > 1) continue;

        const x = rect.left + (projected.x + 1) * rect.width / 2;
        const y = rect.top + (1 - projected.y) * rect.height / 2;
        const distanceSquared = (x - clientX) ** 2 + (y - clientY) ** 2;
        if (distanceSquared > radiusSquared) continue;
        candidates.push({ index, distanceSquared, x: projected.x, y: projected.y, world: world.clone() });
    }

    const raycaster = new Raycaster();
    const pointer = new Vector2();
    candidates.sort((a, b) => a.distanceSquared - b.distanceSquared);
    for (const candidate of candidates) {
        raycaster.setFromCamera(pointer.set(candidate.x, candidate.y), camera);
        const hit = raycaster.intersectObjects([globe, terrain.mesh])[0];
        const pinDistance = raycaster.ray.origin.distanceTo(candidate.world);
        if (!hit || hit.distance >= pinDistance - 0.001) return candidate.index;
    }
    return null;
}
