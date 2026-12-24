# 雪迹 · Cold Smoke — 适配说明

上游：<https://github.com/huiskylabs/cold-smoke>（main），许可见上游仓库。
适配套路见 `scripts/stage-web-games.mjs`：PC 侧下载 tarball 并跑 `node build.js` 生成单 HTML，
只把文本产物提交到 `bundle/`；二进制素材（3 个）由 `build.mjs` 按上游 raw 拉取到 gitignored 的 `dl/cold-smoke/assets/`，带大小断点续传。

本仓库补丁：canvas id 统一为 `canvas` 复用诊断片段、去掉 Google Fonts 外链（COEP / 离线）、viewport 补 `user-scalable=no`、`error`/`unhandledrejection` 上报 `/__diag`，`meta.json` 声明横屏。

## 三个启动补丁（2026-12-24 实测）

1. `build.js` 产出的是**没有 `<html>/<head>/<body>` 的片段**，通用补丁（`error`/`unhandledrejection`
   上报、`/__diag`）与 `three-watch.mjs` 的自动刷新片段都靠 `</head>` / `</body>` 定位，注入全部落空
   ⇒ 先包成完整文档，自动刷新才恢复。
2. canvas id `view` → `canvas` 时，内联脚本的简写 `$('view')` 没被替换，`null.addEventListener`
   在 `boot()` 之前就抛错 ⇒ `patchHtml` 与 `patchJs` 一并处理 `$(id)` 形式。
3. Android WebView 暴露 `navigator.gpu`，但 `createGPU()` 里的 `requestAdapter()` 可能永不
   resolve ⇒ 强制上游支持的 `webgl2` 后端（`const want = 'webgl2'`）。

`htmlPatch` 还注入了 `window.__csMark` 分段标记（`wake` / `xr-after` / `gfx` / `pipes` / `snow` /
`ready`）上报 `/__diag`，用于确认启动链推进；实测从 `xr-after` 到 `ready` 约 11 秒。
