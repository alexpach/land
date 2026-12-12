import * as THREE from 'three';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
import GUI from 'lil-gui';
import { GoldbergGeometry } from './geometry/GoldbergGeometry.js';
import { AudioController } from './audio/AudioController.js';
import './game/registerInstalledBots.js';
import { GameLogger } from './game/GameLogger.js';
import {
    chooseStrategyMove,
    getSelectableAIStrategies,
    getStrategy,
    getStrategyDisplayName,
    getStrategyShortName
} from './game/StrategyRegistry.js';
import {
    formatTileCoord,
    formatVertexCoord,
    isPuckProtected as engineIsPuckProtected,
    computeEnclosedCaptures,
    getPlayerValidMoves,
    evaluateGameEnd,
    rollMysteryBoxReward,
    computeBlastArea,
    pickRandomTorpedoTarget,
    evaluateBestNukeTarget,
    applyMovePenalty,
    resolveTurnMaxMoves
} from './game/GameEngine.js';
import { OrteliusMapView } from './ui/OrteliusMapView.js';
import { LogDrawer } from './ui/LogDrawer.js';
import { AIMoveTrail3D } from './ui/AIMoveTrail3D.js';
import { TournamentModal } from './ui/TournamentModal.js';

console.log("Land Game Starting...");

// Scene Setup
const scene = new THREE.Scene();

// Logging
const gameLogger = new GameLogger();

// Timing profiles (normal preserves default UX; fast/turbo for automated playtesting)
const SPEED_PROFILES = {
    normal: {
        startupDelay: 2500, turnBannerDelay: 1200, aiThinkDelay: 100, aiRotateDelay: 500, aiPostMoveDelay: 200, bombDelay: 5000,
        torpedoAnnounceDelay: 1300, torpedoTravelDelay: 2000, torpedoImpactDelay: 1200
    },
    fast: {
        startupDelay: 200, turnBannerDelay: 150, aiThinkDelay: 15, aiRotateDelay: 90, aiPostMoveDelay: 25, bombDelay: 350,
        torpedoAnnounceDelay: 180, torpedoTravelDelay: 280, torpedoImpactDelay: 150
    },
    turbo: {
        startupDelay: 20, turnBannerDelay: 20, aiThinkDelay: 0, aiRotateDelay: 0, aiPostMoveDelay: 0, bombDelay: 40,
        torpedoAnnounceDelay: 0, torpedoTravelDelay: 0, torpedoImpactDelay: 0
    }
};

function getSpeedProfile() {
    const mode = window.__landGameSpeed || new URLSearchParams(window.location.search).get('speed') || 'normal';
    return SPEED_PROFILES[mode] || SPEED_PROFILES.normal;
}

// scene.background = new THREE.Color(0x111111); // Removed for Starfield

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Controls
const controls = new TrackballControls(camera, renderer.domElement);
controls.rotateSpeed = 1.0;
controls.zoomSpeed = 1.2;
controls.panSpeed = 0.8;
controls.noZoom = false;
controls.noPan = true; // Pan doesn't make sense for a centered sphere
controls.staticMoving = false; // Dynamic damping
controls.dynamicDampingFactor = 0.1;
controls.minDistance = 2.5;
controls.maxDistance = 10;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); // Soft white light
scene.add(ambientLight);

const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0);
hemisphereLight.position.set(0, 20, 0);
scene.add(hemisphereLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Geometry Placeholder
let goldbergMesh;
let vertexInstancedMesh;
let currentNodeRadius = 0.04;
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const selectedVertices = new Set();
let gameState;
let vertexOwners;
let faceOwners;
const audioController = new AudioController();

const mapSizes = {
    'Small': 1,
    'Medium': 2,
    'Large': 3,
    'Extra-Large': 4,
    'XXL': 5
};

const params = {
    mapSize: 'Medium', // Default to Medium
    hexCount: 0,
    playerCount: 2 // Default 2 players
};

function createGeometry() {
    if (goldbergMesh) {
        gameGroup.remove(goldbergMesh);
        goldbergMesh.geometry.dispose();
        goldbergMesh.material.dispose();
    }
    if (vertexInstancedMesh) {
        gameGroup.remove(vertexInstancedMesh);
        vertexInstancedMesh.dispose();
    }
    if (window.gridMesh) {
        gameGroup.remove(window.gridMesh);
        window.gridMesh.geometry.dispose();
        window.gridMesh.material.dispose();
    }
    if (mysteryBoxMesh) {
        gameGroup.remove(mysteryBoxMesh);
        mysteryBoxMesh.dispose();
        mysteryBoxMesh = null;
    }
    if (aiMoveTrail) {
        aiMoveTrail.clear();
    }

    // Reset state
    selectedVertices.clear();
    vertexOwners = new Map();
    faceOwners = new Map();
    updateTurnUI();

    const detail = mapSizes[params.mapSize];

    // Calculate Hexagon Count: 10 * (v^2) - 10 where v = detail + 1
    // v=2 -> 30
    // v=3 -> 80
    // v=4 -> 150
    // v=5 -> 240
    // v=6 -> 350
    const v = detail + 1;
    const hexCount = 10 * (v * v) - 10;
    params.hexCount = hexCount;

    const radius = 2; // Fixed radius
    const geometry = new GoldbergGeometry(radius, detail);

    // Use vertex colors
    const material = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.5,
        metalness: 0.1,
        flatShading: true
    });

    goldbergMesh = new THREE.Mesh(geometry, material);
    gameGroup.add(goldbergMesh);

    // Create Integrated Grid and Nodes
    const connectivity = geometry.userData.connectivity;
    if (connectivity) {
        const vertices = connectivity.vertices;
        const edges = connectivity.edgeList;

        // 1. Grid (Edges)
        const gridPositions = [];
        for (let i = 0; i < edges.length; i++) {
            const v1 = vertices[edges[i][0]];
            const v2 = vertices[edges[i][1]];
            gridPositions.push(v1.x, v1.y, v1.z);
            gridPositions.push(v2.x, v2.y, v2.z);
        }

        const gridGeo = new THREE.BufferGeometry();
        gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPositions, 3));

        const gridMat = new THREE.LineBasicMaterial({
            color: 0xffffff,
            opacity: 0.5,
            transparent: true,
            depthWrite: false, // Don't write to depth buffer to avoid occlusion issues with nodes
            polygonOffset: true,
            polygonOffsetFactor: -1, // Pull towards camera
            polygonOffsetUnits: -1
        });

        const gridMesh = new THREE.LineSegments(gridGeo, gridMat);
        gameGroup.add(gridMesh);
        window.gridMesh = gridMesh;
        // Store reference if needed, or just let it be part of the scene
        // For now, we don't interact with the grid lines directly

        // 2. Nodes (Vertices) - Solid 3D Structures (Cylinders)
        // Calculate average edge length to determine node size
        let totalEdgeLength = 0;
        for (let i = 0; i < edges.length; i++) {
            const v1 = vertices[edges[i][0]];
            const v2 = vertices[edges[i][1]];
            totalEdgeLength += v1.distanceTo(v2);
        }
        const avgEdgeLength = totalEdgeLength / edges.length;

        // Radius = 10% of distance between vertices (edge length)
        const nodeRadius = avgEdgeLength * 0.10;
        currentNodeRadius = nodeRadius;

        // Height = very low profile (e.g., 20% of radius or fixed small value)
        const nodeHeight = nodeRadius * 0.4; // Flat puck

        const nodeGeo = new THREE.CylinderGeometry(nodeRadius, nodeRadius, nodeHeight, 16);
        // Rotate geometry so cylinder axis aligns with Z (default is Y)
        // Actually, we will align Y to the normal, so default Cylinder orientation (Y-up) is fine.
        // We just need to rotate the instance.

        const nodeMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff, // White base (tinted by instance color)
            emissive: 0x000000, // Black base (we add glow in shader)
            roughness: 0.1,
            metalness: 0.1,
            transmission: 0.6, // Glass-like
            thickness: 1.0,
            transparent: true, // Needed for alpha/transmission blend
        });

        // Custom shader to tint emissive with instance color
        nodeMat.onBeforeCompile = (shader) => {
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <emissivemap_fragment>',
                `
                #include <emissivemap_fragment>
                #ifdef USE_INSTANCING_COLOR
                    // Add instance color as emissive glow
                    totalEmissiveRadiance += vColor.rgb * 0.8;
                #endif
                `
            );
        };

        vertexInstancedMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, vertices.length);

        const dummy = new THREE.Object3D();
        const color = new THREE.Color();
        const defaultColor = new THREE.Color(0x888888); // Gray

        for (let i = 0; i < vertices.length; i++) {
            const v = vertices[i];

            // Orient cylinder to face outwards (align Y axis with normal)
            // Normal at v is v.normalize() (since it's a sphere at 0,0,0)
            const normal = v.clone().normalize();
            const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

            dummy.position.copy(v);
            dummy.quaternion.copy(quaternion);
            dummy.scale.set(0, 0, 0); // Start hidden

            // Offset slightly outwards so it sits ON the vertex
            // We want the bottom of the cylinder to touch the surface.
            // Cylinder center is at height/2. So we move it out by height/2.
            // Plus a tiny epsilon to avoid z-fighting with the grid lines.
            dummy.position.add(normal.multiplyScalar(nodeHeight / 2 + 0.005));

            dummy.updateMatrix();
            vertexInstancedMesh.setMatrixAt(i, dummy.matrix);
            vertexInstancedMesh.setColorAt(i, defaultColor);
        }

        vertexInstancedMesh.instanceMatrix.needsUpdate = true;
        vertexInstancedMesh.instanceColor.needsUpdate = true;

        gameGroup.add(vertexInstancedMesh);
    }

    // Create Mystery Boxes on Pentagons
    createMysteryBoxes();
}

let mysteryBoxMesh;
const mysteryBoxData = new Map(); // faceIndex -> boolean (isCollected)

function createMysteryBoxes() {
    if (mysteryBoxMesh) {
        scene.remove(mysteryBoxMesh);
        mysteryBoxMesh.dispose();
    }
    mysteryBoxData.clear();

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const faces = connectivity.faces;
    const pentagonIndices = [];

    faces.forEach((face, idx) => {
        if (face.type === 'pentagon') {
            pentagonIndices.push(idx);
            mysteryBoxData.set(idx, false); // Not collected
        }
    });

    if (pentagonIndices.length === 0) return;

    // Calculate average edge length for sizing
    const edges = connectivity.edgeList;
    let totalEdgeLength = 0;
    for (let i = 0; i < edges.length; i++) {
        const v1 = connectivity.vertices[edges[i][0]];
        const v2 = connectivity.vertices[edges[i][1]];
        totalEdgeLength += v1.distanceTo(v2);
    }
    const avgEdgeLength = totalEdgeLength / edges.length;

    // Box Size: 35% of "tile size" (approx diameter ~ 2 * edge length)
    // Let's try boxSize = avgEdgeLength * 0.8 (roughly 35% of the full tile width)
    // Box Size: 40% smaller than before (was 0.8, now ~0.48)
    const boxSize = avgEdgeLength * 0.48;

    const geometry = new THREE.BoxGeometry(boxSize, boxSize, boxSize);

    // Side texture: wrapped present box with golden vertical ribbon & lid band
    const sideCanvas = document.createElement('canvas');
    sideCanvas.width = 256;
    sideCanvas.height = 256;
    const sCtx = sideCanvas.getContext('2d');
    sCtx.fillStyle = '#c81d25';
    sCtx.fillRect(0, 0, 256, 256);
    sCtx.fillStyle = '#8e1118';
    sCtx.fillRect(0, 56, 256, 12);
    sCtx.fillStyle = '#ffd700';
    sCtx.fillRect(104, 0, 48, 256);
    sCtx.strokeStyle = '#b8860b';
    sCtx.lineWidth = 4;
    sCtx.strokeRect(104, 0, 48, 256);
    sCtx.strokeStyle = 'rgba(255,255,255,0.28)';
    sCtx.lineWidth = 6;
    sCtx.strokeRect(3, 3, 250, 250);
    const sideTex = new THREE.CanvasTexture(sideCanvas);
    sideTex.colorSpace = THREE.SRGBColorSpace;

    // Top texture: present box lid with cross ribbon, bow loops & high-contrast '?'
    const topCanvas = document.createElement('canvas');
    topCanvas.width = 256;
    topCanvas.height = 256;
    const tCtx = topCanvas.getContext('2d');
    tCtx.fillStyle = '#d6222a';
    tCtx.fillRect(0, 0, 256, 256);
    tCtx.fillStyle = '#ffd700';
    tCtx.fillRect(104, 0, 48, 256);
    tCtx.fillRect(0, 104, 256, 48);
    // Ribbon bow petals framing the center medallion
    tCtx.fillStyle = '#ffe55c';
    tCtx.strokeStyle = '#9e6b00';
    tCtx.lineWidth = 4;
    for (const [bx, by, rot] of [[72, 72, -0.78], [184, 72, 0.78], [72, 184, 0.78], [184, 184, -0.78]]) {
        tCtx.save();
        tCtx.translate(bx, by);
        tCtx.rotate(rot);
        tCtx.beginPath();
        tCtx.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.stroke();
        tCtx.restore();
    }
    // Large dark center medallion so '?' pops unmistakably
    tCtx.beginPath();
    tCtx.arc(128, 128, 82, 0, Math.PI * 2);
    tCtx.fillStyle = '#1b1024';
    tCtx.fill();
    tCtx.lineWidth = 8;
    tCtx.strokeStyle = '#ffd700';
    tCtx.stroke();
    tCtx.font = 'bold 114px "Press Start 2P", monospace';
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#ffffff';
    tCtx.fillText('?', 131, 136);
    tCtx.strokeStyle = 'rgba(255,255,255,0.35)';
    tCtx.lineWidth = 6;
    tCtx.strokeRect(3, 3, 250, 250);
    const topTex = new THREE.CanvasTexture(topCanvas);
    topTex.colorSpace = THREE.SRGBColorSpace;

    const matSide = new THREE.MeshStandardMaterial({
        map: sideTex,
        roughness: 0.4,
        metalness: 0.15,
        emissive: 0x330808,
        emissiveIntensity: 0.25
    });

    const matTop = new THREE.MeshStandardMaterial({
        map: topTex,
        roughness: 0.35,
        metalness: 0.15,
        emissive: 0x331010,
        emissiveIntensity: 0.3
    });

    const materials = [matSide, matSide, matTop, matSide, matSide, matSide];

    mysteryBoxMesh = new THREE.InstancedMesh(geometry, materials, pentagonIndices.length);

    const dummy = new THREE.Object3D();

    pentagonIndices.forEach((faceIdx, i) => {
        const face = faces[faceIdx];
        let centroid = new THREE.Vector3();
        face.indices.forEach(vIdx => {
            centroid.add(connectivity.vertices[vIdx]);
        });
        centroid.divideScalar(face.indices.length);

        const normal = centroid.clone().normalize();
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

        // Sit proudly above the pentagon surface like a wrapped present box
        const offset = -boxSize * 0.12;

        dummy.position.copy(centroid.add(normal.multiplyScalar(offset)));
        dummy.quaternion.copy(quaternion);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();

        mysteryBoxMesh.setMatrixAt(i, dummy.matrix);
        mysteryBoxData.set(faceIdx, i);
    });

    mysteryBoxMesh.instanceMatrix.needsUpdate = true;
    gameGroup.add(mysteryBoxMesh);
}

