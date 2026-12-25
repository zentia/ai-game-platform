#!/usr/bin/env bash
# 本地复刻 release.yml 的 Gradle 出包：一次性准备工具链 / 资产 / SDK，再 assembleRelease。
#
#   bash scripts/build-local-apk.sh                     # 全流程（幂等，已有产物跳过）
#   bash scripts/build-local-apk.sh --conn 8           # 分片下载并发数
#   bash scripts/build-local-apk.sh --vcode 92 --vname 2.6.81-local
#   bash scripts/build-local-apk.sh --no-sdcard        # 不拷到 /sdcard/Download
#   bash scripts/build-local-apk.sh --keep-stale-assets
#
# 与 CI 的差异（本机网络限制）：
#   * apt 走 mirrors.tencent.com/ubuntu-ports，ports.ubuntu.com 在本机不可达；
#   * Gradle 走 mirrors.tencent.com/gradle，services.gradle.org 不可达；
#   * 大文件统一用仓库自带 pdl.js 分片下载，支持断点续传；
#   * 系统 apt 配置不改动，sources 覆盖只作用于本次 apt-get 调用；
#   * 签名密钥用本地 build/workbuddy.jks。它与官方 Release 的密钥不同，
#     因此本地包无法覆盖安装官方版；要覆盖安装请提供 KEYSTORE_BASE64
#     （与 CI 的 secret 同源），或先卸载。
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD

CONN="${CONN:-8}"
VCODE="${VCODE:-92}"          # v2.6.80 的 versionCode 是 91
VNAME="${VNAME:-2.6.81-local}"
APT_MIRROR="${APT_MIRROR:-https://mirrors.tencent.com/ubuntu-ports}"
GRADLE_ZIP_URL="${GRADLE_ZIP_URL:-https://mirrors.tencent.com/gradle/gradle-8.9-bin.zip}"
AAR_TAG="${AAR_TAG:-v2.6.54}"
GODOT_EDITOR="${GODOT_EDITOR:-}"
COPY_SDCARD=1
KEEP_STALE=0

while [ $# -gt 0 ]; do
  case "$1" in
    --conn) CONN="$2"; shift 2 ;;
    --vcode) VCODE="$2"; shift 2 ;;
    --vname) VNAME="$2"; shift 2 ;;
    --no-sdcard) COPY_SDCARD=0; shift ;;
    --keep-stale-assets) KEEP_STALE=1; shift ;;
    *) echo "未知参数: $1" >&2; exit 2 ;;
  esac
done

log() { printf '\033[1;36m==>\033[0m %s\n' "$*"; }
need() { command -v "$1" >/dev/null 2>&1; }
# 已有的非空文件不再重下；pdl.js 自带 .parts 断点续传
fetch() { [ -s "$2" ] || node "$ROOT/pdl.js" "$1" "$2" "$CONN"; }

mkdir -p dl build

# ---------------------------------------------------------------- 1. 工具链
APT_LIST="$ROOT/dl/local-ubuntu.list"
cat > "$APT_LIST" <<EOF
deb $APT_MIRROR noble main universe restricted multiverse
deb $APT_MIRROR noble-updates main universe restricted multiverse
deb $APT_MIRROR noble-security main universe restricted multiverse
EOF
APT_OPTS=(-o "Dir::Etc::sourcelist=$APT_LIST" -o Dir::Etc::sourceparts=- -o APT::Get::List-Cleanup=0)

TOOLS_MISSING=0
for t in java javac keytool unzip zip python3 curl ar xz; do need "$t" || TOOLS_MISSING=1; done
if [ "$TOOLS_MISSING" = 1 ]; then
  log "安装 JDK 17 与基础工具（apt 镜像 $APT_MIRROR）"
  apt-get "${APT_OPTS[@]}" update
  DEBIAN_FRONTEND=noninteractive apt-get "${APT_OPTS[@]}" install -y --no-install-recommends \
    openjdk-17-jdk-headless unzip zip xz-utils python3 curl binutils
fi
java -version 2>&1 | head -1
JAVA_HOME="$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")"
export JAVA_HOME

# ---------------------------------------------------------------- 2. APK 资产
# Boot.java 只认 .tgz 命名；缺任一份就跑 fetch-assets.sh（末尾会调 pack-bootstrap.sh）
TGZ_ASSETS="rootfs.tgz cli.tgz node.tgz git.tgz repo.tgz git-meta.tgz"
RUN_FETCH=0
for a in $TGZ_ASSETS; do [ -s "app/assets/$a" ] || RUN_FETCH=1; done
if [ "$RUN_FETCH" = 1 ]; then
  log "生成 app/assets/*.tgz（fetch-assets.sh + pack-bootstrap.sh）"
  bash scripts/fetch-assets.sh "$CONN"
fi

# 旧命名的 *.tar.gz 是历史残留，Boot 不读；留在 assets 里会被 AGP 一起打进 APK。
STALE=""
for a in cli node rootfs git repo git-meta; do
  [ -f "app/assets/$a.tar.gz" ] && STALE="$STALE app/assets/$a.tar.gz"
done
if [ -n "$STALE" ] && [ "$KEEP_STALE" = 0 ]; then
  log "旧命名资产移到 build/stale-assets/（避免 APK 平白多出上百 MB）:$STALE"
  mkdir -p build/stale-assets
  for f in $STALE; do mv "$f" build/stale-assets/; done
fi

