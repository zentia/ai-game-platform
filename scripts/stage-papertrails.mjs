#!/usr/bin/env node
/** PC 侧准备 Papertrails：Vite 产物进仓库，24 MB 公开素材进 gitignored dl/。
 *
 *    node scripts/stage-papertrails.mjs            # 缺什么补什么
 *    node scripts/stage-papertrails.mjs --update   # 重拉上游 tarball 再重建
 *
 * 上游 Vite + Three.js r187，所有模型/贴图/音效是 public/ 下的二进制素材，
 * 游戏本身由 src/ 代码生成。设备侧不跑 npm/vite：bundle/ 是已提交的构建产物，
 * public/ 素材由 three/papertrails/build.mjs 在部署时增量复制。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'papertrails');
const TARBALL = path.join(DIR, 'upstream.tar.gz');
const UPSTREAM = path.join(DIR, 'upstream');
const DIST = path.join(UPSTREAM, 'dist');
const PUBLIC = path.join(DIR, 'public');
const BUNDLE = path.join(REPO_ROOT, 'three', 'papertrails', 'bundle');
const UPDATE = process.argv.includes('--update');
const TAR_URL = 'https://codeload.github.com/xikhar/papertrails/tar.gz/refs/heads/main';

function patch(file, from, to, marker) {
    let s = fs.readFileSync(file, 'utf8');
    if (s.includes(marker)) return;
    if (!s.includes(from)) throw new Error('上游结构变了，补丁失配: ' + file);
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
    const r = await fetch(TAR_URL, { signal: AbortSignal.timeout(180000) });
    if (!r.ok) throw new Error('tarball HTTP ' + r.status);
    fs.writeFileSync(TARBALL, Buffer.from(await r.arrayBuffer()));
    fs.rmSync(UPSTREAM, { recursive: true, force: true });
    execFileSync('tar', ['-xzf', TARBALL, '-C', DIR], { stdio: 'inherit' });
    fs.renameSync(path.join(DIR, 'papertrails-main'), UPSTREAM);
    const meta = await (await fetch(
        'https://api.github.com/repos/xikhar/papertrails/commits/main',
        { signal: AbortSignal.timeout(15000) })).json();
    fs.writeFileSync(path.join(DIR, 'commit.txt'), String(meta.sha || ''));
}
if (!fs.existsSync(path.join(UPSTREAM, 'node_modules', 'vite'))) {
    console.log('npm ci');
    execFileSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: UPSTREAM, stdio: 'inherit' });
}
// ---- WorkBuddy 新增：纸人对话 / 小差事（治愈手记）------------------------------------------------
// 功能源码放在仓库 three/papertrails/patches/，每次构建复制进上游源码再一起打包，
// 这样 --update 重拉上游 tarball 也不会丢这套适配层。
const HEAL = path.join(REPO_ROOT, 'three', 'papertrails', 'patches', 'healing.js');
fs.copyFileSync(HEAL, path.join(UPSTREAM, 'src', 'game', 'healing.js'));
{
    const index = path.join(UPSTREAM, 'src', 'game', 'index.js');
    patch(index, "import { createAtlasMap } from './atlasmap.js';",
        "import { createAtlasMap } from './atlasmap.js';\nimport { createHealing } from './healing.js';",
        "import { createHealing }");
    patch(index, '  game.atlasmap = createAtlasMap(ctx);',
        '  game.atlasmap = createAtlasMap(ctx);\n  game.healing = createHealing(ctx);',
        'game.healing = createHealing');
    patch(index, '  const parts = [game.scraps, game.lanterns, game.atlasmap];',
        '  const parts = [game.scraps, game.lanterns, game.atlasmap, game.healing];',
        'game.atlasmap, game.healing]');
    patch(index, '  game.modal = () => !!(game.atlasmap && game.atlasmap.open);',
        '  game.modal = () => !!((game.atlasmap && game.atlasmap.open) || (game.healing && game.healing.open));',
        'game.healing && game.healing.open');
    // 点远处纸签时让他自己走过去：上游 setTarget 是私有的，只在返回对象上补一个入口。
    patch(path.join(UPSTREAM, 'src', 'player', 'controls.js'),
        '    clearTarget() { if (target) dropTarget(); },',
        '    clearTarget() { if (target) dropTarget(); },\n    setTarget(x, z) { setTarget(x, z, false); },',
        'setTarget(x, z) { setTarget');
}

console.log('building');
execFileSync('npm', ['run', 'build'], { cwd: UPSTREAM, stdio: 'inherit' });

// canvas id 统一为 canvas，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
patch(path.join(DIST, 'index.html'), 'canvas#atlas{', 'canvas#canvas{', 'canvas#canvas{');
patch(path.join(DIST, 'index.html'), '<canvas id="atlas"', '<canvas id="canvas"', '<canvas id="canvas"');
for (const f of fs.readdirSync(path.join(DIST, 'assets')).filter((x) => x.endsWith('.js'))) {
    const file = path.join(DIST, 'assets', f);
    let s = fs.readFileSync(file, 'utf8');
    if (!/getElementById\((?:["'`])atlas["'`]\)/.test(s)) continue;
    s = s.replace(/(getElementById\((?:["'`]))atlas(["'`]\))/g, '$1canvas$2');
    fs.writeFileSync(file, s);
}

// 上游默认 high（dpr 2 / 4096 阴影 / msaa 4 / bloom / 36 taps DOF），手机 WebView 扛不住；
// 首次进入写 ?quality=low，仍可用 URL 参数覆盖。必须在 main 模块读取 location 之前执行。
const ADAPT = `    <!-- WorkBuddy 适配：移动端 low 画质 + 诊断 -->
    <script>
    (function(){
      if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)){
        var u=new URL(location.href);
        if(!u.searchParams.has('quality')){u.searchParams.set('quality','low');history.replaceState(null,'',u);}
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
    const f = path.join(DIST, 'index.html');
    let s = fs.readFileSync(f, 'utf8');
    s = s.replace('WASD / click to walk', '轻点 / 拖动地面行走 (WASD 也可)');
    if (!s.includes('WorkBuddy 适配')) s = s.replace('</head>', ADAPT + '  </head>');
    fs.writeFileSync(f, s);
}

console.log('staging public assets ->', PUBLIC);
console.log('staged', sync(path.join(UPSTREAM, 'public'), PUBLIC), 'file(s)');
// Vite 会把 public/ 原样复制进 dist；仓库里只提交 HTML + JS bundle（约 1 MB），
// 20 MB 素材留在 gitignored 的 dl/，构建钩子部署时再复制。
fs.rmSync(BUNDLE, { recursive: true, force: true });
fs.mkdirSync(BUNDLE, { recursive: true });
fs.copyFileSync(path.join(DIST, 'index.html'), path.join(BUNDLE, 'index.html'));
console.log('bundle', sync(path.join(DIST, 'assets'), path.join(BUNDLE, 'assets')),
    'file(s) ->', BUNDLE);
fs.copyFileSync(path.join(UPSTREAM, 'LICENSE'), path.join(BUNDLE, '..', 'LICENSE'));
