import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* =================================
   NIRMAL FUTURISTIC 3D ROOM
================================= */

const container = document.getElementById("nirmal-3d-room");
const loading = document.getElementById("room-loading");

if (container) {

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020711);
    scene.fog = new THREE.Fog(0x020711, 18, 38);

    // CAMERA
    const camera = new THREE.PerspectiveCamera(
        48,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(10, 7, 13);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance"
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // CAMERA CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = true;
    controls.minDistance = 8;
    controls.maxDistance = 23;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.target.set(0, 2.2, 0);

    // MATERIALS
    const wallMat = new THREE.MeshStandardMaterial({
        color: 0x101e35,
        roughness: 0.8
    });

    const floorMat = new THREE.MeshStandardMaterial({
        color: 0x07101d,
        roughness: 0.35,
        metalness: 0.55
    });

    const darkMetal = new THREE.MeshStandardMaterial({
        color: 0x101722,
        metalness: 0.8,
        roughness: 0.3
    });

    const blueMetal = new THREE.MeshStandardMaterial({
        color: 0x123c68,
        metalness: 0.7,
        roughness: 0.25
    });

    const neonMat = new THREE.MeshBasicMaterial({
        color: 0x168bff
    });

    const whiteMat = new THREE.MeshStandardMaterial({
        color: 0xdceeff,
        metalness: 0.3,
        roughness: 0.35
    });

    // HELPER: BOX
    function createBox(name, x, y, z, w, h, d, material) {

        const geometry = new THREE.BoxGeometry(w, h, d);
        const mesh = new THREE.Mesh(geometry, material);

        mesh.name = name;
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        scene.add(mesh);

        return mesh;
    }

    // HELPER: NEON LINE
    function createNeon(x, y, z, w, h, d) {

        return createBox(
            "Neon Light",
            x, y, z,
            w, h, d,
            neonMat
        );
    }

    // LIGHTING
    scene.add(new THREE.AmbientLight(0x7daeff, 0.8));

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(5, 10, 7);
    mainLight.castShadow = true;
    scene.add(mainLight);

    const blueLight = new THREE.PointLight(0x087cff, 90, 20);
    blueLight.position.set(0, 5, -3);
    scene.add(blueLight);

    const sideLight = new THREE.PointLight(0x168bff, 65, 15);
    sideLight.position.set(-5, 3, 2);
    scene.add(sideLight);

    // FLOOR
    createBox(
        "Room Floor",
        0, -0.2, 0,
        14, 0.4, 12,
        floorMat
    );

    // BACK WALL
    createBox(
        "Back Wall",
        0, 3.5, -6,
        14, 7, 0.3,
        wallMat
    );

    // LEFT WALL
    createBox(
        "Left Wall",
        -7, 3.5, 0,
        0.3, 7, 12,
        wallMat
    );

    // RIGHT WALL
    createBox(
        "Right Wall",
        7, 3.5, 0,
        0.3, 7, 12,
        wallMat
    );

    // CEILING NEON
    createNeon(0, 6.85, -5.7, 10, 0.045, 0.04);
    createNeon(-6.7, 6.85, 0, 0.04, 0.045, 10);
    createNeon(6.7, 6.85, 0, 0.04, 0.045, 10);

    // FLOOR GRID
    const grid = new THREE.GridHelper(
        14,
        28,
        0x1266ad,
        0x17304c
    );

    grid.position.y = 0.015;
    scene.add(grid);

    // WALL BRAND
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#071629";
    ctx.fillRect(0, 0, 1024, 256);

    ctx.textAlign = "center";
    ctx.font = "bold 115px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#168bff";
    ctx.shadowBlur = 25;
    ctx.fillText("NIRMAL", 512, 145);

    ctx.shadowBlur = 0;
    ctx.font = "28px Arial";
    ctx.fillStyle = "#70baff";
    ctx.fillText("PERSONAL DIGITAL SPACE", 512, 205);

    const brandTexture = new THREE.CanvasTexture(canvas);

    const brand = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 1.25),
        new THREE.MeshBasicMaterial({
            map: brandTexture,
            transparent: true
        })
    );

    brand.position.set(0, 5.4, -5.78);
    scene.add(brand);

    // DESK
    createBox(
        "Desk Top",
        0, 1.65, -2.2,
        5.2, 0.18, 1.8,
        darkMetal
    );

    // DESK LEGS
    [-2.3, 2.3].forEach(x => {
        createBox("Desk Leg", x, 0.8, -2.2, 0.16, 1.6, 1.3, blueMetal);
    });

    // MONITOR
    createBox(
        "Monitor Frame",
        0, 3.05, -2.8,
        2.7, 1.65, 0.15,
        darkMetal
    );

    
