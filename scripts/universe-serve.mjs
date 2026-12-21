#!/usr/bin/env node
/** Static host for the auto-rebuilding Godot Web export.
 *  Same as the repo's godot_web_serve.mjs plus Cache-Control: no-store, which
 *  is required for the page's auto-reload to actually pick up a new build. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const DIR = '/sdcard/Download/DSH-Go/godot-web';
const PORT = 18082;
const HOST = '127.0.0.1';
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

http.createServer((req, res) => {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
    res.setHeader('Cache-Control', 'no-store');
    let urlPath;
    try {
        urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
        res.writeHead(400).end('bad request');
        return;
    }
    if (urlPath === '/') urlPath = '/index.html';
    const file = path.join(DIR, urlPath);
    if (!file.startsWith(DIR + path.sep)) {
        res.writeHead(403).end('forbidden');
        return;
    }
    fs.stat(file, (err, st) => {
        if (err || !st.isFile()) {
            res.writeHead(404).end('not found');
            return;
        }
        res.writeHead(200, {
            'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
            'Content-Length': st.size,
        });
        fs.createReadStream(file).pipe(res);
    });
}).listen(PORT, HOST, () => {
    console.log(`Universe Web: http://${HOST}:${PORT}/ <- ${DIR} (no-store)`);
});
