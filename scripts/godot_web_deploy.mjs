#!/usr/bin/env node
/** 设备侧：把最近一次成功的 Godot Web 导出 artifact 下载解压到静态服务目录。
 *
 *  只用 Node 22 内置模块（proot 自带，设备上没有 unzip / curl）。
 *    node scripts/godot_web_deploy.mjs [--game universe] [--dir /sdcard/Download/DSH-Go/godot-web] [--port 18082] [--serve]
 *  输出 JSON 状态，便于 AI / MCP 消费；不改 APK 构建。
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.ZENGINE_REPO || 'zentia/ai-game-platform';
const WORKFLOW = process.env.ZENGINE_WORKFLOW || 'build_godot_web.yml';
const API = 'https://api.github.com';

function readToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  for (const p of [path.join(REPO_ROOT, '.github-token'), '/sdcard/Download/.github-token']) {
    try {
      const t = fs.readFileSync(p, 'utf8').trim();
      if (t) return t;
    } catch { /* 没有就继续 */ }
  }
  return null;
}

function api(token, url) {
  return fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'workbuddy-godot-deploy',
    },
    signal: AbortSignal.timeout(30000),
  });
}

/** 解析 zip 中央目录并解压（store / deflate），避免依赖系统 unzip */
export function unzip(buf, dest) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('zip EOCD not found');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const files = [];
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('bad zip central directory');
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen);
    const dataOff = localOff + 30 + buf.readUInt16LE(localOff + 26) + buf.readUInt16LE(localOff + 28);
    const data = buf.subarray(dataOff, dataOff + compSize);
    const out = method === 0 ? data : method === 8 ? zlib.inflateRawSync(data) : null;
    if (out) {
      const p = path.join(dest, name);
      if (!p.startsWith(dest + path.sep)) continue;
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, out);
      files.push({ name, size: out.length });
    }
    off += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

async function probe(port) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(1500) });
    await r.body.cancel();
    return r.status;
  } catch {
    return null;
  }
}

const ENGINE_FILES = new Set([
  'index.js', 'index.wasm', 'index.audio.worklet.js', 'index.audio.position.worklet.js',
  'index.png', 'index.icon.png', 'index.apple-touch-icon.png',
]);
const SNIPPET = `<script>/* auto-reload */
(function(){var v=null;function check(){fetch('__build?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){t=t.trim();if(!t)return;if(v===null){v=t;return}if(t!==v)location.reload()}).catch(function(){})}setInterval(check,1500);document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});window.addEventListener('focus',check);check()})();
</script>
`;

export async function runDeploy({
  dir = '/sdcard/Download/DSH-Go/godot-web',
  game = process.env.GODOT_GAME_ID || 'universe',
  port = 18082,
  serve = false,
  runId = 0,
  engineInGameDir = false,
  token = readToken(),
} = {}) {
  const result = { status: 'ok', repo: REPO, workflow: WORKFLOW, dir, game, port };
  if (!token) {
    return { ...result, status: 'failed', error: 'GITHUB_TOKEN 未配置（环境变量或 /sdcard/Download/.github-token）' };
  }
  try {
    if (runId) {
      // CI 循环知道确切 run，避免「最近成功 run」拿到别的工程的产物。
      const rr = await api(token, `${API}/repos/${REPO}/actions/runs/${runId}`);
      const rj = await rr.json();
      if (rj.status !== 'completed' || rj.conclusion !== 'success') {
        throw new Error(`run ${runId} ${rj.status} ${rj.conclusion || ''}`);
      }
      result.run = runId;
    } else {
      const runs = await api(token, `${API}/repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=10`);
      const rj = await runs.json();
      const run = (rj.workflow_runs || []).find((x) => x.status === 'completed' && x.conclusion === 'success');
      if (!run) throw new Error('没有成功的导出 run');
      result.run = run.id;
    }

    const arts = await api(token, `${API}/repos/${REPO}/actions/runs/${result.run}/artifacts`);
    const aj = await arts.json();
    const art = (aj.artifacts || []).find((a) => a.name.startsWith('universe-web-') && !a.expired);
    if (!art) throw new Error('没有可用的导出 artifact');
    result.artifact = art.name;

    const dl = await api(token, art.archive_download_url);
    if (dl.status !== 200) throw new Error('artifact 下载失败 HTTP ' + dl.status);
    const buf = Buffer.from(await dl.arrayBuffer());
    fs.mkdirSync(dir, { recursive: true });
    const stage = path.join(dir, '.stage-' + game);
    fs.rmSync(stage, { recursive: true, force: true });
    fs.mkdirSync(stage, { recursive: true });
    result.files = unzip(buf, stage);
    result.bytes = buf.length;

    const gameDir = path.join(dir, game);
    const engineDir = path.join(dir, '_engine');
    fs.mkdirSync(gameDir, { recursive: true });
    fs.mkdirSync(engineDir, { recursive: true });
    for (const f of fs.readdirSync(stage)) {
      const src = path.join(stage, f);
      if (!fs.statSync(src).isFile()) continue;
      // 走 CI 的 4.7 产物不能与设备侧 4.3 共享 _engine/（文件已存在会被 watch 跳过），
      // 放在游戏目录内；服务会优先命中游戏目录，找不到才别名到 _engine/。
      const isEngine = ENGINE_FILES.has(f);
      fs.copyFileSync(src,
        isEngine && !engineInGameDir ? path.join(engineDir, f) : path.join(gameDir, f));
    }
    fs.rmSync(stage, { recursive: true, force: true });
    const htmlPath = path.join(gameDir, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    if (!html.includes('auto-reload')) {
      fs.writeFileSync(htmlPath, html.replace('</body>', SNIPPET + '</body>'));
    }
    fs.writeFileSync(path.join(gameDir, '__build'), String(Date.now()));
    result.gameDir = gameDir;

    let s = await probe(port);
    if (s === null && serve) {
      const child = spawn(process.execPath,
        [path.join(REPO_ROOT, 'scripts', 'universe-serve.mjs'), '--dir', dir, '--port', String(port)],
        { cwd: REPO_ROOT, detached: true, stdio: 'ignore' });
      child.unref();
      for (let i = 0; i < 10; i++) {
        await new Promise((r) => setTimeout(r, 300));
        if (await probe(port)) break;
      }
      s = await probe(port);
      result.started = s !== null;
    }
    result.server = s === null ? 'stopped' : 'running';
    result.url = `http://127.0.0.1:${port}/`;
    if (s === null) result.hint = 'node scripts/godot_web_serve.mjs';
  } catch (e) {
    result.status = 'failed';
    result.error = String(e);
  }
  return result;
}

function main() {
  const args = process.argv.slice(2);
  const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
  runDeploy({
    dir: path.resolve(get('--dir', '/sdcard/Download/DSH-Go/godot-web')),
    game: get('--game', process.env.GODOT_GAME_ID || 'universe'),
    port: parseInt(get('--port', '18082'), 10),
    serve: args.includes('--serve'),
  })
    .then((r) => {
      console.log(JSON.stringify(r, null, 2));
      if (r.status !== 'ok') process.exit(1);
    });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) main();
