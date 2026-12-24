#!/usr/bin/env node
/** 把已构建的 Vite 产物 + 上游 public/ 素材部署到 three-watch 的部署目录。
 *
 *  用法：node build.mjs <输出目录>（由 scripts/three-watch.mjs 传入）
 *  与 papertrails / unsung-vale 一样：bundle/ 是已提交的 HTML + JS（2.6 MB），
 *  132 MB 的 public/assets/ 二进制不入库，放在 gitignored 的 dl/long-wind/public/。
 *
 *  上游 CREDITS.md：public/assets/models/*.glb（Tripo AI）与 anims/mixamo.glb（Adobe Mixamo）
 *  不受 MIT 覆盖、请勿单独再分发。因此设备侧首次部署时由本脚本按 GitHub tree API
 *  逐文件从上游拉取到 dl/long-wind/public/（可用 .github-token 提额），带大小断点续传；
 *  PC 侧也可先跑 node scripts/stage-long-wind.mjs 预置好再同步目录。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const BUNDLE = path.join(ROOT, 'bundle');
const PUBLIC = path.join(REPO_ROOT, 'dl', 'long-wind', 'public');
const MARKER = path.join(PUBLIC, 'assets', 'anims', 'mixamo.glb');
const REPO = 'jbang2004/long-wind';
const RAW = `https://raw.githubusercontent.com/${REPO}/main/`;

function sync(srcDir, destDir, always = new Set()) {
    fs.mkdirSync(destDir, { recursive: true });
    let n = 0;
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { n += sync(src, dest, always); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        // index.html 每次重写，交给 watch 再注入刷新片段；132 MB 素材按大小增量复制。
        if (!always.has(e.name) && fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        n++;
    }
    return n;
}

async function ensurePublic() {
    if (fs.existsSync(MARKER)) return;
    let headers = { 'User-Agent': 'workbuddy-godot', Accept: 'application/vnd.github+json' };
    try {
        const tok = fs.readFileSync(path.join(REPO_ROOT, '.github-token'), 'utf8').trim();
        if (tok) headers.Authorization = 'Bearer ' + tok;
    } catch {}
    const r = await fetch(`https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`,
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
console.log(`deployed ` +
    (sync(BUNDLE, OUT, new Set(['index.html'])) + sync(PUBLIC, OUT)) + ` file(s) -> ${OUT}`);
