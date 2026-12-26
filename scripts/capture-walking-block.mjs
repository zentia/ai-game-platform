#!/usr/bin/env node
/** 抓取 walking-block 上游程序化几何与步态，作为 Godot 原生 pck 的静态网格来源。
 *
 *  上游 src/mods/building.js / chassis.js 的 create(ctx) 会生成几十万三角形的
 *  混凝土板、窗、凹廊、晾衣、屋顶杂物、机械底盘等；手写 GDScript 复刻只能逼近轮廓，
 *  细节差得远。这里在 Node 里用仓库自带的 three.module.js + 桩 ctx 真正跑一遍上游
 *  生成器，把 BufferGeometry 烘焙成 walker-local 的顶点/法线/颜色/索引，写进中间文件，
 *  再由 scripts/wb-import-capture.gd 转成 ArrayMesh .res 交给 Godot。
 *
 *  legs.js 也照此办理：48 个 InstancedMesh 按刚性部件合并成 wb_lg*.res，
 *  再用上游自己的 update(t) + bodyPose(t) 把一个步态周期内的实例矩阵采样成
 *  wb_legs_anim.bin（WBL1），运行时 Godot 只需插值这些矩阵，不必重写 IK/液压连杆。
 *
 *    node scripts/capture-walking-block.mjs [--min-area=0.02] [--legs-min-area=0.03]
 *        [--leg-samples=96] [--out=build/wb-walking-block.bin]
 *
 *  只依赖仓库内文件；canvas / 材质 / 后期相关 API 用桩替掉，不参与几何生成。
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAME = path.join(ROOT, 'three/walking-block');
const THREE_URL = path.join(GAME, 'vendor/three.module.js');
const arg = (k, d) => process.argv.find(a => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const MIN_AREA = parseFloat(arg('min-area', '0.02'));
const LEGS_MIN_AREA = parseFloat(arg('legs-min-area', '0.03'));
const LEG_SAMPLES = parseInt(arg('leg-samples', '96'), 10);
const OUT = path.resolve(ROOT, arg('out', 'build/wb-walking-block.bin'));
const ANIM = path.join(GAME, 'native/wb_legs_anim.bin');

const THREE = await import(THREE_URL);
const { CFG } = await import(path.join(GAME, 'src/config.js'));
const gait = await import(path.join(GAME, 'src/gait.js'));

// ---- 浏览器 API 桩：上游用 canvas 画程序化贴图，几何生成不读像素，返回空 ctx 即可 ----
const gradient = { addColorStop() {} };
const stub2d = { width: 64, data: new Uint8ClampedArray(4) };
const ctx2d = new Proxy({}, {
    get: (t, k) => k in t ? t[k]
        : (String(k).startsWith('create') && String(k).includes('Gradient') ? () => gradient : () => stub2d),
    set: (t, k, v) => { t[k] = v; return true; },
});
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx2d }) };

const TEX = new Proxy({}, {
    get: (t, k) => (...a) => {
        if (typeof a[2] === 'function') a[2](ctx2d, a[0], a[1]);
        return new THREE.Texture();
    },
});
// mulberry32：上游 TEX.mulberry32，种子与布局必须与浏览器一致
const rng = (s) => () => {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
// 材质只用来取 color / vertexColors / 类型；weathering shader 对几何无影响
const Mats = new Proxy({}, { get: () => (p = {}) => new THREE.MeshStandardMaterial({ color: p.color ?? 0xffffff }) });
const weathered = (p = {}) => new THREE.MeshStandardMaterial({ color: p.color ?? 0xffffff });
const LOOK = {
    fogColor: new THREE.Color(0.066, 0.130, 0.252),
    mistColor: new THREE.Color(0.105, 0.150, 0.225),
    hemiSky: new THREE.Color(0.70, 0.74, 0.82),
};
const scene = new THREE.Scene();
const walker = new THREE.Group();
scene.add(walker);
const ctx = {
    THREE, scene, walker, CFG, gait, LOOK, Mats, TEX, rng, weathered,
    applyWeather: () => {},
    renderer: {}, camera: new THREE.PerspectiveCamera(), post: {}, Q: null,
};

// ---- 把 bare 'three' / addons 说明符换成仓库内的绝对路径后，写到临时目录再 import ----
const TMP = fs.mkdtempSync('/tmp/wb-capture-');
const bgu = fs.readFileSync(path.join(GAME, 'vendor/addons/utils/BufferGeometryUtils.js'), 'utf8')
    .replace(/from ['"]three['"]/g, `from '${THREE_URL}'`);
fs.writeFileSync(path.join(TMP, 'BGU.mjs'), bgu);
async function loadMod(name, instrument = false) {
    let src = fs.readFileSync(path.join(GAME, `src/mods/${name}.js`), 'utf8')
        .replace(/from ['"]three\/addons\/utils\/BufferGeometryUtils\.js['"]/g, `from '${path.join(TMP, 'BGU.mjs')}'`)
        .replace(/from ['"]three['"]/g, `from '${THREE_URL}'`);
    if (instrument) {
        // 只给抓取用：把内部刚性部件列表暴露出来，好按部件合并 InstancedMesh。
        src = src.replace('return { update, group: g, stats: { meshes: allMeshes.length, tris } };',
            'return { update, group: g, stats: { meshes: allMeshes.length, tris }, parts: { hipBase, yoke, thigh, shin, foot, toe, cylMeshes, CYL } };');
        if (!src.includes('parts: {')) throw new Error('legs.js 抓取插桩失败');
    }
    const p = path.join(TMP, `${name}.mjs`);
    fs.writeFileSync(p, src);
    return (await import(p)).create;
}
for (const name of ['building', 'chassis']) await (await loadMod(name))(ctx);
const legMod = await (await loadMod('legs', true))(ctx);
walker.updateMatrixWorld(true);
const walkerInv = walker.matrixWorld.clone().invert();

// ---- 顶点烘焙：位置乘矩阵、法线乘旋转部分、颜色乘材质色并叠加 glow 暖光溢散 ----
const groups = new Map();
function group(key, flags) {
    if (!groups.has(key)) groups.set(key, { key, flags, pos: [], nor: [], col: [], idx: [] });
    return groups.get(key);
}
function bake(o, matrix, g, matColor, glowGain, minArea = MIN_AREA) {
    const geo = o.geometry;
    const P = geo.attributes.position?.array;
    if (!P) return;
    const N = geo.attributes.normal?.array;
    const C = geo.attributes.color?.array;
    const G = geo.attributes.glow?.array;
    const F = geo.attributes.aFx?.array;       // legs.js 的逐图元漆色微调 (aFx.y)
    const I = geo.index?.array;
    const nv = P.length / 3;
    const nt = I ? I.length / 3 : nv / 3;
    const e = matrix.elements;
    const xf = (x, y, z, off) => [
        e[0] * x + e[4] * y + e[8] * z + (off ? e[12] : 0),
        e[1] * x + e[5] * y + e[9] * z + (off ? e[13] : 0),
        e[2] * x + e[6] * y + e[10] * z + (off ? e[14] : 0),
    ];
    const base = g.pos.length / 3;
    for (let i = 0; i < nv; i++) {
        const p = xf(P[3 * i], P[3 * i + 1], P[3 * i + 2], 1);
        g.pos.push(p[0], p[1], p[2]);
        if (N) {
            const n = xf(N[3 * i], N[3 * i + 1], N[3 * i + 2], 0);
            const l = Math.hypot(n[0], n[1], n[2]) || 1;
            g.nor.push(n[0] / l, n[1] / l, n[2] / l);
        } else g.nor.push(0, 1, 0);
        const fx = F ? F[2 * i + 1] : 1;
        for (let k = 0; k < 3; k++) {
            let v = (C ? C[3 * i + k] : 1) * matColor[k] * fx;
            if (G) v += G[3 * i + k] * glowGain;
            g.col.push(Math.min(8, Math.max(0, v)));
        }
    }
    const S = g.pos;
    for (let i = 0; i < nt; i++) {
        const a = base + (I ? I[3 * i] : 3 * i);
        const b = base + (I ? I[3 * i + 1] : 3 * i + 1);
        const c = base + (I ? I[3 * i + 2] : 3 * i + 2);
        const ax = S[3 * a], ay = S[3 * a + 1], az = S[3 * a + 2];
        const ux = S[3 * b] - ax, uy = S[3 * b + 1] - ay, uz = S[3 * b + 2] - az;
        const vx = S[3 * c] - ax, vy = S[3 * c + 1] - ay, vz = S[3 * c + 2] - az;
        const area = 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
        if (area < minArea) continue;     // 亚像素细节：手机 720p 下看不到，却能省掉大半顶点
        g.idx.push(a, b, c);
    }
}

const stats = { meshes: 0, skipped: 0 };
const legMeshes = new Set(legMod.group.children.filter(o => o.isInstancedMesh));
for (const o of (function* walk(n) { yield n; for (const c of n.children) yield* walk(c); })(walker)) {
    if (!o.geometry || legMeshes.has(o)) continue;
    const mat = o.material;
    if (mat?.isShaderMaterial) {
        // 393 扇室内映射窗是 ShaderMaterial + InstancedMesh：aA=(seed,lit,curtain,kind)、
        // aTint 是暖窗色。shader 里的室内细节没法照搬，但按 uGain/lit/tint 还原成
        // 恒定色的窗格立面，是原版最显眼的暖光来源，必须保留。
        const aa = o.geometry.attributes.aA, at = o.geometry.attributes.aTint;
        if (o.isInstancedMesh && aa && at) {
            const g = group('unlit', 1);
            const m = new THREE.Matrix4();
            const rel = walkerInv.clone().multiply(o.matrixWorld);
            for (let i = 0; i < o.count; i++) {
                o.getMatrixAt(i, m);
                const lit = aa.array[4 * i + 1];
                const k = lit > 0.01 ? 1.35 * lit : 0.0;
                const tint = [at.array[3 * i] * k, at.array[3 * i + 1] * k, at.array[3 * i + 2] * k];
                const dark = [0.018, 0.026, 0.042];
                bake(o, rel.clone().multiply(m), g, lit > 0.01 ? tint : dark, 0);
            }
            stats.meshes++;
        } else stats.skipped++;
        continue;
    }
    if (!mat) { stats.skipped++; continue; }
    const unlit = !!mat.isMeshBasicMaterial;
    const vc = !!mat.vertexColors;
    const key = unlit ? 'unlit' : (vc ? 'lit' : 'plain');
    const flags = unlit ? 1 : (vc ? 2 : 0);
    const g = group(key, flags);
    const col = mat.color ? [mat.color.r, mat.color.g, mat.color.b] : [1, 1, 1];
    const gain = unlit ? 0 : 0.55;         // glow 是暖窗在混凝土上的溢散，折进顶点色
    const rel = walkerInv.clone().multiply(o.matrixWorld);
    if (o.isInstancedMesh) {
        const m = new THREE.Matrix4();
        for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); bake(o, rel.clone().multiply(m), g, col, gain); }
    } else bake(o, rel, g, col, gain);
    stats.meshes++;
}

// ---- 腿部：按刚性部件合并 InstancedMesh，几何留在部件局部坐标系 ----
const P = legMod.parts;
const N = gait.NLEGS;
const parts = [];
const addPart = (name, list, count) => {
    const meshes = list.filter(o => o.isInstancedMesh);
    if (!meshes.length || meshes.length !== list.length) throw new Error('部件含非 InstancedMesh: ' + name);
    parts.push({ name, meshes, count });
};
addPart('hip', P.hipBase, N);
addPart('yoke', P.yoke, N);
addPart('thigh', P.thigh, N);
addPart('shin', P.shin, N);
addPart('foot', P.foot, N);
addPart('toe', P.toe, N * 4);
for (const v of P.cylMeshes) {
    const nm = (P.CYL.find(c => c.inst === v) || {}).name || 'cyl';
    addPart('cyl_' + nm + '_body', v.body, v.n);
    addPart('cyl_' + nm + '_rod', v.rod, v.n);
}
const IDENT = new THREE.Matrix4();
for (let p = 0; p < parts.length; p++) {
    const g = group('lg' + p, 2);          // 顶点色，允许压缩属性
    for (const o of parts[p].meshes) {
        const mat = o.material;
        const col = mat?.color ? [mat.color.r, mat.color.g, mat.color.b] : [1, 1, 1];
        bake(o, IDENT, g, col, 0, LEGS_MIN_AREA);
    }
}

// ---- 步态采样：跑上游 update(t)，把每个部件的实例矩阵存成 WBL1 ----
const total = parts.reduce((a, p) => a + p.count, 0);
const colors = new Float32Array(total * 3).fill(1);
{
    let off = 0;
    for (const p of parts) {
        const tinted = p.meshes.find(o => o.instanceColor);
        if (tinted) {
            const a = tinted.instanceColor.array;
            for (let i = 0; i < p.count * 3; i++) colors[off * 3 + i] = a[i];
        }
        off += p.count;
    }
}
const frames = new Float32Array(LEG_SAMPLES * total * 12);
const pose = {};
const euler = new THREE.Euler();
for (let s = 0; s < LEG_SAMPLES; s++) {
    const tt = s / LEG_SAMPLES * gait.GAIT.T;
    gait.bodyPose(tt, pose);
    // update() 用 walker.matrixWorld / quaternion 把世界脚位换算回 walker-local；
    // 这里按上游世界 pose 摆好，得到的实例矩阵就是本机 path-frame walker 的子空间矩阵。
    walker.position.set(pose.x, pose.y, pose.z);
    euler.set(pose.roll, pose.yaw, pose.pitch);
    walker.quaternion.setFromEuler(euler);
    walker.updateMatrixWorld(true);
    legMod.update(tt);
    let off = s * total * 12;
    for (const p of parts) {
        const a = p.meshes[0].instanceMatrix.array;
        for (let i = 0; i < p.count; i++) {
            const b = 16 * i;
            for (const j of [0, 1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14]) frames[off++] = a[b + j];
        }
    }
}
{
    const h = Buffer.alloc(16);
    h.write('WBL1', 0, 'ascii');
    h.writeUInt32LE(LEG_SAMPLES, 4);
    h.writeFloatLE(gait.GAIT.T, 8);
    h.writeUInt32LE(parts.length, 12);
    const counts = Buffer.alloc(parts.length * 4);
    parts.forEach((p, i) => counts.writeUInt32LE(p.count, i * 4));
    const buf = Buffer.concat([h, counts, Buffer.from(colors.buffer), Buffer.from(frames.buffer)]);
    fs.writeFileSync(ANIM, buf);
    console.log(`WBL1: ${parts.length} parts, ${total} instances, ${LEG_SAMPLES} samples -> ${ANIM} ${buf.length}B`);
}

// ---- 打包：WBG1 + 组数 + 每组 {名称, flags, 顶点数, 索引数, pos/nor/col/idx} ----
const chunks = [];
let size = 8;
const head = Buffer.alloc(8);
head.write('WBG1', 0, 'ascii'); head.writeUInt32LE(groups.size, 4);
chunks.push(head);
for (const g of groups.values()) {
    // 面积剔除留下大量不再被引用的顶点，重新编号压缩掉它们
    const map = new Int32Array(g.pos.length / 3).fill(-1);
    const idx2 = [];
    const keep = { pos: [], nor: [], col: [] };
    for (const old of g.idx) {
        let n = map[old];
        if (n < 0) {
            n = keep.pos.length / 3;
            map[old] = n;
            for (let k = 0; k < 3; k++) {
                keep.pos.push(g.pos[3 * old + k]);
                keep.nor.push(g.nor[3 * old + k]);
                keep.col.push(g.col[3 * old + k]);
            }
        }
        idx2.push(n);
    }
    g.pos = keep.pos; g.nor = keep.nor; g.col = keep.col; g.idx = idx2;
    const name = Buffer.from(g.key, 'ascii');
    const h = Buffer.alloc(2 + name.length + 8);
    h.writeUInt8(name.length, 0); name.copy(h, 1);
    h.writeUInt8(g.flags, 1 + name.length);
    h.writeUInt32LE(g.pos.length / 3, 2 + name.length);
    h.writeUInt32LE(g.idx.length, 6 + name.length);
    chunks.push(h);
    for (const [arr, Ctor] of [[g.pos, Float32Array], [g.nor, Float32Array], [g.col, Float32Array], [g.idx, Uint32Array]]) {
        const buf = Buffer.from(new Ctor(arr).buffer);
        chunks.push(buf); size += buf.length;
    }
    size += h.length;
    console.log(`${g.key}: ${g.pos.length / 3} verts, ${g.idx.length / 3} tris`);
}
const raw = Buffer.concat(chunks);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, raw);
fs.writeFileSync(`${OUT}.gz`, zlib.gzipSync(raw, { level: 9 }));
console.log(`meshes=${stats.meshes} skipped=${stats.skipped} minArea=${MIN_AREA} legsMinArea=${LEGS_MIN_AREA}`);
console.log(`wrote ${OUT} ${raw.length}B, gz ${fs.statSync(`${OUT}.gz`).size}B`);
fs.rmSync(TMP, { recursive: true, force: true });
