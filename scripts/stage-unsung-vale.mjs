#!/usr/bin/env node
/** 一次性准备 Unsung Vale 的公开素材（37 MB，不进 git）。
 *
 *  node scripts/stage-unsung-vale.mjs            # 已准备好则跳过
 *  node scripts/stage-unsung-vale.mjs --update   # 更新上游浅克隆
 *
 * 上游 public/ 含地形高度图、hero.glb 与 CC BY / CC0 音频，
 * 许可见 three/unsung-vale/CREDITS.md；脚本只下载到 gitignored 的 dl/，
 * 由 three/unsung-vale/build.mjs 在部署时复制到 godot-web/<id>/。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'unsung-vale');
const CLONE = path.join(DIR, 'upstream');
const PUBLIC = path.join(DIR, 'public');
const URL = 'https://github.com/Leonxlnx/unsung-vale.git';
const UPDATE = process.argv.includes('--update');

function copy(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    let n = 0;
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { n += copy(src, dest); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        if (fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        n++;
    }
    return n;
}

fs.mkdirSync(DIR, { recursive: true });
if (!fs.existsSync(path.join(CLONE, 'public', 'audio', 'manifest.json'))) {
    console.log('cloning', URL);
    execFileSync('git', ['clone', '--depth', '1', URL, CLONE], { stdio: 'inherit' });
} else if (UPDATE) {
    execFileSync('git', ['-C', CLONE, 'pull', '--ff-only'], { stdio: 'inherit' });
}
const n = copy(path.join(CLONE, 'public'), PUBLIC);
for (const f of ['world/world.json', 'world/core_h.bin', 'world/region_h.bin',
    'models/hero.glb', 'audio/manifest.json']) {
    if (!fs.existsSync(path.join(PUBLIC, f))) throw new Error('素材不完整: ' + f);
}
console.log(`staged ${n} file(s) -> ${PUBLIC}`);
console.log('下一步：node scripts/ensure-universe.mjs（guard 会拉起 three-watch 并部署）');
