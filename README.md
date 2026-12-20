# WorkBuddy for Android

[English](README.en.md) | 中文

> 目标：改造成 **WorkBuddy + Godot** 的手机版 AI 游戏引擎，编排闭环见 [doc/AI_GAME_ENGINE_LOOP.md](doc/AI_GAME_ENGINE_LOOP.md)。

把 **WorkBuddy Code CLI** 与 Node.js、一套迷你 Linux 一起打进 APK。装上就能在安卓平板/手机上使用 WorkBuddy 的 Web UI，不需要电脑。

> 非官方项目：CLI 由构建脚本从 npm 官方包下载，仓库只提供构建脚本，不分发二进制。

## 免责声明

- 本项目**非官方**，与 Microsoft Corporation 无任何关联，未获其授权、赞助或背书。
- 仓库中**不包含**任何微软的二进制或源码；`scripts/fetch-assets.sh` 只是让**使用者自己**从官方地址下载组件。
- Release 中提供的 APK 是作者的**个人自用构建**，用于在自有设备上运行，不为再分发目的提供；如需使用，建议自行 `bash build.sh` 构建。
- 启动图标取自 WorkBuddy 图标，仅用于个人构建，不代表官方。
- 随 APK 分发的 **proot** 来自 Termux，采用 **GPLv2** 许可，源码见 <https://github.com/termux/proot>。
- 使用本项目产生的任何合规责任由使用者自行承担。

## 它能做什么

- **WorkBuddy Web UI**：`codebuddy --serve` 界面，原生全屏 WebView 呈现
- **集成终端**：APK 内自带 Ubuntu 24.04 + bash 与 Node.js 22
- **会话、记忆与登录态持久化**：放在 `persist/` 目录，升级 App 不清空
- **直接改手机上的文件**：`/sdcard` 挂进 Linux
- **离线可用**：服务端跑在设备本地（`127.0.0.1:18081`）
- **后台保活**：前台服务常驻，切到别的 App 不会掉线
- **本机鉴权**：CLI 用 `--auth password` 生成随机密码，App 首次自动带密码登录并保存 30 天会话；日志里的密码已脱敏
- **文件上传/下载**：Web UI 里可选本机文件，下载交给系统 DownloadManager（落到 `Download` 目录）
- **日志可查**：长按界面任意处查看 `workbuddy-apk.log`，点按日志可重新加载页面

## 结构

```
APK (assets)
├── rootfs.tar.gz        Ubuntu 24.04 base (aarch64)
├── cli.tar.gz           WorkBuddy Code CLI（npm @tencent-ai/codebuddy-code）
├── node.tar.gz          Node.js 22 LTS (arm64)
├── proot + loader       Termux 的 proot 与加载器
└── ca-certificates.crt  根证书（CLI 的 HTTPS 需要）
        │ 首次启动解压到应用私有目录
        ▼
proot -0 -r rootfs …  /opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve --port 18081
        ▼
全屏 WebView → http://127.0.0.1:18081/
```

`persist/` 里的目录会挂进 Linux：

| 宿主机 | 容器内 | 内容 |
| --- | --- | --- |
| `persist/.codebuddy` | `/root/.codebuddy` | 会话、记忆、登录态与配置 |
| `persist/.copilot` | `/root/.copilot` | Copilot 相关配置 |
| `persist/workspace` | `/root/workspace` | 工作区（CLI 默认工作目录） |

此外 `/sdcard` 直接挂到容器内同名路径。首次启动时若 `/sdcard/Download/codebuddy-backup.tar.gz` 存在，会自动导入其中的 `.codebuddy` 与 `.copilot` 数据。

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

## 构建

需要一台 **aarch64 Linux**（树莓派、ARM 服务器、或者安卓上的 proot 都行）、**JDK 17**、**Node.js 18+**。

```bash
bash scripts/fetch-assets.sh      # 下载 WorkBuddy Code CLI、Node.js、Ubuntu rootfs、proot、aarch64 版 aapt2
bash build.sh                     # 产出 build/workbuddy.apk
adb install -r build/workbuddy.apk
```

`fetch-assets.sh` 会自己查 npm 上的最新 CLI 版本，所以换版本不用改代码。

想换图标：替换 `icon-src.webp`（正方形图），然后 `node make-icon.js`。

## 安装与首次启动

- 直接安装 APK（需要允许「未知来源」）
- 首次启动会把约 500MB 解压到应用私有目录，约 1–2 分钟；之后秒开
- 系统提示「为旧版 Android 构建」属正常
- 登录与模型调用需要网络

## 已知限制

- 只支持 **arm64** 设备
- 首次启动较慢（解压），界面会显示进度
- `targetSdkVersion=28`：这是为了允许在应用私有目录里执行 Linux 程序
- 没有实现自动更新，升级 CLI 版本需要重新构建并安装 APK；新版本会自动重新解压

## CI

打 `v*` tag 会在 `ubuntu-24.04-arm` 上自动构建并把 APK 附到 Release（见 `.github/workflows/release.yml`）。

## 许可

代码以 MIT 许可发布，见 [LICENSE](LICENSE)。

非官方项目，与 Microsoft 无关联；仓库只包含构建脚本，组件由使用者自行从官方地址下载。启动图标取自 WorkBuddy 图标，仅用于个人构建。
