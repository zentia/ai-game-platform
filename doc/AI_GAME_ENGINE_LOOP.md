# WorkBuddy + Godot：AI 小游戏平台

本仓库是手机上的 **WorkBuddy + Godot / three.js AI 小游戏平台**：App 主界面为竖屏游戏大厅，`godot/<id>/`（Godot 4.3 Web 导出）与 `three/<id>/`（three.js 旁路）各自被 `ensure-universe.mjs` 自动发现、自动出包、页面自动刷新。最初的 `godot/universe/` 宇宙工程已移除；下文命令示例改用现存的 `godot/cogito`、`godot/pong` 等工程。

约束：**只有手机**。实测 arm64 本机可跑官方 Godot 4.3 Linux 编辑器 headless 导出，所以主线闭环完全在设备侧；云端 CI 只作为可选出包路径。

## 路线收敛（2026-12-24）

当前 18 个作品里，Godot 工程只有 4 个（`godot/afpc`、`godot/cogito`、`godot/pong`、`godot/roguelite`），
静态旁路 14 个（`three/<id>/` 下的 three.js / Canvas 2D 与纯 ESM 游戏）。
外部 Godot 仓库的适配成本明显更高：引擎版本碎片化（3.6 / 4.3 / 4.5 / 4.7）、导出预设与模板、
4.5 GDExtension 无 Web 库、Godot 3 键鼠输入与 `user://` 存档，都需要逐个重做；而 three.js 旁路
已经形成稳定套路（Vite 产物入库 / 单 HTML 内联 / 上游素材按许可旁路 / 合成事件触摸层 / 移动端降档 / CDN 离线化）。
注意出包链本身是健康的：**自建**的 4.3 GDScript 工程一次 headless 导出即成功，痛点是「搬别人工程」。

**决策**：

1. **新作品一律走 `three/<id>/` 静态旁路**，不再主动适配外部 Godot 仓库；现有 4 个 Godot 工程保留不动，
   「AI 改 GDScript → 自动导出 → 页面自动刷新」这条创作闭环继续可用，但不再扩张。
2. **4.3 引擎与 Web 导出模板按需维护**：模板位于 rootfs 内（`~/.local/share/godot/export_templates/4.3.stable/`），
   新 APK 重解压 rootfs 会清掉它。缺模板时 `ensure-universe.mjs` 跳过本地 `godot-watch` 并在 guard 日志记
   `godot:... [needs-upgrade]`，不再每轮重启 watch 刷 "No export template found"；需要时由 PC 侧
   `GODOT_VERSION=4.3-stable GODOT_TEMPLATES_DIR=4.3.stable node scripts/stage-godot-upgrade.mjs --serve`
   下发，再 `GET /__upgrade?version=4.3-stable&templatesDir=4.3.stable&url=http://127.0.0.1:18083` 安装，
   成功后服务端自动跑一次 guard 恢复 watch。已有产物不依赖模板，大厅照常可玩。
   CI 出包（`godot/afpc` 走 `godot-ci-loop.mjs`）与云端编排保留但不扩张。

共用基础设施不受影响：`universe-serve.mjs` 的大厅 / `/__games` / MIME / 自动刷新、
`ensure-universe.mjs` 的游戏发现与残留回收、App 主界面 / 悬浮框 / 方向元数据都不区分引擎。


## 品牌与通知（2026-12-24）

产品层已与 WorkBuddy 品牌脱钩，但**底层仍依赖 WorkBuddy Code CLI**：`Boot.PORT=18081` 是 CLI 的
headless Web UI，Boot 靠它探活、CLI 的 `SessionStart` hook 靠它拉起 guard 与 18082 服务；
AI 会话、内置终端、悬浮框与 `.mcp.json` 都还在。因此保留 18081，只淡化品牌与通知：

- App 显示名、启动图标、前台服务通知渠道与标题统一为「AI 小游戏平台」；常驻通知降到
  `IMPORTANCE_MIN`，文案为「后台服务运行中 · 点击打开游戏大厅」，**不再显示 `localhost:18081`**
  （前台服务通知是 Android 强制要求，不能取消）。
- **任务完成通知**：`ensure-universe.mjs` 幂等地在 `persist/.codebuddy/settings.json` 挂一个
  `Stop` hook（照现有 `SessionStart` 结构复制），CLI 任务结束就跑 `scripts/notify-task-done.mjs`
  把摘要 POST 到 18082 的 `/__notify` 队列；`app/src/io/dsh/workbuddy/ServerService.java` 每 10s
  轮询取走，用 `ai-task-done` 渠道发一条可点开 App 的通知。服务未就绪时队列请求会被忽略，
  下一轮再试，不阻塞 CLI。
- GitHub 仓库已改名为 `zentia/ai-game-platform`，旧 URL 由 GitHub 301 重定向；打包脚本里的
  git remote 与 4 个脚本的 `DEFAULT_REPO` 已更新。代码内 `workbuddy-godot` 仍作为
  `persist/workspace/` 下的设备目录与包名标识保留，避免迁移工作树。

