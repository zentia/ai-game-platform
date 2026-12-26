# Walking Block — 适配说明

上游：<https://github.com/Leonxlnx/walking-block>（NOASSERTION，音频署名见其 `audio/CREDITS.md`）。
浏览器页面只加载 `src/*.js` 与 three r170 的 `three.module.js` / `OrbitControls.js` / `BufferGeometryUtils.js`；
85MB 的 `audio/*.mp3`、`docs/*.jpg` 与影片帧只服务于离线渲染，页面不加载，故未纳入。

适配照 `three/voxel-musou` 的纯 ESM 旁路：`index.html` 的 importmap 从绝对路径
`/node_modules/three/...` 改成相对 `./vendor/...`，`/src/main.js` 改 `./src/main.js`；canvas id
`c` → `canvas`（`src/main.js` 一并改）复用诊断片段；viewport 补 `user-scalable=no`、
`error`/`unhandledrejection` 上报 `/__diag`；`build.mjs` 补同步 `src/` 与 `vendor/`。

## Godot 原生复刻

`native/` 是 Godot 4.3 原生版，`native.pck` 由 `node scripts/export-native-pck.mjs` 导出，
`meta.json` 的 `runtime=godot-vulkan` 让 App 大厅点开后走内嵌 Godot 引擎；Web 版仍保留为回退。

`walking_block.gd` 直接对齐上游参数还原画面，改动前先读对应的 `src/*.js`：

* `config.js` —— 88×15 楼体、6 层 × 3m、底盘 4.5、8 条腿髋/膝/踝尺寸与 `LEG_X`；
* `gait.js` —— T=6.4s、duty=0.7、stride=13、lift=4.6、tetrapod 交替相位、解析两骨 IK、
  `bodyPose` 的沉浮/冲击抖动；镜头固定在 path frame，湿地按 `SPEED*t` 滚动平铺；
* `look.js` —— 黄昏天顶/地平线色、雾色、半球光与主光方向、bloom 0.62、contrast 1.10、
  saturation 1.06、暖窗光 `TINTS`；`shots.js` 的 `ref2` 低 3/4 英雄机位；
* `building.js` —— `BAYS=[4,5,6,5,4]` / `FL=[6,7,5,6,7]` 五段分区、4 座楼梯塔、
  窗/双窗/凹廊/阳台/晾衣/燃气管/女儿墙/屋顶杂物，重复构件走 MultiMesh；
  亮窗用 emission 让 Environment 的 glow 出光晕；污渍贴花、悬链线电缆（6 段细杆
  近似 + Quaternion 变换）、屋檐藤蔓与卫星锅也走 MultiMesh；
* `shots.js` —— `TIMELINE`/`DURATION=45` 的 9 段电影分镜（f_open → f_away），
  `evalShot` 的 path frame / `world` 坐标换算：本机场景是 path frame（楼体原地走、
  湿地滚动），故 `world:true` 的镜头要减去 `P(t)=SPEED*t`，其余直接沿用 path frame 坐标；
  镜头带 fov、shake、`_drift()` 手持漂移（按 `main.js` 的镜头距离缩放并作用在 lookAt 目标）、
  `_footfall()` 落地冲击（对齐 `gait.shake` 三轴偏移），末尾循环播放；
* `post.js` —— `hint_screen_texture` 的全屏 canvas shader 做 9 个屏幕空间体积暖光晕
  （`u_halo[9]`/`u_halocol[9]`，由 `_update_halos()` 每帧用 `unproject_position` 投影）、
  vignette 0.30、grain 0.024、chroma 0.0006、片头片尾 fade 与 letterbox。

交互：默认走 9 段电影分镜；拖动/滚轮/双指缩放会切到自由镜头（左下按钮可切回），
轻点暂停。`node scripts/godot-shot.mjs --project three/walking-block/native --frames 135 --fps 3`
可在 Xvfb 上跑完 45s 全部分镜，配合 `scripts/png-pixels.mjs` 做黑屏/纯色/卡死自检与逐镜亮度比对。
