#!/usr/bin/env node
/** 设备侧 Godot 引擎自举（proot 内执行，幂等）。
 *
 *  把预置在 /sdcard/Download/godot-<VERSION>/ 的官方 arm64 编辑器与 Web 导出模板
 *  装进 proot 工作区；已装且版本匹配则直接跳过。结果写 /root/workspace/.godot-upgrade.json，
 *  ensure-universe.mjs 据此决定 watch 用新引擎还是回退 4.3。
 *
 *  Web 模板只从 1.2GB 的 tpz 里挑 version.txt + web*（约 40MB），由 PC 侧解好后下发，
 *  避免手机下载全量包。也可设 GODOT_UPGRADE_URL 走 HTTP 兜底。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';

const VERSION = process.env.GODOT_VERSION || '4.7.2-stable';
const TPL_DIR = process.env.GODOT_TEMPLATES_DIR || '4.7.2.stable';
const BIN_NAME = `Godot_v${VERSION}_linux.arm64`;
const BIN = `/root/workspace/.godot-bin/${BIN_NAME}`;
const TPL = `/root/.local/share/godot/export_templates/${TPL_DIR}`;
const STAGE = `/sdcard/Download/godot-${VERSION.replace(/-stable$/, '')}`;
const STATUS = process.env.GODOT_UPGRADE_STATUS || '/root/workspace/.godot-upgrade.json';
const LOG = '/root/workspace/.godot-upgrade.log';
const VER_MARK = VERSION.replace(/-stable$/, '.stable');
const TEMPLATE_FILES = [
    'version.txt', 'web_debug.zip', 'web_dlink_debug.zip',
    'web_dlink_nothreads_debug.zip', 'web_dlink_nothreads_release.zip',
    'web_dlink_release.zip', 'web_nothreads_debug.zip',
    'web_nothreads_release.zip', 'web_release.zip',
];
const FALLBACK_BIN = '/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64';

function log(s) {
    try { fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n'); }
    catch {}
    console.log(s);
}

function run(bin, args) {
    return new Promise((resolve) => execFile(bin, args, { timeout: 20000 },
        (err, stdout, stderr) => resolve({ ok: !err, out: String(stdout) + String(stderr) })));
}

const SERVE_URL = process.env.GODOT_UPGRADE_URL || 'http://127.0.0.1:18083';

async function fetchTo(url, dest) {
    const r = await fetch(url, { signal: AbortSignal.timeout(600000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
}

/** sdcard 是 FUSE，adb push 的文件属另一个 uid，proot 的 App uid 读不到；
 *  此时走 adb reverse 指向的 PC 本地服务一次性下发，装好后文件常驻 proot。 */
async function stageTo(src, dest) {
    try {
        fs.copyFileSync(src, dest);
        return;
    } catch {}
    await fetchTo(SERVE_URL + '/' + path.basename(src), dest);
}

async function main() {
    const result = { version: VERSION, templatesDir: TPL_DIR, bin: BIN, ok: false, steps: [] };
    try {
        fs.mkdirSync(path.dirname(BIN), { recursive: true });
        let v = fs.existsSync(BIN) ? await run(BIN, ['--version']) : { ok: false, out: '' };
        if (v.ok && (v.out.includes(VER_MARK) || v.out.includes(VERSION))) {
            result.steps.push('editor: already installed');
        } else {
            const src = path.join(STAGE, BIN_NAME);
            if (!fs.existsSync(src)) throw new Error('editor binary missing: ' + src);
            await stageTo(src, BIN);
            fs.chmodSync(BIN, 0o755);
            v = await run(BIN, ['--version']);
            if (!v.ok || !(v.out.includes(VER_MARK) || v.out.includes(VERSION)))
                throw new Error('editor --version failed: ' + v.out.slice(-200));
            result.steps.push('editor: installed ' + v.out.trim().split('\n')[0]);
        }
        result.engineVersion = v.out.trim().split('\n')[0];

        const verFile = path.join(TPL, 'version.txt');
        if (fs.existsSync(verFile) && fs.readFileSync(verFile, 'utf8').trim() === TPL_DIR) {
            result.steps.push('templates: already installed');
        } else {
            fs.mkdirSync(TPL, { recursive: true });
            const files = TEMPLATE_FILES;
            for (const f of files) await stageTo(path.join(STAGE, f), path.join(TPL, f));
            const got = fs.existsSync(verFile) ? fs.readFileSync(verFile, 'utf8').trim() : '(missing)';
            if (got !== TPL_DIR) {
                throw new Error('template version.txt mismatch: got "' + got + '", want "'
                    + TPL_DIR + '", files=' + files.join(','));
            }
            result.steps.push('templates: installed ' + files.length + ' files');
        }
        result.ok = true;
    } catch (e) {
        result.error = String(e).slice(0, 400);
        result.bin = fs.existsSync(FALLBACK_BIN) ? FALLBACK_BIN : BIN;
        log('UPGRADE FAILED ' + result.error);
    }
    fs.writeFileSync(STATUS, JSON.stringify(result));
    log('UPGRADE ' + (result.ok ? 'OK ' + result.engineVersion : 'FAILED'));
    return result;
}

main().then((r) => process.exit(r.ok ? 0 : 1));
