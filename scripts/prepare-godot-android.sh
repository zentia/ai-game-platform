#!/usr/bin/env bash
# 准备「一个 APK 装下所有小游戏」的 Godot 原生运行时部件。
# 产物在 build/godot-runtime/，供 build.sh 并入 APK；不提交二进制。
set -euo pipefail
cd "$(dirname "$0")/.."
GODOT=/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64
TPL=/root/.local/share/godot/export_templates/4.3.stable/android_release.apk
OUT=build/godot-runtime
PCKS=/root/workspace/godot-android/packs
BASE=/root/workspace/godot-android/runtime.apk

[ -f "$TPL" ] || { echo "缺少 Android 导出模板 $TPL"; exit 1; }
mkdir -p "$OUT" "$PCKS"

# Godot 的 --export-pack / --export-release 会顺手重写 project.godot，
# 导出完还原，避免污染工作区。
for id in universe pong cogito; do
  cp "godot/$id/project.godot" "/tmp/wb-proj-$id.bak"
done
restore_projects() {
  for id in universe pong cogito; do
    cp "/tmp/wb-proj-$id.bak" "godot/$id/project.godot"
  done
}
trap restore_projects EXIT

# 1) 每个工程导出一个 pck（平台无关；有 Android preset 的用 Android，否则用 Web）
for id in universe pong cogito; do
  preset=Android
  grep -q '^platform="Android"' "godot/$id/export_presets.cfg" || preset=Web
  echo "== export-pack $id ($preset)"
  (cd "godot/$id" && "$GODOT" --headless --path . --export-pack "$preset" "$PCKS/$id.pck" >/dev/null)
done

# 2) 用 universe 的 Android 导出拆出运行时（Java 层 dex / so / AndroidX 资源）
(cd godot/universe && "$GODOT" --headless --path . --export-release "Android" "$BASE" >/dev/null)
rm -rf "$OUT"; mkdir -p "$OUT/assets/games"
(cd "$OUT" && unzip -qo "$BASE" 'classes.dex' 'lib/arm64-v8a/*' 'res/*' -d .)
cp "$PCKS"/*.pck "$OUT/assets/games/"

# 3) 固定 Godot dex 里引用的 AndroidX 资源 ID
dl/sdktools/build-tools/aapt2 dump resources "$BASE" 2>/dev/null \
  | awk '/^    resource 0x/{print "io.dsh.workbuddy:" $3 " = " $2}' > "$OUT/stable-ids.txt"

# 4) assets/_cl_：Godot 启动时读的命令行，指向 App 复制出来的当前游戏 pck
node - "$OUT/assets/_cl_" <<'JS'
const fs = require('fs');
const args = ['--xr_mode_regular', '--use_immersive',
              '--main-pack', '/data/user/0/io.dsh.workbuddy.native/files/main.pck'];
const parts = [Buffer.alloc(4)];
parts[0].writeUInt32LE(args.length);
for (const a of args) {
  const b = Buffer.from(a);
  const len = Buffer.alloc(4); len.writeUInt32LE(b.length);
  parts.push(len, b);
}
fs.writeFileSync(process.argv[2], Buffer.concat(parts));
JS

echo "== ready: $(ls "$OUT/assets/games" | tr '\n' ' ')"
