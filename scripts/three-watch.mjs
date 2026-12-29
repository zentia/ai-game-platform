#!/usr/bin/env node
/** three.js 小游戏 watch：源码变化 -> 同步静态目录 -> 注入刷新片段 -> bump __build。
 *
 *  与 godot-watch.mjs 并列，但没有导出步骤：JS 源文件本身就是产物。
 *    node scripts/three-watch.mjs
 *  环境：THREE_PROJECT（默认 three/megastructure）、THREE_GAME_ID、
 *        GODOT_WEB_ROOT（与 Godot watch 共用）、THREE_CDN（vendor 源）。
 *
 *  three.js 的 ESM 构建不能走 CDN（服务有 COEP: require-corp），首次运行把
 *  three.module.js / three.core.js 下到 gitignored 的 dl/three/ 再部署到 _three/。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROJECT = path.resolve(REPO_ROOT, process.env.THREE_PROJECT || 'three/megastructure');
const GAME_ID = process.env.THREE_GAME_ID || path.basename(PROJECT);
const ROOT = process.env.GODOT_WEB_ROOT || '/root/workspace/godot-web';
const DEPLOY = path.join(ROOT, GAME_ID);
const VENDOR_DIR = path.join(ROOT, '_three');
const VENDOR_SRC = path.join(REPO_ROOT, 'dl', 'three');
const CDN = process.env.THREE_CDN || 'https://unpkg.com/three@0.187.0/build';
// r187 的 three.module.js 相对 import './three.core.js'，两个文件都要部署。
const VENDOR_FILES = ['three.module.js', 'three.core.js'];
const SKIP_DIRS = new Set(['.git', 'node_modules']);
// 项目自带的 build.mjs 会在 deploy 之后往部署目录写 index.html（例如把多个模块内联成单页）。
const BUILD = path.join(PROJECT, 'build.mjs');

// 与 godot-watch.mjs 完全一致的刷新/诊断片段，页面轮询本目录的 __build。
const SNIPPET = `<script>/* auto-reload / fps-probe */
(function(){
  var v=null;
  function check(){
    fetch('__build?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){
      t=t.trim(); if(!t) return;
      if(v===null){v=t;return}
      if(t!==v) location.reload();
    }).catch(function(){});
  }
  setInterval(check,1500);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
  window.addEventListener('focus',check);
  check();
  /* 适配诊断：把 WebView 里 canvas 的真实尺寸与触摸坐标回传到服务 */
  function diag(tx,ty){
    var c=document.getElementById('canvas'); if(!c) return;
    var r=c.getBoundingClientRect();
    var d={p:location.pathname,iw:innerWidth,ih:innerHeight,dpr:devicePixelRatio,
           cw:c.width,ch:c.height,rw:r.width,rh:r.height,rx:r.x,ry:r.y,
           sw:c.style.width,sh:c.style.height,tx:tx,ty:ty};
    fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});
  }
  /* 帧率采样：每 3 秒上报一次，用于 30fps 目标的全平台核对 */
  var f=0,f0=performance.now();
  function fps(){f++;var n=performance.now();
    if(n-f0>=3000){var d={p:location.pathname,fps:+(f*1000/(n-f0)).toFixed(1),dpr:devicePixelRatio};
      fetch('/__diag?d='+encodeURIComponent(JSON.stringify(d)),{cache:'no-store'}).catch(function(){});
      f=0;f0=n;}
    requestAnimationFrame(fps);}
  requestAnimationFrame(fps);
  setTimeout(function(){diag()},1500);
  addEventListener('resize',function(){diag()});
  addEventListener('touchstart',function(e){var t=e.changedTouches[0];if(t)diag(t.clientX,t.clientY)},{passive:true});
})();
</script>
`;

async function ensureVendor() {
    fs.mkdirSync(VENDOR_SRC, { recursive: true });
    for (const f of VENDOR_FILES) {
        const local = path.join(VENDOR_SRC, f);
        if (fs.existsSync(local) && fs.statSync(local).size > 0) continue;
        const r = await fetch(`${CDN}/${f}`, { signal: AbortSignal.timeout(120000) });
        if (!r.ok) throw new Error(`three vendor 下载失败 ${f}: HTTP ${r.status}（可手动放到 ${VENDOR_SRC}/ 或设 THREE_CDN）`);
        fs.writeFileSync(local, Buffer.from(await r.arrayBuffer()));
        console.log(new Date().toISOString(), 'vendor downloaded', f);
    }
}

function copyVendor() {
    fs.mkdirSync(VENDOR_DIR, { recursive: true });
    for (const f of VENDOR_FILES) {
        const src = path.join(VENDOR_SRC, f), dest = path.join(VENDOR_DIR, f);
        const size = fs.statSync(src).size;
        try {
            if (!fs.existsSync(dest) || fs.statSync(dest).size !== size) fs.copyFileSync(src, dest);
        } catch (e) {
            // sdcard FUSE 上 App 预置的文件不可覆盖：已有文件继续复用即可。
            console.error('vendor copy skipped', f, String(e).slice(0, 120));
        }
    }
}

function snapshot() {
    const parts = [];
    function walk(dir) {
        let entries;
        try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
        for (const e of entries) {
            if (e.name.startsWith('.')) continue;
            const p = path.join(dir, e.name);
            if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(p); continue; }
            if (!e.isFile()) continue;
            try {
                parts.push(path.relative(PROJECT, p) + ':' +
                    crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex'));
            } catch {}
        }
    }
    walk(PROJECT);
    return crypto.createHash('sha1').update(parts.sort().join('|')).digest('hex');
}

function deploy() {
    fs.mkdirSync(DEPLOY, { recursive: true });
    for (const f of fs.readdirSync(PROJECT)) {
        const src = path.join(PROJECT, f);
        if (!fs.statSync(src).isFile() || f.startsWith('.') || f === 'build.mjs') continue;
        fs.copyFileSync(src, path.join(DEPLOY, f));
    }
    // 原生 Godot 通道的热重载：pck 内 boot.gd 会轮询本目录 __build 并动态编译
    // 这份源码，所以把 native/*.gd 以同名文件部署到根目录，不重新导出 pck 也能换画面。
    const nativeDir = path.join(PROJECT, 'native');
    if (fs.existsSync(nativeDir)) {
        for (const f of fs.readdirSync(nativeDir)) {
            if (!f.endsWith('.gd')) continue;
            const src = path.join(nativeDir, f);
            if (fs.statSync(src).isFile()) fs.copyFileSync(src, path.join(DEPLOY, f));
        }
    }
}

function build() {
    if (!fs.existsSync(BUILD)) return;
    execFileSync(process.execPath, [BUILD, DEPLOY], { cwd: PROJECT, stdio: 'pipe' });
}

function injectSnippet() {
    const htmlPath = path.join(DEPLOY, 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');
    if (html.includes('fps-probe')) return;
    if (/<script>\/\* auto-reload[\s\S]*?<\/script>/.test(html)) {
        html = html.replace(/<script>\/\* auto-reload[\s\S]*?<\/script>/, SNIPPET);
    } else {
        html = html.replace('</body>', SNIPPET + '</body>');
    }
    fs.writeFileSync(htmlPath, html);
}

function finish() {
    fs.writeFileSync(path.join(DEPLOY, '__build'), String(Date.now()));
    console.log(new Date().toISOString(), 'DEPLOY OK ->', DEPLOY);
}

let busy = false;
let dirty = false;
let last = '';
let timer = null;


// watch 脚本自身更新后自重启（guard 只在会话启动/引擎升级时拉起，detached 进程会一直用旧代码）
const SELF = fileURLToPath(import.meta.url);
const SELF_HASH = crypto.createHash('sha1').update(fs.readFileSync(SELF)).digest('hex');
function selfUpdate() {
    let h = '';
    try { h = crypto.createHash('sha1').update(fs.readFileSync(SELF)).digest('hex'); } catch { return; }
    if (!h || h === SELF_HASH) return;
    const child = spawn(process.execPath, [SELF], {
        cwd: REPO_ROOT, detached: true, stdio: 'ignore', env: process.env,
    });
    child.unref();
    process.exit(0);
}

async function loop() {
    selfUpdate();
    if (busy) return;
    busy = true;
    try {
        await ensureVendor();
        copyVendor();
        deploy();
        build();
        injectSnippet();
        finish();
    } catch (e) {
        console.error(new Date().toISOString(), 'DEPLOY FAILED', String(e).slice(0, 400));
    }
    last = snapshot();
    busy = false;
    if (dirty) { dirty = false; await loop(); }
}

function mark() {
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(() => { if (!busy) { dirty = false; loop(); } }, 700);
}

const PID_FILE = '/root/workspace/.universe-watch-' + GAME_ID + '.pid';
fs.writeFileSync(PID_FILE, String(process.pid));
process.on('exit', () => { try { fs.unlinkSync(PID_FILE); } catch {} });

console.log(new Date().toISOString(), 'watching', PROJECT);
await loop();
last = snapshot();
setInterval(() => {
    if (busy) return;
    const s = snapshot();
    if (s !== last) { last = s; mark(); }
}, 1000);
