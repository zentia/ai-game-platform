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

楼体与底盘**不再手写近似几何**：`scripts/capture-walking-block.mjs` 在 Node 里用仓库自带的
`vendor/three.module.js` 加桩 `ctx` 真正跑一遍上游 `src/mods/building.js` / `chassis.js` 的
`create(ctx)`，把 `BufferGeometry` 烘焙成 walker-local 的顶点/法线/颜色/索引；
`scripts/wb-import-capture.gd` 再转成 `ArrayMesh .res`，`walking_block.gd` 只挂这三个网格。
因此立面、凹廊、窗框、晾衣、屋顶杂物、机械底盘与暖窗光斑和 Web 原版出自同一套生成器。
重建命令（`.res` 与 `native.pck` 都是产物，只有 `native.pck` 进仓库）：

```
node scripts/capture-walking-block.mjs --min-area=0.02
Godot_v4.3-stable_linux.arm64 --headless --path three/walking-block/native \
  --script scripts/wb-import-capture.gd -- --input=build/wb-walking-block.bin --compress
node scripts/export-native-pck.mjs --only=walking-block
```

`--min-area` 剔除亚像素小三角形（720p、约 97m 机位下 <0.02m² 的基本看不见），
把上游 70 万三角形压到 24 万；自定义 `ShaderMaterial` 的贴花/玻璃略过，
393 扇室内映射窗按 `aA=(seed,lit,curtain,kind)` / `aTint` / `uGain` 还原成暖色窗格。
八条腿仍是 GDScript 里的两骨 IK 近似（上游腿部是约 50 组 InstancedMesh 的液压连杆链），
步态、镜头与后期继续对齐 `src/*.js`：

* `config.js` —— 88×15 楼体、6 层 × 3m、底盘 4.5、8 条腿髋/膝/踝尺寸与 `LEG_X`；
* `gait.js` —— T=6.4s、duty=0.7、stride=13、lift=4.6、tetrapod 交替相位、解析两骨 IK、
  `bodyPose` 的沉浮/冲击抖动；镜头固定在 path frame，湿地按 `SPEED*t` 滚动平铺；
* `look.js` —— 黄昏天顶/地平线色、雾色、半球光与主光方向、bloom 0.62、contrast 1.10、
  saturation 1.06、暖窗光 `TINTS`；`shots.js` 的 `ref2` 低 3/4 英雄机位；
* `building.js` / `chassis.js` —— 由抓取管线整份烘焙，含 `BAYS=[4,5,6,5,4]` /
  `FL=[6,7,5,6,7]` 五段分区、楼梯塔、窗/双窗/凹廊/阳台/晾衣/燃气管/女儿墙/屋顶杂物、
  底盘滚筒与管线。`lit` 组顶点色带 `computeGlow` 的暖窗溢散，`unlit` 组用不接收光照的
  顶点色材让 Environment 的 glow 出光晕；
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
