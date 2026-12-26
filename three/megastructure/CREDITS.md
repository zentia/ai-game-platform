# 巨构 · 绝对尺度

**原创场景**，不复制任何具体作品、角色、画面或资产。视觉规则取自「巨构」/「巨大沉默物体」
（Big Dumb Object）/ 砼核 / 梦核这一类美学本身：

> 超尺度混凝土巨物 × 1.8m 的尺度标尺 × 云海荒原 = 尺度震撼；
> 不讲故事、刻意留白、文明离场后的空旷；把混凝土、高架、体育场、墙、塔这些熟悉元素
> 的尺度关系全部改变，让建筑变成地貌；低饱和 + 强侧光/逆光 + 超广角 + 缓慢推进。

本工程把这套规则写成**程序化几何 + 电影镜头**，而不是 AI 出图：所有体块、窗格、柱列、
巨环、云板与那个 1.8m 的人都在 `native/megastructure.gd` 里由确定性随机生成，无外部资源，
`native.pck` 只有 25KB。

## 复用与技术

沿用 `three/walking-block/native/` 的原生复刻骨架：`_mat()` / `_item()` / `_emit()`
（一个 `MultiMesh` 承载全部实例，顶点色着色）、`POST_GLSL` 的 `hint_screen_texture`
全屏后期（体积暖光晕、逆光光束、暗角、颗粒、色差、片头片尾 fade 与 letterbox）、
`ProceduralSkyMaterial` + 指数/高度雾 + glow + ACES、`_eval_shot()` 电影分镜、
以及电影/自由镜头切换的触摸与鼠标交互。

* **主巨构**：900×430×170m，7 段分区，中段高两端低（读作「山」而不是「楼」）；
  每段有退台冠部、18 根竖向肋、每 26m 一道凹廊横带、22 列窗格矩阵
  （绝大多数是暗洞，约 1.5% 还亮着暖窗）、伸缩缝；底部裙房与扶壁把它压进荒原。
* **巨环**：半径 980m、环心在画面外的上半段弧，72 段切线体块 + 内侧细肋。
* **无限墙**：2600m 长墙 + 72 根柱列 + 每隔 6 根一盏极小柱顶灯，也是尺度标尺。
* **尺度标尺**：一个 1.8m 的六部件小人（站在 14, 0, 42）和一辆 4.2m 的车。
  `_emit()` 返回 `MultiMesh`，`_pose_figure()` 每帧改写 6 个实例变换：约 57s 一个来回的
  极慢横向 sway、轻微腿部交替代步与呼吸起伏；动作越平静，巨物越显得巨大。
* **荒原云海**：6000×6000 地面 + `CLOUD_BANDS` 三层云带共约 800 个 lobe。
  远带（z −2800…−1500）低而密、顶点色趋近地平线色，被指数雾吃成连续云海地平线；
  中带（−1500…−480）是主要团絮体积；近带（260…1400）稀疏大团做前景遮挡。
  每朵云由 3–5 个重叠 lobe 组成：沿圆周错开、各自缩放与绕 Y 轴小角度旋转，
  消除硬边矩形；中心 lobe 更厚更高，按高度与向阳方向（`+x` 侧光）提亮并偏暖，
  背光边缘更冷更暗。`z ∈ (−480, 260)` 与巨构底面足迹留空，免得云板穿过混凝土
  或糊住贴地机位。全部靠顶点色着色、不做透明排序，云底由高度雾与荒原连成一片。
  `_emit()` 返回的 `MultiMesh` 交给 `_pose_clouds()` 每帧改写变换，用 `t` 做
  周期数百秒的极慢漂移（x 14m / z 9m / y 2.2m，相位按 lobe 随机），
  比 64s 的镜头推进慢一个量级，才显得巨大而近乎静止。
* **光**：单盏强侧光 `DirectionalLight3D`（能量 1.55、1400m 阴影距离）+ 冷色半球环境光，
  `adjustment_saturation=0.82` 压低饱和。
* **逆光光束**：`_update_halos()` 把逆光光源 `(820, 300, -1500)` 投影到屏幕，写入
  `u_sun` / `u_shafts`；`POST_GLSL` 沿 uv→光源方向做 12 步径向遮挡采样
  （`smoothstep(0.10,0.46,luma)` 提取亮部并逐次衰减），再乘 `exp(-d*1.35)` 与
  `smoothstep(0.0,0.12,d)` 得到被巨构轮廓切开的放射状体积光束，强度随光源离画面中心
  的距离自动衰减、出视锥时归零。这是屏幕空间近似，不做真正的体积雾积分。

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
  --out /root/workspace/shots-mega-v3-final
node scripts/png-pixels.mjs /root/workspace/shots-mega-v3-final

# 用导出后的 pck 再渲染一次，确认出包与工程源码一致
DISPLAY=:99 /root/workspace/.godot-bin/Godot_v4.3-stable_linux.arm64 \
  --display-driver x11 --rendering-driver opengl3 --rendering-method gl_compatibility \
  --main-pack three/megastructure/native.pck --resolution 1280x720 --fixed-fps 4 \
  --write-movie /root/workspace/shots-mega-pck-v3/frame.png --quit-after 24
```

128 帧 @2fps 正好跑完 64s 全部分镜；`png-pixels` 的 `verdict: ok` 覆盖黑屏、
整屏纯色、单色画面与首末帧卡死。v3（云海打磨）全分镜 `diff=1.538`；
24 帧快渲中工程源码与 `--main-pack` 出包完全一致（`verdict: ok`、`diff=25.409`、
末帧 luma 29.27 / std 33.74 / 68 色）。

云海打磨前后用同一套下半屏（云海/地平线）区域统计对比，确认是「更有层次」而非
单纯变亮（括号内为 v2 → v3）：

| 分镜 / 抽样帧 | 下半屏亮度方差 | 下半屏量化色数 |
| --- | --- | --- |
| `f_void` f8 / f16 | 19.81 / 19.86 → 25.32 / 26.50 | 270 / 279 → 219 / 262 |
| `f_low` f40 / f48 | 17.67 / 17.77 → 17.73 / 17.85 | 194 / 167 → 297 / 257 |
| `f_arc` f80 | 16.47 → 28.53 | 559 → 616 |
| `f_away` f120 | 22.02 → 27.41 | 332 → 398 |

`f_void` 下半屏亮部占比 0.049 → 0.139（向阳云顶被点亮）；`f_scale` f24/f32
下半屏从近黑 7.53 / 10.89 提到 20.89 / 20.67，云海底色不再是一块死黑，
同时中心区域背景略变柔（std 12.15 → 9.41），小人剪影反而更清楚。
全屏量化色数在多数分镜上升（f24 516→668、f32 579→679、f80 669→720、
f120 429→481）。高度雾仍保持 `fog_height=8` / `fog_height_density=0.0022`：
试过抬到 14 / 26，画面指标几乎不变，就没有引入无谓的参数改动。

`native.pck` md5 `78cc6a39cdf29b65b1c5eb894fab5fc3`，与
`18082/megastructure/native.pck` 一致；`three-watch.mjs` 会在导出后自动部署。