// Interaction Handler
// Interaction Handler
let isDragging = false;
let startCameraPos = new THREE.Vector3();
const dragAngleThreshold = 10; // degrees

function onMouseDown(event) {
    isDragging = false;
    startCameraPos.copy(camera.position);
}

function onMouseUp(event) {
    const angle = startCameraPos.angleTo(camera.position) * (180 / Math.PI);

    if (angle > dragAngleThreshold) {
        isDragging = true;
    } else {
        isDragging = false;
    }
}

function getFaceCentroid(connectivity, faceIdx) {
    const face = connectivity.faces[faceIdx];
    const centroid = new THREE.Vector3();
    for (let i = 0; i < face.indices.length; i++) {
        centroid.add(connectivity.vertices[face.indices[i]]);
    }
    centroid.divideScalar(face.indices.length);
    return centroid;
}

function getClickedFaceIndex3D() {
    if (!goldbergMesh) return -1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(goldbergMesh);
    if (intersects.length === 0) return -1;

    const point = intersects[0].point.clone();
    goldbergMesh.worldToLocal(point);

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    let bestFace = -1;
    let minDist = Infinity;
    for (let i = 0; i < connectivity.faces.length; i++) {
        const d = point.distanceToSquared(getFaceCentroid(connectivity, i));
        if (d < minDist) {
            minDist = d;
            bestFace = i;
        }
    }
    return bestFace;
}

function onMouseClick(event) {
    if (isDragging) return;
    if (orteliusMap && orteliusMap.visible) return;
    if (event.target && event.target.closest && (event.target.closest('#controls-ui') || event.target.closest('#game-log-panel') || event.target.closest('#setup-screen') || event.target.closest('#menu-btn'))) {
        return;
    }

    if (gameState && gameState.pendingNukePlayerId !== null) {
        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        if (currentPlayer && currentPlayer.type === 'human') {
            const targetFace = getClickedFaceIndex3D();
            if (targetFace !== -1) {
                executeNukeStrike(targetFace);
            }
        }
        return;
    }

    // Use hoveredVertex directly!
    if (hoveredVertex !== null) {
        toggleVertexSelection(hoveredVertex);
    }
}

function onMouseMove(event) {
    if (orteliusMap && orteliusMap.visible) return;
    // Update mouse for raycaster (normalized coordinates)
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    if (gameState && gameState.pendingNukePlayerId !== null) {
        renderer.domElement.style.cursor = 'crosshair';
        return;
    }
    renderer.domElement.style.cursor = 'default';

    updateHover();
}

window.addEventListener('mousedown', onMouseDown);
window.addEventListener('mouseup', onMouseUp);
window.addEventListener('click', onMouseClick);
window.addEventListener('mousemove', onMouseMove);

// Touch Support
function onTouchStart(event) {
    if (event.touches.length > 1) return; // Ignore multi-touch (pinch zoom handled by controls?)

    onInteractionStart();
    isDragging = false;
    startCameraPos.copy(camera.position);

    // Update mouse for raycaster
    const touch = event.touches[0];
    mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;

    updateHover();
}

function onTouchMove(event) {
    if (event.touches.length > 1) return;

    const touch = event.touches[0];
    mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;

    // Optional: Update hover while dragging? 
    // Usually better to only update on tap for performance/clarity on mobile
}

function onTouchEnd(event) {
    // Calculate drag distance/angle
    const angle = startCameraPos.angleTo(camera.position) * (180 / Math.PI);

    if (angle > dragAngleThreshold) {
        isDragging = true;
    } else {
        isDragging = false;
        // It was a tap!
        // We need to re-run raycast because 'hoveredVertex' might be stale if we didn't update during move
        // Or just rely on the last touchstart position.

        if (orteliusMap && orteliusMap.visible) return;
        if (gameState && gameState.pendingNukePlayerId !== null) {
            const currentPlayer = gameState.players[gameState.currentPlayerIndex];
            if (currentPlayer && currentPlayer.type === 'human') {
                const targetFace = getClickedFaceIndex3D();
                if (targetFace !== -1) {
                    executeNukeStrike(targetFace);
                }
            }
            return;
        }
        // Let's force an update
        updateHover();
        if (hoveredVertex !== null) {
            toggleVertexSelection(hoveredVertex);
        }
    }
}

window.addEventListener('touchstart', onTouchStart, { passive: false });
window.addEventListener('touchmove', onTouchMove, { passive: false });
window.addEventListener('touchend', onTouchEnd);

function toggleVertexSelection(index, isFromAI = false) {
    if (!gameState || gameState.isGameOver) return;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (!currentPlayer) return;

    // Prevent normal puck clicks while awaiting a NUKE target
    if (gameState.pendingNukePlayerId !== null) return;

    // Human input is strictly blocked while input is locked OR during any AI turn
    if (!isFromAI && (gameState.isInputLocked || currentPlayer.type === 'ai')) return;
    if (isFromAI && currentPlayer.type !== 'ai') return;

    const connectivity = goldbergMesh.geometry.userData.connectivity;

    // If already owned
    if (vertexOwners.has(index)) {
        const ownerId = vertexOwners.get(index);

        // 1. Own Puck: Undo?
        if (ownerId === currentPlayer.id && gameState.pucksPlacedInTurn.has(index)) {
            if (engineIsPuckProtected(connectivity, index, currentPlayer.id, faceOwners)) {
                console.log("Cannot remove puck that is part of claimed land!");
                return;
            }

            // Undo move
            vertexOwners.delete(index);
            gameState.pucksPlacedInTurn.delete(index);
            if (aiMoveTrail) aiMoveTrail.removeMove(index);

            // Log Undo
            gameLogger.log(currentPlayer, 'UNDO', index);
            updateLogUI();

            // Reset color (Gray)
            const defaultColor = new THREE.Color(0x888888);
            setPointColor(index, defaultColor.r, defaultColor.g, defaultColor.b);

            // Keep neutral hover puck visible only if hovering in 3D view
            setPuckScale(index, (!orteliusMap || !orteliusMap.visible) && hoveredVertex === index ? 1 : 0);

            gameState.movesInTurn--;
            updateTurnUI();
            vertexInstancedMesh.instanceColor.needsUpdate = true;
            return;
        }

        // 2. Opponent Puck: Takeover?
        if (ownerId !== currentPlayer.id) {
            const isProtected = engineIsPuckProtected(connectivity, index, ownerId, faceOwners);

            if (!isProtected) {
                // Takeover! (Unmark)
                vertexOwners.delete(index);
                if (aiMoveTrail) aiMoveTrail.removeMove(index);
                gameState.consecutiveNoMoveTurns = 0;

                // Reset color (Gray)
                const defaultColor = new THREE.Color(0x888888);
                setPointColor(index, defaultColor.r, defaultColor.g, defaultColor.b);

                // Only keep neutral hover puck visible if actively hovering in 3D view
                setPuckScale(index, (!orteliusMap || !orteliusMap.visible) && hoveredVertex === index ? 1 : 0);

                // Cost: 1 Move
                gameState.movesInTurn++;

                console.log(`Player ${currentPlayer.name} removed Player ${gameState.players[ownerId].name}'s puck!`);

                vertexInstancedMesh.instanceColor.needsUpdate = true;

                // Log Takeover
                gameLogger.log(currentPlayer, 'TAKEOVER', index, { victimId: ownerId });
                updateLogUI();

                // Check turn switch
                if (gameState.movesInTurn >= gameState.maxMovesPerTurn) {
                    switchTurn();
                } else {
                    updateTurnUI();
                }
                return;
            } else {
                console.log("Puck is protected by land!");
                return;
            }
        }

        return;
    }

    // Place puck
    vertexOwners.set(index, currentPlayer.id);
    gameState.pucksPlacedInTurn.add(index); // Track for undo
    gameState.consecutiveNoMoveTurns = 0;
    currentPlayer.lastPuckIndex = index; // Track for camera

    // Set color to Player Color
    setPointColor(index, currentPlayer.color.r, currentPlayer.color.g, currentPlayer.color.b);

    // Ensure it is visible
    setPuckScale(index, 1);

    // Update Turn State
    gameState.movesInTurn++;

    // Subtle radial glow marking this player's latest turn moves (both human and AI)
    if (aiMoveTrail && connectivity.vertices[index]) {
        aiMoveTrail.addMove(
            index,
            connectivity.vertices[index],
            gameState.movesInTurn,
            `#${currentPlayer.color.getHexString()}`,
            currentNodeRadius,
            currentPlayer.id
        );
    }

    vertexInstancedMesh.instanceColor.needsUpdate = true;

    // Log Place
    gameLogger.log(currentPlayer, 'PLACE', index);
    updateLogUI();

    // Check for captures IMMEDIATELY (before turn switch)
    gameState.animationDelay = 0; // Reset delay
    checkHexagons();

    if (gameState.isGameOver) return;

    // If a human unlocked a NUKE or a Torpedo sequence is in flight, wait until it resolves
    if (gameState.pendingNukePlayerId !== null || gameState.pendingTorpedoes > 0) {
        updateTurnUI();
        return;
    }

    if (gameState.movesInTurn >= gameState.maxMovesPerTurn) {
        if (gameState.animationDelay > 0) {
            gameState.isInputLocked = true; // Lock input immediately
            setTimeout(switchTurn, gameState.animationDelay);
        } else {
            switchTurn();
        }
    } else {
        updateTurnUI();
    }
}

function handleNoMovesForPlayer(player) {
    if (!gameState || gameState.isGameOver) return;

    gameState.consecutiveNoMoveTurns = (gameState.consecutiveNoMoveTurns || 0) + 1;
    gameState.noMovesNotice = `${player.name} has no more moves!`;

    gameLogger.log(player, 'NO_MOVES', null, { message: 'No valid moves available' });
    updateLogUI();
    showTurnBanner(`${player.name} has no more moves!`, new THREE.Color(0xff7744));
    updateTurnUI();

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const endCheck = evaluateGameEnd(
        connectivity,
        vertexOwners,
        faceOwners,
        gameState.scores,
        gameState.players.length,
        gameState.consecutiveNoMoveTurns
    );

    if (endCheck.isGameOver) {
        setTimeout(() => {
            if (gameState && !gameState.isGameOver) {
                gameOver(endCheck.winnerId, endCheck.tiePlayers);
            }
        }, getSpeedProfile().turnBannerDelay);
        return;
    }

    setTimeout(() => {
        if (gameState && !gameState.isGameOver) {
            gameState.noMovesNotice = '';
            switchTurn();
        }
    }, Math.max(250, getSpeedProfile().turnBannerDelay));
}

