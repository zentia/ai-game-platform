#!/usr/bin/env node
/** 批量把上游 Web 项目适配成 three/<id>/ 静态旁路游戏。
 *
 *   node scripts/stage-web-games.mjs                # 全部（缺什么补什么）
 *   node scripts/stage-web-games.mjs --only=tidewater
 *   node scripts/stage-web-games.mjs --force=tidewater   # 重新下载+构建
 *
 * 与 stage-long-wind.mjs 同一套路：PC 侧下载 tarball、按类型构建，只把**文本产物**
 * （html/js/css/json）提交到 three/<id>/bundle/；二进制素材留在 gitignored 的
 * dl/<id>/assets/，由生成的 build.mjs 在设备侧按 GitHub raw 逐文件拉取（大小断点续传）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NPM_CLI = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
const GAMES = [
    { id: 'cold-smoke', repo: 'huiskylabs/cold-smoke', type: 'selfhtml', name: '雪迹 · Cold Smoke',
      // Android WebView 暴露 navigator.gpu，但 requestAdapter() 可能永不 resolve，
      // boot() 会一直停在「醒来」；强制走上游支持的 webgl2 后端。
      htmlPatch: (s) => {
        // build.js 产出的是 fragment（无 html/head/body），通用补丁与 three-watch 的
        // 自动刷新片段都靠 </head> / </body> 定位，先包成完整文档。
        if (!s.includes('</body>')) s = '<!doctype html><html><head><meta charset="utf-8">'
          + '<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover">'
          + '</head><body>' + s + '</body></html>';
        s = s.replace('<script>window.__csMark=', `<script>
(function(){
  var q=new URLSearchParams(location.search);
  if(!q.has('wbq30')){ q.set('wbq30','1'); q.set('maxpx','230400'); q.set('w','640'); q.set('h','360');
    location.replace(location.pathname+'?'+q+location.hash); }
})();
</script><script>window.__csMark=(m)=>fetch('/__diag?d='+encodeURIComponent(JSON.stringify({cs:m,p:location.pathname})),{cache:'no-store'}).catch(()=>{});</script></head>`);
        s = s.replace(
          "const want = QS.get('backend') || (gpuFellBack() || xrOK ? 'webgl2' : null);",
          "const want = 'webgl2'; // WorkBuddy: 跳过 WebView 上会挂起的 WebGPU 探测");
        // 分段标记上报 /__diag，便于定位启动链挂在哪个 await 上。
        const marks = [
          ["await step(0.03, '醒来');", "await step(0.03, '醒来'); window.__csMark('wake');"],
          ['const xrOK = await XR.probe();', "window.__csMark('xr-before'); const xrOK = await XR.probe(); window.__csMark('xr-after');"],
          ["if (!gfx) throw new Error('这台设备的浏览器不支持 WebGL2，画面无法启动。');",
           `window.__csMark('gfx:' + (gfx && gfx.caps && gfx.caps.backend));
  // WebView 切走上一个 WebGL2 游戏后 GPU 上下文可能尚未释放：先重试，再自重载一次，
  // 别把间歇性的 getContext 失败误报成「设备不支持 WebGL2」。
  if (!gfx) {
    for (let i = 0; i < 3 && !gfx; i++) {
      await new Promise(r => setTimeout(r, 700));
      gfx = createGL(canvas, { xr: xrOK });
      window.__csMark('gl-retry-' + i + ':' + !!gfx);
    }
    if (!gfx) {
      const q = new URLSearchParams(location.search);
      if (!q.has('glretry')) {
        q.set('glretry', '1'); window.__csMark('gl-reload');
        location.replace(location.pathname + '?' + q + location.hash);
        return;
      }
    }
  }
  if (!gfx) throw new Error('这台设备的浏览器不支持 WebGL2，画面无法启动。');`],
          ['const pipes = [].concat(', "window.__csMark('pipes'); const pipes = [].concat("],
          ["await step(0.87, '铺雪');", "await step(0.87, '铺雪'); window.__csMark('snow');"],
          ['App.ready = true;', "App.ready = true; window.__csMark('ready');"],
        ];
        for (const [a, b] of marks) {
          if (!s.includes(a)) throw new Error('cold-smoke 诊断锚点缺失: ' + a.slice(0, 50));
          s = s.replace(a, b);
        }
        return s;
      },
      desc: '单 HTML 无尽滑雪：一个人、一座山、一路向下，画面与声音全部由代码生成' },
    { id: 'tidewater', repo: 'dgreenheck/tidewater', type: 'vite', name: 'Tidewater · 潮镇',
      desc: '实时热带海岛钓鱼：码头/沙滩/小船抛竿、与鱼搏斗、卖渔获升级装备，Vite + three.js' },
    { id: 'room-at-dawn', repo: 'Leonxlnx/room-at-dawn', type: 'vite', name: '6:51 — 破晓的房间',
      desc: 'three.js 纯代码程序化生成的写实卧室：几何、贴图与烘焙光照全部由代码算出' },
    { id: 'golden-temple', repo: 'Leonxlnx/golden-temple', type: 'vite', name: 'Golden Temple · 金色寺院',
      // 上游默认 1280x720 + 2048 阴影贴图，手机上 9 个模块顺序程序化构建很慢；
      // 用自带的 w/h/smap 参数降档（只重定向一次），并上报阶段耗时便于核对。
      htmlPatch: (s) => s.replace('<script type="module"', `<script>
(function(){
  window.__gtMark = function(m){ fetch('/__diag?d='+encodeURIComponent(JSON.stringify({gt:m,p:location.pathname,t:Math.round(performance.now())})),{cache:'no-store'}).catch(function(){}) };
  var q = new URLSearchParams(location.search);
  // 不降画质：静态模式只渲染一帧，把预算全给这一帧（1080p + spp4 + 全后期）。
  var want = { wbv: '5', w: '1920', h: '1080', smap: '2048',
    mode: 'still', shot: '0', spp: '4', modules: '', skipfirst: '1' };
  var changed = false;
  for (var k in want) if (q.get(k) !== want[k]) { q.set(k, want[k]); changed = true; }
  if (changed) { location.replace(location.pathname + '?' + q + location.hash); return; }
  window.__installViews = function(){
    var N = 16, idx = 0, sx = 0, base = 0, pre = [];
    function pad(i){ return (i < 10 ? '0' : '') + i; }
    for (var i = 0; i < N; i++) { var im = new Image(); im.src = 'views/v' + pad(i) + '.jpg'; pre.push(im); }
    var img = document.createElement('img');
    img.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;object-fit:cover;background:#000;z-index:9;pointer-events:none';
    img.src = pre[0].src;
    (document.body || document.documentElement).appendChild(img);
    var tip = document.createElement('div');
    tip.style.cssText = 'position:fixed;left:0;right:0;bottom:14px;text-align:center;color:#f3e2c0;font:14px/1.4 ui-monospace,monospace;text-shadow:0 1px 3px #000;z-index:10;pointer-events:none';
    (document.body || document.documentElement).appendChild(tip);
    function set(i){
      i = ((i % N) + N) % N; if (i === idx && img.src) return;
      idx = i; img.src = pre[i].src;
      tip.textContent = '拖动环视 · 视角 ' + (i + 1) + ' / ' + N;
    }
    document.addEventListener('touchstart', function(e){ sx = e.changedTouches[0].clientX; base = idx; }, { passive: true });
    document.addEventListener('touchmove', function(e){
      var dx = e.changedTouches[0].clientX - sx;
      set(base + Math.round(-dx / Math.max(40, innerWidth / (N / 2))));
    }, { passive: true });
    document.addEventListener('click', function(e){ set(idx + (e.clientX > innerWidth / 2 ? 1 : -1)); });
    tip.textContent = '拖动环视 · 视角 1 / ' + N;
  };
  // dev 模式是实时渲染器，不铺预渲染图覆盖层。
  if (q.get('mode') !== 'dev') {
    if (document.body) window.__installViews();
    else document.addEventListener('DOMContentLoaded', function(){ window.__installViews(); });
  }
  var last = '', done = false, f = 0, f0 = performance.now();
  function fps(){ f++; var n = performance.now();
    if (n - f0 >= 5000) { window.__gtMark('FPS ' + (f * 1000 / (n - f0)).toFixed(1)); f = 0; f0 = n; }
    requestAnimationFrame(fps); }
  requestAnimationFrame(fps);
  setInterval(function(){
    var el = document.getElementById('status'), txt = el ? el.textContent : '';
    if (txt !== last) { last = txt; window.__gtMark('status: ' + txt); }
    if (window.__READY && !done) { done = true; window.__gtMark('READY ' + JSON.stringify(window.__info || {})); }
  }, 300);
})();
</script><script type="module"`),
      desc: '金色时刻的日式寺院建筑群，three.js 纯代码生成（无模型/贴图/HDRI）' },
    { id: 'starfall', repo: 'e01-ai/starfall', branch: 'master', type: 'vite', name: 'Starfall',
      htmlPatch: (s) => s.replace('</head>', fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'starfall-quality.html'), 'utf8') + '</head>'),
      desc: 'Homeworld 风格宇宙尺度太空 RTS：程序化舰体、星球与特效，TypeScript + Vite' },
    { id: 'pelican', repo: 'ChetasLua/the-last-good-pelican-fable-5.2', type: 'rawhtml', file: 'pelican.html',
      name: 'The Last Good Pelican', desc: '60 秒手绘风动画短片：Canvas 2D 逐帧绘制 + Web Audio 配音，单离线 HTML' },
];
const TEXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt', '.md']);
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1];
const force = (process.argv.find((a) => a.startsWith('--force=')) || '').split('=')[1];

function npm(cwd, args) {
    execFileSync(process.execPath, [NPM_CLI, ...args], { cwd, stdio: 'inherit' });
}
function fetchFile(url, dest) {
    execFileSync('curl', ['-sfL', '--retry', '3', '--max-time', '300', '-o', dest, url], { stdio: 'inherit' });
}
function walk(dir, base = dir, out = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, base, out);
        else if (e.isFile()) out.push(path.relative(base, p).split(path.sep).join('/'));
    }
    return out;
}
function patchHtml(s) {
    // canvas id 统一为 canvas，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
    const m = /<canvas[^>]*\sid=["']([^"']+)["']/.exec(s);
    if (m && m[1] !== 'canvas') {
        const id = m[1];
        s = s.replaceAll(`id="${id}"`, 'id="canvas"').replaceAll(`id='${id}'`, "id='canvas'");
        s = s.replaceAll(`getElementById("${id}")`, 'getElementById("canvas")')
             .replaceAll(`getElementById('${id}')`, "getElementById('canvas')")
             .replaceAll(`$('${id}')`, "$('canvas')").replaceAll(`$("${id}")`, '$("canvas")');
        s = s.replaceAll(`#${id}{`, '#canvas{').replaceAll(`#${id} `, '#canvas ');
    }
    // COEP/离线：去掉 Google Fonts 外链，字体走系统回退。
    s = s.replace(/<link[^>]+fonts\.googleapis\.com[^>]*>/g, '')
         .replace(/<link[^>]+fonts\.gstatic\.com[^>]*>/g, '')
         .replace(/^\s*add\('https:\/\/fonts\.googleapis\.com.*$/gm, '');
    if (/<meta\s+name=["']viewport["']/.test(s)) {
        s = s.replace(/(<meta\s+name=["']viewport["'][^>]*content=["'][^"']*)(["']\s*\/?>)/,
            (_, a, b) => (a.includes('user-scalable') ? a : a + ',user-scalable=no,viewport-fit=cover') + b);
    }
    const DIAG = `<script>
(function(){function r(d){d.p=location.pathname;fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){})}
addEventListener('error',function(e){r({js:e.message,src:e.filename,line:e.lineno})});
addEventListener('unhandledrejection',function(e){r({rejection:String((e.reason&&e.reason.message)||e.reason)})});})();
</script>`;
    if (!s.includes('WorkBuddy 适配')) s = s.replace('</head>', '<!-- WorkBuddy 适配 -->\n' + DIAG + '\n</head>');
    return s;
}
function patchJs(s, canvasId) {
    s = s.replace(/fonts\.googleapis\.com/g, '');
    if (canvasId) {
        // 打包后上游常用模板字符串 getElementById(`c`)，漏掉会让 renderer 拿到 null。
        s = s.replaceAll(`getElementById("${canvasId}")`, 'getElementById("canvas")')
             .replaceAll(`getElementById('${canvasId}')`, "getElementById('canvas')")
             .replaceAll(`getElementById(\`${canvasId}\`)`, 'getElementById(`canvas`)')
             .replaceAll(`$('${canvasId}')`, "$('canvas')").replaceAll(`$("${canvasId}")`, '$("canvas")')
             .replaceAll(`querySelector("#${canvasId}")`, 'querySelector("#canvas")')
             .replaceAll(`#${canvasId}{`, '#canvas{').replaceAll(`#${canvasId} `, '#canvas ');
    }
    return s;
}

function buildGame(g) {
    const DL = path.join(REPO_ROOT, 'dl', g.id);
    const UP = path.join(DL, 'upstream');
    const SRC = path.join(UP, path.basename(g.repo) + '-' + (g.branch || 'main'));
    const PROJECT = path.join(REPO_ROOT, 'three', g.id);
    const BUNDLE = path.join(PROJECT, 'bundle');
    const ASSETS = path.join(DL, 'assets');
    fs.mkdirSync(DL, { recursive: true });
    if (force === g.id || !fs.existsSync(SRC)) {
        const tarball = path.join(DL, 'upstream.tar.gz');
        fetchFile(`https://codeload.github.com/${g.repo}/tar.gz/refs/heads/${g.branch || 'main'}`, tarball);
        fs.rmSync(UP, { recursive: true, force: true });
        fs.mkdirSync(UP, { recursive: true });
        // Windows 自带 bsdtar 会把 "D:\\..." 当远程主机；用 Python tarfile 稳妥。
        execFileSync('python', ['-c',
            `import tarfile;tarfile.open(r"${tarball}",'r:gz').extractall(r"${UP}",filter='data')`],
            { stdio: 'inherit' });
    }
    if (!fs.existsSync(SRC)) throw new Error('解压后的源码目录不对: ' + SRC);

    let dist;
    if (g.type === 'vite') {
        if (!fs.existsSync(path.join(SRC, 'node_modules', 'vite'))) npm(SRC, ['ci', '--no-audit', '--no-fund']);
        execFileSync(process.execPath,
            [path.join(SRC, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--base=./'],
            { cwd: SRC, stdio: 'inherit' });
        dist = path.join(SRC, 'dist');
    } else if (g.type === 'selfhtml') {
        execFileSync(process.execPath, ['build.js'], { cwd: SRC, stdio: 'inherit' });
        dist = path.join(SRC, 'dist');
    } else {
        dist = path.join(DL, 'raw');
        fs.mkdirSync(dist, { recursive: true });
        fs.copyFileSync(path.join(SRC, g.file), path.join(dist, 'index.html'));
    }
    fs.rmSync(BUNDLE, { recursive: true, force: true });
    fs.mkdirSync(BUNDLE, { recursive: true });
    fs.mkdirSync(ASSETS, { recursive: true });
    const binaries = [];
    // HTML 里 canvas id 被统一成 canvas 后，打包后的 JS/CSS 里的同名引用也要一起改。
    const idxHtml = path.join(dist, 'index.html');
    const cm = /<canvas[^>]*\sid=["']([^"']+)["']/.exec(
        fs.existsSync(idxHtml) ? fs.readFileSync(idxHtml, 'utf8') : '');
    const canvasId = cm && cm[1] !== 'canvas' ? cm[1] : null;
    if (canvasId) console.log('  canvas id', canvasId, '-> canvas (JS/CSS 一并替换)');
    // 上游 tree 按 basename+size 反查真实路径（Vite 复制 public/，cold-smoke 复制 data/）。
    const tree = JSON.parse(fs.readFileSync(
        path.join(REPO_ROOT, 'dl', 'tree-' + g.repo.replace('/', '-') + '.json'), 'utf8')).tree;
    const byAsset = new Map();
    for (const e of tree) if (e.type === 'blob') byAsset.set(path.basename(e.path) + ':' + e.size, e.path);
    for (const rel of walk(dist)) {
        if (rel.includes('.squeeze.tmp') || rel === 'dev.html') continue;
        const src = path.join(dist, rel);
        const ext = path.extname(rel).toLowerCase();
        const isText = TEXT.has(ext) || ext === '';
        if (isText) {
            let s = fs.readFileSync(src, 'utf8');
            if (ext === '.html') { if (g.htmlPatch) s = g.htmlPatch(s); s = patchHtml(s); }
            else if (ext === '.js' || ext === '.mjs' || ext === '.css') s = patchJs(s, canvasId);
            if (g.bundlePatch) s = g.bundlePatch(rel, s);
            const dest = path.join(BUNDLE, rel);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, s);
        } else {
            // Vite 把 public/ 原样复制到 dist/，设备侧按同路径从上游 public/ 拉取。
            const size = fs.statSync(src).size;
            binaries.push({ rel, upstream: byAsset.get(path.basename(rel) + ':' + size) || 'public/' + rel, size });
            const dest = path.join(ASSETS, rel);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.copyFileSync(src, dest);
        }
    }
    writeProject(g, PROJECT, binaries);
    return { bundle: walk(BUNDLE).length, binaries: binaries.length,
        mb: (binaries.reduce((n, b) => n + b.size, 0) / 1e6).toFixed(1) };
}

function writeProject(g, PROJECT, binaries) {
    fs.mkdirSync(PROJECT, { recursive: true });
    fs.writeFileSync(path.join(PROJECT, 'meta.json'), JSON.stringify({
        name: g.name, desc: g.desc, orientation: 'landscape',
    }) + '\n');
    const list = JSON.stringify(binaries, null, 1);
    fs.writeFileSync(path.join(PROJECT, 'build.mjs'), `#!/usr/bin/env node
/** 增量部署：bundle/ 是提交的文本产物；二进制素材按上游 raw 逐文件拉取到 dl/${g.id}/assets/。
 *  Vite 把 public/ 原样复制进 dist/，所以 dist/<rel> 对应上游 public/<rel>。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const ASSETS = path.join(REPO_ROOT, 'dl', '${g.id}', 'assets');
const RAW = 'https://raw.githubusercontent.com/${g.repo}/${g.branch || 'main'}/';
const FILES = ${list};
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
`);
    const how = g.type === 'vite' ? '`npm ci` + `vite build --base=./` 构建'
        : g.type === 'selfhtml' ? '跑 `node build.js` 生成单 HTML' : '直接取单 HTML';
    fs.writeFileSync(path.join(PROJECT, 'CREDITS.md'), `# ${g.name} — 适配说明

上游：<https://github.com/${g.repo}>（${g.branch || 'main'}），许可见上游仓库。
适配套路见 \`scripts/stage-web-games.mjs\`：PC 侧下载 tarball 并${how}，
只把文本产物提交到 \`bundle/\`；二进制素材（${binaries.length} 个）由 \`build.mjs\` 按上游 raw 拉取到 gitignored 的 \`dl/${g.id}/assets/\`，带大小断点续传。

本仓库补丁：canvas id 统一为 \`canvas\` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 \`user-scalable=no\`、\`error\`/\`unhandledrejection\` 上报 \`/__diag\`，\`meta.json\` 声明横屏。
`);
}

for (const g of GAMES) {
    if (only && only !== g.id) continue;
    console.log('===', g.id, '(', g.type, ')');
    try {
        const r = buildGame(g);
        console.log('  staged', r.bundle, 'text file(s),', r.binaries, 'binary file(s)', r.mb, 'MB');
    } catch (e) {
        console.error('  FAILED', g.id, String(e).slice(0, 400));
    }
}
