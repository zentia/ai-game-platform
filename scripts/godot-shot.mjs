#!/usr/bin/env node
/** Godot 截图：Xvfb + Mesa llvmpipe 真实渲染，--write-movie 输出 PNG 帧序列。
 *
 *  node scripts/godot-shot.mjs [--out DIR] [--frames 90] [--fps 12] [--wheel-in 14]
 *
 *  --wheel-in N 用 xdotool 向窗口发 N 次滚轮上滚，可截到缩放过程。
 *  需要 Xvfb :99（Xvfb :99 -screen 0 1280x720x24）与 xdotool。
 */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';

import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GODOT = process.env.GODOT_BIN || '/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64';
const PROJECT = path.join(REPO_ROOT, 'godot', 'universe');
const args = process.argv.slice(2);
const get = (name, def) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : def;
};
const out = get('--out', '/root/workspace/shots');
const frames = get('--frames', '90');
const fps = get('--fps', '12');
const wheel = parseInt(get('--wheel-in', '0'), 10);
const wheelOut = parseInt(get('--wheel-out', '0'), 10);
const keys = get('--key', '').split(',').filter(Boolean);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const env = { ...process.env, DISPLAY: ':99' };

if (!fs.existsSync('/tmp/.X11-unix/X99')) {
    console.error('Xvfb :99 未运行：Xvfb :99 -screen 0 1280x720x24 -nolisten tcp');
    process.exit(1);
}
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) {
    if (/^frame\d+\.png$/.test(f)) fs.unlinkSync(`${out}/${f}`);
}

const godot = spawn(GODOT, [
    '--display-driver', 'x11', '--rendering-driver', 'opengl3',
    '--rendering-method', 'gl_compatibility', '--path', PROJECT,
    '--resolution', '1280x720', '--fixed-fps', fps,
    '--write-movie', `${out}/frame.png`, '--quit-after', frames,
], { env, stdio: ['ignore', 'pipe', 'pipe'] });
let log = '';
godot.stdout.on('data', (d) => log += d);
godot.stderr.on('data', (d) => log += d);

if (wheel > 0 || wheelOut > 0 || keys.length) {
    let win = '';
    for (let i = 0; i < 80; i++) {
        try {
            win = execFileSync('xdotool', ['search', '--onlyvisible', '--name', 'Universe|Wandering'], { env })
                .toString().trim().split('\n')[0];
        } catch { /* 窗口还没出现 */ }
        if (win) break;
        await sleep(250);
    }
    if (!win) console.error('未找到 Godot 窗口，跳过模拟输入');
    else {
        execFileSync('xdotool', ['mousemove', '640', '360'], { env });
        for (const k of keys) {
            execFileSync('xdotool', ['key', k], { env });
            await sleep(200);
        }
        for (let i = 0; i < wheel; i++) {
            execFileSync('xdotool', ['click', '4'], { env });
            await sleep(120);
        }
        for (let i = 0; i < wheelOut; i++) {
            execFileSync('xdotool', ['click', '5'], { env });
            await sleep(120);
        }
    }
}

await new Promise((r) => godot.on('exit', r));
const shots = fs.readdirSync(out).filter((f) => /^frame\d+\.png$/.test(f)).sort();
console.log(log.split('\n').filter((l) => /landing|Movie|Done|ERROR|SCRIPT/.test(l)).join('\n'));
console.log(`frames=${shots.length} last=${out}/${shots.at(-1)}`);
