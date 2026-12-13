/**
 * Interactive 2D Ortelius Oval Projection Map View for The Game of Land.
 * Reference: https://en.wikipedia.org/wiki/Ortelius_oval_projection
 */

import { landscapeType, isInteriorPuck } from './Landscape.js';
import { buildBoardGraph } from '../game/AIEngine.js';
import { formatTileCoord } from '../game/GameEngine.js';

const HALF_PI = Math.PI / 2;
const PI = Math.PI;
const TWO_PI = Math.PI * 2;

/**
 * Wrap angle in radians to [-PI, PI].
 */
export function wrapLongitude(lon) {
    let a = ((lon + PI) % TWO_PI + TWO_PI) % TWO_PI - PI;
    if (a < -PI) a += TWO_PI;
    return a;
}

/**
 * Rotate a 3D point on the sphere by yaw (around Y, longitude shift)
 * and pitch (around X, latitude tilt) for oblique Ortelius map panning.
 */
export function rotateSpherePoint(v, yaw = 0, pitch = 0) {
    // 1. Yaw around Y axis (left/right longitude shift)
    const cy = Math.cos(-yaw);
    const sy = Math.sin(-yaw);
    const x1 = v.x * cy + v.z * sy;
    const y1 = v.y;
    const z1 = -v.x * sy + v.z * cy;

    // 2. Pitch around X axis (up/down latitude tilt: positive pitch brings North Pole to front center)
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const x2 = x1;
    const y2 = y1 * cp - z1 * sp;
    const z2 = y1 * sp + z1 * cp;

    return { x: x2, y: y2, z: z2 };
}

/**
 * Convert a 3D sphere point (x, y, z) to geographic (lon, lat) in radians.
 */
export function vec3ToLonLat(v) {
    const r = Math.hypot(v.x, v.y, v.z) || 1;
    const lat = Math.asin(Math.max(-1, Math.min(1, v.y / r)));
    const lon = Math.atan2(v.x, v.z);
    return { lon, lat };
}

/**
 * Exact Ortelius Oval Projection.
 * Maps lon in [-PI, PI], lat in [-PI/2, PI/2] -> x in [-PI, PI], y in [-PI/2, PI/2].
 * Also handles slightly-extended longitudes (for seam-wrapping polygons before clipping).
 */
export function projectOrtelius(lon, lat) {
    const clampedLat = Math.max(-HALF_PI, Math.min(HALF_PI, lat));
    const absLon = Math.abs(lon);
    const sign = lon < 0 ? -1 : 1;

    let x;
    if (absLon < 1e-9) {
        x = 0;
    } else if (absLon <= HALF_PI) {
        const F = 0.5 * ((PI * PI) / (4 * absLon) + absLon);
        const rad = Math.max(0, F * F - clampedLat * clampedLat);
        x = sign * (Math.sqrt(rad) - (F - absLon));
    } else {
        const rad = Math.max(0, HALF_PI * HALF_PI - clampedLat * clampedLat);
        x = sign * (Math.sqrt(rad) + (absLon - HALF_PI));
    }

    return { x, y: clampedLat };
}

/**
 * Build exact projected Ortelius Oval polygons (fill + boundary stroke + icon anchor)
 * for a convex spherical face given its rotated 3D vertices.
 * Handles geodesic edge curvature, antimeridian seam wrapping, and polar-cap faces
 * enclosing the North or South Pole with zero cropping gaps.
 */
