# Golden Temple · 金色寺院 — 适配说明

上游：<https://github.com/Leonxlnx/golden-temple>（main），许可见上游仓库。
适配套路见 `scripts/stage-web-games.mjs`：PC 侧下载 tarball 并`npm ci` + `vite build --base=./` 构建，
只把文本产物提交到 `bundle/`；二进制素材（0 个）由 `build.mjs` 按上游 raw 拉取到 gitignored 的 `dl/golden-temple/assets/`，带大小断点续传。

本仓库补丁：canvas id 统一为 `canvas` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`，`meta.json` 声明横屏。
## 不降画质的运行时优化（2026-12-24 实测）

注入脚本按版本号 `wbv=4` 对齐 URL 参数（早期用 `wbq=1` 一次性标记，导致后续改参数时
页面已带标记、新参数全部被跳过）：`w=1920&h=1080&smap=2048&mode=still&shot=0&spp=4`。
入口 chunk 保持上游原生的 `msaa:4` / `aoSamples(preview):10` / `dofQuality:0`，不关后期、
不减阴影投射——**画质不打折扣，甚至高于原本 1280×720 的实时 dev 模式**。

关键：`mode=dev` 每帧提交约 **2300–2460 万三角形**（301 meshes）到 Mali-G615，实测只有
**1.2 fps**；降分辨率、MSAA、AO、阴影、后期强度都救不了几何提交量。Vulkan/ANGLE 也只能
优化驱动与 CPU 提交路径，改变不了 GPU 的顶点/光栅吞吐；上游是 three.js WebGLRenderer +
自定义 GLSL 材质，迁到 WebGPURenderer/TSL 等于重做作品，且 Android WebView 的 WebGPU
支持并不确定。

真正可行的"不降画质"解法是**把预算全花在一帧上**：上游 `mode=still` 渲染一帧 1080p
超采样静帧后不进入每帧循环，实测页面 rAF 恢复 **60 fps**，截图确认画面细节完整。
代价是首次约 3–4 分钟（9 个世界模块 + 环境捕获 + finalize + 单帧渲染）与固定镜头；
`shot=0..9` 可换镜头。上游本来就是 70s 1080p60 离线影片渲染器
（`tools/render.mjs` + `tools/mux.sh`），若有 GPU 机器，离线渲出影片让手机只播放视频
会是画质最高、运行时零几何开销的终极形态。

诊断注入向 `/__diag` 上报 `status:` / `READY {...}` / `FPS n`，便于复核。
