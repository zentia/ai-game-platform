# 长风 · Long Wind — 适配说明

上游：<https://github.com/jbang2004/long-wind>，commit `2f0755c`（源码 MIT，见 `LICENSE`；上游署名与素材清单见 `UPSTREAM-CREDITS.md`）。
Three.js r186 及其 addons 由 Vite 打进 `bundle/assets/*.js`，遵循 MIT。

**许可注意**：上游 `public/assets/models/*.glb`（Tripo AI 生成）与 `public/assets/anims/mixamo.glb`
（Adobe Mixamo）明确不受 MIT 覆盖、请勿单独提取或再分发；Poly Haven 扫描贴图/岩石为 CC0。
因此这些 132 MB 二进制**不进本仓库**，`build.mjs` 在部署时按 GitHub tree API 从上游戏取到
gitignored 的 `dl/long-wind/public/`（带大小断点续传），或由 PC 侧 `node scripts/stage-long-wind.mjs` 预置。

## 本仓库做的改动

- `scripts/stage-long-wind.mjs`：PC 侧拉 tarball、`npm ci` + `npm run build`（上游 `base: './'` 已是相对路径），
  只把 `dist/index.html` + 顶层 193 个 `assets/*.js`（2.6 MB）提交到 `bundle/`；Vite 会把 `public/`
  原样复制进 `dist/assets/` 的子目录，这里显式排除，避免二进制入库。`--update` 可刷新上游。
- **离线化**：去掉 Google Fonts 的 preconnect/link（服务有 `COEP: require-corp`，设备侧也常离线），
  上游 font-family 已有中文衬线回退；canvas id 由 `c` 统一为 `canvas`（CSS 与 JS bundle 一并改），
  复用 three-watch 的 canvas 尺寸/触摸诊断片段。
- **移动端降档与触屏**：首次进入且 UA 为移动端时写 `?touch=1&q=low`（强制上游水墨风虚拟按键、
  low 画质），URL 显式参数仍可覆盖；viewport 补 `user-scalable=no`，`error` / `unhandledrejection`
  上报 `/__diag`。
- `universe-serve.mjs` MIME 表补 `.gltf`；`build.mjs` 增量部署、`meta.json` 声明横屏。
  上游建议桌面独显，手机 WebView 上的实际帧率与内存占用需实机确认。
