# AI 小游戏平台（Android）

[English](README.en.md) | 中文

> 手机上的 **AI 小游戏平台**：竖屏游戏大厅里跑 18 个小游戏，同时保留 WorkBuddy Code CLI 的 AI 会话、内置终端与自动化闭环。平台编排见 [doc/AI_GAME_ENGINE_LOOP.md](doc/AI_GAME_ENGINE_LOOP.md)。

把 **WorkBuddy Code CLI**、Node.js、一套迷你 Linux、内置 git 运行时与本仓库工作树一起打进 APK。装上就能在安卓平板/手机上玩 three.js / Godot Web 小游戏，也能用 WorkBuddy 的 Web UI，不需要电脑。产品层已与 WorkBuddy 品牌脱钩（App 名、图标、通知统一为「AI 小游戏平台」），但**底层仍依赖 CLI**：`127.0.0.1:18081` 是其 Web UI，CLI 的 `SessionStart` hook 拉起平台服务。

> 非官方项目：CLI 由构建脚本从 npm 官方包下载，仓库只提供构建脚本，不分发二进制。

## 平台形态

- **游戏大厅**：`http://127.0.0.1:18082/`，服务端按部署目录生成卡片，`/__games` 出清单；App 的悬浮 ☰ 面板顶部固定「游戏大厅 / AI助手 / 同步最新 / 刷新」按钮与右上角红色 ✕ 关闭（游戏列表单独滚动），可切游戏、回大厅、开 AI 助手悬浮框、同步最新与刷新。悬浮框可拖动/缩放/收起，并有明显的红色关闭按钮。
- **18 个作品**：4 个 Godot 工程（`godot/afpc`、`cogito`、`pong`、`roguelite`）+ 14 个静态旁路（`three/<id>/` 下的 three.js / Vite / 单 HTML / 纯 ESM 作品）。`meta.json` 可声明横竖屏，产物都放在工作区的 `godot-web/<id>/`。
- **自动闭环**：服务每 5 分钟自动 `git fetch` + ff-only 合并 main（也可面板「同步最新」）；guard 自动发现新游戏并各起一条 watch，Godot 工程 headless 导出、静态旁路直接同步并注入刷新片段，页面轮询 `__build` 自动重载。删掉 `three/<id>/` 或 `godot/<id>/` 会自动回收部署目录。
- **路线收敛**：新作品一律走 `three/<id>/` 静态旁路；Godot 主线冻结为现有 4 个工程，4.3 引擎与 Web 导出模板按需维护（`/__upgrade`），缺模板时 guard 跳过本地导出 watch 而不是反复报错。CI 出包（`afpc`）与云端编排保留但不扩张。
- **通知**：前台服务常驻通知降为 `IMPORTANCE_MIN`，文案「后台服务运行中 · 点击打开游戏大厅」；CLI 任务完成时由 `Stop` hook 经 18082 的 `/__notify` 队列发一条「AI 任务完成」通知。

## 免责声明

- 本项目**非官方**，与 Microsoft Corporation 无任何关联，未获其授权、赞助或背书。
- 仓库中**不包含**任何微软的二进制或源码；`scripts/fetch-assets.sh` 只是让**使用者自己**从官方地址下载组件。
- Release 中提供的 APK 是作者的**个人自用构建**，用于在自有设备上运行，不为再分发目的提供；如需使用，建议自行 `bash build.sh` 构建。
- 随 APK 分发的 **proot** 来自 Termux，采用 **GPLv2** 许可，源码见 <https://github.com/termux/proot>。
- 各小游戏的许可与署名见对应目录的 `CREDITS.md`；上游素材按其原许可使用。
- 使用本项目产生的任何合规责任由使用者自行承担。

## 它能做什么

- **AI 小游戏平台**：竖屏大厅、18 个作品、自动同步与自动出包、页面自动刷新、横竖屏按 `meta.json` 切换
- **AI助手**：悬浮 ☰ 面板顶部的橙色高亮按钮，随时可点；打开一个可拖动/缩放的 CLI 悬浮框，边玩边看 AI 会话（红色 ✕ 关闭、灰色 — 收起）
- **WorkBuddy Web UI**：`codebuddy --serve` 界面，原生全屏 WebView 呈现（`127.0.0.1:18081`）
- **集成终端**：APK 内自带 Ubuntu 24.04 + bash、Node.js 22 与内置 git 运行时
- **会话、记忆与登录态持久化**：放在 `persist/`，升级 App 不清空
- **直接改手机上的文件**：`/sdcard` 挂进 Linux
- **离线可用**：CLI 与平台服务都跑在设备本地
- **后台保活**：前台服务常驻，切到别的 App 不会掉线
- **本机鉴权**：CLI 用 `--auth password` 生成随机密码，App 首次自动带密码登录并保存 30 天会话；日志里的密码已脱敏
- **文件上传/下载**：Web UI 里可选本机文件，下载交给系统 DownloadManager