// REALISTIC DEVELOPER MONITOR SCREEN

const screenCanvas = document.createElement("canvas");
screenCanvas.width = 1024;
screenCanvas.height = 600;

const screenCtx = screenCanvas.getContext("2d");

// Screen background
screenCtx.fillStyle = "#061326";
screenCtx.fillRect(0, 0, 1024, 600);

// Top bar
screenCtx.fillStyle = "#102947";
screenCtx.fillRect(0, 0, 1024, 65);

screenCtx.fillStyle = "#168bff";
screenCtx.font = "bold 27px Arial";
screenCtx.fillText("NIRMAL.DEV", 35, 42);

// Code display
screenCtx.font = "25px monospace";

const codeLines = [
    ["const developer =", "#70c8ff"],
    ["  'NIRMAL';", "#ffffff"],
    ["", "#ffffff"],
    ["function buildFuture() {", "#55b5ff"],
    ["  createProjects();", "#9be3ff"],
    ["  learnNewSkills();", "#9be3ff"],
    ["  keepBuilding();", "#9be3ff"],
    ["}", "#55b5ff"],
    ["", "#ffffff"],
    ["// CREATIVE MINDS.", "#64aaff"],
    ["// DIGITAL FUTURE.", "#64aaff"]
];

codeLines.forEach((line, index) => {
    screenCtx.fillStyle = line[1];
    screenCtx.fillText(
        line[0],
        55,
        130 + index * 39
    );
});

// Glowing cursor
screenCtx.fillStyle = "#168bff";
screenCtx.fillRect(310, 490, 12, 30);

const screenTexture = new THREE.CanvasTexture(screenCanvas);

screenTexture.colorSpace = THREE.SRGBColorSpace;

const screenMaterial = new THREE.MeshBasicMaterial({
    map: screenTexture
});

const monitorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.48, 1.43),
    screenMaterial
);

monitorScreen.position.set(0, 3.05, -2.68);
scene.add(monitorScreen);


    createNeon(0, 3.78, -2.67, 2.3, 0.025, 0.02);

    // MONITOR STAND
    createBox(
        "Monitor Stand",
        0, 2.15, -2.8,
        0.22, 0.5, 0.2,
        blueMetal
    );

    createBox(
        "Monitor Base",
        0, 1.9, -2.8,
        0.9, 0.08, 0.5,
        darkMetal
    );

    // KEYBOARD
    createBox(
        "Keyboard",
        0, 1.79, -1.65,
        1.5, 0.07, 0.45,
        blueMetal
    );

    // GAMING PC TOWER
    createBox(
        "Gaming PC",
        3.4, 1.5, -2.4,
        0.9, 2.7, 1.2,
        darkMetal
    );

    createBox(
        "PC Glass Panel",
        3.4, 1.5, -1.78,
        0.65, 2.4, 0.025,
        blueMetal
    );

    
// ANIMATED RGB FANS

const rgbFans = [];

[0.8, 1.5, 2.2].forEach(y => {

    const fanGroup = new THREE.Group();

    const fan = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.035, 8, 32),
        neonMat
    );

    fanGroup.add(fan);

    for (let i = 0; i < 4; i++) {

        const blade = new THREE.Mesh(
            new THREE.BoxGeometry(0.055, 0.3, 0.025),
            blueMetal
        );

        blade.position.y = 0.12;
        blade.rotation.z = (Math.PI / 2) * i;

        fanGroup.add(blade);
    }

    fanGroup.position.set(3.4, y, -1.73);

    scene.add(fanGroup);
    rgbFans.push(fanGroup);

});


   
   
