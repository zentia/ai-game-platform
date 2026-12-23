#!/usr/bin/env node
/** PC 侧：给设备侧 Godot 引擎自举升级准备并下发文件。
 *
 *  版本、模板清单、HTTP 端口都从 scripts/godot-upgrade.mjs 读取，避免两边漂移。
 *    node scripts/stage-godot-upgrade.mjs            # 下载 -> 解包 -> 校验 -> adb push
 *    node scripts/stage-godot-upgrade.mjs --serve    # 额外起 18083 兜底服务并 adb reverse
 *    node scripts/stage-godot-upgrade.mjs --conn 8   # pdl.js 分片并发数
 *
 *  下发完在 Web UI 内置终端跑 node scripts/ensure-universe.mjs 触发 guard；
 *  --serve 需保持本进程运行到 guard 装完（文件随后常驻 proot）。
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const CONN = get('--conn', '16');
const SERVE = args.includes('--serve');

function run(cmd, argv) {
    const r = spawnSync(cmd, argv, { cwd: REPO_ROOT, stdio: 'inherit' });
    if (r.error || r.status !== 0) {
        throw new Error(`${cmd} ${argv.join(' ')} 失败` + (r.error ? ': ' + r.error.message : ` code=${r.status}`));
    }
}

/** 消费端是唯一版本来源：VERSION / TPL_DIR / TEMPLATE_FILES / SERVE_URL。 */
function upgradeConstants() {
    const src = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'godot-upgrade.mjs'), 'utf8');
    const pick = (re, what) => {
        const m = re.exec(src);
        if (!m) throw new Error('解析 scripts/godot-upgrade.mjs 失败: ' + what);
        return m[1];
    };
    const version = process.env.GODOT_VERSION || pick(
        /const VERSION\s*=\s*process\.env\.GODOT_VERSION\s*\|\|\s*'([^']+)'/, 'VERSION');
    const tplDir = process.env.GODOT_TEMPLATES_DIR || pick(
        /const TPL_DIR\s*=\s*process\.env\.GODOT_TEMPLATES_DIR\s*\|\|\s*'([^']+)'/, 'TPL_DIR');
    const list = pick(/const TEMPLATE_FILES\s*=\s*\[([\s\S]*?)\];/, 'TEMPLATE_FILES');
    const files = [...list.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    const port = Number(pick(
        /const SERVE_URL\s*=\s*process\.env\.GODOT_UPGRADE_URL\s*\|\|\s*'http:\/\/127\.0\.0\.1:(\d+)'/,
        'SERVE_URL'));
    return { version, tplDir, files, port };
}

const { version, tplDir, files, port } = upgradeConstants();
const STAGE_NAME = 'godot-' + version.replace(/-stable$/, '');
const BIN_NAME = `Godot_v${version}_linux.arm64`;
const EDITOR_ZIP = `${BIN_NAME}.zip`;
const TPL_ZIP = `Godot_v${version}_export_templates.tpz`;
const BASE = `https://github.com/godotengine/godot/releases/download/${version}`;
const DL = path.join(REPO_ROOT, 'dl', STAGE_NAME);
const STAGE = path.join(DL, 'stage');
const DEST = `/sdcard/Download/${STAGE_NAME}`;
const ALLOWED = new Set([BIN_NAME, ...files]);

function download(file) {
    const out = path.join(DL, file);
    if (fs.existsSync(out) && fs.statSync(out).size > 0) {
        console.log('已有', file);
        return out;
    }
    // GitHub CDN 单连接慢：复用仓库的 16 并发分片下载，重跑可断点续传。
    run(process.execPath, ['pdl.js', `${BASE}/${file}`, out, CONN]);
    return out;
}

function prepare() {
    fs.mkdirSync(STAGE, { recursive: true });
    const editor = download(EDITOR_ZIP);
    const tpz = download(TPL_ZIP);
    run('unzip', ['-q', '-o', editor, BIN_NAME, '-d', STAGE]);
    // 只挑 version.txt + web*，避免把 1.2GB 全量模板解开。
    run('unzip', ['-q', '-o', tpz, 'templates/version.txt', 'templates/web*', '-d', DL]);
    for (const f of fs.readdirSync(path.join(DL, 'templates'))) {
        fs.copyFileSync(path.join(DL, 'templates', f), path.join(STAGE, f));
    }
    const got = fs.readFileSync(path.join(STAGE, 'version.txt'), 'utf8').trim();
    if (got !== tplDir) throw new Error(`version.txt 是 "${got}"，期望 "${tplDir}"`);
    const missing = [...ALLOWED].filter((f) => !fs.existsSync(path.join(STAGE, f)));
    if (missing.length) throw new Error('暂存目录缺文件: ' + missing.join(', '));
    console.log(`校验通过: ${version} / ${tplDir}，${ALLOWED.size} 个文件`);
}

function push() {
    run('adb', ['shell', 'mkdir', '-p', DEST]);
    // 逐个 push：stage 里只下发消费端认识的文件名，HTTP 兜底按 basename 取。
    for (const f of ALLOWED) run('adb', ['push', path.join(STAGE, f), `${DEST}/${f}`]);
    console.log('已下发到', DEST);
}

function serve() {
    run('adb', ['reverse', `tcp:${port}`, `tcp:${port}`]);
    const server = http.createServer((req, res) => {
        let name;
        try { name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1); }
        catch { res.writeHead(400).end(); return; }
        if (!ALLOWED.has(name)) { res.writeHead(404).end('not found'); return; }
        const file = path.join(STAGE, name);
        res.writeHead(200, { 'Content-Length': fs.statSync(file).size });
        fs.createReadStream(file).pipe(res);
    });
    server.listen(port, '127.0.0.1', () => {
        console.log(`HTTP 兜底服务 http://127.0.0.1:${port}/ (adb reverse 已设置)`);
        console.log('保持本进程运行，在 Web UI 内置终端执行：');
        console.log('  cd /root/workspace/workbuddy-godot && node scripts/ensure-universe.mjs');
        console.log('装完按 Ctrl-C 结束（也可设 GODOT_UPGRADE_URL 指向别处）');
    });
    process.on('SIGINT', () => {
        server.close();
        try { spawnSync('adb', ['reverse', '--remove', `tcp:${port}`], { stdio: 'inherit' }); }
        catch {}
        process.exit(0);
    });
}

function hint() {
    console.log('\n下一步（设备上，Web UI 内置终端）：');
    console.log('  cd /root/workspace/workbuddy-godot && node scripts/ensure-universe.mjs');
    console.log('  cat /root/workspace/.godot-upgrade.json');
    console.log('  tail /root/workspace/.universe-guard.log');
}

prepare();
push();
if (SERVE) serve();
else hint();
