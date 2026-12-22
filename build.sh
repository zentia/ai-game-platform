#!/usr/bin/env bash
# 构建 WorkBuddy Android APK：以 Godot Android 导出包为基座，合入 WorkBuddy 的
# dex、全部小游戏的 pck、以及一份新的二进制 manifest。不走 WebView。
set -euo pipefail
cd "$(dirname "$0")"

VCODE="${VCODE:-1}"
VNAME="${VNAME:-1.0}"
# 仅本地构建时用 WB_PACKAGE 换一个独立应用 ID（避免覆盖安装/降级检查）；
# 仓库默认始终是 io.dsh.workbuddy，CI 发版不受影响。
WB_PACKAGE="${WB_PACKAGE:-io.dsh.workbuddy}"
JAR=dl/platform30/android-11/android.jar
BT=dl/sdktools/build-tools
R=build/godot-runtime
BASE=/root/workspace/godot-android/runtime.apk

[ -f "$BASE" ] && [ -f "$R/classes.dex" ] || bash scripts/prepare-godot-android.sh

# Boot 启动时会从 assets 释放这些文件；缺任何一个都会导致「启动失败」。
for f in proot loader loader32 libtalloc.so.2 libandroid-shmem.so \
         ca-certificates.crt cli-version.txt rootfs.tar.gz node.tar.gz cli.tar.gz; do
  [ -s "app/assets/$f" ] || { echo "缺少启动资产 app/assets/$f（先跑 bash scripts/fetch-assets.sh 8）"; exit 1; }
done

rm -rf build/classes build/dex build/apk
mkdir -p build/classes build/dex build/apk

echo "== javac"
javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath "$JAR" -classpath "$JAR" \
  -d build/classes app/src/io/dsh/workbuddy/*.java 2>&1 | grep -v "^Note:" || true

echo "== d8"
java -cp dl/bt/android-14/lib/d8.jar com.android.tools.r8.D8 \
  --lib "$JAR" --min-api 26 --output build/dex build/classes/io/dsh/workbuddy/*.class

echo "== manifest"
# aapt2 link 只用来把文本清单编成二进制；resources.arsc 用基座里 Godot 的那份，
# 它的资源 ID 与基座 classes.dex 天然一致（重新 link 会打乱 AndroidX 的 ID）。
mkdir -p build
sed -e "s/android:versionCode=\"[^\"]*\"/android:versionCode=\"$VCODE\"/" \
    -e "s/android:versionName=\"[^\"]*\"/android:versionName=\"$VNAME\"/" \
    app/AndroidManifest.xml > build/AndroidManifest.xml
if [ "$WB_PACKAGE" != "io.dsh.workbuddy" ]; then
  sed -i -e "s/package=\"io.dsh.workbuddy\"/package=\"$WB_PACKAGE\"/" \
         -e 's/android:name=".MainActivity"/android:name="io.dsh.workbuddy.MainActivity"/' \
         -e 's/android:name=".ServerService"/android:name="io.dsh.workbuddy.ServerService"/' \
         -e "s/io.dsh.workbuddy.androidx-startup/$WB_PACKAGE.androidx-startup/" \
      build/AndroidManifest.xml
fi
"$BT/aapt2" link -o build/manifest.apk -I "$JAR" \
  --manifest build/AndroidManifest.xml \
  --min-sdk-version 26 --target-sdk-version 28 \
  --version-code "$VCODE" --version-name "$VNAME"

echo "== assemble apk"
rm -f build/app-unsigned.apk build/app-aligned.apk build/workbuddy.apk
(cd build/apk && unzip -qo "$BASE")
rm -rf build/apk/META-INF
unzip -p build/manifest.apk AndroidManifest.xml > build/apk/AndroidManifest.xml
# 基座 dex 是 classes.dex，我们的作为 classes2.dex（minSdk 26 原生 multidex）
cp build/dex/classes.dex build/apk/classes2.dex
# proot / Node.js / CLI 等启动资产必须一起进包，否则 Boot 解压 rootfs 失败
cp -a app/assets/. build/apk/assets/
mkdir -p build/apk/assets/games
cp "$R"/assets/games/*.pck build/apk/assets/games/
# _cl_ 按本次构建的应用 ID 生成，prepare 脚本里的默认只供常规/CI 使用
node - build/apk/assets/_cl_ "$WB_PACKAGE" <<'JS'
const fs = require('fs');
const pkg = process.argv[3];
const args = ['--xr_mode_regular', '--use_immersive',
              '--main-pack', '/data/user/0/' + pkg + '/files/main.pck'];
const p = [Buffer.alloc(4)];
p[0].writeUInt32LE(args.length);
for (const s of args) {
  const b = Buffer.from(s), l = Buffer.alloc(4);
  l.writeUInt32LE(b.length);
  p.push(l, b);
}
fs.writeFileSync(process.argv[2], Buffer.concat(p));
JS
(cd build/apk && zip -qr ../app-unsigned.apk .)

echo "== zipalign"
"$BT/zipalign" -f -p 4 build/app-unsigned.apk build/app-aligned.apk

echo "== sign"
if [ ! -f build/workbuddy.jks ]; then
  keytool -genkeypair -keystore build/workbuddy.jks -alias workbuddy -keyalg RSA -keysize 2048 \
    -validity 10000 -storepass android -keypass android -dname "CN=WorkBuddy Android, O=DSH, C=CN"
fi
java -jar dl/bt/android-14/lib/apksigner.jar sign \
  --ks build/workbuddy.jks --ks-pass pass:android --key-pass pass:android \
  --min-sdk-version 26 --out build/workbuddy.apk build/app-aligned.apk

ls -lh build/workbuddy.apk
