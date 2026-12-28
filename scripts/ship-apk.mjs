#!/usr/bin/env node
/** PC 侧出包闭环：触发 release.yml -> 等 run 成功 -> 下 workbuddy.apk -> adb 安装并启动。
 *
 *    node scripts/ship-apk.mjs --tag v2.6.124      # 推荐：在 origin/main 尖端打 tag 并出包安装
 *    node scripts/ship-apk.mjs --no-trigger        # CI 已手动触发 / 已打 v* tag，只等结果
 *    node scripts/ship-apk.mjs                     # workflow_dispatch（只构建，不发布 Release，见下）
 *    node scripts/ship-apk.mjs --no-install        # 只出包下载，不装到设备
 *    node scripts/ship-apk.mjs --install-only --out build/workbuddy.apk
 *    node scripts/ship-apk.mjs --ref main --serial <设备号> --timeout 3600
 *
 * token 只从 GITHUB_TOKEN / .github-token / ~/.github-token / /sdcard/Download/.github-token
 * 读（与 scripts/ai_loop.mjs 一致，绝不入库、不出现在命令行参数里），需要 actions: write。
 * 下载复用仓库的 pdl.js 分片断点续传；adb 用 PATH 里的 adb，或用 ADB 指定路径。
 *
 * release.yml 的 softprops/action-gh-release 要求 github.ref 是 tag：
 * workflow_dispatch 在 main 上跑会报 "GitHub Releases requires a tag"（APK 造出来但发不出），
 * 所以只有 --tag 或用户自己打 v* tag 才能走通完整闭环；默认 dispatch 只用于验证构建链。
 * --tag 会在 origin/main 尖端建 annotated tag 并 push（需 PAT 的 contents + workflows 写权限）。
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.ZENGINE_REPO || 'zentia/ai-game-platform';
const WORKFLOW = 'release.yml';
const ADB = process.env.ADB || 'adb';
const API = 'https://api.github.com';

const args = process.argv.slice(2);
const has = (n) => args.includes(n);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const OUT = path.resolve(get('--out', path.join(ROOT, 'build', 'workbuddy.apk')));
const CONN = parseInt(get('--conn', '16'), 10);
const REF = get('--ref', 'main');
const SERIAL = get('--serial', '');
const TIMEOUT_MS = parseInt(get('--timeout', '3600'), 10) * 1000;
const INSTALL_ONLY = has('--install-only');
const TAG = get('--tag', '');
const TRIGGER = !has('--no-trigger') && !TAG;
const INSTALL = !has('--no-install');
const ALLOW_STALE = has('--allow-stale');

let TOKEN = '';
function readToken() {
    if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN.trim();
    const candidates = [
        path.join(ROOT, '.github-token'),
        path.join(ROOT, 'local', '.github-token'),
        path.join(os.homedir(), '.github-token'),
        '/sdcard/Download/.github-token',
    ];
    for (const p of candidates) {
        try { const t = fs.readFileSync(p, 'utf8').trim(); if (t) return t; } catch {}
    }
    return '';
}

const log = (s) => console.log('[ship-apk] ' + s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function deadline(dead, what) {
    if (Date.now() > dead) throw new Error(`等待超时（${what}），可用 --timeout 加长`);
}

async function gh(p, { method = 'GET', body } = {}) {
    const r = await fetch(API + p, {
        method,
        headers: {
            Authorization: 'Bearer ' + TOKEN,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'ship-apk',
            ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(20000),
    });
    if (!r.ok) throw new Error(`${method} ${p} -> HTTP ${r.status} ${(await r.text()).slice(0, 300)}`);
    return r.status === 204 ? null : r.json();
}

function run(cmd, argv, opts = {}) {
    return new Promise((resolve, reject) => {
        execFile(cmd, argv, { cwd: ROOT, windowsHide: true, ...opts }, (err, stdout, stderr) => {
            if (err) reject(new Error(`${cmd} ${argv[0]} 失败(exit ${err.code}): ${String(stderr || stdout).slice(-600)}`));
            else resolve(String(stdout || '').trim());
        });
    });
}

async function adb(argv) { return run(ADB, SERIAL ? ['-s', SERIAL, ...argv] : argv); }

async function installAndVerify(apk) {
    log('adb install -r ' + apk);
    log(await adb(['install', '-r', apk]));
    log(await adb(['shell', 'am', 'start', '-n', 'io.dsh.workbuddy/.MainActivity']));
    const p = await adb(['shell', 'pm', 'path', 'io.dsh.workbuddy']);
    if (!p.includes('package:')) throw new Error('安装后找不到 io.dsh.workbuddy');
    log('已安装: ' + p);
    return p;
}

/** 按资产更新时间找本次构建的 workbuddy.apk，不依赖 release 的 tag 名：
 *  workflow_dispatch 在分支上跑时 softprops/action-gh-release 可能把资产挂到分支名 tag。 */
async function findAsset(since) {
    const rels = await gh(`/repos/${REPO}/releases?per_page=20`);
    let best = null;
    for (const rel of rels) {
        for (const a of rel.assets || []) {
            if (a.name !== 'workbuddy.apk') continue;
            const t = Date.parse(a.updated_at || a.created_at || 0);
            if (!best || t > best.t) {
                best = { id: a.id, size: a.size, tag: rel.tag_name, updated: a.updated_at, t };
            }
        }
    }
    if (!best) throw new Error('所有 Release 里都没有 workbuddy.apk');
    if (!ALLOW_STALE && best.t < since - 120000) {
        throw new Error(`Release 资产没随本次构建更新（最新 ${best.updated} @ ${best.tag}）；`
            + '用 --no-trigger 等手动触发的 run，或 --allow-stale 强制装现有包');
    }
    return best;
}

