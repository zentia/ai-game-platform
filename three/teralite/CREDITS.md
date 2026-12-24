# Teralite — 适配说明

上游：<https://github.com/NonGMOTrash/teralite>，commit `324a5d11a5e0a05baf4824e9df3d22acf3273983`。
游戏源码与美术 **GPL-3.0**；音效部分为 CC0 / CC-BY 3.0 / ZapSplat 标准许可，
逐项署名、许可与更新日志见 `UPSTREAM-CREDITS.html`（上游 `readme.html` 原文）。

## 为什么产物在仓库里

上游是 **Godot 3.6.1** 工程（`config_version=4`、GDScript 3 语法），设备侧出包链只有
Godot 4.3（GL Compatibility），无法直接打开/导出。好在它自带 `HTML5` 导出预设，所以由 PC 侧
用官方 Godot 3.6.1 编辑器 + `webassembly_release` 模板 headless 导出静态包（8 个文件、54 MB：
`index.html/js/wasm/pck` + 图标/audio worklet），提交到 `three/teralite/` 作为静态旁路游戏。
`scripts/stage-teralite.mjs --export` 可重跑导出。

产物文件名**不能改**：`universe-serve.mjs` 的 `ENGINE_FILES` 别名规则只在「游戏目录里没有同名
文件时」把 `index.js` / `index.wasm` 等指向 Godot 4 共享 `_engine/`；这里全部自带，走自己的文件。
`three-watch.mjs` 复制根文件到部署目录、注入自动刷新片段并写 `__build`。

## 本仓库做的改动

- `touch.js`：上游只认 `move_*` / `dash` / `primary_action` 等键鼠动作，Godot 3 Web 把触摸转成
  `InputEventScreenTouch`，游戏并不消费。因此在引擎 JS 监听的 `#canvas` 上派发合成
  `KeyboardEvent`（`code`/`key` 齐全，WASD / Space / E / Esc）与 `MouseEvent`
  （`mousemove`/`mousedown`/`mouseup`），做左摇杆 + ATK / DASH / USE / PAUSE 按钮，
  右半屏拖动映射为瞄准位置；`error` / `unhandledrejection` 上报 `/__diag`。
- `index.html`：viewport 补 `viewport-fit=cover`，引入 `touch.js`。
- `meta.json` 声明横屏；`CREDITS.md` / `UPSTREAM-CREDITS.html` 保留许可与署名。
