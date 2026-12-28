#!/usr/bin/env node
/** 部署时准备旧的 CC0 VRM 回落资产 walker.glb，写进 three-watch 的部署目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *
 *  主角与坐骑已改用 3000（混元3D）生成的 megastructure-character.glb /
 *  megastructure-mount.glb：它们就在本目录，three-watch 的 deploy() 会连同其它
 *  源文件一起复制到部署目录，megastructure.gd 运行时用 GLTFDocument HTTP 解析。
 *  native.pck 里的 boot.gd 仍只热重载 megastructure.gd。
 *
 *  下面这条 walker.glb 链保留作历史回落（CC0 VRM + VRMA 合成，二进制不入库）：
 *  素材在部署时从上游取到 gitignored 的 dl/megastructure/，由
 *  scripts/stage-megastructure-walker.mjs 合成后写进部署目录。
 *  拉不到上游素材时直接退出，不让整轮部署失败。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureWalkerSources, readWalkerVrm, readWalkerClips, buildWalker } from '../../scripts/stage-megastructure-walker.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] || ROOT);
const DST = path.join(OUT, 'walker.glb');

// 拉不到上游素材时不能让整轮部署失败：__build 不 bump 会连热重载一起停掉。
// 少了 walker.glb 只是回落程序化人形，游戏照常可玩。
try {
    await ensureWalkerSources();
} catch (e) {
    console.error('megastructure: 跳过角色资产（回退程序化人形）', String(e).slice(0, 200));
    process.exit(0);
}
const out = buildWalker(readWalkerVrm(), readWalkerClips());
let same = false;
try { same = fs.readFileSync(DST).equals(out); } catch {}
if (same) {
    console.log(`megastructure: walker.glb up to date (${out.length}B)`);
} else {
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(DST, out);
    console.log(`megastructure: deployed walker.glb ${out.length}B -> ${DST}`);
}
