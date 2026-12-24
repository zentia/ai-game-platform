# Golden Temple · 金色寺院 — 适配说明

上游：<https://github.com/Leonxlnx/golden-temple>（main），许可见上游仓库。
适配套路见 `scripts/stage-web-games.mjs`：PC 侧下载 tarball 并`npm ci` + `vite build --base=./` 构建，
只把文本产物提交到 `bundle/`；二进制素材（0 个）由 `build.mjs` 按上游 raw 拉取到 gitignored 的 `dl/golden-temple/assets/`，带大小断点续传。

本仓库补丁：canvas id 统一为 `canvas` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`，`meta.json` 声明横屏。
## 移动端降档与运行时优化（2026-12-24 实测）

注入脚本按**版本号 `wbv=3` 对齐** URL 参数（早期用 `wbq=1` 一次性标记，导致后续改参数时
页面已带标记、新参数全部被跳过——这是之前几轮"优化无效"的真实原因）：

`w=640&h=360&smap=512&noshadow=terrain,vegetation,props,buildings,interior&
mode=still&shot=0&spp=1&vol=0&godrays=0&bloom=0&clarity=0&sharpen=0&flare=0&ao=0`

同时在 Vite 入口 chunk 上做 `bundlePatch`：上游写死、没有 URL 参数的
`msaa:4 → 1`、`aoSamples(preview):10 → 4`、`dofQuality → 0`。

**关键结论**：`mode=dev` 每帧提交约 **2300–2460 万三角形**（301 meshes）到 Mali-G615，
实测只有 **1.2 fps**；降分辨率、MSAA、AO、阴影、后期强度都救不了几何提交量。
上游的 `mode=still` 与这个"场景展示"作品的定位相符：渲染一帧静帧
（`renderMs≈778`、`calls=1`）后不进入每帧循环，页面 rAF 恢复 **60 fps**，不再卡。
代价是固定镜头、失去自由视角漫游（`shot=0..9` 可换镜头），且首次构建仍需约 200s
（9 个世界模块 + 环境捕获 + finalize 的量没变）。

诊断注入会向 `/__diag` 上报 `status:` / `READY {...}` / `FPS n`，便于复核。
