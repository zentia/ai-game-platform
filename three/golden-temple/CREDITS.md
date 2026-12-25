# Golden Temple · 金色寺院 — 适配说明

上游：<https://github.com/Leonxlnx/golden-temple>（main），许可见上游仓库。
适配套路见 `scripts/stage-web-games.mjs`：PC 侧下载 tarball 并`npm ci` + `vite build --base=./` 构建，
只把文本产物提交到 `bundle/`；二进制素材（0 个）由 `build.mjs` 按上游 raw 拉取到 gitignored 的 `dl/golden-temple/assets/`，带大小断点续传。

本仓库补丁：canvas id 统一为 `canvas` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`，`meta.json` 声明横屏。

## 真正的"自由滑动 + 不降画质"：离线预渲染环视（2026-12-25）

本机有 RTX 5080，用上游 `tools/snap.mjs` + puppeteer-core（Edge headless）批量离线渲染
16 个环绕视角（`cam=x,8,z&look=10,4,10&focal=32`，半径 55 绕场景中心，yaw 均分 16 份），
每张 1920×1080、`q=preview`、`spp=4`、4×MSAA、AO10、2048 阴影、全后期。一次加载世界后
每帧仅需 40–260ms；PNG 共 61MB，转 JPEG q88 后 **6MB / 16 张**，提交到 `views/v00..15.jpg`，
由 `build.mjs` 连同 bundle 一起增量部署。

手机端 `wbv=5`：`modules=`（空模块列表，跳过 9 个世界模块）、`skipfirst=1`（跳过首帧渲染），
页面不再构建 2300 万三角形；注入层在 `DOMContentLoaded` 就铺一张 `<img>` 覆盖层显示
`views/v00.jpg`，预加载 16 张，`touchmove` 按水平位移连续映射到视角索引，点击左右半屏也能切。
实测加载从约 200s 降到**秒级**，拖动即时换视角、60 fps，截图确认「视角 4 / 16」为
另一角度的 1080p 全后期画面。

结论：连续实时自由漫游在这块 Mali GPU 上做不到；但把渲染搬到本地离线 GPU 上预渲染视角图集，
手机端只做图片切换，就同时拿到了不降画质、连续滑动、流畅与秒开。视角是离散的 16 档
（可用更多张或 360 全景进一步细化），不是任意相机位置的连续透视。
