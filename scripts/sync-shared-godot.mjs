#!/usr/bin/env node
/** 把 shared/godot/ 下的共享 GDScript 同步到各 Godot 工程根目录。
 *
 *  各工程是独立 res:// 根，无法跨工程 import，所以复制一份进每个工程并提交；
 *  shared/godot/ 是单一真源。改完基类跑一次本脚本即可，--check 用于 CI 校验。
 *    node scripts/sync-shared-godot.mjs [--check]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHARED = path.join(ROOT, 'shared', 'godot');
const TARGETS = ['afpc', 'cogito'];
const check = process.argv.includes('--check');

let changed = 0;
let drift = 0;
for (const id of TARGETS) {
    const dir = path.join(ROOT, 'godot', id);
    if (!fs.existsSync(path.join(dir, 'project.godot'))) {
        console.log('SKIP', id, '(no project.godot)');
        continue;
    }
    for (const f of fs.readdirSync(SHARED)) {
        if (!f.endsWith('.gd')) continue;
        const src = fs.readFileSync(path.join(SHARED, f));
        const dest = path.join(dir, f);
        const cur = fs.existsSync(dest) ? fs.readFileSync(dest) : null;
        if (cur && cur.equals(src)) continue;
        if (check) {
            console.log('DRIFT', id + '/' + f);
            drift++;
        } else {
            fs.writeFileSync(dest, src);
            console.log('SYNC', id + '/' + f);
            changed++;
        }
    }
}
if (check) {
    console.log(drift ? `shared scripts drifted in ${drift} files; run node scripts/sync-shared-godot.mjs` : 'shared scripts in sync');
    process.exit(drift ? 1 : 0);
}
console.log(changed ? `synced ${changed} files` : 'already in sync');
