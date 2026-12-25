#!/usr/bin/env node
/** 增量部署：bundle/ 是提交的文本产物；二进制素材按上游 raw 逐文件拉取到 dl/starfall/assets/。
 *  Vite 把 public/ 原样复制进 dist/，所以 dist/<rel> 对应上游 public/<rel>。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const ASSETS = path.join(REPO_ROOT, 'dl', 'starfall', 'assets');
const RAW = 'https://raw.githubusercontent.com/e01-ai/starfall/master/';
const FILES = [
 {
  "rel": "apple-touch-icon.png",
  "upstream": "public/apple-touch-icon.png",
  "size": 53775
 },
 {
  "rel": "audio/music/claimed-by-the-void.ogg",
  "upstream": "public/audio/music/claimed-by-the-void.ogg",
  "size": 2271447
 },
 {
  "rel": "audio/music/deep-space-array.ogg",
  "upstream": "public/audio/music/deep-space-array.ogg",
  "size": 1311303
 },
 {
  "rel": "audio/music/exploration-theme.ogg",
  "upstream": "public/audio/music/exploration-theme.ogg",
  "size": 1761101
 },
 {
  "rel": "audio/music/galactic-temple.ogg",
  "upstream": "public/audio/music/galactic-temple.ogg",
  "size": 2237478
 },
 {
  "rel": "audio/music/spacelife-14.ogg",
  "upstream": "public/audio/music/spacelife-14.ogg",
  "size": 1513683
 },
 {
  "rel": "audio/music/steller-dreams.ogg",
  "upstream": "public/audio/music/steller-dreams.ogg",
  "size": 1955027
 },
 {
  "rel": "audio/sfx/back_002.ogg",
  "upstream": "public/audio/sfx/back_002.ogg",
  "size": 7029
 },
 {
  "rel": "audio/sfx/bong_001.ogg",
  "upstream": "public/audio/sfx/bong_001.ogg",
  "size": 4848
 },
 {
  "rel": "audio/sfx/click_001.ogg",
  "upstream": "public/audio/sfx/click_001.ogg",
  "size": 4876
 },
 {
  "rel": "audio/sfx/click_002.ogg",
  "upstream": "public/audio/sfx/click_002.ogg",
  "size": 4275
 },
 {
  "rel": "audio/sfx/click_004.ogg",
  "upstream": "public/audio/sfx/click_004.ogg",
  "size": 4486
 },
 {
  "rel": "audio/sfx/close_002.ogg",
  "upstream": "public/audio/sfx/close_002.ogg",
  "size": 14752
 },
 {
  "rel": "audio/sfx/confirmation_001.ogg",
  "upstream": "public/audio/sfx/confirmation_001.ogg",
  "size": 8968
 },
 {
  "rel": "audio/sfx/confirmation_002.ogg",
  "upstream": "public/audio/sfx/confirmation_002.ogg",
  "size": 14169
 },
 {
  "rel": "audio/sfx/confirmation_004.ogg",
  "upstream": "public/audio/sfx/confirmation_004.ogg",
  "size": 12391
 },
 {
  "rel": "audio/sfx/doorClose_001.ogg",
  "upstream": "public/audio/sfx/doorClose_001.ogg",
  "size": 21561
 },
 {
  "rel": "audio/sfx/doorOpen_002.ogg",
  "upstream": "public/audio/sfx/doorOpen_002.ogg",
  "size": 19864
 },
 {
  "rel": "audio/sfx/drop_002.ogg",
  "upstream": "public/audio/sfx/drop_002.ogg",
  "size": 6411
 },
 {
  "rel": "audio/sfx/error_003.ogg",
  "upstream": "public/audio/sfx/error_003.ogg",
  "size": 12256
 },
 {
  "rel": "audio/sfx/explosionCrunch_000.ogg",
  "upstream": "public/audio/sfx/explosionCrunch_000.ogg",
  "size": 28274
 },
 {
  "rel": "audio/sfx/explosionCrunch_002.ogg",
  "upstream": "public/audio/sfx/explosionCrunch_002.ogg",
  "size": 47907
 },
 {
  "rel": "audio/sfx/explosionCrunch_004.ogg",
  "upstream": "public/audio/sfx/explosionCrunch_004.ogg",
  "size": 79250
 },
 {
  "rel": "audio/sfx/forceField_000.ogg",
  "upstream": "public/audio/sfx/forceField_000.ogg",
  "size": 25672
 },
 {
  "rel": "audio/sfx/forceField_003.ogg",
  "upstream": "public/audio/sfx/forceField_003.ogg",
  "size": 23938
 },
 {
  "rel": "audio/sfx/glass_002.ogg",
  "upstream": "public/audio/sfx/glass_002.ogg",
  "size": 4917
 },
 {
  "rel": "audio/sfx/impactMetal_000.ogg",
  "upstream": "public/audio/sfx/impactMetal_000.ogg",
  "size": 15491
 },
 {
  "rel": "audio/sfx/impactMetal_002.ogg",
  "upstream": "public/audio/sfx/impactMetal_002.ogg",
  "size": 12708
 },
 {
  "rel": "audio/sfx/impactMetal_004.ogg",
  "upstream": "public/audio/sfx/impactMetal_004.ogg",
  "size": 11290
 },
 {
  "rel": "audio/sfx/impactMetal_heavy_001.ogg",
  "upstream": "public/audio/sfx/impactMetal_heavy_001.ogg",
  "size": 7279
 },
 {
  "rel": "audio/sfx/impactMetal_medium_003.ogg",
  "upstream": "public/audio/sfx/impactMetal_medium_003.ogg",
  "size": 6964
 },
 {
  "rel": "audio/sfx/impactPlate_heavy_002.ogg",
  "upstream": "public/audio/sfx/impactPlate_heavy_002.ogg",
  "size": 10188
 },
 {
  "rel": "audio/sfx/laserLarge_000.ogg",
  "upstream": "public/audio/sfx/laserLarge_000.ogg",
  "size": 25566
 },
 {
  "rel": "audio/sfx/laserLarge_002.ogg",
  "upstream": "public/audio/sfx/laserLarge_002.ogg",
  "size": 27440
 },
 {
  "rel": "audio/sfx/laserLarge_003.ogg",
  "upstream": "public/audio/sfx/laserLarge_003.ogg",
  "size": 26104
 },
 {
  "rel": "audio/sfx/laserRetro_001.ogg",
  "upstream": "public/audio/sfx/laserRetro_001.ogg",
  "size": 12732
 },
 {
  "rel": "audio/sfx/laserRetro_003.ogg",
  "upstream": "public/audio/sfx/laserRetro_003.ogg",
  "size": 14271
 },
 {
  "rel": "audio/sfx/laserSmall_000.ogg",
  "upstream": "public/audio/sfx/laserSmall_000.ogg",
  "size": 7286
 },
 {
  "rel": "audio/sfx/laserSmall_002.ogg",
  "upstream": "public/audio/sfx/laserSmall_002.ogg",
  "size": 8973
 },
 {
  "rel": "audio/sfx/laserSmall_004.ogg",
  "upstream": "public/audio/sfx/laserSmall_004.ogg",
  "size": 8632
 },
 {
  "rel": "audio/sfx/lowFrequency_explosion_000.ogg",
  "upstream": "public/audio/sfx/lowFrequency_explosion_000.ogg",
  "size": 14317
 },
 {
  "rel": "audio/sfx/lowFrequency_explosion_001.ogg",
  "upstream": "public/audio/sfx/lowFrequency_explosion_001.ogg",
  "size": 9408
 },
 {
  "rel": "audio/sfx/question_002.ogg",
  "upstream": "public/audio/sfx/question_002.ogg",
  "size": 9455
 },
 {
  "rel": "audio/sfx/select_001.ogg",
  "upstream": "public/audio/sfx/select_001.ogg",
  "size": 5468
 },
 {
  "rel": "audio/sfx/select_002.ogg",
  "upstream": "public/audio/sfx/select_002.ogg",
  "size": 5463
 },
 {
  "rel": "audio/sfx/select_003.ogg",
  "upstream": "public/audio/sfx/select_003.ogg",
  "size": 6901
 },
 {
  "rel": "audio/sfx/spaceEngineLarge_001.ogg",
  "upstream": "public/audio/sfx/spaceEngineLarge_001.ogg",
  "size": 212818
 },
 {
  "rel": "audio/sfx/spaceEngineLow_002.ogg",
  "upstream": "public/audio/sfx/spaceEngineLow_002.ogg",
  "size": 72688
 },
 {
  "rel": "audio/sfx/spaceEngine_001.ogg",
  "upstream": "public/audio/sfx/spaceEngine_001.ogg",
  "size": 121385
 },
 {
  "rel": "audio/sfx/switch_002.ogg",
  "upstream": "public/audio/sfx/switch_002.ogg",
  "size": 7097
 },
 {
  "rel": "audio/sfx/switch_004.ogg",
  "upstream": "public/audio/sfx/switch_004.ogg",
  "size": 7248
 },
 {
  "rel": "audio/sfx/thrusterFire_002.ogg",
  "upstream": "public/audio/sfx/thrusterFire_002.ogg",
  "size": 205657
 },
 {
  "rel": "audio/sfx/tick_002.ogg",
  "upstream": "public/audio/sfx/tick_002.ogg",
  "size": 4514
 },
 {
  "rel": "favicon.ico",
  "upstream": "public/favicon.ico",
  "size": 3290
 },
 {
  "rel": "icon-512.png",
  "upstream": "public/icon-512.png",
  "size": 392496
 },
 {
  "rel": "og.jpg",
  "upstream": "public/og.jpg",
  "size": 125129
 },
 {
  "rel": "sitemap.xml",
  "upstream": "public/sitemap.xml",
  "size": 232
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
let n = sync(path.join(ROOT, 'bundle'), OUT, new Set(['index.html'])) + sync(ASSETS, OUT);
const VIEWS = path.join(ROOT, 'views');
if (fs.existsSync(VIEWS)) n += sync(VIEWS, path.join(OUT, 'views'));
console.log('deployed ' + n + ' file(s) -> ' + OUT);
