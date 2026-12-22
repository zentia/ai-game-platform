#!/usr/bin/env bash
# 构建 WorkBuddy Android APK：以 Godot Android 导出包为基座，合入 WorkBuddy 的
# dex、全部小游戏的 pck、以及一份新的二进制 manifest。不走 WebView。
set -euo pipefail
cd "$(dirname "$0")"

VCODE="${VCODE:-1}"
VNAME="${VNAME:-1.0}"
JAR=dl/platform30/android-11/android.jar
BT=dl/sdktools/build-tools
R=build/godot-runtime
BASE=/root/workspace/godot-android/runtime.apk

[ -f "$BASE" ] && [ -f "$R/classes.dex" ] || bash scripts/prepare-godot-android.sh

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
# 资源只来自 --main-pack 指向的 pck，清掉基座导出时散落的 assets
rm -rf build/apk/assets
mkdir -p build/apk/assets/games
cp "$R"/assets/games/*.pck build/apk/assets/games/
cp "$R/assets/_cl_" build/apk/assets/_cl_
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