## 结构

```
APK (assets)
├── rootfs.tar.gz        Ubuntu 24.04 base (aarch64)
├── cli.tar.gz           WorkBuddy Code CLI（npm @tencent-ai/codebuddy-code）
├── node.tar.gz          Node.js 22 LTS (arm64)
├── git.tar.gz / git-meta.tar.gz   内置 git 运行时与仓库元数据
├── repo.tar.gz          本仓库工作树（受版本控制的文件）
├── proot + loader       Termux 的 proot 与加载器
└── ca-certificates.crt  根证书（CLI 的 HTTPS 需要）
        │ 首次启动解压到应用私有目录
        ▼
proot -0 -r rootfs …  /opt/node/bin/node /opt/workbuddy-cli/bin/codebuddy --serve --port 18081
        └─ CLI SessionStart hook → scripts/ensure-universe.mjs → 18082 静态服务 + 各游戏 watch
        ▼
全屏 WebView → 游戏大厅 18082 / WorkBuddy 页 18081
```

`persist/` 里的目录会挂进 Linux：

| 宿主机 | 容器内 | 内容 |
| --- | --- | --- |
| `persist/.codebuddy` | `/root/.codebuddy` | 会话、记忆、登录态与配置（含 `Stop` hook） |
| `persist/.copilot` | `/root/.copilot` | Copilot 相关配置 |
| `persist/workspace` | `/root/workspace` | 工作区（含 `workbuddy-godot/` 仓库与 `godot-web/` 产物） |

此外 `/sdcard` 直接挂到容器内同名路径。首次启动时若 `/sdcard/Download/codebuddy-backup.tar.gz` 存在，会自动导入其中的 `.codebuddy` 与 `.copilot` 数据。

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

## 构建

需要一台 **aarch64 Linux**（aapt2 用的是 ARM 构建）、**JDK 17**、**Node.js 18+**。

```bash
bash scripts/fetch-assets.sh      # 下载 CLI、Node.js、Ubuntu rootfs、proot、aarch64 aapt2；末尾跑 pack-bootstrap.sh 打内置仓库
bash build.sh                     # 产出 build/workbuddy.apk
adb install -r build/workbuddy.apk
```

`fetch-assets.sh` 会自己查 npm 上的最新 CLI 版本，所以换版本不用改代码。图标资源在 `app/res/mipmap-*/ic_launcher.png`（5 个密度），直接替换即可；也可改 `icon-src.webp` 后跑 `npm run icon` 重新生成。

## 安装与首次启动

- 直接安装 APK（需要允许「未知来源」）
- 首次启动会把约 500MB 解压到应用私有目录，约 1–2 分钟；之后秒开
- 系统提示「为旧版 Android 构建」属正常
- 登录与模型调用需要网络；平台内容（游戏、脚本）会自动同步 main

## 已知限制

- 只支持 **arm64** 设备
- 首次启动较慢（解压），界面会显示进度
- `targetSdkVersion=28`：这是为了允许在应用私有目录里执行 Linux 程序
- 平台内容自动同步，但 App / CLI 本体升级仍需重新安装 APK
- 外部 Godot 仓库适配成本较高（版本碎片、导出模板、GDExtension、原生输入），新作品走静态旁路

## CI

打 `v*` tag 会在 `ubuntu-24.04-arm` 上自动构建并把 APK 附到 Release（见 `.github/workflows/release.yml`）；`build_godot_web.yml` 是可选的 Godot Web 云端导出。

## 许可

代码以 MIT 许可发布，见 [LICENSE](LICENSE)。

非官方项目，与 Microsoft 无关联；仓库只包含构建脚本，组件由使用者自行从官方地址下载。各小游戏与其素材遵循各自上游许可，见目录内 `CREDITS.md`。

## 单 APK + 热更（已实现，v2.6.67 起为主产物）