async function download(a) {
    const url = `${API}/repos/${REPO}/releases/assets/${a.id}`;
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    log(`下载 workbuddy.apk (${(a.size / 1048576).toFixed(1)} MB, ${CONN} 分片) @ ${a.tag}`);
    await run(process.execPath,
        [path.join(ROOT, 'pdl.js'), url, OUT, String(CONN)],
        { env: { ...process.env, PDL_AUTH: 'Bearer ' + TOKEN, PDL_ACCEPT: 'application/octet-stream' },
          stdio: 'inherit', timeout: 30 * 60 * 1000 });
    // Android FUSE 覆盖失败时 pdl.js 会保留 <out>.assembling
    let apk = OUT;
    const stage = OUT + '.assembling';
    if (fs.existsSync(stage) && (!fs.existsSync(OUT) || fs.statSync(OUT).size !== a.size)) apk = stage;
    const size = fs.statSync(apk).size;
    if (size !== a.size) throw new Error(`大小校验失败 ${size}/${a.size}`);
    return apk;
}

/** 在 origin/main 尖端打 annotated tag 并 push：tag 触发的 release.yml 才能创建 Release。
 *  token 走 GIT_CONFIG_* 环境变量，不出现在命令行参数与日志里。 */
async function publishTag(tag) {
    const env = { ...process.env,
        GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'http.extraHeader',
        GIT_CONFIG_VALUE_0: 'Authorization: Basic '
            + Buffer.from('zentia:' + TOKEN).toString('base64') };
    await run('git', ['-c', 'credential.helper=', 'fetch', 'origin', 'main'], { env });
    await run('git', ['tag', '-a', tag, '-m', 'ship-apk: ' + tag, 'FETCH_HEAD'], { env });
    await run('git', ['-c', 'credential.helper=', 'push', 'origin', tag], { env });
    log('已推送 tag ' + tag + '（基于 origin/main 尖端），等 run 出现…');
}

async function main() {
    if (INSTALL_ONLY) {
        const p = await installAndVerify(OUT);
        return { status: 'ok', mode: 'install-only', apk: OUT, installed: p };
    }
    TOKEN = readToken();
    if (!TOKEN) throw new Error('缺 GitHub token：设置 GITHUB_TOKEN（actions: write）或写 '
        + path.join(ROOT, '.github-token') + '；本机匿名 API 会被 403 限流');
    const dead = Date.now() + TIMEOUT_MS;
    const started = Date.now();
    let run;
    if (TAG) {
        await publishTag(TAG);
        while (true) {
            deadline(dead, 'tag run 出现');
            const j = await gh(`/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=10`);
            run = (j.workflow_runs || []).find((x) => x.head_branch === TAG && x.event === 'push');
            if (run) break;
            await sleep(5000);
        }
    } else if (TRIGGER) {
        log('注意：workflow_dispatch 在分支上跑，softprops 会因缺 tag 发布失败；'
            + '要完整出包请用 --tag <v*>');
        const before = await gh(`/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=1`);
        const maxId = before.workflow_runs?.[0]?.id || 0;
        await gh(`/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`,
            { method: 'POST', body: { ref: REF } });
        log(`已触发 ${WORKFLOW} (ref=${REF})，等 run 出现…`);
        while (true) {
            deadline(dead, 'run 出现');
            const j = await gh(`/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=10`);
            run = (j.workflow_runs || []).find((x) => x.id > maxId);
            if (run) break;
            await sleep(5000);
        }
    } else {
        const j = await gh(`/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=1`);
        run = j.workflow_runs?.[0];
        if (!run) throw new Error('找不到 release.yml 的 run');
    }
    log(`run #${run.id} ${run.html_url}`);
    let last = '';
    while (true) {
        deadline(dead, 'CI 完成');
        const r = await gh(`/repos/${REPO}/actions/runs/${run.id}`);
        if (r.status !== last) { log('run status=' + r.status); last = r.status; }
        if (r.status === 'completed') {
            if (r.conclusion !== 'success') {
                throw new Error(`CI conclusion=${r.conclusion}，见 ${r.html_url}`);
            }
            break;
        }
        await sleep(15000);
    }
    // softprops/action-gh-release 在 run 结束后上传资产，给几次重试
    let a = null;
    for (let i = 0; i < 10; i++) {
        try { a = await findAsset(started); break; }
        catch (e) { if (i === 9) throw e; await sleep(5000); }
    }
    const apk = await download(a);
    const installed = INSTALL ? await installAndVerify(apk) : null;
    return { status: 'ok', runId: run.id, runUrl: run.html_url, tag: a.tag,
        assetUpdated: a.updated, apk, size: a.size, installed };
}

main().then((r) => {
    console.log(JSON.stringify(r, null, 2));
}).catch((e) => {
    console.error('[ship-apk] 失败: ' + String(e.message || e));
    console.log(JSON.stringify({ status: 'failed', error: String(e.message || e) }, null, 2));
    process.exitCode = 1;
});