/* GAMING CHAIR */

const chairMaterial = new THREE.MeshStandardMaterial({
    color: 0x101827,
    roughness: 0.45,
    metalness: 0.5
});

// Chair seat
createBox(
    "Gaming Chair Seat",
    0, 1.05, 0.1,
    1.35, 0.25, 1.1,
    chairMaterial
);

// Chair backrest
createBox(
    "Gaming Chair Back",
    0, 2.0, 0.65,
    1.3, 1.8, 0.25,
    chairMaterial
);

// Blue chair accents
createNeon(0, 2.0, 0.51, 0.08, 1.45, 0.025);
createNeon(-0.55, 2.0, 0.51, 0.04, 1.45, 0.025);
createNeon(0.55, 2.0, 0.51, 0.04, 1.45, 0.025);

// Chair support
createBox(
    "Chair Support",
    0, 0.65, 0.1,
    0.18, 0.7, 0.18,
    darkMetal
);

// Chair base
createBox(
    "Chair Base",
    0, 0.28, 0.1,
    1.2, 0.12, 1.0,
    darkMetal
);

// SPEAKERS
[-1.85, 1.85].forEach(x => {

    createBox(
        "Desk Speaker",
        x, 2.15, -2.5,
        0.35, 0.65, 0.4,
        darkMetal
    );

    const speakerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.025, 8, 24),
        neonMat
    );

    speakerRing.position.set(x, 2.15, -2.285);
    scene.add(speakerRing);

});

// MOUSE
createBox(
    "Gaming Mouse",
    1.15, 1.8, -1.65,
    0.28, 0.08, 0.42,
    blueMetal
);

// HEADPHONE STAND
createBox(
    "Headphone Stand",
    -1.7, 2.05, -1.9,
    0.08, 0.55, 0.08,
    darkMetal
);

const headphoneArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.035, 8, 32, Math.PI),
    neonMat
);

headphoneArc.position.set(-1.7, 2.35, -1.9);
scene.add(headphoneArc);

// DESK LED STRIP
createNeon(0, 1.52, -1.28, 5, 0.035, 0.025);

    // HOLOGRAPHIC PROJECT CARDS

const clickableObjects = [];

function createHologramCard(title, subtitle, x, y, z, target) {

    const cardCanvas = document.createElement("canvas");
    cardCanvas.width = 700;
    cardCanvas.height = 350;

    const ctx = cardCanvas.getContext("2d");

    // Background
    ctx.fillStyle = "#061a32";
    ctx.fillRect(0, 0, 700, 350);

    // Neon border
    ctx.strokeStyle = "#168bff";
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 684, 334);

    // Glow
    ctx.shadowColor = "#168bff";
    ctx.shadowBlur = 25;

    // Title
    ctx.textAlign = "center";
    ctx.font = "bold 65px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(title, 350, 155);

    // Subtitle
    ctx.shadowBlur = 0;
    ctx.font = "28px Arial";
    ctx.fillStyle = "#70baff";
    ctx.fillText(subtitle, 350, 225);

    // Bottom line
    ctx.fillStyle = "#168bff";
    ctx.fillRect(180, 270, 340, 5);

    const texture = new THREE.CanvasTexture(cardCanvas);

    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide
    });

    const card = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 1.25),
        material
    );

    card.position.set(x, y, z);
    card.userData.baseY = y;
    card.userData.phase = Math.random() * Math.PI * 2;
    card.userData.target = target;

    scene.add(card);
    clickableObjects.push(card);
}

// THREE HOLOGRAM CARDS

createHologramCard(
    "MY PROJECTS",
    "EXPLORE MY WORK",
    -4.2, 2.2, -5.48,
    "#projects"
);

createHologramCard(
    "MY SKILLS",
    "TECHNICAL EXPERTISE",
    0, 4.3, -5.48,
    "#skills"
);

createHologramCard(
    "MY JOURNEY",
    "EDUCATION & EXPERIENCE",
    4.2, 2.2, -5.48,
    "#education"
);

   // NIRMAL AI HOLOGRAM

const aiHologram = new THREE.Group();