独立 APK 通道已移除（v2.6.72 起不再构建/发布 `godot-vulkan.apk`）。Godot 4 Android 的本质
是一个 `libgodot_android.so`（60MB）+ 少量 Java 胶水（AAR `classes.jar` 0.33MB
与 AndroidX 依赖），游戏数据应当像其它作品一样由 auto-sync 热更下发，而不是打进 APK。

已验证的核心机制（2026-12-25）：把模板 APK 的 `assets/` 换成只有一个
`assets/_cl_`（`--main-pack /sdcard/Android/data/com.godot.game/files/native.pck`），
不打包任何游戏 assets，再把 afpc pck 推到该路径，Godot 原生运行时照样加载并以
60fps 渲染完整 3D 场景，连编译期生成的 autoload 消费器都正常工作。
`GodotHost.getCommandLine()` 是 Java 接口的 default 方法，`Godot.kt:getCommandLine()`
会把它追加到 `_cl_` 之后 —— 这是内嵌 Activity 按游戏 id 动态指定 pck 的接线点。

### Gradle 化结果

`build.sh` 的 aapt2 手工链会让 Godot dex 里的 R 常量与资源表 ID 不一致
（`layout/godot_app_layout` 0x7f090002 vs 0x7f030001）。现由 AGP 8.5.2 + Gradle 8.9
统一编译 `godot-lib-arm64.aar`（22MB release asset）、AndroidX 与 Kotlin stdlib，
AGP 生成的 `org.godotengine.godot.R` 与资源表天然一致，实测
`layout/godot_app_layout = 0x7f090002`，与 Godot Java 层完全对齐。

主 Activity 路由到本 APK 内的 `.GodotGameActivity`（继承 `GodotActivity`），
覆盖 `getCommandLine()` 返回 `--main-pack <filesDir>/native.pck`；APK 内置初始 pck，
后续由 auto-sync 从 `/sdcard/Download/DSH-Go/godot-web/<id>/native.pck` 热更覆盖。
真机验证：单 APK 启动内嵌 Vulkan 运行时，60fps 渲染 afpc 3D FPS 场景，
LOD 消费器正常。手工 `build.sh` 仍保留作 legacy，CI 主产物已切到 Gradle 版。

### 新作品接入 Vulkan 原生通道

`godot/golden-temple/` 是第一个从 three.js/WebGL2 移植到 Godot 4 Vulkan 的作品：
`temple.gd` 程序化生成主殿、五层宝塔、池塘与 120 棵树（重复构件走
`MultiMeshInstance3D`），`Camera3D` 支持拖拽自由旋转与缩放，HUD 实时报 fps。

接入方式（可复用于其它作品）：
1. 写 Godot 4 工程与 `export_presets.cfg` 的 Android 预设；
2. `scripts/godot-asset-compiler.py --project <工程> --platform android-vulkan`
   产出 pck（切 Vulkan mobile renderer、几何扫描、LOD 消费器接线、自动恢复工程）；
3. pck 放进 `three/<id>/native.pck`，由 three-watch 部署到 `godot-web/<id>/`；
4. `three/<id>/meta.json` 声明 `runtime: godot-vulkan`；
5. 主 App 的 `switchGame()` 从 18082 拉 `http://127.0.0.1:18082/<id>/native.pck`
   到私有目录，再由 `GodotGameActivity` 用 `--main-pack` 启动内嵌引擎。

CI 会在每次发版时用资产编译器重建 golden-temple 的 pck，并在产物变化时提交回
main，设备侧 auto-sync 自动热更。对比数据：原 WebGL2 版 2324 万三角形、构建 142 秒、
稳定 1.2fps；Vulkan 移植版 60fps。原 three.js 版仍保留，`?freecam=1` 为实验入口。

## RenderDoc 抓帧

用抓帧取代"截图 + 录屏肉眼看"，直接看 Vulkan pass / draw call / attachment。

**已就绪**：PC 端 RenderDoc 1.47（`C:\Program Files\RenderDoc`，含 `renderdoccmd` /
`qrenderdoc`）、设备已装 `org.renderdoc.renderdoccmd.arm64`、目标是内嵌的
Godot 4 Vulkan mobile renderer。非 root 设备要注入 GPU debug layer 必须让 App
`debuggable`，所以 CI 额外产出 `workbuddy-rdoc.apk`（`rdoc` buildType：与 release
同内容同签名，仅 `debuggable true`），可直接 `adb install -r` 覆盖现网包。

设备侧开 layer：

