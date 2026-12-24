#!/usr/bin/env node
/** PC 侧准备「长风 Long Wind」：Vite 产物进仓库，132 MB 上游素材进 gitignored dl/。
 *
 *    node scripts/stage-long-wind.mjs            # 缺什么补什么
 *    node scripts/stage-long-wind.mjs --update   # 重拉上游 tarball 再重建
 *
 * 上游是 Vite + Three.js r186 的第三人称武侠动作游戏，npm run build 输出 dist/。
 * 设备侧不跑 npm/vite：bundle/ 是已提交的 HTML + JS（约 1 MB），
 * public/assets/ 由 three/long-wind/build.mjs 在部署时增量复制。
 *
 * 许可注意（见上游 CREDITS.md）：public/assets/models/*.glb（Tripo AI 生成）与
 * public/assets/anims/mixamo.glb（Adobe Mixamo）不受 MIT 覆盖、请勿单独再分发。
 * 因此这些二进制一律只放 gitignored 的 dl/long-wind/public/，由使用者自行从上游拉取，
 * 本仓库只提交源码构建产物（MIT）与适配脚本。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'long-wind');
const TARBALL = path.join(DIR, 'upstream.tar.gz');
const UPSTREAM = path.join(DIR, 'upstream');
const DIST = path.join(UPSTREAM, 'dist');
const PUBLIC = path.join(DIR, 'public');
const PROJECT = path.join(REPO_ROOT, 'three', 'long-wind');
const BUNDLE = path.join(PROJECT, 'bundle');
const UPDATE = process.argv.includes('--update');
const TAR_URL = 'https://codeload.github.com/jbang2004/long-wind/tar.gz/refs/heads/main';

function patch(file, from, to, marker) {
    let s = fs.readFileSync(file, 'utf8');
    if (s.includes(marker)) return;
    if (!s.includes(from)) throw new Error('上游结构变了，补丁失配: ' + file + ' <- ' + from.slice(0, 60));
    fs.writeFileSync(file, s.replace(from, to));
}
function sync(srcDir, destDir, always = new Set()) {
    fs.mkdirSync(destDir, { recursive: true });
    let n = 0;
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const src = path.join(srcDir, e.name), dest = path.join(destDir, e.name);
        if (e.isDirectory()) { n += sync(src, dest, always); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(src).size;
        if (!always.has(e.name) && fs.existsSync(dest) && fs.statSync(dest).size === size) continue;
        fs.copyFileSync(src, dest);
        n++;
    }
    return n;
}

fs.mkdirSync(DIR, { recursive: true });
if (UPDATE || !fs.existsSync(path.join(UPSTREAM, 'package.json'))) {
    console.log('downloading', TAR_URL);
    const r = await fetch(TAR_URL, { signal: AbortSignal.timeout(300000) });
    if (!r.ok) throw new Error('tarball HTTP ' + r.status);
    fs.writeFileSync(TARBALL, Buffer.from(await r.arrayBuffer()));
    fs.rmSync(UPSTREAM, { recursive: true, force: true });
    // Git Bash 的 tar 会把 "D:\..." 解析成远程主机；用相对路径 + cwd 规避。
    execFileSync('tar', ['-xzf', 'upstream.tar.gz', '-C', '.'], { cwd: DIR, stdio: 'inherit' });
    fs.renameSync(path.join(DIR, 'long-wind-main'), UPSTREAM);
    const meta = await (await fetch(
        'https://api.github.com/repos/jbang2004/long-wind/commits/main',
        { signal: AbortSignal.timeout(15000) })).json();
    fs.writeFileSync(path.join(DIR, 'commit.txt'), String(meta.sha || ''));
}
// Windows 上 execFileSync('npm') 找不到 .cmd；直接用 node 跑 npm-cli.js，跨平台一致。
const NPM_CLI = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
function npm(args) {
    execFileSync(process.execPath, [NPM_CLI, ...args], { cwd: UPSTREAM, stdio: 'inherit' });
}
if (!fs.existsSync(path.join(UPSTREAM, 'node_modules', 'vite'))) {
    console.log('npm ci');
    npm(['ci', '--no-audit', '--no-fund']);
}
console.log('building');
npm(['run', 'build']);

const HTML = path.join(DIST, 'index.html');
// canvas id 统一为 canvas，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
patch(HTML, 'canvas#c{', 'canvas#canvas{', 'canvas#canvas{'); // Vite 压缩后的 CSS
patch(HTML, '<canvas id="c"', '<canvas id="canvas"', '<canvas id="canvas"');
for (const f of fs.readdirSync(path.join(DIST, 'assets')).filter((x) => x.endsWith('.js'))) {
    const file = path.join(DIST, 'assets', f);
    let s = fs.readFileSync(file, 'utf8');
    const before = s;
    s = s.replace(/(getElementById\((?:["'`]))c(["'`]\))/g, '$1canvas$2')
        .replace(/(querySelector\((?:["'`]))#c(["'`]\))/g, '$1#canvas$2');
    if (s !== before) fs.writeFileSync(file, s);
}

// Google Fonts 在设备离线 + COEP: require-corp 下会被拦；上游 font-family 已有中文回退，
// 直接去掉外链即可（标题/正文回退到系统衬线字体，不影响玩法）。
{
    let s = fs.readFileSync(HTML, 'utf8');
    s = s.replace(/<link rel="preconnect"[^>]*>\s*/g, '')
        .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, '');
    fs.writeFileSync(HTML, s);
}

