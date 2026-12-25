# Papertrails — 适配说明

上游：<https://github.com/xikhar/papertrails>，commit `5a284f7`，MIT（见 `LICENSE`）。
Three.js r187 及其 addons 由 npm 构建进 `bundle/assets/index-*.js`，遵循其 MIT 许可。

上游 `public/` 的 20 MB 素材（`tiles.glb` / `traveller.glb`、纸纹与图集贴图、清单 JSON）
是运行时必需的二进制，放在 gitignored 的 `dl/papertrails/public/`，部署时由 `build.mjs` 复制；
`screenshots/` 只被 README 引用，未纳入本仓库。

## 本仓库做的改动

- `scripts/stage-papertrails.mjs`：PC 侧拉 tarball、`npm ci` + `npm run build`（上游 `vite.config.js`
  已是 `base: './'`，产物天然是相对路径），提交 HTML + JS bundle（约 1.1 MB）到 `bundle/`，
  把 20 MB `public/` 增量暂存到 `dl/`；`--update` 可刷新上游。
- **canvas id**：`canvas#atlas` / `<canvas id="atlas">` / `getElementById(\`atlas\`)` 统一改为
  `canvas`，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
- **移动端降档**：上游默认 `quality=high`（dpr 2 / 4096 阴影 / msaa 4 / bloom / 36 taps DOF）。
  首次进入且 UA 为移动端时写 `?quality=low`（dpr 1 / 1024 阴影 / 无 msaa / 无 bloom），
  URL 里显式 `?quality=` 仍可覆盖；`error` / `unhandledrejection` 上报 `/__diag`。
- **触摸控制沿用上游**：`src/player/controls.js` 原生支持 click / tap / drag 行走（pointer events +
  `touch-action:none` + 指针捕获 + A* 绕障），无需额外触摸适配层；只是把底部提示改成
  「轻点 / 拖动地面行走 (WASD 也可)」。
- `universe-serve.mjs` MIME 表补 `.webp`（`textures/art/atlas.webp`）。
- **治愈手记（本仓库新增玩法层）**：源码 `patches/healing.js`，由 `stage-papertrails.mjs` 复制进
  上游 `src/game/healing.js` 并挂到 `createGame` 的 parts 里随 Vite 打包；另外给 `controls` 的返回对象
  补了 `setTarget` 入口，并让 `game.modal()` 在对话打开时暂停行走。
  纸人按 `seed + 格子坐标` 确定性分布在世界里（起点固定一位「老邮差」，第一件差事是随便走走），
  走近纸签可听心事、接小差事，差事落在上游既有的路灯 / 纸片收集 / 探索进度上；办完回去说句话，
  纸人被治愈。手记面板记录进行中与已治愈的纸人，状态按 seed 存 localStorage。没有失败、倒计时和数值奖励。
- `build.mjs` 增量部署、`meta.json` 声明横屏。实际帧率与内存占用需在 App 里确认。
