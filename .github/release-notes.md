把 **WorkBuddy Code CLI** 与 Node.js、一套迷你 Linux 一起打进 APK；仓库同时提供 **Godot 4.3 引擎启动壳**与云端出包链，目标是手机上的 WorkBuddy + Godot AI 游戏引擎。装上就能在安卓平板/手机上使用 WorkBuddy 的 Web UI，不需要电脑。

> 非官方项目：CLI 由构建脚本从 npm 官方包下载，仓库只提供构建脚本，不分发二进制。

## 适用环境

| 项目 | 要求 |
| --- | --- |
| 系统 | **Android 8.0（API 26）及以上**，`targetSdkVersion=28` |
| 架构 | **仅 arm64-v8a（aarch64）** |
| 内存 | 建议 **4GB 以上**，8GB 更稳 |
| 存储 | APK 约 166MB；首次解压后约 **500MB** |
| Root | **不需要**（proot 用户态容器） |
| WebView | 系统 Android System WebView（Chromium 内核） |
| 网络 | 首次启动不需要；登录与模型调用需要 |

**不适用**：x86/x86_64 模拟器、Windows Subsystem for Android、32 位 ARM 设备、Android 7 及以下。

## 安装

1. 下载本页的 `workbuddy.apk`
2. 允许「未知来源」后安装（系统提示「为旧版 Android 构建」属正常）
3. 首次启动解压 CLI 与 Node.js，约 1–2 分钟；之后秒开

## 功能

WorkBuddy Code CLI 自带 Web UI · 内置终端（Ubuntu 24.04 + bash）· 会话、记忆与登录态持久化 · 直接编辑 `/sdcard` · 后台保活 · 升级不丢数据 · 本地 Web UI 启用密码鉴权并自动登录 · 切后台回前台黑屏时重建 WebView · 服务端进程退出后自愈重拉 · WebView 文件上传/下载 · 日志缓冲写与 1MB 轮转

首次启动时若 `/sdcard/Download/codebuddy-backup.tar.gz` 存在，会自动导入其中的 `.codebuddy` 与 `.copilot` 数据。

## AI 游戏引擎闭环（本版新增）

- `godot/universe/`：Universe 宇宙工程（Godot 4.3 / GL Compatibility），左旋转/右平移/双指缩放交互，无 HUD 与 UI
- `.github/workflows/build_godot_web.yml`：云端 Godot headless 导出 Web 产物并上传 artifact
- 设备侧编排（`scripts/ai_loop.mjs`、`scripts/device_mcp.mjs`）：校验工程文本、触发 CI、一键部署产物并起静态服务
- WebView 打开 `http://127.0.0.1:18082/` 即可运行导出的 Godot 内容；完整闭环见 `doc/AI_GAME_ENGINE_LOOP.md`

> Godot 运行时尚未并入本 APK；当前通过 Web 导出产物在 WebView 中运行，单 APK 合并是下一步。

## 源码

见仓库内 `scripts/fetch-assets.sh` 与 `build.sh`，本地产物为 `build/workbuddy.apk`。

---

**免责声明**：非官方项目，与 Microsoft 无关联。Release 中的 APK 是作者的个人自用构建，不为再分发目的提供；仓库只包含构建脚本，组件由使用者自行从官方地址下载。随包分发的 proot 来自 Termux，GPLv2（https://github.com/termux/proot）。使用风险自担。
