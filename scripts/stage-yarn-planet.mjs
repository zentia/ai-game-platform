#!/usr/bin/env node
/** PC 侧一次性重建「毛线星球」的静态产物（不在设备侧跑 npm/vite）。
 *
 *    node scripts/stage-yarn-planet.mjs            # 缺什么补什么
 *    node scripts/stage-yarn-planet.mjs --update   # 重新拉上游 tarball 并重建
 *
 * 上游是 Three.js + TypeScript + Vite，全部模型/音效由代码生成，没有外部素材，
 * 但需要 npm ci 才能出包；在线玩法依赖 Cloudflare Durable Object，旁路部署一律关掉。
 * 源码/依赖放在 gitignored 的 dl/yarn-planet/，产物提交到 three/yarn-planet/bundle/，
 * 由 three/yarn-planet/build.mjs 在部署时增量复制到 godot-web/<id>/。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'yarn-planet');
const TARBALL = path.join(DIR, 'upstream.tar.gz');
const UPSTREAM = path.join(DIR, 'upstream');
const DIST = path.join(UPSTREAM, 'dist');
const BUNDLE = path.join(REPO_ROOT, 'three', 'yarn-planet', 'bundle');
const UPDATE = process.argv.includes('--update');
const TAR_URL = 'https://codeload.github.com/makerjackie/yarn-planet/tar.gz/refs/heads/main';

function patch(file, from, to, marker) {
    const s = fs.readFileSync(file, 'utf8');
    if (s.includes(marker)) return;
    if (!s.includes(from)) throw new Error('上游结构变了，补丁失配: ' + file);
    fs.writeFileSync(file, s.replace(from, to));
}

const ADAPT = `    <!-- WorkBuddy 适配：离线部署诊断 + canvas id（供 auto-reload 片段读尺寸） -->
    <script>
    (function(){
      function report(d){d.p=location.pathname;
        fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});}
      addEventListener('error',function(e){report({js:e.message,src:e.filename,line:e.lineno})});
      addEventListener('unhandledrejection',function(e){
        report({rejection:String((e.reason&&e.reason.message)||e.reason)})});
      function tag(){var c=document.querySelector('#world canvas');if(c&&!c.id)c.id='canvas';}
      new MutationObserver(tag).observe(document.documentElement,{childList:true,subtree:true});
      addEventListener('DOMContentLoaded',tag);tag();
    })();
    </script>
`;

fs.mkdirSync(DIR, { recursive: true });
if (UPDATE || !fs.existsSync(path.join(UPSTREAM, 'package.json'))) {
    console.log('downloading', TAR_URL);
    const r = await fetch(TAR_URL, { signal: AbortSignal.timeout(120000) });
    if (!r.ok) throw new Error('tarball HTTP ' + r.status);
    fs.writeFileSync(TARBALL, Buffer.from(await r.arrayBuffer()));
    fs.rmSync(UPSTREAM, { recursive: true, force: true });
    execFileSync('tar', ['-xzf', TARBALL, '-C', DIR], { stdio: 'inherit' });
    fs.renameSync(path.join(DIR, 'yarn-planet-main'), UPSTREAM);
    const meta = await (await fetch(
        'https://api.github.com/repos/makerjackie/yarn-planet/commits/main',
        { signal: AbortSignal.timeout(15000) })).json();
    fs.writeFileSync(path.join(DIR, 'commit.txt'), String(meta.sha || ''));
}
if (!fs.existsSync(path.join(UPSTREAM, 'node_modules', 'vite'))) {
    console.log('npm ci');
    execFileSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: UPSTREAM, stdio: 'inherit' });
}

// 1) 没有 Worker，关掉在线 API；main.ts 里所有在线分支都由 origin 判空。
patch(path.join(UPSTREAM, 'src/net/online.ts'),
    `export function apiOrigin(): string | null {
  const param = new URLSearchParams(location.search).get('online');
  if (param) { try { return new URL(param).origin; } catch { return null; } }
  return import.meta.env.DEV ? null : location.origin;
}`,
    `export function apiOrigin(): string | null {
  // WorkBuddy 旁路部署没有 Cloudflare Worker / Durable Object，强制纯离线。
  return null;
}`, '强制纯离线');

// 2) 章节切换用当前路径推部署根，避免写死 / 与 /chapter2/。
patch(path.join(UPSTREAM, 'src/chapter-select.ts'),
    `const PATHS: Record<ChapterNumber, string> = { 1: '/', 2: '/chapter2/' };

export function chapterPath(chapter: ChapterNumber): string {
  // keep ?online=… and other dev parameters when switching
  return PATHS[chapter] + location.search;
}`,
    `export function chapterPath(chapter: ChapterNumber): string {
  // 旁路部署在子目录下；从 chapter2 页跳回第一章要退一级，同时保留 ? 参数。
  const root = location.pathname.replace(/chapter2\\/$/, '');
  return (chapter === 2 ? root + 'chapter2/' : root) + location.search;
}`, '旁路部署在子目录');

console.log('building');
execFileSync('npx', ['tsc', '--noEmit'], { cwd: UPSTREAM, stdio: 'inherit' });
execFileSync('npx', ['vite', 'build', '--base=./'], { cwd: UPSTREAM, stdio: 'inherit' });
execFileSync(process.execPath, ['scripts/write-build-info.mjs'], { cwd: UPSTREAM, stdio: 'inherit' });
// write-build-info.mjs 用 git rev-parse HEAD，在 gitignored 的 dl/ 下会取到本仓库的 HEAD，
// 换成上游 tarball 的真实 commit，避免把两个仓库的版本混在一起。
{
    const f = path.join(DIST, 'build-info.json');
    const info = JSON.parse(fs.readFileSync(f, 'utf8'));
    let sha = '';
    try { sha = fs.readFileSync(path.join(DIR, 'commit.txt'), 'utf8').trim(); } catch {}
    info.commit = sha ? 'makerjackie/yarn-planet@' + sha.slice(0, 7) : null;
    fs.writeFileSync(f, JSON.stringify(info, null, 2) + '\n');
}

// 3) 两页都补 viewport 禁缩放、错误上报与 canvas id。
for (const html of ['index.html', 'chapter2/index.html']) {
    const f = path.join(DIST, html);
    let s = fs.readFileSync(f, 'utf8');
    s = s.replace('initial-scale=1,viewport-fit=cover"',
        'initial-scale=1,viewport-fit=cover,user-scalable=no"');
    if (!s.includes('WorkBuddy 适配')) s = s.replace('</head>', ADAPT + '  </head>');
    fs.writeFileSync(f, s);
}

fs.rmSync(BUNDLE, { recursive: true, force: true });
function sync(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const s = path.join(srcDir, e.name), d = path.join(destDir, e.name);
        if (e.isDirectory()) { sync(s, d); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        fs.copyFileSync(s, d);
    }
}
sync(DIST, BUNDLE);
for (const f of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
    fs.copyFileSync(path.join(UPSTREAM, f), path.join(BUNDLE, '..', f));
}
console.log('bundle ->', BUNDLE);
