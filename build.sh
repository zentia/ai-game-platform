#!/usr/bin/env bash
# 构建 WorkBuddy Android APK（aarch64 主机上用 ARM 版 aapt2）
set -euo pipefail
cd "$(dirname "$0")"

VCODE="${VCODE:-1}"
VNAME="${VNAME:-1.0}"
JAR=dl/platform30/android-11/android.jar
BT=dl/sdktools/build-tools

rm -rf build/classes build/dex
mkdir -p build/classes build/dex

echo "== javac"
javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath "$JAR" -classpath "$JAR" \
  -d build/classes $(ls app/src/io/dsh/workbuddy/*.java | grep -v GodotGameActivity.java) 2>&1 | grep -v "^Note:" || true

echo "== d8"
java -cp dl/bt/android-14/lib/d8.jar com.android.tools.r8.D8 \
  --lib "$JAR" --min-api 26 --output build/dex build/classes/io/dsh/workbuddy/*.class

echo "== aapt2 compile"
if [ -d app/res ]; then
  "$BT/aapt2" compile --dir app/res -o build/res.zip
fi
# Godot AAR 的资源（135KB）与 Godot Java 层 dex 一起合进主 APK
if [ -d app/godot-lib/res ]; then
  "$BT/aapt2" compile --dir app/godot-lib/res -o build/godot-res.zip
fi

echo "== manifest"
# 清单里写死了 versionCode/versionName，aapt2 的 --version-* 不会覆盖已有属性；
# 生成一份带真实版本号的临时清单，App 才能从 PackageManager 读到 versionName。
mkdir -p build
sed -e "s/android:versionCode=\"[^\"]*\"/android:versionCode=\"$VCODE\"/" \
    -e "s/android:versionName=\"[^\"]*\"/android:versionName=\"$VNAME\"/" \
    app/AndroidManifest.xml > build/AndroidManifest.xml

echo "== aapt2 link"
rm -f build/app-unsigned.apk build/app-aligned.apk build/workbuddy.apk
RESARG=""; [ -f build/res.zip ] && RESARG="-R build/res.zip"
[ -f build/godot-res.zip ] && RESARG="$RESARG -R build/godot-res.zip"
# Godot Java 层 classes2.dex 里的 R 常量是模板 APK 的资源 ID；
# 用 stable-ids 让 aapt2 分配出同样的 ID，否则 setContentView 会 Resources$NotFoundException
STABLE=""; [ -f build/stable-ids.txt ] && STABLE="--stable-ids build/stable-ids.txt"

echo "== godot 引擎（so + Java 层 dex）"
GODOT_TPL=dl/godot-vulkan-template.apk
if [ -f "$GODOT_TPL" ]; then
  mkdir -p build/dex build/lib/arm64-v8a
  unzip -p "$GODOT_TPL" classes.dex > build/dex/classes2.dex
  unzip -p "$GODOT_TPL" lib/arm64-v8a/libgodot_android.so > build/lib/arm64-v8a/libgodot_android.so
  unzip -p "$GODOT_TPL" lib/arm64-v8a/libc++_shared.so > build/lib/arm64-v8a/libc++_shared.so
  ls -lh build/dex/classes2.dex build/lib/arm64-v8a/
fi
"$BT/aapt2" link -o build/app-unsigned.apk -I "$JAR" \
  --manifest build/AndroidManifest.xml -A app/assets -0 gz --auto-add-overlay ${RESARG:-} \
  --min-sdk-version 26 --target-sdk-version 28 \
  --version-code "$VCODE" --version-name "$VNAME"

echo "== add dex / native libs"
(cd build && zip -q -j app-unsigned.apk dex/classes.dex)
if [ -f build/dex/classes2.dex ]; then
  (cd build && zip -q -j app-unsigned.apk dex/classes2.dex)
  (cd build && zip -q app-unsigned.apk lib/arm64-v8a/libgodot_android.so lib/arm64-v8a/libc++_shared.so)
fi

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
