#!/usr/bin/env node
/** PC 侧准备 Teralite：把 Godot 3.6.1 HTML5 导出产物落到 three/teralite/。
 *
 *    node scripts/stage-teralite.mjs [--export]
 *
 * 上游 [NonGMOTrash/teralite](https://github.com/NonGMOTrash/teralite) 是 Godot 3.6.1 工程
 * （GPL-3.0），自带 HTML5 导出预设，但设备侧出包链只支持 Godot 4.3。因此由 PC 侧：
 *   1) 下载 Godot 3.6.1 win64 编辑器 + export_templates.tpz，模板放到
 *      %APPDATA%/Godot/templates/3.6.1.stable/，先 --editor --quit 生成 .import 缓存；
 *   2) --no-window --export HTML5 出静态包到 dl/teralite/web/；
 *   3) 本脚本把产物复制到 three/teralite/ 并注入触屏层。
 * 产物是 Godot 3 自己的 index.js/wasm/pck；universe-serve.mjs 的 _engine 别名只在
 * 游戏目录里没有同名文件时生效，所以这些文件必须全部部署，不能被改名或抽走。
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DL = path.join(REPO_ROOT, 'dl', 'teralite');
const WEB = fs.existsSync(path.join(DL, 'web')) ? path.join(DL, 'web') : null;
const PROJECT = path.join(REPO_ROOT, 'three', 'teralite');
const EDITOR = path.join(DL, 'editor', 'Godot_v3.6.1-stable_win64.exe');
const UPDATE = process.argv.includes('--export');

if (UPDATE) {
    if (!fs.existsSync(EDITOR)) throw new Error('缺少 Godot 3.6.1 编辑器: ' + EDITOR);
    if (!fs.existsSync(path.join(DL, 'upstream', 'teralite-main', 'project.godot')))
        throw new Error('缺少上游源码，先解压 dl/teralite/upstream.tar.gz');
    fs.mkdirSync(WEB || path.join(DL, 'web'), { recursive: true });
    execFileSync(EDITOR, ['--no-window', '--path', path.join(DL, 'upstream', 'teralite-main'),
        '--editor', '--quit'], { stdio: 'inherit' });
    execFileSync(EDITOR, ['--no-window', '--path', path.join(DL, 'upstream', 'teralite-main'),
        '--export', 'HTML5', path.join(DL, 'web', 'index.html')], { stdio: 'inherit' });
}
if (!WEB || !fs.existsSync(path.join(WEB, 'index.wasm')))
    throw new Error('缺少 HTML5 导出产物，先跑 --export（或把产物放到 dl/teralite/web/）');

fs.mkdirSync(PROJECT, { recursive: true });
let n = 0;
for (const e of fs.readdirSync(WEB, { withFileTypes: true })) {
    if (!e.isFile()) continue;
    fs.copyFileSync(path.join(WEB, e.name), path.join(PROJECT, e.name));
    n++;
}
const HTML = path.join(PROJECT, 'index.html');
let s = fs.readFileSync(HTML, 'utf8');
s = s.replace("user-scalable=no", "user-scalable=no,viewport-fit=cover");
if (!s.includes('touch.js')) s = s.replace('</body>', "  <script src='touch.js'></script>\n</body>");
fs.writeFileSync(HTML, s);
fs.copyFileSync(path.join(DL, 'upstream', 'teralite-main', 'readme.html'),
    path.join(PROJECT, 'UPSTREAM-CREDITS.html'));
console.log('staged', n, 'file(s) -> three/teralite/');
