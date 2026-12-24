#!/usr/bin/env node
/** 增量部署：bundle/ 是提交的文本产物；二进制素材按上游 raw 逐文件拉取到 dl/tidewater/assets/。
 *  Vite 把 public/ 原样复制进 dist/，所以 dist/<rel> 对应上游 public/<rel>。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(ROOT, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const ASSETS = path.join(REPO_ROOT, 'dl', 'tidewater', 'assets');
const RAW = 'https://raw.githubusercontent.com/dgreenheck/tidewater/main/';
const FILES = [
 {
  "rel": "audio/bail_click.ogg",
  "upstream": "public/audio/bail_click.ogg",
  "size": 13369
 },
 {
  "rel": "audio/big_splash.ogg",
  "upstream": "public/audio/big_splash.ogg",
  "size": 31718
 },
 {
  "rel": "audio/birds_dawn.ogg",
  "upstream": "public/audio/birds_dawn.ogg",
  "size": 378131
 },
 {
  "rel": "audio/bird_dove.ogg",
  "upstream": "public/audio/bird_dove.ogg",
  "size": 128894
 },
 {
  "rel": "audio/bird_forest.ogg",
  "upstream": "public/audio/bird_forest.ogg",
  "size": 159596
 },
 {
  "rel": "audio/boat_engine.ogg",
  "upstream": "public/audio/boat_engine.ogg",
  "size": 411828
 },
 {
  "rel": "audio/boat_lap.ogg",
  "upstream": "public/audio/boat_lap.ogg",
  "size": 293262
 },
 {
  "rel": "audio/boat_rush.ogg",
  "upstream": "public/audio/boat_rush.ogg",
  "size": 318170
 },
 {
  "rel": "audio/coins.ogg",
  "upstream": "public/audio/coins.ogg",
  "size": 15872
 },
 {
  "rel": "audio/crickets.ogg",
  "upstream": "public/audio/crickets.ogg",
  "size": 341489
 },
 {
  "rel": "audio/emerge.ogg",
  "upstream": "public/audio/emerge.ogg",
  "size": 9254
 },
 {
  "rel": "audio/fish_flop.ogg",
  "upstream": "public/audio/fish_flop.ogg",
  "size": 25121
 },
 {
  "rel": "audio/fish_splash.ogg",
  "upstream": "public/audio/fish_splash.ogg",
  "size": 38203
 },
 {
  "rel": "audio/gull.ogg",
  "upstream": "public/audio/gull.ogg",
  "size": 55921
 },
 {
  "rel": "audio/hull_slap.ogg",
  "upstream": "public/audio/hull_slap.ogg",
  "size": 27436
 },
 {
  "rel": "audio/line_out.ogg",
  "upstream": "public/audio/line_out.ogg",
  "size": 5795
 },
 {
  "rel": "audio/line_snap.ogg",
  "upstream": "public/audio/line_snap.ogg",
  "size": 20929
 },
 {
  "rel": "audio/line_strain.ogg",
  "upstream": "public/audio/line_strain.ogg",
  "size": 9264
 },
 {
  "rel": "audio/palms.ogg",
  "upstream": "public/audio/palms.ogg",
  "size": 357078
 },
 {
  "rel": "audio/pier_lap.ogg",
  "upstream": "public/audio/pier_lap.ogg",
  "size": 287231
 },
 {
  "rel": "audio/plop.ogg",
  "upstream": "public/audio/plop.ogg",
  "size": 11220
 },
 {
  "rel": "audio/reel_drag.ogg",
  "upstream": "public/audio/reel_drag.ogg",
  "size": 38165
 },
 {
  "rel": "audio/reel_wind.ogg",
  "upstream": "public/audio/reel_wind.ogg",
  "size": 70632
 },
 {
  "rel": "audio/rod_swish.ogg",
  "upstream": "public/audio/rod_swish.ogg",
  "size": 24086
 },
 {
  "rel": "audio/splash.ogg",
  "upstream": "public/audio/splash.ogg",
  "size": 63034
 },
 {
  "rel": "audio/step_grass.ogg",
  "upstream": "public/audio/step_grass.ogg",
  "size": 19268
 },
 {
  "rel": "audio/step_rock.ogg",
  "upstream": "public/audio/step_rock.ogg",
  "size": 21541
 },
 {
  "rel": "audio/step_sand.ogg",
  "upstream": "public/audio/step_sand.ogg",
  "size": 22902
 },
 {
  "rel": "audio/step_water.ogg",
  "upstream": "public/audio/step_water.ogg",
  "size": 37998
 },
 {
  "rel": "audio/step_wetsand.ogg",
  "upstream": "public/audio/step_wetsand.ogg",
  "size": 17584
 },
 {
  "rel": "audio/step_wood.ogg",
  "upstream": "public/audio/step_wood.ogg",
  "size": 22476
 },
 {
  "rel": "audio/submerge.ogg",
  "upstream": "public/audio/submerge.ogg",
  "size": 15989
 },
 {
  "rel": "audio/surf_backwash.ogg",
  "upstream": "public/audio/surf_backwash.ogg",
  "size": 108825
 },
 {
  "rel": "audio/surf_crash.ogg",
  "upstream": "public/audio/surf_crash.ogg",
  "size": 132426
 },
 {
  "rel": "audio/surf_far.ogg",
  "upstream": "public/audio/surf_far.ogg",
  "size": 365150
 },
 {
  "rel": "audio/surf_wash.ogg",
  "upstream": "public/audio/surf_wash.ogg",
  "size": 75291
 },
 {
  "rel": "audio/swim.ogg",
  "upstream": "public/audio/swim.ogg",
  "size": 29543
 },
 {
  "rel": "audio/tern.ogg",
  "upstream": "public/audio/tern.ogg",
  "size": 108719
 },
 {
  "rel": "audio/under_reef.ogg",
  "upstream": "public/audio/under_reef.ogg",
  "size": 412371
 },
 {
  "rel": "audio/uw_swim.ogg",
  "upstream": "public/audio/uw_swim.ogg",
  "size": 37646
 },
 {
  "rel": "audio/whale_blow.ogg",
  "upstream": "public/audio/whale_blow.ogg",
  "size": 37617
 },
 {
  "rel": "audio/whale_song.ogg",
  "upstream": "public/audio/whale_song.ogg",
  "size": 373991
 },
 {
  "rel": "audio/wind.ogg",
  "upstream": "public/audio/wind.ogg",
  "size": 415921
 },
 {
  "rel": "clouds/baseShape64.bin",
  "upstream": "public/clouds/baseShape64.bin",
  "size": 908287
 },
 {
  "rel": "clouds/blueNoise.bin",
  "upstream": "public/clouds/blueNoise.bin",
  "size": 4096
 },
 {
  "rel": "models/characters/joe.glb",
  "upstream": "public/models/characters/joe.glb",
  "size": 4743204
 },
 {
  "rel": "models/characters/marta.glb",
  "upstream": "public/models/characters/marta.glb",
  "size": 5507076
 },
 {
  "rel": "models/debris/dead_quiver_branch_01.glb",
  "upstream": "public/models/debris/dead_quiver_branch_01.glb",
  "size": 107568
 },
 {
  "rel": "models/debris/dead_quiver_branch_01_albedo.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_01_albedo.jpg",
  "size": 720703
 },
 {
  "rel": "models/debris/dead_quiver_branch_01_arm.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_01_arm.jpg",
  "size": 595028
 },
 {
  "rel": "models/debris/dead_quiver_branch_01_normal.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_01_normal.jpg",
  "size": 1023490
 },
 {
  "rel": "models/debris/dead_quiver_branch_02.glb",
  "upstream": "public/models/debris/dead_quiver_branch_02.glb",
  "size": 106644
 },
 {
  "rel": "models/debris/dead_quiver_branch_02_albedo.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_02_albedo.jpg",
  "size": 617273
 },
 {
  "rel": "models/debris/dead_quiver_branch_02_arm.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_02_arm.jpg",
  "size": 501350
 },
 {
  "rel": "models/debris/dead_quiver_branch_02_normal.jpg",
  "upstream": "public/models/debris/dead_quiver_branch_02_normal.jpg",
  "size": 737343
 },
 {
  "rel": "models/debris/dead_quiver_trunk.glb",
  "upstream": "public/models/debris/dead_quiver_trunk.glb",
  "size": 128644
 },
 {
  "rel": "models/debris/dead_quiver_trunk_albedo.jpg",
  "upstream": "public/models/debris/dead_quiver_trunk_albedo.jpg",
  "size": 768713
 },
 {
  "rel": "models/debris/dead_quiver_trunk_arm.jpg",
  "upstream": "public/models/debris/dead_quiver_trunk_arm.jpg",
  "size": 514214
 },
 {
  "rel": "models/debris/dead_quiver_trunk_normal.jpg",
  "upstream": "public/models/debris/dead_quiver_trunk_normal.jpg",
  "size": 573241
 },
 {
  "rel": "models/debris/lambis_shell.glb",
  "upstream": "public/models/debris/lambis_shell.glb",
  "size": 64276
 },
 {
  "rel": "models/debris/lambis_shell_albedo.jpg",
  "upstream": "public/models/debris/lambis_shell_albedo.jpg",
  "size": 785669
 },
 {
  "rel": "models/debris/lambis_shell_arm.jpg",
  "upstream": "public/models/debris/lambis_shell_arm.jpg",
  "size": 567463
 },
 {
  "rel": "models/debris/lambis_shell_normal.jpg",
  "upstream": "public/models/debris/lambis_shell_normal.jpg",
  "size": 582208
 },
 {
  "rel": "models/props/props.bin",
  "upstream": "public/models/props/props.bin",
  "size": 1988532
 },
 {
  "rel": "models/props/p_fishermans_hat_0_a.jpg",
  "upstream": "public/models/props/p_fishermans_hat_0_a.jpg",
  "size": 36296
 },
 {
  "rel": "models/props/p_fishermans_hat_0_n.jpg",
  "upstream": "public/models/props/p_fishermans_hat_0_n.jpg",
  "size": 71097
 },
 {
  "rel": "models/props/p_fishermans_hat_0_r.jpg",
  "upstream": "public/models/props/p_fishermans_hat_0_r.jpg",
  "size": 66174
 },
 {
  "rel": "models/props/p_fish_knife_0_a.jpg",
  "upstream": "public/models/props/p_fish_knife_0_a.jpg",
  "size": 62747
 },
 {
  "rel": "models/props/p_fish_knife_0_n.jpg",
  "upstream": "public/models/props/p_fish_knife_0_n.jpg",
  "size": 71662
 },
 {
  "rel": "models/props/p_fish_knife_0_r.jpg",
  "upstream": "public/models/props/p_fish_knife_0_r.jpg",
  "size": 98754
 },
 {
  "rel": "models/props/p_lifebuoy_0_a.jpg",
  "upstream": "public/models/props/p_lifebuoy_0_a.jpg",
  "size": 77135
 },
 {
  "rel": "models/props/p_lifebuoy_0_n.jpg",
  "upstream": "public/models/props/p_lifebuoy_0_n.jpg",
  "size": 90349
 },
 {
  "rel": "models/props/p_lifebuoy_0_r.jpg",
  "upstream": "public/models/props/p_lifebuoy_0_r.jpg",
  "size": 59734
 },
 {
  "rel": "models/props/p_life_jacket_0_a.jpg",
  "upstream": "public/models/props/p_life_jacket_0_a.jpg",
  "size": 51197
 },
 {
  "rel": "models/props/p_life_jacket_0_n.jpg",
  "upstream": "public/models/props/p_life_jacket_0_n.jpg",
  "size": 62218
 },
 {
  "rel": "models/props/p_life_jacket_0_r.jpg",
  "upstream": "public/models/props/p_life_jacket_0_r.jpg",
  "size": 69860
 },
 {
  "rel": "models/props/p_metal_jerrycan_green_0_a.jpg",
  "upstream": "public/models/props/p_metal_jerrycan_green_0_a.jpg",
  "size": 44244
 },
 {
  "rel": "models/props/p_metal_jerrycan_green_0_n.jpg",
  "upstream": "public/models/props/p_metal_jerrycan_green_0_n.jpg",
  "size": 73176
 },
 {
  "rel": "models/props/p_metal_jerrycan_green_0_r.jpg",
  "upstream": "public/models/props/p_metal_jerrycan_green_0_r.jpg",
  "size": 116307
 },
 {
  "rel": "models/props/p_metal_toolbox_0_a.jpg",
  "upstream": "public/models/props/p_metal_toolbox_0_a.jpg",
  "size": 44712
 },
 {
  "rel": "models/props/p_metal_toolbox_0_n.jpg",
  "upstream": "public/models/props/p_metal_toolbox_0_n.jpg",
  "size": 50139
 },
 {
  "rel": "models/props/p_metal_toolbox_0_r.jpg",
  "upstream": "public/models/props/p_metal_toolbox_0_r.jpg",
  "size": 96223
 },
 {
  "rel": "models/props/p_plastic_jerrycan_0_a.jpg",
  "upstream": "public/models/props/p_plastic_jerrycan_0_a.jpg",
  "size": 55495
 },
 {
  "rel": "models/props/p_plastic_jerrycan_0_n.jpg",
  "upstream": "public/models/props/p_plastic_jerrycan_0_n.jpg",
  "size": 51105
 },
 {
  "rel": "models/props/p_plastic_jerrycan_0_r.jpg",
  "upstream": "public/models/props/p_plastic_jerrycan_0_r.jpg",
  "size": 108159
 },
 {
  "rel": "models/props/p_WoodenTable_03_0_a.jpg",
  "upstream": "public/models/props/p_WoodenTable_03_0_a.jpg",
  "size": 48049
 },
 {
  "rel": "models/props/p_WoodenTable_03_0_n.jpg",
  "upstream": "public/models/props/p_WoodenTable_03_0_n.jpg",
  "size": 50552
 },
 {
  "rel": "models/props/p_WoodenTable_03_0_r.jpg",
  "upstream": "public/models/props/p_WoodenTable_03_0_r.jpg",
  "size": 76840
 },
 {
  "rel": "models/props/p_wooden_bucket_01_0_a.jpg",
  "upstream": "public/models/props/p_wooden_bucket_01_0_a.jpg",
  "size": 59261
 },
 {
  "rel": "models/props/p_wooden_bucket_01_0_n.jpg",
  "upstream": "public/models/props/p_wooden_bucket_01_0_n.jpg",
  "size": 58439
 },
 {
  "rel": "models/props/p_wooden_bucket_01_0_r.jpg",
  "upstream": "public/models/props/p_wooden_bucket_01_0_r.jpg",
  "size": 81071
 },
 {
  "rel": "models/props/p_wooden_crate_01_0_a.jpg",
  "upstream": "public/models/props/p_wooden_crate_01_0_a.jpg",
  "size": 59591
 },
 {
  "rel": "models/props/p_wooden_crate_01_0_n.jpg",
  "upstream": "public/models/props/p_wooden_crate_01_0_n.jpg",
  "size": 50512
 },
 {
  "rel": "models/props/p_wooden_crate_01_0_r.jpg",
  "upstream": "public/models/props/p_wooden_crate_01_0_r.jpg",
  "size": 75542
 },
 {
  "rel": "models/props/p_wooden_crate_02_0_a.jpg",
  "upstream": "public/models/props/p_wooden_crate_02_0_a.jpg",
  "size": 63008
 },
 {
  "rel": "models/props/p_wooden_crate_02_0_n.jpg",
  "upstream": "public/models/props/p_wooden_crate_02_0_n.jpg",
  "size": 49803
 },
 {
  "rel": "models/props/p_wooden_crate_02_0_r.jpg",
  "upstream": "public/models/props/p_wooden_crate_02_0_r.jpg",
  "size": 82037
 },
 {
  "rel": "models/props/p_wooden_cutting_board_0_a.jpg",
  "upstream": "public/models/props/p_wooden_cutting_board_0_a.jpg",
  "size": 67101
 },
 {
  "rel": "models/props/p_wooden_cutting_board_0_n.jpg",
  "upstream": "public/models/props/p_wooden_cutting_board_0_n.jpg",
  "size": 48647
 },
 {
  "rel": "models/props/p_wooden_cutting_board_0_r.jpg",
  "upstream": "public/models/props/p_wooden_cutting_board_0_r.jpg",
  "size": 27151
 },
 {
  "rel": "models/props/p_wooden_display_shelves_01_0_a.jpg",
  "upstream": "public/models/props/p_wooden_display_shelves_01_0_a.jpg",
  "size": 47132
 },
 {
  "rel": "models/props/p_wooden_display_shelves_01_0_n.jpg",
  "upstream": "public/models/props/p_wooden_display_shelves_01_0_n.jpg",
  "size": 19738
 },
 {
  "rel": "models/props/p_wooden_display_shelves_01_0_r.jpg",
  "upstream": "public/models/props/p_wooden_display_shelves_01_0_r.jpg",
  "size": 58584
 },
 {
  "rel": "models/props/p_wooden_lantern_01_0_a.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_0_a.jpg",
  "size": 60530
 },
 {
  "rel": "models/props/p_wooden_lantern_01_0_n.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_0_n.jpg",
  "size": 70640
 },
 {
  "rel": "models/props/p_wooden_lantern_01_0_r.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_0_r.jpg",
  "size": 84421
 },
 {
  "rel": "models/props/p_wooden_lantern_01_1_a.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_1_a.jpg",
  "size": 27242
 },
 {
  "rel": "models/props/p_wooden_lantern_01_1_n.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_1_n.jpg",
  "size": 10665
 },
 {
  "rel": "models/props/p_wooden_lantern_01_1_r.jpg",
  "upstream": "public/models/props/p_wooden_lantern_01_1_r.jpg",
  "size": 40594
 },
 {
  "rel": "models/props/signs.png",
  "upstream": "public/models/props/signs.png",
  "size": 222251
 },
 {
  "rel": "models/props/s_weathered_brown_planks_a.jpg",
  "upstream": "public/models/props/s_weathered_brown_planks_a.jpg",
  "size": 235038
 },
 {
  "rel": "models/props/s_weathered_brown_planks_n.jpg",
  "upstream": "public/models/props/s_weathered_brown_planks_n.jpg",
  "size": 246956
 },
 {
  "rel": "models/props/s_weathered_brown_planks_r.jpg",
  "upstream": "public/models/props/s_weathered_brown_planks_r.jpg",
  "size": 224089
 },
 {
  "rel": "models/props/s_weathered_peeling_timber_a.jpg",
  "upstream": "public/models/props/s_weathered_peeling_timber_a.jpg",
  "size": 322180
 },
 {
  "rel": "models/props/s_weathered_peeling_timber_n.jpg",
  "upstream": "public/models/props/s_weathered_peeling_timber_n.jpg",
  "size": 220254
 },
 {
  "rel": "models/props/s_weathered_peeling_timber_r.jpg",
  "upstream": "public/models/props/s_weathered_peeling_timber_r.jpg",
  "size": 217262
 },
 {
  "rel": "models/props/s_weathered_planks_a.jpg",
  "upstream": "public/models/props/s_weathered_planks_a.jpg",
  "size": 166512
 },
 {
  "rel": "models/props/s_weathered_planks_n.jpg",
  "upstream": "public/models/props/s_weathered_planks_n.jpg",
  "size": 206585
 },
 {
  "rel": "models/props/s_weathered_planks_r.jpg",
  "upstream": "public/models/props/s_weathered_planks_r.jpg",
  "size": 125165
 },
 {
  "rel": "models/props/s_worn_corrugated_iron_a.jpg",
  "upstream": "public/models/props/s_worn_corrugated_iron_a.jpg",
  "size": 277831
 },
 {
  "rel": "models/props/s_worn_corrugated_iron_n.jpg",
  "upstream": "public/models/props/s_worn_corrugated_iron_n.jpg",
  "size": 413288
 },
 {
  "rel": "models/props/s_worn_corrugated_iron_r.jpg",
  "upstream": "public/models/props/s_worn_corrugated_iron_r.jpg",
  "size": 195035
 },
 {
  "rel": "models/whale/humpback.bin",
  "upstream": "public/models/whale/humpback.bin",
  "size": 3469416
 },
 {
  "rel": "models/whale/humpback_albedo.png",
  "upstream": "public/models/whale/humpback_albedo.png",
  "size": 4289686
 },
 {
  "rel": "models/whale/humpback_height.png",
  "upstream": "public/models/whale/humpback_height.png",
  "size": 12896017
 },
 {
  "rel": "textures/smaa/area.png",
  "upstream": "public/textures/smaa/area.png",
  "size": 33203
 },
 {
  "rel": "textures/smaa/search.png",
  "upstream": "public/textures/smaa/search.png",
  "size": 113
 },
 {
  "rel": "ui/keyart-720.jpg",
  "upstream": "public/ui/keyart-720.jpg",
  "size": 161268
 },
 {
  "rel": "ui/keyart.jpg",
  "upstream": "public/ui/keyart.jpg",
  "size": 630621
 }
];
let headers = { 'User-Agent': 'ai-game-platform' };
try {
    const tok = fs.readFileSync(path.join(REPO_ROOT, '.github-token'), 'utf8').trim();
    if (tok) headers.Authorization = 'Bearer ' + tok;
} catch {}
function sync(src, dst, always = new Set()) {
    fs.mkdirSync(dst, { recursive: true });
    if (!fs.existsSync(src)) return 0;
    let n = 0;
    for (const e of fs.readdirSync(src, { withFileTypes: true })) {
        const a = path.join(src, e.name), b = path.join(dst, e.name);
        if (e.isDirectory()) { n += sync(a, b, always); continue; }
        if (!e.isFile() || e.name.startsWith('.')) continue;
        const size = fs.statSync(a).size;
        if (!always.has(e.name) && fs.existsSync(b) && fs.statSync(b).size === size) continue;
        fs.copyFileSync(a, b); n++;
    }
    return n;
}
async function get(f) {
    const dest = path.join(ASSETS, f.rel);
    try { if (fs.existsSync(dest) && fs.statSync(dest).size === f.size) return; } catch {}
    for (let a = 0; a < 4; a++) {
        try {
            const r = await fetch(RAW + f.upstream, { headers, signal: AbortSignal.timeout(300000) });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const buf = Buffer.from(await r.arrayBuffer());
            if (buf.length !== f.size) throw new Error('size ' + buf.length + ' != ' + f.size);
            fs.mkdirSync(path.dirname(dest), { recursive: true });
            fs.writeFileSync(dest, buf);
            return;
        } catch (e) {
            if (a === 3) throw new Error('素材下载失败 ' + f.upstream + ': ' + e);
            await new Promise((r) => setTimeout(r, 1500 * (a + 1)));
        }
    }
}
for (let i = 0; i < FILES.length; i += 4) {
    await Promise.all(FILES.slice(i, i + 4).map(get));
}
console.log('deployed ' + (sync(path.join(ROOT, 'bundle'), OUT, new Set(['index.html']))
    + sync(ASSETS, OUT)) + ' file(s) -> ' + OUT);
