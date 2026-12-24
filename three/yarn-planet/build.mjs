#!/usr/bin/env node
/** 把已提交的 Vite 产物部署到 three-watch 的部署目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *  设备侧不跑 npm/vite：bundle/ 就是 PC 侧 scripts/stage-yarn-planet.mjs 出的静态包。
 *  按文件大小增量复制，两个 index.html 每次重写，交给 watch 再注入刷新片段。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const BUNDLE = path.join(ROOT, 'bundle');

let copied = 0;
function sync(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { sync(src, dest); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        if (e.name !== 'index.html' && fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        copied++;
    }
}

sync(BUNDLE, OUT);
console.log(`deployed ${copied} file(s) -> ${OUT}`);