function switchTurn() {
    if (!gameState || gameState.isGameOver) return; // Stop if game is over

    // Lock Input
    gameState.isInputLocked = true;
    gameState.pendingNukePlayerId = null;
    gameState.noMovesNotice = '';
    updateNukeBanner();

    // Reset moves & advance to next player
    gameState.movesInTurn = 0;
    gameState.pucksPlacedInTurn.clear();

    // Next player
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];

    // Apply any carried-over negative-move penalty from a previous turn
    const turnBudget = resolveTurnMaxMoves(gameState.defaultMaxMovesPerTurn, currentPlayer.nextTurnPenalty || 0);
    gameState.maxMovesPerTurn = turnBudget.maxMoves;
    currentPlayer.nextTurnPenalty = turnBudget.remainingPenalty;

    // Log Turn Switch
    gameLogger.incrementTurn();
    gameLogger.log(currentPlayer, 'TURN_START', null, turnBudget.appliedPenalty > 0 ? { penaltyApplied: -turnBudget.appliedPenalty } : {});
    updateLogUI();

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const valid = getPlayerValidMoves(connectivity, vertexOwners, faceOwners, currentPlayer.id);

    if (!valid.hasAnyMove) {
        handleNoMovesForPlayer(currentPlayer);
        return;
    }

    // Show Banner (mention carried-over penalty if any)
    const bannerLabel = turnBudget.appliedPenalty > 0
        ? `${currentPlayer.name}'s Turn (-${turnBudget.appliedPenalty} Move Penalty)`
        : `${currentPlayer.name}'s Turn`;
    showTurnBanner(bannerLabel, currentPlayer.color);

    // Clear previous turn's move glows once the turn finishes and the next player begins
    setTimeout(() => {
        if (gameState && !gameState.isGameOver) {
            if (aiMoveTrail) aiMoveTrail.clear();
            if (orteliusMap && orteliusMap.visible) orteliusMap.render();

            if (currentPlayer.type === 'ai') {
                gameState.isInputLocked = true;
                handleAITurn(currentPlayer);
            } else {
                gameState.isInputLocked = false;
                updateTurnUI();
            }
        }
    }, getSpeedProfile().turnBannerDelay);

    updateTurnUI();
    rotateCameraToPlayer(currentPlayer);
}

async function handleAITurn(player) {
    console.log(`AI ${player.name} is thinking...`);
    gameState.isInputLocked = true; // Lock input during AI turn

    // Use while loop to check dynamic maxMovesPerTurn (e.g., from bonus moves)
    const connectivity = goldbergMesh.geometry.userData.connectivity;

    // If AI has a saved Nuke and a worthwhile enemy target exists, fire it!
    if (player.nukes > 0 && !gameState.isGameOver) {
        const evalNuke = evaluateBestNukeTarget(connectivity, vertexOwners, faceOwners, player.id);
        if (evalNuke.worthFiring && evalNuke.faceIdx !== -1) {
            const firstV = connectivity.faces[evalNuke.faceIdx].indices[0];
            if (firstV !== undefined) rotateToVertex(firstV);
            const nukeDelay = Math.max(40, getSpeedProfile().aiRotateDelay);
            await new Promise(r => setTimeout(r, nukeDelay));
            if (!gameState || gameState.isGameOver) return;
            gameState.pendingNukePlayerId = player.id;
            executeNukeStrike(evalNuke.faceIdx, true);
            const postNukeDelay = Math.max(40, getSpeedProfile().aiPostMoveDelay);
            await new Promise(r => setTimeout(r, postNukeDelay));
        }
    }

    let safetyCounter = 0;
    while (gameState && !gameState.isGameOver && gameState.movesInTurn < gameState.maxMovesPerTurn) {
        safetyCounter++;
        if (safetyCounter > 25) {
            console.warn("AI Loop Safety Break!");
            switchTurn(); // Force turn end
            break;
        }

        // Wait if an AI nuke or torpedo animation is in progress
        if (gameState.pendingNukePlayerId !== null || gameState.pendingTorpedoes > 0) {
            await new Promise(r => setTimeout(r, 80));
            continue;
        }

        const timing = getSpeedProfile();
        if (timing.aiThinkDelay > 0) {
            await new Promise(r => setTimeout(r, timing.aiThinkDelay));
        }

        if (!gameState || gameState.isGameOver) return; // Game might have ended
        if (gameState.currentPlayerIndex !== player.id) return; // Turn might have ended forcefully

        const movesRemaining = gameState.maxMovesPerTurn - gameState.movesInTurn;
        const targetIndex = chooseStrategyMove(player.difficulty, {
            connectivity,
            vertexOwners,
            faceOwners,
            mysteryBoxData,
            playerId: player.id,
            difficulty: player.difficulty,
            movesRemaining,
            players: gameState.players,
            scores: gameState.scores
        });

        if (targetIndex !== -1) {
            rotateToVertex(targetIndex); // Focus camera on move

            // Wait for rotation to complete and for user to see the spot
            const moveTiming = getSpeedProfile();
            if (moveTiming.aiRotateDelay > 0) {
                await new Promise(r => setTimeout(r, moveTiming.aiRotateDelay));
            }
            if (!gameState || gameState.isGameOver) return;

            toggleVertexSelection(targetIndex, true);
            if (orteliusMap && orteliusMap.visible) orteliusMap.render();

            // Short pause after placement before next thought
            if (moveTiming.aiPostMoveDelay > 0) {
                await new Promise(r => setTimeout(r, moveTiming.aiPostMoveDelay));
            } else {
                await new Promise(r => setTimeout(r, 0));
            }
        } else {
            console.log(`AI ${player.name} has no valid moves!`);
            handleNoMovesForPlayer(player);
            break;
        }
    }
}

// ... (omitted code) ...



// Camera Rotation Logic
let cameraTargetPosition = null;
let isAnimatingCamera = false;

function rotateToVertex(vertexIndex) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    if (!connectivity) return;
    const v = connectivity.vertices[vertexIndex];
    if (v) {
        // Stop auto-rotation so the target doesn't move away
        isAutoRotating = false;
        if (interactionTimeout) clearTimeout(interactionTimeout);

        // Convert local vertex position to world position
        // This accounts for the rotation of gameGroup/goldbergMesh
        const worldV = v.clone().applyMatrix4(goldbergMesh.matrixWorld);

        const currentDist = camera.position.length();
        // Move camera to align with the vertex's world position
        cameraTargetPosition = worldV.normalize().multiplyScalar(currentDist);
        isAnimatingCamera = true;
    }
}

function rotateCameraToPlayer(player) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    if (!connectivity) return;

    const vertices = connectivity.vertices;
    const faces = connectivity.faces;

    // const player = gameState.players[playerId]; // No longer needed
    let target = null;

    // 1. Priority: Last Placed Puck
    if (player.lastPuckIndex !== null && vertexOwners.get(player.lastPuckIndex) === player.id) {
        target = vertices[player.lastPuckIndex].clone();
    }
    // 2. Fallback: Center of Captured Territory
    else {
        // Collect all captured face centers for this player
        const capturedCenters = [];
        faceOwners.forEach((owner, faceIdx) => {
            if (owner === player.id) {
                const face = faces[faceIdx];
                let center = new THREE.Vector3();
                face.indices.forEach(vIdx => {
                    center.add(vertices[vIdx]);
                });
                center.divideScalar(face.indices.length);
                capturedCenters.push(center);
            }
        });

        if (capturedCenters.length > 0) {
            // Average center
            target = new THREE.Vector3();
            capturedCenters.forEach(c => target.add(c));
            target.divideScalar(capturedCenters.length);
        } else {
            // 3. Fallback: Center of all owned pucks
            const myPucks = [];
            vertexOwners.forEach((owner, vIdx) => {
                if (owner === player.id) {
                    myPucks.push(vertices[vIdx]);
                }
            });

            if (myPucks.length > 0) {
                target = new THREE.Vector3();
                myPucks.forEach(p => target.add(p));
                target.divideScalar(myPucks.length);
            }
        }
    }

    if (target) {
        // Fix: Transform local target to World Space because the gameGroup rotates
        target.applyMatrix4(gameGroup.matrixWorld);

        // Normalize to surface distance (camera orbit radius)
        target.normalize().multiplyScalar(camera.position.length());

        isAnimatingCamera = true;
        cameraTargetPosition = target;
    }
}

function setPointColor(index, r, g, b) {
    const color = new THREE.Color(r, g, b);
    vertexInstancedMesh.setColorAt(index, color);
}

function checkHexagons() {
    // This function is now a wrapper for the Flood Fill Capture Logic
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    if (!connectivity) return;

    const currentPlayerId = gameState.players[gameState.currentPlayerIndex].id;

    // We need to check for capture by the CURRENT player
    // But placing a stone might also complete a capture for the OTHER player (if we fill a gap)
    // However, standard rules usually imply the active player captures.
    // Let's run it for the current player.

    captureTerritory(currentPlayerId);
}

function captureTerritory(playerId) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const faces = connectivity.faces;
    const meshColors = goldbergMesh.geometry.attributes.color;
    const playerColor = gameState.players[playerId].color;

    const sim = computeEnclosedCaptures(connectivity, vertexOwners, faceOwners, playerId);
    const winThreshold = Math.floor(faces.length / gameState.players.length) + 1;
    const components = sim.capturedComponents && sim.capturedComponents.length > 0
        ? sim.capturedComponents
        : (sim.capturedFaces.length > 0 ? [sim.capturedFaces] : []);

    for (const compFaces of components) {
        if (gameState.isGameOver) break;

        for (const faceIdx of compFaces) {
            if (gameState.isGameOver) break;

            const currentOwner = faceOwners.get(faceIdx);
            if (currentOwner !== playerId) {
                if (currentOwner !== undefined) {
                    gameState.scores[currentOwner]--;
                }
                gameState.scores[playerId]++;
                faceOwners.set(faceIdx, playerId);

                const face = faces[faceIdx];
                const range = face.bufferRange;
                for (let k = 0; k < range.count; k++) {
                    meshColors.setXYZ(range.start + k, playerColor.r, playerColor.g, playerColor.b);
                }

                face.indices.forEach(vIdx => {
                    const vOwner = vertexOwners.get(vIdx);
                    if (vOwner !== playerId) {
                        vertexOwners.set(vIdx, playerId);
                        setPointColor(vIdx, playerColor.r, playerColor.g, playerColor.b);
                        setPuckScale(vIdx, 1);
                    }
                });

                gameLogger.log(gameState.players[playerId], 'CAPTURE_LAND', null, {
                    tileId: faceIdx,
                    coord: formatTileCoord(connectivity, faceIdx),
                    vertexCount: face.indices.length,
                    type: face.type
                });
                updateLogUI();

                // Check Mystery Box (AFTER capturing vertices, so Bomb can remove them if triggered)
                if (face.type === 'pentagon' && mysteryBoxData.has(faceIdx)) {
                    const instanceId = mysteryBoxData.get(faceIdx);
                    if (instanceId !== false) {
                        mysteryBoxData.set(faceIdx, false);
                        openMysteryBox(playerId, faceIdx, instanceId);
                    }
                }
            }
        }

        // Stop immediately on majority win so closing the winning tile doesn't sweep the back hemisphere
        if (gameState.scores[playerId] >= winThreshold) {
            break;
        }
    }

    meshColors.needsUpdate = true;
    vertexInstancedMesh.instanceColor.needsUpdate = true;

    const endCheck = evaluateGameEnd(
        connectivity,
        vertexOwners,
        faceOwners,
        gameState.scores,
        gameState.players.length,
        gameState.consecutiveNoMoveTurns || 0
    );
    if (endCheck.isGameOver) {
        gameOver(endCheck.winnerId, endCheck.tiePlayers);
    }

    updateTurnUI();
}

