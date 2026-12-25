#!/usr/bin/env node
/** 把 three/<id>/native/ 下的 Godot 4.3 工程导出成 <id>/native.pck。
 *
 *    node scripts/export-native-pck.mjs             # 导出全部
 *    node scripts/export-native-pck.mjs --only=walking-block
 *
 *  产物由 three-watch.mjs 自动部署到 godot-web/<id>/native.pck；App 看到
 *  meta.json 的 runtime=godot-vulkan 时会拉这个 pck 交给内嵌 Godot 引擎。
 *  --export-pack 只打包资源，不需要 Android/Web 导出模板。
 *  golden-temple 的源码仍在 godot/golden-temple/，沿用既有出包链，不在此列。
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const THREE_DIR = path.join(REPO_ROOT, 'three');
const BIN = process.env.GODOT_DEVICE_BIN || '/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64';
const only = process.argv.find(a => a.startsWith('--only='))?.slice(7).split(',').filter(Boolean);

if (!fs.existsSync(BIN)) {
    console.error('Godot 编辑器不存在：' + BIN + '（可设 GODOT_DEVICE_BIN）');
    process.exit(1);
}
const ids = fs.readdirSync(THREE_DIR, { withFileTypes: true })
    .filter(e => e.isDirectory() && fs.existsSync(path.join(THREE_DIR, e.name, 'native', 'project.godot')))
    .map(e => e.name)
    .filter(id => !only || only.includes(id));

let failed = 0;
for (const id of ids) {
    const project = path.join(THREE_DIR, id, 'native');
    const dest = path.join(THREE_DIR, id, 'native.pck');
    const tmp = path.join(os.tmpdir(), `wb-${id}-${process.pid}.pck`);
    try {
        const out = execFileSync(BIN, ['--headless', '--path', project, '--export-pack', 'Android', tmp],
            { encoding: 'utf8', stdio: 'pipe', timeout: 180000 });
        const buf = fs.readFileSync(tmp);
        if (buf.slice(0, 4).toString() !== 'GDPC') throw new Error('导出产物不是 pck：' + out.slice(-400));
        fs.copyFileSync(tmp, dest);
        console.log(id, '->', dest, buf.length + 'B');
    } catch (e) {
        failed++;
        console.error(id, 'FAILED', String(e.stderr || e).slice(-600));
    } finally {
        try { fs.unlinkSync(tmp); } catch {}
    }
}
console.log('exported', ids.length - failed, '/', ids.length);
if (failed) process.exit(1);