```bash
adb shell settings put global enable_gpu_debug_layers 1
adb shell settings put global gpu_debug_app io.dsh.workbuddy
adb shell settings put global gpu_debug_layers VK_LAYER_RENDERDOC_Capture
adb shell settings put global gpu_debug_layer_app org.renderdoc.renderdoccmd.arm64
adb shell am force-stop io.dsh.workbuddy
```

启动后 `adb logcat | grep -i renderdoc` 应出现 `GraphicsEnvironment: Vulkan debug
layer list: VK_LAYER_RENDERDOC_Capture` 与 `vk_layer.cpp(110) - Registering Vulkan
hooks`，即注入成功（GLES layer 也会注入，可顺带抓 WebView 的 WebGL2 帧）。

PC 端 `qrenderdoc` → `File → Connect to Remote Server` → `adb://<设备序列号>`，
选中 `io.dsh.workbuddy` 启动/注入后点 `Capture Frame`（或 F12），`.rdc` 落盘。
要抓原生通道的帧，先 `--es game golden-temple` 之类进 `GodotGameActivity` 再抓。

抓到的 `.rdc` 交给 `scripts/rdoc-frame-report.py`：它用 `renderdoccmd convert`
转成 XML capture 与 `chrome.json` 时间线，再统计 pass / draw call / shadow、glow、
outline 等关键字，输出 `build/rdoc-report.json`。这样查"人物残影"这类问题能直接
看到 4-splits CSM shadow pass、glow 的 downsample/upsample 链与角色描边 pass，
不用靠截图猜。

### MCP / headless（无人工 GUI 操作）

确实不需要手动点 GUI：`renderdoc-mcp`（PyPI 0.2.7）用自带的 `renderdoc.pyd`
做 **headless Replay API 回放**，本机已装在 `dl/rdoc-mcp-venv`（Python 3.13 +
`mcp<2`），实测 stdio 握手成功、**43 个工具**（`open_capture`、
`get_frame_overview`、`list_actions`、`get_pipeline_state`、`pixel_history`、
`save_texture`、`analyze_render_passes` 等），可让 AI 直接读帧分析：

```bash
uv venv --python 3.13 dl/rdoc-mcp-venv
uv pip install --python dl/rdoc-mcp-venv/Scripts/python.exe 'mcp<2' renderdoc-mcp
```

MCP 客户端配置（CodeBuddy / Claude Code / Codex 的 mcpServers）：

```json
{ "mcpServers": { "renderdoc": {
  "command": "uvx", "args": ["--python", "3.13", "--with", "mcp<2", "renderdoc-mcp"]
} } }
```

注意 `mcp 2.x` 把 `FastMCP` 改名成 `MCPServer`，必须固定 `mcp<2`；捆绑的
`renderdoc.pyd` 编译给 Python 3.13，宿主 Python 版本必须匹配。

**抓帧那一步**：Android 的 `localabstract:renderdoc_39920` remote server 由
qrenderdoc 负责在设备上拉起（直接从 apk 提取 `librenderdoccmd.so` 手动运行会
segfault，已实测），所以 qrenderdoc 进程仍会出现，但可用 `--ui-python` 脚本把
连接与操作全部自动化、无需点击：

```bash
"/c/Program Files/RenderDoc/qrenderdoc.exe" --ui-python scripts/rdoc-ui-capture.py
```

脚本内省确认可用 `pyrenderdoc.Replay().ConnectToRemoteServer` / `PingRemote` /
`CopyCaptureFromRemote` / `GetCaptureFile`、`GetCaptureDialog().UpdateRemoteHost`
以及 `renderdoc.CreateRemoteServerConnection` 等 API，执行日志落在
`build/rdoc-capture-log.json`。抓到 `.rdc` 后交给 MCP 或
`scripts/rdoc-frame-report.py`（CLI/CI 用），全程不再需要肉眼看截图。

### 实测：完全无人工 GUI 操作的抓帧链（2026-12-28）

`qrenderdoc --ui-python` 的脚本在 Qt 主线程同步执行，QTimer 回调不触发，
`pyrenderdoc` 的 UI 对象会阻塞事件循环；直接用内嵌的 **`renderdoc` 1.47 Python
绑定**做 headless 控制即可。关键发现：`TargetControl` 的 `ident` 不是
`EnumerateRemoteTargets` 的返回值，而是 `adb forward --list` 里映射
`localabstract:renderdoc_38920` 的 PC 端 TCP 端口（本例 38960）。