function gameOver(winnerId, tiePlayers = []) {
    if (gameState.isGameOver) return; // Prevent multiple calls
    gameState.isGameOver = true;
    gameState.isInputLocked = true; // Lock everything

    // Create Game Over Screen
    let screen = document.getElementById('game-over-screen');
    if (!screen) {
        screen = document.createElement('div');
        screen.id = 'game-over-screen';
        screen.style.position = 'absolute';
        screen.style.top = '0';
        screen.style.left = '0';
        screen.style.width = '100%';
        screen.style.height = '100%';
        screen.style.background = 'transparent'; // Transparent to show map
        screen.style.display = 'flex';
        screen.style.flexDirection = 'column';
        screen.style.alignItems = 'center';
        screen.style.justifyContent = 'flex-end'; // Move to bottom
        screen.style.zIndex = '3000';
        screen.style.fontFamily = "'Press Start 2P', cursive";
        screen.style.color = 'white';
        screen.style.pointerEvents = 'none'; // Allow clicking through to map
        screen.style.padding = '0 0 40px 0'; // Padding at bottom
        document.body.appendChild(screen);
    }

    let content = '';

    if (winnerId !== -1) {
        const winner = gameState.players[winnerId];
        if (winner) {
            content = `
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: #${winner.color.getHexString()}; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        ${winner.name} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${gameState.scores[winnerId]}
                    </div>
                </div>
            `;
        } else {
            content = `
                <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                    <h1 style="color: white; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                        PLAYER ${winnerId + 1} WINS!
                    </h1>
                    <div style="margin-top: 10px; font-size: 16px;">
                        Score: ${gameState.scores[winnerId]}
                    </div>
                </div>
            `;
        }
    } else {
        // Tie
        const names = tiePlayers.map(id => gameState.players[id] ? gameState.players[id].name : `P${id + 1}`).join(' & ');
        content = `
            <div style="pointer-events: auto; text-align: center; background: rgba(0,0,0,0.8); padding: 20px; border-radius: 10px; border: 2px solid white; margin-bottom: 20px;">
                <h1 style="color: #ffffff; text-shadow: 4px 4px 0px black; font-size: 32px; margin: 0;">
                    IT'S A TIE!
                </h1>
                <div style="margin-top: 10px; font-size: 16px; color: #cccccc;">
                    ${names}
                </div>
                <div style="margin-top: 5px; font-size: 16px;">
                    Score: ${gameState.scores[tiePlayers[0]]}
                </div>
            </div>
        `;
    }

    screen.innerHTML = `
        ${content}
        <button id="restart-btn" style="
            pointer-events: auto;
            padding: 15px 30px;
            font-size: 18px;
            font-family: 'Press Start 2P', cursive;
            background: #333;
            color: white;
            border: 2px solid white;
            cursor: pointer;
            box-shadow: 4px 4px 0px black;
            margin-bottom: 20px;
        ">MAIN MENU</button>
    `;

    document.getElementById('restart-btn').addEventListener('click', () => {
        location.reload();
    });


    // Log Game Over
    gameLogger.log(null, 'GAME_OVER', null, {
        winner: winnerId,
        ties: tiePlayers,
        scores: gameState.scores
    });
    updateLogUI();
}


function resetFaceColorToDefault(connectivity, faceIdx) {
    const meshColors = goldbergMesh.geometry.attributes.color;
    const f = connectivity.faces[faceIdx];
    const range = f.bufferRange;
    const baseColor = f.type === 'pentagon'
        ? new THREE.Color(0xc2b280) // Sand
        : new THREE.Color(0x006994); // Ocean Blue

    for (let k = 0; k < range.count; k++) {
        meshColors.setXYZ(range.start + k, baseColor.r, baseColor.g, baseColor.b);
    }
}

function detonateTile(targetFaceIdx, actorPlayerId, actionType = 'BOMB_TRIGGERED') {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const actor = gameState.players[actorPlayerId];
    const blast = computeBlastArea(connectivity, targetFaceIdx, vertexOwners, faceOwners);

    // 1. Remove pucks on the blasted tile
    for (const vIdx of blast.removedVertices) {
        vertexOwners.delete(vIdx);
        if (aiMoveTrail) aiMoveTrail.removeMove(vIdx);
        createFlyingPuck(vIdx, connectivity.vertices[vIdx]);
        setPuckScale(vIdx, 0);
        setPointColor(vIdx, 0.533, 0.533, 0.533);
    }
    vertexInstancedMesh.instanceColor.needsUpdate = true;

    // 2. Unclaim affected faces & adjust scores
    for (const { faceIdx, prevOwner } of blast.unclaimedFaces) {
        faceOwners.delete(faceIdx);
        if (gameState.scores[prevOwner] > 0) {
            gameState.scores[prevOwner]--;
        }
        resetFaceColorToDefault(connectivity, faceIdx);
    }
    goldbergMesh.geometry.attributes.color.needsUpdate = true;

    // 3. Explosion FX on 3D Globe + 2D Ortelius Map
    const centroid = getFaceCentroid(connectivity, targetFaceIdx);
    const isNuke = actionType === 'NUKE_STRIKE';
    createMushroomCloud(centroid, isNuke);
    if (orteliusMap) orteliusMap.addRipple(centroid, isNuke ? '#ff00ff' : '#ff3322', isNuke ? 2600 : 2000);

    const tileCoord = formatTileCoord(connectivity, targetFaceIdx);
    const label = isNuke ? `NUKE ${tileCoord}!` : 'BOMB!';
    showFloatingText(label, isNuke ? '#FF00FF' : '#FF2222', centroid);

    gameState.animationDelay = Math.max(gameState.animationDelay, getSpeedProfile().bombDelay);

    gameLogger.log(actor, actionType, targetFaceIdx, {
        coord: tileCoord,
        destroyedTiles: blast.unclaimedFaces.length,
        destroyedPucks: blast.removedVertices.length
    });
    updateLogUI();
    updateTurnUI();
}

function updateNukeBanner() {
    let banner = document.getElementById('nuke-target-banner');
    const isTargeting = gameState && !gameState.isGameOver && gameState.pendingNukePlayerId !== null;
    const activePlayer = isTargeting ? gameState.players[gameState.pendingNukePlayerId] : null;
    const showForHuman = isTargeting && activePlayer && activePlayer.type === 'human';

    if (!showForHuman) {
        if (banner) banner.style.display = 'none';
        if (renderer && renderer.domElement) renderer.domElement.style.cursor = 'default';
        return;
    }

    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'nuke-target-banner';
        banner.style.position = 'fixed';
        banner.style.top = '18px';
        banner.style.left = '50%';
        banner.style.transform = 'translateX(-50%)';
        banner.style.zIndex = '2200';
        banner.style.background = 'rgba(140, 0, 120, 0.92)';
        banner.style.border = '3px solid #ff66ff';
        banner.style.borderRadius = '6px';
        banner.style.padding = '10px 18px';
        banner.style.color = '#ffffff';
        banner.style.fontFamily = "'Press Start 2P', cursive";
        banner.style.fontSize = '11px';
        banner.style.textAlign = 'center';
        banner.style.boxShadow = '4px 4px 0px #000';
        banner.style.pointerEvents = 'none';
        document.body.appendChild(banner);
    }

    banner.innerText = 'NUKE ARMED! Click any tile to strike (ESC to cancel)';
    banner.style.display = 'block';
    if (orteliusMap && orteliusMap.visible) orteliusMap.render();
}

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gameState && gameState.pendingNukePlayerId !== null) {
        const cur = gameState.players[gameState.currentPlayerIndex];
        if (cur && cur.type === 'human') {
            gameState.pendingNukePlayerId = null;
            updateNukeBanner();
            updateTurnUI();
        }
    }
});

function executeNukeStrike(targetFaceIdx, isFromAI = false) {
    if (!gameState || gameState.isGameOver || gameState.pendingNukePlayerId === null) return;

    const actorId = gameState.pendingNukePlayerId;
    const actor = gameState.players[actorId];
    if (!actor) return;
    if (!isFromAI && actor.type === 'ai') return;
    if (isFromAI && actor.type !== 'ai') return;
    gameState.pendingNukePlayerId = null;
    updateNukeBanner();

    if (!actor.nukes || actor.nukes <= 0) return;
    actor.nukes--;

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const firstV = connectivity.faces[targetFaceIdx].indices[0];
    if (firstV !== undefined) rotateToVertex(firstV);

    detonateTile(targetFaceIdx, actorId, 'NUKE_STRIKE');
    showTurnBanner(
        `${actor.name} NUKED ${formatTileCoord(connectivity, targetFaceIdx)}!`,
        new THREE.Color(0xff44ff)
    );

    // Resume turn end if moves are already exhausted
    if (!gameState.isGameOver && gameState.movesInTurn >= gameState.maxMovesPerTurn) {
        gameState.isInputLocked = true;
        setTimeout(() => {
            if (gameState && !gameState.isGameOver) switchTurn();
        }, Math.max(250, getSpeedProfile().bombDelay * 0.5));
    }
}

function createTorpedoTravel(originPos, targetPos, durationMs, onImpact) {
    if (!originPos || !targetPos || durationMs <= 0) {
        onImpact();
        return;
    }

    const r = originPos.length() || 2.0;
    const a = originPos.clone().normalize();
    const b = targetPos.clone().normalize();
    const dot = Math.max(-1, Math.min(1, a.dot(b)));
    const omega = Math.acos(dot);
    const sinO = Math.sin(omega);

    // Fallback axis for antipodal points
    let perp = null;
    if (sinO < 1e-4 && dot < 0) {
        const up = Math.abs(a.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        perp = new THREE.Vector3().crossVectors(a, up).normalize();
    }

    const sampleDir = (u) => {
        if (sinO < 1e-4) {
            if (perp) {
                return a.clone().multiplyScalar(Math.cos(u * Math.PI)).add(perp.clone().multiplyScalar(Math.sin(u * Math.PI))).normalize();
            }
            return a.clone().lerp(b, u).normalize();
        }
        const wa = Math.sin((1 - u) * omega) / sinO;
        const wb = Math.sin(u * omega) / sinO;
        return a.clone().multiplyScalar(wa).add(b.clone().multiplyScalar(wb)).normalize();
    };

    // Glowing cyan torpedo projectile group
    const torpedoGroup = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(0.035, 0.042, 0.22, 10);
    bodyGeo.rotateX(Math.PI / 2); // Align along +Z so lookAt points nose forward
    const bodyMat = new THREE.MeshBasicMaterial({ color: 0x00eeff });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    torpedoGroup.add(body);

    const noseGeo = new THREE.ConeGeometry(0.036, 0.09, 10);
    noseGeo.rotateX(Math.PI / 2);
    const noseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.position.z = 0.14;
    torpedoGroup.add(nose);

    gameGroup.add(torpedoGroup);

    const spawnWakeBubble = (surfacePos) => {
        const normal = surfacePos.clone().normalize();
        const wGeo = new THREE.RingGeometry(0.025, 0.055, 16);
        const wMat = new THREE.MeshBasicMaterial({
            color: 0x99ffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.8
        });
        const ring = new THREE.Mesh(wGeo, wMat);
        ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        ring.position.copy(surfacePos).add(normal.clone().multiplyScalar(0.04));
        gameGroup.add(ring);

        const wStart = Date.now();
        const wDur = 750;
        function animWake() {
            const p = (Date.now() - wStart) / wDur;
            if (p < 1) {
                ring.scale.setScalar(1 + p * 2.2);
                wMat.opacity = 0.8 * (1 - p);
                requestAnimationFrame(animWake);
            } else {
                gameGroup.remove(ring);
                wGeo.dispose();
                wMat.dispose();
            }
        }
        animWake();
    };

    const startTime = Date.now();
    let lastWake = 0;

    function animateTravel() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-in-out glide
        const eased = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const dir = sampleDir(eased);
        const nextDir = sampleDir(Math.min(1, eased + 0.02));
        const pos = dir.clone().multiplyScalar(r + 0.09);
        const nextPos = nextDir.clone().multiplyScalar(r + 0.09);

        torpedoGroup.position.copy(pos);
        if (nextPos.distanceToSquared(pos) > 1e-8) {
            torpedoGroup.lookAt(nextPos);
        }

        if (elapsed - lastWake >= 85) {
            lastWake = elapsed;
            spawnWakeBubble(dir.clone().multiplyScalar(r));
        }

        if (progress < 1) {
            requestAnimationFrame(animateTravel);
        } else {
            gameGroup.remove(torpedoGroup);
            bodyGeo.dispose();
            bodyMat.dispose();
            noseGeo.dispose();
            noseMat.dispose();
            onImpact();
        }
    }
    animateTravel();
}