// 移动端首次进入强制触屏虚拟按键 + low 画质；URL 显式参数仍可覆盖。
// 必须在 main 模块读取 location 之前执行。错误/未处理拒绝上报 /__diag。
const ADAPT = `    <!-- WorkBuddy 适配：移动端触屏 + low 画质 + 诊断 -->
    <script>
    (function(){
      if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)){
        var u=new URL(location.href), changed=false;
        if(!u.searchParams.has('touch')){u.searchParams.set('touch','1');changed=true;}
        if(!u.searchParams.has('q')){u.searchParams.set('q','low');changed=true;}
        if(changed) history.replaceState(null,'',u);
      }
      function report(d){d.p=location.pathname;
        fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});}
      addEventListener('error',function(e){report({js:e.message,src:e.filename,line:e.lineno})});
      addEventListener('unhandledrejection',function(e){
        report({rejection:String((e.reason&&e.reason.message)||e.reason)})});
    })();
    </script>
`;
{
    let s = fs.readFileSync(HTML, 'utf8');
    s = s.replace('viewport-fit=cover', 'viewport-fit=cover,user-scalable=no');
    if (!s.includes('WorkBuddy 适配')) s = s.replace('</head>', ADAPT + '  </head>');
    fs.writeFileSync(HTML, s);
}

console.log('staging public assets ->', PUBLIC);
console.log('staged', sync(path.join(UPSTREAM, 'public'), PUBLIC), 'file(s)');
fs.rmSync(BUNDLE, { recursive: true, force: true });
fs.mkdirSync(BUNDLE, { recursive: true });
fs.copyFileSync(HTML, path.join(BUNDLE, 'index.html'));
// vite 会把 public/ 原样复制进 dist/assets/ 的子目录（anims/models/ph，132 MB，
// 含不受 MIT 覆盖的 Tripo/Mixamo 模型）；只收集顶层构建出的 .js 文本产物。
const ASSET_DIR = path.join(DIST, 'assets');
fs.mkdirSync(path.join(BUNDLE, 'assets'), { recursive: true });
let n = 0;
for (const e of fs.readdirSync(ASSET_DIR, { withFileTypes: true })) {
    if (!e.isFile() || !/\.(js|css|woff2)$/.test(e.name)) continue;
    fs.copyFileSync(path.join(ASSET_DIR, e.name), path.join(BUNDLE, 'assets', e.name));
    n++;
}
console.log('bundle', n, 'file(s) ->', BUNDLE);
fs.copyFileSync(path.join(UPSTREAM, 'LICENSE'), path.join(PROJECT, 'LICENSE'));
fs.copyFileSync(path.join(UPSTREAM, 'CREDITS.md'), path.join(PROJECT, 'UPSTREAM-CREDITS.md'));