```bash
# 1. 设备 remote server（qrenderdoc 也会自动做）
adb shell am start -n org.renderdoc.renderdoccmd.arm64/.Loader -e renderdoccmd remoteserver
adb forward tcp:38969 localabstract:renderdoc_39920
# 2. 目标 App 前台且 Vulkan 场景在跑（debuggable 包会弹 16KB 页大小兼容框，先点掉）
adb shell am start -n io.dsh.workbuddy/.MainActivity --es game golden-temple
# 3. headless 触发抓帧（脚本自动找 ident、TriggerCapture、收 NewCapture）
"/c/Program Files/RenderDoc/qrenderdoc.exe" --ui-python scripts/rdoc-headless-capture.py
# 4. 拉回并出结构化报告
adb pull /storage/emulated/0/Android/media/io.dsh.workbuddy/files/RenderDoc/<frame>.rdc build/frame.rdc
python scripts/rdoc-frame-report.py build/frame.rdc
```

实测抓到 `api=Vulkan, captureId=1, frameNumber=1739, 21MB` 的帧，报告：
1534 个 chunk、driver Vulkan、AppName `Golden Temple (Vulkan)`、Engine
`Godot Engine`、207 个 draw、17 个 render pass、426 次 bind、11 个 barrier、
1 次 present。整个过程不需要点击 Capture Frame，也不靠截图判断。

**MCP 版本限制**：`renderdoc-mcp` 捆绑的 Replay 运行时是 1.30，读 1.47 抓的
Vulkan capture 会报 `incompatible version 32, newest supported 25`，所以 AI 分析
1.47 的帧要么用 1.30 设备端 apk 重抓，要么换成基于本机 `renderdoc.dll` 1.47 的
MCP 实现（`bliu96/renderdoc-mcp` / `renderdoc-mcp-ultimate`）。当前稳定可用的是
`renderdoccmd convert` + `rdoc-frame-report.py` 这条 CLI 分析链。

### 换成 1.47 的 MCP（已跑通）

试过直接把 1.47 的 `renderdoc.dll` 覆盖进 `renderdoc-mcp` 的 lib 目录，
`renderdoc.pyd` 是 1.30/1.43 的 SWIG 绑定，与 1.47 DLL ABI 不匹配
（`DLL load failed: The specified procedure could not be found`），已恢复。

`scripts/rdoc-mcp-147.py` 是**基于本机 RenderDoc 1.47 `renderdoccmd convert`
的 MCP Server**，5 个工具：`open_capture`、`get_frame_overview`、
`list_actions`、`get_api_call_counts`、`get_timeline`。实测握手成功并用
`build/frame.rdc`（1.47 Vulkan capture）返回：driver Vulkan、AppName
`Golden Temple (Vulkan)`、Engine `Godot Engine`、1534 chunk、207 draw、
17 pass、426 bind、11 barrier、1 present、top API `vkCmdPushConstants(207)` /
`vkCmdDrawIndexed(205)`，并能按 API 名过滤列出具体 chunk。

```bash
dl/rdoc-mcp-venv/Scripts/python.exe scripts/rdoc-mcp-147.py
```

客户端 `mcpServers` 配置：

```json
{ "mcpServers": { "renderdoc-147": {
  "command": "uvx", "args": ["--python", "3.13", "--with", "mcp<2",
                             "python", "scripts/rdoc-mcp-147.py"]
} } }
```

至此「headless TargetControl 抓帧 → 1.47 MCP 工具读帧」闭环，AI 可直接
用 `get_frame_overview` / `list_actions` 查 shadow pass 与 draw call，
不再受 1.30 Replay 运行时版本限制。

### 抓帧后必须恢复日常状态

`workbuddy-rdoc.apk`（debuggable）+ `VK_LAYER_RENDERDOC_Capture` 会让 RenderDoc
GLES layer 把 `Unsupported function used: glGetGraphicsResetStatusKHR` 之类的
警告画成屏幕 overlay，与游戏 HUD 叠成文字重影，看起来像"残影"；状态栏还会出现
`Capturing OpenGL ES.`。排查完务必：

```bash
adb shell settings put global enable_gpu_debug_layers 0
adb install -r workbuddy.apk   # 换回 release 包，同签名可直接覆盖
```

2026-12-28 实测：恢复后左上角 HUD 干净，无叠加文字。此前巨构的 CSM 长影
（关角色 cast_shadow）、人物复制/描边错位、快速甩视角的 glow 拖尾均已排除
（119 帧 10fps 抽帧 + 9 帧人物区域放大复核）。
