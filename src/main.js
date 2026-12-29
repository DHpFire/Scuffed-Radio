import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
  antialias: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
const sunLight = new THREE.DirectionalLight(0xffffff, 2);
sunLight.position.set(5, 5, 5);
scene.add(ambientLight, sunLight);

// Torus (test object, delete once your model shows)
//const torus = new THREE.Mesh(
//  new THREE.TorusGeometry(10, 3, 16, 100),
//  new THREE.MeshStandardMaterial({ color: 0xff6347 })
//);
//scene.add(torus);

// Model
new GLTFLoader().load(
  '/scene.gltf',
  (gltf) => {
    const model = gltf.scene;

    // Scale to about 10 units wide and center it
    const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    model.scale.setScalar(40 / Math.max(size.x, size.y, size.z));
    const center = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3());
    model.position.sub(center);

    scene.add(model);
  },
  undefined,
  (error) => console.error(error)
);

// Background
const background = new THREE.TextureLoader().load('./pexels-parimoofarhaan-29292797.jpg');
background.colorSpace = THREE.SRGBColorSpace;
scene.background = background;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  // torus.rotation.x += 0.01;
  // torus.rotation.y += 0.005;
  // torus.rotation.z += 0.01;
  controls.update();
  renderer.render(scene, camera);
}
animate();