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
const WATCH_PID = '/root/workspace/.universe-watch.pid';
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

function launch(script, logPath) {
    const out = logPath ? fs.openSync(logPath, 'a') : 'ignore';
    const child = spawn(process.execPath, [path.join(REPO_ROOT, 'scripts', script)], {
        cwd: REPO_ROOT,
        detached: true,
        stdio: ['ignore', out, out],
    });
    child.unref();
    if (logPath) fs.closeSync(out);
    return child.pid;
}

(async () => {
    const started = [];
    if (!await portUp()) {
        const pid = launch('universe-serve.mjs', WATCH_LOG);
        started.push('serve:' + pid);
        for (let i = 0; i < 20; i++) {
            await sleep(200);
            if (await portUp()) break;
        }
    }
    let pid = 0;
    try { pid = parseInt(fs.readFileSync(WATCH_PID, 'utf8').trim(), 10); } catch {}
    if (!pid || !alive(pid)) {
        const npid = launch('godot-watch.mjs', WATCH_LOG);
        started.push('watch:' + npid);
    }
    // Screenshot tooling (scripts/godot-shot.mjs) needs a virtual display.
    if (!fs.existsSync('/tmp/.X11-unix/X99') && fs.existsSync('/usr/bin/Xvfb')) {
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
