# WorkBuddy + Godot：手机版 AI 游戏引擎编排闭环

目标：把本仓库改造成**一个 APK = WorkBuddy CLI / Web UI（AI 层）+ Godot 运行时（引擎层）**的手机版 AI 游戏引擎。

ZEngine 引擎本体与 Wandering Blade demo（`games/wuxia`）都留在 zengine 仓库、不再动；本仓库只保留 Godot 引擎启动壳与设备侧编排。

约束：**只有手机**。所以闭环收敛为 —— 手机负责"AI 编排 + 运行"，编译和出包交给 GitHub Actions 云端。

## 当前形态（阶段 1：Web 导出先行，零 APK 改动）

| 部件 | 作用 |
| --- | --- |
| `godot/boot/` | 极简 Godot 4.3 引擎启动壳（`project.godot`、Android + Web 导出 preset、空场景 + `main.gd`），AI 往里生成内容 |
| `.github/workflows/build_godot_web.yml` | `workflow_dispatch` → 云端 Godot 4.3 headless 导出 Web 产物 → `upload-artifact`（`workbuddy-godot-web-<run_number>`） |
| `scripts/godot_web_serve.mjs` | 设备侧 Node 静态服务（默认 `/sdcard/Download/DSH-Go/godot-web`、18082），带 COOP/COEP 头供 wasm 多线程使用 |
| `scripts/godot_web_deploy.mjs` | 一键部署：查最近成功的 run → 下载 artifact → 纯 Node 解压（不需 unzip）→ 可选 `--serve` 自动起静态服务 |
| `.mcp.json` + `scripts/ai_loop.mjs` + `scripts/device_mcp.mjs` | 设备侧编排：`validate_project` / `trigger_build` / `deploy_godot_web` / `project_root`，只用 Node 内置模块 |

CLI 在 proot 里以 `/root/workspace` 为工作目录（宿主 `persist/workspace`），`/sdcard` 已挂进容器（`app/src/io/dsh/workbuddy/Boot.java:273,277`）。把本仓库放到 `/root/workspace/workbuddy-godot` 并从那里启动 CLI，就会自动加载 `.mcp.json`。

## 准备

- Node 22：proot 自带，无需安装
- GitHub token：放到 `/root/workspace/.github-token`（或环境变量 `GITHUB_TOKEN`），需 `actions: write`；**不要写进仓库**
- 项目级 MCP 首次连接需批准，非交互模式用 `--settings '{"enableAllProjectMcpServers": true}'`

## 闭环

1. **AI 改文本**：`godot/boot/scripts/*.gd`、`scenes/*.tscn`、`project.godot`
2. **本地校验**（纯文本，秒级）：`node scripts/ai_loop.mjs`，输出工程文件、GDScript 与场景列表
3. **触发云端导出**：`node scripts/ai_loop.mjs --trigger`（默认 `build_godot_web.yml`），或 MCP 工具 `mcp__workbuddy-device__trigger_build`
4. **一键部署**：`node scripts/godot_web_deploy.mjs --serve`（或 MCP 工具 `mcp__workbuddy-device__deploy_godot_web`）—— 下载最近一次成功的 artifact、解压到 `/sdcard/Download/DSH-Go/godot-web`、静态服务没起就自动起
5. WebView 打开 `http://127.0.0.1:18082/` —— `MainActivity.routeUrl` 把本机地址留在 WebView 内
6. 再改文本 → `--trigger` → `--serve` 部署 → reload，闭环重复

## 让 CLI 接管

```sh
codebuddy --settings '{"enableAllProjectMcpServers": true}' -p \
    "校验 Godot 工程，改 scripts/main.gd 的移动速度，然后触发 Web 导出"
```

固定 MCP 集合用 `--mcp-config ./.mcp.json --strict-mcp-config`。

CLI 已启用 `--auth password`：调 `/api/v1/*` 要带 `gateway_session` Cookie 或 `Authorization: Bearer <password>`（密码由 CLI 启动时生成，App 首次自动登录并保存 30 天会话）。

## 下载新版本 APK（加速）

Release 资产从 GitHub CDN 单连接下载可能很慢。设备上用仓库自带的 `pdl.js` 做 16 并发分片下载（支持断点续传）：

```sh
node scripts/download_release.mjs                  # 最新 Release → /sdcard/Download/workbuddy.apk
node scripts/download_release.mjs --tag v2.6.3     # 指定版本
node scripts/download_release.mjs --conn 8 --out /sdcard/Download/wb.apk
```

脚本先查 GitHub Release API 拿最新 tag 与 `workbuddy.apk` 地址，再交给 `pdl.js` 分片下载。CDN 对 Range/并发不稳时会 `fetch failed`，**重跑同一命令即可续传**（分片保存在 `<out>.parts/`）。下载完按系统「未知来源」流程手动安装。

## 下一步：单 APK 合并

- CI 导出 Godot Android（非 Gradle、arm64-v8a）→ 提取 `.so` + `.pck` + dex
- 并入 `build.sh` 的 `aapt2` / `d8` 链；**锁 `targetSdk=28`**（`app/AndroidManifest.xml:7`，否则 proot 的 ELF 被 W^X 禁掉）
- 双 Activity（WebView + Godot）、生命周期与内存协调
- 编排从"改文本 → 重导"进一步做到运行时热重载

## 边界

- 这是"改文本 → 云端导出 → 运行 → 再改文本"的**离线迭代**，不是运行时 AI 推理
- Web 导出产物的 wasm 内存受手机限制；COOP/COEP 头由静态服务提供
- CI 用 `ubuntu-latest`（x86_64），因为官方 Godot 4.3 Linux 编辑器是 x86_64；arm64 本机/手机跑不了这个编辑器，导出只能交给 CI。首次会下载约 1GB 导出模板（已加 `--retry 3`）
- 产物形态：`index.html` / `index.js` / `index.wasm` / `index.pck` 及 worklet/worker 辅助文件；workflow 的 `Verify artifacts` 与静态服务都按这套命名处理
