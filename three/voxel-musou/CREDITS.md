# Voxel Musou — 适配说明

上游：<https://github.com/mike007jd/voxel-musou>，commit `aba5fb8`，MIT（见 `LICENSE`）。
Three.js r186 与其 `addons/postprocessing` 由上游 vendor 自带（`vendor/three/`），遵循其 MIT 许可。
上游 `media/` 的 18 MB 宣传图/视频只被 README 引用，游戏运行时不加载，故未纳入本仓库。

## 本仓库做的改动

- `scripts/stage-voxel-musou.mjs`：PC 侧拉 tarball，把 `index.html` + `src/` + `vendor/` 复制到本目录
  （排除 `*.check.mjs` 检查脚本，服务也没有 `.mjs` MIME），并应用下述补丁；`--update` 可刷新上游。
  不需要 npm/vite，上游本来就是纯 ES modules + importmap。
- **canvas id**：`index.html` 的 `canvas#c` / `<canvas id="c">` 及 3 处 `getElementById('c')`
  统一改成 `canvas`，复用 three-watch 注入的 canvas 尺寸/触摸诊断片段。
- **移动端降档与诊断**：两端入口补 `user-scalable=no`；首次进入若 UA 是移动端就写
  `?enemies=120`（上游默认 300 敌兵槽），不动 `?hq` 以保留自动 MSAA 降档；
  `error` / `unhandledrejection` 上报 `/__diag`。
- **触摸手柄** `touch.js`：上游 `src/core/input.js` 只有键盘/鼠标/手柄，且视角依赖 pointer lock。
  这里用合成 `KeyboardEvent` 驱动左半屏摇杆（WASD）与 8 个动作按钮（攻/蓄/跳/闪/无双/复位/暂停/提示），
  视角用合成 `pointermove`（带 `movementX/Y`）喂给上游 `dev.lookX/lookY`；
  为此在本 `document` 实例上覆盖 `pointerLockElement` 访问器，让上游 `locked()` 为真而不真的请求指针锁。
  若 `PointerEvent` 不支持构造 `movementX`，退化为 Q/E 键转视角。
  只在 `#hud` 可见且 `#menu` 隐藏（战斗态）接管，标题/选人/暂停菜单仍是原生 DOM 点击。
  摇杆与视角垫都是 `<button>`，避免上游全局 `pointerdown` 把触摸误判成攻击。
- `build.mjs` 把 `src/` / `vendor/` 增量复制到 three-watch 部署目录；`meta.json` 提供大厅卡片与横屏声明。

上游注明「Requires a WebGL2 browser; a desktop GPU is recommended」，
数百个实例化士兵 + bloom/景深在手机 WebView 上的实际帧率仍需实机确认；
`?enemies=N` 与自动 MSAA 降档是主要的降负载手段。

## Godot 原生复刻

`native/` 是 Godot 4.3 原生版：300 名士兵走 MultiMesh（每帧只更新 transform）、
触屏摇杆 + 攻击键 + 清场后自动开下一波，不加载上游 `src/` 与 `vendor/`。
`native.pck` 由 `node scripts/export-native-pck.mjs` 导出，`meta.json` 声明 `runtime=godot-vulkan`；Web 版保留为回退。