## 当前形态（Web 导出 + 设备侧自动刷新）

| 部件 | 作用 |
| --- | --- |
| `godot/<id>/` | Godot 工程：`project.godot`、Web 导出 preset、场景与脚本；watch 自动导出到部署目录并 bump `__build` |
| `scripts/godot-watch.mjs` | 自动闭环：监听工程文件 → headless 导出到干净暂存目录 → 同步到 `/sdcard/Download/DSH-Go/godot-web` → 注入 reload 片段 → 更新 `/__build` |
| `scripts/universe-serve.mjs` | 18082 静态服务，COOP/COEP 头 + `Cache-Control: no-store`（自动刷新必需） |
| `scripts/godot-shot.mjs` | Xvfb + llvmpipe 截图，`--wheel-in` 模拟滚轮、`--key` 发按键 |
| `.github/workflows/build_godot_web.yml` | `workflow_dispatch` → 云端导出 `universe-web-<run_number>` artifact |
| `scripts/ai_loop.mjs` / `device_mcp.mjs` / `godot_web_deploy.mjs` | 云端编排：`validate_project` / `trigger_build` / `deploy_godot_web` / `project_root`，只用 Node 内置模块 |

## AI 小游戏平台（多游戏）

`godot/<id>/` 下每个带 `project.godot` 的工程都是一个小游戏；`ensure-universe.mjs` 自动发现它们并各起一条 watch。产物按 id 落到 `/sdcard/Download/DSH-Go/godot-web/<id>/`，引擎运行时（`index.js` / `index.wasm` 等，与项目无关）只存一份在 `_engine/`，由 `universe-serve.mjs` 别名提供。

- `/`：游戏大厅（服务端动态生成卡片列表）
- `/__games`：游戏清单 JSON，App 的悬浮面板读取它来切游戏
- `/__workbuddy`：App 拦截后切回 WorkBuddy 页
- `/<id>/`：游戏页，内含相对路径的自动刷新片段轮询本目录的 `__build`

App 没有顶部页签条：WorkBuddy 页和游戏页都是沉浸式，悬浮按钮（可拖动并记住位置）唤出面板（切游戏 / 游戏大厅 / WorkBuddy / 同步最新 / 刷新），清单显示当前所在页；返回键按「日志 → 面板 → 大厅 → WorkBuddy」层层退出。切换游戏只是 `loadUrl`，不重建 WebView。

**手机上不需要敲命令**：`universe-serve.mjs` 常驻时每 5 分钟自动 `git fetch` + `merge --ff-only origin/main`（`GODOT_SYNC_MS` 可调、`GODOT_SYNC=0` 关闭），watch 感知文件变化自动重导、页面自动刷新；`GET /__sync` 查状态，`/__sync?go=1` 或面板「同步最新」按钮可立即触发。工作区有已跟踪文件改动或本地有独立提交时会跳过并在状态里给出原因，不会破坏设备侧正在做的修改。

CLI 在 proot 里以 `/root/workspace` 为工作目录（宿主 `persist/workspace`），`/sdcard` 已挂进容器（`app/src/io/dsh/workbuddy/Boot.java:273,277`）。把本仓库放到 `/root/workspace/workbuddy-godot` 并从那里启动 CLI，就会自动加载 `.mcp.json`。

## three.js 旁路（无引擎出包）

`three/<id>/` 下每个带 `index.html`（或 `build.mjs`）的目录也是一个小游戏，`ensure-universe.mjs` 自动发现并各起一条 `scripts/three-watch.mjs`。它与 Godot 主线并列、共用 18082 与大厅：

- **没有导出步骤**：JS 源文件即产物，watch 用内容哈希快照监听变化，把文件同步到 `godot-web/<id>/`，注入与 `godot-watch.mjs` 相同的自动刷新片段，写 `__build` 触发页面重载
- **vendor 本地化**：服务有 `COEP: require-corp`，CDN 脚本会被拦；首次运行把 `three.module.js` + `three.core.js`（r187，后者是前者的相对 import）下到 gitignored 的 `dl/three/`，再部署到共享的 `godot-web/_three/`，页面用 importmap 映射 `"three": "/_three/three.module.js"`。`THREE_CDN` 可换源，也可手动放文件到 `dl/three/`
- **命名约束**：服务 MIME 表没有 `.mjs`，ESM 文件一律用 `.js`；游戏目录内不要放名为 `index.js` 的文件（`universe-serve.mjs` 会把它别名到 Godot 的共享 `_engine/`）
- **移除游戏**：删掉 `three/<id>/` 或 `godot/<id>/` 即可；`ensure-universe.mjs` 会回收部署目录里「已不在现存 id 集合、且有 `__build` 或 `index.pck`」的残留（Godot/CI/three 产物都满足，`_engine`/`_three` 以 `_` 开头，CI 的 `afpc` 仍在 id 集合里），停掉对应 watch 并删掉 `godot-web/<id>/`，`/__games` 随之不再列出
- `renderer.domElement.id = 'canvas'` 可复用现有刷新片段里的 canvas 尺寸/触摸诊断

