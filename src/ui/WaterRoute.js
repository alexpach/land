import { CurvePath, QuadraticBezierCurve3, Vector3 } from 'three';

// Each bend stays inside one convex water tile. Adjacent bends meet at
// the midpoint of their shared edge, even around a narrow headland.
export function waterPath({ vertices, faces }, arrival, target) {
    const bends = [];
    let end = vertices[target];
    for (let step = arrival; step; step = step.previous) {
        const start = vertices[step.v1].clone().lerp(vertices[step.v2], .5);
        const corners = faces[step.face].indices;
        const center = new Vector3();
        for (const v of corners) center.add(vertices[v]);
        center.divideScalar(corners.length);
        bends.push(new QuadraticBezierCurve3(start, center, end));
        end = start;
    }
    const path = new CurvePath();
    for (const bend of bends.reverse()) path.add(bend);
    return t => path.getPoint(t < .5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);
}