function launchTorpedo(playerId, originPos) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const actor = gameState.players[playerId];
    const timing = getSpeedProfile();

    // Quick eligibility check before starting announcement
    const previewTarget = pickRandomTorpedoTarget(connectivity, vertexOwners, faceOwners, playerId);
    if (!previewTarget) {
        gameState.maxMovesPerTurn += 1;
        showFloatingText('+1 MOVE!', '#00FF00', originPos);
        gameLogger.log(actor, 'MYSTERY_BOX', null, { result: 'BONUS', message: '+1 MOVE!' });
        updateLogUI();
        updateTurnUI();
        return;
    }

    // Pause input & turn switching while the 3-stage torpedo sequence plays out
    gameState.pendingTorpedoes = (gameState.pendingTorpedoes || 0) + 1;
    gameState.isInputLocked = true;
    const staggerMs = (gameState.pendingTorpedoes - 1) * (timing.torpedoAnnounceDelay + 400);

    // STAGE 1: Announce that the player got a Torpedo!
    showFloatingText('TORPEDO!', '#00EEFF', originPos);
    showTurnBanner(`${actor.name} GOT A TORPEDO! Launching...`, new THREE.Color(0x00eeff));
    if (orteliusMap && originPos) orteliusMap.addRipple(originPos, '#00eeff', 1400);

    const finishTorpedo = () => {
        if (!gameState) return;
        gameState.pendingTorpedoes = Math.max(0, (gameState.pendingTorpedoes || 1) - 1);
        if (gameState.isGameOver) return;

        if (gameState.pendingTorpedoes === 0) {
            if (gameState.movesInTurn >= gameState.maxMovesPerTurn) {
                switchTurn();
            } else {
                const active = gameState.players[gameState.currentPlayerIndex];
                if (active && active.type === 'human') {
                    gameState.isInputLocked = false;
                }
                updateTurnUI();
            }
        }
    };

    const runLaunchAndTravel = () => {
        if (!gameState || gameState.isGameOver) {
            finishTorpedo();
            return;
        }

        // Pick random opponent puck right as torpedo launches (handles back-to-back torpedoes cleanly)
        const target = pickRandomTorpedoTarget(connectivity, vertexOwners, faceOwners, playerId);
        if (!target) {
            finishTorpedo();
            return;
        }

        const { vertexIdx, victimId } = target;
        const victim = gameState.players[victimId];
        const targetPos = connectivity.vertices[vertexIdx];
        const vCoord = formatVertexCoord(connectivity, vertexIdx);

        // STAGE 2: Rotate camera to watch the torpedo glide to its random target
        rotateToVertex(vertexIdx);
        if (orteliusMap && originPos && targetPos && timing.torpedoTravelDelay > 0) {
            orteliusMap.addTorpedoTrack(originPos, targetPos, timing.torpedoTravelDelay);
        }

        const executeImpact = () => {
            if (!gameState || gameState.isGameOver) {
                finishTorpedo();
                return;
            }

            // Recompute affected unclaimed faces at exact impact moment
            const unclaimedFaces = [];
            if (vertexOwners.get(vertexIdx) === victimId) {
                vertexOwners.delete(vertexIdx);
                if (aiMoveTrail) aiMoveTrail.removeMove(vertexIdx);
                createFlyingPuck(vertexIdx, targetPos);
                setPuckScale(vertexIdx, 0);
                setPointColor(vertexIdx, 0.533, 0.533, 0.533);
                vertexInstancedMesh.instanceColor.needsUpdate = true;

                for (let fIdx = 0; fIdx < connectivity.faces.length; fIdx++) {
                    if (faceOwners.get(fIdx) === victimId && connectivity.faces[fIdx].indices.includes(vertexIdx)) {
                        faceOwners.delete(fIdx);
                        if (gameState.scores[victimId] > 0) {
                            gameState.scores[victimId]--;
                        }
                        resetFaceColorToDefault(connectivity, fIdx);
                        unclaimedFaces.push(fIdx);
                    }
                }
                if (unclaimedFaces.length > 0) {
                    goldbergMesh.geometry.attributes.color.needsUpdate = true;
                }
            }

            // STAGE 3: Impact splash, ripple, banner, and log
            createTorpedoSplash(targetPos);
            if (orteliusMap) orteliusMap.addRipple(targetPos, '#00eeff', 2400);

            showFloatingText(`TORPEDO HIT! ${vCoord}`, '#00EEFF', targetPos);
            showTurnBanner(
                `TORPEDO HIT ${victim ? victim.name : `P${victimId + 1}`} at ${vCoord}!`,
                new THREE.Color(0x00eeff)
            );

            gameLogger.log(actor, 'TORPEDO_STRIKE', vertexIdx, {
                victimId,
                coord: vCoord,
                unclaimedTiles: unclaimedFaces.length
            });
            updateLogUI();
            updateTurnUI();
            if (orteliusMap && orteliusMap.visible) orteliusMap.render();

            if (timing.torpedoImpactDelay > 0) {
                setTimeout(finishTorpedo, timing.torpedoImpactDelay);
            } else {
                finishTorpedo();
            }
        };

        createTorpedoTravel(originPos, targetPos, timing.torpedoTravelDelay, executeImpact);
    };

    const announceWait = timing.torpedoAnnounceDelay + staggerMs;
    if (announceWait > 0) {
        setTimeout(runLaunchAndTravel, announceWait);
    } else {
        runLaunchAndTravel();
    }
}

function createTorpedoSplash(position) {
    const normal = position.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

    // Double concentric underwater shockwave rings + vertical water plume (slower, readable 2.4s animation)
    const ringGeo1 = new THREE.RingGeometry(0.06, 0.13, 28);
    const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x00eeff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.quaternion.copy(quat);
    ring1.position.copy(position).add(normal.clone().multiplyScalar(0.05));
    gameGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(0.04, 0.09, 28);
    const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xaaffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.quaternion.copy(quat);
    ring2.position.copy(position).add(normal.clone().multiplyScalar(0.07));
    gameGroup.add(ring2);

    const plumeGeo = new THREE.ConeGeometry(0.12, 0.55, 12);
    const plumeMat = new THREE.MeshBasicMaterial({
        color: 0x33ddff,
        transparent: true,
        opacity: 0.85
    });
    const plume = new THREE.Mesh(plumeGeo, plumeMat);
    plume.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    plume.position.copy(position).add(normal.clone().multiplyScalar(0.12));
    gameGroup.add(plume);

    const startTime = Date.now();
    const duration = 2400;
    function animateSplash() {
        const progress = (Date.now() - startTime) / duration;
        if (progress >= 1) {
            gameGroup.remove(ring1);
            gameGroup.remove(ring2);
            gameGroup.remove(plume);
            ringGeo1.dispose(); ringMat1.dispose();
            ringGeo2.dispose(); ringMat2.dispose();
            plumeGeo.dispose(); plumeMat.dispose();
            return;
        }
        const ease = 1 - Math.pow(1 - progress, 2);
        const s1 = 1 + ease * 5.0;
        ring1.scale.set(s1, s1, 1);
        ringMat1.opacity = 0.95 * (1 - progress);

        const p2 = Math.max(0, (progress - 0.15) / 0.85);
        const s2 = 1 + p2 * 4.2;
        ring2.scale.set(s2, s2, 1);
        ringMat2.opacity = 0.85 * (1 - p2);

        const plumeScaleY = Math.sin(Math.min(1, progress * 1.4) * Math.PI);
        plume.scale.set(1 + progress * 1.4, Math.max(0.01, plumeScaleY * 1.3), 1 + progress * 1.4);
        plumeMat.opacity = 0.85 * (1 - progress);

        requestAnimationFrame(animateSplash);
    }
    animateSplash();
}

function openMysteryBox(playerId, faceIdx, instanceId) {
    // Hide the box
    const dummy = new THREE.Object3D();
    dummy.scale.set(0, 0, 0);
    mysteryBoxMesh.setMatrixAt(instanceId, dummy.matrix);
    mysteryBoxMesh.instanceMatrix.needsUpdate = true;

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const centroid = getFaceCentroid(connectivity, faceIdx);
    const currentPlayer = gameState.players[playerId];

    // Check if any opponent has pucks on the board (for Torpedo eligibility)
    let hasOpponentPucks = false;
    for (const owner of vertexOwners.values()) {
        if (owner !== playerId) {
            hasOpponentPucks = true;
            break;
        }
    }

    const reward = rollMysteryBoxReward({ hasOpponentPucks });

    if (reward.type === 'BOMB') {
        detonateTile(faceIdx, playerId, 'BOMB_TRIGGERED');
        return;
    }

    if (reward.type === 'BONUS') {
        gameState.maxMovesPerTurn += reward.moveDelta;
        showFloatingText(reward.message, reward.color, centroid);
        gameLogger.log(currentPlayer, 'MYSTERY_BOX', faceIdx, { result: 'BONUS', message: reward.message });
    } else if (reward.type === 'PENALTY') {
        const penaltyAmount = Math.abs(reward.moveDelta || 1);
        const pen = applyMovePenalty(gameState.movesInTurn, gameState.maxMovesPerTurn, penaltyAmount);
        gameState.maxMovesPerTurn = pen.newMaxMoves;
        if (pen.carryover > 0) {
            currentPlayer.nextTurnPenalty = (currentPlayer.nextTurnPenalty || 0) + pen.carryover;
        }
        const msg = pen.carryover > 0 ? `-${pen.carryover} MOVE NEXT TURN!` : reward.message;
        showFloatingText(msg, reward.color, centroid);
        showTurnBanner(`${currentPlayer.name}: ${msg}`, new THREE.Color(0xff8800));
        gameLogger.log(currentPlayer, 'MYSTERY_BOX', faceIdx, {
            result: 'PENALTY',
            message: msg,
            appliedNow: pen.appliedNow,
            carryover: pen.carryover
        });
    } else if (reward.type === 'TORPEDO') {
        gameLogger.log(currentPlayer, 'MYSTERY_BOX', faceIdx, { result: 'TORPEDO', message: reward.message });
        launchTorpedo(playerId, centroid);
    } else if (reward.type === 'NUKE') {
        currentPlayer.nukes = (currentPlayer.nukes || 0) + 1;
        showFloatingText('NUKE SAVED!', reward.color, centroid);
        showTurnBanner(`${currentPlayer.name} gained a NUKE!`, new THREE.Color(0xff66ff));
        gameLogger.log(currentPlayer, 'MYSTERY_BOX', faceIdx, {
            result: 'NUKE',
            message: `Saved NUKE (total: ${currentPlayer.nukes})`
        });
    }

    updateTurnUI();
    updateLogUI();
}

function createFlyingPuck(vIdx, position) {
    const geometry = new THREE.CylinderGeometry(0.15, 0.15, 0.1, 16);
    const material = new THREE.MeshStandardMaterial({
        color: 0x333333,
        emissive: 0x110000
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);

    // Orient to normal (approx)
    mesh.lookAt(new THREE.Vector3(0, 0, 0));

    gameGroup.add(mesh);

    // Animate
    const startTime = Date.now();
    const duration = 2400; // 2.4 seconds
    const direction = position.clone().normalize();
    const randomOffset = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.5);
    direction.add(randomOffset).normalize();

    function animatePuck() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
            gameGroup.remove(mesh);
            geometry.dispose();
            material.dispose();
            return;
        }

        mesh.position.add(direction.clone().multiplyScalar(0.012));
        mesh.rotation.x += 0.08;
        mesh.rotation.z += 0.08;
        material.opacity = 1 - progress;
        material.transparent = true;

        requestAnimationFrame(animatePuck);
    }
    animatePuck();
}

function createMushroomCloud(position, isNuke = false) {
    const stemGeo = new THREE.CylinderGeometry(0.18, 0.1, 0.9, 10);
    const stemMat = new THREE.MeshBasicMaterial({
        color: isNuke ? 0xff44dd : 0xff4400,
        transparent: true,
        opacity: 0.88
    });
    const stem = new THREE.Mesh(stemGeo, stemMat);

    const capGeo = new THREE.SphereGeometry(isNuke ? 0.65 : 0.52, 16, 16);
    const capMat = new THREE.MeshBasicMaterial({
        color: isNuke ? 0xff00aa : 0xff2200,
        transparent: true,
        opacity: 0.88
    });
    const cap = new THREE.Mesh(capGeo, capMat);

    const shockGeo = new THREE.RingGeometry(0.12, 0.22, 28);
    const shockMat = new THREE.MeshBasicMaterial({
        color: isNuke ? 0xff88ff : 0xffaa33,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
    });
    const shock = new THREE.Mesh(shockGeo, shockMat);
    shock.rotation.x = -Math.PI / 2;
    shock.position.set(0, 0.06, 0);

    const cloud = new THREE.Group();
    cloud.add(stem);
    cloud.add(cap);
    cloud.add(shock);

    const normal = position.clone().normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    cloud.quaternion.copy(quaternion);
    cloud.position.copy(position);

    stem.position.set(0, 0.42, 0);
    cap.position.set(0, 0.85, 0);

    gameGroup.add(cloud);

    const startTime = Date.now();
    const duration = isNuke ? 3400 : 2400; // Slower dramatic animation (3.4s Nuke, 2.4s Bomb)

    function animateCloud() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
            gameGroup.remove(cloud);
            stemGeo.dispose(); stemMat.dispose();
            capGeo.dispose(); capMat.dispose();
            shockGeo.dispose(); shockMat.dispose();
            return;
        }

        const ease = 1 - Math.pow(1 - progress, 2);
        const maxScale = isNuke ? 2.6 : 1.9;
        const scale = 0.55 + ease * maxScale;
        cloud.scale.set(scale, scale, scale);

        const shockScale = 1 + ease * (isNuke ? 4.0 : 2.8);
        shock.scale.set(shockScale, shockScale, 1);
        shockMat.opacity = 0.9 * (1 - progress);

        cloud.position.add(normal.clone().multiplyScalar(0.0004));

        if (progress > 0.55) {
            stemMat.color.setHex(0x555555);
            capMat.color.setHex(isNuke ? 0x552244 : 0x333333);
        }

        stemMat.opacity = 0.88 * (1 - progress);
        capMat.opacity = 0.88 * (1 - progress);

        requestAnimationFrame(animateCloud);
    }
    animateCloud();
}