export function buildOrteliusFacePolygons(rotVerts, edgeSteps = 8) {
    const n = rotVerts.length;
    if (n < 3) return { fillPolys: [], strokePolys: [], iconAnchors: [], enclosesPole: 0 };

    // Unit face center
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n; i++) {
        cx += rotVerts[i].x;
        cy += rotVerts[i].y;
        cz += rotVerts[i].z;
    }
    const cLen = Math.hypot(cx, cy, cz) || 1;
    const center = { x: cx / cLen, y: cy / cLen, z: cz / cLen };

    // Ensure consistent CCW winding around outward center
    const verts = rotVerts.slice();
    const v0 = verts[0], v1 = verts[1];
    const e1x = v1.x - v0.x, e1y = v1.y - v0.y, e1z = v1.z - v0.z;
    const v2 = verts[2];
    const e2x = v2.x - v0.x, e2y = v2.y - v0.y, e2z = v2.z - v0.z;
    const nx = e1y * e2z - e1z * e2y;
    const ny = e1z * e2x - e1x * e2z;
    const nz = e1x * e2y - e1y * e2x;
    const reversed = nx * center.x + ny * center.y + nz * center.z < 0;
    const edgeIndex = i => {
        const j = Math.floor(i / edgeSteps) % n;
        return reversed ? (2 * n - 2 - j) % n : j;
    };
    if (reversed) {
        verts.reverse();
    }

    // Exact 3D check: does this convex spherical face strictly enclose North (0,1,0) or South (0,-1,0) pole?
    const containsUnitPoint = (px, py, pz) => {
        for (let i = 0; i < n; i++) {
            const a = verts[i];
            const b = verts[(i + 1) % n];
            // cross(a, b) points inward for CCW spherical polygon
            const crx = a.y * b.z - a.z * b.y;
            const cry = a.z * b.x - a.x * b.z;
            const crz = a.x * b.y - a.y * b.x;
            if (crx * px + cry * py + crz * pz <= 1e-7) return false;
        }
        return true;
    };

    const enclosesPole = containsUnitPoint(0, 1, 0) ? 1 : (containsUnitPoint(0, -1, 0) ? -1 : 0);

    // Subdivide every spherical edge into smooth geodesic segments on the unit sphere
    const ringLL = [];
    for (let i = 0; i < n; i++) {
        const a = verts[i];
        const b = verts[(i + 1) % n];
        for (let s = 0; s < edgeSteps; s++) {
            const t = s / edgeSteps;
            let px = a.x + (b.x - a.x) * t;
            let py = a.y + (b.y - a.y) * t;
            let pz = a.z + (b.z - a.z) * t;
            const len = Math.hypot(px, py, pz) || 1;
            px /= len; py /= len; pz /= len;
            // Nudge points sitting literally on a pole slightly toward face center to avoid atan2 singularity
            if (Math.hypot(px, pz) < 1e-4) {
                px += center.x * 1e-3;
                py += center.y * 1e-3;
                pz += center.z * 1e-3;
                const l2 = Math.hypot(px, py, pz) || 1;
                px /= l2; py /= l2; pz /= l2;
            }
            ringLL.push(vec3ToLonLat({ x: px, y: py, z: pz }));
        }
    }

    const M = ringLL.length;

    // CASE 1: Polar-cap face (encloses North or South Pole)
    if (enclosesPole !== 0) {
        const poleLat = enclosesPole > 0 ? HALF_PI : -HALF_PI;

        // Locate the single antimeridian (±PI) seam crossing
        let crossIdx = 0;
        let maxJump = -1;
        for (let i = 0; i < M; i++) {
            const a = ringLL[i];
            const b = ringLL[(i + 1) % M];
            const jump = Math.abs(b.lon - a.lon);
            if (jump > maxJump) {
                maxJump = jump;
                crossIdx = i;
            }
        }

        const a = ringLL[crossIdx];
        const b = ringLL[(crossIdx + 1) % M];
        const sideA = a.lon >= 0 ? PI : -PI;
        const sideB = -sideA;
        const dLon = wrapLongitude(b.lon - a.lon);
        const t = Math.abs(dLon) > 1e-9 ? Math.max(0, Math.min(1, (sideA - a.lon) / dLon)) : 0.5;
        const crossLat = a.lat + t * (b.lat - a.lat);

        // Open boundary chain from (sideB, crossLat) across all boundary points to (sideA, crossLat)
        const strokeLL = [{ lon: sideB, lat: crossLat }];
        let latSum = 0;
        for (let k = 0; k < M; k++) {
            const pt = ringLL[(crossIdx + 1 + k) % M];
            strokeLL.push(pt);
            latSum += pt.lat;
        }
        strokeLL.push({ lon: sideA, lat: crossLat });

        // Closed fill polygon: boundary chain + curved right/left oval rim to pole + flat pole cap
        const fillLL = strokeLL.slice();
        const rimSteps = 6;
        for (let k = 1; k <= rimSteps; k++) {
            const f = k / rimSteps;
            fillLL.push({ lon: sideA, lat: crossLat + (poleLat - crossLat) * f });
        }
        fillLL.push({ lon: sideB, lat: poleLat });
        for (let k = 1; k < rimSteps; k++) {
            const f = k / rimSteps;
            fillLL.push({ lon: sideB, lat: poleLat + (crossLat - poleLat) * f });
        }

        const fillPoly = fillLL.map(pt => projectOrtelius(pt.lon, pt.lat));
        const strokePoly = strokeLL.map(pt => projectOrtelius(pt.lon, pt.lat));

        // Place icon anchor comfortably inside the visible polar cap (not clipped by top/bottom rim)
        const avgBoundLat = latSum / M;
        const centerLL = vec3ToLonLat(center);
        const safeLat = Math.abs(centerLL.lat) > HALF_PI - 0.16
            ? avgBoundLat * 0.45 + poleLat * 0.55
            : centerLL.lat;
        const iconAnchor = projectOrtelius(centerLL.lon, safeLat);

        return {
            fillPolys: [fillPoly],
            strokePolys: [strokePoly],
            edgeIndices: Array.from({ length: M + 1 }, (_, i) => edgeIndex(crossIdx + i)),
            iconAnchors: [iconAnchor],
            enclosesPole
        };
    }

    // CASE 2: Standard spherical face (does not enclose a pole)
    // Sequentially unwrap longitudes along the subdivided geodesic ring
    const unwrapped = [{ lon: ringLL[0].lon, lat: ringLL[0].lat }];
    let lonSum = ringLL[0].lon;
    for (let i = 1; i < M; i++) {
        const prev = unwrapped[i - 1].lon;
        const d = wrapLongitude(ringLL[i].lon - ringLL[i - 1].lon);
        const nextLon = prev + d;
        unwrapped.push({ lon: nextLon, lat: ringLL[i].lat });
        lonSum += nextLon;
    }

    // Recenter mean longitude into [-PI, PI] so shift=0 is always the main copy
    const meanLon = lonSum / M;
    let recenter = 0;
    if (meanLon > PI) recenter = -TWO_PI;
    else if (meanLon < -PI) recenter = TWO_PI;

    let minLon = Infinity;
    let maxLon = -Infinity;
    for (let i = 0; i < M; i++) {
        unwrapped[i].lon += recenter;
        if (unwrapped[i].lon < minLon) minLon = unwrapped[i].lon;
        if (unwrapped[i].lon > maxLon) maxLon = unwrapped[i].lon;
    }

    const shifts = [0];
    if (minLon < -PI) shifts.push(TWO_PI);
    if (maxLon > PI) shifts.push(-TWO_PI);

    const centerLL = vec3ToLonLat(center);
    let centerLon = centerLL.lon;
    while (centerLon - (meanLon + recenter) > PI) centerLon -= TWO_PI;
    while (centerLon - (meanLon + recenter) < -PI) centerLon += TWO_PI;

    const fillPolys = [];
    const strokePolys = [];
    const iconAnchors = [];
    for (const shift of shifts) {
        const poly = unwrapped.map(pt => projectOrtelius(pt.lon + shift, pt.lat));
        fillPolys.push(poly);
        strokePolys.push(poly);
        iconAnchors.push(projectOrtelius(centerLon + shift, centerLL.lat));
    }

    return { fillPolys, strokePolys, iconAnchors, edgeIndices: Array.from({ length: M }, (_, i) => edgeIndex(i)), enclosesPole: 0 };
}

