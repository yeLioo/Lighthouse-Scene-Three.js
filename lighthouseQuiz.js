import * as THREE from "./three.js-r145/three.js-r145/build/three.module.js"

var scene, camera, renderer;

const createBox = (x, y, z) => {
    var geo = new THREE.BoxGeometry(x, y, z, 20, 20);
    var mat = new THREE.MeshLambertMaterial({
        color: "#888888"
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 0, 0);
    return mesh;
}

const createBody = (rTop, rBot, height) => {
    var geo = new THREE.CylinderGeometry(rTop, rBot, height, 100, 1, false);
    var mat = new THREE.MeshStandardMaterial({
        color: "#FFFFFF"
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 10, 0);
    return mesh;
}

const createNeck = (rTop, rBot, height) => {
    var geo = new THREE.CylinderGeometry(rTop, rBot, height, 20, 1, false);
    var mat = new THREE.MeshStandardMaterial({
        color: "#AC443C"
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 20, 0);
    return mesh;
}

const createFence = (rTop, rBot, height) => {
    var geo = new THREE.CylinderGeometry(rTop, rBot, height, 10, 1, true);
    var mat = new THREE.MeshStandardMaterial({
        color: "#5C0000",
        wireframe: true,
        metalness: 0.7,
        roughness: 0.3
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 21, 0);
    return mesh;
}

const createHead = (rTop, rBot, height) => {
    var geo = new THREE.CylinderGeometry(rTop, rBot, height, 30, 1, false);
    var mat = new THREE.MeshStandardMaterial({
        color: "#FFFFFF"
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 22, 0);
    return mesh;
}

const createCone = (rad, height) => {
    var geo = new THREE.ConeGeometry(rad, height, 100, 1, false);
    var mat = new THREE.MeshStandardMaterial({
        color: "#AC443C",
        roughness: 0.6,
        metalness: 1
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 25, 0);
    return mesh;
}

const createTop = (rad) => {
    var geo = new THREE.SphereGeometry(rad, 32, 32);
    var mat = new THREE.MeshStandardMaterial({
        color: "#AC443C",
        roughness: 0.6,
        metalness: 1
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.position.set(0, 26.5, 0);
    return mesh;
}

const createGround = (w, h) => {
    var geo = new THREE.PlaneGeometry(w, h);
    var mat = new THREE.MeshLambertMaterial({
        color: "#EFDBB9"
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, -1, 0);
    mesh.rotation.x = -Math.PI/2;
    mesh.receiveShadow = true;
    return mesh;
}

const createPL = () => {
    const light = new THREE.PointLight("#FFFFFF", 1.5, 10000, 0);
    light.position.set(80, 100, 100);
    light.castShadow = true;
    light.shadow.mapSize.width = 512;
    light.shadow.mapSize.height = 512;
    return light;
}

const createAL = () => new THREE.AmbientLight("#FFFFFF", 0.1);

const init = () => {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(65, window.innerWidth/window.innerHeight, 0.1, 1000);
    camera.position.set(0, 34, 30);
    camera.lookAt(0, 10, 0);


    renderer = new THREE.WebGLRenderer({antialias: true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    document.body.appendChild(renderer.domElement);
    renderer.setClearColor("#EEEEEE");

    var body = createBody(2.6, 4, 20);
    var floor = createBox(9, 2, 9);
    var neck = createNeck(3.6, 3.6, 0.5);
    var fence = createFence(3.2, 3.2, 1);
    var head = createHead(2.2, 2.2, 3);
    var roof = createCone(3.5, 3.5);
    var top = createTop(0.5);
    
    var ground = createGround(100, 100);
    var pl = createPL();
    var al = createAL();

    scene.add(pl, al);
    scene.add(body, floor, neck, fence, head, roof, top);
    scene.add(ground);
}

const render = () => {
    requestAnimationFrame(render);
    renderer.render(scene, camera);
}

window.onload = () => {
    init();
    render();
}

window.onresize = () => {
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
