#!/usr/bin/env bash
# 打进 APK 的初始化资产：git 运行时 + 仓库工作树。
# 新装 App 的 /root/workspace 是空的，Boot 靠这两份离线恢复出仓库和 git，
# 才能跑 ensure-universe.mjs 拉起服务与自动出包。
set -euo pipefail
cd "$(dirname "$0")/.."
A=app/assets
mkdir -p "$A"
rm -f "$A/git.tar.gz" "$A/repo.tar.gz" "$A/git-meta.tar.gz"

# --- git 运行时（当前构建机与 rootfs 同为 aarch64 Ubuntu） ---
T=$(mktemp -d)
mkdir -p "$T/usr/bin" "$T/usr/lib" "$T/usr/share" "$T/lib/aarch64-linux-gnu"
cp /usr/bin/git "$T/usr/bin/"
cp -a /usr/lib/git-core "$T/usr/lib/"
[ -d /usr/share/git-core ] && cp -a /usr/share/git-core "$T/usr/share/"
# rootfs 是最小 Ubuntu base，不带 libcurl-gnutls.so.4 等；git-remote-https
# 缺库会让 git fetch/pull https 报 "cannot open shared object file"，
# 进而 /__sync 与 Boot 的自动 pull 全挂。把 git 与 https helper 的全部动态依赖都带上。
for bin in /usr/bin/git /usr/lib/git-core/git-remote-https; do
	[ -f "$bin" ] || continue
	ldd "$bin" | awk '$3 ~ /^\// { print $3 }' | while read -r f; do
		# ldd 给的多是 SONAME 符号链接（libcurl-gnutls.so.4 -> …4.8.0），
		# 直接 cp -a 只会打包一个悬空链接；解引用后按 SONAME 名字复制实体。
		real=$(readlink -f "$f" 2>/dev/null || true)
		[ -n "$real" ] && [ -f "$real" ] \
			&& cp -f "$real" "$T/lib/aarch64-linux-gnu/$(basename "$f")"
	done
done
tar --hard-dereference -czf "$A/git.tar.gz" -C "$T" .
rm -rf "$T"

# --- 仓库工作树（只打受版本控制的文件，排除 .git/dl/build/assets） ---
git ls-files -z | tar --null -T - --hard-dereference -czf "$A/repo.tar.gz" \
	--transform='s,^,workbuddy-godot/,'

# --- 浅 git 元数据：让新 App 里 git pull / 服务的 /__sync 能自动同步 ---
M=$(mktemp -d)
git clone --depth=1 --no-local "file://$PWD" "$M/clone" >/dev/null 2>&1
sed -i 's|url = .*|url = https://github.com/zentia/ai-game-platform.git|' "$M/clone/.git/config"
tar --hard-dereference -czf "$A/git-meta.tar.gz" -C "$M/clone/.git" \
	--transform='s,^\./,workbuddy-godot/.git/,' .
rm -rf "$M"

ls -lh "$A/git.tar.gz" "$A/repo.tar.gz" "$A/git-meta.tar.gz"
