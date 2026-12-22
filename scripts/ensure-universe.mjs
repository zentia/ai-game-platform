#!/usr/bin/env node
/** Idempotent guard: keep the Universe preview service (18082) and the
 *  auto-build watcher alive across CLI/App restarts. Called from the
 *  SessionStart hook in /root/.codebuddy/settings.json; safe to run anytime.
 *
 *  Children are spawned detached so they do not die with the CLI session's
 *  Bash background tasks (which is what killed the preview on App restart).
 */
import { spawn } from 'node:child_process';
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

(async () => {
    const started = [];
    fs.mkdirSync(WEB_ROOT, { recursive: true });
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
    for (const id of ids) {
        const pidFile = path.join(PID_DIR, '.universe-watch-' + id + '.pid');
        let pid = 0;
        try { pid = parseInt(fs.readFileSync(pidFile, 'utf8').trim(), 10); } catch {}
        if (pid && alive(pid)) continue;
        const npid = launch('godot-watch.mjs', WATCH_LOG, {
            GODOT_PROJECT: 'godot/' + id,
            GODOT_GAME_ID: id,
            GODOT_WEB_ROOT: WEB_ROOT,
        });
        started.push('watch:' + id + ':' + npid);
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
