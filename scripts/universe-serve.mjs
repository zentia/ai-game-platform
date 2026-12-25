#!/usr/bin/env node
/** AI 小游戏平台的设备侧静态服务：多游戏子目录 + 大厅 + 清单 + 共享 Godot 引擎运行时。
 *
 *  只用 Node 22 内置模块。
 *    node scripts/universe-serve.mjs [--dir /sdcard/Download/DSH-Go/godot-web] [--port 18082]
 *
 *  目录形态（watch / deploy 脚本负责生成）：
 *    DIR/_engine/           共享 index.js / index.wasm / index.audio.worklet.js / 图标
 *    DIR/<id>/index.html    游戏页面（含自动刷新片段）
 *    DIR/<id>/index.pck     游戏数据
 *    DIR/<id>/__build       构建号，页面轮询它实现自动刷新
 *    DIR/<id>/meta.json     可选：{"name":"...","desc":"..."}
 *
 *  路由：/ 大厅、/__games 游戏清单、/__workbuddy 由 App 拦截回 WorkBuddy 页、
 *        /__sync 自动同步状态（?go=1 立即同步 main）、/<id>/... 游戏文件（别名到 _engine/）。
 *  服务常驻时每 5 分钟 git fetch + ff-only merge 一次（GODOT_SYNC_MS 可调、GODOT_SYNC=0 关闭），
 *  watch 感知文件变化自动重导、页面自动刷新，所以设备上不需要敲任何命令。
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFile, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const DIR = path.resolve(get('--dir', '/sdcard/Download/DSH-Go/godot-web'));
const PORT = parseInt(get('--port', '18082'), 10);
const HOST = '0.0.0.0';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SYNC_ENABLED = process.env.GODOT_SYNC !== '0';
const SYNC_MS = parseInt(process.env.GODOT_SYNC_MS || '300000', 10); // 默认 5 分钟
let syncState = { status: 'idle', head: '', remote: '', reason: '', last: '', busy: false };
// CLI Stop hook 投递「任务完成」，App 的前台服务每 10s 取走并转成 Android 通知。
const notifyQueue = [];

function git(...a) {
    return new Promise((resolve) => {
        execFile('git', ['-C', REPO_ROOT, ...a], { timeout: 30000 }, (err, stdout, stderr) =>
            resolve({ ok: !err, out: String(stdout).trim(), err: String(stderr).trim().slice(-300) }));
    });
}

/** 服务常驻，顺带把 main 的最新提交自动快进到设备上；watch 会感知文件变化并重导。 */
async function doSync() {
    if (!SYNC_ENABLED || syncState.busy) return syncState;
    syncState = { ...syncState, busy: true };
    let s = { status: 'idle', head: '', remote: '', reason: '', last: new Date().toISOString(), busy: false };
    try {
        // 设备侧是浅 git 元数据（可能没有 refs/remotes/origin/main）；
        // 显式写 refspec，否则 rev-parse origin/main 为空、merge-base 误报「本地有独立提交」。
        const f = await git('fetch', '--quiet', 'origin',
                '+refs/heads/main:refs/remotes/origin/main');
        if (!f.ok) throw new Error('git fetch 失败: ' + (f.err || f.out));
        s.head = (await git('rev-parse', '--short', 'HEAD')).out;
        s.remote = (await git('rev-parse', '--short', 'origin/main')).out;
        // 只看已跟踪文件的改动；.godot/ 等未跟踪产物不应挡住自动同步。
        const dirty = (await git('status', '--porcelain', '--untracked-files=no')).out;
        if (s.head !== s.remote) {
            if (dirty) {
                s.status = 'skipped';
                s.reason = '有已跟踪文件的本地修改，先提交或还原';
            } else if (!(await git('merge-base', '--is-ancestor', 'HEAD', 'origin/main')).ok) {
                s.status = 'skipped';
                s.reason = '本地有独立提交，需人工 rebase';
            } else {
                const m = await git('merge', '--ff-only', 'origin/main');
                s.status = m.ok ? 'updated' : 'failed';
                s.reason = m.ok ? '' : (m.err || m.out);
                if (m.ok) {
                    console.log('auto-sync main:', s.head, '->', s.remote);
                    s.head = s.remote;
                }
            }
        } else {
            s.status = 'up-to-date';
        }
    } catch (e) {
        s.status = 'failed';
        s.reason = String(e).slice(0, 300);
    }
    syncState = s;
    return s;
}