function drawMarker(ctx, kind, x, y, size, opening, scope) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    const disk = (color, r, cy = 0) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, cy, r, 0, TWO_PI);
        ctx.fill();
    };
    const triangle = (color, x, y, r) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x - r, y + r * .7);
        ctx.lineTo(x + r, y + r * .7);
        ctx.fill();
    };
    if (kind === 'scope') {
        const { level, ripple } = scope;
        if (ripple < 1) {
            ctx.strokeStyle = 'rgba(185,243,255,' + (1-ripple)*.8 + ')';
            ctx.lineWidth = .09;
            ctx.beginPath();
            ctx.ellipse(0,.24,.2+ripple,.09+ripple*.48,0,.18,4.9);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.rect(-1,-1.5,2,1.8);
        ctx.clip();
        ctx.translate(0,1.5*(1-level));
        ctx.lineCap = 'round';
        ctx.lineWidth = .3;
        ctx.strokeStyle = '#394e5d';
        ctx.beginPath();
        ctx.moveTo(-.1,.38);
        ctx.lineTo(-.1,-.51);
        ctx.quadraticCurveTo(-.1,-.83,.22,-.83);
        ctx.lineTo(.58,-.83);
        ctx.stroke();
        ctx.fillStyle = '#b3c5ce';
        ctx.fillRect(.24,-1,.34,.34);
        ctx.fillStyle = '#0b253e';
        ctx.beginPath();
        ctx.ellipse(.58,-.83,.1,.18,0,0,TWO_PI);
        ctx.fill();
    } else if (kind === 'silo') {
        disk('#293632',1);
        disk('#829263',.87);
        disk('#161b16',.74);
        for (const side of [-1,1]) {
            const dx = side*(.32+opening*.55);
            ctx.fillStyle = '#5e713c';
            ctx.fillRect(dx-.27,-.51,.54,1.02);
            ctx.fillStyle = '#ffb725';
            for (const offset of [-.32,0,.32]) ctx.fillRect(dx-.13,offset-.06,.26,.12);
            ctx.fillStyle = '#ff3b22';
            ctx.fillRect(side*.91-.095,-.1,.19,.2);
        }
    } else if (kind === 'crater') {
        disk('#aaadb4', 1);
        disk('#505665', .81, .08);
    } else if (kind === 'peak') {
        for (const [x, y, h] of [[-.52, .16, .77], [.51,.09,.86], [0,-.13,1.05]]) {
            triangle('#615f58', x,y,h);
            triangle('#e3eff8', x,y-h*.56,h*.44);
        }
    } else if (kind === 'hill') {
        for (const [dx, dy, r, color] of [[.28, .15, .86, '#589b39'], [-.28, -.16, .7, '#a7d554']]) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(dx, dy, r, .66 * r, -.35, 0, TWO_PI);
            ctx.fill();
        }
    } else if (kind === 'grove') {
        triangle('#164e37', -.33, .04, .68);
        triangle('#248448', .35, -.18, .68);
    }
    ctx.restore();
}

