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
 *        /<id>/... 游戏文件（.js/.wasm 等别名到 _engine/）。
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const DIR = path.resolve(get('--dir', '/sdcard/Download/DSH-Go/godot-web'));
const PORT = parseInt(get('--port', '18082'), 10);
const HOST = '127.0.0.1';
const ENGINE_FILES = new Set([
    'index.js', 'index.wasm', 'index.audio.worklet.js',
    'index.png', 'index.icon.png', 'index.apple-touch-icon.png',
]);
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.wasm': 'application/wasm',
    '.pck': 'application/octet-stream',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.json': 'application/json',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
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
a.back{display:inline-block;margin-top:24px;color:#79b8ff;font-size:14px}
p.empty{color:#9fb3d0;line-height:1.7}code{color:#a9ccff}
</style></head><body><h1>AI 小游戏平台</h1><p class="sub">选一个游戏开始 · 游戏中点悬浮按钮可随时切回</p>
${cards}<a class="back" href="/__workbuddy">← 返回 WorkBuddy</a></body></html>`;
}

function sendFile(res, file) {
    fs.stat(file, (err, st) => {
        if (err || !st.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('not found');
            return;
        }
        res.writeHead(200, {
            'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
            'Content-Length': st.size,
        });
        fs.createReadStream(file).pipe(res);
    });
}

http.createServer((req, res) => {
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
});