const ENGINE_FILES = new Set([
    'index.js', 'index.wasm', 'index.audio.worklet.js', 'index.audio.position.worklet.js',
    'index.png', 'index.icon.png', 'index.apple-touch-icon.png',
]);
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.wasm': 'application/wasm',
    '.pck': 'application/octet-stream',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.json': 'application/json',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.ogg': 'audio/ogg',
    '.woff2': 'font/woff2',
    '.glb': 'model/gltf-binary',
    '.gltf': 'model/gltf+json',
};

function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function games() {
    const out = [];
    let entries;
    try { entries = fs.readdirSync(DIR, { withFileTypes: true }); } catch { return out; }
    for (const e of entries) {
        if (!e.isDirectory() || e.name.startsWith('_') || e.name.startsWith('.')) continue;
        const dir = path.join(DIR, e.name);
        if (!fs.existsSync(path.join(dir, 'index.html'))) continue;
        let meta = {};
        try { meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); } catch {}
        let build = '';
        try { build = fs.readFileSync(path.join(dir, '__build'), 'utf8').trim(); } catch {}
        out.push({
            id: e.name,
            name: meta.name || e.name,
            desc: meta.desc || '',
            orientation: meta.orientation || '',
            entry: `/${encodeURIComponent(e.name)}/`,
            build,
        });
    }
    return out.sort((a, b) => a.id.localeCompare(b.id));
}

