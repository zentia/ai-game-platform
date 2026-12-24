#!/usr/bin/env node
/** Idempotent guard: keep the Universe preview service (18082) and the
 *  auto-build watcher alive across CLI/App restarts. Called from the
 *  SessionStart hook in /root/.codebuddy/settings.json; safe to run anytime.
 *
 *  Children are spawned detached so they do not die with the CLI session's
 *  Bash background tasks (which is what killed the preview on App restart).
 */
import { spawn, execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// /sdcard/Download/DSH-Go/godot-web is owned by the App uid: proot's root can
// create new files but cannot overwrite/read App-preset ones, which kills the
// serve on sendFile. Keep artifacts inside the proot workspace instead.
const WEB_ROOT = process.env.GODOT_WEB_ROOT || '/root/workspace/godot-web';
const PID_DIR = '/root/workspace';
const WATCH_LOG = '/root/workspace/.universe-watch.log';
const GUARD_LOG = '/root/workspace/.universe-guard.log';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function git(...a) {
    return new Promise((resolve) => {
        execFile('git', ['-C', REPO_ROOT, ...a], { timeout: 30000 }, (err, stdout, stderr) =>
            resolve({ ok: !err, out: String(stdout).trim(), err: String(stderr).trim().slice(-200) }));
    });
}

/** guard 由 SessionStart hook 调用：顺手把 main 快进到最新，无需人工敲命令。 */
async function autoPull() {
    try {
        const f = await git('fetch', '--quiet', 'origin', 'main');
        if (!f.ok) return 'fetch failed';
        const head = (await git('rev-parse', '--short', 'HEAD')).out;
        const remote = (await git('rev-parse', '--short', 'origin/main')).out;
        if (head === remote) return 'up-to-date ' + head;
        const dirty = (await git('status', '--porcelain', '--untracked-files=no')).out;
        if (dirty) return 'skipped: local changes';
        if (!(await git('merge-base', '--is-ancestor', 'HEAD', 'origin/main')).ok) {
            return 'skipped: local commits';
        }
        const m = await git('merge', '--ff-only', 'origin/main');
        return m.ok ? 'updated ' + head + '->' + remote : 'merge failed';
    } catch (e) {
        return 'git error: ' + String(e).slice(0, 160);
    }
}

async function serviceModern() {
    try {
        const r = await fetch('http://127.0.0.1:18082/__sync',
            { signal: AbortSignal.timeout(1200) });
        await r.json();
        return r.ok;
    } catch {
        return false;
    }
}

async function portUp() {
    try {
        const r = await fetch('http://127.0.0.1:18082/__build',
            { signal: AbortSignal.timeout(1200) });
        await r.body.cancel();
        return r.ok;
    } catch {
        return false;
    }
}

function killLegacyServe() {
    // 旧版服务没有 /__sync（也不会自动同步）；用 pkill 换掉它，随后由 guard 重启新版。
    return new Promise((resolve) => {
        execFile('pkill', ['-f', 'universe-serve.mjs'], { timeout: 5000 }, (err) => {
            if (err) {
                // 精简 rootfs 没有 pkill 时，扫 /proc 找同名进程兜底。
                try {
                    for (const d of fs.readdirSync('/proc')) {
                        if (!/^\d+$/.test(d) || Number(d) === process.pid) continue;
                        let cmd = '';
                        try { cmd = fs.readFileSync('/proc/' + d + '/cmdline', 'utf8'); }
                        catch { continue; }
                        if (cmd.includes('universe-serve.mjs')) {
                            try { process.kill(Number(d), 'SIGTERM'); } catch {}
                        }
                    }
                } catch {}
            }
            resolve();
        });
    });
}

function alive(pid) {
    try { process.kill(pid, 0); return true; } catch { return false; }
}

function xvfbAlive() {
    // The socket/lock can outlive a dead Xvfb, so check the lock's pid.
    try {
        const pid = parseInt(fs.readFileSync('/tmp/.X99-lock', 'utf8').trim(), 10);
        return pid > 0 && alive(pid);
    } catch { return false; }
}

/** 决定设备侧 watch 用哪个引擎（详见下方实测结论）。 */
async function ensureGodot() {
    const fallback = '/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64';
    // 实测（2026-12-23）：官方 4.7.2 / 4.8 的 linux.arm64 编辑器在本设备 proot 内
    // --headless --quit 正常，但 --export-release Web 必崩 "double free or corruption (out)"；
    // 4.3 正常。CI 的 x86_64 4.7.2 导出没问题。故设备侧主线仍用 4.3，
    // 新版 4.7 产物走 CI + scripts/godot_web_deploy.mjs 下发包。
    // 未来环境修复后设 GODOT_DEVICE_BIN 指向新引擎即可切换。
    if (process.env.GODOT_DEVICE_BIN) {
        return { bin: process.env.GODOT_DEVICE_BIN, ok: true };
    }
    return { bin: fallback, ok: true };
}

/** 本地 Godot 出包链按需：引擎二进制 + Web 导出模板齐备才允许起 watch。
 *  模板在 rootfs 内（~/.local/share/godot/export_templates/4.3.stable），新 APK 重解压
 *  rootfs 会清掉它。缺模板时不再每轮拉起 watch 刷 "No export template found"，
 *  由 /__upgrade + scripts/stage-godot-upgrade.mjs --serve 按需装回，装完自动跑 guard。 */
function godotReady(bin) {
    if (!fs.existsSync(bin)) return false;
    const tpl = path.join(process.env.HOME || '/root', '.local', 'share', 'godot',
        'export_templates', process.env.GODOT_TEMPLATES_DIR || '4.3.stable');
    return ['version.txt', 'web_nothreads_debug.zip', 'web_nothreads_release.zip']
        .every((f) => fs.existsSync(path.join(tpl, f)));
}

/** 引擎版本切换时换掉仍在跑的旧 watch（它们的 GODOT_BIN 是启动那一刻的）。 */
function switchWatchEngine(ids, bin) {
    const state = '/root/workspace/.godot-watch-engine';
    let prev = '';
    try { prev = fs.readFileSync(state, 'utf8').trim(); } catch {}
    if (prev === path.basename(bin)) return false;
    try {
        for (const d of fs.readdirSync('/proc')) {
            if (!/^\d+$/.test(d) || Number(d) === process.pid) continue;
            let cmd = '';
            try { cmd = fs.readFileSync('/proc/' + d + '/cmdline', 'utf8'); }
            catch { continue; }
            if (cmd.includes('godot-watch.mjs')) {
                try { process.kill(Number(d), 'SIGTERM'); } catch {}
            }
        }
    } catch {}
    for (const id of ids) {
        try { fs.unlinkSync(path.join(PID_DIR, '.universe-watch-' + id + '.pid')); } catch {}
    }
    fs.writeFileSync(state, path.basename(bin));
    return true;
}

function launch(script, logPath, env = {}, extraArgs = []) {
    const out = logPath ? fs.openSync(logPath, 'a') : 'ignore';
    const child = spawn(process.execPath,
        [path.join(REPO_ROOT, 'scripts', script), ...extraArgs], {
        cwd: REPO_ROOT,
        detached: true,
        stdio: ['ignore', out, out],
        env: { ...process.env, ...env },
    });
    child.unref();
    if (logPath) fs.closeSync(out);
    return child.pid;
}

/** 幂等地给 CLI 的 settings.json 挂 Stop hook（任务完成通知），照现有 SessionStart 结构复制。
 *  文件是宿主 persist/.codebuddy 绑进来的，跨升级保留；只在缺失时追加，不覆盖用户配置。 */
function ensureStopHook() {
    const f = '/root/.codebuddy/settings.json';
    const cmd = 'node ' + path.join(REPO_ROOT, 'scripts', 'notify-task-done.mjs');
    let j = {};
    try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch {}
    const hooks = j.hooks || (j.hooks = {});
    const stop = hooks.Stop || (hooks.Stop = []);
    if (JSON.stringify(stop).includes('notify-task-done.mjs')) return false;
    const template = (hooks.SessionStart && hooks.SessionStart[0]) || null;
    const entry = template ? JSON.parse(JSON.stringify(template)) : { hooks: [] };
    if (entry.matcher !== undefined) entry.matcher = '';
    entry.hooks = [{ type: 'command', command: cmd }];
    stop.push(entry);
    fs.writeFileSync(f, JSON.stringify(j, null, 2));
    return true;
}

(async () => {
    const started = [];
    try { if (ensureStopHook()) started.push('stop-hook:installed'); } catch {}
    fs.mkdirSync(WEB_ROOT, { recursive: true });
    started.push('pull:' + await autoPull());
    // 旧服务没有 /__sync 能力：先换掉，再让下面的 portUp 拉起新版（带自动同步）。
    if (await portUp() && !await serviceModern()) {
        await killLegacyServe();
        for (let i = 0; i < 10; i++) {
            await sleep(200);
            if (!await portUp()) break;
        }
        started.push('serve-upgraded');
    }
    if (!await portUp()) {
        const pid = launch('universe-serve.mjs', WATCH_LOG, {}, ['--dir', WEB_ROOT]);
        started.push('serve:' + pid);
        for (let i = 0; i < 20; i++) {
            await sleep(200);
            if (await portUp()) break;
        }
    }
    // 自动发现 godot/<id>/project.godot：每新增一个工程就多一个小游戏与一条自动出包 watch。
    const godotDir = path.join(REPO_ROOT, 'godot');
    let ids = [];
    try {
        ids = fs.readdirSync(godotDir, { withFileTypes: true })
            .filter((e) => e.isDirectory() && fs.existsSync(path.join(godotDir, e.name, 'project.godot')))
            .map((e) => e.name);
    } catch {}
    // 走 CI 出包（4.7 引擎）的游戏不启本地 watch，避免 4.3 产物覆盖 CI 产物。
    const ciGames = new Set((process.env.GODOT_CI_GAMES || 'afpc').split(',').filter(Boolean));
    const ciIds = ids.filter((id) => ciGames.has(id));
    if (ciIds.length) {
        // 刚从本地 watch 切到 CI 时，旧 watch 仍在跑且会覆盖产物，先按环境停掉。
        try {
            for (const d of fs.readdirSync('/proc')) {
                if (!/^\d+$/.test(d) || Number(d) === process.pid) continue;
                let cmd = '', env = '';
                try {
                    cmd = fs.readFileSync('/proc/' + d + '/cmdline', 'utf8');
                    env = fs.readFileSync('/proc/' + d + '/environ', 'utf8');
                } catch { continue; }
                if (!cmd.includes('godot-watch.mjs')) continue;
                if (ciIds.some((id) => env.includes('GODOT_GAME_ID=' + id + '\0') ||
                    env.includes('GODOT_PROJECT=godot/' + id + '\0'))) {
                    try { process.kill(Number(d), 'SIGTERM'); } catch {}
                    for (const id of ciIds) {
                        try { fs.unlinkSync(path.join(PID_DIR, '.universe-watch-' + id + '.pid')); } catch {}
                    }
                    started.push('ci-takeover');
                }
            }
        } catch {}
        const ciPid = '/root/workspace/.universe-ci.pid';
        let pid = 0;
        try { pid = parseInt(fs.readFileSync(ciPid, 'utf8').trim(), 10); } catch {}
        if (!(pid && alive(pid))) {
            const npid = launch('godot-ci-loop.mjs', WATCH_LOG, {
                GODOT_CI_GAMES: ciIds.join(','),
                GODOT_WEB_ROOT: WEB_ROOT,
            });
            started.push('ci-loop:' + npid);
        }
    }
    ids = ids.filter((id) => !ciGames.has(id));
    // 引擎升级：装好新版才把 GODOT_BIN 指过去，否则 watch 继续用 4.3；
    // 版本变化时杀掉旧 watch，让下面的存活检查重新拉起带新引擎的进程。
    const godot = await ensureGodot();
    const godotBin = godot.bin;
    const ready = godotReady(godotBin);
    started.push('godot:' + path.basename(godotBin) + (ready ? '' : ' [needs-upgrade]'));
    if (godot.ok && ready && switchWatchEngine(ids, godotBin)) {
        await sleep(600);
        started.push('watch-engine-switch');
    }
    // 模板缺失时跳过本地导出 watch（现有产物仍在，大厅照常可玩）；装回模板后由
    // /__upgrade 触发 guard 自动恢复，不在这里做常驻自愈。
    if (ready) {
        for (const id of ids) {
            const pidFile = path.join(PID_DIR, '.universe-watch-' + id + '.pid');
            let pid = 0;
            try { pid = parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10); } catch {}
            if (pid && alive(pid)) continue;
            const npid = launch('godot-watch.mjs', WATCH_LOG, {
                GODOT_PROJECT: 'godot/' + id,
                GODOT_GAME_ID: id,
                GODOT_WEB_ROOT: WEB_ROOT,
                GODOT_BIN: godotBin,
            });
            started.push('watch:' + id + ':' + npid);
        }
    }
    // three.js 旁路：three/<id>/ 含 index.html 或 build.mjs 即一个小游戏；没有 Godot 导出步骤，
    // 由 three-watch.mjs 同步源文件（可选跑 build.mjs 内联）并 bump __build。不进 Godot 的 ids。
    const threeDir = path.join(REPO_ROOT, 'three');
    let threeIds = [];
    try {
        threeIds = fs.readdirSync(threeDir, { withFileTypes: true })
            .filter((e) => e.isDirectory() && !e.name.startsWith('_') &&
                (fs.existsSync(path.join(threeDir, e.name, 'index.html')) ||
                    fs.existsSync(path.join(threeDir, e.name, 'build.mjs'))))
            .map((e) => e.name);
    } catch {}
    // 从仓库移除的游戏（Godot 工程或 three.js 旁路）不会自己消失：停掉它的 watch、删掉部署目录，
    // 否则 /__games 仍会列出旧产物。只回收「不在现存 id 集合里、且有 __build 或 index.pck」的
    // 目录；_engine / _three 等共享目录以 _ 开头，CI 出包的 afpc 在 ciIds 里，均不动。
    const knownIds = new Set([...ids, ...ciIds, ...threeIds]);
    let stale = [];
    try {
        stale = fs.readdirSync(WEB_ROOT, { withFileTypes: true })
            .filter((e) => e.isDirectory() && !e.name.startsWith('_') &&
                !knownIds.has(e.name) &&
                (fs.existsSync(path.join(WEB_ROOT, e.name, '__build')) ||
                    fs.existsSync(path.join(WEB_ROOT, e.name, 'index.pck'))))
            .map((e) => e.name);
    } catch {}
    for (const id of stale) {
        const pidFile = path.join(PID_DIR, '.universe-watch-' + id + '.pid');
        try {
            const pid = parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10);
            if (pid && alive(pid)) process.kill(pid, 'SIGTERM');
        } catch {}
        try { fs.unlinkSync(pidFile); } catch {}
        try { fs.rmSync(path.join(WEB_ROOT, id), { recursive: true, force: true }); } catch {}
        started.push('game-remove:' + id);
    }
    for (const id of threeIds) {
        const pidFile = path.join(PID_DIR, '.universe-watch-' + id + '.pid');
        let pid = 0;
        try { pid = parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10); } catch {}
        if (pid && alive(pid)) continue;
        const npid = launch('three-watch.mjs', WATCH_LOG, {
            THREE_PROJECT: 'three/' + id,
            THREE_GAME_ID: id,
            GODOT_WEB_ROOT: WEB_ROOT,
        });
        started.push('three-watch:' + id + ':' + npid);
    }
    // Screenshot tooling (scripts/godot-shot.mjs) needs a virtual display.
    if (!xvfbAlive() && fs.existsSync('/usr/bin/Xvfb')) {
        try { fs.unlinkSync('/tmp/.X99-lock'); } catch {}
        try { fs.unlinkSync('/tmp/.X11-unix/X99'); } catch {}
        const xout = fs.openSync(WATCH_LOG, 'a');
        const x = spawn('/usr/bin/Xvfb',
            [':99', '-screen', '0', '1280x720x24', '-nolisten', 'tcp'],
            { detached: true, stdio: ['ignore', xout, xout] });
        x.unref();
        fs.closeSync(xout);
        started.push('xvfb:' + x.pid);
    }
    if (started.length) {
        fs.appendFileSync(GUARD_LOG,
            new Date().toISOString() + ' ' + started.join(' ') + '\n');
    }
})();