export class OrteliusMapView {
    constructor({ onVertexClick, onTileClick, getState }) {
        this.onVertexClick = onVertexClick;
        this.onTileClick = onTileClick;
        this.getState = getState;

        this.visible = false;
        this.centralMeridian = 0; // Radians (yaw: left/right drag)
        this.centerLat = 0;       // Radians (pitch: up/down drag, [-PI/2, PI/2])
        this.hoveredVertex = null;
        this.hoveredFace = null;
        this.ripples = [];   // { vec3, color, startTime, duration }
        this.flights = [];

        this._isDragging = false;
        this._dragMoved = false;
        this._dragStartX = 0;
        this._dragStartY = 0;
        this._dragStartMeridian = 0;
        this._dragStartLat = 0;

        this._projectedVertices = [];
        this._projectedFaces = [];
        this._layout = { cx: 0, cy: 0, scale: 1 };

        this._createDOM();
        this._bindEvents();
    }

    _createDOM() {
        this.container = document.createElement('div');
        this.container.id = 'ortelius-map-container';
        this.container.style.position = 'fixed';
        this.container.style.top = '0';
        this.container.style.left = '0';
        this.container.style.width = '100%';
        this.container.style.height = '100%';
        this.container.style.background = 'radial-gradient(ellipse at center, #081224 0%, #02040a 100%)';
        this.container.style.zIndex = '500';
        this.container.style.display = 'none';
        this.container.style.userSelect = 'none';

        this.canvas = document.createElement('canvas');
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.display = 'block';
        this.canvas.style.touchAction = 'none';
        this.container.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');

        // Subtle footer caption (projection name + drag hint)
        this.caption = document.createElement('div');
        this.caption.style.position = 'absolute';
        this.caption.style.bottom = '14px';
        this.caption.style.left = '50%';
        this.caption.style.transform = 'translateX(-50%)';
        this.caption.style.fontFamily = "'Press Start 2P', cursive";
        this.caption.style.fontSize = '9px';
        this.caption.style.color = 'rgba(255,255,255,0.55)';
        this.caption.style.pointerEvents = 'none';
        this.caption.style.textShadow = '1px 1px 0 #000';
        this.caption.innerText = 'Ortelius Oval Map  •  Drag to pan globe (←→↑↓)';
        this.container.appendChild(this.caption);

        document.body.appendChild(this.container);
    }

    _bindEvents() {
        this.canvas.addEventListener('pointerdown', (e) => {
            if (!this.visible) return;
            this._isDragging = true;
            this._dragMoved = false;
            this._dragStartX = e.clientX;
            this._dragStartY = e.clientY;
            this._dragStartMeridian = this.centralMeridian;
            this._dragStartLat = this.centerLat;
            this.canvas.setPointerCapture?.(e.pointerId);
        });

        this.canvas.addEventListener('pointermove', (e) => {
            if (!this.visible) return;
            if (this._isDragging) {
                const dx = e.clientX - this._dragStartX;
                const dy = e.clientY - this._dragStartY;
                if (Math.hypot(dx, dy) > 6) {
                    this._dragMoved = true;
                    const scale = this._layout.scale || 100;
                    const deltaLon = -(dx / scale) * 0.9;
                    const deltaLat = (dy / scale) * 0.9;
                    this.centralMeridian = wrapLongitude(this._dragStartMeridian + deltaLon);
                    this.centerLat = Math.max(-HALF_PI, Math.min(HALF_PI, this._dragStartLat + deltaLat));
                    this.render();
                    return;
                }
            }
            this._updateHover(e.clientX, e.clientY);
        });

        this.canvas.addEventListener('pointerup', (e) => {
            if (!this.visible) return;
            const wasDrag = this._dragMoved;
            this._isDragging = false;
            this._dragMoved = false;
            this.canvas.releasePointerCapture?.(e.pointerId);
            if (wasDrag) return;

            this._updateHover(e.clientX, e.clientY);
            const state = this.getState();
            if (!state?.canInteract) return;
            if (state.isNukeTargeting || this.hoveredFace !== null) {
                if (this.hoveredFace !== null && this.onTileClick) {
                    this.onTileClick(this.hoveredFace);
                }
            } else if (this.hoveredVertex !== null && this.onVertexClick) {
                this.onVertexClick(this.hoveredVertex);
            }
        });

        this.canvas.addEventListener('pointerleave', () => {
            this.hoveredVertex = null;
            this.hoveredFace = null;
            if (this.visible) this.render();
        });

        window.addEventListener('resize', () => {
            if (this.visible) this.render();
        });
    }

    show() {
        this.visible = true;
        this.container.style.display = 'block';
        this.render();
        this._animateRipples();
    }

    hide() {
        this.visible = false;
        this.container.style.display = 'none';
        this.hoveredVertex = null;
        this.hoveredFace = null;
    }

    toggle() {
        if (this.visible) this.hide();
        else this.show();
        return this.visible;
    }

    addRipple(vec3Pos, color = '#ff4444', duration = 1200) {
        if (!vec3Pos) return;
        this.ripples.push({
            vec3: { x: vec3Pos.x, y: vec3Pos.y, z: vec3Pos.z },
            color,
            startTime: Date.now(),
            duration
        });
        if (this.visible) this._animateRipples();
    }

    addFlight(path, duration, nuke = false) {
        this.flights.push({
            nuke,
            path,
            startTime: Date.now(),
            duration: Math.max(100, duration)
        });
        if (this.visible) this._animateRipples();
    }

