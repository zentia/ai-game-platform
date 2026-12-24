# Cinderwatch — 适配说明

上游：<https://github.com/kevintngo/cinderwatch>，commit `6640b81`，MIT（见 `LICENSE`）。
构建产物内联 [three.js](https://threejs.org) r170（MIT，上游 `vendor/LICENSE-three.txt`）。

上游把 22 个 `src/*.js` 与 three.js 用 `python3 tools/build.py` 内联成**单个 1.1 MB 的 `index.html`**：
无素材文件、无构建步骤、无网络请求，`file://` 都能跑。因此这里直接把该文件作为 `three/cinderwatch/index.html`
提交，由 `three-watch.mjs` 同步到部署目录并注入自动刷新片段，不需要 `build.mjs`。
仓库里 33 MB 的 `media/gameplay-20s.mp4` 只被 README 引用、运行时不加载，未纳入。

## 本仓库做的改动

- `scripts/stage-cinderwatch.mjs`：PC 侧拉上游 `index.html` / `LICENSE`，打完补丁落到本目录；`--update` 可刷新上游。
- **canvas id**：`<canvas id="gl">` 与 `getElementById('gl')` 统一为 `canvas`（HUD 的 `#hud` 不动），复用 three-watch 的 canvas 尺寸/触摸诊断片段。
- **移动端降档**：UA 为移动端时在 `location.hash` 追加 `nodof=1` 关掉 tilt-shift 景深模糊（保留用户自己的 `seed` / `biome` 等 flags）；自动分辨率缩放仍由上游负责。上游原生支持横竖屏、触屏点按建塔/拖拽移动/双指缩放，无需额外触摸层。
- **诊断**：`error` / `unhandledrejection` 上报 `/__diag`。
- `meta.json` 声明横屏（上游横竖屏皆可）；单文件天然规避 `COEP: require-corp` 与 CDN/importmap 问题。
