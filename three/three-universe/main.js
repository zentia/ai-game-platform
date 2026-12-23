import * as THREE from 'three';

// 程序化宇宙：无外部贴图/模型，验证 WebView 的 WebGL2 + ESM importmap + COEP。
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070f);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 3000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.domElement.id = 'canvas'; // 复用 godot-watch 注入的 canvas 尺寸诊断片段
document.body.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0x334466, 1.2));
scene.add(new THREE.PointLight(0xffffff, 2, 0, 0));

// 远景星点
const STAR_COUNT = 4000;
const starPos = new Float32Array(STAR_COUNT * 3);
for (let i = 0; i < STAR_COUNT; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2;
    const r = 400 + Math.random() * 800, s = Math.sqrt(1 - u * u);
    starPos.set([r * s * Math.cos(a), r * u, r * s * Math.sin(a)], i * 3);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
scene.add(new THREE.Points(starGeo,
    new THREE.PointsMaterial({ color: 0x9fb3ff, size: 1.4, sizeAttenuation: false })));

const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 16),
    new THREE.MeshBasicMaterial({ color: 0xffcc66 }));
scene.add(sun);

const PLANETS = [
    { r: 10, size: 0.7, color: 0xa9a29b, speed: 1.6 },
    { r: 15, size: 1.0, color: 0xd9b382, speed: 1.2 },
    { r: 21, size: 1.1, color: 0x5b8fd6, speed: 1.0 },
    { r: 27, size: 0.9, color: 0xc1663f, speed: 0.8 },
    { r: 38, size: 2.4, color: 0xd8b48c, speed: 0.5 },
    { r: 50, size: 2.0, color: 0xe0cf9a, speed: 0.35 },
    { r: 61, size: 1.5, color: 0x8fd3d8, speed: 0.25 },
    { r: 71, size: 1.4, color: 0x6f8fd8, speed: 0.18 },
];
const bodies = [];
for (const p of PLANETS) {
    const pts = [];
    for (let i = 0; i < 128; i++) {
        const a = i / 128 * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * p.r, 0, Math.sin(a) * p.r));
    }
    scene.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x2b3d63, transparent: true, opacity: 0.8 })));
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.size, 16, 12),
        new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.9 }));
    scene.add(mesh);
    bodies.push({ mesh, ...p, phase: Math.random() * Math.PI * 2 });
}

// 球坐标相机：单指拖动旋转，双指/滚轮缩放
const view = { theta: 0.6, phi: 1.05, radius: 120 };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
function applyCamera() {
    const s = Math.sin(view.phi);
    camera.position.set(view.radius * s * Math.sin(view.theta),
        view.radius * Math.cos(view.phi), view.radius * s * Math.cos(view.theta));
    camera.lookAt(0, 0, 0);
}
applyCamera();

const pointers = new Map();
let pinchDist = 0;
function distance() {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
}
renderer.domElement.addEventListener('pointerdown', (e) => {
    renderer.domElement.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) pinchDist = distance();
});
renderer.domElement.addEventListener('pointermove', (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    prev.x = e.clientX; prev.y = e.clientY;
    if (pointers.size === 1) {
        view.theta -= dx * 0.005;
        view.phi = clamp(view.phi - dy * 0.005, 0.12, Math.PI - 0.12);
    } else if (pointers.size === 2) {
        const d = distance();
        if (pinchDist > 0) view.radius = clamp(view.radius * pinchDist / d, 12, 900);
        pinchDist = d;
    }
    applyCamera();
});
for (const ev of ['pointerup', 'pointercancel']) {
    renderer.domElement.addEventListener(ev, (e) => {
        pointers.delete(e.pointerId);
        pinchDist = 0;
    });
}
renderer.domElement.addEventListener('wheel', (e) => {
    view.radius = clamp(view.radius * (1 + Math.sign(e.deltaY) * 0.08), 12, 900);
    applyCamera();
}, { passive: true });
addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    applyCamera();
});

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
    const t = clock.getElapsedTime();
    sun.rotation.y = t * 0.1;
    for (const b of bodies) {
        const a = b.phase + t * b.speed * 0.15;
        b.mesh.position.set(Math.cos(a) * b.r, 0, Math.sin(a) * b.r);
        b.mesh.rotation.y += 0.01;
    }
    renderer.render(scene, camera);
});

// float-cli e2e probe
