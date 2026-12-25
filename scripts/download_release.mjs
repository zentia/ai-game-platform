#!/usr/bin/env node
/** 设备侧：获取最新 Release 的 APK 并分片下载（绕开 CDN 单连接限速）。
 *
 *  只用 Node 22 内置模块 + 仓库自带的 pdl.js；失败后重跑同一命令可断点续传。
 *    node scripts/download_release.mjs [--out /sdcard/Download/workbuddy.apk] [--conn 16] [--tag v2.6.3]
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.ZENGINE_REPO || 'zentia/ai-game-platform';

async function findAsset(tag) {
  const url = tag
    ? `https://api.github.com/repos/${REPO}/releases/tags/${tag}`
    : `https://api.github.com/repos/${REPO}/releases/latest`;
  const r = await fetch(url, {
    headers: { 'User-Agent': 'workbuddy-godot', Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error('查询 Release 失败 HTTP ' + r.status);
  const j = await r.json();
  const a = (j.assets || []).find((x) => x.name === 'workbuddy.apk');
  if (!a) throw new Error('Release 里没有 workbuddy.apk');
  return {
    tag: j.tag_name, url: a.browser_download_url, size: a.size,
    apiUrl: `https://api.github.com/repos/${REPO}/releases/assets/${a.id}`,
  };
}

const args = process.argv.slice(2);
const get = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const out = path.resolve(get('--out', '/sdcard/Download/workbuddy.apk'));
const conn = parseInt(get('--conn', '16'), 10);

(async () => {
  let a;
  try {
    a = await findAsset(get('--tag', null));
  } catch (e) {
    console.log(JSON.stringify({ status: 'failed', error: String(e) }, null, 2));
    process.exit(1);
  }
  // github.com 的 release CDN 常被阻断；api.github.com 可达时改用带鉴权的
  // /releases/assets/<id> 端点（Accept: application/octet-stream 返回二进制，支持 Range）。
  let token = '';
  try { token = fs.readFileSync(path.join(REPO_ROOT, '.github-token'), 'utf8').trim(); } catch {}
  const useApi = token !== '' && !process.env.WB_NO_API_ASSET;
  const dlUrl = useApi ? a.apiUrl : a.url;
  if (useApi) console.log(`走 api.github.com release asset 端点（CDN 不稳定）`);
  const env = { ...process.env };
  if (useApi) {
    env.PDL_AUTH = 'Bearer ' + token;
    env.PDL_ACCEPT = 'application/octet-stream';
  }
  const child = spawn(process.execPath,
    [path.join(REPO_ROOT, 'pdl.js'), dlUrl, out, String(conn)],
    { cwd: REPO_ROOT, stdio: 'inherit', env });
  child.on('exit', (code) => {
    // pdl.js 在目标不可覆盖时会把产物保留为 <out>.assembling；汇报真实路径。
    let finalOut = out;
    const stage = out + '.assembling';
    if (fs.existsSync(stage) && (!fs.existsSync(out) || fs.statSync(out).size !== a.size)) {
      finalOut = stage;
    }
    console.log(JSON.stringify({
      status: code === 0 ? 'ok' : 'failed', ...a, source: dlUrl, out, finalOut, conn, exitCode: code,
    }, null, 2));
    process.exit(code === 0 ? 0 : 1);
  });
})();