function lobby() {
    const list = games();
    const cards = list.length
        ? list.map((g) => `<a class="card" href="${g.entry}"><b>${esc(g.name)}</b>` +
            `<span>${esc(g.desc || g.id)}</span></a>`).join('\n')
        : '<p class="empty">还没有小游戏。在内置终端运行 <code>node scripts/ensure-universe.mjs</code> 自动出包。</p>';
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>AI 小游戏平台</title><style>
*{box-sizing:border-box}body{margin:0;background:#0d1424;color:#e6eefc;font:16px system-ui,sans-serif;
padding:calc(env(safe-area-inset-top) + 56px) 20px 40px}
h1{font-size:22px;margin:0 0 6px}p.sub{color:#8fa5c0;font-size:13px;margin:0 0 26px}
.card{display:block;text-decoration:none;color:inherit;background:#182746;border:1px solid #27406c;
border-radius:16px;padding:18px 20px;margin-bottom:14px}
.card b{display:block;font-size:18px;margin-bottom:6px}.card span{color:#9fb3d0;font-size:13px}
p.empty{color:#9fb3d0;line-height:1.7}code{color:#a9ccff}
</style></head><body><h1>AI 小游戏平台</h1><p class="sub">选一个游戏开始 · 游戏中点悬浮按钮可随时切回</p>
${cards}</body></html>`;
}

// 30fps 目标下的逐游戏渲染分辨率系数：按实测帧率迭代，尽量取能达标的最大值。
// 覆盖 devicePixelRatio 必须在页面脚本之前（大多数 three.js 用它算 setPixelRatio）。
// 实测只有 tidewater 靠它从 3.3fps 提到 40-59fps；其余作品的瓶颈不是像素，
// 覆盖 dpr 只会白掉画质，故不列入（见 three/golden-temple/CREDITS.md 的归因实验）。
const PERF_DPR = { tidewater: 0.6 };
function dprScript(id) {
    const v = PERF_DPR[id];
    if (!v) return '';
    return `<script>/* perf-dpr */try{Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:function(){return ${v}}})}catch(e){}</script>`;
}
// 全平台帧率探针：在服务端给每个 HTML 页面动态插入，无需改游戏产物或 watch 进程。
const FPS_PROBE = `<script>/* fps-probe */
(function(){var f=0,f0=performance.now();
function t(){f++;var n=performance.now();
 if(n-f0>=3000){fetch('/__diag?d='+encodeURIComponent(JSON.stringify({p:location.pathname,fps:+(f*1000/(n-f0)).toFixed(1),dpr:devicePixelRatio})),{cache:'no-store'}).catch(function(){});f=0;f0=n;}
 requestAnimationFrame(t);}requestAnimationFrame(t);
 /* starfall 质量档位扫描实验：每 15s 切一档，上报 tris/draws/fps */
 if(location.pathname.indexOf('/starfall/')===0){
  var TIERS=[
   {preset:3,shadows:!0,shadowResolution:4096,bloom:!0,motionBlur:!1,volumetrics:!0,ssao:!0,antialias:'smaa',maxParticles:24000,pixelRatio:Math.min(devicePixelRatio||1,2),lodBias:1.35},
   {preset:2,shadows:!0,shadowResolution:2048,bloom:!0,motionBlur:!1,volumetrics:!0,ssao:!0,antialias:'taa',maxParticles:16000,pixelRatio:1,lodBias:1},
   {preset:1,shadows:!0,shadowResolution:1024,bloom:!1,motionBlur:!1,volumetrics:!1,ssao:!1,antialias:'taa',maxParticles:8000,pixelRatio:.8,lodBias:.7},
   {preset:0,shadows:!1,bloom:!1,motionBlur:!1,volumetrics:!1,ssao:!1,antialias:'taa',maxParticles:4000,pixelRatio:.6,lodBias:.45}
  ];
  var tier=0,t0=0,applied=-1;
  function applyQ(q){var g=window.__starfall;if(!g)return;
   try{g.quality=q;g.ctx.quality=q;
    for(var k in g){var o=g[k];if(o&&typeof o.setQuality==='function')try{o.setQuality(q)}catch(e){}}
   }catch(e){}}
  setInterval(function(){
   var g=window.__starfall;if(!g||!window.__starfallReady)return;
   var n=performance.now();if(!t0)t0=n;
   var want=Math.min(3,Math.floor((n-t0)/15000));
   if(want!==applied){applied=want;tier=want;applyQ(TIERS[tier]);}
   var st=window.__starfallStats||{};
   fetch('/__diag?d='+encodeURIComponent(JSON.stringify({p:location.pathname,sf:tier,
    fps:st.fps,tris:st.tris,draws:st.draws,ships:st.ships})),{cache:'no-store'}).catch(function(){});
  },3000);
 }
})();
</script>`;
function sendFile(res, file) {
    fs.stat(file, (err, st) => {
        if (err || !st.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('not found');
            return;
        }
        const mime = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
        if (mime.startsWith('text/html')) {
            let html = fs.readFileSync(file, 'utf8');
            const id = path.basename(path.dirname(file));
            const dpr = dprScript(id);
            if (dpr && !html.includes('perf-dpr')) {
                html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => m + dpr) : dpr + html;
            }
            if (!html.includes('fps-probe')) {
                html = /<\/body>/.test(html) ? html.replace('</body>', FPS_PROBE + '</body>')
                                             : html + FPS_PROBE;
            }
            res.writeHead(200, { 'Content-Type': mime, 'Content-Length': Buffer.byteLength(html) });
            res.end(html);
            return;
        }
        res.writeHead(200, { 'Content-Type': mime, 'Content-Length': st.size });
        fs.createReadStream(file).pipe(res);
    });
}

http.createServer(async (req, res) => {
    try {
        fs.appendFileSync('/root/workspace/.serve-access.log',
            new Date().toISOString() + ' ' + req.method + ' ' + req.url
            + ' ua=' + String(req.headers['user-agent'] || '').slice(0, 120) + '\n');
    } catch {}
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
    res.setHeader('Cache-Control', 'no-store');
    let urlPath;
    try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400).end('bad request'); return; }

    if (urlPath === '/' || urlPath === '/index.html') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(lobby());
        return;
    }
    if (urlPath === '/__games') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ games: games() }));
        return;
    }
    if (urlPath === '/__workbuddy') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<!doctype html><meta charset="utf-8"><body style="background:#0d1424;color:#e6eefc;font:16px system-ui;padding:40px">请在 WorkBuddy App 中打开此地址。</body>');
        return;
    }
    if (urlPath === '/__build') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(String(Date.now()));
        return;
    }
    if (urlPath === '/__diag') {
        // 页面上报的 canvas/触摸/FPS 实测数值，落盘供排查适配问题
        const q = new URL(req.url, 'http://localhost').searchParams;
        const d = q.get('d') || '';
        if (!d) {
            let lines = [];
            try {
                lines = fs.readFileSync('/root/workspace/.diag.log', 'utf8').trim().split('\n')
                    .slice(-(Math.min(2000, +q.get('lines') || 400)));
            } catch {}
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(lines));
            return;
        }
        try {
            fs.appendFileSync('/root/workspace/.diag.log',
                new Date().toISOString() + ' ' + d + '\n');
        } catch {}
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('ok');
        return;
    }
    if (urlPath === '/__engine') {
        // 诊断：跑一次引擎 headless 启动，确认设备侧二进制能否正常工作。
        let bin = '';
        try { bin = JSON.parse(fs.readFileSync('/root/workspace/.godot-upgrade.json', 'utf8')).bin; }
        catch {}
        bin = new URL(req.url, 'http://localhost').searchParams.get('bin') || bin;
        if (!bin) { res.writeHead(400); res.end('no bin'); return; }
        const q = new URL(req.url, 'http://localhost').searchParams;
        const project = q.get('export');
        if (project) {
            const outDir = '/root/workspace/.engine-probe';
            try { fs.mkdirSync(outDir, { recursive: true }); } catch {}
            execFile(bin, ['--headless', '--path', project, '--export-release', 'Web',
                outDir + '/index.html'], { cwd: REPO_ROOT, timeout: 120000 },
                (err, stdout, stderr) => {
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ bin, project, ok: !err, code: err ? err.code : 0,
                        out: (String(stdout) + String(stderr)).slice(-1000) }));
                });
            return;
        }
        execFile(bin, ['--headless', '--quit'], { cwd: REPO_ROOT, timeout: 30000 },
            (err, stdout, stderr) => {
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ bin, ok: !err, code: err ? err.code : 0,
                    out: (String(stdout) + String(stderr)).slice(-600) }));
            });
        return;
    }
    if (urlPath === '/__token' && req.method === 'POST') {
        // 只允许本机（adb forward / 设备内 CLI）写入；局域网来源一律拒绝。
        const ra = req.socket.remoteAddress || '';
        if (!ra.includes('127.0.0.1') && !ra.includes('::1')) {
            res.writeHead(403); res.end('loopback only'); return;
        }
        let body = '';
        req.on('data', (c) => body += c);
        req.on('end', () => {
            const token = body.trim();
            if (!/^(gh[pousr]_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+)$/.test(token)) {
                res.writeHead(400); res.end('bad token'); return;
            }
            try {
                const dest = path.join(REPO_ROOT, '.github-token');
                fs.writeFileSync(dest, token, { mode: 0o600 });
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ ok: true, dest }));
            } catch (e) {
                res.writeHead(500); res.end(String(e));
            }
        });
        return;
    }
    if (urlPath === '/__upgrade') {
        const q = new URL(req.url, 'http://localhost').searchParams;
        const status = q.get('status') || '/root/workspace/.godot-upgrade.json';
        const env = { ...process.env, GODOT_UPGRADE_STATUS: status };
        if (q.get('version')) env.GODOT_VERSION = q.get('version');
        if (q.get('templatesDir')) env.GODOT_TEMPLATES_DIR = q.get('templatesDir');
        if (q.get('url')) env.GODOT_UPGRADE_URL = q.get('url');
        execFile(process.execPath, [path.join(REPO_ROOT, 'scripts', 'godot-upgrade.mjs')],
            { cwd: REPO_ROOT, env, timeout: 300000 }, (err, stdout, stderr) => {
                let result = null;
                try { result = JSON.parse(fs.readFileSync(status, 'utf8')); } catch {}
                // 装好引擎/模板后立刻跑一次 guard：缺模板时被跳过的 godot-watch 会自动恢复，
                // 这就是本地 Godot 出包链「按需」维护的闭环，不需要常驻自愈。
                if (result && result.ok && fs.existsSync('/root/workspace')) {
                    try {
                        const out = fs.openSync('/root/workspace/.universe-watch.log', 'a');
                        const c = spawn(process.execPath,
                            [path.join(REPO_ROOT, 'scripts', 'ensure-universe.mjs')],
                            { cwd: REPO_ROOT, detached: true, stdio: ['ignore', out, out] });
                        c.unref();
                        fs.closeSync(out);
                        console.log('guard spawned after upgrade:', c.pid);
                    } catch (e) {
                        console.log('guard spawn after upgrade failed:', e);
                    }
                }
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ ok: !err, result,
                    out: (String(stdout) + String(stderr)).slice(-400) }));
            });
        return;
    }
    if (urlPath === '/__notify') {
        if (req.method === 'POST') {
            let body = '';
            req.on('data', (c) => body += c);
            req.on('end', () => {
                let j = {};
                try { j = JSON.parse(body); } catch {}
                notifyQueue.push({
                    title: String(j.title || 'AI 任务完成').slice(0, 80),
                    text: String(j.text || '').slice(0, 200),
                    at: Date.now(),
                });
                if (notifyQueue.length > 20) notifyQueue.splice(0, notifyQueue.length - 20);
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end('{"ok":true}');
            });
            return;
        }
        // App 的 ServerService 轮询并消费队列；只回本机可达的地址。
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ items: notifyQueue.splice(0) }));
        return;
    }
    if (urlPath === '/__sync') {
        // GET 只查状态；带 ?go=1 立即同步一次（App「同步最新」按钮 / CLI 用）。
        let s = syncState;
        try {
            if (new URL(req.url, 'http://localhost').searchParams.has('go')) s = await doSync();
        } catch (e) { s = { ...syncState, status: 'failed', reason: String(e) }; }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        let viewport = '';
        try {
            const proj = fs.readFileSync(path.join(REPO_ROOT, 'godot', 'cogito', 'project.godot'), 'utf8');
            viewport = /viewport_width=(\d+)/.exec(proj)?.[1] + 'x' + /viewport_height=(\d+)/.exec(proj)?.[1];
        } catch {}
        s.dirty = (await git('status', '--porcelain', '--untracked-files=no')).out.split('\n').filter(Boolean).slice(0, 20);
        try {
            s.diag = fs.readFileSync('/root/workspace/.diag.log', 'utf8').trim().split('\n').slice(-6);
        } catch {}
        try { s.godot = JSON.parse(fs.readFileSync('/root/workspace/.godot-upgrade.json', 'utf8')); }
        catch {}
        try { s.guardLog = fs.readFileSync('/root/workspace/.universe-guard.log', 'utf8').trim().split('\n').slice(-8); }
        catch {}
        try {
            s.watchLog = fs.readFileSync('/root/workspace/.universe-watch.log', 'utf8')
                .trim().split('\n').slice(-14);
        } catch {}
        try {
            const tpl = '/root/.local/share/godot/export_templates/4.7.2.stable';
            s.templates = fs.readdirSync(tpl).map((f) => f + ':' + fs.statSync(path.join(tpl, f)).size);
        } catch {}
        try { s.watchEngine = fs.readFileSync('/root/workspace/.godot-watch-engine', 'utf8').trim(); }
        catch {}
        try {
            s.ciLog = fs.readFileSync('/root/workspace/.universe-ci.log', 'utf8').trim().split('\n').slice(-8);
        } catch {}
        try { s.ciState = JSON.parse(fs.readFileSync('/root/workspace/.universe-ci-state.json', 'utf8')); }
        catch {}
        res.end(JSON.stringify({ ...s, viewport, intervalMs: SYNC_MS, enabled: SYNC_ENABLED }));
        return;
    }

    // /<id>/ 这类目录 URL 要落到该游戏的 index.html。
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    const file = path.join(DIR, urlPath);
    if (!file.startsWith(DIR + path.sep)) { res.writeHead(403).end('forbidden'); return; }
    // 引擎运行时只存一份：游戏目录里没有时别名到 _engine/。
    const name = path.basename(file);
    let target = file;
    if (ENGINE_FILES.has(name) && !fs.existsSync(file)) {
        const shared = path.join(DIR, '_engine', name);
        if (fs.existsSync(shared)) target = shared;
    }
    sendFile(res, target);
}).listen(PORT, HOST, () => {
    console.log(`AI 小游戏平台: http://${HOST}:${PORT}/ <- ${DIR} (${games().length} games)`);
    if (SYNC_ENABLED) {
        setTimeout(doSync, 3000);
        setInterval(doSync, SYNC_MS);
        console.log(`自动同步 main: 每 ${SYNC_MS}ms 一次，也可 GET /__sync?go=1 立即触发`);
    }
    // guard 的 SessionStart hook 不一定随 App 启动触发，但本服务由 Boot 每次从最新
    // 源码拉起。让它在启动后跑一次 guard：引擎版本切换、watch 补拉都由此确定性完成。
    if (process.env.GODOT_SKIP_GUARD !== '1' && fs.existsSync('/root/workspace')) {
        setTimeout(() => {
            try {
                const out = fs.openSync('/root/workspace/.universe-watch.log', 'a');
                const c = spawn(process.execPath,
                    [path.join(REPO_ROOT, 'scripts', 'ensure-universe.mjs')],
                    { cwd: REPO_ROOT, detached: true, stdio: ['ignore', out, out] });
                c.unref();
                fs.closeSync(out);
                console.log('guard spawned:', c.pid);
            } catch (e) {
                console.log('guard spawn failed:', e);
            }
        }, 5000);
    }
});
