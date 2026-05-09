import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color('#222');
scene.fog = new THREE.Fog('#222', 10, 50);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 5, 12);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 3, 0);

// 2. Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 2);
dirLight.position.set(5, 10, 7);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
scene.add(dirLight);

const fillLight = new THREE.PointLight(0x00d2ff, 1.5, 50);
fillLight.position.set(-5, 3, -5);
scene.add(fillLight);

const rimLight = new THREE.PointLight(0xff0055, 1.5, 50);
rimLight.position.set(5, 5, -5);
scene.add(rimLight);

// 3. Materials
const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 0.9,
    roughness: 0.2,
});

const eyeMaterial = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.8
});

// 4. Robot Construction
const robot = new THREE.Group();

// Torso
const torsoGeo = new THREE.BoxGeometry(2, 3, 1.5);
const torso = new THREE.Mesh(torsoGeo, metalMaterial);
torso.position.y = 3.5;
torso.castShadow = true;
robot.add(torso);

// Head Group
const headGroup = new THREE.Group();
headGroup.position.set(0, 5.5, 0); // Pivot at top of torso

const headGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const head = new THREE.Mesh(headGeo, metalMaterial);
head.position.y = 0.75; 
head.castShadow = true;
headGroup.add(head);

// Eyes
const eyeGeo = new THREE.SphereGeometry(0.2, 16, 16);
const leftEye = new THREE.Mesh(eyeGeo, eyeMaterial);
leftEye.position.set(-0.3, 1, 0.75);
const rightEye = new THREE.Mesh(eyeGeo, eyeMaterial);
rightEye.position.set(0.3, 1, 0.75);
headGroup.add(leftEye);
headGroup.add(rightEye);

robot.add(headGroup);

// Arms
const armGeo = new THREE.CylinderGeometry(0.3, 0.3, 2.5, 16);

const leftArmGroup = new THREE.Group();
leftArmGroup.position.set(-1.4, 4.5, 0);
const leftArm = new THREE.Mesh(armGeo, metalMaterial);
leftArm.position.y = -1.25;
leftArm.castShadow = true;
leftArmGroup.add(leftArm);
robot.add(leftArmGroup);

const rightArmGroup = new THREE.Group();
rightArmGroup.position.set(1.4, 4.5, 0);
const rightArm = new THREE.Mesh(armGeo, metalMaterial);
rightArm.position.y = -1.25;
rightArm.castShadow = true;
rightArmGroup.add(rightArm);
robot.add(rightArmGroup);

// Legs
const legGeo = new THREE.CylinderGeometry(0.4, 0.4, 2.5, 16);

const leftLegGroup = new THREE.Group();
leftLegGroup.position.set(-0.6, 2, 0);
const leftLeg = new THREE.Mesh(legGeo, metalMaterial);
leftLeg.position.y = -1.25;
leftLeg.castShadow = true;
leftLegGroup.add(leftLeg);
robot.add(leftLegGroup);

const rightLegGroup = new THREE.Group();
rightLegGroup.position.set(0.6, 2, 0);
const rightLeg = new THREE.Mesh(legGeo, metalMaterial);
rightLeg.position.y = -1.25;
rightLeg.castShadow = true;
rightLegGroup.add(rightLeg);
robot.add(rightLegGroup);

scene.add(robot);

// Floor
const floorGeo = new THREE.PlaneGeometry(50, 50);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// 5. Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Walking animation
    const swing = Math.sin(time * 3);
    
    leftArmGroup.rotation.x = swing * 0.8;
    rightArmGroup.rotation.x = -swing * 0.8;
    
    leftLegGroup.rotation.x = -swing * 0.6;
    rightLegGroup.rotation.x = swing * 0.6;
    
    // Bobbing
    robot.position.y = Math.abs(Math.sin(time * 6)) * 0.2;
    
    // Head look
    headGroup.rotation.y = Math.sin(time * 1.5) * 0.3;

    controls.update();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
