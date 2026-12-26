#!/usr/bin/env node
/** 部署时准备巨构的第三人称角色资产，写进 three-watch 的部署目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *
 *  与 three/long-wind/build.mjs 一样的「二进制不入库」策略：上游 jbang2004/long-wind
 *  的 public/assets/models/*.glb 由 Tripo AI 生成，不受 MIT 覆盖、请勿单独再分发
 *  （见 three/long-wind/UPSTREAM-CREDITS.md）。所以这里只在本机/设备侧按需从上游
 *  raw 拉 enemy-spearman.glb 到 gitignored 的 dl/，裁成 3MB 的 walker.glb 放进部署目录；
 *  仓库里既没有源模型也没有裁后的 walker.glb（见 .gitignore）。
 *  native.pck 里的 boot.gd 仍只热重载 megastructure.gd，脚本运行时用 GLTFDocument
 *  HTTP 拉同目录的 walker.glb 解析；拉不到则退回程序化人形，离线照样能玩。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { trimWalker } from '../../scripts/stage-megastructure-walker.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || ROOT);
const SRC = path.join(REPO_ROOT, 'dl/long-wind/public/assets/models/enemy-spearman.glb');
const DST = path.join(OUT, 'walker.glb');
const RAW = 'https://raw.githubusercontent.com/jbang2004/long-wind/main/public/assets/models/enemy-spearman.glb';

async function ensureUpstream() {
    if (fs.existsSync(SRC) && fs.statSync(SRC).size > 0) return;
    const r = await fetch(RAW, { signal: AbortSignal.timeout(120000) });
    if (!r.ok) throw new Error('上游角色素材下载失败 HTTP ' + r.status);
    fs.mkdirSync(path.dirname(SRC), { recursive: true });
    fs.writeFileSync(SRC, Buffer.from(await r.arrayBuffer()));
    console.log('megastructure: fetched upstream enemy-spearman.glb');
}

// 拉不到上游素材时不能让整轮部署失败：__build 不 bump 会连热重载一起停掉。
// 少了 walker.glb 只是回落程序化人形，游戏照常可玩。
try {
    await ensureUpstream();
} catch (e) {
    console.error('megastructure: 跳过角色资产（回退程序化人形）', String(e).slice(0, 200));
    process.exit(0);
}
const out = trimWalker(fs.readFileSync(SRC));
let same = false;
try { same = fs.readFileSync(DST).equals(out); } catch {}
if (same) {
    console.log(`megastructure: walker.glb up to date (${out.length}B)`);
} else {
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(DST, out);
    console.log(`megastructure: deployed walker.glb ${out.length}B -> ${DST}`);
}
