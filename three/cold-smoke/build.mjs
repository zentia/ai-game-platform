#!/usr/bin/env node
/** 增量部署：bundle/ 是提交的文本产物；二进制素材按上游 raw 逐文件拉取到 dl/cold-smoke/assets/。
 *  Vite 把 public/ 原样复制进 dist/，所以 dist/<rel> 对应上游 public/<rel>。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const ASSETS = path.join(REPO_ROOT, 'dl', 'cold-smoke', 'assets');
const RAW = 'https://raw.githubusercontent.com/huiskylabs/cold-smoke/main/';
const FILES = [
 {
  "rel": "assets/redrock_vista.jpg",
  "upstream": "data/redrock_vista.jpg",
  "size": 1139680
 },
 {
  "rel": "assets/tianji_depth.jpg",
  "upstream": "data/tianji_depth.jpg",
  "size": 25974
 },
 {
  "rel": "assets/tianji_vista.jpg",
  "upstream": "data/tianji_vista.jpg",
  "size": 1052150
 }
];
let headers = { 'User-Agent': 'ai-game-platform' };
try {
    const tok = fs.readFileSync(path.join(REPO_ROOT, '.github-token'), 'utf8').trim();
    if (tok) headers.Authorization = 'Bearer ' + tok;
} catch {}
function sync(src, dst, always = new Set()) {
    fs.mkdirSync(dst, { recursive: true });
    if (!fs.existsSync(src)) return 0;
    let n = 0;
    for (const e of fs.readdirSync(src, { withFileTypes: true })) {
        const a = path.join(src, e.name), b = path.join(dst, e.name);
        if (e.isDirectory()) { n += sync(a, b, always); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(a).size;
        if (!always.has(e.name) && fs.existsSync(b) && fs.statSync(b).size === size) continue;
        fs.copyFileSync(a, b); n++;
    }
    return n;
}
async function get(f) {
    const dest = path.join(ASSETS, f.rel);
    try { if (fs.existsSync(dest) && fs.statSync(dest).size === f.size) return; } catch {}
    for (let a = 0; a < 4; a++) {
        try {
            const r = await fetch(RAW + f.upstream, { headers, signal: AbortSignal.timeout(300000) });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const buf = Buffer.from(await r.arrayBuffer());
            if (buf.length !== f.size) throw new Error('size ' + buf.length + ' != ' + f.size);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, buf);
            return;
        } catch (e) {
            if (a === 3) throw new Error('素材下载失败 ' + f.upstream + ': ' + e);
            await new Promise((r) => setTimeout(r, 1500 * (a + 1)));
        }
    }
}
for (let i = 0; i < FILES.length; i += 4) {
    await Promise.all(FILES.slice(i, i + 4).map(get));
}
console.log('deployed ' + (sync(path.join(ROOT, 'bundle'), OUT, new Set(['index.html']))
    + sync(ASSETS, OUT)) + ' file(s) -> ' + OUT);
