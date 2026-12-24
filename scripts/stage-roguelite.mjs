#!/usr/bin/env node
/** PC 侧准备 Roguelite 素材：从 vorlac/godot-roguelite 取 5 张 Kenney CC0 俯视精灵。
 *
 *    node scripts/stage-roguelite.mjs [--update]
 *
 * 上游是 Godot 4.5 GDExtension C++ 原型，无法直接导出 Web；本仓库只用其 CC0 素材，
 * 玩法由 godot/roguelite/main.gd 用 GDScript 重写（见该目录 CREDITS.md）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ART = path.join(REPO_ROOT, 'godot', 'roguelite', 'art');
const BASE = 'https://raw.githubusercontent.com/vorlac/godot-roguelite/main/project/assets/art/';
const FILES = [
    ['topdown/shooter/survivor_1/survivor1_gun.png', 'player.png'],
    ['topdown/shooter/zombie_1/zoimbie1_stand.png', 'zombie.png'],
    ['topdown/shooter/robot_1/robot1_gun.png', 'robot.png'],
    ['topdown/shooter/man_blue/manblue_gun.png', 'survivor.png'],
    ['topdown/shooter/tiles/tile_01.png', 'tile.png'],
];
const UPDATE = process.argv.includes('--update');

fs.mkdirSync(ART, { recursive: true });
for (const [src, name] of FILES) {
    const dest = path.join(ART, name);
    if (!UPDATE && fs.existsSync(dest) && fs.statSync(dest).size > 0) continue;
    const r = await fetch(BASE + src, { signal: AbortSignal.timeout(60000) });
    if (!r.ok) throw new Error(src + ' HTTP ' + r.status);
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    console.log('staged', name);
}