这是渲染层的旁路验证：`selfcheck.mjs` / `godot-shot.mjs` 的 Xvfb 截图与 xdotool 注入仍只覆盖 Godot 工程，three.js 游戏没有等价的真实渲染自检。

### 千峰之龙（内联构建旁路）

`three/thousand-peaks/` 是 [0xCodez/thousand-peaks](https://github.com/0xCodez/thousand-peaks)（MIT，含 three.js r180 的 MIT 声明，见目录内 `LICENSE` 与 `vendor/THREE-LICENSE`；取上游 `09a8c7e`）的适配版：90 秒纯代码生成的 three.js 影片，14 个 `src/NN_*.js` 模块共享 `window.K`，无 import、无素材、无网络请求。

- **`build.mjs` 钩子**：项目自带 `build.mjs` 时，`three-watch.mjs` 在同步文件后跑它、把 `src/` 14 个模块与 `vendor/three.iife.min.js` 内联成部署目录里的单个 `index.html`（约 1.6 MB，照上游 `tools/build.mjs` 的结构）。因此 AI 改 `src/02_film.js` 等纯文本 → watch 重建 → 页面自动刷新，仓库里不存生成物。自包含单页天然规避 `COEP: require-corp` 与 importmap/CDN 问题
- **移动端降档**：`src/shell.html` 在 `K.q` 解析前用 `history.replaceState` 写入 `shadow=1024`（上游默认 4096 阴影贴图）与 `dbg`（让 `K.fail` 错误显示到 `#err`）；`noaudio` 默认跳过 9 个 worker、约 570 MB 的 90 秒配乐合成，`?audio` 或「配乐」按钮可开启。`?nomobile` 恢复上游原行为
- **触摸控制**：手机无键盘，底部按钮派发合成 `KeyboardEvent` 到 `90_main.js` 的 keydown 处理（-5s / 暂停 / +5s / 静音 / 重播 / 配乐）；canvas id 改为 `canvas` 复用现有诊断片段，`window.onerror` 上报 `/__diag`，便于在 `.diag.log` 里排查 WebGL 失败
- 上游桌面基准为 1080p / Apple M4 约 20–30 ms 一帧，手机 WebView 上靠 `90_main.js` 的自适应分辨率降档，实际帧率与 WebGL2 渲染仍需在 App 里确认

### Unsung Vale（Vite 产物 + 触摸手柄）

`three/unsung-vale/` 是 [Leonxlnx/unsung-vale](https://github.com/Leonxlnx/unsung-vale) 的适配版：three.js 程序化生成的第三人称 RPG（2 km 可探索核心区）。代码 MIT（`LICENSE`），`public/audio` 是 CC BY 4.0 / CC0 第三方音频，署名与逐文件改动见 `CREDITS.md`，字体为 OFL 1.1（`FONTS-LICENSE.txt`）。

- **不在设备侧跑 npm/vite**：`bundle/` 里提交已构建的 Vite 产物（`--base=./`，约 1.5 MB JS/CSS/字体）。37 MB 的 `public/` 素材（高度图、`hero.glb`、音频）靠 `node scripts/stage-unsung-vale.mjs` 一次性浅克隆到 gitignored 的 `dl/unsung-vale/public/`，再由 `build.mjs` 按文件大小增量复制到部署目录；`--update` 可更新上游。沿用「仓库不含二进制」的隔离
- **路径与 MIME**：上游写死 `/world/…`、`/audio/…`、`/models/hero.glb`，已在 bundle 里改成相对路径以适配 `/unsung-vale/` 子路径；`universe-serve.mjs` 的 MIME 表补了 `.ogg` / `.woff2` / `.glb`。canvas id 改为 `canvas` 复用诊断片段，`window.onerror` 上报 `/__diag`
- **触摸手柄**：上游 `src/game/input.js` 只在 pointer lock 下读鼠标，手机 WebView 没有键盘/指针锁。`touch.js` 利用其 `Input.puppet` 脚本输入口（左半屏摇杆 + 右半屏视角拖动 + 12 个动作按钮），只在 `game.state === 'playing'` 时接管，标题/菜单/过场仍交给上游 UI；`look` 用 getter 让每帧只消费一次累计拖动量
- **移动端降档**：首次进入写 `localStorage` 的 low 预设（关阴影/体积云/反射，governor 目标 30fps），用户仍可在游戏设置里调高；`meta.json` 声明 `orientation: landscape`。上游开发机是 Radeon 780M 集显，手机上的实际帧率需在 App 里确认

### 毛线星球 / Yarn Planet（Vite 产物 + 原生触控）

`three/yarn-planet/` 是 [makerjackie/yarn-planet](https://github.com/makerjackie/yarn-planet)（MIT，取上游 `9ba74bf`）的适配版：背着线团在小星球上散步，走过的路变成彩线，两章各有独立页面与存档。上游所有模型/角色/着色器/音效都由代码生成，没有导入美术音频；许可与逐项改动见 `CREDITS.md`、`LICENSE`、`THIRD_PARTY_NOTICES.md`。

- **不在设备侧跑 npm/vite**：`node scripts/stage-yarn-planet.mjs` 在 PC 侧拉 tarball、`npm ci`，用 `vite build --base=./` 出相对路径静态包（约 1.7 MB，含两页 HTML / JS / CSS / 预览图）并提交到 `bundle/`；`build.mjs` 按大小增量复制到部署目录，`--update` 可重拉上游。`three-watch.mjs` 只给根 `index.html` 注入刷新片段，`chapter2/index.html` 不轮询 `__build`
- **离线化**：在线玩法依赖 Cloudflare Worker / Durable Object。把 `src/net/online.ts` 的 `apiOrigin()` 改成恒返回 `null`，`main.ts` 里所有在线分支都由 `origin` 判空，于是没有 WebSocket 重连和 `/api/threads` 404；标题页不再显示其他玩家留下的线，其余玩法与浏览器存档不变
- **子路径切换**：`chapterPath()` 改为按 `location.pathname` 推导部署根，`/yarn-planet/` ↔ `/yarn-planet/chapter2/` 互跳不再写死站点根。Vite `--base=./` 已把 `favicon.svg`、`assets/*` 都变成相对路径
- **移动适配沿用上游**：摇杆 / 跳跃 / 交互 / 收线按钮、`pointer: coarse` 画质预算、`canvas{touch-action:none}` 与 `overscroll-behavior:none` 原样保留；两端 HTML 只补 `user-scalable=no`、错误与未处理拒绝上报 `/__diag`，以及把 `#world canvas` 标成 `id="canvas"` 复用诊断片段。`meta.json` 声明 `orientation: landscape`。实际帧率仍需在 App 里确认

### Voxel Musou（纯 ESM + 合成事件触摸层）

`three/voxel-musou/` 是 [mike007jd/voxel-musou](https://github.com/mike007jd/voxel-musou)（MIT，取上游 `aba5fb8`）的适配版：体素无双动作游戏，赵云对 300 士兵，7 名武将 / 4 个战役 / 3 个试炼。上游是 Three.js r186 + 纯 ES modules + importmap，**没有构建步骤**，`vendor/three/` 自带引擎；`media/` 的 18 MB 宣传图/视频只被 README 引用，运行时不加载，故不纳入仓库。许可与逐项改动见 `CREDITS.md`、`LICENSE`。

- **vendor 即源码**：`node scripts/stage-voxel-musou.mjs` 拉 tarball，把 `index.html` + `src/` + `vendor/`（约 4.3 MB 文本）提交进目录；`build.mjs` 只需把两个子目录增量复制到部署目录（three-watch 的 `deploy()` 只复制根目录文件）。importmap 用 `./vendor/three/three.module.js`，天然是同源相对路径，不受 `COEP: require-corp` 影响
- **canvas id**：`canvas#c` 与 3 处 `getElementById('c')` 统一改成 `canvas`，复用现有诊断片段
- **触摸层**：上游 `src/core/input.js` 只处理键盘/鼠标/手柄，视角依赖 pointer lock。`touch.js` 用合成 `KeyboardEvent` 驱动左半屏摇杆（WASD）与 8 个动作按钮（攻/蓄/跳/闪/无双/复位/暂停/提示），视角用合成 `pointermove` 的 `movementX/Y`；在本 `document` 实例上覆盖 `pointerLockElement` 访问器让上游 `locked()` 为真，不真的请求指针锁。只在 `#hud` 可见且 `#menu` 隐藏时接管，标题/选人/暂停仍是原生 DOM 点击；两个触控垫用 `<button>` 避免上游全局 `pointerdown` 误判成攻击
- **移动端降档**：UA 为移动端时首次进入写 `?enemies=120`（默认 300 敌兵槽），保留上游自动 MSAA 降档；两端入口补 `user-scalable=no` 与 `/__diag` 错误上报。`meta.json` 声明 `orientation: landscape`，上游建议桌面 GPU，实际帧率需实机确认

### Papertrails（Vite 产物 + 暂存素材，上游自带触屏）

`three/papertrails/` 是 [xikhar/papertrails](https://github.com/xikhar/papertrails)（MIT，取上游 `5a284f7`）的适配版：Three.js r187 的立体书散步玩具，轻点/拖动地面行走，无尽程序化纸片村庄与森林。许可与逐项改动见 `CREDITS.md`、`LICENSE`。

- **构建与素材分离**：`node scripts/stage-papertrails.mjs` 在 PC 侧 `npm ci` + `npm run build`（上游 `base: './'` 已是相对路径），只把 HTML + 1 MB JS 提交到 `bundle/`；20 MB 的 `models/*.glb`、纸纹/图集贴图与清单 JSON 放进 gitignored 的 `dl/papertrails/public/`，由 `build.mjs` 按大小增量复制。`screenshots/` 只被 README 引用，不入库
- **上游自带触屏**：`src/player/controls.js` 原生支持 click / tap / drag 行走（pointer events + `touch-action:none` + 指针捕获 + A* 绕障），无需触摸适配层，只把底部提示改成中文的「轻点 / 拖动地面行走」
- **移动端降档**：默认 `quality=high`（dpr 2 / 4096 阴影 / msaa 4 / bloom / 36 taps DOF），手机 WebView 扛不住；首次进入且 UA 为移动端时写 `?quality=low`，URL 显式参数仍可覆盖。canvas id 由 `atlas` 统一为 `canvas` 复用诊断片段，`error` 与 `unhandledrejection` 上报 `/__diag`；`universe-serve.mjs` MIME 表补 `.webp`
- `meta.json` 声明 `orientation: landscape`，实际帧率与内存占用需实机确认


### 长风 / Long Wind（Vite 产物 + 上游素材按许可旁路）

`three/long-wind/` 是 [jbang2004/long-wind](https://github.com/jbang2004/long-wind)（源码 MIT，取 `2f0755c`）的适配版：three.js 实时武侠动作游戏，草原 / 竹林夜雨 / 长街灯火三章，自带水墨风触屏虚拟按键。许可与逐项改动见目录内 `CREDITS.md`、`LICENSE`、`UPSTREAM-CREDITS.md`。

- **构建与素材分离**：`node scripts/stage-long-wind.mjs` 在 PC 侧 `npm ci` + `npm run build`（上游 `base: './'`），只把 `index.html` 与顶层 193 个 `assets/*.js`（2.6 MB）提交到 `bundle/`；Vite 会把 `public/` 原样复制进 `dist/assets/` 的子目录，脚本显式排除，避免 132 MB 二进制入库。
- **许可约束**：上游 `public/assets/models/*.glb`（Tripo AI）与 `anims/mixamo.glb`（Adobe Mixamo）不受 MIT 覆盖、请勿单独再分发。`build.mjs` 首次部署时按 GitHub tree API 逐文件从上游拉取到 gitignored 的 `dl/long-wind/public/`（可用 `.github-token` 提额、按大小断点续传），再增量复制；PC 侧也可预置。
- **离线与移动端**：去掉 Google Fonts 外链（COEP / 离线），canvas id 统一为 `canvas` 复用诊断片段；移动端首次进入写 `?touch=1&q=low` 强制触屏按键与 low 画质，`error` / `unhandledrejection` 上报 `/__diag`。`universe-serve.mjs` MIME 表补 `.gltf`；`meta.json` 声明横屏。上游建议桌面独显，手机帧率需实机确认。

### Cinderwatch（单 HTML 内联产物）

`three/cinderwatch/` 是 [kevintngo/cinderwatch](https://github.com/kevintngo/cinderwatch)（MIT，取 `6640b81`）的适配版：等距 3D 自走塔防，AI 指挥官自动开打、随时可接管，五片大地 / 四种塔 / 20 种怪物。许可与逐项改动见目录内 `CREDITS.md`、`LICENSE`。

- **零构建**：上游把 22 个 `src/*.js` 与 three.js r170 内联成 1.1 MB 的 `index.html`，无素材、无网络请求。直接把该文件放在项目根，`three-watch.mjs` 同步 + 注入刷新片段即可，连 `build.mjs` 都不需要；`node scripts/stage-cinderwatch.mjs --update` 可刷新上游。33 MB 的 `media/gameplay-20s.mp4` 只被 README 引用，不入库。
- **适配补丁**：canvas id 由 `gl` 统一为 `canvas` 复用诊断片段；移动端 UA 在 `location.hash` 追加 `nodof=1` 关 tilt-shift 景深模糊（保留用户 flags），上游原生触屏/横竖屏自适应与自动分辨率缩放照旧；错误上报 `/__diag`，`meta.json` 声明横屏。

### Roguelite · 余烬地牢（Godot 4.3 GDScript 切片）

`godot/roguelite/` 受 [vorlac/godot-roguelite](https://github.com/vorlac/godot-roguelite)（代码 MIT-0、素材 CC0 Kenney，取 `c4d191a`）启发，但上游是 Godot 4.5 + Forward Plus 的 **GDExtension C++ 原型**：主场景根节点 `Main` 由 C++ 注册，`project/bin/` 无编译库、`.gdextension` 只有 Win/Linux/macOS 条目、无 `export_presets.cfg` 与 `.wasm`/`.pck` 产物，无法走设备侧 4.3 GL Compatibility 出包链。因此只用其 CC0 俯视精灵（`art/` 5 张 / 7 KB，`node scripts/stage-roguelite.mjs` 可取），玩法用 GDScript 重写。

- **单文件逻辑**：`main.gd` + `main.tscn`（一个 Node2D），实体用数组保存、`_draw()` 统一绘制；固定 1280×720 虚拟坐标按实际视口等比缩放，自适应横竖屏。
- **触屏与玩法**：左手摇杆、右下「攻击」（按住自动瞄准最近敌人）与「闪避」（无敌 + 冷却），桌面 WASD / J / 空格 / 鼠标同样可用；波次生成、接触伤害、经验球拾取升级、每 5 波精英、死亡点击重开。
- `export_presets.cfg` 复用 pong 的 Web 预设，`project.godot` 为 4.3 GL Compatibility + `stretch=disabled`；guard 自动发现 `project.godot` 后由 `godot-watch.mjs` headless 导出、注入刷新片段、写 `__build`，`meta.json` 声明横屏。

### 批量旁路七作（2026-12-24）

`scripts/stage-web-games.mjs` 一次适配 6 个上游（配置表驱动，`--only=<id>` / `--force=<id>`），
`scripts/stage-walking-block.mjs` 单独处理纯 ESM 的 walking-block：

| id | 类型 | 产物 |
| --- | --- | --- |
| `cold-smoke` | `node build.js` 生成单 HTML | 4.4MB 内联页 + 3 张 `data/*.jpg` 旁路 |
| `tidewater` | Vite (`--base=./`) | 13 个文本产物 + `public/` 129 个素材（54MB）旁路 |
| `room-at-dawn` | Vite | 13 个文本产物 + 3 个素材（19MB，含 `bake/gi.bin`）旁路 |
| `golden-temple` | Vite | 133 个文本产物，无二进制 |
| `starfall` | Vite（TypeScript） | 4 个文本产物 + 57 个素材（12.8MB）旁路 |
| `pelican` | 单离线 HTML | 0.6MB 的 `pelican.html` → `index.html` |
| `walking-block` | 纯 ESM + importmap | `src/` + 自带 three r170 `vendor/`，1.9MB 全文本 |

统一补丁：canvas id 统一为 `canvas` 复用诊断片段、去 Google Fonts 外链（COEP / 离线）、
viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`、
`meta.json` 声明横屏。Vite 的 `--base=./` 保证子路径部署；`build.mjs` 按「上游 tree 的
basename+size 反查真实路径」生成素材清单，设备侧按 raw 逐文件拉取到 gitignored
`dl/<id>/assets/`（带大小断点续传），再增量复制到部署目录。

## 准备

- Node 22：proot 自带，无需安装
- Godot 4.3 arm64 编辑器：`/root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64`；Web 导出模板在 `~/.local/share/godot/export_templates/4.3.stable/`
- 截图（可选）：`Xvfb :99 -screen 0 1280x720x24 -nolisten tcp`、`xdotool`、Mesa llvmpipe
- 云端路径才需要 GitHub token：`/root/workspace/.github-token`（或 `GITHUB_TOKEN`），需 `actions: write`；**不要写进仓库**

## 设备侧自动闭环（现有 Godot 工程）

```sh
node scripts/ensure-universe.mjs    # 幂等自愈：拉起服务 + watch（推荐）
# 或分别启动
node scripts/universe-serve.mjs     # 18082，no-store
node scripts/godot-watch.mjs        # 监听 godot/<id>（guard 指定），启动时先构建一次
```

`ensure-universe.mjs` 由 `/root/.codebuddy/settings.json` 的 `SessionStart` hook 在每次 CLI 会话启动时调用；子进程以 detached 方式运行，不随会话的 Bash 后台任务被清理，所以 App 重启后也能自动恢复。它检查 18082 端口与 watch 的 PID 文件（`/root/workspace/.universe-watch.pid`），只补拉缺失的进程，日志在 `/root/workspace/.universe-guard.log` 与 `.universe-watch.log`。

1. **改文本**：`godot/<id>/` 下的 `scripts/*.gd`、`scenes/*.tscn`、`project.godot`
2. **自动出包**：watch 检测到变化后约 20 秒完成 headless 导出 → 同步到 `/sdcard/Download/DSH-Go/godot-web` → 注入 reload 片段 → 更新 `/__build`
3. **自动刷新**：页面每 1.5s 轮询 `/__build`，且 `visibilitychange` / `focus`（切回 WebView）时也检查，构建号变化即 `location.reload()`；`no-store` 保证拿到新产物
4. WebView 打开 `http://127.0.0.1:18082/` —— `MainActivity.routeUrl` 把本机地址留在 WebView 内

> 导出必须先落到干净暂存目录再同步：Godot 不会覆盖 `/sdcard` 上已存在的 `index.pck`。

现有 Godot 工程（如 `godot/pong`）都能走同一条闭环，但不再新增或适配外部 Godot 工程（见「路线收敛」）：设备侧 `GODOT_PROJECT=godot/pong node scripts/godot-watch.mjs`，云端则 `workflow_dispatch` 时把 `project` 输入填成 `godot/pong`；前提是工程自带 `Web` 导出预设且为 4.3 / GL Compatibility。

## 云端导出（可选）

1. `node scripts/ai_loop.mjs` 校验工程文本；`node scripts/ai_loop.mjs --trigger` 触发 `build_godot_web.yml`
2. `node scripts/godot_web_deploy.mjs --serve` 下载最近成功的 `universe-web-*` artifact、纯 Node 解压并起静态服务
3. 项目级 MCP 首次连接需批准，非交互模式用 `--settings '{"enableAllProjectMcpServers": true}'`

## 只给目标，让 CLI 自己验证

`scripts/selfcheck.mjs` 把「平台状态 + 真实渲染截图 + 注入输入 + 构建日志 + Godot 报错」合成一份结构化 JSON，并作为 MCP 工具 `selfcheck` 暴露给 CLI（见 `.mcp.json`）。CLI 拿到目标后可以自己跑：`selfcheck(project="cogito", click="640,360")` → 看 `shot.lastFrame`、`errors`、`logs` → 自己改文本 → watch 自动出包 → 再 `selfcheck` 复核，不需要人在手机上给坐标、截图或测试反馈。

```sh
node scripts/selfcheck.mjs --probe
node scripts/selfcheck.mjs --project cogito --frames 30 --click 640,360
node scripts/selfcheck.mjs --project pong --frames 60 --log 40
```

`status=failed` 时会带 `reason`（例如 Xvfb 未起、工程路径不存在、平台服务不可用），CLI 可据此自行调用 `ensure-universe.mjs` 或修正参数。截图来自 `scripts/godot-shot.mjs` 的 Xvfb + llvmpipe 真实渲染，与 WebView 里的 Godot 是同一套 Compatibility 渲染路径，可作原生对照诊断。

## 让 CLI 接管

```sh
codebuddy --settings '{"enableAllProjectMcpServers": true}' -p \
    "校验 Universe 工程，改 scripts/universe.gd 的行星尺寸，然后触发 Web 导出"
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

- 这是"改文本 → 自动出包 → 自动刷新"的**离线迭代**，不是运行时 AI 推理
- Web 导出产物的 wasm 内存受手机限制；COOP/COEP 头由静态服务提供
- 官方 Godot 4.3 有 `linux.arm64` 编辑器构建，设备侧可直接 headless 导出；CI 用 `ubuntu-latest`（x86_64）只是可选路径，首次会下载约 1GB 导出模板（已加 `--retry 3`）
- 产物形态：`index.html` / `index.js` / `index.wasm` / `index.pck` 及 worklet/worker 辅助文件；workflow 的 `Verify artifacts` 与静态服务都按这套命名处理

## 引擎版本现状（2026-12-23 实测）

- **云端 CI** 已升到 `4.7.2-stable`（`.github/workflows/build_godot_web.yml` 的 `GODOT_VERSION` / `GODOT_TEMPLATES_DIR`），四个工程都试导出成功，产物含 4.7 新增的 `index.audio.position.worklet.js`、`godotPoolSize` 等配置。
- **设备侧主线仍是 4.3**：官方 `4.7.2-stable` 与 `4.8-stable` 的 `linux.arm64` 编辑器在本设备 proot 内 `--headless --quit` 正常，但 `--export-release Web` 必崩 `double free or corruption (out)`（模板文件与 CI 字节一致，非产物损坏）；4.3 导出正常。`scripts/godot-upgrade.mjs` 保留为自举工具（可通过服务的 `/__upgrade` 指定版本安装），`scripts/ensure-universe.mjs` 默认把 watch 指向 4.3，未来环境修复后设 `GODOT_DEVICE_BIN` 即可切换；引擎与模板按「路线收敛」按需装回，缺模板时 guard 跳过本地 watch。
- 因此要把 4.7 产物放到手机上，走 CI 出包 + `scripts/godot_web_deploy.mjs` 部署；设备侧 AI 改代码 -> 自动重导仍由 4.3 watch 承担。

## CI 出包闭环（4.7 引擎）

`godot/afpc` 默认走云端 CI 出包（`GODOT_CI_GAMES` 可加别的 id）：guard 从本地 watch 自动发现里排除它并启动 `scripts/godot-ci-loop.mjs`；该循环每 10s 用内容哈希比对工程目录，变化就 `workflow_dispatch`（project=godot/<id>）→ 轮询 run → `runDeploy({runId, engineInGameDir:true})` 把 4.7 产物放进 `godot-web/<id>/`，引擎文件放游戏目录内（不覆盖共享 `_engine/` 的 4.3 文件），写 `__build` 触发页面自动刷新。状态/日志在 `/root/workspace/.universe-ci-{state.json,log,pid}`，服务的 `/__sync` 会回传 `ciLog` / `ciState`。需要设备侧有 `/sdcard/Download/.github-token`（与 `godot_web_deploy.mjs` 一致）。

其余工程仍由 `godot-watch.mjs` 用 4.3 本地导出，两者写不同游戏目录，互不覆盖。

## 共享触屏适配框架（WebFpsTouchBase）

`shared/godot/web_fps_touch_base.gd` 是单一真源（`class_name WebFpsTouchBase`），抽出了两个第一人称工程里重复的 80%：关 Web stretch + Window/WebGL 视口对齐 canvas 物理尺寸 + 0.5s 看门狗、左右半屏手势分流（按触点所在半屏硬约束互斥、索引全清、划出半屏立即松开）、摇杆向量到 4 个移动动作的力度映射。默认 `_apply_look()` 会找当前场景的 `Camera3D`（跳过 SubViewport 内的），绕其父 Node3D 的 Y 轴与相机自身 X 轴旋转。

各工程是独立 `res://` 根，无法跨工程 import，所以用 `node scripts/sync-shared-godot.mjs` 把基类复制进 `godot/afpc/`、`godot/cogito/` 并提交；`--check` 校验是否漂移，CI 在导出前会跑一次。改基类后跑一次同步脚本再提交。

工程侧只剩薄 `touch_control.gd`（autoload）：

- `godot/afpc/touch_control.gd`：`extends WebFpsTouchBase`，只设置 4 个 `play_char_move_*_action` 动作名；`CameraHolder/Camera` 结构与基类默认旋转口径（0.005 rad/px）吻合，无需覆盖。
- `godot/cogito/touch_control.gd`：动作名正好是基类默认值，只覆盖 `_apply_look()`，按 `cogito_player.gd` 的口径转 `Body`/`Head`（0.25 度/像素）。

基类的手势入口是 `_input()` 而不是 `_unhandled_input()`：COGITO 有全屏 HUD/UI，`emulate_mouse_from_touch` 产生的鼠标事件会被 Control 消费，`_unhandled_input` 收不到拖拽；实测改 `_input` 后左右半屏手势都正常（且基类不调 `set_input_as_handled`，不影响主菜单点按）。

第一人称工程在资产的相机/玩家脚本里让 Web 端忽略原生 `InputEventMouseMotion`（COGITO 保留 `emulate_mouse_from_touch` 供 UI 点按），否则 WebView 产生的全屏 mouse motion 会让左半屏既移动又转视角。Pong 是 2D 与其它交互，不套用这套第一人称框架。

## AI 助手悬浮框（边改边看）

`app/src/io/dsh/workbuddy/MainActivity.java` 把 WorkBuddy 的 `web` WebView 常驻在一个 `FrameLayout wbFloat` 容器里：整页模式（tab=0）容器铺满、标题栏隐藏；游戏页（tab=1）点面板顶部橙色高亮的「AI助手」把容器缩成浮窗叠在全屏 `godotWeb` 上，游戏 WebView 不隐藏、不暂停，页面照常轮询 `__build` 自动刷新，于是一边在 CLI 里改代码、一边能看到小游戏重新出包后的效果。

浮窗标题栏可拖动、**标题栏左上角的「↘」可拖动缩放**（原先右下角的蓝色把手会挡住输入框发送按钮，已移除）、「—」收起成一条标题栏、明显的红色「✕」按钮关闭（带 contentDescription，44dp 点击区）；位置与尺寸持久化在 `wb_ui` prefs（`wb_float_*`），旋转后按当前屏幕尺寸钳制。`onBackPressed` 会先收起浮窗；`switchTab(0)` 与 `recreateWebView()` 都走 `applyFloatLayout()` 统一收口，避免重建 WebView 时把它挂回 root。游戏页不再因为打开 WorkBuddy 而旋转回竖屏。

浮窗里 CLI 页面用 **Android View 层整体等比缩放**，不改 DOM/CSS：CLI 是 flex 全屏布局，放开容器高度会把中间对话消息区挤没；`html{zoom}` 又会让页面只绘制上半部、下半部黑屏。`applyFloatLayout()` 按「浮窗尺寸 / 整屏尺寸」算出 `z`（下限 0.4），把 `web` 的 LayoutParams 放大到 `1/z`（布局视口与整页模式一致），再 `setScaleX/Y(z)` + pivot(0,0) 缩到浮窗内容区，绘制铺满；缩放把手改变尺寸时实时重算，退出浮窗恢复 1:1。触摸事件由 View 的缩放矩阵自动换算，登录页 iOA 与对话页消息列表都能完整看到、可点。

## 主界面与屏幕方向

App 主界面就是 18082 的**游戏大厅（竖屏）**，WorkBuddy CLI 仍会加载但只作为悬浮框内容，不再有「返回 WorkBuddy 整页」这一步；返回键顺序是收面板 → 收悬浮框 → 回大厅 → 退到后台，`/__workbuddy` 链接也改成「收起悬浮框 + 回大厅」。

每个游戏可在自己的 `meta.json` 里声明 `"orientation": "portrait" | "landscape"`（示例 `three/long-wind/meta.json`），`godot-watch.mjs` 会把工程目录下的 `meta.json` 合并进部署产物，`universe-serve.mjs` 的 `/__games` 把它透出，App 在 `switchGame()` 里按该字段 `setRequestedOrientation`；大厅固定竖屏，未声明方向的游戏默认横屏。

大厅 HTML 里原有的「← 返回 WorkBuddy」链接已从 `scripts/universe-serve.mjs` 移除；为兼容尚未同步的旧版服务，App 在 `onPageFinished` 对大厅页注入 `HIDE_BACK_LINK` 隐藏它。
