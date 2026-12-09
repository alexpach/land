import * as THREE from 'three';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
import GUI from 'lil-gui';
import { GoldbergGeometry } from './geometry/GoldbergGeometry.js';
import { AudioController } from './audio/AudioController.js';
import { GameLogger } from './game/GameLogger.js';

console.log("Land Game Starting...");

// Scene Setup
const scene = new THREE.Scene();

// Logging
const gameLogger = new GameLogger();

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
        scene.remove(goldbergMesh);
        goldbergMesh.geometry.dispose();
        goldbergMesh.material.dispose();
    }
    if (vertexInstancedMesh) {
        scene.remove(vertexInstancedMesh);
        vertexInstancedMesh.dispose(); // InstancedMesh has dispose method
    }
    if (window.gridMesh) {
        scene.remove(window.gridMesh);
        window.gridMesh.geometry.dispose();
        window.gridMesh.material.dispose();
    }

    // Reset state
    selectedVertices.clear();

    // Game State is initialized in startGame()

    updateTurnUI();

    // Map vertex index to player ID (who owns the puck)
    vertexOwners = new Map();
    // Map face index to player ID (who owns the tile)
    faceOwners = new Map();

    updateTurnUI();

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

    // Create Bump Map for Debossed Effect
    const canvas = document.createElement('canvas');
    canvas.width = 256; // Higher resolution for cleaner text
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // 1. Background: White (High)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 256);

    // 2. Text: Black (Low)
    ctx.fillStyle = '#000000';
    // 75% of box size -> 75% of 256px = 192px
    ctx.font = 'bold 160px "Press Start 2P", monospace'; // Reduced from 192px for better centering
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Draw Text
    // Slightly adjust Y to visually center the ? (fonts can be top-heavy)
    ctx.fillText('?', 128, 138);

    const bumpMap = new THREE.CanvasTexture(canvas);

    // Materials
    // Single Material for all sides, but we only want the '?' on the Top.
    // Actually, InstancedMesh supports an array of materials.
    // We can use a plain Gold material for sides/bottom, and the Bump Map material for Top.

    const matGold = new THREE.MeshStandardMaterial({
        color: 0xFFD700,
        roughness: 0.3,
        metalness: 0.8,
        emissive: 0x222200,
        emissiveIntensity: 0.2
    });

    const matTop = new THREE.MeshStandardMaterial({
        color: 0xFFD700, // Same Gold Color
        bumpMap: bumpMap,
        bumpScale: 0.3, // Stronger deboss (was 0.15)
        aoMap: bumpMap, // Use same map for AO to darken the text
        aoMapIntensity: 1.0,
        roughness: 0.3,
        metalness: 0.8,
        emissive: 0x222200,
        emissiveIntensity: 0.2
    });

    // Array of materials: Right, Left, Top, Bottom, Front, Back
    const materials = [matGold, matGold, matTop, matGold, matGold, matGold];

    mysteryBoxMesh = new THREE.InstancedMesh(geometry, materials, pentagonIndices.length);

    const dummy = new THREE.Object3D();

    pentagonIndices.forEach((faceIdx, i) => {
        const face = faces[faceIdx];
        // Calculate centroid
        let centroid = new THREE.Vector3();
        face.indices.forEach(vIdx => {
            centroid.add(connectivity.vertices[vIdx]);
        });
        centroid.divideScalar(face.indices.length);

        // Orient box to face outwards
        const normal = centroid.clone().normalize();
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

        // Position: Sunk into the tile (only 20% visible)
        // Top of box is at +boxSize/2 relative to center.
        // We want Top to be at Surface + boxSize*0.2.
        // So Center should be at Surface + boxSize*0.2 - boxSize*0.5 = Surface - boxSize*0.3.
        const offset = -boxSize * 0.3;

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

function onMouseClick(event) {
    if (isDragging) return;

    // Use hoveredVertex directly!
    if (hoveredVertex !== null) {
        toggleVertexSelection(hoveredVertex);
    }
}

function onMouseMove(event) {
    // Update mouse for raycaster (normalized coordinates)
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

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

function toggleVertexSelection(index) {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];

    // Prevent moves if locked, UNLESS it's the AI playing
    if (gameState.isInputLocked && currentPlayer.type !== 'ai') return;

    // If already owned
    if (vertexOwners.has(index)) {
        const ownerId = vertexOwners.get(index);

        // 1. Own Puck: Undo?
        if (ownerId === currentPlayer.id && gameState.pucksPlacedInTurn.has(index)) {
            // Fix: Cannot undo if this puck is part of a claimed land!
            const connectivity = goldbergMesh.geometry.userData.connectivity;
            const faces = connectivity.faces;
            let isPartOfClaim = false;

            for (let i = 0; i < faces.length; i++) {
                const face = faces[i];
                if (face.indices.includes(index)) {
                    if (faceOwners.get(i) === currentPlayer.id) {
                        isPartOfClaim = true;
                        break;
                    }
                }
            }

            if (isPartOfClaim) {
                console.log("Cannot remove puck that is part of claimed land!");
                return;
            }

            // Undo move
            vertexOwners.delete(index);
            gameState.pucksPlacedInTurn.delete(index);

            // Log Undo
            gameLogger.log(currentPlayer, 'UNDO', index);
            updateLogUI();

            // Reset color (Gray)
            const defaultColor = new THREE.Color(0x888888);
            setPointColor(index, defaultColor.r, defaultColor.g, defaultColor.b);

            // Keep it visible (Scale 1) because we are hovering over it!
            setPuckScale(index, 1);

            gameState.movesInTurn--;
            updateTurnUI();
            vertexInstancedMesh.instanceColor.needsUpdate = true;
            return;
        }

        // 2. Opponent Puck: Takeover?
        if (ownerId !== currentPlayer.id) {
            // Check if vulnerable
            // A puck is vulnerable if it is NOT connected to any land owned by its owner.
            // Land = Face.
            // So, check all faces adjacent to this vertex.
            // If NONE are owned by ownerId, it is vulnerable.

            const connectivity = goldbergMesh.geometry.userData.connectivity;
            // We need vertexToFaces. Let's build it on demand or cache it.
            // Since we don't have it cached, let's search. (Optimization: Cache this in createGeometry)
            // Searching faces is O(N_faces * 6). N_faces ~ 100-1000. Fast enough for click.

            let isProtected = false;
            const faces = connectivity.faces;
            for (let i = 0; i < faces.length; i++) {
                const face = faces[i];
                if (face.indices.includes(index)) {
                    if (faceOwners.get(i) === ownerId) {
                        isProtected = true;
                        break;
                    }
                }
            }

            if (!isProtected) {
                // Takeover! (Unmark)
                vertexOwners.delete(index);

                // Reset color (Gray)
                const defaultColor = new THREE.Color(0x888888);
                setPointColor(index, defaultColor.r, defaultColor.g, defaultColor.b);

                // Keep visible (Scale 1)
                setPuckScale(index, 1);

                // Cost: 1 Move
                gameState.movesInTurn++;

                // Visual feedback? Maybe a sound or flash?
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
    currentPlayer.lastPuckIndex = index; // Track for camera

    // Set color to Player Color
    setPointColor(index, currentPlayer.color.r, currentPlayer.color.g, currentPlayer.color.b);

    // Ensure it is visible
    setPuckScale(index, 1);

    // Update Turn State
    gameState.movesInTurn++;

    vertexInstancedMesh.instanceColor.needsUpdate = true;

    // Log Place
    gameLogger.log(currentPlayer, 'PLACE', index);
    updateLogUI();


    // Check for captures IMMEDIATELY (before turn switch)
    gameState.animationDelay = 0; // Reset delay
    checkHexagons();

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

function switchTurn() {
    if (gameState.isGameOver) return; // Stop if game is over

    // Lock Input
    gameState.isInputLocked = true;

    // Reset moves
    gameState.movesInTurn = 0;
    gameState.maxMovesPerTurn = gameState.defaultMaxMovesPerTurn; // Reset bonus turns
    gameState.pucksPlacedInTurn.clear();

    // Next player
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];

    // Show Banner
    showTurnBanner(`${currentPlayer.name}'s Turn`, currentPlayer.color);

    // Log Turn Switch
    gameLogger.incrementTurn();
    gameLogger.log(currentPlayer, 'TURN_START');
    updateLogUI();

    // Unlock Input after banner (1.2 seconds)
    setTimeout(() => {
        if (gameState && !gameState.isGameOver) {
            gameState.isInputLocked = false;

            // Check if AI
            if (currentPlayer.type === 'ai') {
                handleAITurn(currentPlayer);
            }
        }
    }, 1200);

    updateTurnUI();
    rotateCameraToPlayer(currentPlayer);
}

async function handleAITurn(player) {
    console.log(`AI ${player.name} is thinking...`);
    gameState.isInputLocked = true; // Lock input during AI turn

    // Use while loop to check dynamic maxMovesPerTurn (e.g., from bonus moves)
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const vertices = connectivity.vertices;
    const faces = connectivity.faces;

    let safetyCounter = 0;
    while (gameState.movesInTurn < gameState.maxMovesPerTurn) {
        safetyCounter++;
        if (safetyCounter > 20) {
            console.warn("AI Loop Safety Break!");
            switchTurn(); // Force turn end
            break;
        }

        // Initial thought delay removed, we wait after targeting now
        // But let's keep a tiny safety/think delay just in case of fast loops or no moves (100ms)
        await new Promise(r => setTimeout(r, 100));

        if (!gameState) return; // Game might have ended
        if (gameState.currentPlayerIndex !== player.id) return; // Turn might have ended forcefully

        let targetIndex = -1;

        if (player.difficulty === 'easy') {
            // Random valid move
            const available = [];
            for (let v = 0; v < vertices.length; v++) {
                if (!vertexOwners.has(v)) {
                    available.push(v);
                }
            }
            if (available.length > 0) {
                targetIndex = available[Math.floor(Math.random() * available.length)];
            }
        } else if (player.difficulty === 'medium') {
            // Try to capture adjacent to own territory, else random
            const myVertices = [];
            vertexOwners.forEach((owner, vIdx) => {
                if (owner === player.id) myVertices.push(vIdx);
            });

            const candidates = new Set();
            myVertices.forEach(vIdx => {
                // Find neighbors
                // Note: We don't have a direct vertex-neighbor graph easily accessible here without traversing faces
                // Let's use a simpler approach: check all available vertices and see if they share a face with owned vertices
                // Actually, let's just pick random for now for medium too, but maybe filter for proximity if possible.
                // Better: Iterate all faces. If a face has some of my vertices but not all, pick a free vertex in that face.
            });

            // Simple Medium: Pick a vertex that is part of a face we partially own
            const goodCandidates = [];
            for (let f = 0; f < faces.length; f++) {
                const face = faces[f];
                let myCount = 0;
                let freeIndices = [];
                face.indices.forEach(vIdx => {
                    if (vertexOwners.get(vIdx) === player.id) myCount++;
                    else if (!vertexOwners.has(vIdx)) freeIndices.push(vIdx);
                });

                if (myCount > 0 && freeIndices.length > 0) {
                    goodCandidates.push(...freeIndices);
                }
            }

            if (goodCandidates.length > 0) {
                targetIndex = goodCandidates[Math.floor(Math.random() * goodCandidates.length)];
            } else {
                // Fallback to random
                const available = [];
                for (let v = 0; v < vertices.length; v++) {
                    if (!vertexOwners.has(v)) {
                        available.push(v);
                    }
                }
                if (available.length > 0) {
                    targetIndex = available[Math.floor(Math.random() * available.length)];
                }
            }
        } else {
            // Hard: Prioritize closing faces (capturing land)
            // Find faces with only 1 missing vertex
            const bestCandidates = [];
            for (let f = 0; f < faces.length; f++) {
                const face = faces[f];
                let myCount = 0;
                let freeIndices = [];
                face.indices.forEach(vIdx => {
                    if (vertexOwners.get(vIdx) === player.id) myCount++;
                    else if (!vertexOwners.has(vIdx)) freeIndices.push(vIdx);
                });

                // If we need just 1 more to capture (assuming we own the rest or they are walls? No, capture logic is complex)
                // Simplified: If we own (total - 1) vertices, take the last one.
                if (freeIndices.length === 1 && myCount === face.indices.length - 1) {
                    bestCandidates.push(freeIndices[0]);
                }
            }

            if (bestCandidates.length > 0) {
                targetIndex = bestCandidates[Math.floor(Math.random() * bestCandidates.length)];
            } else {
                // Fallback to Medium logic
                const goodCandidates = [];
                for (let f = 0; f < faces.length; f++) {
                    const face = faces[f];
                    let myCount = 0;
                    let freeIndices = [];
                    face.indices.forEach(vIdx => {
                        if (vertexOwners.get(vIdx) === player.id) myCount++;
                        else if (!vertexOwners.has(vIdx)) freeIndices.push(vIdx);
                    });

                    if (myCount > 0 && freeIndices.length > 0) {
                        goodCandidates.push(...freeIndices);
                    }
                }

                if (goodCandidates.length > 0) {
                    targetIndex = goodCandidates[Math.floor(Math.random() * goodCandidates.length)];
                } else {
                    // Fallback to random
                    const available = [];
                    for (let v = 0; v < vertices.length; v++) {
                        if (!vertexOwners.has(v)) {
                            available.push(v);
                        }
                    }
                    if (available.length > 0) {
                        targetIndex = available[Math.floor(Math.random() * available.length)];
                    }
                }
            }
        }

        if (targetIndex === -1 && vertexOwners.size === vertices.length) {
            // Board is full, but game is still on. Look for Critical Takeovers.
            // (Steal a vulnerable puck to complete a land)

            // Iterate faces partially owned by us
            for (let f = 0; f < faces.length; f++) {
                const face = faces[f];
                let myCount = 0;
                let opponentIndices = [];

                face.indices.forEach(vIdx => {
                    if (vertexOwners.get(vIdx) === player.id) myCount++;
                    else opponentIndices.push(vIdx);
                });

                // If we own N-1, and the last one is vulnerable
                if (myCount === face.indices.length - 1 && opponentIndices.length === 1) {
                    const victimVIdx = opponentIndices[0];
                    const victimId = vertexOwners.get(victimVIdx);

                    if (!isPuckProtected(victimVIdx, victimId)) {
                        targetIndex = victimVIdx;
                        console.log(`AI found Critical Takeover at ${targetIndex}`);
                        break;
                    }
                }
            }
        }

        if (targetIndex !== -1) {
            rotateToVertex(targetIndex); // Focus camera on move

            // Wait for rotation to complete and for user to see the spot (reduced to 500ms)
            await new Promise(r => setTimeout(r, 500));
            if (!gameState) return;

            toggleVertexSelection(targetIndex);

            // Short pause after placement before next thought (200ms)
            await new Promise(r => setTimeout(r, 200));
        } else {
            console.log("AI has no valid moves!");
            switchTurn(); // Force turn end to prevent freeze
            break;
        }
    }

    // Turn will switch automatically when moves run out in toggleVertexSelection
    // But wait, toggleVertexSelection calls switchTurn if movesInTurn >= maxMovesPerTurn
    // So we don't need to call it here.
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
    const edgeToFaces = connectivity.edgeToFaces;
    const meshColors = goldbergMesh.geometry.attributes.color;
    const playerColor = gameState.players[playerId].color;

    // 1. Build Adjacency Graph for this specific player's walls
    // Two faces are connected if they share an edge that is NOT a "Wall"
    // A "Wall" is an edge where BOTH vertices are owned by playerId

    const visited = new Set();
    const components = [];

    for (let i = 0; i < faces.length; i++) {
        if (visited.has(i)) continue;

        // Start BFS for a new component
        const component = [];
        const queue = [i];
        visited.add(i);

        while (queue.length > 0) {
            const currentFaceIdx = queue.shift();
            component.push(currentFaceIdx);

            const currentFace = faces[currentFaceIdx];

            // Check neighbors via edges
            // face.indices are vertices. We need edges.
            // We can reconstruct edges from indices: 0-1, 1-2, etc.
            const indices = currentFace.indices;
            for (let j = 0; j < indices.length; j++) {
                const v1 = indices[j];
                const v2 = indices[(j + 1) % indices.length];

                // Check if this edge is a Wall
                const owner1 = vertexOwners.get(v1);
                const owner2 = vertexOwners.get(v2);
                const isWall = (owner1 === playerId && owner2 === playerId);

                if (!isWall) {
                    // Not a wall, so we can cross to the neighbor face
                    const key = v1 < v2 ? `${v1}_${v2}` : `${v2}_${v1}`;
                    const neighbors = edgeToFaces[key];

                    if (neighbors) {
                        for (const neighborIdx of neighbors) {
                            if (neighborIdx !== currentFaceIdx && !visited.has(neighborIdx)) {
                                visited.add(neighborIdx);
                                queue.push(neighborIdx);
                            }
                        }
                    }
                }
            }
        }
        components.push(component);
    }

    // 2. Identify Captured Components
    // A component is captured if it is "small" (e.g., < 50% of total faces)
    // This assumes the "outside" is the largest component.

    const totalFaces = faces.length;

    components.forEach(component => {
        // If component is small enough, it's enclosed
        if (component.length < totalFaces / 2) {
            // Capture all faces in this component
            component.forEach(faceIdx => {
                const currentOwner = faceOwners.get(faceIdx);

                if (currentOwner !== playerId) {
                    // It's a capture (either new or stealing)

                    // If it was owned by someone else, decrement their score
                    if (currentOwner !== undefined) {
                        gameState.scores[currentOwner]--;
                    }

                    // Increment current player's score
                    gameState.scores[playerId]++;

                    // Update ownership
                    faceOwners.set(faceIdx, playerId);

                    // Update color
                    const face = faces[faceIdx];
                    const range = face.bufferRange;
                    for (let k = 0; k < range.count; k++) {
                        meshColors.setXYZ(range.start + k, playerColor.r, playerColor.g, playerColor.b);
                    }

                    // ALSO capture the vertices (pucks) inside/on this face
                    face.indices.forEach(vIdx => {
                        const vOwner = vertexOwners.get(vIdx);
                        if (vOwner !== playerId) {
                            vertexOwners.set(vIdx, playerId);
                            setPointColor(vIdx, playerColor.r, playerColor.g, playerColor.b);
                            setPuckScale(vIdx, 1); // Ensure visible
                        }
                    });

                    // Log Capture
                    // We only log the capture of the face (land) to avoid spamming for every vertex
                    // Or we could log "Captured Territory" with stats
                    const capturedDetails = {
                        tileId: faceIdx,
                        vertexCount: face.indices.length,
                        type: face.type
                    };
                    gameLogger.log(gameState.players[playerId], 'CAPTURE_LAND', null, capturedDetails);
                    updateLogUI();

                    // Check Mystery Box (AFTER capturing vertices, so Bomb can remove them if triggered)
                    if (face.type === 'pentagon' && mysteryBoxData.has(faceIdx)) {
                        const instanceId = mysteryBoxData.get(faceIdx);
                        if (instanceId !== false) { // If not already collected
                            // Collect Box
                            openMysteryBox(playerId, faceIdx, instanceId);
                            mysteryBoxData.set(faceIdx, false); // Mark as collected/gone
                        }
                    }
                }
            });

            // Check Win Condition (Threshold)
            const winThreshold = Math.floor(totalFaces / gameState.players.length) + 1;
            if (gameState.scores[playerId] >= winThreshold) {
                gameOver(playerId);
                return;
            }
        }
    });

    // Check Win Condition (All Pucks Claimed OR All Tiles Claimed)
    const totalVertices = goldbergMesh.geometry.userData.connectivity.vertices.length;

    const allVerticesClaimed = vertexOwners.size === totalVertices;
    const allFacesClaimed = faceOwners.size === totalFaces;

    let isGameOver = false;

    if (allFacesClaimed) {
        isGameOver = true;
    } else if (allVerticesClaimed) {
        // If board is full, game is over UNLESS a player can steal a puck to complete a land
        if (canAnyPlayerCompleteLand()) {
            console.log("Game continuing: Critical Takeover possible!");
            isGameOver = false;
        } else {
            isGameOver = true;
        }
    }

    if (isGameOver) {
        // Game Over - Check Scores
        let maxScore = -1;
        let winnerId = -1;

        let winners = [];

        gameState.scores.forEach((score, idx) => {
            if (score > maxScore) {
                maxScore = score;
                winners = [idx];
            } else if (score === maxScore) {
                winners.push(idx);
            }
        });

        if (winners.length === 1) {
            gameOver(winners[0]);
        } else {
            gameOver(-1, winners); // Tie
        }
    }

    meshColors.needsUpdate = true;
    vertexInstancedMesh.instanceColor.needsUpdate = true;
    updateTurnUI();
}

function isPuckProtected(vIdx, ownerId) {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const faces = connectivity.faces;

    for (let i = 0; i < faces.length; i++) {
        const face = faces[i];
        if (face.indices.includes(vIdx)) {
            if (faceOwners.get(i) === ownerId) {
                return true; // Protected by this land
            }
        }
    }
    return false;
}

function canAnyPlayerCompleteLand() {
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const faces = connectivity.faces;

    // Iterate all unowned faces
    for (let fIdx = 0; fIdx < faces.length; fIdx++) {
        if (faceOwners.has(fIdx)) continue;

        const face = faces[fIdx];
        // Count owners
        const owners = new Map(); // PlayerId -> Count

        face.indices.forEach(vIdx => {
            if (vertexOwners.has(vIdx)) {
                const owner = vertexOwners.get(vIdx);
                owners.set(owner, (owners.get(owner) || 0) + 1);
            }
        });

        // Use loop to check if any player has N-1
        for (const [playerId, count] of owners) {
            if (count === face.indices.length - 1) {
                // Candidate Found! playerId owns almost all.
                // Find the missing one (owned by someone else)
                const missingVIdx = face.indices.find(v => vertexOwners.get(v) !== playerId);

                // If missingVIdx is missing (undefined), it means it's empty? 
                // But we only call this if allVerticesClaimed is true.
                // So verify it exists.
                if (missingVIdx !== undefined && vertexOwners.has(missingVIdx)) {
                    const victimId = vertexOwners.get(missingVIdx);

                    // Check if Victim is Vulnerable
                    if (!isPuckProtected(missingVIdx, victimId)) {
                        return true; // Game Continues!
                    }
                }
            }
        }
    }
    return false;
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


function openMysteryBox(playerId, faceIdx, instanceId) {
    // Hide the box
    const dummy = new THREE.Object3D();
    dummy.scale.set(0, 0, 0);
    mysteryBoxMesh.setMatrixAt(instanceId, dummy.matrix);
    mysteryBoxMesh.instanceMatrix.needsUpdate = true;

    // Get Position for UI/FX
    const connectivity = goldbergMesh.geometry.userData.connectivity;
    const face = connectivity.faces[faceIdx];
    let centroid = new THREE.Vector3();
    face.indices.forEach(vIdx => {
        centroid.add(connectivity.vertices[vIdx]);
    });
    centroid.divideScalar(face.indices.length);

    // Random Reward
    const rand = Math.random();
    let message = '';
    let color = '#FFFF00';
    let type = '';

    const currentPlayer = gameState.players[playerId];

    if (rand < 0.25) {
        // BOMB!
        message = 'BOMB!';
        color = '#FF0000';
        type = 'BOMB';

        // Log BOMB
        gameLogger.log(currentPlayer, 'BOMB_TRIGGERED', faceIdx);
        updateLogUI();

        // Set Delay for Turn Switch
        gameState.animationDelay = 5000; // 5 seconds

        // 1. Remove Pucks (Visuals: Fly away) & Identify Affected Faces
        const affectedFaces = new Set();
        // Always include the bomb's own face
        affectedFaces.add(faceIdx);

        face.indices.forEach(vIdx => {
            if (vertexOwners.has(vIdx)) {
                vertexOwners.delete(vIdx);
                // Reset logical owner immediately

                // Find all faces connected to this vertex
                // Since we don't have a direct vertex->face map, we iterate (perf is fine here)
                connectivity.faces.forEach((f, fIdx) => {
                    if (f.indices.includes(vIdx)) {
                        affectedFaces.add(fIdx);
                    }
                });

                // Create Flying Debris
                createFlyingPuck(vIdx, connectivity.vertices[vIdx]);

                // Hide original puck
                setPuckScale(vIdx, 0);

                // Fix: Reset color to neutral (Gray) so it doesn't show old owner's color on hover
                setPointColor(vIdx, 0.533, 0.533, 0.533); // 0x888888 approx
            }
        });
        vertexInstancedMesh.instanceColor.needsUpdate = true;

        // 2. Reset Land (Unclaim Affected Faces)
        const meshColors = goldbergMesh.geometry.attributes.color;

        affectedFaces.forEach(fIdx => {
            if (faceOwners.has(fIdx)) {
                const ownerId = faceOwners.get(fIdx);
                faceOwners.delete(fIdx);

                // Decrement Score
                if (gameState.scores[ownerId] > 0) {
                    gameState.scores[ownerId]--;
                }

                // Reset Color
                const f = connectivity.faces[fIdx];
                const range = f.bufferRange;
                let baseColor;

                if (f.type === 'pentagon') {
                    baseColor = new THREE.Color(0xc2b280); // Sand
                } else {
                    baseColor = new THREE.Color(0x006994); // Ocean Blue
                }

                for (let k = 0; k < range.count; k++) {
                    meshColors.setXYZ(range.start + k, baseColor.r, baseColor.g, baseColor.b);
                }
            }
        });
        meshColors.needsUpdate = true;

        // 3. Explosion FX (Mushroom Cloud)
        createMushroomCloud(centroid);
    } else {
        // BONUS!
        const bonusMoves = Math.floor(Math.random() * 3) + 1; // 1, 2, or 3
        message = `+${bonusMoves} TURNS!`;
        color = '#00FF00'; // Green
        type = 'BONUS';

        gameState.maxMovesPerTurn += bonusMoves;
    }

    // Floating Text (Projected to Screen)
    showFloatingText(message, color, centroid);

    updateTurnUI();

    // Log Mystery Box Result if not Bomb (Bombs are logged above)
    if (type !== 'BOMB') {
        gameLogger.log(currentPlayer, 'MYSTERY_BOX', faceIdx, { result: type, message: message });
        updateLogUI();
    }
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
    const duration = 1500; // 1.5 seconds
    const direction = position.clone().normalize();
    const randomOffset = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.5);
    direction.add(randomOffset).normalize();

    function animatePuck() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
            scene.remove(mesh);
            geometry.dispose();
            material.dispose();
            return;
        }

        // Move outwards - 10x Slower
        mesh.position.add(direction.clone().multiplyScalar(0.02));
        // Rotate randomly
        mesh.rotation.x += 0.1;
        mesh.rotation.z += 0.1;
        // Fade
        material.opacity = 1 - progress;
        material.transparent = true;

        requestAnimationFrame(animatePuck);
    }
    animatePuck();
}

function createMushroomCloud(position) {
    // Stem
    const stemGeo = new THREE.CylinderGeometry(0.2, 0.1, 1, 8);
    const stemMat = new THREE.MeshBasicMaterial({ color: 0xff4400, transparent: true, opacity: 0.8 });
    const stem = new THREE.Mesh(stemGeo, stemMat);

    // Cap
    const capGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const capMat = new THREE.MeshBasicMaterial({ color: 0xff2200, transparent: true, opacity: 0.8 });
    const cap = new THREE.Mesh(capGeo, capMat);

    // Group
    const cloud = new THREE.Group();
    cloud.add(stem);
    cloud.add(cap);

    // Orient
    const normal = position.clone().normalize();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    cloud.quaternion.copy(quaternion);
    cloud.position.copy(position);

    // Initial positions relative to group
    stem.position.set(0, 0.5, 0);
    cap.position.set(0, 1.0, 0);

    gameGroup.add(cloud);

    // Animate
    const startTime = Date.now();
    const duration = 1500; // 1.5 seconds

    function animateCloud() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
            scene.remove(cloud);
            stemGeo.dispose();
            stemMat.dispose();
            capGeo.dispose();
            capMat.dispose();
            return;
        }

        // Expand and Rise
        // Max 300% scale (1 + 2)
        const scale = 1 + progress * 2;
        cloud.scale.set(scale, scale, scale);

        // Rise (move along normal) - Strictly 10x Slower (Original was 0.005)
        cloud.position.add(normal.clone().multiplyScalar(0.0005));

        // Change Color to Smoke
        if (progress > 0.5) {
            stemMat.color.setHex(0x555555);
            capMat.color.setHex(0x333333);
        }

        // Fade
        stemMat.opacity = 1 - progress;
        capMat.opacity = 1 - progress;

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
    const duration = 2000;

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

    const movesLeft = gameState.maxMovesPerTurn - gameState.movesInTurn;

    let scoresHtml = '';
    gameState.players.forEach((p, idx) => {
        if (p) {
            scoresHtml += `<div style="color:#${p.color.getHexString()}">${p.name}: ${gameState.scores[idx]}</div>`;
        }
    });

    ui.innerHTML = `
        <div>Turn: <span style="color:#${currentPlayer.color.getHexString()}">${currentPlayer.name}</span></div>
        <div>Moves left: ${movesLeft}</div>
        <div style="margin-top: 10px; color: #ffcc00;">Tiles left: ${tilesLeft}</div>
        <br>
        <div>Scores:</div>
        ${scoresHtml}
    `;
}

function createControlsUI(musicUrl) {
    let controls = document.getElementById('controls-ui');
    if (!controls) {
        controls = document.createElement('div');
        controls.id = 'controls-ui';
        document.body.appendChild(controls);
    }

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

        // AI Label
        if (config.type === 'ai') {
            const aiLabel = document.createElement('span');
            aiLabel.innerText = 'AI';
            aiLabel.style.fontFamily = "'Press Start 2P', cursive";
            aiLabel.style.fontSize = '6px';
            aiLabel.style.color = '#ffcc00';
            aiLabel.style.textShadow = '1px 1px 0 #000';
            aiLabel.style.position = 'absolute';
            aiLabel.style.bottom = '2px';
            aiLabel.style.pointerEvents = 'none';
            tile.appendChild(aiLabel);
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
    content.style.width = '300px';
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

    const typeOptions = [
        { label: 'HUMAN', type: 'human', difficulty: null },
        { label: 'AI - EASY', type: 'ai', difficulty: 'easy' },
        { label: 'AI - MED', type: 'ai', difficulty: 'medium' },
        { label: 'AI - HARD', type: 'ai', difficulty: 'hard' }
    ];

    typeOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.label;
        btn.style.fontFamily = "'Press Start 2P', cursive";
        btn.style.fontSize = '10px';
        btn.style.padding = '10px';
        btn.style.cursor = 'pointer';
        btn.style.border = '2px solid white';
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

document.getElementById('rules-btn').addEventListener('click', () => {
    window.location.href = 'rules/';
});

document.getElementById('menu-btn').addEventListener('click', () => {
    window.location.reload();
});

startBtn.addEventListener('click', startGame);

function startGame() {
    const mapSize = document.getElementById('map-size').value;
    const movesPerTurn = parseInt(document.getElementById('moves-per-turn').value);
    const musicUrl = document.getElementById('music-select').value;

    const playerCount = numPlayers; // Use numPlayers directly
    const players = [];

    for (let i = 0; i < playerCount; i++) {
        const config = playerConfigs[i];
        players.push({
            id: i,
            name: `Player ${i + 1}`,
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
    initGame(players, movesPerTurn, musicUrl);

    // Init Logger
    gameLogger.reset();
    const gameLoggerDetails = {
        mapSize: params.mapSize,
        hexCount: params.hexCount,
        maxMoves: movesPerTurn,
        music: musicUrl
    };
    gameLogger.log(null, 'GAME_START', null, gameLoggerDetails);
    updateLogUI();
}

function initGame(players, movesPerTurn, musicUrl) {
    // Initialize Game State
    gameState = {
        players: players,
        currentPlayerIndex: 0,
        movesInTurn: 0,
        maxMovesPerTurn: parseInt(document.getElementById('moves-per-turn').value) || 3,
        defaultMaxMovesPerTurn: parseInt(document.getElementById('moves-per-turn').value) || 3,
        scores: new Array(players.length).fill(0), // Changed playerCount to players.length for consistency
        pucksPlacedInTurn: new Set(),
        animationDelay: 0,
        isInputLocked: false, // New: Lock input during turn switch
        isGameOver: false
    };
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

    setTimeout(() => {
        const firstPlayer = gameState.players[gameState.currentPlayerIndex];
        showTurnBanner(`${firstPlayer.name}'s Turn`, firstPlayer.color);

        // Fix: Check if first player is AI and trigger turn
        setTimeout(() => {
            if (firstPlayer.type === 'ai') {
                handleAITurn(firstPlayer);
            }
        }, 1200); // 1.2s Banner Duration matches switchTurn logic
    }, 2500);
}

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

// ... (existing code) ...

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
            // Rotate the GAME GROUP, not the camera
            // This ensures the background (stars) stays static relative to the camera's orbit
            // but the sphere spins.
            gameGroup.rotation.y += 0.001;
        }
    }

    renderer.render(scene, camera);
}

animate();

// Game Log UI
function updateLogUI() {
    const urlParams = new URLSearchParams(window.location.search);
    const debugMode = urlParams.get('debug') === '1';

    let logPanel = document.getElementById('game-log-panel');

    if (!debugMode) {
        if (logPanel) {
            logPanel.style.display = 'none';
        }
        return;
    }

    if (!logPanel) {
        logPanel = document.createElement('div');
        logPanel.id = 'game-log-panel';
        logPanel.style.position = 'absolute';
        logPanel.style.bottom = '10px';
        logPanel.style.left = '10px';
        logPanel.style.width = '500px';
        logPanel.style.height = '200px';
        logPanel.style.background = 'rgba(0, 0, 0, 0.7)';
        logPanel.style.border = 'none'; // Removed border
        logPanel.style.color = '#fff';
        logPanel.style.fontFamily = 'monospace';
        logPanel.style.fontSize = '12px';
        logPanel.style.overflowY = 'auto';
        logPanel.style.padding = '5px';
        logPanel.style.zIndex = '1000';
        logPanel.style.pointerEvents = 'auto'; // Allow scrolling
        document.body.appendChild(logPanel);
    }
    logPanel.style.display = 'block';

    const history = gameLogger.getHistory();
    // Show last 50 events

    logPanel.innerHTML = '';
    history.forEach(event => {
        const line = document.createElement('div');
        line.style.marginBottom = '2px';

        const time = event.timestamp.toLocaleTimeString([], { hour12: false });

        let playerLabel = "System";
        let playerColor = 'aaaaaa';
        let typeInfo = "";

        if (event.playerIndex !== null && gameState && gameState.players) {
            const p = gameState.players.find(pl => pl.id === event.playerIndex);
            if (p) {
                playerColor = p.color.getHexString();
                playerLabel = `P${p.id + 1}`;
                if (p.type === 'ai') {
                    // AI-1, AI-2, etc. (Difficulty is string "1", "2")
                    typeInfo = ` (AI-${p.difficulty || '?'})`;
                } else {
                    typeInfo = ""; // Human doesn't need extra label per request? Or maybe (Human)? Request said "(AI-1)" if AI.
                }
            }
        }

        // Format Details
        // Format: command (ID) result
        // Event action is "Command"
        // Target Index is "ID"
        // Details is "result"

        let detailsString = "";

        // Construct Result String from details
        if (event.details) {
            if (event.details.message) detailsString += `${event.details.message}`;
            else if (event.details.result) detailsString += `${event.details.result}`;

            if (event.action === 'GAME_START') detailsString += `Map:${event.details.mapSize}`;
            if (event.action === 'GAME_OVER') {
                if (event.details.winner !== -1 && event.details.winner !== undefined) {
                    detailsString += `Winner:P${event.details.winner + 1} Score:${event.details.scores ? event.details.scores[event.details.winner] : '?'}`;
                } else if (event.details.ties && event.details.ties.length > 0) {
                    detailsString += `Tie! Scores:${event.details.scores ? event.details.scores[0] : '?'}`;
                }
            }

            // Tile ID handling:
            // "command (ID)" - user wants ID in parens after command.
            // But we have targetIndex in event.targetIndex usually.
            // If Captured Land, we stored tileId in details.tileId.
            // Let's normalize ID.
        }

        let idString = "";
        if (event.targetIndex !== null) {
            idString = `(${event.targetIndex})`;
        } else if (event.details && event.details.tileId !== undefined) {
            idString = `(${event.details.tileId})`;
        }

        line.innerHTML = `
            <span style="color:#888">${time}</span> 
            <span style="color:#${playerColor}; font-weight:bold">${playerLabel}${typeInfo}</span>: 
            ${event.action} ${idString} ${detailsString}
        `;
        logPanel.appendChild(line);
    });

    // Auto-scroll to top (since we render newest at top? No, logic above just appends)
    // If we append, the last item is at bottom.
    // "unshift" in GameLogger puts newest at index 0.
    // So forEach iterates newest first.
    // So newest is at top.
    logPanel.scrollTop = 0;
}
