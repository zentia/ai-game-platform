#!/usr/bin/env node
/** 设备侧「CI 出包」闭环：源码变更 -> 派发 CI -> 轮询 -> 部署 4.7 产物 -> 页面自动刷新。
 *
 *  设备的 proot 里官方 4.7/4.8 arm64 编辑器做 Web 导出会崩，故这些游戏不走本地 watch，
 *  改由云端 x86_64 4.7.2 导出；其余游戏仍由 godot-watch.mjs 用 4.3 本地导出。
 *  两者写不同游戏目录，且 CI 产物的引擎文件放游戏目录内，不覆盖 _engine/ 的 4.3 引擎。
 *
 *  只用 Node 22 内置模块。状态/日志在 /root/workspace/，可由服务的 /__sync 观测。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { runDeploy, REPO_ROOT } from './godot_web_deploy.mjs';

const GAMES = (process.env.GODOT_CI_GAMES || 'afpc').split(',').filter(Boolean);
const WEB_ROOT = process.env.GODOT_WEB_ROOT || '/root/workspace/godot-web';
const INTERVAL = parseInt(process.env.GODOT_CI_INTERVAL || '10000', 10);
const REPO = process.env.ZENGINE_REPO || 'zentia/ai-game-platform';
const WORKFLOW = process.env.ZENGINE_WORKFLOW || 'build_godot_web.yml';
const API = 'https://api.github.com';
const LOG = '/root/workspace/.universe-ci.log';
const STATE = '/root/workspace/.universe-ci-state.json';
const PID = '/root/workspace/.universe-ci.pid';
const WATCH_EXT = new Set(['.gd', '.tscn', '.cfg', '.godot', '.json',
    '.glb', '.png', '.jpg', '.js', '.html']);
const SKIP_DIRS = new Set(['.godot']);

function log(s) {
    const line = new Date().toISOString() + ' ' + s;
    try { fs.appendFileSync(LOG, line + '\n'); } catch {}
    console.log(line);
}

function readToken() {
    if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
    for (const p of [path.join(REPO_ROOT, '.github-token'), '/sdcard/Download/.github-token']) {
        try { const t = fs.readFileSync(p, 'utf8').trim(); if (t) return t; } catch {}
    }
    return null;
}

async function api(url, opts = {}) {
    const r = await fetch(url, {
        ...opts,
        headers: {
            Authorization: `Bearer ${TOKEN}`,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'workbuddy-godot-ci-loop',
            ...(opts.headers || {}),
        },
        signal: AbortSignal.timeout(30000),
    });
    return r;
}

let TOKEN = readToken();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 内容哈希快照：Godot 重写文件但内容不变时不算变更（与 godot-watch.mjs 口径一致）。 */
function snapshot(dir) {
    const parts = [];
    function walk(d) {
        let entries;
        try { entries = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
        for (const e of entries) {
            if (e.isDirectory()) {
                if (!SKIP_DIRS.has(e.name)) walk(path.join(d, e.name));
                continue;
            }
            if (!WATCH_EXT.has(path.extname(e.name).toLowerCase())) continue;
            const p = path.join(d, e.name);
            try {
                const rel = path.relative(dir, p);
                parts.push(rel + ':' + crypto.createHash('sha1').update(fs.readFileSync(p)).digest('hex'));
            } catch {}
        }
    }
    walk(dir);
    return crypto.createHash('sha1').update(parts.sort().join('|')).digest('hex');
}

function readState() { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { return {}; } }
function saveState(s) { try { fs.writeFileSync(STATE, JSON.stringify(s)); } catch {} }

async function dispatch(project) {
    const t0 = Date.now() - 5000;
    const r = await api(`${API}/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ref: 'main', inputs: { project } }),
    });
    if (r.status !== 204) throw new Error('dispatch HTTP ' + r.status);
    for (let i = 0; i < 30; i++) {
        await sleep(3000);
        const runs = await api(`${API}/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=10`);
        const j = await runs.json();
        const run = (j.workflow_runs || []).find((x) =>
            x.event === 'workflow_dispatch' && new Date(x.created_at).getTime() >= t0);
        if (run) return run.id;
    }
    throw new Error('dispatch 后找不到新 run');
}

async function waitRun(runId) {
    for (let i = 0; i < 120; i++) {
        const r = await api(`${API}/repos/${REPO}/actions/runs/${runId}`);
        const j = await r.json();
        if (j.status === 'completed') {
            if (j.conclusion !== 'success') throw new Error(`run ${runId} ${j.conclusion}`);
            return;
        }
        await sleep(5000);
    }
    throw new Error('run 超时');
}

async function processGame(id, state) {
    const dir = path.join(REPO_ROOT, 'godot', id);
    if (!fs.existsSync(path.join(dir, 'project.godot'))) return;
    const hash = snapshot(dir);
    const st = state[id] || {};
    if (hash === st.hash) return;
    if (st.failAt && Date.now() - st.failAt < 60000) return; // 失败退避，避免刷 CI
    log(`CHANGE ${id} -> dispatch godot/${id}`);
    try {
        const runId = await dispatch('godot/' + id);
        log(`RUN ${id} ${runId}`);
        await waitRun(runId);
        const r = await runDeploy({
            dir: WEB_ROOT, game: id, runId, engineInGameDir: true,
            serve: false, token: TOKEN,
        });
        if (r.status !== 'ok') throw new Error(r.error || 'deploy failed');
        state[id] = { hash, runId, at: Date.now() };
        saveState(state);
        log(`DEPLOY OK ${id} run=${runId} files=${(r.files || []).length}`);
    } catch (e) {
        state[id] = { hash: st.hash || '', failAt: Date.now(), error: String(e).slice(0, 200) };
        saveState(state);
        log(`FAILED ${id} ${e}`);
    }
}

async function loop() {
    if (busy) return;
    busy = true;
    // token 可能由服务的 /__token 端点稍后写入，每轮重读一次。
    TOKEN = readToken() || TOKEN;
    const state = readState();
    for (const id of GAMES) {
        try { await processGame(id, state); } catch (e) { log(`LOOP ERROR ${id} ${e}`); }
    }
    busy = false;
}

let busy = false;
fs.writeFileSync(PID, String(process.pid));
process.on('exit', () => { try { fs.unlinkSync(PID); } catch {} });
if (!TOKEN) log('WARN 没有 GitHub token，CI 闭环无法工作');
log(`ci-loop start games=${GAMES.join(',')} interval=${INTERVAL}ms`);
loop();
setInterval(loop, INTERVAL);
