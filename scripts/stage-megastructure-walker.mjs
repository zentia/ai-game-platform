#!/usr/bin/env node
/** 给 three/megastructure/ 准备角色资产：从上游 long-wind 的 enemy-spearman.glb
 *  裁出「一个网格 + 骨架 + 一张 basecolor + walk 动画」，得到约 3MB 的 walker.glb。
 *
 *    node scripts/stage-long-wind.mjs                       # 先按仓库既有流程拉上游素材到 dl/
 *    node scripts/stage-megastructure-walker.mjs [输出路径] # 手动裁一份到 three/megastructure/
 *
 *  部署时由 three/megastructure/build.mjs 调 trimWalker() 直接写进部署目录，
 *  与 three/long-wind/build.mjs 一样按上游 GitHub tree/raw 现拉素材。
 *  上游素材由 jbang2004/long-wind 的作者用 Tripo AI 生成（Mixamo 风格骨架），
 *  见 three/long-wind/UPSTREAM-CREDITS.md：不属于该仓库 MIT 许可，按 Tripo AI 条款使用，
 *  且请勿单独提取或再分发 —— 所以这里**不把 walker.glb 提交进仓库**（见 .gitignore）。
 *  只在部署时于用户设备上从上游取源文件、裁掉法线/ORM 贴图与另外 6 段动画，
 *  把 6.2MB 压到 3.0MB：设备里跑的是完整 Godot，GLTFDocument 在运行时解析，
 *  pck 仍然只有 GDScript。
 *  裁掉 ORM 后必须显式把 metallicFactor 置 0，否则 glTF 默认金属度 1、
 *  在这个没有反射探针的场景里人物漫反射为 0，会变成一团黑。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'dl/long-wind/public/assets/models/enemy-spearman.glb');
const DST = path.join(ROOT, 'three/megastructure/walker.glb');
const KEEP_ANIM = 'walk';

/** 纯函数：输入上游 GLB 字节，输出裁剪后的 GLB 字节。 */
export function trimWalker(buf) {
    const jsonLen = buf.readUInt32LE(12);
    const j = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen));
    const binOff = 20 + jsonLen + 8;
    const bin = buf.subarray(binOff, binOff + buf.readUInt32LE(20 + jsonLen));

    const needBV = new Set();
    const accMap = new Map();
    const newAcc = [];
    function keepAcc(i) {
        if (accMap.has(i)) return accMap.get(i);
        const a = { ...j.accessors[i] };
        const k = newAcc.push(a) - 1;
        accMap.set(i, k);
        if (a.bufferView !== undefined) needBV.add(a.bufferView);
        return k;
    }
    // 1) 网格属性 / 索引 / 蒙皮逆绑定矩阵
    for (const m of j.meshes) for (const p of m.primitives) {
        for (const k of Object.values(p.attributes)) keepAcc(k);
        if (p.indices !== undefined) keepAcc(p.indices);
    }
    for (const s of j.skins) if (s.inverseBindMatrices !== undefined) keepAcc(s.inverseBindMatrices);
    // 2) 只留 walk 动画的通道 / 采样器
    const newAnims = j.animations.filter(a => a.name === KEEP_ANIM).map(a => ({
        name: a.name,
        channels: a.channels.map(c => ({ ...c, sampler: c.sampler })),
        samplers: a.samplers.map(s => ({ ...s, input: keepAcc(s.input), output: keepAcc(s.output) })),
    }));
    // 3) 材质只留 basecolor，纹理/图片跟着收
    const keepTex = new Set();
    const newMat = j.materials.map(m => {
        const out = { name: m.name, doubleSided: m.doubleSided, pbrMetallicRoughness: {} };
        const pm = m.pbrMetallicRoughness || {};
        if (pm.baseColorTexture) {
            out.pbrMetallicRoughness.baseColorTexture = { ...pm.baseColorTexture };
            keepTex.add(pm.baseColorTexture.index);
        }
        if (pm.baseColorFactor) out.pbrMetallicRoughness.baseColorFactor = pm.baseColorFactor;
        out.pbrMetallicRoughness.metallicFactor = 0.0;
        out.pbrMetallicRoughness.roughnessFactor = 0.92;
        return out;
    });
    const texMap = new Map(); const newTex = []; const keepImg = new Set();
    for (const i of keepTex) { const k = newTex.push({ ...j.textures[i] }) - 1; texMap.set(i, k); keepImg.add(j.textures[i].source); }
    for (const t of newTex) t.source = [...keepImg].indexOf(t.source);
    const newImg = [];
    for (const i of keepImg) { newImg.push({ ...j.images[i] }); needBV.add(j.images[i].bufferView); }
    for (const m of newMat) if (m.pbrMetallicRoughness.baseColorTexture) {
        m.pbrMetallicRoughness.baseColorTexture.index = texMap.get(m.pbrMetallicRoughness.baseColorTexture.index);
    }
    // 4) 重建 BIN：按旧 bufferView 顺序拼接需要的片段，4 字节对齐
    const oldBVs = [...needBV].sort((a, b) => a - b);
    const bvMap = new Map(); const newBVs = []; const chunks = []; let off = 0;
    for (const i of oldBVs) {
        const v = j.bufferViews[i];
        const data = bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength);
        const nv = { buffer: 0, byteOffset: off, byteLength: v.byteLength };
        if (v.byteStride !== undefined) nv.byteStride = v.byteStride;
        if (v.target !== undefined) nv.target = v.target;
        bvMap.set(i, newBVs.push(nv) - 1);
        chunks.push(data); off += v.byteLength;
        const pad = (4 - (off % 4)) % 4;
        if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; }
    }
    for (const a of newAcc) if (a.bufferView !== undefined) a.bufferView = bvMap.get(a.bufferView);
    newImg.forEach((im, k) => { im.bufferView = bvMap.get(j.images[[...keepImg][k]].bufferView); });

    const outJson = {
        asset: j.asset, scene: j.scene, scenes: j.scenes, nodes: j.nodes,
        meshes: j.meshes.map(m => ({ ...m, primitives: m.primitives.map(p => {
            const q = { ...p };
            q.attributes = Object.fromEntries(Object.entries(p.attributes).map(([k, v]) => [k, accMap.get(v)]));
            if (p.indices !== undefined) q.indices = accMap.get(p.indices);
            return q;
        }) })),
        skins: j.skins.map(s => ({ ...s,
            inverseBindMatrices: s.inverseBindMatrices !== undefined ? accMap.get(s.inverseBindMatrices) : undefined,
            joints: s.joints })),
        accessors: newAcc, bufferViews: newBVs, buffers: [{ byteLength: off }],
        materials: newMat, textures: newTex, samplers: j.samplers, images: newImg,
        animations: newAnims,
    };
    let js = Buffer.from(JSON.stringify(outJson), 'utf8');
    const jpad = (4 - (js.length % 4)) % 4;
    if (jpad) js = Buffer.concat([js, Buffer.alloc(jpad, 0x20)]);
    const newBin = Buffer.concat(chunks);
    const out = Buffer.alloc(12 + 8 + js.length + 8 + newBin.length);
    out.write('glTF', 0); out.writeUInt32LE(2, 4); out.writeUInt32LE(out.length, 8);
    out.writeUInt32LE(js.length, 12); out.writeUInt32LE(0x4E4F534A, 16); js.copy(out, 20);
    const bo = 20 + js.length;
    out.writeUInt32LE(newBin.length, bo); out.writeUInt32LE(0x004E4942, bo + 4); newBin.copy(out, bo + 8);
    return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const src = process.argv[3] || SRC;
    const dst = process.argv[2] || DST;
    if (!fs.existsSync(src)) {
        console.error('缺上游素材：先跑 node scripts/stage-long-wind.mjs\n' + src);
        process.exit(1);
    }
    const buf = fs.readFileSync(src);
    const out = trimWalker(buf);
    fs.writeFileSync(dst, out);
    console.log('src', buf.length, '->', dst, out.length + 'B',
        'anims', ['walk'], 'images', ['enemy-spearman_basecolor']);
}