function showFloatingText(text, color, position) {
    const div = document.createElement('div');
    div.innerText = text;
    div.style.position = 'absolute';
    div.style.color = color;
    div.style.fontFamily = "'Press Start 2P', cursive";
    div.style.fontSize = '24px';
    div.style.textShadow = '2px 2px 0px black';
    div.style.pointerEvents = 'none';
    div.style.whiteSpace = 'nowrap';
    div.style.zIndex = '2000';
    document.body.appendChild(div);

    // Update position loop
    const startTime = Date.now();
    const duration = 2800;

    function updatePos() {
        const elapsed = Date.now() - startTime;
        if (elapsed >= duration) {
            div.remove();
            return;
        }

        // Project 3D to 2D
        const vector = position.clone();
        vector.project(camera);

        const x = (vector.x * .5 + .5) * window.innerWidth;
        const y = (-(vector.y * .5) + .5) * window.innerHeight;

        // Float up
        const floatOffset = (elapsed / duration) * 50;

        div.style.left = `${x}px`;
        div.style.top = `${y - floatOffset}px`;
        div.style.transform = 'translate(-50%, -50%)';
        div.style.opacity = 1 - (elapsed / duration);

        requestAnimationFrame(updatePos);
    }
    updatePos();
}

function setPuckScale(index, scale) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    if (!connectivity) return;
    const v = connectivity.vertices[index];

    const dummy = new THREE.Object3D();
    const normal = v.clone().normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

    dummy.position.copy(v);
    dummy.quaternion.copy(quaternion);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();

    vertexInstancedMesh.setMatrixAt(index, dummy.matrix);
    vertexInstancedMesh.instanceMatrix.needsUpdate = true;
}

let hoveredVertex = null;

function updateHover() {
    if (!goldbergMesh) return;

    // Never show hover preview pucks while input is locked or during an AI's turn
    const activePlayer = gameState ? gameState.players[gameState.currentPlayerIndex] : null;
    if (gameState && (gameState.isGameOver || gameState.isInputLocked || (activePlayer && activePlayer.type === 'ai'))) {
        if (hoveredVertex !== null) {
            if (!vertexOwners.has(hoveredVertex)) setPuckScale(hoveredVertex, 0);
            hoveredVertex = null;
        }
        return;
    }

    raycaster.setFromCamera(mouse, camera);

    // Raycast against the LAND (sphere), not the pucks
    const intersects = raycaster.intersectObject(goldbergMesh);

    if (intersects.length > 0) {
        // Fix: Convert world point to local point because the mesh (gameGroup) is rotating!
        // The vertices are stored in local space.
        const point = intersects[0].point.clone();
        goldbergMesh.worldToLocal(point);

        // Find closest vertex
        const connectivity = goldbergMesh.geometry.userData.connectivity;
        const vertices = connectivity.vertices;

        let minDist = Infinity;
        let closestIdx = -1;

        // Simple iteration is fast enough for < 1000 points
        for (let i = 0; i < vertices.length; i++) {
            const d = point.distanceToSquared(vertices[i]);
            if (d < minDist) {
                minDist = d;
                closestIdx = i;
            }
        }

        if (closestIdx !== -1 && minDist < 1.0) {
            if (hoveredVertex !== closestIdx) {
                // Un-hover previous
                if (hoveredVertex !== null && !vertexOwners.has(hoveredVertex)) {
                    setPuckScale(hoveredVertex, 0); // Hide
                }

                hoveredVertex = closestIdx;

                // Hover new
                if (!vertexOwners.has(hoveredVertex)) {
                    setPuckScale(hoveredVertex, 1); // Show
                }
            }
        } else {
            // Too far
            if (hoveredVertex !== null) {
                if (!vertexOwners.has(hoveredVertex)) {
                    setPuckScale(hoveredVertex, 0);
                }
                hoveredVertex = null;
            }
        }
    } else {
        // No intersection
        if (hoveredVertex !== null) {
            if (!vertexOwners.has(hoveredVertex)) {
                setPuckScale(hoveredVertex, 0);
            }
            hoveredVertex = null;
        }
    }
}

function showTurnBanner(text, color) {
    let banner = document.getElementById('turn-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'turn-banner';
        banner.style.position = 'absolute';
        banner.style.top = '15%'; // Move to top
        banner.style.left = '50%';
        banner.style.transform = 'translate(-50%, -50%)';
        banner.style.fontSize = '40px'; // Slightly smaller for pixel font
        banner.style.fontWeight = 'bold';
        banner.style.fontFamily = "'Press Start 2P', cursive"; // Retro Font
        banner.style.color = 'white';
        banner.style.textShadow = '4px 4px 0px black'; // Hard shadow
        banner.style.pointerEvents = 'none';
        banner.style.opacity = '0';
        banner.style.transition = 'opacity 0.5s';
        banner.style.zIndex = '1000';
        banner.style.textAlign = 'center';
        document.body.appendChild(banner);
    }

    banner.innerText = text;
    if (color) {
        banner.style.color = `#${color.getHexString()}`;
    } else {
        banner.style.color = 'white';
    }
    banner.style.opacity = '1';

    // Hide after 1.2 seconds
    setTimeout(() => {
        banner.style.opacity = '0';
    }, 1200);
}

function updateTurnUI() {
    let ui = document.getElementById('game-ui');
    if (!ui) {
        ui = document.createElement('div');
        ui.id = 'game-ui';
        document.body.appendChild(ui);
    }

    if (!gameState || !gameState.players) return;

    if (gameState.currentPlayerIndex < 0 || gameState.currentPlayerIndex >= gameState.players.length) return;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (!currentPlayer) return;

    // Calculate Stats
    let tilesLeft = 0;
    if (typeof goldbergMesh !== 'undefined' && goldbergMesh && goldbergMesh.geometry) {
        const connectivity = goldbergMesh.geometry.userData.connectivity;
        const faces = connectivity.faces;
        // Count unowned faces that have at least one empty vertex
        for (let i = 0; i < faces.length; i++) {
            if (!faceOwners.has(i)) {
                // Check if any vertex is free
                const face = faces[i];
                let hasFreeVertex = false;
                for (let j = 0; j < face.indices.length; j++) {
                    if (!vertexOwners.has(face.indices[j])) {
                        hasFreeVertex = true;
                        break;
                    }
                }
                if (hasFreeVertex) {
                    tilesLeft++;
                }
            }
        }
    }

    const movesLeft = Math.max(0, gameState.maxMovesPerTurn - gameState.movesInTurn);

    let scoresHtml = '';
    gameState.players.forEach((p, idx) => {
        if (p) {
            const nukeTag = p.nukes > 0
                ? ` <span style="color:#ff66ff; font-size:11px;">[NUKE×${p.nukes}]</span>`
                : '';
            scoresHtml += `<div style="color:#${p.color.getHexString()}">${p.name}: ${gameState.scores[idx]}${nukeTag}</div>`;
        }
    });

    const extraStatusHtml = gameState.pendingNukePlayerId !== null
        ? `<div style="margin-top:8px; color:#ff66ff;">NUKE ARMED!</div>`
        : gameState.noMovesNotice
            ? `<div style="margin-top:8px; color:#ff7744;">${gameState.noMovesNotice}</div>`
            : '';

    ui.innerHTML = `
        <div>Turn: <span style="color:#${currentPlayer.color.getHexString()}">${currentPlayer.name}</span></div>
        <div>Moves left: ${movesLeft}</div>
        <div style="margin-top: 10px; color: #ffcc00;">Tiles left: ${tilesLeft}</div>
        ${extraStatusHtml}
        <br>
        <div>Scores:</div>
        ${scoresHtml}
    `;

    // Show Nuke button whenever the active human player has saved nukes
    const nukeBtn = document.getElementById('nuke-btn');
    if (nukeBtn) {
        const canUseNuke = !gameState.isGameOver && !gameState.isInputLocked && currentPlayer.type === 'human' && (currentPlayer.nukes || 0) > 0;
        const isArmed = gameState.pendingNukePlayerId === currentPlayer.id;
        nukeBtn.style.display = (canUseNuke || isArmed) ? 'inline-block' : 'none';
        nukeBtn.innerText = isArmed ? 'CANCEL NUKE' : `NUKE (${currentPlayer.nukes || 0})`;
        nukeBtn.style.background = isArmed ? '#990066' : '#550055';
        nukeBtn.style.borderColor = isArmed ? '#ff88ff' : '#ff44ff';
    }

    // Show Pass button for human players on a full board so they can never deadlock
    const passBtn = document.getElementById('pass-turn-btn');
    if (passBtn && goldbergMesh && goldbergMesh.geometry) {
        const connectivity = goldbergMesh.geometry.userData.connectivity;
        const boardFull = connectivity && vertexOwners.size === connectivity.vertices.length;
        const canPass = !gameState.isGameOver && currentPlayer.type === 'human' && boardFull && gameState.pendingNukePlayerId === null;
        passBtn.style.display = canPass ? 'inline-block' : 'none';
    }

    if (orteliusMap && orteliusMap.visible) {
        orteliusMap.render();
    }
}

function createControlsUI(musicUrl) {
    let controls = document.getElementById('controls-ui');
    if (!controls) {
        controls = document.createElement('div');
        controls.id = 'controls-ui';
        document.body.appendChild(controls);
    }
    controls.innerHTML = '';

    // Globe / Ortelius 2D Map toggle button
    const mapBtn = document.createElement('button');
    mapBtn.id = 'map-toggle-btn';
    mapBtn.innerText = (orteliusMap && orteliusMap.visible) ? 'GLOBE' : 'MAP';
    mapBtn.title = 'Switch between 3D Globe and Ortelius Oval 2D Map';
    mapBtn.addEventListener('click', () => {
        if (!orteliusMap) return;
        const isMap = orteliusMap.toggle();
        mapBtn.innerText = isMap ? 'GLOBE' : 'MAP';
        mapBtn.style.color = isMap ? '#ffcc00' : 'white';
    });
    controls.appendChild(mapBtn);

    // Built-in Game Log drawer toggle button
    const logBtn = document.createElement('button');
    logBtn.id = 'log-toggle-btn';
    logBtn.innerText = 'LOG';
    logBtn.title = 'Toggle Game Log & JSON Export';
    if (logDrawer && logDrawer.isOpen) logBtn.style.color = '#ffcc00';
    logBtn.addEventListener('click', () => {
        if (!logDrawer) return;
        const open = logDrawer.toggle();
        logBtn.style.color = open ? '#ffcc00' : 'white';
    });
    controls.appendChild(logBtn);

    // Saved Nuke arm/cancel button (shown on human player's turn when they hold >= 1 Nuke)
    const nukeBtn = document.createElement('button');
    nukeBtn.id = 'nuke-btn';
    nukeBtn.innerText = 'NUKE (0)';
    nukeBtn.title = 'Arm a saved Nuke and click any tile to strike (saveable across turns)';
    nukeBtn.style.display = 'none';
    nukeBtn.style.color = '#ff88ff';
    nukeBtn.addEventListener('click', () => {
        if (!gameState || gameState.isGameOver) return;
        const cur = gameState.players[gameState.currentPlayerIndex];
        if (!cur || cur.type !== 'human') return;
        if (gameState.pendingNukePlayerId === cur.id) {
            gameState.pendingNukePlayerId = null;
        } else if ((cur.nukes || 0) > 0) {
            gameState.pendingNukePlayerId = cur.id;
        }
        updateNukeBanner();
        updateTurnUI();
    });
    controls.appendChild(nukeBtn);

    // Pass Turn button (shown on full boards when human has no productive move)
    const passBtn = document.createElement('button');
    passBtn.id = 'pass-turn-btn';
    passBtn.innerText = 'PASS';
    passBtn.title = 'Skip turn when no moves remain';
    passBtn.style.display = 'none';
    passBtn.style.color = '#ffaa44';
    passBtn.addEventListener('click', () => {
        if (!gameState || gameState.isGameOver) return;
        const cur = gameState.players[gameState.currentPlayerIndex];
        if (cur && cur.type === 'human') {
            handleNoMovesForPlayer(cur);
        }
    });
    controls.appendChild(passBtn);

    // Only add Mute button if music is playing
    if (musicUrl) {
        const muteBtn = document.createElement('button');
        muteBtn.innerText = 'MUTE';

        muteBtn.addEventListener('click', () => {
            const isMuted = audioController.toggleMute();
            muteBtn.innerText = isMuted ? 'UNMUTE' : 'MUTE';
            muteBtn.style.color = isMuted ? '#ff5555' : 'white';
        });

        controls.appendChild(muteBtn);
    }
}

