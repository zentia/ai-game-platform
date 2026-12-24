# The Last Good Pelican — 适配说明

上游：<https://github.com/ChetasLua/the-last-good-pelican-fable-5.2>（main），许可见上游仓库。
适配套路见 `scripts/stage-web-games.mjs`：PC 侧下载 tarball 并直接取单 HTML，
只把文本产物提交到 `bundle/`；二进制素材（0 个）由 `build.mjs` 按上游 raw 拉取到 gitignored 的 `dl/pelican/assets/`，带大小断点续传。

本仓库补丁：canvas id 统一为 `canvas` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`，`meta.json` 声明横屏。
