**AI 小游戏平台（Android）**：把 WorkBuddy Code CLI、Node.js、迷你 Linux、内置 git 运行时与平台工作树一起打进 APK。装上就能在手机/平板的竖屏大厅里玩 18 个小游戏，同时保留 WorkBuddy Web UI、内置终端与 AI 会话，不需要电脑。

> 非官方项目：CLI 由构建脚本从 npm 官方包下载，仓库只提供构建脚本，不分发二进制。产品层已与 WorkBuddy 品牌脱钩（`zentia/ai-game-platform`），但底层仍依赖 CLI 与其 `SessionStart` hook。

## 适用环境

| 项目 | 要求 |
| --- | --- |
| 系统 | **Android 8.0（API 26）及以上**，`targetSdkVersion=28` |
| 架构 | **仅 arm64-v8a（aarch64）** |
| 内存 | 建议 **4GB 以上**，8GB 更稳 |
| 存储 | APK 约 **290MB**；首次解压后约 **500MB+** |
| Root | **不需要**（proot 用户态容器） |
| WebView | 系统 Android System WebView（Chromium 内核，需 WebGL2） |
| 网络 | 首次启动不需要；登录、模型调用与同步仓库需要 |

**不适用**：x86/x86_64 模拟器、Windows Subsystem for Android、32 位 ARM 设备、Android 7 及以下。

## 安装

1. 下载本页的 `workbuddy.apk`
2. 允许「未知来源」后安装（系统提示「为旧版 Android 构建」属正常）
3. 首次启动解压 CLI、Node.js 与内置仓库，约 1–2 分钟；之后秒开

## 功能

- **游戏大厅**：`http://127.0.0.1:18082/`，18 个作品（4 个 Godot 工程 + 14 个静态旁路），`meta.json` 声明横竖屏；悬浮 ☰ 面板顶部固定「游戏大厅 / AI助手 / 同步最新 / 刷新」按钮与红色 ✕ 关闭，列表单独滚动
- **AI助手**：面板顶部橙色高亮按钮，随时打开可拖动缩放的 CLI 悬浮框（红色 ✕ 关闭、灰色 — 收起）
- **自动闭环**：服务每 5 分钟同步 main，guard 自动发现游戏并起 watch，Godot headless 导出 / 静态旁路同步 + 刷新片段，页面轮询 `__build` 重载；删除工程自动回收产物
- **自动出包链**：本地 4.3 watch、CI 云端导出（`build_godot_web.yml`）与 `/__upgrade` 按需安装引擎模板
- **通知**：常驻前台服务通知降到最低打扰；CLI 任务完成经 `Stop` hook 发一条「AI 任务完成」通知
- **CLI 底座**：WorkBuddy Web UI（`127.0.0.1:18081`）、内置终端（Ubuntu 24.04 + bash + Node.js 22 + git）、会话/记忆/登录态持久化、直接编辑 `/sdcard`、后台保活、升级不丢数据、密码鉴权并自动登录、切后台回前台黑屏时重建 WebView、服务端退出自愈重拉、文件上传/下载、日志缓冲写与 1MB 轮转

首次启动时若 `/sdcard/Download/codebuddy-backup.tar.gz` 存在，会自动导入其中的 `.codebuddy` 与 `.copilot` 数据。完整编排见 `doc/AI_GAME_ENGINE_LOOP.md`。

## 源码

见仓库内 `scripts/fetch-assets.sh`、`scripts/pack-bootstrap.sh` 与 `build.sh`，本地产物为 `build/workbuddy.apk`。各小游戏的许可与署名见对应目录的 `CREDITS.md`。

---

**免责声明**：非官方项目，与 Microsoft 无关联。Release 中的 APK 是作者的个人自用构建，不为再分发目的提供；仓库只包含构建脚本，组件由使用者自行从官方地址下载。随包分发的 proot 来自 Termux，GPLv2（https://github.com/termux/proot）。使用风险自担。

- **Godot 4 Vulkan 原生通道**：CI 新增 `godot-vulkan.apk`（约 92MB，与主 App 同签名）。
  安装后可在 `meta.json` 声明 `"runtime": "godot-vulkan"`，或用
  `adb shell am start -n io.dsh.workbuddy/.MainActivity --es game pong --es runtime godot-vulkan`
  体验；未安装时自动回退 WebView。构建链见 `scripts/godot-vulkan-channel.py`。