// Setup Screen Logic
const setupScreen = document.getElementById('setup-screen');
const colorContainer = document.getElementById('color-container');
const startBtn = document.getElementById('start-btn');

const defaultColors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00'];
let numPlayers = 2;

const playerConfigs = []; // Store player configs globally
const colorPalette = [
    '#FF3333', '#33FF33', '#3333FF', '#FFFF33',
    '#33FFFF', '#FF33FF', '#FF8800', '#8833FF',
    '#CCFF00', '#FF88CC', '#00CCAA', '#DDAAFF',
    '#AA6644', '#AAFFDD', '#FFBB88', '#FFFFFF'
];

// Initialize default configs
function initPlayerConfigs() {
    playerConfigs.length = 0;
    for (let i = 0; i < numPlayers; i++) {
        // Default P2 to AI-Hard
        if (i === 1) {
            playerConfigs.push({
                color: defaultColors[i] || colorPalette[i % colorPalette.length],
                type: 'ai',
                difficulty: 'hard'
            });
        } else {
            playerConfigs.push({
                color: defaultColors[i] || colorPalette[i % colorPalette.length],
                type: 'human',
                difficulty: null
            });
        }
    }
}

function updateColorPickers() {
    colorContainer.innerHTML = '';

    // Ensure configs match numPlayers
    if (playerConfigs.length < numPlayers) {
        for (let i = playerConfigs.length; i < numPlayers; i++) {
            playerConfigs.push({
                color: colorPalette[i % colorPalette.length],
                type: 'human',
                difficulty: null
            });
        }
    } else if (playerConfigs.length > numPlayers) {
        playerConfigs.length = numPlayers;
    }

    // Main Container (Flex)
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    container.style.gap = '10px';
    container.style.justifyContent = 'center'; // Center the whole block
    container.style.alignItems = 'center';
    container.style.width = '100%';
    container.style.marginBottom = '20px';

    const boxSize = '44px'; // Size for both tiles and buttons

    // Render Tiles
    playerConfigs.forEach((config, i) => {
        const tile = document.createElement('div');
        tile.className = 'player-tile';
        tile.style.width = boxSize;
        tile.style.height = boxSize;
        tile.style.boxSizing = 'border-box'; // Ensure border doesn't add to size
        tile.style.backgroundColor = config.color;
        tile.style.borderRadius = '5px';
        tile.style.display = 'flex';
        tile.style.flexDirection = 'column';
        tile.style.alignItems = 'center';
        tile.style.justifyContent = 'center';
        tile.style.cursor = 'pointer';
        tile.style.border = '2px solid white';
        tile.style.boxShadow = '2px 2px 4px rgba(0,0,0,0.5)';
        tile.style.position = 'relative';

        // Player Name (or Number)
        const name = document.createElement('span');
        name.innerText = `P${i + 1}`;
        name.style.fontFamily = "'Press Start 2P', cursive";
        name.style.fontSize = '8px';
        name.style.color = 'white';
        name.style.textShadow = '1px 1px 0 #000';
        name.style.pointerEvents = 'none';
        tile.appendChild(name);

        // AI / Model Label & Tooltip
        if (config.type === 'ai') {
            const strat = getStrategy(config.difficulty);
            tile.title = `P${i + 1}: ${strat ? strat.name : config.difficulty}`;
            const aiLabel = document.createElement('span');
            aiLabel.innerText = strat && strat.kind === 'model' ? getStrategyShortName(strat.id) : 'AI';
            aiLabel.style.fontFamily = "'Press Start 2P', cursive";
            aiLabel.style.fontSize = '6px';
            aiLabel.style.color = strat && strat.kind === 'model' ? '#88ff88' : '#ffcc00';
            aiLabel.style.textShadow = '1px 1px 0 #000';
            aiLabel.style.position = 'absolute';
            aiLabel.style.bottom = '2px';
            aiLabel.style.pointerEvents = 'none';
            tile.appendChild(aiLabel);
        } else {
            tile.title = `P${i + 1}: Human`;
        }

        tile.onclick = () => openPlayerSettings(i);
        container.appendChild(tile);
    });

    // Add [+] Button
    if (numPlayers < 8) {
        const addBtn = document.createElement('button');
        addBtn.innerText = '+';
        addBtn.className = 'nes-btn is-primary'; // Attempt to match style if exists, or custom
        // Custom style to match tiles
        addBtn.style.width = boxSize;
        addBtn.style.height = boxSize;
        addBtn.style.boxSizing = 'border-box'; // Ensure border doesn't add to size
        addBtn.style.padding = '0';
        addBtn.style.display = 'flex';
        addBtn.style.alignItems = 'center';
        addBtn.style.justifyContent = 'center';
        addBtn.style.fontFamily = "'Press Start 2P', cursive";
        addBtn.style.fontSize = '16px';
        addBtn.style.cursor = 'pointer';
        addBtn.style.backgroundColor = '#444';
        addBtn.style.color = '#fff';
        addBtn.style.border = '2px solid white';
        addBtn.style.borderRadius = '5px';
        addBtn.style.boxShadow = '2px 2px 4px rgba(0,0,0,0.5)';

        addBtn.onclick = () => {
            numPlayers++;
            updateColorPickers();
        };
        container.appendChild(addBtn);
    }

    // Add [-] Button (if > 2)
    if (numPlayers > 2) {
        const removeBtn = document.createElement('button');
        removeBtn.innerText = '-';
        // Custom style to match tiles
        removeBtn.style.width = boxSize;
        removeBtn.style.height = boxSize;
        removeBtn.style.boxSizing = 'border-box'; // Ensure border doesn't add to size
        removeBtn.style.padding = '0';
        removeBtn.style.display = 'flex';
        removeBtn.style.alignItems = 'center';
        removeBtn.style.justifyContent = 'center';
        removeBtn.style.fontFamily = "'Press Start 2P', cursive";
        removeBtn.style.fontSize = '16px';
        removeBtn.style.cursor = 'pointer';
        removeBtn.style.backgroundColor = '#444';
        removeBtn.style.color = '#fff';
        removeBtn.style.border = '2px solid white';
        removeBtn.style.borderRadius = '5px';
        removeBtn.style.boxShadow = '2px 2px 4px rgba(0,0,0,0.5)';

        removeBtn.onclick = () => {
            numPlayers--;
            updateColorPickers();
        };
        container.appendChild(removeBtn);
    }

    colorContainer.appendChild(container);
}

function openPlayerSettings(playerIndex) {
    const config = playerConfigs[playerIndex];

    // Create Modal
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.background = 'rgba(0,0,0,0.8)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '4000';

    const content = document.createElement('div');
    content.style.background = '#222';
    content.style.padding = '20px';
    content.style.borderRadius = '10px';
    content.style.border = '2px solid white';
    content.style.width = 'min(360px, 92vw)';
    content.style.maxHeight = '90vh';
    content.style.overflowY = 'auto';
    content.style.textAlign = 'center';
    content.style.fontFamily = "'Press Start 2P', cursive";
    content.style.color = 'white';

    // Color Picker
    const colorLabel = document.createElement('div');
    colorLabel.innerText = "Select Color:";
    colorLabel.style.marginBottom = '10px';
    colorLabel.style.fontSize = '12px';
    content.appendChild(colorLabel);

    const colorGrid = document.createElement('div');
    colorGrid.style.display = 'grid';
    colorGrid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    colorGrid.style.gap = '5px';
    colorGrid.style.marginBottom = '20px';

    colorPalette.forEach(color => {
        const swatch = document.createElement('div');
        swatch.style.backgroundColor = color;
        swatch.style.height = '30px';
        swatch.style.cursor = 'pointer';
        swatch.style.border = config.color === color ? '2px solid white' : '1px solid #555';

        swatch.onclick = () => {
            config.color = color;
            // Update UI immediately
            Array.from(colorGrid.children).forEach(c => c.style.border = '1px solid #555');
            swatch.style.border = '2px solid white';
        };
        colorGrid.appendChild(swatch);
    });
    content.appendChild(colorGrid);

    // Type Selection
    const typeLabel = document.createElement('div');
    typeLabel.innerText = "Player Type:";
    typeLabel.style.marginBottom = '10px';
    typeLabel.style.fontSize = '12px';
    content.appendChild(typeLabel);

    const typeGrid = document.createElement('div');
    typeGrid.style.display = 'grid';
    typeGrid.style.gridTemplateColumns = 'repeat(2, 1fr)'; // 2x2 grid
    typeGrid.style.gap = '10px';
    typeGrid.style.marginBottom = '20px';

    const builtinLabels = {
        easy: 'AI - EASY',
        medium: 'AI - MED',
        hard: 'AI - HARD'
    };
    const aiStrategies = getSelectableAIStrategies();
    const typeOptions = [
        { label: 'HUMAN', type: 'human', difficulty: null, kind: 'human' },
        ...aiStrategies.map(s => ({
            label: s.kind === 'builtin' ? (builtinLabels[s.id] || s.name) : s.name,
            type: 'ai',
            difficulty: s.id,
            kind: s.kind
        }))
    ];

    typeOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.label;
        btn.style.fontFamily = "'Press Start 2P', cursive";
        btn.style.fontSize = opt.kind === 'model' ? '8px' : '10px';
        btn.style.lineHeight = '1.35';
        btn.style.padding = '10px 6px';
        btn.style.cursor = 'pointer';
        btn.style.border = opt.kind === 'model' ? '2px solid #88ff88' : '2px solid white';
        btn.style.backgroundColor = '#444';
        btn.style.color = '#fff';

        // Highlight if selected
        const isSelected = (config.type === opt.type && config.difficulty === opt.difficulty);
        if (isSelected) {
            btn.style.backgroundColor = '#fff';
            btn.style.color = '#000';
        }

        btn.onclick = () => {
            config.type = opt.type;
            config.difficulty = opt.difficulty;

            // Update UI
            Array.from(typeGrid.children).forEach(b => {
                b.style.backgroundColor = '#444';
                b.style.color = '#fff';
            });
            btn.style.backgroundColor = '#fff';
            btn.style.color = '#000';
        };
        typeGrid.appendChild(btn);
    });
    content.appendChild(typeGrid);

    // Close Button
    const closeBtn = document.createElement('button');
    closeBtn.innerText = "DONE";
    closeBtn.style.padding = '10px 20px';
    closeBtn.style.fontFamily = "'Press Start 2P', cursive";
    closeBtn.style.background = '#444';
    closeBtn.style.color = 'white';
    closeBtn.style.border = '2px solid white';
    closeBtn.style.cursor = 'pointer';

    closeBtn.onclick = () => {
        modal.remove();
        updateColorPickers(); // Refresh tiles
    };
    content.appendChild(closeBtn);

    modal.appendChild(content);
    document.body.appendChild(modal);
}

initPlayerConfigs(); // Init default configs
updateColorPickers(); // Init UI

const tournamentModal = new TournamentModal();

document.getElementById('rules-btn').addEventListener('click', () => {
    window.location.href = 'rules/';
});

const tournamentBtn = document.getElementById('tournament-btn');
if (tournamentBtn) {
    tournamentBtn.addEventListener('click', () => {
        tournamentModal.open();
    });
}

document.getElementById('menu-btn').addEventListener('click', () => {
    window.location.reload();
});

startBtn.addEventListener('click', startGame);

function resolvePlayerName(config, index, allConfigs) {
    if (config.type === 'ai') {
        const strat = getStrategy(config.difficulty);
        if (strat && strat.kind === 'model') {
            const dupCount = allConfigs.filter(c => c.type === 'ai' && c.difficulty === config.difficulty).length;
            return dupCount > 1 ? `P${index + 1} (${strat.name})` : strat.name;
        }
    }
    return `Player ${index + 1}`;
}

function startGame() {
    const mapSize = document.getElementById('map-size').value;
    const movesPerTurn = parseInt(document.getElementById('moves-per-turn').value);
    const musicUrl = document.getElementById('music-select').value;

    const playerCount = numPlayers; // Use numPlayers directly
    const activeConfigs = playerConfigs.slice(0, playerCount);
    const players = [];

    for (let i = 0; i < playerCount; i++) {
        const config = activeConfigs[i];
        players.push({
            id: i,
            name: resolvePlayerName(config, i, activeConfigs),
            color: new THREE.Color(config.color),
            lastPuckIndex: null,
            type: config.type,
            difficulty: config.difficulty
        });
    }

    // Update Params
    params.mapSize = mapSize;
    params.playerCount = playerCount;

    // Hide Screen
    setupScreen.style.display = 'none';
    document.getElementById('menu-btn').style.display = 'flex'; // Show Menu Button

    // Start Game
    launchMatch({ mapSize, movesPerTurn, musicUrl, players });
}