// Main AI Orb
const aiOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 32, 32),
    new THREE.MeshStandardMaterial({
        color: 0x168bff,
        emissive: 0x087cff,
        emissiveIntensity: 2.5,
        metalness: 0.8,
        roughness: 0.15
    })
);

aiHologram.add(aiOrb);

// Outer Ring
const aiRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.025, 12, 80),
    new THREE.MeshBasicMaterial({ color: 0x168bff })
);

aiRing1.rotation.x = Math.PI / 2.5;
aiHologram.add(aiRing1);

// Second Ring
const aiRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.9, 0.018, 12, 80),
    new THREE.MeshBasicMaterial({ color: 0x70baff })
);

aiRing2.rotation.y = Math.PI / 2;
aiHologram.add(aiRing2);

   // AI HOLOGRAM NAME DISPLAY

const aiTextCanvas = document.createElement("canvas");
aiTextCanvas.width = 512;
aiTextCanvas.height = 160;

const aiTextCtx = aiTextCanvas.getContext("2d");

aiTextCtx.textAlign = "center";
aiTextCtx.shadowColor = "#168bff";
aiTextCtx.shadowBlur = 25;

aiTextCtx.font = "bold 65px Arial";
aiTextCtx.fillStyle = "#ffffff";
aiTextCtx.fillText("NIRMAL AI", 256, 75);

aiTextCtx.shadowBlur = 0;
aiTextCtx.font = "25px Arial";
aiTextCtx.fillStyle = "#70baff";
aiTextCtx.fillText("YOUR DIGITAL ASSISTANT", 256, 125);

const aiTextTexture = new THREE.CanvasTexture(aiTextCanvas);

const aiText = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 0.88),
    new THREE.MeshBasicMaterial({
        map: aiTextTexture,
        transparent: true,
        side: THREE.DoubleSide
    })
);

aiText.position.set(0, -1.1, 0);
aiHologram.add(aiText);

// AI Glow Light
const aiLight = new THREE.PointLight(0x168bff, 30, 5);
aiHologram.add(aiLight);

// Position
aiHologram.position.set(5.2, 2.8, -2.8);

scene.add(aiHologram);
    
    // RAYCASTER - HOLOGRAM CARD CLICK

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener("click", event => {

    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(clickableObjects);

    if (hits.length > 0) {

        const target = hits[0].object.userData.target;
        const section = document.querySelector(target);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });
        }

    }

});

    // RESET CAMERA
    const resetButton = document.getElementById("room-reset");

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            camera.position.set(10, 7, 13);
            controls.target.set(0, 2.2, 0);
            controls.update();

        });

    }

   // FIRST PERSON WALKING MODE

let walkingMode = false;

const walkButton = document.getElementById("walk-mode");
const joystick = document.getElementById("mobile-joystick");
const joystickStick = document.getElementById("joystick-stick");
const walkInstructions = document.getElementById("walk-instructions");

const walkKeys = {};

const walkDirection = new THREE.Vector3();
const walkForward = new THREE.Vector3();
const walkRight = new THREE.Vector3();

let joystickX = 0;
let joystickY = 0;

const walkSpeed = 0.09;

if (walkButton) {

    walkButton.addEventListener("click", () => {

        walkingMode = !walkingMode;

        if (walkingMode) {

            controls.enabled = false;
            walkButton.textContent = "EXIT WALK MODE";

            joystick.style.display = "flex";
            walkInstructions.style.display = "block";

        } else {

            controls.enabled = true;
            walkButton.textContent = "ENTER WALK MODE";

            joystick.style.display = "none";
            walkInstructions.style.display = "none";

            joystickX = 0;
            joystickY = 0;

            joystickStick.style.transform = "translate(0, 0)";
        }

    });

}

// PC KEYBOARD CONTROLS

window.addEventListener("keydown", event => {

    if (!walkingMode) return;

    walkKeys[event.key.toLowerCase()] = true;

});

window.addEventListener("keyup", event => {

    walkKeys[event.key.toLowerCase()] = false;

});

// MOBILE JOYSTICK

