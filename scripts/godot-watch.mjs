#!/usr/bin/env node
/** Full auto-reload loop: watch the Godot project -> headless export -> sync
 *  to the static host -> inject the reload snippet -> bump /__build.
 *  The page polls /__build (and checks on focus/visibility) with no-store
 *  caching, so a rebuild shows up in the WebView without a manual refresh.
 *
 *  node scripts/godot-watch.mjs
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// GODOT_PROJECT 可指向其它 Godot 工程（如 three/megastructure/native），相对路径按仓库根解析。
const PROJECT = path.resolve(REPO_ROOT, process.env.GODOT_PROJECT || 'three/megastructure/native');
// 每个工程导出到平台根目录下的 <id>/ 子目录，引擎运行时共享一份 _engine/。
const GAME_ID = process.env.GODOT_GAME_ID || path.basename(PROJECT);
const ROOT = process.env.GODOT_WEB_ROOT || '/sdcard/Download/DSH-Go/godot-web';
const GODOT = process.env.GODOT_BIN || '/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64';
const STAGE = path.join(REPO_ROOT, '..', 'godot-web-check-' + GAME_ID);
const DEPLOY = path.join(ROOT, GAME_ID);
const ENGINE = path.join(ROOT, '_engine');
const ENGINE_FILES = new Set([
    'index.js', 'index.wasm', 'index.audio.worklet.js', 'index.audio.position.worklet.js',
    'index.png', 'index.icon.png', 'index.apple-touch-icon.png',
]);
// .import 是 Godot 每次 headless 导出都会重写的派生产物，计入快照会导致
// 「导出 -> 快照变化 -> 再导出」的死循环，页面每 30s 被自动刷新一次。
const WATCH_EXT = new Set(['.gd', '.tscn', '.cfg', '.godot', '.json',
    '.glb', '.png', '.jpg', '.js', '.html']);
const SKIP_DIRS = new Set(['.godot']);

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

// 只在 size/mtime 变化时重算内容哈希：Godot 导出会重写部分工程文件，
// 若把 mtime 直接计入快照就会「导出 -> 快照变化 -> 再导出」无限循环。
const hashes = new Map();

function digest(rel, p, key) {
    let h = hashes.get(rel);
    if (!h || h.key !== key) {
        try {
            h = { key, value: crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex') };
            hashes.set(rel, h);
        } catch {
            return key; // 读不到就退回 mtime 口径
        }
    }
    return h.value;
}

function snapshot() {
    const parts = [];
    function walk(dir) {
        // A directory/file can vanish mid-scan (editors, temp probes); never
        // let that kill the watcher.
        let entries;
        try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
        catch { return; }
        for (const e of entries) {
            if (e.isDirectory()) {
                if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name));
                continue;
            }
            if (!WATCH_EXT.has(path.extname(e.name).toLowerCase())) continue;
            const p = path.join(dir, e.name);
            let s;
            try { s = fs.statSync(p); } catch { continue; }
            const rel = path.relative(PROJECT, p);
            const key = rel + ':' + s.size + ':' + s.mtimeMs;
            parts.push(rel + ':' + digest(rel, p, key));
        }
    }
    walk(PROJECT);
    return crypto.createHash('sha1').update(parts.sort().join('|')).digest('hex');
}

function run(cmd, args) {
    return new Promise((resolve, reject) => {
        const c = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
        let out = '';
        c.stdout.on('data', (d) => out += d);
        c.stderr.on('data', (d) => out += d);
        c.on('exit', (code) => code === 0
            ? resolve(out)
            : reject(new Error(cmd + ' exit ' + code + '\n' + out.slice(-800))));
    });
}

async function build() {
    // Export into a clean dir: Godot does not overwrite an existing pck that
    // already lives on /sdcard, so staging is required.
    // Godot's headless export rewrites project.godot, dropping non-default
    // settings like [input_devices] emulate_mouse_from_touch=true. That one is
    // what makes WebView taps reach Control buttons, so restore it right after.
    const projFile = path.join(PROJECT, 'project.godot');
    let projBefore = null;
    try { projBefore = fs.readFileSync(projFile); } catch {}
    // 每次导出前清空暂存目录：Godot 可能复用已存在的 index.html / pck，
    // 会让 export_presets.cfg 与 project.godot 的改动看起来「没生效」。
    fs.rmSync(STAGE, { recursive: true, force: true });
    fs.mkdirSync(STAGE, { recursive: true });
    await run(GODOT, ['--headless', '--path', PROJECT, '--export-release', 'Web',
        STAGE + '/index.html']);
    if (projBefore) {
        try {
            if (!fs.readFileSync(projFile).equals(projBefore)) {
                fs.writeFileSync(projFile, projBefore);
            }
        } catch {}
    }
    fs.mkdirSync(DEPLOY, { recursive: true });
    fs.mkdirSync(ENGINE, { recursive: true });
    for (const f of fs.readdirSync(STAGE)) {
        const src = path.join(STAGE, f);
        if (!fs.statSync(src).isFile()) continue;
        // 引擎运行时与项目无关，只留一份；各游戏目录只放页面、pck、构建号。
        // App 预置的 _engine 文件属另一个 uid，sdcard FUSE 不允许删除/覆盖，
        // 已存在时直接复用即可（引擎文件与具体游戏无关）。
        const isEngine = ENGINE_FILES.has(f);
        const dest = isEngine ? path.join(ENGINE, f) : path.join(DEPLOY, f);
        if (isEngine && fs.existsSync(dest)) continue;
        fs.copyFileSync(src, dest);
    }
    const htmlPath = path.join(DEPLOY, 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');
    if (html.includes('fps-probe')) return;
    if (/<script>\/\* auto-reload[\s\S]*?<\/script>/.test(html)) {
        html = html.replace(/<script>\/\* auto-reload[\s\S]*?<\/script>/, SNIPPET);
    } else {
        html = html.replace('</body>', SNIPPET + '</body>');
    }
    fs.writeFileSync(htmlPath, html);
    let name = GAME_ID;
    try {
        const m = /config\/name="([^"]*)"/.exec(fs.readFileSync(path.join(PROJECT, 'project.godot'), 'utf8'));
        if (m) name = m[1];
    } catch {}
    // 工程可在 godot/<id>/meta.json 声明 {"orientation":"portrait"|"landscape"} 等元数据。
    let meta = {};
    try { meta = JSON.parse(fs.readFileSync(path.join(PROJECT, 'meta.json'), 'utf8')); } catch {}
    fs.writeFileSync(path.join(DEPLOY, 'meta.json'), JSON.stringify({ ...meta, name: meta.name || name }));
    fs.writeFileSync(path.join(DEPLOY, '__build'), String(Date.now()));
    console.log(new Date().toISOString(), 'BUILD OK ->', DEPLOY);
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
        await build();
    } catch (e) {
        console.error(new Date().toISOString(), 'BUILD FAILED', e.message);
    }
    // 导出过程会临时改写 project.godot，构建结束后重取基线，避免把中间态当成新改动。
    last = snapshot();
    busy = false;
    if (dirty) {
        dirty = false;
        await loop();
    }
}

function mark() {
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
        if (!busy) { dirty = false; loop(); }
    }, 700);
}

// PID file lets ensure-universe.mjs check whether we survive a CLI restart.
const PID_FILE = '/root/workspace/.universe-watch-' + GAME_ID + '.pid';
fs.writeFileSync(PID_FILE, String(process.pid));
process.on('exit', () => { try { fs.unlinkSync(PID_FILE); } catch {} });

console.log(new Date().toISOString(), 'watching', PROJECT);
await loop();
last = snapshot();
setInterval(() => {
    if (busy) return; // 导出期间的工程文件中间态不算源码变更
    const s = snapshot();
    if (s !== last) {
        last = s;
        mark();
    }
}, 1000);
