# 巨构 · 绝对尺度

**原创场景**，不复制任何具体作品、角色、画面或资产。视觉规则取自「巨构」/「巨大沉默物体」
（Big Dumb Object）/ 砼核 / 梦核这一类美学本身：

> 超尺度混凝土巨物 × 1.8m 的尺度标尺 × 云海荒原 = 尺度震撼；
> 不讲故事、刻意留白、文明离场后的空旷；把混凝土、高架、体育场、墙、塔这些熟悉元素
> 的尺度关系全部改变，让建筑变成地貌；低饱和 + 强侧光/逆光 + 超广角 + 缓慢推进。

本工程把这套规则写成**程序化几何 + 电影镜头**，而不是 AI 出图：所有体块、窗格、柱列、
巨环、云板与那个 1.8m 的人都在 `native/megastructure.gd` 里由确定性随机生成，无外部资源，
`native.pck` 只有 21KB。

## 复用与技术

沿用 `three/walking-block/native/` 的原生复刻骨架：`_mat()` / `_item()` / `_emit()`
（一个 `MultiMesh` 承载全部实例，顶点色着色）、`POST_GLSL` 的 `hint_screen_texture`
全屏后期（体积暖光晕、暗角、颗粒、色差、片头片尾 fade 与 letterbox）、
`ProceduralSkyMaterial` + 指数/高度雾 + glow + ACES、`_eval_shot()` 电影分镜、
以及电影/自由镜头切换的触摸与鼠标交互。

* **主巨构**：900×430×170m，7 段分区，中段高两端低（读作「山」而不是「楼」）；
  每段有退台冠部、18 根竖向肋、每 26m 一道凹廊横带、22 列窗格矩阵
  （绝大多数是暗洞，约 1.5% 还亮着暖窗）、伸缩缝；底部裙房与扶壁把它压进荒原。
* **巨环**：半径 980m、环心在画面外的上半段弧，72 段切线体块 + 内侧细肋。
* **无限墙**：2600m 长墙 + 72 根柱列 + 每隔 6 根一盏极小柱顶灯，也是尺度标尺。
* **尺度标尺**：一个 1.8m 的六部件小人（站在 14, 0, 42）和一辆 4.2m 的车。
* **荒原云海**：6000×6000 地面 + 170 块扁平云板，靠高度雾融成云海，不做透明排序。
* **光**：单盏强侧光 `DirectionalLight3D`（能量 1.55、1400m 阴影距离）+ 冷色半球环境光，
  `adjustment_saturation=0.82` 压低饱和。

## 电影分镜

`TIMELINE` 8 段、`DURATION=64s`，循环播放，段间**不黑场**（只有片头淡入、片尾淡出）：

| 段 | 秒 | 镜头 |
| --- | --- | --- |
| `f_void` | 0–9 | 极远景，把整个巨构放进环境 |
| `f_scale` | 9–18 | 广角找到那个小人，建立尺度差 |
| `f_low` | 18–27 | 1.6m 低机位仰拍 |
| `f_edge` | 27–35 | 前景遮挡 + 缓慢推进 |
| `f_arc` | 35–43 | 巨环弧线扫过天空 |
| `f_wall` | 43–51 | 无限墙柱列 |
| `f_top` | 51–58 | 高处俯瞰云海 |
| `f_away` | 58–64 | 拉远、留白、淡出 |

每段按 `_ease3` 在 8–9 秒内朝目标缓慢推进 18–90m；`_drift()` 加约 0.09° 的手持漂移，
作用在 `lookAt` 目标上。轻点暂停，拖动/滚轮/双指缩放切自由镜头，左下按钮切回电影。

## 出包与自检

`meta.json` 的 `runtime=godot-vulkan` 让 App 大厅点开后从 `18082/megastructure/native.pck`
下载 pck 交给内嵌 Godot 引擎；`index.html` 只是大厅清单需要的入口占位。
`scripts/ensure-universe.mjs` 的 guard 会自动发现 `three/<id>/` 并起 `three-watch.mjs` 部署。

```
node scripts/export-native-pck.mjs --only=megastructure
node scripts/godot-shot.mjs --project three/megastructure/native --frames 128 --fps 2 \
  --out /root/workspace/shots-mega-full
node scripts/png-pixels.mjs /root/workspace/shots-mega-full
```

128 帧 @2fps 正好跑完 64s 全部分镜；`png-pixels` 的 `verdict: ok` 覆盖黑屏、
整屏纯色、单色画面与首末帧卡死。逐段亮度抽样应在 19–54 之间起伏，
颜色量化数 60–123，片头片尾接近全黑属预期。