    _animateRipples() {
        if (this._frame || !this.visible || (!this.ripples.length && !this.flights.length)) return;
        this._frame = requestAnimationFrame(() => {
            this._frame = null;
            this.render();
            this._animateRipples();
        });
    }

    _toCanvas(projX, projY) {
        return {
            cx: this._layout.cx + projX * this._layout.scale,
            cy: this._layout.cy - projY * this._layout.scale
        };
    }

    _traceOvalPath(ctx) {
        const steps = 96;
        ctx.beginPath();
        // Right boundary from south pole (-PI/2) to north pole (+PI/2)
        for (let i = 0; i <= steps; i++) {
            const lat = -HALF_PI + (i / steps) * PI;
            const p = projectOrtelius(PI, lat);
            const c = this._toCanvas(p.x, p.y);
            if (i === 0) ctx.moveTo(c.cx, c.cy);
            else ctx.lineTo(c.cx, c.cy);
        }
        // Left boundary from north pole (+PI/2) to south pole (-PI/2)
        for (let i = 0; i <= steps; i++) {
            const lat = HALF_PI - (i / steps) * PI;
            const p = projectOrtelius(-PI, lat);
            const c = this._toCanvas(p.x, p.y);
            ctx.lineTo(c.cx, c.cy);
        }
        ctx.closePath();
    }

