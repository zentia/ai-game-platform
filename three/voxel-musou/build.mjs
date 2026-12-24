#!/usr/bin/env node
/** 补齐 three-watch 只复制根目录文件漏掉的两个子目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *  上游无构建步骤，src/ 是纯 ES modules、vendor/ 是自带 Three.js r186；
 *  build.mjs 的存在也让 guard 能发现这个游戏（即使 index.html 在子目录里）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

let copied = 0;
function sync(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { sync(src, dest); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        if (fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        copied++;
    }
}

sync(path.join(ROOT, 'src'), path.join(OUT, 'src'));
sync(path.join(ROOT, 'vendor'), path.join(OUT, 'vendor'));
console.log(`deployed ${copied} file(s) -> ${OUT}`);
