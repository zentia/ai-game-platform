#!/usr/bin/env node
/** 把已构建的 Vite 产物 + 上游 public/ 素材部署到 three-watch 的部署目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *  与 thousand-peaks 不同，这里不在设备侧跑 npm/vite：bundle/ 里是已提交的
 *  构建产物（JS/CSS/字体），只有 37 MB 的公开素材需要一次性下载，
 *  由 scripts/stage-unsung-vale.mjs 放进 gitignored 的 dl/unsung-vale/public/。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const BUNDLE = path.join(ROOT, 'bundle');
const PUBLIC = path.join(REPO_ROOT, 'dl', 'unsung-vale', 'public');
const MARKER = path.join(PUBLIC, 'world', 'world.json');
const REPO = 'Leonxlnx/unsung-vale';
const BRANCH = 'main';
const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;


if (!fs.existsSync(path.join(PUBLIC, 'world', 'world.json'))) {
    throw new Error('缺少上游公开素材，请先运行 node scripts/stage-unsung-vale.mjs');
}

let copied = 0;
function sync(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { sync(src, dest); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        // 39 MB 素材不能每次重建都复制；index.html 每次重写，交给 watch 再注入刷新片段。
        if (e.name !== 'index.html' && fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        copied++;
    }
}

async function ensurePublic() {
    if (fs.existsSync(MARKER)) return;
    let headers = { 'User-Agent': 'workbuddy-godot', Accept: 'application/vnd.github+json' };
    try {
        const tok = fs.readFileSync(path.join(REPO_ROOT, '.github-token'), 'utf8').trim();
        if (tok) headers.Authorization = 'Bearer ' + tok;
    } catch {}
    const r = await fetch(`https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`,
        { headers, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error('GitHub tree API HTTP ' + r.status);
    const files = (await r.json()).tree
        .filter((e) => e.type === 'blob' && e.path.startsWith('public/'));
    let done = 0;
    for (let i = 0; i < files.length; i += 8) {
        await Promise.all(files.slice(i, i + 8).map(async (e) => {
            const rel = e.path.slice('public/'.length);
            const dest = path.join(PUBLIC, rel);
            try { if (fs.existsSync(dest) && fs.statSync(dest).size === e.size) return; } catch {}
            const rr = await fetch(RAW + e.path, { signal: AbortSignal.timeout(120000) });
            if (!rr.ok) throw new Error('素材下载失败 ' + e.path + ' HTTP ' + rr.status);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, Buffer.from(await rr.arrayBuffer()));
            done++;
        }));
    }
    console.log(`long-wind: fetched ${done}/${files.length} upstream asset(s)`);
}


await ensurePublic();
sync(BUNDLE, OUT);
sync(PUBLIC, OUT);
console.log(`deployed ${copied} file(s) -> ${OUT}`);
