import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';


// Scene and Camera
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(-10, 4, 10);


// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.appendChild(renderer.domElement);


// Environment
const environment = new THREE.PMREMGenerator(renderer);
scene.environment = environment.fromScene(new RoomEnvironment(), 0.0025).texture;
environment.dispose();


// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = true;
controls.autoRotateSpeed = 10;

controls.addEventListener('start', () => {
    controls.autoRotate = false;
});
controls.addEventListener('end', () => {
    controls.autoRotate = true;
});


// Load FBX and its texture
const loader = new FBXLoader();

loader.load('Icelion/icelion3.fbx', (model) => {
    const textureLoader = new THREE.TextureLoader();
    const texturemap = textureLoader.load('Icelion/icelion3.png');
    texturemap.colorSpace = THREE.SRGBColorSpace;

    model.traverse((child) => {

    if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material = new THREE.MeshStandardMaterial({
            map: texturemap,
            roughness: 0, // For smooth wet surface
            metalness: 0 }); }});

    model.scale.setScalar(0.01);
    model.position.set(0, -4, 0);

    scene.add(model);
});


// Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


// Animation loop
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();
