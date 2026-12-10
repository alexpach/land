/**
 * Interactive 2D Ortelius Oval Projection Map View for The Game of Land.
 * Reference: https://en.wikipedia.org/wiki/Ortelius_oval_projection
 */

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

export class OrteliusMapView {
    constructor({ onVertexClick, onTileClick, getState }) {
        this.onVertexClick = onVertexClick;
        this.onTileClick = onTileClick;
        this.getState = getState;

        this.visible = false;
        this.centralMeridian = 0; // Radians; user can drag horizontally to shift
        this.hoveredVertex = null;
        this.hoveredFace = null;
        this.ripples = []; // { lon, lat, color, startTime, duration }

        this._isDragging = false;
        this._dragMoved = false;
        this._dragStartX = 0;
        this._dragStartMeridian = 0;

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
        this.caption.innerText = 'Ortelius Oval Map  •  Drag ↔ to shift meridian';
        this.container.appendChild(this.caption);

        document.body.appendChild(this.container);
    }

    _bindEvents() {
        this.canvas.addEventListener('pointerdown', (e) => {
            if (!this.visible) return;
            this._isDragging = true;
            this._dragMoved = false;
            this._dragStartX = e.clientX;
            this._dragStartMeridian = this.centralMeridian;
            this.canvas.setPointerCapture?.(e.pointerId);
        });

        this.canvas.addEventListener('pointermove', (e) => {
            if (!this.visible) return;
            if (this._isDragging) {
                const dx = e.clientX - this._dragStartX;
                if (Math.abs(dx) > 6) {
                    this._dragMoved = true;
                    const deltaLon = -(dx / (this._layout.scale || 100)) * 0.9;
                    this.centralMeridian = wrapLongitude(this._dragStartMeridian + deltaLon);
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
            if (state && state.isNukeTargeting) {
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
        const { lon, lat } = vec3ToLonLat(vec3Pos);
        this.ripples.push({ lon, lat, color, startTime: Date.now(), duration });
        if (this.visible) this._animateRipples();
    }

    _animateRipples() {
        if (!this.visible || this.ripples.length === 0) return;
        this.render();
        if (this.ripples.length > 0) {
            requestAnimationFrame(() => this._animateRipples());
        }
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
                const dx = x - pv.cx;
                const dy = y - pv.cy;
                const d2 = dx * dx + dy * dy;
                if (d2 < bestDistSq) {
                    bestDistSq = d2;
                    bestV = pv.vIdx;
                }
            }

            this.canvas.style.cursor = bestV !== null ? 'pointer' : 'grab';
            if (bestV !== this.hoveredVertex) {
                this.hoveredVertex = bestV;
                changed = true;
            }
            if (this.hoveredFace !== null) {
                this.hoveredFace = null;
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

        // Precompute spherical coords for every vertex shifted by centralMeridian
        const vLonLat = vertices.map(v => {
            const ll = vec3ToLonLat(v);
            return {
                lon: wrapLongitude(ll.lon - this.centralMeridian),
                lat: ll.lat
            };
        });

        // Build and draw faces (with clean antimeridian seam wrapping!)
        this._projectedFaces = [];
        for (let fIdx = 0; fIdx < faces.length; fIdx++) {
            const face = faces[fIdx];
            const indices = face.indices;

            // Unwrap longitudes relative to first vertex so polygon stays compact
            const baseLon = vLonLat[indices[0]].lon;
            const unwrapped = indices.map(vIdx => {
                const { lon, lat } = vLonLat[vIdx];
                let adjLon = lon;
                while (adjLon - baseLon > PI) adjLon -= TWO_PI;
                while (adjLon - baseLon < -PI) adjLon += TWO_PI;
                return { lon: adjLon, lat };
            });

            // Determine shifts needed if the face crosses -PI or +PI seam
            let minLon = Infinity;
            let maxLon = -Infinity;
            for (const pt of unwrapped) {
                if (pt.lon < minLon) minLon = pt.lon;
                if (pt.lon > maxLon) maxLon = pt.lon;
            }
            const shifts = [0];
            if (minLon < -PI) shifts.push(TWO_PI);
            if (maxLon > PI) shifts.push(-TWO_PI);

            // Face fill color
            const ownerId = faceOwners.get(fIdx);
            let fillColor;
            if (ownerId !== undefined && players[ownerId]) {
                fillColor = `#${players[ownerId].color.getHexString()}`;
            } else if (face.type === 'pentagon') {
                fillColor = '#c2b280'; // Sand
            } else {
                fillColor = '#006994'; // Ocean Blue
            }

            const isNukeHover = isNukeTargeting && this.hoveredFace === fIdx;
            const polys = [];

            for (const shift of shifts) {
                const poly = unwrapped.map(pt => {
                    const p = projectOrtelius(pt.lon + shift, pt.lat);
                    return this._toCanvas(p.x, p.y);
                });
                polys.push(poly);

                ctx.beginPath();
                poly.forEach((pt, idx) => {
                    if (idx === 0) ctx.moveTo(pt.cx, pt.cy);
                    else ctx.lineTo(pt.cx, pt.cy);
                });
                ctx.closePath();

                ctx.fillStyle = fillColor;
                ctx.globalAlpha = ownerId !== undefined ? 0.9 : 0.85;
                ctx.fill();
                ctx.globalAlpha = 1;

                ctx.strokeStyle = isNukeHover ? '#ff2222' : 'rgba(255,255,255,0.45)';
                ctx.lineWidth = isNukeHover ? 3.5 : 1.1;
                ctx.stroke();

                if (isNukeHover) {
                    ctx.fillStyle = 'rgba(255, 0, 0, 0.35)';
                    ctx.fill();
                }

                // Compute centroid in canvas space for Mystery Box icon or nuke crosshair
                let cxSum = 0;
                let cySum = 0;
                for (const pt of poly) {
                    cxSum += pt.cx;
                    cySum += pt.cy;
                }
                const fCx = cxSum / poly.length;
                const fCy = cySum / poly.length;

                // Draw unopened Mystery Box golden badge on pentagons
                if (face.type === 'pentagon' && mysteryBoxData && mysteryBoxData.has(fIdx) && mysteryBoxData.get(fIdx) !== false) {
                    const boxR = Math.max(7, Math.min(13, scale * 0.08));
                    ctx.fillStyle = '#FFD700';
                    ctx.strokeStyle = '#6B4400';
                    ctx.lineWidth = 1.5;
                    ctx.fillRect(fCx - boxR * 0.75, fCy - boxR * 0.75, boxR * 1.5, boxR * 1.5);
                    ctx.strokeRect(fCx - boxR * 0.75, fCy - boxR * 0.75, boxR * 1.5, boxR * 1.5);

                    ctx.fillStyle = '#000';
                    ctx.font = `bold ${Math.max(9, Math.round(boxR * 1.15))}px monospace`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('?', fCx, fCy + 0.5);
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

        for (let vIdx = 0; vIdx < vertices.length; vIdx++) {
            const { lon, lat } = vLonLat[vIdx];
            const p = projectOrtelius(lon, lat);
            const c = this._toCanvas(p.x, p.y);
            this._projectedVertices.push({ vIdx, cx: c.cx, cy: c.cy });

            const ownerId = vertexOwners.get(vIdx);
            const isHovered = !isNukeTargeting && this.hoveredVertex === vIdx;

            if (ownerId !== undefined && players[ownerId]) {
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, isHovered ? puckRadius * 1.25 : puckRadius, 0, TWO_PI);
                ctx.fillStyle = `#${players[ownerId].color.getHexString()}`;
                ctx.fill();
                ctx.strokeStyle = isHovered ? '#ffffff' : '#111111';
                ctx.lineWidth = isHovered ? 2.5 : 1.5;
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

            // Subtle radial glow around AI's last turn's moves (matches 3D globe)
            const trail = trailMap.get(vIdx);
            if (trail) {
                const outerR = puckRadius * 2.2;
                const grad = ctx.createRadialGradient(c.cx, c.cy, puckRadius * 0.7, c.cx, c.cy, outerR);
                grad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
                grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.beginPath();
                ctx.arc(c.cx, c.cy, outerR, 0, TWO_PI);
                ctx.fillStyle = grad;
                ctx.fill();
            }
        }

        // Draw active explosion/torpedo ripples
        const now = Date.now();
        this.ripples = this.ripples.filter(r => now - r.startTime < r.duration);
        for (const r of this.ripples) {
            const prog = (now - r.startTime) / r.duration;
            const shiftedLon = wrapLongitude(r.lon - this.centralMeridian);
            const p = projectOrtelius(shiftedLon, r.lat);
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
