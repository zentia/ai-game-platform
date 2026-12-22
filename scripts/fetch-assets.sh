#!/usr/bin/env bash
# 下载构建所需的一切（WorkBuddy Code CLI、Node.js、Ubuntu rootfs、proot、构建工具）
# 用法：bash scripts/fetch-assets.sh [连接数]
set -euo pipefail
cd "$(dirname "$0")/.."

CONN="${1:-16}"
mkdir -p dl app/assets build

log() { printf '\033[1;36m==>\033[0m %s\n' "$*"; }

# ---------------------------------------------------------------- CLI 版本
log "查询最新 WorkBuddy Code CLI…"
CLI_VER=$(node -e '
fetch("https://registry.npmjs.org/@tencent-ai/codebuddy-code/latest")
  .then(r => r.json()).then(j => console.log(j.version)).catch(() => process.exit(1));
')
echo "cli=$CLI_VER"
echo "$CLI_VER" > dl/CLI_VERSION
[ -s dl/codebuddy-code.tgz ] || node pdl.js \
  "https://registry.npmjs.org/@tencent-ai/codebuddy-code/-/codebuddy-code-$CLI_VER.tgz" \
  dl/codebuddy-code.tgz "$CONN"
cp dl/codebuddy-code.tgz app/assets/cli.tar.gz
cp dl/CLI_VERSION app/assets/cli-version.txt

# ---------------------------------------------------------------- Node.js 22
log "拉取 Node.js 22 LTS（arm64）"
NODE_FILE=$(curl -fsSL https://nodejs.org/dist/latest-v22.x/ | grep -oE 'node-v22[^"]*-linux-arm64\.tar\.xz' | head -1)
[ -s dl/node.tar.xz ] || curl -fsSL -o dl/node.tar.xz "https://nodejs.org/dist/latest-v22.x/$NODE_FILE"
rm -rf dl/node-unpack && mkdir -p dl/node-unpack/node
tar -xJf dl/node.tar.xz -C dl/node-unpack/node --strip-components=1
tar -czf app/assets/node.tar.gz -C dl/node-unpack node

# ---------------------------------------------------------------- Ubuntu rootfs
[ -s dl/ubuntu-base.tar.gz ] || node pdl.js \
  "https://cdimage.ubuntu.com/ubuntu-base/releases/24.04/release/ubuntu-base-24.04.3-base-arm64.tar.gz" \
  dl/ubuntu-base.tar.gz "$CONN"

rm -rf dl/rootfs && mkdir -p dl/rootfs
tar -xzf dl/ubuntu-base.tar.gz -C dl/rootfs
mkdir -p dl/rootfs/{opt,root/.codebuddy,root/.copilot,root/workspace,dev/pts,dev/shm}
chmod 1777 dl/rootfs/tmp dl/rootfs/var/tmp
printf 'nameserver 223.5.5.5\nnameserver 1.1.1.1\n' > dl/rootfs/etc/resolv.conf
printf '127.0.0.1 localhost\n' > dl/rootfs/etc/hosts
tar --hard-dereference -czf app/assets/rootfs.tar.gz -C dl/rootfs .

# ---------------------------------------------------------------- proot
log "拉取 proot（Termux 构建）"
fetch_deb() { # $1=url $2=输出目录
  local f
  f="$(basename "$1")"
  [ -s "dl/$f" ] || node pdl.js "$1" "dl/$f" 8
  rm -rf "dl/deb-$2" && mkdir -p "dl/deb-$2"
  (cd "dl/deb-$2" && ar x "../$f" && tar -xf data.tar.* 2>/dev/null || tar -xf data.tar.xz)
}

TERMUX=https://packages.termux.dev/apt/termux-main/pool/main
fetch_deb "$TERMUX/p/proot/proot_5.1.107.105_aarch64.deb" proot
fetch_deb "$TERMUX/libt/libtalloc/libtalloc_2.6.0_aarch64.deb" talloc
fetch_deb "$TERMUX/liba/libandroid-shmem/libandroid-shmem_0.7_aarch64.deb" shmem

P=dl/deb-proot/data/data/com.termux/files/usr
cp "$P/bin/proot" app/assets/proot
cp "$P/lib/libtalloc.so.2" app/assets/ 2>/dev/null || cp dl/deb-talloc/data/data/com.termux/files/usr/lib/libtalloc.so.2 app/assets/
cp dl/deb-shmem/data/data/com.termux/files/usr/lib/libandroid-shmem.so app/assets/
cp "$P/libexec/proot/loader" app/assets/loader
cp "$P/libexec/proot/loader32" app/assets/loader32

# ---------------------------------------------------------------- 证书
cp /etc/ssl/certs/ca-certificates.crt app/assets/ca-certificates.crt

# ---------------------------------------------------------------- 清理旧版残留资产
rm -f app/assets/vscode.tar.gz app/assets/code app/assets/code.gz app/assets/nls.zh-cn.js

# ---------------------------------------------------------------- 构建工具
log "拉取 ARM 版 aapt2 / zipalign 与 android.jar"
if [ ! -d dl/sdktools ]; then
  mkdir -p dl/sdktools
  node pdl.js "https://github.com/lzhiyong/android-sdk-tools/releases/download/34.0.3/android-sdk-tools-static-aarch64.zip" dl/sdktools.zip 8
  unzip -q -o dl/sdktools.zip -d dl/sdktools
fi
if [ ! -f dl/platform30/android-11/android.jar ]; then
  mkdir -p dl/platform30
  node pdl.js "https://dl.google.com/android/repository/platform-30_r03.zip" dl/platform30.zip 8
  unzip -q -o dl/platform30.zip -d dl/platform30
fi
if [ ! -f dl/bt/android-14/lib/d8.jar ]; then
  mkdir -p dl/bt
  node pdl.js "https://dl.google.com/android/repository/build-tools_r34-linux.zip" dl/build-tools.zip 8
  unzip -q -o dl/build-tools.zip -d dl/bt
fi

chmod +x dl/sdktools/build-tools/aapt2 dl/sdktools/build-tools/zipalign

# 初始化资产：git 运行时 + 仓库工作树，供新装 App 离线恢复
bash scripts/pack-bootstrap.sh
log "就绪：现在可以执行 bash build.sh"