    _pointInPoly(px, py, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i].cx;
            const yi = poly[i].cy;
            const xj = poly[j].cx;
            const yj = poly[j].cy;
            const intersect = ((yi > py) !== (yj > py)) &&
                (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi);
            if (intersect) inside = !inside;
        }
        return inside;
    }

    _updateHover(clientX, clientY) {
        const rect = this.canvas.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const state = this.getState();
        if (!state || !state.connectivity) return;

        let changed = false;

        if (state.isNukeTargeting) {
            this.canvas.style.cursor = 'crosshair';
            let foundFace = null;
            for (let i = 0; i < this._projectedFaces.length; i++) {
                const pf = this._projectedFaces[i];
                for (const poly of pf.polys) {
                    if (this._pointInPoly(x, y, poly)) {
                        foundFace = pf.faceIdx;
                        break;
                    }
                }
                if (foundFace !== null) break;
            }
            if (foundFace !== this.hoveredFace) {
                this.hoveredFace = foundFace;
                changed = true;
            }
            if (this.hoveredVertex !== null) {
                this.hoveredVertex = null;
                changed = true;
            }
        } else {
            // Find closest vertex within hit radius
            const hitRadius = Math.max(12, Math.min(24, this._layout.scale * 0.16));
            const hitRadiusSq = hitRadius * hitRadius;
            let bestV = null;
            let bestDistSq = hitRadiusSq;

            for (let i = 0; i < this._projectedVertices.length; i++) {
                const pv = this._projectedVertices[i];
                if (state.torpedoTargets && !state.torpedoTargets.has(pv.vIdx)) continue;
                const dx = x - pv.cx;
                const dy = y - pv.cy;
                const d2 = dx * dx + dy * dy;
                if (d2 < bestDistSq) {
                    bestDistSq = d2;
                    bestV = pv.vIdx;
                }
            }

            const silo = !state.torpedoTargets && state.canInteract && this._projectedFaces.find(p =>
                state.world.silos.has(p.faceIdx) && state.faceOwners.get(p.faceIdx) === state.playerId &&
                p.polys.some(poly => this._pointInPoly(x, y, poly)));
            const selected = silo && bestDistSq > (hitRadius * .52) ** 2 ? silo.faceIdx : null;
            if (selected !== null) bestV = null;
            this.canvas.style.cursor = selected !== null || bestV !== null ? 'pointer' : 'grab';
            if (bestV !== this.hoveredVertex) {
                this.hoveredVertex = bestV;
                changed = true;
            }
            if (this.hoveredFace !== selected) {
                this.hoveredFace = selected;
                changed = true;
            }
        }

        if (changed) this.render();
    }

    render() {
        if (!this.visible) return;
        const state = this.getState();
        if (!state || !state.connectivity) return;

        const { connectivity, vertexOwners, faceOwners, mysteryBoxData, players, aiMoveTrail, isNukeTargeting } = state;

        const dpr = window.devicePixelRatio || 1;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        if (this.canvas.width !== Math.floor(width * dpr) || this.canvas.height !== Math.floor(height * dpr)) {
            this.canvas.width = Math.floor(width * dpr);
            this.canvas.height = Math.floor(height * dpr);
        }

        const ctx = this.ctx;
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        // Reserve room for HUD at top and caption at bottom
        const padX = Math.max(24, width * 0.04);
        const padTop = Math.max(88, height * 0.12);
        const padBottom = Math.max(46, height * 0.07);
        const availW = Math.max(200, width - padX * 2);
        const availH = Math.max(120, height - padTop - padBottom);

        // Ortelius oval spans x in [-PI, PI] (width = 2*PI), y in [-PI/2, PI/2] (height = PI)
        const scale = Math.min(availW / TWO_PI, availH / PI);
        this._layout = {
            cx: width / 2,
            cy: padTop + availH / 2,
            scale
        };

        // Draw oval background & clip interior
        ctx.save();
        this._traceOvalPath(ctx);
        ctx.fillStyle = '#031326';
        ctx.fill();
        ctx.clip();

        // Subtle graticule lines (equator + parallels)
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        for (const latDeg of [-60, -30, 0, 30, 60]) {
            const lat = (latDeg * PI) / 180;
            const left = projectOrtelius(-PI, lat);
            const right = projectOrtelius(PI, lat);
            const pL = this._toCanvas(left.x, left.y);
            const pR = this._toCanvas(right.x, right.y);
            ctx.beginPath();
            ctx.moveTo(pL.cx, pL.cy);
            ctx.lineTo(pR.cx, pR.cy);
            ctx.stroke();
        }

        const vertices = connectivity.vertices;
        const faces = connectivity.faces;

        // Precompute oblique rotated 3D points & spherical coords for every vertex
        const vRot = vertices.map(v => rotateSpherePoint(v, this.centralMeridian, this.centerLat));
        const vLonLat = vRot.map(rot => vec3ToLonLat(rot));

        const scopes = state.scopes;
        const now = Date.now();
        this.flights = this.flights.filter(t => now - t.startTime < t.duration);
        const launch = this.flights.find(t => t.nuke);
        const graph = buildBoardGraph(connectivity);
        const markerSize = Math.min(19, Math.max(6, scale * .78 / Math.sqrt(faces.length)));
        // Build and draw faces (geodesic subdivision + seam wrapping + exact polar caps!)
        this._projectedFaces = [];
        for (let fIdx = 0; fIdx < faces.length; fIdx++) {
            const face = faces[fIdx];
            const rotVerts = face.indices.map(vIdx => vRot[vIdx]);
            const { fillPolys, strokePolys, iconAnchors, edgeIndices } = buildOrteliusFacePolygons(rotVerts, 8);

            // Face fill color
            const ownerId = faceOwners.get(fIdx);
            let fillColor;
            if (ownerId !== undefined && players[ownerId]) {
                fillColor = `#${players[ownerId].color.getHexString()}`;
            } else if (state.world.fallout.has(fIdx)) {
                fillColor = '#777d88';
            } else if (face.type === 'pentagon') {
                fillColor = '#c2b280'; // Sand
            } else {
                fillColor = '#006994'; // Ocean Blue
            }

            const isNukeHover = isNukeTargeting && this.hoveredFace === fIdx;
            const polys = [];

            for (let pIdx = 0; pIdx < fillPolys.length; pIdx++) {
                const fillPoly = fillPolys[pIdx].map(p => this._toCanvas(p.x, p.y));
                const strokePoly = strokePolys[pIdx].map(p => this._toCanvas(p.x, p.y));
                const anchor = this._toCanvas(iconAnchors[pIdx].x, iconAnchors[pIdx].y);
                polys.push(fillPoly);

                ctx.beginPath();
                fillPoly.forEach((pt, idx) => {
                    if (idx === 0) ctx.moveTo(pt.cx, pt.cy);
                    else ctx.lineTo(pt.cx, pt.cy);
                });
                ctx.closePath();

                const owned = ownerId !== undefined;
                const ground = owned ? '#72a35a' : fillColor;
                ctx.fillStyle = ground;
                ctx.globalAlpha = owned ? 1 : .85;
                ctx.fill();
                ctx.globalAlpha = 1;
                if (isNukeHover) {
                    ctx.fillStyle = 'rgba(255, 0, 0, 0.35)';
                    ctx.fill();
                }

                // Trace only actual boundaries. Track original edge IDs through
                // the split at the map seam, including a split polar edge.
                const edges = graph.faceNeighbors[fIdx];
                const trace = (include, color, width) => {
                    ctx.beginPath();
                    let connected = false;
                    for (let i = 0; i < edgeIndices.length; i++) {
                        const neighbor = edges[edgeIndices[i]].neighbor;
                        if (!include(neighbor)) {
                            connected = false;
                            continue;
                        }
                        const a = strokePoly[i], b = strokePoly[(i + 1) % strokePoly.length];
                        if (!connected) ctx.moveTo(a.cx, a.cy);
                        ctx.lineTo(b.cx, b.cy);
                        connected = true;
                    }
                    ctx.lineWidth = width;
                    ctx.strokeStyle = color;
                    ctx.stroke();
                };
                if (owned && !isNukeHover) {
                    ctx.save();
                    ctx.clip();
                    trace(f => !faceOwners.has(f) && !state.world.fallout.has(f), '#ffda8a', markerSize * 1.1);
                    trace(f => faceOwners.get(f) !== ownerId, fillColor, 6);
                    ctx.restore();
                    trace(f => faceOwners.get(f) === ownerId, ground, 1.6);
                } else {
                    trace(() => true, isNukeHover ? '#ff2222' : 'rgba(255,255,255,0.45)', isNukeHover ? 3.5 : 1.1);
                }

                const fCx = anchor.cx;
                const fCy = anchor.cy;

                const kind = scopes?.has(fIdx) ? 'scope' : landscapeType(state.world, fIdx, state.regions);
                if (kind !== 'water') {
                    const opening = launch && state.launchSource === fIdx
                        ? Math.min(1, (now - launch.startTime) / (.24 * launch.duration)) : 0;
                    drawMarker(ctx, kind, fCx, fCy, markerSize, opening, scopes?.get(fIdx));
                }

                // Draw unopened Mystery Box as a festive present box with cross ribbon & bow
                if (face.type === 'pentagon' && mysteryBoxData && mysteryBoxData.has(fIdx) && mysteryBoxData.get(fIdx) !== false) {
                    const boxR = Math.max(8, Math.min(14, scale * 0.085));
                    const w = boxR * 1.65;
                    const h = boxR * 1.5;
                    const bx = fCx - w / 2;
                    const by = fCy - h / 2;

                    // Red wrapped gift box
                    const wrap = ctx.createLinearGradient(bx,by,bx+w,by+h);
                    wrap.addColorStop(0,'#ff5353');
                    wrap.addColorStop(1,'#911022');
                    ctx.fillStyle = wrap;
                    ctx.fillRect(bx, by, w, h);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 1.2;
                    ctx.strokeRect(bx, by, w, h);

                    ctx.fillStyle = '#850b23';
                    ctx.fillRect(bx, by+h*.26,w,h*.09);
                    ctx.fillStyle = '#f42c39';
                    ctx.fillRect(bx-1,by,w+2,h*.26);

                    // Golden cross ribbon
                    const rib = Math.max(2.5, boxR * 0.34);
                    ctx.fillStyle = '#ffd700';
                    ctx.fillRect(fCx - rib / 2, by, rib, h);
                    ctx.fillRect(bx, fCy - rib / 2, w, rib);

                    // Tiny bow loops on top
                    ctx.strokeStyle = '#ffd700';
                    ctx.lineWidth = 1.6;
                    ctx.beginPath();
                    ctx.ellipse(fCx - rib * 0.9, by - 1.5, rib * 0.9, rib * 0.55, -0.35, 0, TWO_PI);
                    ctx.ellipse(fCx + rib * 0.9, by - 1.5, rib * 0.9, rib * 0.55, 0.35, 0, TWO_PI);
                    ctx.stroke();

                }

                if (isNukeHover) {
                    const r = Math.max(10, Math.min(18, scale * 0.1));
                    ctx.strokeStyle = '#ff3333';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(fCx, fCy, r, 0, TWO_PI);
                    ctx.moveTo(fCx - r * 1.4, fCy);
                    ctx.lineTo(fCx + r * 1.4, fCy);
                    ctx.moveTo(fCx, fCy - r * 1.4);
                    ctx.lineTo(fCx, fCy + r * 1.4);
                    ctx.stroke();

                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 10px monospace';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'bottom';
                    ctx.fillText(formatTileCoord(connectivity, fIdx), fCx, fCy - r - 3);
                }
            }

            this._projectedFaces.push({ faceIdx: fIdx, polys });
        }

        // Draw vertices / pucks
        this._projectedVertices = [];
        const puckRadius = Math.max(4.5, Math.min(10, scale * 0.055 * (vertices.length <= 100 ? 1.15 : vertices.length <= 200 ? 0.9 : 0.7)));

        const trailMap = new Map();
        if (Array.isArray(aiMoveTrail)) {
            aiMoveTrail.forEach(item => {
                trailMap.set(item.vertexIdx, item);
            });
        }

        const canInteract = state.canInteract !== false;
        for (let vIdx = 0; vIdx < vertices.length; vIdx++) {
            if (isInteriorPuck(state.world, vIdx)) continue;
            const { lon, lat } = vLonLat[vIdx];
            const p = projectOrtelius(lon, lat);
            const c = this._toCanvas(p.x, p.y);
            this._projectedVertices.push({ vIdx, cx: c.cx, cy: c.cy });

            const ownerId = vertexOwners.get(vIdx);
            const target = state.torpedoTargets?.has(vIdx);
            const isHovered = canInteract && !isNukeTargeting && this.hoveredVertex === vIdx && (!state.torpedoTargets || target);

            if (ownerId !== undefined && players[ownerId]) {
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, puckRadius * (isHovered ? 1.4 : target ? 1.2 : 1), 0, TWO_PI);
                ctx.fillStyle = `#${players[ownerId].color.getHexString()}`;
                ctx.fill();
                ctx.strokeStyle = isHovered ? '#ffffff' : target ? '#62f3ff' : '#111111';
                ctx.lineWidth = isHovered || target ? 2.5 : 1.5;
                ctx.stroke();
            } else if (!isHovered && graph.vertexToFaces[vIdx].some(f => faceOwners.has(f) || state.world.fallout.has(f))) {
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, puckRadius * .83, 0, TWO_PI);
                ctx.lineWidth = 1.7;
                ctx.strokeStyle = '#fff4bf';
                ctx.stroke();
            } else if (isHovered) {
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, puckRadius * 1.15, 0, TWO_PI);
                ctx.fillStyle = 'rgba(200, 200, 200, 0.85)';
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.stroke();
            } else {
                // Subtle empty corner dot for clean visual alignment
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, Math.max(2, puckRadius * 0.3), 0, TWO_PI);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
                ctx.fill();
            }

            if (vIdx === state.suggestedVertex) {
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, puckRadius * 1.7, 0, TWO_PI);
                ctx.lineWidth = 3;
                ctx.strokeStyle = '#ffed38';
                ctx.stroke();
            }

            // Subtle radial glow around each player's latest turn moves (matches 3D globe)
            const trail = trailMap.get(vIdx);
            if (trail) {
                const outerR = puckRadius * 2.25;
                const grad = ctx.createRadialGradient(c.cx, c.cy, puckRadius * 0.65, c.cx, c.cy, outerR);
                grad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
                grad.addColorStop(0.55, `${trail.color || '#ffffff'}55`);
                grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, outerR, 0, TWO_PI);
                ctx.fillStyle = grad;
                ctx.fill();
            }
        }

        // Project the same route as the globe, including antipodal paths.
        for (const t of this.flights) {
            const elapsed = (now - t.startTime) / t.duration;
            const prog = t.nuke ? Math.max(0, (elapsed - .24) / .76) : elapsed;
            const sampleAt = u => {
                const rot = rotateSpherePoint(t.path(u), this.centralMeridian, this.centerLat);
                const ll = vec3ToLonLat(rot);
                const p = projectOrtelius(ll.lon, ll.lat);
                const point = this._toCanvas(p.x, p.y);
                if (t.nuke) point.cy -= 4 * u * (1 - u) * scale * .5;
                return point;
            };

            if (t.nuke && elapsed < .56) {
                const start = sampleAt(0);
                const age = elapsed / .56;
                ctx.fillStyle = 'rgba(235,240,250,' + (1 - age) * .84 + ')';
                for (let i = 0; i < 12; i++) {
                    const r = markerSize * age * 1.35;
                    ctx.beginPath();
                    ctx.arc(start.cx + r * Math.sin(i * 2.4), start.cy + r * Math.cos(i * 2.4),
                        markerSize * age * .65, 0, TWO_PI);
                    ctx.fill();
                }
                if (!prog) continue;
            }

            // Wake trail behind the projectile
            const wakeStart = Math.max(0, prog - 0.35);
            const wakeSteps = 16;
            ctx.beginPath();
            let prevPt = null;
            for (let s = 0; s <= wakeSteps; s++) {
                const u = wakeStart + (prog - wakeStart) * (s / wakeSteps);
                const pt = sampleAt(u);
                if (!prevPt || Math.hypot(pt.cx - prevPt.cx, pt.cy - prevPt.cy) > scale * 1.8) {
                    ctx.moveTo(pt.cx, pt.cy);
                } else {
                    ctx.lineTo(pt.cx, pt.cy);
                }
                prevPt = pt;
            }
            ctx.strokeStyle = t.nuke ? '#ffd06a' : 'rgba(0, 238, 255, 0.85)';
            ctx.lineWidth = 3;
            ctx.stroke();

            const head = sampleAt(prog);
            if (t.nuke) {
                const prev = sampleAt(Math.max(0, prog - .01));
                ctx.save();
                ctx.translate(head.cx, head.cy);
                ctx.rotate(Math.atan2(head.cy - prev.cy, head.cx - prev.cx));
                ctx.fillStyle = '#fffaf2';
                ctx.fillRect(-9, -4, 16, 8);
                ctx.fillStyle = '#e53832';
                ctx.fillRect(-11, -5, 4, 10);
                ctx.beginPath();
                ctx.moveTo(7, -4);
                ctx.lineTo(15, 0);
                ctx.lineTo(7, 4);
                ctx.fill();
                ctx.restore();
                continue;
            }
            ctx.beginPath();
            ctx.arc(head.cx, head.cy, 6, 0, TWO_PI);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.strokeStyle = '#00eeff';
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        // Draw active explosion/torpedo ripples
        this.ripples = this.ripples.filter(r => now - r.startTime < r.duration);
        for (const r of this.ripples) {
            const prog = (now - r.startTime) / r.duration;
            const rot = rotateSpherePoint(r.vec3, this.centralMeridian, this.centerLat);
            const ll = vec3ToLonLat(rot);
            const p = projectOrtelius(ll.lon, ll.lat);
            const c = this._toCanvas(p.x, p.y);
            ctx.beginPath();
            ctx.arc(c.cx, c.cy, 8 + prog * scale * 0.45, 0, TWO_PI);
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = 1 - prog;
            ctx.lineWidth = 4 * (1 - prog) + 1;
            ctx.stroke();
            ctx.globalAlpha = 1;
        }

        ctx.restore(); // End oval clip

        // Crisp Ortelius oval frame border
        this._traceOvalPath(ctx);
        ctx.strokeStyle = isNukeTargeting ? '#ff3333' : 'rgba(255,255,255,0.65)';
        ctx.lineWidth = isNukeTargeting ? 3 : 2;
        ctx.stroke();

        ctx.restore();
    }
}