function launchMatch({ mapSize = 'Medium', movesPerTurn = 3, musicUrl = '', players = null, speed = null } = {}) {
    if (speed) {
        window.__landGameSpeed = speed;
    }

    const existingGameOver = document.getElementById('game-over-screen');
    if (existingGameOver) existingGameOver.remove();

    const resolvedPlayers = (players || []).map((p, i) => ({
        id: i,
        name: p.name || `Player ${i + 1}`,
        color: p.color instanceof THREE.Color ? p.color : new THREE.Color(p.color || colorPalette[i % colorPalette.length]),
        lastPuckIndex: null,
        type: p.type || 'human',
        difficulty: p.difficulty || 'medium',
        nukes: 0
    }));

    params.mapSize = mapSize;
    params.playerCount = resolvedPlayers.length;

    setupScreen.style.display = 'none';
    document.getElementById('menu-btn').style.display = 'flex';

    initGame(resolvedPlayers, movesPerTurn, musicUrl);

    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const gameLoggerDetails = {
        mapSize: params.mapSize,
        hexCount: params.hexCount,
        totalFaces: connectivity ? connectivity.faces.length : 0,
        totalVertices: connectivity ? connectivity.vertices.length : 0,
        maxMoves: movesPerTurn,
        music: musicUrl
    };
    gameLogger.reset(gameLoggerDetails, resolvedPlayers);
    gameLogger.log(null, 'GAME_START', null, gameLoggerDetails);
    updateLogUI();
    return gameLogger.gameId;
}

function initGame(players, movesPerTurn, musicUrl) {
    const resolvedMoves = movesPerTurn || parseInt(document.getElementById('moves-per-turn').value) || 3;
    // Initialize Game State
    gameState = {
        players: players,
        currentPlayerIndex: 0,
        movesInTurn: 0,
        maxMovesPerTurn: resolvedMoves,
        defaultMaxMovesPerTurn: resolvedMoves,
        scores: new Array(players.length).fill(0),
        pucksPlacedInTurn: new Set(),
        animationDelay: 0,
        isInputLocked: players[0]?.type === 'ai',
        isGameOver: false,
        pendingNukePlayerId: null,
        pendingTorpedoes: 0,
        consecutiveNoMoveTurns: 0,
        noMovesNotice: ''
    };
    updateNukeBanner();
    isAutoRotating = true;
    if (interactionTimeout) clearTimeout(interactionTimeout);

    createGeometry();

    // Start Music
    const availableSongs = [
        'music/woodie_guthrie.mid'
    ];

    if (musicUrl === 'random') {
        const playRandomSong = () => {
            const randomSong = availableSongs[Math.floor(Math.random() * availableSongs.length)];
            console.log(`Playing Random Song: ${randomSong}`);

            audioController.load(randomSong).then(() => {
                audioController.init().then(() => {
                    audioController.play();
                    const randomTempo = Math.floor(230 * (0.8 + Math.random() * 0.4));
                    audioController.currentTempo = randomTempo;
                    console.log(`Random Tempo: ${randomTempo}`);
                });
            });
        };

        audioController.onEnded = playRandomSong;
        playRandomSong();
    } else if (musicUrl) {
        audioController.onEnded = null; // Disable external loop
        audioController.load(musicUrl).then(() => {
            audioController.init().then(() => {
                audioController.play();
            });
        });
    } else {
        audioController.stop();
    }

    createControlsUI(musicUrl);

    // Startup Banner Sequence
    showTurnBanner("The Game of Land", new THREE.Color(0xffffff));

    // Validate Graph Connectivity
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const faces = connectivity.faces;
    const edgeToFaces = connectivity.edgeToFaces;
    let disconnectedFaces = 0;

    for (let i = 0; i < faces.length; i++) {
        const face = faces[i];
        const indices = face.indices;
        let neighborCount = 0;

        for (let j = 0; j < indices.length; j++) {
            const v1 = indices[j];
            const v2 = indices[(j + 1) % indices.length];
            const key = v1 < v2 ? `${v1}_${v2}` : `${v2}_${v1}`;
            if (edgeToFaces[key] && edgeToFaces[key].length > 0) {
                neighborCount++;
            }
        }

        const expected = face.type === 'pentagon' ? 5 : 6;
        if (neighborCount < expected) {
            console.warn(`Face ${i} (${face.type}) has only ${neighborCount} neighbors! Expected ${expected}.`);
            disconnectedFaces++;
        }
    }

    if (disconnectedFaces > 0) {
        console.error(`Found ${disconnectedFaces} faces with missing neighbors! Graph is disconnected.`);
    } else {
        console.log("Graph connectivity verified: All faces have correct neighbor counts.");
    }

    const startTiming = getSpeedProfile();
    setTimeout(() => {
        if (!gameState || gameState.isGameOver) return;
        const firstPlayer = gameState.players[gameState.currentPlayerIndex];
        showTurnBanner(`${firstPlayer.name}'s Turn`, firstPlayer.color);

        // Fix: Check if first player is AI and trigger turn
        setTimeout(() => {
            if (!gameState || gameState.isGameOver) return;
            if (firstPlayer.type === 'ai') {
                handleAITurn(firstPlayer);
            }
        }, startTiming.turnBannerDelay);
    }, startTiming.startupDelay);
}

// Programmatic control & URL autoplay for integrated browser testing
window.__landGame = {
    startMatch(options = {}) {
        const defaultPlayers = [
            { name: 'AI-1', type: 'ai', difficulty: 'hard', color: colorPalette[0] },
            { name: 'AI-2', type: 'ai', difficulty: 'medium', color: colorPalette[1] }
        ];
        return launchMatch({
            mapSize: options.mapSize || 'Small',
            movesPerTurn: options.movesPerTurn || 3,
            musicUrl: options.musicUrl || '',
            speed: options.speed || 'fast',
            players: options.players || defaultPlayers
        });
    },
    setSpeed(mode) {
        window.__landGameSpeed = mode;
    },
    getState() {
        const connectivity = goldbergMesh ? goldbergMesh.geometry.userData.connectivity : null;
        return {
            gameId: gameLogger.gameId,
            status: gameLogger.status,
            isGameOver: gameState ? gameState.isGameOver : false,
            turn: gameLogger.turnNumber,
            currentPlayerIndex: gameState ? gameState.currentPlayerIndex : -1,
            scores: gameState ? [...gameState.scores] : [],
            players: gameState ? gameState.players.map(p => ({ id: p.id, name: p.name, type: p.type, difficulty: p.difficulty })) : [],
            totalFaces: connectivity ? connectivity.faces.length : 0,
            totalVertices: connectivity ? connectivity.vertices.length : 0,
            claimedFaces: faceOwners.size,
            claimedVertices: vertexOwners.size,
            eventCount: gameLogger.getHistory().length,
            summary: gameLogger.summary
        };
    },
    flushLogs() {
        return gameLogger.flush();
    },
    openTournament() {
        tournamentModal.open();
    },
    getStrategies() {
        return getSelectableAIStrategies().map(s => ({ id: s.id, name: s.name, kind: s.kind }));
    }
};

// Optional URL autoplay: ?autoplay=1&map=Small&moves=3&p1=ai:hard&p2=ai:easy&speed=fast
(function checkAutoplay() {
    const q = new URLSearchParams(window.location.search);
    if (q.get('autoplay') !== '1') return;
    const parsePlayer = (spec, idx) => {
        const [rawType, rawDiff] = String(spec || 'ai:medium').split(':');
        const type = rawType === 'human' ? 'human' : 'ai';
        const difficulty = rawDiff || 'medium';
        const strat = type === 'ai' ? getStrategy(difficulty) : null;
        return {
            name: type === 'ai'
                ? (strat && strat.kind === 'model' ? strat.name : `P${idx + 1} (${getStrategyDisplayName(difficulty)})`)
                : `Player ${idx + 1}`,
            type,
            difficulty,
            color: colorPalette[idx % colorPalette.length]
        };
    };
    const players = [];
    for (let i = 1; i <= 4; i++) {
        const spec = q.get(`p${i}`);
        if (spec) players.push(parsePlayer(spec, i - 1));
    }
    if (players.length < 2) {
        players.push(parsePlayer('ai:hard', 0), parsePlayer('ai:medium', 1));
    }
    const mapSize = q.get('map') || 'Small';
    const movesPerTurn = parseInt(q.get('moves') || '3', 10) || 3;
    const speed = q.get('speed') || 'fast';
    setTimeout(() => {
        window.__landGame.startMatch({ mapSize, movesPerTurn, players, speed });
    }, 50);
})();

// Resize Handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Auto-Rotation State
let isAutoRotating = true;
let interactionTimeout;

function onInteractionStart() {
    isAutoRotating = false;
    // Fix: Cancel any active camera animation so user can take control
    isAnimatingCamera = false;
    cameraTargetPosition = null;

    if (interactionTimeout) clearTimeout(interactionTimeout);
}

function onInteractionEnd() {
    // Resume auto-rotation after 5 seconds of inactivity
    interactionTimeout = setTimeout(() => {
        isAutoRotating = true;
    }, 5000);
}

window.addEventListener('mousedown', onInteractionStart);
window.addEventListener('mouseup', onInteractionEnd);
window.addEventListener('touchstart', onInteractionStart);
window.addEventListener('touchend', onInteractionEnd);

// Starfield
let starfield;
function createStarfield() {
    const starCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const shifts = new Float32Array(starCount); // Random time offset for twinkling

    for (let i = 0; i < starCount; i++) {
        // Random position in a large sphere
        const r = 400 + Math.random() * 400; // Distance 400-800
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);

        sizes[i] = Math.random() * 2.0 + 0.5; // Size 0.5 - 2.5
        shifts[i] = Math.random() * 100;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('shift', new THREE.BufferAttribute(shifts, 1));

    const material = new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(0xffffff) }
        },
        vertexShader: `
            attribute float size;
            attribute float shift;
            varying float vShift;
            void main() {
                vShift = shift;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            uniform float uTime;
            uniform vec3 uColor;
            varying float vShift;
            void main() {
                // Circular particle
                vec2 coord = gl_PointCoord - vec2(0.5);
                if(length(coord) > 0.5) discard;

                // Twinkle
                float brightness = 0.5 + 0.5 * sin(uTime * 2.0 + vShift);
                gl_FragColor = vec4(uColor, brightness);
            }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    starfield = new THREE.Points(geometry, material);
    scene.add(starfield);
}

createStarfield();

// Game Group (for rotation)
const gameGroup = new THREE.Group();
scene.add(gameGroup);

// Modular UI components (3D AI move trail, Ortelius Oval 2D Map, Game Log Drawer)
const aiMoveTrail = new AIMoveTrail3D(gameGroup);

const logDrawer = new LogDrawer({
    gameLogger,
    getContext: () => ({
        players: gameState ? gameState.players : [],
        connectivity: goldbergMesh && goldbergMesh.geometry ? goldbergMesh.geometry.userData.connectivity : null
    })
});

const orteliusMap = new OrteliusMapView({
    onVertexClick: (vIdx) => toggleVertexSelection(vIdx),
    onTileClick: (faceIdx) => executeNukeStrike(faceIdx),
    getState: () => ({
        connectivity: goldbergMesh && goldbergMesh.geometry ? goldbergMesh.geometry.userData.connectivity : null,
        vertexOwners,
        faceOwners,
        mysteryBoxData,
        players: gameState ? gameState.players : [],
        aiMoveTrail: aiMoveTrail.getEntries(),
        isNukeTargeting: Boolean(
            gameState &&
            !gameState.isGameOver &&
            gameState.pendingNukePlayerId !== null &&
            gameState.players[gameState.currentPlayerIndex]?.type === 'human'
        ),
        canInteract: Boolean(
            gameState &&
            !gameState.isGameOver &&
            !gameState.isInputLocked &&
            gameState.players[gameState.currentPlayerIndex]?.type === 'human'
        )
    })
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Update Starfield
    if (starfield && starfield.material.uniforms) {
        starfield.material.uniforms.uTime.value = performance.now() / 1000;
    }

    if (isAnimatingCamera && cameraTargetPosition) {
        // Spherical interpolation: Lerp then Normalize
        const currentDist = camera.position.length();
        camera.position.lerp(cameraTargetPosition, 0.1); // Increased speed from 0.05
        camera.position.normalize().multiplyScalar(currentDist);

        camera.lookAt(0, 0, 0);

        if (camera.position.distanceTo(cameraTargetPosition) < 0.1) {
            isAnimatingCamera = false;
            cameraTargetPosition = null;
        }
        controls.update();
    } else {
        controls.update();

        // Auto-Rotation
        if (isAutoRotating) {
            gameGroup.rotation.y += 0.001;
        }
    }

    renderer.render(scene, camera);
}

animate();

// Game Log UI (delegated to modular LogDrawer)
function updateLogUI() {
    if (logDrawer) {
        logDrawer.render();
    }
}
