#!/usr/bin/env node
/** PC 侧准备 Cinderwatch：上游就是单 HTML 产物，直接落到 three/cinderwatch/。
 *
 *    node scripts/stage-cinderwatch.mjs            # 缺什么补什么
 *    node scripts/stage-cinderwatch.mjs --update   # 重拉上游 index.html / LICENSE
 *
 * 上游 [kevintngo/cinderwatch](https://github.com/kevintngo/cinderwatch)（MIT）把 22 个 src/*.js
 * 与 three.js r170 内联成 1.1 MB 的 index.html，无素材文件、无构建步骤、无网络请求。
 * 设备侧由 three-watch.mjs 直接同步这一个文件并注入刷新片段，不需要 build.mjs。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(REPO_ROOT, 'dl', 'cinderwatch');
const PROJECT = path.join(REPO_ROOT, 'three', 'cinderwatch');
const RAW = 'https://raw.githubusercontent.com/kevintngo/cinderwatch/main/';
const UPDATE = process.argv.includes('--update');

async function download(name) {
    const dest = path.join(DIR, name);
    if (!UPDATE && fs.existsSync(dest) && fs.statSync(dest).size > 0) return dest;
    const r = await fetch(RAW + name, { signal: AbortSignal.timeout(180000) });
    if (!r.ok) throw new Error(name + ' HTTP ' + r.status);
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    return dest;
}

fs.mkdirSync(DIR, { recursive: true });
fs.mkdirSync(PROJECT, { recursive: true });
const html = await download('index.html');
const license = await download('LICENSE');
let s = fs.readFileSync(html, 'utf8');

// canvas id 统一为 canvas，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
for (const from of ['<canvas id="gl"', "getElementById('gl')"]) {
    if (!s.includes(from)) throw new Error('上游结构变了，补丁失配: ' + from);
    s = s.replace(from, from.replace('gl', 'canvas'));
}

// 手机 WebView 上关掉 tilt-shift 景深模糊（上游 nodof=1），保留用户自己的 hash flags；
// 自动分辨率缩放仍由上游负责。错误与未处理拒绝上报 /__diag。
const ADAPT = `<script>
(function(){
  if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)){
    var h=location.hash.replace(/^#/,'');
    if(h && !/(^|&)nodof=/.test(h)) location.hash=h+'&nodof=1';
    else if(!h) location.hash='nodof=1';
  }
  function report(d){d.p=location.pathname;
    fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});}
  addEventListener('error',function(e){report({js:e.message,src:e.filename,line:e.lineno})});
  addEventListener('unhandledrejection',function(e){
    report({rejection:String((e.reason&&e.reason.message)||e.reason)})});
})();
</script>
`;
if (!s.includes('WorkBuddy 适配')) s = s.replace('</head>', '<!-- WorkBuddy 适配 -->\n' + ADAPT + '</head>');
fs.writeFileSync(path.join(PROJECT, 'index.html'), s);
fs.copyFileSync(license, path.join(PROJECT, 'LICENSE'));
console.log('staged three/cinderwatch/index.html', (s.length / 1048576).toFixed(2), 'MB');
