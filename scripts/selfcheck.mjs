#!/usr/bin/env node
/** 设备侧「自己拿反馈」：把平台状态、真实渲染截图、注入输入、构建日志合成一份结构化 JSON。
 *
 *  只用 Node 内置模块，给 WorkBuddy CLI / MCP 调用；不需要人喂截图或坐标。
 *    node scripts/selfcheck.mjs --probe
 *    node scripts/selfcheck.mjs --project cogito --frames 30 --click 640,360
 *    node scripts/selfcheck.mjs --project pong --frames 60 --log 40
 *
 *  返回 {status, platform, shot, errors, logs}，status=failed 时带 reason，AI 可据此自行修正。
 *  截图帧用纯 Node 解码 PNG（scripts/png-pixels.mjs）算亮度/纯色块/帧间差，
 *  shot.pixels 给出黑屏、大片纯色遮挡、画面卡死的结构化判定，不需要视觉模型。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeFrames } from './png-pixels.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const project = get('--project', '');
const frames = get('--frames', '30');
const click = get('--click', '');
const key = get('--key', '');
const wheelIn = get('--wheel-in', '0');
const logLines = parseInt(get('--log', '20'), 10);
const wantProbe = args.includes('--probe') || args.length === 0;

const result = { status: 'ok', errors: [], logs: [] };

async function probe() {
    const out = { url: 'http://127.0.0.1:18082/__games' };
    try {
        const r = await fetch(out.url, { signal: AbortSignal.timeout(2500) });
        out.http = r.status;
        const j = JSON.parse(await r.text());
        out.games = (j.games || []).map((g) => ({ id: g.id, name: g.name, build: g.build }));
    } catch (e) {
        out.http = 0;
        out.error = String(e);
        result.errors.push('平台服务不可用（先跑 node scripts/ensure-universe.mjs）');
        result.status = 'failed';
    }
    try {
        const r = await fetch('http://127.0.0.1:18082/__sync', { signal: AbortSignal.timeout(2500) });
        out.sync = await r.json();
    } catch { /* 服务是旧版，没有同步端点 */ }
    return out;
}

function tailLog() {
    const files = [
        '/root/workspace/.universe-watch.log',
        '/root/workspace/.universe-guard.log',
    ];
    for (const f of files) {
        try {
            const lines = fs.readFileSync(f, 'utf8').trim().split('\n').slice(-logLines);
            if (lines.length) result.logs.push({ file: f, lines });
        } catch { /* 日志还没生成 */ }
    }
}

function runShot() {
    return new Promise((resolve) => {
        const argv = [path.join(REPO_ROOT, 'scripts', 'godot-shot.mjs')];
        if (project) argv.push('--project', 'godot/' + project);
        argv.push('--frames', frames);
        if (click) argv.push('--click', click);
        if (key) argv.push('--key', key);
        if (wheelIn !== '0') argv.push('--wheel-in', wheelIn);
        const outDir = '/root/workspace/shots/selfcheck-' + (project || 'universe');
        argv.push('--out', outDir);
        const c = spawn(process.execPath, argv, { cwd: REPO_ROOT });
        let log = '';
        c.stdout.on('data', (d) => log += d);
        c.stderr.on('data', (d) => log += d);
        c.on('exit', (code) => {
            let shots = [];
            try {
                shots = fs.readdirSync(outDir).filter((f) => /^frame\d+\.png$/.test(f)).sort();
            } catch {}
            const engineErrors = log.split('\n')
                .filter((l) => /ERROR|SCRIPT ERROR|Parse Error|Failed|not compiling/i.test(l))
                .slice(-15);
            if (engineErrors.length) result.errors.push(...engineErrors);
            const shot = {
                project: project || 'universe',
                exit: code,
                frames: shots.length,
                dir: outDir,
                lastFrame: shots.length ? path.join(outDir, shots[shots.length - 1]) : null,
                click: click || null,
                key: key || null,
                wheelIn: wheelIn,
                logTail: log.trim().split('\n').slice(-12),
            };
            if (code !== 0 || shots.length === 0) {
                result.status = 'failed';
                result.reason = '截图未产出；检查 Xvfb :99（ensure-universe.mjs 会自愈）与工程路径';
            } else {
                shot.pixels = analyzeFrames(outDir, shots);
                if (shot.pixels.issues.length) {
                    result.errors.push(...shot.pixels.issues.map((s) => '画面: ' + s));
                }
                if (shot.pixels.verdict !== 'ok' && shot.pixels.verdict !== 'static') {
                    result.status = 'failed';
                    result.reason = '画面指标异常：' + shot.pixels.issues.join('；');
                }
            }
            resolve(shot);
        });
    });
}

if (wantProbe) result.platform = await probe();
tailLog();
if (args.some((a) => ['--project', '--frames', '--click', '--key', '--wheel-in'].includes(a))) {
    const game = path.join(REPO_ROOT, 'godot', project || 'universe');
    if (!fs.existsSync(path.join(game, 'project.godot'))) {
        result.status = 'failed';
        result.reason = '工程不存在：godot/' + (project || 'universe');
    } else {
        result.shot = await runShot();
    }
}
console.log(JSON.stringify(result, null, 2));
