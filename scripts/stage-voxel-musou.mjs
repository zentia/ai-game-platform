#!/usr/bin/env node
/** PC 侧刷新 Voxel Musou 的上游纯 ESM 源码（无构建步骤）。
 *
 *    node scripts/stage-voxel-musou.mjs            # 缺什么补什么
 *    node scripts/stage-voxel-musou.mjs --update   # 重拉上游 tarball 再刷新
 *
 * 上游 Three.js r186 + ES modules + importmap，不需要 npm/vite；media/ 里的 18 MB
 * 宣传图/视频只有 README 引用，不进游戏。源码与 vendor 提交到 three/voxel-musou/，
 * 由 three/voxel-musou/build.mjs 复制到 three-watch 的部署目录。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'voxel-musou');
const TARBALL = path.join(DIR, 'upstream.tar.gz');
const UPSTREAM = path.join(DIR, 'upstream');
const DEST = path.join(REPO_ROOT, 'three', 'voxel-musou');
const UPDATE = process.argv.includes('--update');
const TAR_URL = 'https://codeload.github.com/mike007jd/voxel-musou/tar.gz/refs/heads/main';

fs.mkdirSync(DIR, { recursive: true });
if (UPDATE || !fs.existsSync(path.join(UPSTREAM, 'index.html'))) {
    console.log('downloading', TAR_URL);
    const r = await fetch(TAR_URL, { signal: AbortSignal.timeout(180000) });
    if (!r.ok) throw new Error('tarball HTTP ' + r.status);
    fs.writeFileSync(TARBALL, Buffer.from(await r.arrayBuffer()));
    fs.rmSync(UPSTREAM, { recursive: true, force: true });
    execFileSync('tar', ['-xzf', TARBALL, '-C', DIR], { stdio: 'inherit' });
    fs.renameSync(path.join(DIR, 'voxel-musou-main'), UPSTREAM);
    const meta = await (await fetch(
        'https://api.github.com/repos/mike007jd/voxel-musou/commits/main',
        { signal: AbortSignal.timeout(15000) })).json();
    fs.writeFileSync(path.join(DIR, 'commit.txt'), String(meta.sha || ''));
}

function sync(srcDir, destDir) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const e of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const s = path.join(srcDir, e.name), d = path.join(destDir, e.name);
        if (e.isDirectory()) { sync(s, d); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        // 检查脚本不属于游戏运行时，也不该出现在部署目录（服务没有 .mjs MIME）。
        if (e.name.endsWith('.check.mjs') || e.name === 'check.mjs') continue;
        fs.copyFileSync(s, d);
    }
}
fs.copyFileSync(path.join(UPSTREAM, 'index.html'), path.join(DEST, 'index.html'));
fs.copyFileSync(path.join(UPSTREAM, 'LICENSE'), path.join(DEST, 'LICENSE'));
sync(path.join(UPSTREAM, 'src'), path.join(DEST, 'src'));
sync(path.join(UPSTREAM, 'vendor'), path.join(DEST, 'vendor'));

function patch(file, from, to, marker) {
    let s = fs.readFileSync(file, 'utf8');
    if (s.includes(marker)) return;
    if (!s.includes(from)) throw new Error('上游结构变了，补丁失配: ' + file);
    fs.writeFileSync(file, s.replace(from, to));
}

// canvas id 统一为 canvas，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
patch(path.join(DEST, 'index.html'), 'canvas#c {', 'canvas#canvas {', 'canvas#canvas {');
patch(path.join(DEST, 'index.html'), '<canvas id="c"></canvas>',
    '<canvas id="canvas"></canvas>', '<canvas id="canvas"></canvas>');
for (const f of ['src/core/input.js', 'src/main.js', 'src/musou/overlay.js']) {
    patch(path.join(DEST, f), "getElementById('c')", "getElementById('canvas')",
        "getElementById('canvas')");
}

// 移动端预设 + 诊断 + 触摸层，放在 main.js 之前（enemies 参数必须在其读取 location 前写入）。
const ADAPT = `    <!-- WorkBuddy 适配：移动端降档 + 诊断 + 触摸手柄 -->
    <script>
    (function(){
      if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) &&
         !/[?&]enemies=/.test(location.search)){
        var u=new URL(location.href); u.searchParams.set('enemies','120');
        history.replaceState(null,'',u);
      }
      function report(d){d.p=location.pathname;
        fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});}
      addEventListener('error',function(e){report({js:e.message,src:e.filename,line:e.lineno})});
      addEventListener('unhandledrejection',function(e){
        report({rejection:String((e.reason&&e.reason.message)||e.reason)})});
    })();
    </script>
    <script src="./touch.js"></script>
`;
{
    const f = path.join(DEST, 'index.html');
    let s = fs.readFileSync(f, 'utf8');
    s = s.replace('initial-scale=1"', 'initial-scale=1,user-scalable=no"');
    if (!s.includes('WorkBuddy 适配')) s = s.replace('<script type="module" src="./src/main.js"></script>',
        ADAPT + '  <script type="module" src="./src/main.js"></script>');
    fs.writeFileSync(f, s);
}
console.log('staged ->', DEST);