if (joystick) {

    let joystickPointer = null;

    joystick.addEventListener("pointerdown", event => {

        if (!walkingMode) return;

        joystickPointer = event.pointerId;
        joystick.setPointerCapture(event.pointerId);

        updateJoystick(event);

    });

    joystick.addEventListener("pointermove", event => {

        if (event.pointerId !== joystickPointer) return;

        updateJoystick(event);

    });

    function updateJoystick(event) {

        const rect = joystick.getBoundingClientRect();

        let x = event.clientX - (rect.left + rect.width / 2);
        let y = event.clientY - (rect.top + rect.height / 2);

        const maxDistance = 35;
        const distance = Math.sqrt(x * x + y * y);

        if (distance > maxDistance) {

            x = (x / distance) * maxDistance;
            y = (y / distance) * maxDistance;

        }

        joystickX = x / maxDistance;
        joystickY = y / maxDistance;

        joystickStick.style.transform =
            `translate(${x}px, ${y}px)`;

    }

    function resetJoystick() {

        joystickPointer = null;
        joystickX = 0;
        joystickY = 0;

        joystickStick.style.transform = "translate(0, 0)";

    }

    joystick.addEventListener("pointerup", resetJoystick);
    joystick.addEventListener("pointercancel", resetJoystick);

}

    // RESIZE
    window.addEventListener("resize", () => {

        const width = container.clientWidth;
        const height = container.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    });

   
/* FUTURISTIC FLOATING PARTICLES */

const particleGeometry = new THREE.BufferGeometry();

const particleCount = 180;
const particlePositions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {

    particlePositions[i * 3] = (Math.random() - 0.5) * 13;
    particlePositions[i * 3 + 1] = Math.random() * 6;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 11;

}

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0x45aaff,
    size: 0.045,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
});

const particleField = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(particleField);


    // ANIMATION
    
function animate() {

    requestAnimationFrame(animate);

    // RGB FAN ANIMATION
    rgbFans.forEach(fan => {
        fan.rotation.z += 0.06;
    });

    // HOLOGRAM FLOATING ANIMATION
    clickableObjects.forEach(card => {
        card.position.y =
            card.userData.baseY +
            Math.sin(Date.now() * 0.0015 + card.userData.phase) * 0.08;
    });

    // NIRMAL AI HOLOGRAM ANIMATION
    aiOrb.rotation.y += 0.015;

    // AI ORB GLOW PULSE
    aiOrb.material.emissiveIntensity =
        2 + Math.sin(Date.now() * 0.003) * 1;

    aiRing1.rotation.z += 0.012;
    aiRing2.rotation.x += 0.008;

    aiHologram.position.y =
        2.8 + Math.sin(Date.now() * 0.0015) * 0.12;

    // FIRST PERSON WALKING MOVEMENT
    if (walkingMode) {

        let forward = 0;
        let sideways = 0;

        if (walkKeys["w"] || walkKeys["arrowup"]) forward += 1;
        if (walkKeys["s"] || walkKeys["arrowdown"]) forward -= 1;
        if (walkKeys["d"] || walkKeys["arrowright"]) sideways += 1;
        if (walkKeys["a"] || walkKeys["arrowleft"]) sideways -= 1;

        forward += -joystickY;
        sideways += joystickX;

        walkForward.set(0, 0, -1);
        camera.getWorldDirection(walkForward);
        walkForward.y = 0;
        walkForward.normalize();

        walkRight.crossVectors(walkForward, camera.up).normalize();

        walkDirection.set(0, 0, 0);
        walkDirection.addScaledVector(walkForward, forward);
        walkDirection.addScaledVector(walkRight, sideways);

        if (walkDirection.length() > 1) {
            walkDirection.normalize();
        }

        camera.position.addScaledVector(walkDirection, walkSpeed);

        camera.position.x = THREE.MathUtils.clamp(camera.position.x, -6, 6);
        camera.position.z = THREE.MathUtils.clamp(camera.position.z, -5, 5);
    }

    controls.update();
    particleField.rotation.y += 0.0008;
    renderer.render(scene, camera);

}

animate();


    animate();

    // REMOVE LOADING SCREEN
    if (loading) {
        loading.classList.add("hidden");

        setTimeout(() => {
            loading.style.display = "none";
        }, 600);
    }

}