# ---------------------------------------------------------------- 3. 内置 pck
if [ ! -s app/assets/native.pck ]; then
  if [ -z "$GODOT_EDITOR" ]; then
    for cand in /root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64 \
                "$ROOT/dl/godot-editor/Godot_v4.3-stable_linux.arm64"; do
      [ -x "$cand" ] && { GODOT_EDITOR="$cand"; break; }
    done
  fi
  if [ -z "$GODOT_EDITOR" ]; then
    log "拉取 Godot 4.3 编辑器（arm64）"
    fetch "https://github.com/godotengine/godot/releases/download/4.3-stable/Godot_v4.3-stable_linux.arm64.zip" \
      dl/godot-editor.zip
    unzip -q -o dl/godot-editor.zip -d dl/godot-editor
    chmod +x dl/godot-editor/Godot_v4.3-stable_linux.arm64
    GODOT_EDITOR="$ROOT/dl/godot-editor/Godot_v4.3-stable_linux.arm64"
  fi
  log "资产编译 → app/assets/native.pck"
  python3 scripts/godot-asset-compiler.py --project godot/afpc --platform android-vulkan \
    --editor "$GODOT_EDITOR" --export-preset Android --out build/afpc-android.pck
  cp build/afpc-android.pck app/assets/native.pck
fi

# ---------------------------------------------------------------- 4. Godot 运行时 AAR
log "准备 build/godot-lib-arm64.aar（$AAR_TAG）"
fetch "https://github.com/zentia/ai-game-platform/releases/download/$AAR_TAG/godot-lib-arm64.aar" \
  build/godot-lib-arm64.aar

# ---------------------------------------------------------------- 5. Gradle 8.9
if [ ! -x dl/gradle/gradle-8.9/bin/gradle ]; then
  log "准备 Gradle 8.9"
  fetch "$GRADLE_ZIP_URL" dl/gradle.zip
  unzip -q -o dl/gradle.zip -d dl/gradle
fi
GRADLE="$ROOT/dl/gradle/gradle-8.9/bin/gradle"

# ---------------------------------------------------------------- 6. ANDROID_HOME
SDK="$ROOT/dl/android-sdk"
mkdir -p "$SDK/platforms/android-30" "$SDK/platforms/android-34" "$SDK/build-tools/34.0.0/lib" "$SDK/licenses"
[ -f "$SDK/platforms/android-30/android.jar" ] || cp -r dl/platform30/android-11/. "$SDK/platforms/android-30/"
# AndroidX 新依赖要求 compileSdk>=33；复用同一 android.jar 冒充 android-34
[ -f "$SDK/platforms/android-34/android.jar" ] || cp -r dl/platform30/android-11/. "$SDK/platforms/android-34/"
sed -i 's/AndroidVersion.ApiLevel=.*/AndroidVersion.ApiLevel=34/' "$SDK/platforms/android-34/source.properties"
[ -f "$SDK/build-tools/34.0.0/aapt2" ] || {
  cp -r dl/bt/android-14/. "$SDK/build-tools/34.0.0/"
  cp dl/sdktools/build-tools/aapt2 "$SDK/build-tools/34.0.0/aapt2"
  cp dl/sdktools/build-tools/zipalign "$SDK/build-tools/34.0.0/zipalign"
}
echo '8933bad161af4178b1185d1a37fbf41ea5269c55' > "$SDK/licenses/android-sdk-license"
echo 'd56f5187479451eabf01fb78af6dfcb131a6481e' >> "$SDK/licenses/android-sdk-license"
echo '' > "$SDK/licenses/android-sdk-preview-license"
chmod +x "$SDK/build-tools/34.0.0/aapt2" "$SDK/build-tools/34.0.0/zipalign" dl/sdktools/build-tools/aapt2

# ---------------------------------------------------------------- 7. 签名密钥
if [ -n "${KEYSTORE_BASE64:-}" ] && [ ! -s build/workbuddy.jks ]; then
  log "从 KEYSTORE_BASE64 恢复 CI 同款签名密钥"
  printf '%s' "$KEYSTORE_BASE64" | tr -d '[:space:]' | base64 -d > build/workbuddy.jks
fi
if [ -z "${KEYSTORE_BASE64:-}" ]; then
  log "注意：本地密钥与官方 Release 不同签名，需先卸载官方版才能安装本地包"
fi
if [ ! -s build/workbuddy.jks ]; then
  log "临时生成签名密钥"
  keytool -genkeypair -keystore build/workbuddy.jks -alias workbuddy \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass android -keypass android -dname "CN=WorkBuddy Android, O=DSH, C=CN"
fi
keytool -list -keystore build/workbuddy.jks -storepass android > /dev/null

# ---------------------------------------------------------------- 8. 出包
log "gradle assembleRelease（VCODE=$VCODE VNAME=$VNAME）"
export ANDROID_HOME="$SDK"
VCODE="$VCODE" VNAME="$VNAME" "$GRADLE" assembleRelease --no-daemon \
  -Pandroid.aapt2FromMavenOverride="$ROOT/dl/sdktools/build-tools/aapt2"
cp app/build/outputs/apk/release/app-release.apk build/workbuddy.apk

# ---------------------------------------------------------------- 9. 校验与交付
log "校验产物"
ls -lh build/workbuddy.apk
dl/sdktools/build-tools/aapt2 dump badging build/workbuddy.apk | head -3
if [ "$COPY_SDCARD" = 1 ] && [ -d /sdcard/Download ] && [ -w /sdcard/Download ]; then
  OUT="/sdcard/Download/workbuddy-local-$VNAME.apk"
  cp build/workbuddy.apk "$OUT"
  log "已拷到 $OUT （在「下载」里点它安装）"
fi
