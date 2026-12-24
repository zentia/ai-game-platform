# Walking Block — 适配说明

上游：<https://github.com/Leonxlnx/walking-block>（NOASSERTION，音频署名见其 `audio/CREDITS.md`）。
浏览器页面只加载 `src/*.js` 与 three r170 的 `three.module.js` / `OrbitControls.js` / `BufferGeometryUtils.js`；
85MB 的 `audio/*.mp3`、`docs/*.jpg` 与影片帧只服务于离线渲染，页面不加载，故未纳入。

适配照 `three/voxel-musou` 的纯 ESM 旁路：`index.html` 的 importmap 从绝对路径
`/node_modules/three/...` 改成相对 `./vendor/...`，`/src/main.js` 改 `./src/main.js`；canvas id
`c` → `canvas`（`src/main.js` 一并改）复用诊断片段；viewport 补 `user-scalable=no`、
`error`/`unhandledrejection` 上报 `/__diag`；`build.mjs` 补同步 `src/` 与 `vendor/`。
