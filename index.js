import * as THREE from "./three.js-r145/build/three.module.js";
import { OrbitControls } from "./three.js-r145/examples/jsm/controls/OrbitControls.js";
import { Water } from "./three.js-r145/examples/jsm/objects/Water.js";
import { Sky } from "./three.js-r145/examples/jsm/objects/Sky.js";

let scene, camera, renderer, controls, clock;
let lighthouse, beam, water, sun, sky, boat;
let birds = [];

// Lighthouse
const createBox = (x, y, z, color = "#888") => {
  const geo = new THREE.BoxGeometry(x, y, z, 10, 10);
  const mat = new THREE.MeshStandardMaterial({ color });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

const createBody = (rTop, rBot, height) => {
  const geo = new THREE.CylinderGeometry(rTop, rBot, height, 64);
  const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 10;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

const createNeck = () => {
  const geo = new THREE.CylinderGeometry(3.6, 3.6, 0.5, 20);
  const mat = new THREE.MeshStandardMaterial({ color: "#ac443c" });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 20;
  mesh.castShadow = true;
  return mesh;
};

const createFence = () => {
  const geo = new THREE.CylinderGeometry(3.2, 3.2, 1, 12, 1, true);
  const mat = new THREE.MeshStandardMaterial({
    color: "#5c0000",
    wireframe: true,
    metalness: 0.6,
    roughness: 0.3,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 21;
  mesh.castShadow = true;
  return mesh;
};

const createHead = () => {
  const geo = new THREE.CylinderGeometry(2.2, 2.2, 3, 32);
  const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 22;
  mesh.castShadow = true;
  return mesh;
};

const createCone = () => {
  const geo = new THREE.ConeGeometry(3.5, 3.5, 64);
  const mat = new THREE.MeshStandardMaterial({
    color: "#ac443c",
    roughness: 0.3,
    metalness: 0.5,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 25;
  mesh.castShadow = true;
  return mesh;
};

const createTop = () => {
  const geo = new THREE.SphereGeometry(0.5, 32, 32);
  const mat = new THREE.MeshStandardMaterial({
    color: "#ac443c",
    roughness: 0.4,
    metalness: 0.8,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 26.5;
  mesh.castShadow = true;
  return mesh;
};

const createLighthouse = () => {
  const floor = createBox(9, 2, 9, "#777");
  const body = createBody(2.6, 4, 20);
  const neck = createNeck();
  const fence = createFence();
  const head = createHead();
  const roof = createCone();
  const top = createTop();

  const group = new THREE.Group();
  group.add(floor, body, neck, fence, head, roof, top);
  group.position.y = -1.5;
  return group;
};

// Boat
const createBoat = () => {
  const boat = new THREE.Group();

  const hullGeo = new THREE.BoxGeometry(6, 1.2, 2);
  const hullMat = new THREE.MeshStandardMaterial({
    color: "#703b18",
    roughness: 0.6,
    metalness: 0.1,
  });
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.castShadow = true;
  hull.receiveShadow = true;
  hull.position.y = 0.5;
  boat.add(hull);

  const cabinGeo = new THREE.BoxGeometry(2, 1.4, 1.6);
  const cabinMat = new THREE.MeshStandardMaterial({
    color: "#e8e8e8",
    roughness: 0.5,
  });
  const cabin = new THREE.Mesh(cabinGeo, cabinMat);
  cabin.position.set(0, 1.6, 0);
  cabin.castShadow = true;
  boat.add(cabin);

  const roofGeo = new THREE.BoxGeometry(2.2, 0.1, 1.8);
  const roofMat = new THREE.MeshStandardMaterial({
    color: "#ac443c",
    roughness: 0.3,
  });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.set(0, 2.3, 0);
  boat.add(roof);

  const mastGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8);
  const mastMat = new THREE.MeshStandardMaterial({ color: "#cccccc" });
  const mast = new THREE.Mesh(mastGeo, mastMat);
  mast.position.set(0.8, 2.9, 0);
  boat.add(mast);

  const lamp = new THREE.PointLight("#fff0b0", 0.8, 15);
  lamp.position.set(0.8, 3.3, 0);
  boat.add(lamp);

  boat.position.set(12, -1.8, 10);
  boat.rotation.y = Math.PI / 4;

  return boat;
};

const createBoatShadow = (x, z) => {
  const geo = new THREE.CircleGeometry(3, 64);
  const mat = new THREE.MeshBasicMaterial({
    color: "#000000",
    transparent: true,
    opacity: 0.25,
  });
  const shadow = new THREE.Mesh(geo, mat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(x, -1.95, z);
  return shadow;
};

// Birds
const createBirds = (count = 6) => {
  const birdsGroup = new THREE.Group();
  const birdGeo = new THREE.ConeGeometry(0.2, 0.6, 6);
  const birdMat = new THREE.MeshStandardMaterial({ color: "#222" });

  for (let i = 0; i < count; i++) {
    const bird = new THREE.Mesh(birdGeo, birdMat);
    bird.position.set(
      Math.random() * 40 - 20,
      25 + Math.random() * 8,
      Math.random() * 40 - 20
    );
    bird.rotation.z = Math.PI;
    birdsGroup.add(bird);
    birds.push(bird);
  }

  return birdsGroup;
};

// Environment
const createWater = () => {
  const waterGeometry = new THREE.PlaneGeometry(10000, 10000);

  const water = new Water(waterGeometry, {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: new THREE.TextureLoader().load(
      "./three.js-r145/examples/textures/waternormals.jpg",
      (texture) => {
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      }
    ),
    sunDirection: new THREE.Vector3(),
    sunColor: 0xffddaa,
    waterColor: 0x001e0f,
    distortionScale: 3.7,
    fog: true,
  });

  water.rotation.x = -Math.PI / 2;
  water.position.y = -2;
  return water;
};

const createSky = () => {
  const sky = new Sky();
  sky.scale.setScalar(10000);

  const uniforms = sky.material.uniforms;
  uniforms["turbidity"].value = 8;
  uniforms["rayleigh"].value = 1.2;
  uniforms["mieCoefficient"].value = 0.005;
  uniforms["mieDirectionalG"].value = 0.8;

  sun = new THREE.Vector3();
  const phi = THREE.MathUtils.degToRad(85);
  const theta = THREE.MathUtils.degToRad(180);
  sun.setFromSphericalCoords(1, phi, theta);
  uniforms["sunPosition"].value.copy(sun);

  return sky;
};

// Light
const createSunLight = () => {
  const light = new THREE.DirectionalLight("#ffd6a3", 1.2);
  light.position.set(-80, 60, 50);
  light.castShadow = true;
  light.shadow.mapSize.width = 4096;
  light.shadow.mapSize.height = 4096;
  light.shadow.bias = -0.0003;
  const d = 80;
  light.shadow.camera.left = -d;
  light.shadow.camera.right = d;
  light.shadow.camera.top = d;
  light.shadow.camera.bottom = -d;
  return light;
};

const createBeam = () => {
  const light = new THREE.SpotLight("#fff2cc", 2, 250, Math.PI / 10, 0.6, 1);
  light.position.set(0, 24.5, 0);
  light.castShadow = true;
  light.target.position.set(0, 24.5, 20);
  scene.add(light.target);
  return light;
};

const init = () => {
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#202838");
  scene.fog = new THREE.Fog("#202838", 100, 1000);

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 20000);
  camera.position.set(70, 35, 100);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  document.body.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight("#88aaff", "#224466", 0.6);
  const sunLight = createSunLight();
  const ambient = new THREE.AmbientLight("#334455", 0.3);

  sky = createSky();
  water = createWater();
  lighthouse = createLighthouse();
  beam = createBeam();
  boat = createBoat();
  const birdGroup = createBirds();

  const boatShadow = createBoatShadow(12, 10);
  scene.add(boatShadow);

  water.material.uniforms["sunDirection"].value.copy(sun).normalize();

  scene.add(hemi, sunLight, ambient, sky, lighthouse, beam, water, boat, birdGroup);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI / 2.2;
  controls.target.set(0, 15, 0);

  clock = new THREE.Clock();
  window.addEventListener("resize", onWindowResize);
};

// ANIMATION 
const animate = () => {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const t = clock.getElapsedTime();

  water.material.uniforms["time"].value += delta * 2.0;

  beam.target.position.x = Math.sin(t * 0.4) * 50;
  beam.target.position.z = Math.cos(t * 0.4) * 50;
  beam.target.updateMatrixWorld();

  boat.position.y = -1.8 + Math.sin(t * 1.2) * 0.05;
  boat.rotation.z = Math.sin(t * 0.7) * 0.02;
  boat.rotation.y += 0.001;
  
  birds.forEach((bird, i) => {
    const radius = 25 + i * 2;
    const speed = 0.4 + i * 0.05;
    bird.position.x = Math.cos(t * speed + i) * radius;
    bird.position.z = Math.sin(t * speed + i) * radius;
    bird.position.y = 25 + Math.sin(t * 1.5 + i) * 2;
    bird.rotation.y = Math.atan2(
      -Math.sin(t * speed + i),
      -Math.cos(t * speed + i)
    );
  });

  controls.update();
  renderer.render(scene, camera);
};

const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

window.onload = () => {
  init();
  animate();
};