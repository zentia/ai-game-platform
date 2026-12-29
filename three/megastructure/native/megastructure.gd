extends Node3D
"""巨构 · 绝对尺度 —— 原创可交互巨构世界（Godot 4.3 程序化生成）。

视觉公式来自「巨构」这一美学类型本身，不复制任何具体作品：
  超尺度混凝土巨物 × 1.8m 的尺度标尺 × 云海荒原 = 尺度震撼；
  不讲故事、刻意留白、文明离场后的空旷；裸混凝土 + 赭金逆光 + 青蓝阴影 + 低饱和；
  默认第三人称看那个 1.8m 的人站定（轻点开始漫游；MMO 式：左下摇杆移动、右侧拖动转视角），
  电影分镜可切换；街口站着六名原创荣耀式英雄 NPC（战士/坦克/刺客/法师/射手/辅助），
  头顶称号名牌、职业色脚下环与右手道具，靠近交谈、轻点出原创台词。

纯 GDScript 生成，无外部资源：一个 MultiMesh 承载全部混凝土体块/窗格/柱列，
另一组承载云板与巨环；角色运行时 HTTP 拉部署目录的 CC0 二游 VRM/VRMA/MToon 合成 GLB，用 AnimationTree
状态机按实测速度切 idle/walk/run 并匹配步频，按 27 组 VRM/MToon 参数重建三段赛璐璐
漫反射、参数化/matcap 边缘光、头发高光与反面外扩描边，离线回落原语关节层级（含软接触阴影）；
全屏 canvas shader 做体积光晕、暗角、颗粒与淡入淡出。
复用 walking-block 原生版的 _emit/_mat/POST_GLSL 与电影分镜骨架。
"""

# ------------------------------------------------------------------ 尺度与配色
const BODY_W := 900.0          # 主巨构：宽到足以成为地貌
const BODY_H := 430.0
const BODY_D := 170.0
const BODY_Z := -260.0         # 巨构中心 z，正面朝 +z
const SEG := 7
const SEG_W := BODY_W / float(SEG)

# 巨构式冷暖对冲：天顶/荒原/阴影压向冷青钢灰，地平线/云海/大气雾/裸混凝土
# 与强侧光推向赭金琥珀。整体仍是低饱和，但色相必须分明，不能糊成一块青灰。
const ZENITH := Color(0.038, 0.068, 0.105)
const HORIZON := Color(0.300, 0.240, 0.195)
const GROUND_COL := Color(0.062, 0.078, 0.088)
const MIST := Color(0.300, 0.275, 0.245)
const FOG_COLOR := Color(0.225, 0.212, 0.202)
const HEMI_SKY := Color(0.56, 0.68, 0.84)
const KEY_COLOR := Color(1.0, 0.76, 0.48)
const CONCRETE := Color(0.45, 0.415, 0.365)

const DURATION := 64.0
const TAU := PI * 2.0
const WALK_SPEED := 1.6           # 1.8m 的小人每秒只走不到一个身高，巨物才显得巨大
const CAM_MIN := 4.0
const CAM_MAX := 60.0
# MMO 式操控：左下固定摇杆移动 + 右半屏自由拖动即时转视角。
# 参数沿用 three/unsung-vale/native/unsung_vale.gd 与 shared/godot/web_fps_touch_base.gd
const STICK_R := 84.0             # 固定摇杆半径（像素）
const STICK_DEAD := 0.12          # 死区，避免手指静置时漂移
const STICK_ZONE := 0.4           # 屏幕左侧 40% 归属移动摇杆（模板同值）
const LOOK_SENS := 0.005          # 右拖动 rad/像素，模板同值
const LOOK_PITCH := 0.004
const PLAYER_R := 0.8             # 小人贴地碰撞半径（1.8m 高、肩宽 0.45m）
# 主角是 3000「单图生3D + PBR」的几何，经 headless Blender 绑 HIK 骨架、
# VISVISE text2motion 生成 idle/walk/run 三段动作、再合并成一个带 skin 与 3 个
# animation 的 glb；坐骑是 3000 的 PBR 静态 glb。两者都与 boot.gd 同一个本地服务目录，
# three-watch 把部署目录同步到 18082，运行时 HTTP 拉字节后交给 GLTFDocument 解析
# （设备内嵌的就是完整 Godot，gltf 模块在）。pck 仍只有 GDScript，拉不到就分别
# 退回程序化人形 / loft 曲面坐骑。
# 主角沿用 _setup_char_anim 的三态状态机（clip 名 idle/walk/run）；坐骑无骨骼，
# 挂到 mount_body 继承 _step_mount 的起伏。
const CHAR_URL := "http://127.0.0.1:18082/megastructure/walker.glb"
# 主角已由模板 Player.tscn（CombatPack 65 骨 + AnimationTree）接管。
# walker.glb 是 CC0 VRM：511 骨、8 skin、29 贴图，解析后还要 sc.duplicate(0)
# 生成 6 个站街 NPC，每个一棵 AnimationTree + 相位复制的 AnimationLibrary。
# 只为主角以外的 NPC 付这份功耗不划算，默认关掉（--wb-vrm-npc 可恢复）。
const VRM_NPC_CHAIN := false
const MOUNT_URL := "http://127.0.0.1:18082/megastructure/megastructure-mount.glb"
# 3000 混元生图产出的可平铺混凝土 PBR albedo（正交平扫、风化水痕、模板缝、气孔），
# 本地做过无缝化与亮度归一，运行时替换 u_concrete；拉不到就保留程序噪声。
const CONCRETE_URL := "http://127.0.0.1:18082/megastructure/concrete_3000.webp"
# 模块层：3000 单图生3D + PBR 的构件，Blender 归一化成「底面在原点、高 1m」的单位件，
# 运行时解析一次后交给 MultiMesh，由 PCG 的确定性布局决定摆哪里、放多大。
const KIT_URL := "http://127.0.0.1:18082/megastructure/kit_buttress.glb"
# 近景英雄层：单个 3000 高精度纪念碑，不实例化，作为 1.8m 尺度标尺旁的质量锚点。
const HERO_URL := "http://127.0.0.1:18082/megastructure/hero_monument.glb"
# 地貌层：3000 平扫草地贴图 + 3000 单图生3D 的树，湖泊/海洋由地面 shader 分区生成。
const GRASS_URL := "http://127.0.0.1:18082/megastructure/grass_3000.webp"
const TREE_URL := "http://127.0.0.1:18082/megastructure/terrain_tree.glb"
# 植被 GPU instancing：草簇是 3 片交叉叶的 6-tri 单位件，几千株一次 draw call；
# 风摆相位/贴图偏移放在 MultiMesh 的 use_custom_data（shader 读 INSTANCE_CUSTOM）。
const VEG_GRASS_N := 8000
const CHAR_SCALE := 1.565         # 3000 glb 绑定高 1.150m，缩放到 1.8m 尺度标尺
const MOUNT_SCALE := 1.82         # 3000 glb 绑定高 1.043m，放大到约 1.9m 鞍座高度
const CHAR_FACING := PI          # 沿用原朝向，对齐 figure_root 的 +z 前方
# 动画状态机：idle / walk / run 三段 CC0 VRMA 片段，按**实测位移速度**切换并交叉淡入。
# 片段名义速度用来把步频对齐移动速度，避免原地滑步；推满摇杆会加速到 run 的名义速度。
# 3000 VISVISE text2motion 生成的 clip；缺哪段就自动跳过（NPC/离线回落不受影响）
const ANIM_STATES := ["idle", "walk", "run", "jump", "swim"]
# 模板 Running.gd 的 move_speed=10 / sprint_speed=14，和巨构旧的 1.6/2.9 尺度差一个量级。
# 角色状态机专用阈值，不动 NPC / 坐骑共用的 IDLE_SPEED / WALK_NOMINAL / RUN_NOMINAL。
const TPC_IDLE_SPEED := 0.5
const TPC_RUN_SPEED := 6.0
const TPC_WALK_NOMINAL := 5.0
const TPC_RUN_NOMINAL := 10.0
var char_clips: Array = []
const ANIM_BLEND := 0.22          # 状态间 xfade 秒数
const IDLE_SPEED := 0.12          # 低于它就是站定（含撞墙顶住）
const RUN_SPEED := 2.1            # 高于它切 run
const WALK_NOMINAL := 1.6         # walk 片段名义速度 m/s = WALK_SPEED
const RUN_NOMINAL := 2.9          # run 片段名义速度 m/s

# 光照图烘焙：把全场静态体块栅格化成 XZ 高度场，再一次性算出天空可见度(AO)
# 与太阳可见度(接触阴影/反弹)，存进一张运行时生成的 RGBA 光照图。
const BAKE_N := 256
const BAKE_EXT := 700.0          # 覆盖 x/z ∈ [−700, 700]，约 5.47m 一个 texel
const BAKE_H := 512.0            # R 通道高度场归一化上限
const SUN_DIR := Vector3(0.857, 0.299, -0.419)  # 指向强侧光，与 key.position 一致

# 只画左下固定摇杆：右半屏保持干净，MMO 里靠自由滑动转视角而不是第二个摇杆
class JoystickLayer extends Control:
	const R := 84.0
	var base := Vector2.ZERO
	var knob := Vector2.ZERO
	var active := false

	func _draw() -> void:
		if base == Vector2.ZERO:
			return
		var col := Color(0.88, 0.92, 0.96, 0.42 if active else 0.16)
		draw_arc(base, R, 0.0, PI * 2.0, 48, col, 3.0 if active else 2.0, true)
		draw_circle(base, 3.0, col)
		draw_circle(base + knob * R, R * 0.42, Color(0.95, 0.72, 0.42, 0.34))
		draw_arc(base + knob * R, R * 0.42, 0.0, PI * 2.0, 32, Color(0.95, 0.72, 0.42, 0.5), 2.0, true)

# 设置界面：帧率上限默认 30，存 user:// 配置（不进 pck、不进 18082 热更目录）。
const SETTINGS_FILE := "user://megastructure_settings.cfg"
const DEFAULT_FPS := 30
const FPS_CHOICES := [30, 45, 60, 90, 0]   # 0 = 不限制，跟随屏幕刷新率
const SPEED_CHOICES := [1, 2, 4, 8]        # 移速倍率档位（加速功能）
const FLY_STEP := 6.0                      # 每次点「升 / 降」改变的高度 m
const FLY_MAX := 520.0                     # 飞行高度上限，与巨构量级一致
var fps_cap: int = DEFAULT_FPS
var speed_mul: int = 1
var flying := false
var fly_alt: float = 0.0
var settings_btn: Button
var settings_panel: Panel
var settings_close_btn: Button
var fps_value_label: Label
var speed_value_label: Label
var fps_buttons: Array = []
var speed_buttons: Array = []
var fly_btn: Button
var fly_up_btn: Button
var fly_down_btn: Button
var boost_btn: Button

var cam: Camera3D
var hud: Label
var shot_btn: Button
var post_mat: ShaderMaterial
var halos: Array = []
var t: float = 0.0
# 默认站定：开机/idle 姿态不移动，轻点屏幕才开始漫游（摇杆可随时接管方向）。
var walking: bool = false
var film: bool = false            # 默认第三人称；电影分镜由左下按钮切换
var shot_name: String = ""
var yaw: float = PI              # 朝向：PI 表示朝向 −z 的巨构
var pitch: float = 0.18          # 第三人称相机仰角
var dist: float = 9.0            # 相机跟在小人身后的距离
var figure_pos: Vector3
var figure_halo: Dictionary
var touches: Dictionary = {}
var drag_amount: float = 0.0
# 左下固定摇杆 + 右半屏自由拖动；id 为触摸 index，鼠标用 -1
var sticks: JoystickLayer
var stick_l: Vector2 = Vector2.ZERO
var stick_l_id: int = -2
var look_id: int = -2
var look_last: Vector2
var face_yaw: float = PI          # 人物朝向，与相机 yaw 分离（MMO 标准）
var stick_vp: Vector2 = Vector2.ZERO
var look_auto: float = 0.0        # 自检：模拟右侧持续拖动的像素/秒
var anim_stage: int = 0           # 自检：按阶段驱动输入链路，验收动画状态机转移
var anim_frames: int = 0
var toon_check: bool = false       # 自检：打印 MToon 渲染链实际生效的表面/描边数
var toon_reported: bool = false
var toon_frames: int = 0          # frame 每秒会被 fps 统计清零，自检用自己的计数
var blockers: Array = []          # 贴地实心体的 x/z 矩形，挡住小人别穿墙
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0
# 角色模型：Node3D 关节层级（pck 只放 GDScript，几何全是运行时原语）
var figure_root: Node3D          # 位置 = figure_pos，y 旋转 = face_yaw
var figure_body: Node3D          # 上半身起伏 / 前倾 / 侧摆
var figure_head: Node3D
var figure_hip: Array = []       # 左右髋 pivot
var figure_knee: Array = []      # 左右膝 pivot
var figure_arm: Array = []       # 左右肩 pivot
var figure_elbow: Array = []     # 左右肘 pivot
var char_scene: Node3D           # GLB 角色场景，骑乘时改根节点与腿骨姿态用
var char_ap: AnimationPlayer     # GLB 角色的 idle / walk / run 片段
var char_tree: AnimationTree     # 真正的动画状态机（AnimationNodeStateMachine + TimeScale）
var char_playback: AnimationNodeStateMachinePlayback
var char_state: String = "idle"  # 当前状态，自检日志可读
var move_speed: float = 0.0      # 实测位移速度 m/s：状态机与步频都读它
var cloud_mm: MultiMesh
var cloud_items: Array = []
# 荣耀式英雄 NPC：defs 是原创称号/职业/配色，npcs 是运行时实例（骨架、状态机、名牌、道具）
var npcs: Array = []
var npc_near: int = -1
var npc_line: String = ""
var npc_line_t: float = 0.0
var npc_check: bool = false
var npc_frames: int = 0
var npc_reported: bool = false
var npc_off: bool = false        # --wb-npc-off：A/B 基线，关掉 NPC 其余完全一致

# ------------------------------------------------------------------- 工具
func _mat(c: Color, rough: float = 0.85, metal: float = 0.0, colors: bool = false) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
	if colors:
		m.vertex_color_use_as_albedo = true
	return m

func _item(p: Vector3, s: Vector3, c: Color, q: Quaternion = Quaternion.IDENTITY) -> Dictionary:
	return {"p": p, "s": s, "c": c, "q": q}

func _emit(parent: Node, items: Array, mesh: Mesh, mat: Material) -> MultiMesh:
	if items.is_empty():
		return null
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.use_colors = true          # 必须早于 instance_count，否则 Godot 报错
	multi.instance_count = items.size()
	mm.multimesh = multi
	mm.material_override = mat
	parent.add_child(mm)
	# 建筑用烘焙材质：顺手收下世界空间 AABB，_ready() 统一栅格化进光照图
	if mat == concrete_mat:
		for it in items:
			bake_boxes.append({"p": it.p, "s": it.s, "q": it.q})
	for i in range(items.size()):
		var it: Dictionary = items[i]
		multi.set_instance_transform(i, Transform3D(Basis(it.q).scaled(it.s), it.p))
		multi.set_instance_color(i, it.c)
	return multi

func _unit_box() -> BoxMesh:
	var b := BoxMesh.new()
	b.size = Vector3.ONE
	return b

func _ease3(k: float) -> float:
	var v := clampf(k, 0.0, 1.0)
	return v * v * (3.0 - 2.0 * v)

func _lerp3(a: Vector3, b: Vector3, k: float) -> Vector3:
	return a.lerp(b, k)

# ------------------------------------------------------------------ 天光 / 雾
func _world() -> void:
	var sky := Sky.new()
	var pm := ProceduralSkyMaterial.new()
	pm.sky_top_color = ZENITH
	pm.sky_horizon_color = HORIZON
	pm.ground_horizon_color = MIST
	pm.ground_bottom_color = Color(0.055, 0.065, 0.072)
	sky.sky_material = pm

	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = HEMI_SKY
	env.ambient_light_energy = 0.95
	env.fog_enabled = true
	env.fog_mode = Environment.FOG_MODE_EXPONENTIAL
	env.fog_light_color = FOG_COLOR
	env.fog_density = 0.00105
	env.fog_sky_affect = 0.28
	env.fog_height = 8.0            # 贴地雾，让巨构底部融进云海
	env.fog_height_density = 0.0022
	# 手机发热主因之一是全屏 glow 的多级下采样 pass；暖窗与太阳光晕由
	# POST_GLSL 的 halo / ACES tonemap 承担，关掉 glow 省一整条后处理链。
	env.glow_enabled = false
	env.glow_intensity = 0.48
	env.glow_bloom = 0.20
	env.glow_hdr_threshold = 0.80
	env.glow_blend_mode = Environment.GLOW_BLEND_MODE_SCREEN
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 1.0
	env.adjustment_enabled = true
	env.adjustment_contrast = 1.06
	env.adjustment_saturation = 0.94   # 仍属低饱和，但让赭金与青蓝读得出来
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	# 强侧光 / 逆光：巨构的尺度靠长阴影与边缘光读出来
	var key := DirectionalLight3D.new()
	key.light_color = KEY_COLOR
	key.light_energy = 1.55
	key.position = Vector3(0.86, 0.30, -0.42).normalized() * 900.0
	key.shadow_enabled = true
	# 手机上的大尺度场景不能让一盏 4-split CSM 从 0.16m 的小人一路管到 2600m 的墙：
	# 1400m 范围、split 0.1/0.2/0.5 会把 4096² atlas 摊薄到几十 cm/texel，
	# 再叠默认 2m 的 normal_bias，立面上就是 acne 与脱离的接触阴影。
	# 所以实时阴影只管近场（小人 / 车 / 脚下的地），远场巨构阴影交给烘焙立面图。
	# 2-splits + 60m 近场范围：远场阴影仍由 _bake_lightmap / 立面烘焙图承担，
	# 少两次阴影 pass 对降温最直接，小人/车/脚下接触阴影不受影响。
	key.directional_shadow_max_distance = 60.0
	key.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	key.directional_shadow_split_1 = 0.25
	key.directional_shadow_split_2 = 0.50
	key.directional_shadow_split_3 = 0.75
	key.shadow_normal_bias = 0.80
	key.shadow_bias = 0.05
	key.shadow_blur = 2.0
	add_child(key)
	key.look_at(Vector3(0, 120, BODY_Z))

# ------------------------------------------------------------------ 荒原 / 云海
# 三层云带：远处被指数雾吃成一条连续地平线，中景是主要团絮体积，近景稀疏大团做前景遮挡。
# 留出 z ∈ (-480, 260) 的舞台，避免云板穿过主巨构底面或糊住贴地机位。
const CLOUD_BANDS := [
	{"z0": -2800.0, "z1": -1500.0, "n": 96, "w0": 160.0, "w1": 520.0,
		"y0": 8.0, "y1": 30.0, "lobes": 3, "air": 0.80},
	{"z0": -1500.0, "z1": -480.0, "n": 84, "w0": 110.0, "w1": 380.0,
		"y0": 14.0, "y1": 72.0, "lobes": 4, "air": 0.40},
	{"z0": 260.0, "z1": 1400.0, "n": 36, "w0": 180.0, "w1": 520.0,
		"y0": 20.0, "y1": 100.0, "lobes": 5, "air": 0.15},
]

func _ground() -> void:
	var root := Node3D.new()
	root.name = "Terrain"
	add_child(root)
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = Vector3(6000, 4, 6000)
	mi.mesh = bm
	mi.material_override = _ground_mat()
	mi.position = Vector3(0, -2.1, -600)
	root.add_child(mi)

	var rng := RandomNumberGenerator.new()
	rng.seed = 20261226
	var clouds: Array = []
	for band in CLOUD_BANDS:
		var b: Dictionary = band
		for i in range(int(b.n)):
			var x := rng.randf_range(-2600.0, 2600.0)
			var z := rng.randf_range(float(b.z0), float(b.z1))
			var w := rng.randf_range(float(b.w0), float(b.w1))
			var d := w * rng.randf_range(0.28, 0.82)
			var y := rng.randf_range(float(b.y0), float(b.y1))
			var h := rng.randf_range(2.2, 6.5)
			# 空气透视：远带趋近地平线色，近带保持 MIST 的冷灰
			var base := MIST.lerp(FOG_COLOR, rng.randf_range(0.12, 0.62))
			base = base.lerp(HORIZON, float(b.air) * 0.38)
			var lift_span := float(b.y1) - float(b.y0) + 1.0
			for j in range(int(b.lobes)):
				# 每朵云由数个重叠 lobe 组成，边缘错开、旋转，避免硬边矩形读成板子
				var a := TAU * (float(j) / float(b.lobes)) + rng.randf_range(-0.45, 0.45)
				var r := rng.randf_range(0.16, 0.64)
				var lx := x + cos(a) * w * 0.5 * r
				var lz := z + sin(a) * d * 0.5 * r
				# 主巨构底面足迹内不放云，免得云板穿过混凝土
				if absf(lx) < 500.0 and lz > -360.0 and lz < -160.0:
					continue
				# 出生点舞台也留空：云带 3 的 lobe 能漂到 z≈60，白色云板贴脸会把
				# 默认站定的初始构图糊成一片过曝白（漫游走开后才恢复正常）。
				if absf(lx) < 300.0 and lz > -40.0 and lz < 260.0:
					continue
				var ly := y + (1.0 - r) * h * 0.7 + rng.randf_range(-1.4, 1.4)
				var lw := w * rng.randf_range(0.34, 0.66) * (0.72 + 0.46 * (1.0 - r))
				var ld := d * rng.randf_range(0.36, 0.74)
				var lh := h * rng.randf_range(0.75, 1.7)
				var lift := clampf((ly - float(b.y0)) / lift_span, 0.0, 1.0)
				var sunward := clampf((lx - x) / (w * 0.5) * 0.5 + 0.5, 0.0, 1.0)
				var shade := rng.randf_range(0.70, 0.90) + lift * 0.18 + sunward * 0.10
				var c := base * shade
				# 顶部向阳面偏暖，逆光下把团絮的层次读出来
				c = c.lerp(KEY_COLOR * 0.55, lift * sunward * 0.26)
				var it := _item(Vector3(lx, ly, lz), Vector3(lw, lh, ld), c,
					Quaternion(Vector3.UP, rng.randf_range(-0.30, 0.30)))
				it["ph"] = rng.randf_range(0.0, TAU)
				clouds.append(it)
	cloud_items = clouds
	cloud_mm = _emit(root, clouds, _unit_box(), _mat(Color.WHITE, 1.0, 0.0, true))

# 云海只做极慢漂移与起伏，周期数百秒；比镜头推进慢一个量级，才显得巨大而静止
var cloud_tick: int = 0

func _pose_clouds() -> void:
	if cloud_mm == null:
		return
	# 漂移周期数百秒，每 3 帧更新一次 MultiMesh buffer 完全看不出差别，
	# 省掉每帧 216 次 set_instance_transform 与对应的 GPU buffer 上传。
	cloud_tick += 1
	if cloud_tick % 3 != 0:
		return
	for i in range(cloud_items.size()):
		var it: Dictionary = cloud_items[i]
		var ph: float = it.ph
		var p: Vector3 = it.p
		p.x += 14.0 * sin(t * 0.019 + ph)
		p.z += 9.0 * sin(t * 0.013 + ph * 1.7)
		p.y += 2.2 * sin(t * 0.027 + ph * 2.3)
		cloud_mm.set_instance_transform(i, Transform3D(Basis(it.q).scaled(it.s), p))

# ------------------------------------------------------------------ 主巨构
func _megastructure() -> void:
	var root := Node3D.new()
	root.name = "Megastructure"
	add_child(root)
	var items: Array = []
	var rng := RandomNumberGenerator.new()
	rng.seed = 7731
	var front := BODY_Z + BODY_D * 0.5

	for s in range(SEG):
		var cx := -BODY_W * 0.5 + (float(s) + 0.5) * SEG_W
		# 中段高、两端低：巨构读作「山」而不是「楼」
		var hh := BODY_H * (0.52 + 0.48 * sin(PI * (float(s) + 0.5) / float(SEG)))
		var shade := rng.randf_range(0.82, 1.08)
		var base := CONCRETE * shade
		items.append(_item(Vector3(cx, hh * 0.5, BODY_Z),
			Vector3(SEG_W - 2.0, hh, BODY_D), base))
		# 退台：逐级收窄的冠部，制造不可能的工程尺度
		for k in range(3):
			var ky := hh + (float(k) + 0.5) * 11.0
			var kw := SEG_W * (0.78 - float(k) * 0.20)
			var kd := BODY_D * (0.80 - float(k) * 0.16)
			items.append(_item(Vector3(cx, ky, BODY_Z),
				Vector3(kw, 11.0, kd), base * (0.90 + 0.04 * float(k))))
		# 竖向肋：把 430m 高的立面切成能被人眼度量的重复单元
		var ribs := 18
		for r in range(ribs):
			var rx := cx - SEG_W * 0.5 + (float(r) + 0.5) * SEG_W / float(ribs)
			items.append(_item(Vector3(rx, hh * 0.5, front + 1.2),
				Vector3(2.6, hh, 5.0), base * 0.80))
		# 凹廊横带：每 26m 一道水平阴影缝
		var bands := int(hh / 26.0)
		for b in range(1, bands):
			items.append(_item(Vector3(cx, float(b) * 26.0, front + 2.0),
				Vector3(SEG_W, 2.2, 4.0), base * 0.55))
		# 窗格矩阵：绝大多数是暗洞，极少数还亮着（文明刚离场）
		var cols := 22
		var rows := int(hh / 16.0)
		for c in range(cols):
			for r in range(rows):
				var wx := cx - SEG_W * 0.5 + (float(c) + 0.5) * SEG_W / float(cols)
				var wy := 9.0 + float(r) * 16.0
				if wy > hh - 8.0:
					continue
				var u := rng.randf()
				var col := Color(0.035, 0.045, 0.055)
				if u > 0.985:
					col = Color(1.40, 0.78, 0.36)   # 暖窗，靠 glow 出光晕
				elif u > 0.94:
					col = Color(0.085, 0.095, 0.105)
				items.append(_item(Vector3(wx, wy, front + 1.5),
					Vector3(SEG_W / float(cols) * 0.42, 6.4, 1.2), col))
		# 段间伸缩缝：垂直的暗槽
		items.append(_item(Vector3(cx + SEG_W * 0.5, hh * 0.5, front + 1.0),
			Vector3(3.2, hh, 3.0), Color(0.055, 0.062, 0.068)))

	# 底部裙房与扶壁：把巨构压进荒原，避免「悬浮的盒子」
	for s in range(SEG):
		var cx := -BODY_W * 0.5 + (float(s) + 0.5) * SEG_W
		items.append(_item(Vector3(cx, 4.0, front + 34.0),
			Vector3(SEG_W * 0.92, 8.0, 70.0), CONCRETE * 0.72))
		for k in range(4):
			var bx := cx - SEG_W * 0.5 + (float(k) + 0.5) * SEG_W / 4.0
			items.append(_item(Vector3(bx, 24.0, front + 12.0),
				Vector3(9.0, 48.0, 24.0), CONCRETE * 0.66))
	_emit(root, items, _unit_box(), _concrete_mat())

# ------------------------------------------------------------------ 巨环（巨大沉默物体）
func _arc() -> void:
	var root := Node3D.new()
	root.name = "Arc"
	add_child(root)
	var items: Array = []
	var center := Vector3(220.0, -190.0, -1750.0)
	var radius := 980.0
	var n := 72
	# 只留上半段弧线，环心落在画面外，人眼自己补出不可能的尺度
	for i in range(n):
		var a := PI * (0.12 + 0.76 * float(i) / float(n - 1))
		var p := center + Vector3(cos(a) * radius, sin(a) * radius, 0)
		var tangent := Vector3(-sin(a), cos(a), 0)
		var q := Quaternion(Vector3.FORWARD, atan2(tangent.y, tangent.x))
		var c := Color(0.19, 0.215, 0.240).lerp(Color(0.44, 0.365, 0.285), float(i) / float(n))
		items.append(_item(p, Vector3(radius * PI * 0.76 / float(n) * 1.06, 26.0, 42.0), c, q))
		# 内侧细肋，读得出构造而不是一根光带
		if i % 3 == 0:
			items.append(_item(p + Vector3(-cos(a), -sin(a), 0) * 30.0,
				Vector3(4.0, 74.0, 46.0), Color(0.13, 0.15, 0.16), q))
	_emit(root, items, _unit_box(), _concrete_mat())

# ------------------------------------------------------------------ 无限墙与柱列
func _wall() -> void:
	var root := Node3D.new()
	root.name = "Wall"
	add_child(root)
	var items: Array = []
	items.append(_item(Vector3(0, 13.0, -70.0), Vector3(2600, 26.0, 14.0), CONCRETE * 0.70))
	for i in range(72):
		var x := -1300.0 + float(i) * 36.0
		items.append(_item(Vector3(x, 16.0, -70.0), Vector3(7.0, 32.0, 20.0), CONCRETE * 0.86))
		# 柱顶灯：远处一串极小光点，也是尺度标尺
		if i % 6 == 0:
			items.append(_item(Vector3(x, 33.5, -70.0), Vector3(2.2, 1.6, 2.2),
				Color(1.1, 0.72, 0.38)))
	_emit(root, items, _unit_box(), _concrete_mat())

# ------------------------------------------------------------------ 尺度标尺：一个人
# 角色模型不引入 glb/贴图：低分段的圆柱/球/立方原语在 _ready() 里生成一次，实例共享网格。
# Node3D 关节层级（髋→膝、肩→肘）让四肢绕关节转，而不是像旧版那样整块方块绕中心摆。
func _char_meshes() -> Dictionary:
	var cyl := CylinderMesh.new()
	cyl.top_radius = 0.5
	cyl.bottom_radius = 0.5
	cyl.height = 1.0
	cyl.radial_segments = 8
	cyl.rings = 1
	var sph := SphereMesh.new()
	sph.radius = 0.5
	sph.radial_segments = 10
	sph.rings = 6
	return {"cyl": cyl, "sph": sph, "box": _unit_box()}

func _part(parent: Node, mesh: Mesh, mat: Material, p: Vector3, s: Vector3) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = p
	mi.scale = s
	parent.add_child(mi)
	return mi

func _pivot(parent: Node, p: Vector3) -> Node3D:
	var n := Node3D.new()
	n.position = p
	parent.add_child(n)
	return n

func _char_mat(c: Color, rim: float = 0.0) -> StandardMaterial3D:
	var m := _mat(c, 0.88)
	if rim > 0.0:
		m.rim_enabled = true
		m.rim = rim
		m.rim_tint = 0.6
	return m

# 贴地软接触阴影：程序生成径向 alpha，避免 near-field CSM 的 normal_bias 把 1.8m 小人的影子推开
func _contact_shadow_mat() -> StandardMaterial3D:
	const N := 64
	var img := Image.create(N, N, false, Image.FORMAT_RGBA8)
	for y in range(N):
		for x in range(N):
			var d := Vector2(float(x) + 0.5, float(y) + 0.5) / float(N) * 2.0 - Vector2.ONE
			var a: float = pow(clampf(1.0 - d.length(), 0.0, 1.0), 1.7)
			img.set_pixel(x, y, Color(0.02, 0.025, 0.032, a * 0.55))
	var m := StandardMaterial3D.new()
	m.albedo_texture = ImageTexture.create_from_image(img)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	return m

func _figure() -> void:
	var root := Node3D.new()
	root.name = "Figure"
	add_child(root)
	var p := Vector3(14.0, 0.0, -20.0)
	figure_pos = p
	var mm := _char_meshes()
	var cyl: Mesh = mm.cyl
	var sph: Mesh = mm.sph
	var box: Mesh = mm.box
	# 巨构的冷暗基调 + 一点赭金边缘光：1.8m 的剪影在云海前要读得出轮廓与装备
	var coat := _char_mat(Color(0.058, 0.070, 0.086), 0.30)
	var cloth := _char_mat(Color(0.040, 0.048, 0.060), 0.18)
	var skin := _char_mat(Color(0.46, 0.36, 0.29), 0.22)
	var pack := _char_mat(Color(0.145, 0.125, 0.105), 0.24)
	var trim := _char_mat(Color(0.56, 0.37, 0.20), 0.20)
	var boot := _char_mat(Color(0.028, 0.032, 0.040), 0.12)

	figure_root = Node3D.new()
	figure_root.position = p
	figure_root.rotation.y = face_yaw
	root.add_child(figure_root)

	var plane := PlaneMesh.new()
	plane.size = Vector2.ONE
	var blob := _part(figure_root, plane, _contact_shadow_mat(), Vector3(0, 0.02, 0), Vector3(1.4, 0.9, 1.0))
	blob.rotation.x = -PI * 0.5
	blob.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF

	figure_body = _pivot(figure_root, Vector3.ZERO)
	_part(figure_body, cyl, coat, Vector3(0, 1.20, 0), Vector3(0.40, 0.56, 0.25))   # 胸廓
	_part(figure_body, sph, coat, Vector3(0, 1.44, 0), Vector3(0.42, 0.20, 0.27))   # 肩线
	_part(figure_body, cyl, cloth, Vector3(0, 1.05, 0), Vector3(0.30, 0.30, 0.22))  # 腰
	_part(figure_body, sph, cloth, Vector3(0, 0.94, 0), Vector3(0.34, 0.22, 0.24))  # 胯
	# 背包 / 肩带 / 领口：第三人称看到的是背面，赭金小色块把「人」从方块堆里分出来
	_part(figure_body, box, pack, Vector3(0, 1.22, -0.19), Vector3(0.34, 0.44, 0.18))
	_part(figure_body, box, trim, Vector3(-0.14, 1.40, 0.10), Vector3(0.06, 0.30, 0.03))
	_part(figure_body, box, trim, Vector3(0.14, 1.40, 0.10), Vector3(0.06, 0.30, 0.03))
	_part(figure_body, sph, trim, Vector3(0, 1.50, 0.02), Vector3(0.30, 0.10, 0.26))

	figure_head = _pivot(figure_body, Vector3(0, 1.63, 0))
	_part(figure_head, sph, skin, Vector3.ZERO, Vector3(0.22, 0.26, 0.22))
	_part(figure_head, sph, boot, Vector3(0, 0.09, -0.02), Vector3(0.24, 0.16, 0.24))
	_part(figure_head, box, boot, Vector3(0, -0.01, 0.115), Vector3(0.13, 0.045, 0.03))

	for k in range(2):
		var sx := -1.0 if k == 0 else 1.0
		var arm := _pivot(figure_body, Vector3(sx * 0.235, 1.43, 0))
		figure_arm.append(arm)
		_part(arm, sph, coat, Vector3.ZERO, Vector3(0.17, 0.17, 0.17))
		_part(arm, cyl, coat, Vector3(0, -0.19, 0), Vector3(0.14, 0.38, 0.14))
		var elbow := _pivot(arm, Vector3(0, -0.38, 0))
		figure_elbow.append(elbow)
		_part(elbow, sph, coat, Vector3.ZERO, Vector3(0.13, 0.13, 0.13))
		_part(elbow, cyl, cloth, Vector3(0, -0.16, 0), Vector3(0.12, 0.32, 0.12))
		_part(elbow, sph, skin, Vector3(0, -0.33, 0), Vector3(0.11, 0.12, 0.11))
		var hip := _pivot(figure_body, Vector3(sx * 0.105, 0.90, 0))
		figure_hip.append(hip)
		_part(hip, cyl, cloth, Vector3(0, -0.22, 0), Vector3(0.17, 0.46, 0.18))
		_part(hip, box, coat, Vector3(0, -0.16, -0.10), Vector3(0.20, 0.42, 0.06))   # 大衣后摆
		var knee := _pivot(hip, Vector3(0, -0.45, 0))
		figure_knee.append(knee)
		_part(knee, sph, cloth, Vector3.ZERO, Vector3(0.17, 0.17, 0.17))
		_part(knee, cyl, cloth, Vector3(0, -0.20, 0), Vector3(0.14, 0.40, 0.15))
		_part(knee, box, boot, Vector3(0, -0.40, 0.045), Vector3(0.18, 0.13, 0.30))

	# 那辆同样渺小的车仍在原位，_build_blockers() 里的矩形与它对应
	var car := _pivot(root, Vector3(34.0, 0.0, 48.0))
	_part(car, box, _char_mat(Color(0.055, 0.062, 0.070)), Vector3(0, 0.75, 0), Vector3(4.2, 1.5, 1.9))
	_load_character()

# ------------------------------------------------- 二游角色的 MToon 风格渲染链
# VRM/MToon 是 VRoid / 二游角色的行业材质：分段漫反射 + shade 色 + 球面 matcap /
# 参数化边缘光 + 头发高光 + 反面外扩描边。GLTFDocument 不认 VRM 扩展，staging 把 27 组
# MToon 参数写进 GLB 的 asset.extras.wb_mtoon，这里按材质名把 StandardMaterial3D
# 换成自定义 spatial shader，并复制一份反面外扩的描边 pass（蒙皮由引擎自动注入）。
const MTOON_GLSL := "uniform sampler2D u_albedo : source_color, filter_linear_mipmap, repeat_enable;\n" \
	+ "uniform sampler2D u_matcap : source_color, filter_linear, repeat_disable;\n" \
	+ "uniform sampler2D u_spe : source_color, filter_linear, repeat_enable;\n" \
	+ "uniform sampler2D u_normal_tex : hint_normal, filter_linear_mipmap, repeat_enable;\n" \
	+ "uniform vec4 u_color : source_color;\n" \
	+ "uniform vec3 u_shade : source_color;\n" \
	+ "uniform vec3 u_sun;\n" \
	+ "uniform vec3 u_rim_warm : source_color;\n" \
	+ "uniform vec3 u_rim_cool : source_color;\n" \
	+ "uniform vec3 u_char_fwd;\n" \
	+ "uniform float u_shift;\n" \
	+ "uniform float u_toony;\n" \
	+ "uniform float u_grade;\n" \
	+ "uniform float u_indirect;\n" \
	+ "uniform float u_cutoff;\n" \
	+ "uniform float u_alpha_mode;\n" \
	+ "uniform float u_bands;\n" \
	+ "uniform float u_rim_pow;\n" \
	+ "uniform vec3 u_rim_color : source_color;\n" \
	+ "uniform float u_rim_lift;\n" \
	+ "uniform float u_rim_gain;\n" \
	+ "uniform float u_has_matcap;\n" \
	+ "uniform float u_has_spe;\n" \
	+ "uniform float u_has_normal;\n" \
	+ "uniform float u_hair;\n" \
	+ "uniform float u_eye;\n" \
	+ "uniform float u_metal;\n" \
	+ "uniform float u_spec_gain;\n" \
	+ "void fragment() {\n" \
	+ "  vec4 base = texture(u_albedo, UV) * u_color;\n" \
	+ "  float a = base.a;\n" \
	+ "  if (u_alpha_mode > 1.5) { if (a < 0.01) discard; }\n" \
	+ "  else if (u_alpha_mode > 0.5) { if (a < u_cutoff) discard; a = 1.0; }\n" \
	+ "  else { a = 1.0; }\n" \
	+ "  // 法线贴图（MToon _BumpMap）：GLTFDocument 给蒙皮网格生成了 TANGENT/BINORMAL，\n" \
	+ "  // 发丝/衣纹起伏要参与赛璐璐明暗边界，否则色阶永远贴在平滑的插值法线上。\n" \
	+ "  vec3 N = NORMAL;\n" \
	+ "  if (u_has_normal > 0.5) {\n" \
	+ "    vec3 nm = texture(u_normal_tex, UV).xyz * 2.0 - 1.0;\n" \
	+ "    N = normalize(mat3(TANGENT, BINORMAL, NORMAL) * nm);\n" \
	+ "  }\n" \
	+ "  vec3 Nw = normalize((INV_VIEW_MATRIX * vec4(N, 0.0)).xyz);\n" \
	+ "  vec3 Vw = normalize((INV_VIEW_MATRIX * vec4(VIEW, 0.0)).xyz);\n" \
	+ "  vec3 L = normalize(u_sun);\n" \
	+ "  // MToon  shadeShift / shadeToony：半兰伯特先平移，再按 toony 收窄明暗过渡带，\n" \
	+ "  // 最后量化成三段明度；边界宽度由 1-toony 决定（toony=0.9 几乎是硬边）。\n" \
	+ "  float lam = dot(Nw, L) * 0.5 + 0.5;\n" \
	+ "  float shifted = clamp(lam * u_grade + u_shift + 0.5, 0.0, 1.0);\n" \
	+ "  float s = clamp((shifted - 0.5) / max(0.06, 1.0 - u_toony) + 0.5, 0.0, 1.0);\n" \
	+ "  float q = clamp(floor(s * u_bands + 0.15) / max(1.0, u_bands - 1.0), 0.0, 1.0);\n" \
	+ "  if (u_eye > 0.5) q = max(q, 0.62);\n" \
	+ "  vec3 shadel = mix(vec3(1.0), u_shade, 0.72);\n" \
	+ "  vec3 col = mix(base.rgb * shadel, base.rgb, q);\n" \
	+ "  col += base.rgb * (0.08 + u_indirect * 0.8);\n" \
	+ "  col *= 1.18;\n" \
	+ "  // 定向边缘光：太阳落在角色左右哪一侧决定暖/冷，逆光越正越亮，\n" \
	+ "  // 而不是一盏全角度均匀的 fresnel 白边。\n" \
	+ "  vec3 fwd = normalize(vec3(u_char_fwd.x, 0.0, u_char_fwd.z) + vec3(0.0001));\n" \
	+ "  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));\n" \
	+ "  vec3 Lp = normalize(vec3(L.x, 0.0, L.z) + vec3(0.0001));\n" \
	+ "  float sun_side = dot(right, Lp) >= 0.0 ? 1.0 : -1.0;\n" \
	+ "  float warm = clamp(0.5 + 0.5 * dot(Nw, right) * sun_side, 0.0, 1.0);\n" \
	+ "  vec3 dir_rim = mix(u_rim_cool, u_rim_warm, warm);\n" \
	+ "  float back = clamp(dot(fwd, -Lp) * 0.5 + 0.5, 0.0, 1.0);\n" \
	+ "  float nv = clamp(dot(Nw, Vw), 0.0, 1.0);\n" \
	+ "  float fres = pow(1.0 - nv, u_rim_pow);\n" \
	+ "  float rim_f = clamp(fres + u_rim_lift * pow(1.0 - nv, 2.0), 0.0, 1.0);\n" \
	+ "  vec2 mcuv = vec2(N.x, N.y) * 0.495 + 0.5;\n" \
	+ "  vec3 rim = dir_rim * (0.35 + 0.65 * back) * rim_f\n" \
	+ "           + u_rim_color * rim_f * 0.35\n" \
	+ "           + texture(u_matcap, mcuv).rgb * fres * u_has_matcap;\n" \
	+ "  col += rim * u_rim_gain;\n" \
	+ "  vec3 H = normalize(L + Vw);\n" \
	+ "  float ndh = max(dot(Nw, H), 0.0);\n" \
	+ "  if (u_hair > 0.5) {\n" \
	+ "    // 头发高光走 _spe 发丝遮罩，是二游的「天使环」而不是普通 Blinn-Phong。\n" \
	+ "    float sp = pow(ndh, 42.0);\n" \
	+ "    col += vec3(1.0, 0.93, 0.84) * sp * texture(u_spe, UV).r * u_spec_gain * u_has_spe;\n" \
	+ "  }\n" \
	+ "  if (u_metal > 0.5) {\n" \
	+ "    // 拉链/扣件/发夹等硬质件用窄而硬的赛璐璐高光带，跟软布料拉开材质层次。\n" \
	+ "    float sp = pow(ndh, 96.0);\n" \
	+ "    col += vec3(1.0, 0.96, 0.88) * step(0.30, sp) * sp * u_spec_gain * 0.9;\n" \
	+ "  }\n" \
	+ "  ALBEDO = col;\n" \
	+ "  ALPHA = a;\n" \
	+ "}\n"
# 描边不是纯黑：MToon 的 _OutlineColor 本身就是发色/肤色系的深色，
# 再按底色染、按太阳方向做冷暖偏移，并用 _OutlineWidthTexture 逐 UV 控制粗细
# （脸部 256² 宽度图让眼线/睫毛只在需要的地方留线）。
const MTOON_OUTLINE_GLSL := "shader_type spatial;\n" \
	+ "render_mode unshaded, cull_front;\n" \
	+ "uniform sampler2D u_owt : filter_linear, repeat_disable;\n" \
	+ "uniform sampler2D u_base : source_color, filter_linear, repeat_disable;\n" \
	+ "uniform float u_width;\n" \
	+ "uniform float u_has_owt;\n" \
	+ "uniform float u_has_base;\n" \
	+ "uniform vec3 u_color : source_color;\n" \
	+ "uniform vec3 u_sun;\n" \
	+ "uniform vec3 u_rim_warm : source_color;\n" \
	+ "void vertex() {\n" \
	+ "  float w = u_width;\n" \
	+ "  if (u_has_owt > 0.5) w *= clamp(texture(u_owt, UV).r, 0.0, 1.0);\n" \
	+ "  VERTEX += NORMAL * w;\n" \
	+ "}\n" \
	+ "void fragment() {\n" \
	+ "  vec3 Nw = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);\n" \
	+ "  float lit = clamp(dot(Nw, normalize(u_sun)) * 0.5 + 0.5, 0.0, 1.0);\n" \
	+ "  vec3 ink = u_color * 0.62;\n" \
	+ "  if (u_has_base > 0.5) ink = mix(ink, texture(u_base, UV).rgb * 0.42, 0.35);\n" \
	+ "  ink *= mix(vec3(0.74, 0.84, 1.0), vec3(1.06, 0.95, 0.88), lit);\n" \
	+ "  ink += u_rim_warm * pow(lit, 3.0) * 0.10;\n" \
	+ "  ALBEDO = ink;\n" \
	+ "}\n"
const TOON_BANDS := 3.0           # 三段赛璐璐明度
const TOON_RIM_WARM := Vector3(1.00, 0.72, 0.54)   # 太阳侧轮廓：暖橙
const TOON_RIM_COOL := Vector3(0.42, 0.62, 1.00)   # 背光侧轮廓：冷蓝（呼应云海）
const OUTLINE_GAIN := 0.16        # MToon _OutlineWidth → 世界单位，随跟距保持像素宽度
var mtoon_shaders: Dictionary = {}
var mtoon_outline_mats: Array = []   # [{mat, ow}]，每帧按跟距刷新描边宽度
var mtoon_surf_mats: Array = []      # 每帧刷新人物朝向，供定向边缘光用
var mtoon_stats := {"surfaces": 0, "outlines": 0, "params": 0, "skinned": 0,
	"normals": 0, "owt": 0, "metals": 0}

func _flat_tex(c: Color) -> ImageTexture:
	var im := Image.create(1, 1, false, Image.FORMAT_RGBA8)
	im.fill(c)
	return ImageTexture.create_from_image(im)

func _mtoon_shader(mode: int) -> Shader:
	if mtoon_shaders.has(mode):
		return mtoon_shaders[mode]
	var rm := "cull_back"
	if mode == 1: rm = "cull_disabled"
	elif mode == 2: rm = "blend_mix, depth_draw_never, cull_back"
	elif mode == 3: rm = "blend_mix, depth_draw_never, cull_disabled"
	var s := Shader.new()
	s.code = "shader_type spatial;\nrender_mode unshaded, " + rm + ";\n" + MTOON_GLSL
	mtoon_shaders[mode] = s
	return s

func _apply_mtoon(state: GLTFState, sc: Node3D) -> void:
	var j: Dictionary = state.get_json()
	var ex: Dictionary = j.get("asset", {}).get("extras", {})
	var table: Array = ex.get("wb_mtoon", [])
	var names: Array = ex.get("wb_materials", [])
	if table.is_empty() or names.is_empty():
		print("[megastructure-toon] no MToon extras, keep glTF materials")
		return
	var byname := {}
	for i in range(min(table.size(), names.size())):
		byname[names[i]] = table[i]
	var imgs: Array = state.get_images()
	var texs: Array = j.get("textures", [])
	var black := _flat_tex(Color(0, 0, 0, 1))
	var outline_sh := Shader.new()
	outline_sh.code = MTOON_OUTLINE_GLSL
	var white := _flat_tex(Color(1, 1, 1, 1))
	var count := 0
	var outlines := 0
	var normals := 0
	var widths := 0
	var metals := 0
	mtoon_surf_mats.clear()
	mtoon_outline_mats.clear()
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		var inst := mi as MeshInstance3D
		var mesh: Mesh = inst.mesh
		if mesh == null:
			continue
		var surf_p: Array = []
		var surf_base: Array = []    # 原 StandardMaterial3D 的 albedo，供彩色描边染色
		for s in range(mesh.get_surface_count()):
			var src := mesh.surface_get_material(s) as StandardMaterial3D
			if src == null: continue
			var p: Dictionary = byname.get(src.resource_name, {})
			if p.is_empty(): continue
			surf_p.append(p)
			surf_base.append(src.albedo_texture)
			var mode := 0
			if p.am == 2:
				mode = 3 if p.ds == 1 else 2
			elif p.ds == 1:
				mode = 1
			var m := ShaderMaterial.new()
			m.shader = _mtoon_shader(mode)
			m.set_shader_parameter("u_albedo", src.albedo_texture if src.albedo_texture != null else black)
			m.set_shader_parameter("u_color", src.albedo_color)
			m.set_shader_parameter("u_shade", Vector3(p.sh[0], p.sh[1], p.sh[2]))
			m.set_shader_parameter("u_sun", SUN_DIR)
			m.set_shader_parameter("u_shift", p.ss)
			m.set_shader_parameter("u_toony", p.st)
			m.set_shader_parameter("u_grade", p.sg)
			m.set_shader_parameter("u_indirect", p.ii)
			m.set_shader_parameter("u_cutoff", p.co)
			m.set_shader_parameter("u_alpha_mode", p.am)
			m.set_shader_parameter("u_bands", TOON_BANDS)
			m.set_shader_parameter("u_rim_pow", clampf(float(p.get("rp", 3.0)), 1.0, 64.0))
			m.set_shader_parameter("u_rim_lift", clampf(float(p.get("rl", 0.0)), 0.0, 1.0))
			var rc: Array = p.get("rc", [0, 0, 0])
			m.set_shader_parameter("u_rim_color", Vector3(rc[0], rc[1], rc[2]))
			m.set_shader_parameter("u_rim_gain", 0.85)
			m.set_shader_parameter("u_spec_gain", 0.65)
			m.set_shader_parameter("u_hair", p.hair)
			m.set_shader_parameter("u_eye", p.eye)
			m.set_shader_parameter("u_rim_warm", TOON_RIM_WARM)
			m.set_shader_parameter("u_rim_cool", TOON_RIM_COOL)
			m.set_shader_parameter("u_char_fwd", Vector3(sin(face_yaw), 0.0, cos(face_yaw)))
			m.set_shader_parameter("u_metal", float(p.get("mt", 0)))
			mtoon_surf_mats.append(m)
			if p.get("mt", 0) == 1: metals += 1
			# staging 把 MToon _BumpMap 写成 glTF normalTexture，GLTFDocument 会挂到
			# StandardMaterial3D.normal_texture；这里转绑到自定义 shader 的切线空间采样。
			var ntex: Texture2D = white
			if src.normal_texture != null:
				ntex = src.normal_texture
				normals += 1
			m.set_shader_parameter("u_normal_tex", ntex)
			m.set_shader_parameter("u_has_normal", 1.0 if src.normal_texture != null else 0.0)
			var rimtex: Texture2D = black
			if p.rim >= 0 and p.rim < texs.size():
				var ii: int = texs[p.rim].source
				if ii < imgs.size(): rimtex = imgs[ii]
			var spetex: Texture2D = black
			if p.spe >= 0 and p.spe < texs.size():
				var si: int = texs[p.spe].source
				if si < imgs.size(): spetex = imgs[si]
			m.set_shader_parameter("u_matcap", rimtex)
			m.set_shader_parameter("u_spe", spetex)
			m.set_shader_parameter("u_has_matcap", 1.0 if p.rim >= 0 else 0.0)
			m.set_shader_parameter("u_has_spe", 1.0 if p.spe >= 0 else 0.0)
			mesh.surface_set_material(s, m)
			count += 1
		if surf_p.is_empty():
			continue
		# 反面外扩描边：复制 MeshInstance3D 与 ArrayMesh，保留相对 skeleton 路径，
		# 逐表面用同一个 cull_front shader，宽度/颜色取该表面材质的 MToon 参数。
		var dup := inst.duplicate(0) as MeshInstance3D
		dup.name = inst.name + "_Outline"
		dup.mesh = mesh.duplicate() as Mesh
		dup.skeleton = inst.skeleton
		inst.get_parent().add_child(dup)
		for s in range(dup.mesh.get_surface_count()):
			var p2: Dictionary = surf_p[mini(s, surf_p.size() - 1)]
			var om := ShaderMaterial.new()
			om.shader = outline_sh
			om.set_shader_parameter("u_color", Vector3(p2.oc[0], p2.oc[1], p2.oc[2]))
			om.set_shader_parameter("u_width", p2.ow * OUTLINE_GAIN)
			om.set_shader_parameter("u_sun", SUN_DIR)
			om.set_shader_parameter("u_rim_warm", TOON_RIM_WARM)
			var oi: int = p2.get("owt", -1)
			var ot: Texture2D = white
			if oi >= 0 and oi < texs.size():
				var oii: int = texs[oi].source
				if oii < imgs.size(): ot = imgs[oii]
				widths += 1
			om.set_shader_parameter("u_owt", ot)
			om.set_shader_parameter("u_has_owt", 1.0 if oi >= 0 else 0.0)
			var bt: Texture2D = surf_base[mini(s, surf_base.size() - 1)]
			var has_base := bt != null
			if not has_base: bt = black
			om.set_shader_parameter("u_base", bt)
			om.set_shader_parameter("u_has_base", 1.0 if has_base else 0.0)
			dup.mesh.surface_set_material(s, om)
			mtoon_outline_mats.append({"mat": om, "ow": p2.ow})
		outlines += 1
	# 描边 pass 必须仍挂在骨架上、且 ArrayMesh 带骨骼权重，否则会退化成绑定姿态的鬼影。
	var skinned := 0
	for mi in sc.find_children("*_Outline", "MeshInstance3D", true, false):
		var o := mi as MeshInstance3D
		if o.get_node_or_null(o.skeleton) is Skeleton3D and o.mesh.get_surface_count() > 0:
			if o.mesh.surface_get_format(0) & Mesh.ARRAY_FORMAT_BONES:
				skinned += 1
	mtoon_stats = {"surfaces": count, "outlines": outlines, "params": table.size(), "skinned": skinned,
		"normals": normals, "owt": widths, "metals": metals}
	print("[megastructure-toon] surfaces=%d outlines=%d skinned=%d params=%d shaders=%d bands=%.0f normals=%d widthmaps=%d metals=%d" % [
		count, outlines, skinned, table.size(), mtoon_shaders.size(), TOON_BANDS, normals, widths, metals])

var last_outline_w := -1.0
var last_outline_count := -1
var last_char_fwd := Vector3(9.0, 9.0, 9.0)
var last_surf_count := -1

func _sync_outline_width() -> void:
	# MToon 的 _OutlineWidthMode=ScreenCoordinates：跟距变化时描边保持近似像素宽度。
	# 材质数组会被 GLB 异步加载/NPC 染色重建，所以数组长度变化也要强制刷新。
	var w := OUTLINE_GAIN * (0.35 + 0.065 * dist)
	if absf(w - last_outline_w) > 0.0005 or last_outline_count != mtoon_outline_mats.size():
		last_outline_w = w
		last_outline_count = mtoon_outline_mats.size()
		for e in mtoon_outline_mats:
			(e.mat as ShaderMaterial).set_shader_parameter("u_width", e.ow * w)
	# 定向边缘光的冷暖分界跟着人物朝向走，而不是钉死在世界坐标。
	var fwd := Vector3(sin(face_yaw), 0.0, cos(face_yaw))
	if fwd.distance_squared_to(last_char_fwd) > 0.0001 or last_surf_count != mtoon_surf_mats.size():
		last_char_fwd = fwd
		last_surf_count = mtoon_surf_mats.size()
		for m in mtoon_surf_mats:
			(m as ShaderMaterial).set_shader_parameter("u_char_fwd", fwd)

# 现成人物 GLB 异步加载：成功就替换程序化身体，失败/离线保留程序化人形。
func _load_character() -> void:
	if not VRM_NPC_CHAIN and "--wb-vrm-npc" not in OS.get_cmdline_user_args():
		print("[megastructure-char] VRM NPC chain off (thermal), skip walker.glb")
		return
	var req := HTTPRequest.new()
	req.timeout = 8.0
	# 默认逐帧轮询一次只收 64KB，软件渲染/低帧率时 3MB 要几十帧；
	# 线程模式下后台一次收完再回调，手机上也能立刻出现角色。
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_character)
	if req.request(CHAR_URL) != OK:
		print("[megastructure-char] request failed, keep procedural figure")

func _on_character(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		print("[megastructure-char] http failed result=%d code=%d, keep procedural" % [result, code])
		return
	var doc := GLTFDocument.new()
	var state := GLTFState.new()
	if doc.append_from_buffer(body, "", state) != OK:
		print("[megastructure-char] gltf parse failed, keep procedural")
		return
	var sc: Node3D = doc.generate_scene(state)
	if sc == null or figure_root == null or not is_instance_valid(figure_root):
		return
	_apply_mtoon(state, sc)
	# 低角度强侧光 SUN_DIR 配 4-splits CSM 会把 1.8m 角色投成细长扭曲的人形长影，
	# 视觉上像"残影"；卡通渲染只用贴地软接触阴影 blob，关掉角色本体投影。
	# NPC 由 sc.duplicate(0) 生成，会继承这个设置。
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		(mi as MeshInstance3D).cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	_rebind_mount_toon()
	char_scene = sc
	# 3000 / 动画库不同骨架、不同 FBX 单位产出的 glb 绑定高度差别很大（22 骨版 1.15m，
	# 79 骨动画库版 0.0077m）。按导入 mesh 的实际 AABB 高度归一到 1.8m 尺度标尺，
	# 换人形/多足骨架或换资产都不用再手调缩放常量。
	var bind_h := 0.0
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		var inst := mi as MeshInstance3D
		if inst.mesh != null:
			bind_h = maxf(bind_h, inst.mesh.get_aabb().size.y)
	if bind_h > 0.0001:
		sc.scale = Vector3.ONE * (1.8 / bind_h)
	else:
		sc.scale = Vector3.ONE * CHAR_SCALE
	print("[megastructure-char] bind height=%.4f scale=%.2f" % [bind_h, sc.scale.x])
	sc.rotation.y = CHAR_FACING
	figure_root.add_child(sc)
	figure_body.visible = false     # 程序化身体退位，贴地软阴影继续用
	char_ap = sc.find_child("AnimationPlayer", true, false) as AnimationPlayer
	_setup_char_anim()
	var sk := sc.find_child("Skeleton3D", true, false) as Skeleton3D
	print("[megastructure-char] loaded bytes=%d bones=%d clips=%s" % [
		body.size(), sk.get_bone_count() if sk != null else 0,
		str(char_ap.get_animation_list()) if char_ap != null else "none"])
	# 同一份 GLB 解析结果复用给站街 NPC：不再发第二次 HTTP / 不再 parse 一次 9MB
	if not npc_off:
		_spawn_npcs(sc)

# 三段动画不是「永远循环 walk」：建一棵 AnimationTree，状态机里 idle/walk/run 三个
# AnimationNodeAnimation 状态双向 xfade，外层 AnimationNodeTimeScale 用实测速度调步频。
# AnimationNodeStateMachinePlayback.travel() 走图上的过渡，所以切换有交叉淡入；
# AnimationTree 对未覆盖的轨自动回落到绑定姿态，切 idle 不会把腿卡在走路最后一帧。
func _setup_char_anim() -> void:
	if char_ap == null:
		return
	char_clips = []
	for an in char_ap.get_animation_list():
		# jump 是一次性动作，循环会让人物反复起跳
		char_ap.get_animation(an).loop_mode = Animation.LOOP_NONE if an == "jump" 			else Animation.LOOP_LINEAR
		if ANIM_STATES.has(an):
			char_clips.append(an)
	var bt := AnimationNodeBlendTree.new()
	var ts := AnimationNodeTimeScale.new()
	var sm := AnimationNodeStateMachine.new()
	bt.add_node("scale", ts)
	bt.add_node("sm", sm)
	for st in char_clips:
		var an := AnimationNodeAnimation.new()
		an.animation = StringName(st)
		sm.add_node(StringName(st), an)
	for from_st in char_clips:
		for to_st in char_clips:
			if from_st == to_st:
				continue
			var tr := AnimationNodeStateMachineTransition.new()
			tr.xfade_time = ANIM_BLEND
			tr.advance_mode = AnimationNodeStateMachineTransition.ADVANCE_MODE_AUTO
			sm.add_transition(StringName(from_st), StringName(to_st), tr)
	bt.connect_node("scale", 0, "sm")
	bt.connect_node("output", 0, "scale")
	char_tree = AnimationTree.new()
	char_tree.tree_root = bt
	figure_root.add_child(char_tree)
	char_tree.anim_player = char_tree.get_path_to(char_ap)
	char_tree.active = true
	print("[megastructure-anim] tree ready states=%s xfade=%.2f" % [str(char_clips), ANIM_BLEND])

# 状态转移只看实测速度：暂停/撞墙顶住 → idle；慢走/自动漫游 → walk；推满摇杆 → run。
# 步频 = 实测速度 / 片段名义速度，脚掌推进与人物位移同步；暂停时 TimeScale 归零冻结姿态。
func _sync_char_anim() -> void:
	# 骑乘时 AnimationTree 被 _apply_rider_pose 冻结，人物由静态骑姿 + 坐骑动态接管
	if char_tree == null or mount_riding:
		return
	if char_playback == null:
		char_playback = char_tree.get("parameters/sm/playback") as AnimationNodeStateMachinePlayback
		if char_playback == null:
			return
		char_playback.start("idle")
	var want := "idle"
	# 模板控制器接管移动，walking 不再是移动开关；基础状态只看实测速度
	if move_speed >= TPC_RUN_SPEED:
		want = "run"
	elif move_speed >= TPC_IDLE_SPEED:
		want = "walk"
	# 模板节点式状态机的路径覆盖：只有真正起跳才播 jump；Falling（含起步瞬间的
	# 地面检测抖动）不能覆盖速度状态，否则一推摇杆就先跳一下。
	if tpc_state_path.ends_with("Jumping") and char_clips.has("jump"):
		want = "jump"
	elif tpc_state_path.begins_with("Swimming/"):
		if char_clips.has("swim"):
			want = "swim"
		elif char_clips.has("walk"):
			want = "walk"
	# walker.glb 只有 idle/walk/run，jump/swim 之类状态不存在时回落到已有 clip
	if not char_clips.has(want):
		want = "idle" if char_clips.has("idle") else (char_clips[0] if not char_clips.is_empty() else want)
	if want != char_state:
		char_playback.travel(want)
		print("[megastructure-anim] %s -> %s speed=%.2f" % [char_state, want, move_speed])
		char_state = want
	var scale := 1.0
	if want == "idle":
		scale = 0.35
	elif want == "walk":
		scale = clampf(move_speed / TPC_WALK_NOMINAL, 0.55, 1.6)
	elif want == "run":
		scale = clampf(move_speed / TPC_RUN_NOMINAL, 0.7, 1.8)
	elif want == "jump" or want == "swim":
		scale = 1.0
	char_tree.set("parameters/scale/scale", scale)

# 第三人称下这个 1.8m 的小人既是玩家也是尺度标尺：根部绕 Y 转到 face_yaw（移动方向），
# GLB 到位时由骨骼动画走，程序化身体的髋/膝/肩/肘步态只作为离线回落（此时才可见）。
func _pose_figure() -> void:
	if figure_root == null:
		return
	# 骑乘时把人物整体抬到鞍座上（骨盆落在 MOUNT_SADDLE_Y），而不是把坐骑压进地面
	figure_root.position = figure_pos + Vector3(0.0, MOUNT_RIDER_Y if mount_riding else 0.0, 0.0)
	figure_root.rotation.y = face_yaw
	# GLB 到位时由状态机接管；下面这套髋/膝/肩/肘步态只作为离线回落（此时才可见）
	_sync_char_anim()
	var step := sin(t * 2.6)
	figure_body.position.y = 0.035 * absf(step)
	figure_body.rotation.x = 0.045 - 0.02 * absf(step)
	figure_body.rotation.z = 0.025 * step
	figure_head.rotation.x = -0.03 * step
	for k in range(2):
		var s := 1.0 if k == 0 else -1.0
		var swing := 0.42 * step * s
		figure_hip[k].rotation.x = swing
		figure_knee[k].rotation.x = 0.10 + 0.62 * maxf(0.0, -swing * 2.4)
		figure_arm[k].rotation.x = -0.32 * step * s + 0.05
		figure_elbow[k].rotation.x = 0.16 + 0.14 * maxf(0.0, swing)

# ------------------------------------------------- 荣耀式英雄 NPC（原创，不含任何商业游戏素材）
# 「英雄站街 + 头顶称号名牌 + 定位色脚下环 + 职业道具 + 靠近交谈」是 MOBA 的通用表现语汇，
# 称号、台词、配色、道具全部原创；角色本体复用同一份 CC0 VRM walker.glb：一次 HTTP、一次
# GLTFDocument 解析、一次 _apply_mtoon()，6 个实例只 duplicate 骨架 / AnimationPlayer，
# 共享网格与贴图，只复制 ShaderMaterial 改 MToon 的 shade 色 / 边缘光色 / 描边色，
# 手机上不额外占一份 5.8MB 顶点缓冲。
const NPC_TALK_R := 7.0            # 进入交谈 / 转向玩家的范围
const NPC_PLATE_R := 48.0          # 名牌可见距离，远处不画字
const NPC_CULL_R := 150.0          # 整个人剔除距离
const NPC_R := 0.95                # 贴地碰撞半径，玩家不能从 NPC 身上穿过去
const NPC_PROP_BONE := "J_Bip_R_Hand"
# Node.duplicate() 会共用 AnimationLibrary/Animation 资源，七棵 AnimationTree 又在同一帧
# 从 t=0 起播，结果所有人同相位同脚起落（集体顺拐/齐步）。按实例拆库并循环平移关键帧值，
# 让每人处在步态周期的不同相位；再给一点步频差，长时间也不会漂回同相。
const NPC_GAIT_PHASES := [0.17, 0.52, 0.83, 0.31, 0.68, 0.05]
const NPC_GAIT_RATES := [1.00, 0.94, 1.06, 0.97, 1.03, 0.91]

# 六名对应 MOBA 的六种职业定位；col 同时驱动名牌、脚下环、道具与 MToon 变体。
# patrol 非 0 的是会来回踱步的巡逻者，其余站桩（靠近时转身看向玩家）。
func _npc_defs() -> Array:
	return [
		{"name": "霜裁", "title": "北境执剑", "role": "战士", "side": "蓝",
			"col": Color(0.98, 0.66, 0.30), "pos": Vector3(10, 0, 30), "patrol": 2.6, "prop": "blade",
			"line": "巨构不说话，剑也不用说话。"},
		{"name": "磐岳", "title": "断崖守将", "role": "坦克", "side": "蓝",
			"col": Color(0.38, 0.66, 0.92), "pos": Vector3(2, 0, 24), "patrol": 0.0, "prop": "shield",
			"line": "站在这儿，风就绕着你走。"},
		{"name": "夜翎", "title": "影隙行者", "role": "刺客", "side": "红",
			"col": Color(0.72, 0.46, 0.95), "pos": Vector3(21, 0, 26), "patrol": 2.0, "prop": "dagger",
			"line": "影子比路更长。"},
		{"name": "澜绮", "title": "潮汐卜者", "role": "法师", "side": "红",
			"col": Color(0.46, 0.58, 1.00), "pos": Vector3(7, 0, 14), "patrol": 0.0, "prop": "orb",
			"line": "云海有潮汐，你听见了吗？"},
		{"name": "惊羽", "title": "长风校尉", "role": "射手", "side": "蓝",
			"col": Color(0.98, 0.44, 0.36), "pos": Vector3(20, 0, 12), "patrol": 0.0, "prop": "bow",
			"line": "这么远的地方，也值得射一箭。"},
		{"name": "苏叶", "title": "春帷医官", "role": "辅助", "side": "红",
			"col": Color(0.42, 0.92, 0.74), "pos": Vector3(0, 0, 6), "patrol": 0.0, "prop": "fan",
			"line": "走慢些，这里的尺度会治好人。"},
	]

# 职业道具挂在右手的骨骼附件上，跟着 idle 动画轻微晃动；全是运行时原语，无外部资源。
func _npc_prop(kind: String, col: Color) -> Node3D:
	var n := Node3D.new()
	var mm := _char_meshes()
	var metal := _char_mat(Color(0.10, 0.12, 0.15).lerp(col, 0.34), 0.50)
	var dark := _char_mat(Color(0.045, 0.052, 0.065), 0.20)
	var glow := _char_mat(col, 0.55)
	match kind:
		"blade":
			_part(n, mm.box, metal, Vector3(0, 0.40, 0), Vector3(0.075, 0.80, 0.028))
			_part(n, mm.box, glow, Vector3(0, 0.01, 0), Vector3(0.28, 0.05, 0.07))
			_part(n, mm.box, dark, Vector3(0, -0.14, 0), Vector3(0.06, 0.26, 0.06))
		"shield":
			_part(n, mm.cyl, metal, Vector3(0, 0.05, 0), Vector3(0.86, 0.09, 0.86))
			_part(n, mm.sph, glow, Vector3(0, 0.11, 0), Vector3(0.20, 0.10, 0.20))
			_part(n, mm.cyl, glow, Vector3(0, 0.05, 0), Vector3(0.94, 0.025, 0.94))
		"dagger":
			_part(n, mm.box, metal, Vector3(0, 0.20, 0), Vector3(0.06, 0.42, 0.025))
			_part(n, mm.box, glow, Vector3(0, 0.00, 0), Vector3(0.20, 0.04, 0.06))
			_part(n, mm.box, dark, Vector3(0, -0.11, 0), Vector3(0.05, 0.20, 0.05))
		"orb":
			_part(n, mm.sph, glow, Vector3(0, 0.16, 0), Vector3(0.28, 0.28, 0.28))
			_part(n, mm.cyl, metal, Vector3(0, -0.12, 0), Vector3(0.05, 0.44, 0.05))
			_part(n, mm.box, dark, Vector3(0, -0.34, 0), Vector3(0.16, 0.05, 0.16))
		"bow":
			var torus := TorusMesh.new()
			torus.inner_radius = 0.40
			torus.outer_radius = 0.47
			torus.rings = 4
			torus.ring_segments = 20
			var bow := _part(n, torus, metal, Vector3(0, 0.16, 0), Vector3(1.0, 1.0, 0.22))
			bow.rotation.x = PI * 0.5
			_part(n, mm.box, glow, Vector3(0, 0.16, 0), Vector3(0.015, 0.90, 0.015))
		"fan":
			_part(n, mm.box, glow, Vector3(0, 0.24, 0), Vector3(0.62, 0.32, 0.025))
			for k in range(5):
				_part(n, mm.box, metal, Vector3(-0.24 + k * 0.12, 0.24, 0.02), Vector3(0.02, 0.32, 0.04))
			_part(n, mm.box, dark, Vector3(0, -0.08, 0), Vector3(0.05, 0.30, 0.05))
	return n

func _npc_plate_tex(col: Color) -> ImageTexture:
	const W := 128
	const H := 36
	var im := Image.create(W, H, false, Image.FORMAT_RGBA8)
	for y in range(H):
		for x in range(W):
			var edge := x < 3 or x >= W - 3 or y < 3 or y >= H - 3
			var c := Color(0.035, 0.050, 0.075, 0.84)
			if edge:
				c = Color(col.r, col.g, col.b, 0.95)
			else:
				c = c.lerp(Color(col.r, col.g, col.b, 0.32), 0.10)
			im.set_pixel(x, y, c)
	return ImageTexture.create_from_image(im)

func _npc_label(txt: String, col: Color, size: int) -> Label3D:
	var l := Label3D.new()
	var f := SystemFont.new()
	f.font_names = PackedStringArray(["Noto Sans CJK SC", "sans-serif"])
	f.allow_system_fallback = true
	l.font = f
	l.text = txt
	l.font_size = size
	l.outline_size = 8
	l.modulate = col
	l.pixel_size = 1.0
	l.fixed_size = true
	l.billboard = BaseMaterial3D.BILLBOARD_ENABLED
	l.no_depth_test = true
	l.shaded = false
	l.render_priority = 3
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return l

func _npc_plate(def: Dictionary) -> MeshInstance3D:
	var q := PlaneMesh.new()
	q.size = Vector2(2.6, 0.74)
	var m := StandardMaterial3D.new()
	m.albedo_texture = _npc_plate_tex(def.col)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.billboard_mode = BaseMaterial3D.BILLBOARD_ENABLED
	m.billboard_keep_scale = true
	m.no_depth_test = true
	m.render_priority = 2
	var mi := MeshInstance3D.new()
	mi.mesh = q
	mi.material_override = m
	mi.position = Vector3(0, 2.34, 0)
	return mi

func _npc_ring(col: Color) -> MeshInstance3D:
	var t := TorusMesh.new()
	t.inner_radius = 0.62
	t.outer_radius = 0.72
	t.rings = 4
	t.ring_segments = 32
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(col.r, col.g, col.b, 0.80)
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	var mi := MeshInstance3D.new()
	mi.mesh = t
	mi.material_override = m
	mi.position = Vector3(0, 0.05, 0)
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return mi

# 复制共享的 AnimationLibrary 并把每段循环动画的关键帧值按相位循环平移：时间轴不变、
# 周期不变，只是每个人从步态周期的不同位置开始，且不改上游 CC0 VRMA 重定向出来的对侧步态。
func _phase_npc_anims(ap: AnimationPlayer, phase: float) -> void:
	if ap == null:
		return
	var lib := ap.get_animation_library("")
	if lib == null:
		return
	var nl := lib.duplicate() as AnimationLibrary
	for sn in nl.get_animation_list():
		var a := nl.get_animation(sn) as Animation
		if a == null:
			continue
		var cp := a.duplicate() as Animation
		for tr in range(cp.get_track_count()):
			var n := cp.track_get_key_count(tr)
			if n < 4:
				continue
			var sh := int(roundf(phase * float(n))) % n
			if sh == 0:
				continue
			var vals := []
			for k in range(n):
				vals.append(cp.track_get_key_value(tr, k))
			for k in range(n):
				cp.track_set_key_value(tr, k, vals[(k + sh) % n])
		nl.remove_animation(sn)
		nl.add_animation(sn, cp)
	ap.remove_animation_library("")
	ap.add_animation_library("", nl)

# 每个 NPC 要自己的步频与 xfade：和玩家一样是 BlendTree(TimeScale -> StateMachine)，
# 但只有 idle / walk 两态（站桩、巡逻），走图上的过渡保证不是硬切姿态。
func _npc_anim_tree(root: Node3D, ap: AnimationPlayer) -> Dictionary:
	var bt := AnimationNodeBlendTree.new()
	var ts := AnimationNodeTimeScale.new()
	var sm := AnimationNodeStateMachine.new()
	bt.add_node("scale", ts)
	bt.add_node("sm", sm)
	for st in ["idle", "walk"]:
		var an := AnimationNodeAnimation.new()
		an.animation = StringName(st)
		sm.add_node(StringName(st), an)
	for a in ["idle", "walk"]:
		for b in ["idle", "walk"]:
			if a == b:
				continue
			var tr := AnimationNodeStateMachineTransition.new()
			tr.xfade_time = ANIM_BLEND
			tr.advance_mode = AnimationNodeStateMachineTransition.ADVANCE_MODE_AUTO
			sm.add_transition(StringName(a), StringName(b), tr)
	bt.connect_node("scale", 0, "sm")
	bt.connect_node("output", 0, "scale")
	var tree := AnimationTree.new()
	tree.tree_root = bt
	root.add_child(tree)
	tree.anim_player = tree.get_path_to(ap)
	tree.active = true
	return {"tree": tree, "playback": null, "state": "idle"}

# 共享网格 / 贴图 / Shader，只复制材质参数：MToon 的 shade 色、边缘光色、描边色
# 按职业色偏移，六个人读得出区别，又不破坏发丝/眼线/衣纹的贴图细节。
func _tint_npc_scene(sc: Node3D, col: Color) -> Array:
	var cv := Vector3(col.r, col.g, col.b)
	var mats: Array = []
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		var inst := mi as MeshInstance3D
		if inst.mesh == null:
			continue
		inst.mesh = inst.mesh.duplicate() as Mesh
		var outline := inst.name.ends_with("_Outline")
		for s in range(inst.mesh.get_surface_count()):
			var src := inst.mesh.surface_get_material(s) as ShaderMaterial
			if src == null:
				continue
			var m := src.duplicate() as ShaderMaterial
			if outline:
				var ink = m.get_shader_parameter("u_color")
				if ink is Vector3:
					m.set_shader_parameter("u_color", (ink as Vector3).lerp(cv * 0.55, 0.45))
				var ow: float = m.get_shader_parameter("u_width")
				mtoon_outline_mats.append({"mat": m, "ow": ow / OUTLINE_GAIN})
			else:
				var shade = m.get_shader_parameter("u_shade")
				if shade is Vector3:
					m.set_shader_parameter("u_shade", (shade as Vector3).lerp(cv * 0.72, 0.42))
				m.set_shader_parameter("u_rim_color", cv * 0.85)
				m.set_shader_parameter("u_rim_gain", 1.05)
				var uc = m.get_shader_parameter("u_color")
				if uc is Color:
					m.set_shader_parameter("u_color", (uc as Color) * Color(1, 1, 1).lerp(col.lightened(0.45), 0.22))
				mats.append(m)
			inst.mesh.surface_set_material(s, m)
	return mats

# 一次解析出 6 个独立骨架实例；玩家自己仍用 master 场景，不复制。
func _spawn_npcs(master: Node3D) -> void:
	var defs := _npc_defs()
	for i in range(defs.size()):
		var def: Dictionary = defs[i]
		var root := Node3D.new()
		root.name = "NPC_" + def.name
		root.position = def.pos
		# 初始面朝玩家出生点：第三人称一进来看到的是六张正脸而不是后脑勺
		var sp := Vector3(14.0, 0.0, -20.0)
		root.rotation.y = atan2(sp.x - def.pos.x, sp.z - def.pos.z)
		add_child(root)
		var sc := master.duplicate(0) as Node3D
		sc.scale = Vector3.ONE * CHAR_SCALE
		sc.rotation.y = CHAR_FACING
		root.add_child(sc)
		var surf := _tint_npc_scene(sc, def.col)
		var ap := sc.find_child("AnimationPlayer", true, false) as AnimationPlayer
		# 先按实例拆相位再挂 AnimationTree：所有 tree 都在生成这一帧 active=true 从 t=0 起播，
		# 共用 master 的 Animation 资源会让七个人同脚起落（看起来就是集体顺拐 / 齐步）。
		if ap != null:
			_phase_npc_anims(ap, NPC_GAIT_PHASES[i % NPC_GAIT_PHASES.size()])
		var anim := _npc_anim_tree(root, ap) if ap != null else {}
		var blob := _part(root, PlaneMesh.new(), _contact_shadow_mat(), Vector3(0, 0.02, 0), Vector3(1.4, 0.9, 1.0))
		blob.rotation.x = -PI * 0.5
		blob.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		var ring := _npc_ring(def.col)
		root.add_child(ring)
		var plate := _npc_plate(def)
		root.add_child(plate)
		var name_l := _npc_label(def.name + " · " + def.title, Color(0.96, 0.97, 1.0), 22)
		name_l.position = Vector3(0, 2.42, 0)
		root.add_child(name_l)
		var role_l := _npc_label("[" + def.side + "] " + def.role, def.col, 18)
		role_l.position = Vector3(0, 2.20, 0)
		root.add_child(role_l)
		# 道具挂在骨架右手：BoneAttachment3D 必须是 Skeleton3D 的子节点
		var skels := sc.find_children("*", "Skeleton3D", true, false)
		var prop: Node3D = null
		if not skels.is_empty():
			var ba := BoneAttachment3D.new()
			ba.bone_name = NPC_PROP_BONE
			(skels[0] as Skeleton3D).add_child(ba)
			prop = _npc_prop(def.prop, def.col)
			ba.add_child(prop)
		npcs.append({"def": def, "root": root, "sc": sc, "surf": surf, "anim": anim,
			"plate": plate, "name_l": name_l, "role_l": role_l, "ring": ring, "prop": prop,
			"phase": float(npcs.size()) * 1.7, "patrol_t": 0.0, "speed": 0.0,
			"gait": NPC_GAIT_RATES[i % NPC_GAIT_RATES.size()]})
	print("[megastructure-npc] spawned=%d bones=%d props=%d plates=%d" % [
		npcs.size(), 511 if not npcs.is_empty() else 0,
		npcs.filter(func(n): return n.prop != null).size(),
		npcs.filter(func(n): return n.plate != null).size()])

func _talk_npc(i: int) -> void:
	var d: Dictionary = npcs[i].def
	npc_line = d.name + "：" + d.line
	npc_line_t = 4.5
	var root: Node3D = npcs[i].root
	root.rotation.y = atan2(figure_pos.x - root.position.x, figure_pos.z - root.position.z)
	print("[megastructure-npc] talk=%s role=%s line=%s" % [d.name, d.role, d.line])

# 轻点命中头顶名牌附近的 NPC 就能交谈；点空处仍是原来的暂停 / 继续。
func _npc_tap(p: Vector2) -> bool:
	if cam == null:
		return false
	for i in range(npcs.size()):
		var root: Node3D = npcs[i].root
		if not root.visible:
			continue
		var wp: Vector3 = root.position + Vector3(0, 1.5, 0)
		if cam.is_position_behind(wp) or cam.global_position.distance_to(wp) > 40.0:
			continue
		if cam.unproject_position(wp).distance_to(p) < 72.0:
			_talk_npc(i)
			return true
	return false

func _step_npcs(delta: float) -> void:
	if npcs.is_empty():
		return
	npc_line_t = maxf(0.0, npc_line_t - delta)
	var near := -1
	var near_d := NPC_TALK_R
	for i in range(npcs.size()):
		var n: Dictionary = npcs[i]
		var root: Node3D = n.root
		var def: Dictionary = n.def
		var d: float = cam.global_position.distance_to(root.position) if cam != null else 0.0
		root.visible = d < NPC_CULL_R
		if not root.visible:
			continue
		var show_plate := d < NPC_PLATE_R
		n.plate.visible = show_plate
		n.name_l.visible = show_plate
		n.role_l.visible = show_plate
		# 名牌随距离等比放大，保持近似恒定屏幕高度（MOBA 头顶牌的读法）
		n.plate.scale = Vector3.ONE * clampf(d * 0.055, 0.6, 3.2)
		var dp := figure_pos.distance_to(root.position)
		if dp < near_d:
			near_d = dp
			near = i
		# 巡逻者沿 x 轴来回踱步；步频 = 实测位移 / walk 片段名义速度，不原地滑步
		var speed := 0.0
		if def.patrol > 0.0:
			n.patrol_t = n.patrol_t + delta
			var ph: float = t * 0.35 + n.phase
			var vx: float = cos(ph) * def.patrol * 0.35
			root.position.x = def.pos.x + sin(ph) * def.patrol
			speed = absf(vx)
			if dp > NPC_TALK_R:
				root.rotation.y = lerp_angle(root.rotation.y, atan2(vx, 0.0), clampf(delta * 3.0, 0.0, 1.0))
		n.speed = speed
		var want := "walk" if speed > IDLE_SPEED else "idle"
		var anim: Dictionary = n.anim
		if not anim.is_empty():
			var tree: AnimationTree = anim.tree
			if anim.playback == null:
				anim.playback = tree.get("parameters/sm/playback") as AnimationNodeStateMachinePlayback
				if anim.playback != null:
					anim.playback.start("idle")
			var pb: AnimationNodeStateMachinePlayback = anim.playback
			if pb != null and want != anim.state:
				pb.travel(want)
				anim.state = want
			var ts := 1.0 if want == "idle" else clampf(speed / WALK_NOMINAL, 0.55, 1.2)
			# 步频略有差别，长时间运行也不会重新漂回同相位
			tree.set("parameters/scale/scale", ts * n.gait)
		# 靠近时转身看向玩家（交谈范围内），并让定向边缘光跟着各自朝向走
		if dp < NPC_TALK_R:
			var fy := atan2(figure_pos.x - root.position.x, figure_pos.z - root.position.z)
			root.rotation.y = lerp_angle(root.rotation.y, fy, clampf(delta * 2.2, 0.0, 1.0))
		for m in n.surf:
			(m as ShaderMaterial).set_shader_parameter("u_char_fwd",
				Vector3(sin(root.rotation.y), 0.0, cos(root.rotation.y)))
	npc_near = near

# 自检：真实调用链路（生成 -> 骨架 -> 状态机 -> 名牌 -> 碰撞 -> 轻点交谈）逐项断言
func _selfcheck_npc() -> void:
	var trees := 0
	var props := 0
	var plates := 0
	var surf := 0
	for n in npcs:
		if not n.anim.is_empty() and n.anim.tree.active:
			trees += 1
		if n.prop != null:
			props += 1
		if n.plate != null and n.name_l.text != "":
			plates += 1
		surf += n.surf.size()
	var before := _blocked(npcs[0].root.position)
	var far := _blocked(npcs[0].root.position + Vector3(20, 0, 20))
	var tap_ok := _npc_tap(cam.unproject_position(npcs[0].root.position + Vector3(0, 1.5, 0)))
	print("[megastructure-npc-check] count=%d trees=%d props=%d plates=%d tinted_surfaces=%d blocked_at_npc=%s blocked_far=%s tap_talk=%s near=%d state=%s" % [
		npcs.size(), trees, props, plates, surf, before, far, tap_ok, npc_near, npcs[0].anim.state])
	# 步态相位离散度：库必须是每实例独立资源，且 walk 首帧骨骼旋转值互不相同；
	# 否则所有人仍会在同一帧从同一姿态起步（集体顺拐 / 齐步）。
	var libs := {}
	var phases := []
	var rates := PackedStringArray()
	for n in npcs:
		var ap := (n.sc as Node3D).find_child("AnimationPlayer", true, false) as AnimationPlayer
		if ap == null:
			continue
		var lib := ap.get_animation_library("")
		if lib == null:
			continue
		libs[lib.get_instance_id()] = true
		var w := lib.get_animation("walk") as Animation
		if w != null and w.get_track_count() > 0 and w.track_get_key_count(0) > 0:
			phases.append(str(w.track_get_key_value(0, 0)))
		rates.append("%.2f" % (float(n.anim.tree.get("parameters/scale/scale")) if not n.anim.is_empty() else 0.0))
	var distinct := {}
	for v in phases:
		distinct[v] = true
	var player_lib := char_ap.get_animation_library("") if char_ap != null else null
	var player_shared := player_lib != null and libs.has(player_lib.get_instance_id())
	# 资源层拆开了还不够，量一下同一帧的真实骨架姿态：左右大腿四元数不该是同一组值
	var poses := PackedStringArray()
	var pose_seen := {}
	for n in npcs:
		var sk := (n.sc as Node3D).find_child("Skeleton3D", true, false) as Skeleton3D
		if sk == null:
			continue
		var s := ""
		for bn in ["J_Bip_C_Hips", "J_Bip_C_Spine", "J_Bip_L_UpperLeg", "J_Bip_R_UpperLeg"]:
			var bi := sk.find_bone(bn)
			if bi < 0:
				continue
			var q := sk.get_bone_pose_rotation(bi)
			s += "%.3f,%.3f;" % [q.y, q.z]
		poses.append(s)
		pose_seen[s] = true
	print("[megastructure-gait-check] libs=%d distinct_phase_values=%d/%d player_lib_shared=%s rates=%s" % [
		libs.size(), distinct.size(), phases.size(), player_shared, ",".join(rates)])
	print("[megastructure-gait-check] runtime_poses=%d distinct_leg_poses=%d samples=%s" % [
		poses.size(), pose_seen.size(), ",".join(poses)])

# ------------------------------------------------- 坐骑系统：云鹿「霜行」
# 二游 / MMO 的坐骑不是往人脚底下贴一个加速 buff：要有能读出来的兽形剪影、
# 与角色同一套 MToon 卡通渲染链（三段赛璐璐 + 定向冷暖边缘光 + 彩色描边）、
# 对角步态与速度匹配的步频、召唤/骑乘/下马/收起、以及骑乘时人物换骑姿和相机跟距。
# 工程约束仍是「无外部资源 / pck 只放 GDScript」：坐骑用 SurfaceTool 沿轴 loft
# 出椭圆环截面生成有机曲面（不是原语拼的人/兽），全部在运行时构造。
# 3000 生成的鹿经 MOUNT_SCALE 放大后鞍具约 1.10m 高（旧 loft 云鹿是 1.86m），
# 人物骨盆在根节点上方约 0.85m，所以骑乘根节点抬 0.25m 才坐在鞍上。
const MOUNT_SADDLE_Y := 1.10       # 3000 鹿鞍具高度（角色骨盆落点）
const MOUNT_RIDER_Y := 0.25        # 骑乘时角色根节点 y，使骨盆正好落在鞍上
const MOUNT_TROT_NOMINAL := 3.4    # trot 名义速度 m/s
const MOUNT_GALLOP_NOMINAL := 6.6  # gallop 名义速度 m/s
const MOUNT_SPEED_MUL := 2.3       # 骑乘位移倍率
const MOUNT_FOLLOW_R := 3.8        # 未骑乘时跟在玩家身后的距离
const MOUNT_BOARD_R := 6.0         # 上马半径
const MOUNT_TROT_T := 0.56         # trot 步态周期
const MOUNT_GALLOP_T := 0.36       # gallop 步态周期
const MOUNT_R := 1.35              # 骑乘时的贴地碰撞半径
# 完全使用 selgesel/godot4-third-person-controller（MIT）仓库内容：
# 摇杆/移动/相机/状态机都由 pck 内的 Player.tscn 驱动，不再手搓控制器。
const TPC_PLAYER_SCENE := preload("res://player/Player.tscn")
var tpc_player: CharacterBody3D
var tpc_camera: Camera3D
# 3000 VISVISE 动物动作：idle / trot / gallop 三段 clip，按 _step_mount 的实测速度切换。
const MOUNT_ANIM_STATES := ["idle", "trot", "gallop"]
const MOUNT_ANIM_BLEND := 0.22

var mount_root: Node3D
var mount_body: Node3D
var mount_glb: Node3D           # 3000 生成的坐骑场景，挂在 mount_body 下继承步态起伏
var mount_ap: AnimationPlayer
var mount_tree: AnimationTree
var mount_playback: AnimationNodeStateMachinePlayback
var mount_anim_state := "idle"
var mount_neck: Node3D
var mount_head: Node3D
var mount_legs: Array = []         # [{hip, knee, side, front}]
var mount_strands: Array = []      # 鬃毛 / 尾巴飘带
var mount_saddle: Node3D
var mount_ring: MeshInstance3D
var mount_outline_sh: Shader
var mount_surf_mats: Array = []
var mount_om: Array = []
var mount_visible := false
var mount_riding := false
var mount_t := 0.0
var mount_speed := 0.0
var mount_state := "idle"
var mount_parts := 0
var mount_check := false
var mount_stay := false            # --wb-mount-stay：持续骑乘，回归「上马后被 NPC 卡死」
var mount_stay_pos: Vector3
var mount_off := false             # --wb-mount-off：A/B 基线，完全不生成坐骑
var mount_frames := 0
var mount_reported := false
var mount_warmup_frames := 0        # 启动时预热 MToon/描边 shader pipeline
var mount_btn: Button
var ride_btn: Button

# 沿 +z 轴把一串椭圆环截面 loft 成封闭曲面；环在 xy 平面，靠父节点旋转摆到任意方向。
# 截面半径/中心逐段变化才有肩、腰、臀的起伏，这是兽形躯干与锥台肢体的共同基础。
func _loft(secs: Array, radial: int) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var n := secs.size()
	var pts := []
	for s in secs:
		var ring := []
		var c: Vector3 = s.c
		var rx: float = s.rx
		var ry: float = s.ry
		for k in range(radial):
			var a := TAU * float(k) / float(radial)
			ring.append(c + Vector3(cos(a) * rx, sin(a) * ry, 0.0))
		pts.append(ring)
	for i in range(n - 1):
		for k in range(radial):
			var k2 := (k + 1) % radial
			var a: Vector3 = pts[i][k]
			var b: Vector3 = pts[i][k2]
			var c: Vector3 = pts[i + 1][k]
			var d: Vector3 = pts[i + 1][k2]
			var u0 := float(k) / float(radial)
			var u1 := float(k + 1) / float(radial)
			var v0 := float(i) / float(n - 1)
			var v1 := float(i + 1) / float(n - 1)
			st.set_uv(Vector2(u0, v0)); st.add_vertex(a)
			st.set_uv(Vector2(u1, v0)); st.add_vertex(b)
			st.set_uv(Vector2(u0, v1)); st.add_vertex(c)
			st.set_uv(Vector2(u1, v0)); st.add_vertex(b)
			st.set_uv(Vector2(u1, v1)); st.add_vertex(d)
			st.set_uv(Vector2(u0, v1)); st.add_vertex(c)
	st.generate_normals()
	return st.commit()

# 坐骑与角色共用 _mtoon_shader(0)，只是把 27 组 VRM 参数换成这里原创的配色，
# 因此三段色阶、shade 色、定向冷暖边缘光、硬质件高光与随跟距恒宽的描边全部同时生效。
func _mount_mat(col: Color, shade: Color, metal: float = 0.0) -> ShaderMaterial:
	var m := ShaderMaterial.new()
	m.shader = _mtoon_shader(0)
	var black := _flat_tex(Color(0, 0, 0, 1))
	var white := _flat_tex(Color(1, 1, 1, 1))
	m.set_shader_parameter("u_albedo", white)
	m.set_shader_parameter("u_color", col)
	m.set_shader_parameter("u_shade", Vector3(shade.r, shade.g, shade.b))
	m.set_shader_parameter("u_sun", SUN_DIR)
	m.set_shader_parameter("u_shift", -0.04)
	m.set_shader_parameter("u_toony", 0.90)
	m.set_shader_parameter("u_grade", 1.0)
	m.set_shader_parameter("u_indirect", 0.20)
	m.set_shader_parameter("u_cutoff", 0.5)
	m.set_shader_parameter("u_alpha_mode", 0.0)
	m.set_shader_parameter("u_bands", TOON_BANDS)
	m.set_shader_parameter("u_rim_pow", 3.0)
	m.set_shader_parameter("u_rim_lift", 0.12)
	m.set_shader_parameter("u_rim_color", Vector3(0.20, 0.72, 0.95))
	m.set_shader_parameter("u_rim_gain", 1.0)
	m.set_shader_parameter("u_spec_gain", 0.70)
	m.set_shader_parameter("u_hair", 0.0)
	m.set_shader_parameter("u_eye", 0.0)
	m.set_shader_parameter("u_rim_warm", TOON_RIM_WARM)
	m.set_shader_parameter("u_rim_cool", TOON_RIM_COOL)
	m.set_shader_parameter("u_char_fwd", Vector3(sin(face_yaw), 0.0, cos(face_yaw)))
	m.set_shader_parameter("u_metal", metal)
	m.set_shader_parameter("u_matcap", black)
	m.set_shader_parameter("u_spe", black)
	m.set_shader_parameter("u_normal_tex", white)
	m.set_shader_parameter("u_has_matcap", 0.0)
	m.set_shader_parameter("u_has_spe", 0.0)
	m.set_shader_parameter("u_has_normal", 0.0)
	mtoon_surf_mats.append(m)
	mount_surf_mats.append(m)
	return m

# 反面外扩描边作为本体子节点，共享 mesh 与 transform；登记进 mtoon_outline_mats 后
# _sync_outline_width() 会按跟距把线宽钳成近似恒定像素宽度，缩放镜头不会变成粗黑边。
func _mount_part(parent: Node, mesh: Mesh, mat: ShaderMaterial, p: Vector3, s: Vector3, ink: Color) -> MeshInstance3D:
	var mi := _part(parent, mesh, mat, p, s)
	# 47 个主部件若投影，会在 SHADOW_PARALLEL_4_SPLITS 里每帧多 47×4 次 draw，
	# 召唤后帧率骤降；坐骑已有贴地软接触阴影 blob + 光环，不需要 CSM 实影。
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var dup := MeshInstance3D.new()
	dup.name = "MountOutline"
	dup.mesh = mesh
	var om := ShaderMaterial.new()
	om.shader = mount_outline_sh
	om.set_shader_parameter("u_color", Vector3(ink.r, ink.g, ink.b))
	om.set_shader_parameter("u_width", OUTLINE_GAIN)
	om.set_shader_parameter("u_sun", SUN_DIR)
	om.set_shader_parameter("u_rim_warm", TOON_RIM_WARM)
	om.set_shader_parameter("u_owt", _flat_tex(Color(1, 1, 1, 1)))
	om.set_shader_parameter("u_has_owt", 0.0)
	om.set_shader_parameter("u_base", _flat_tex(Color(0, 0, 0, 1)))
	om.set_shader_parameter("u_has_base", 0.0)
	dup.material_override = om
	dup.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mi.add_child(dup)
	var oe := {"mat": om, "ow": 0.62}
	mtoon_outline_mats.append(oe)
	mount_om.append(oe)
	mount_parts += 1
	return mi

# 云鹿「霜行」：冷青白毛色 / 冰蓝鬃尾 / 赭金鞍具 / 青色宝石，呼应巨构的冷暖对冲。
# 躯干、颈、头、四肢、角、鬃尾全部由 _loft 的椭圆环截面生成，约 30 个独立部件，
# 每个都带一层反面外扩描边；没有盒/球/圆柱拼出来的兽。
# 3000 生成的坐骑 glb 异步加载：成功就替换 loft 曲面兽形，失败/离线保留程序化坐骑。
func _load_mount() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_mount)
	if req.request(MOUNT_URL) != OK:
		print("[megastructure-mount] request failed, keep procedural mount")

func _on_mount(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		print("[megastructure-mount] http failed result=%d code=%d, keep procedural" % [result, code])
		return
	var doc := GLTFDocument.new()
	var state := GLTFState.new()
	if doc.append_from_buffer(body, "", state) != OK:
		print("[megastructure-mount] gltf parse failed, keep procedural")
		return
	var sc: Node3D = doc.generate_scene(state)
	if sc == null or mount_root == null or not is_instance_valid(mount_root):
		return
	# 坐骑已换成 3000「单图生3D + PBR」产物：自带 basecolor / metallicRoughness /
	# normal 三张贴图与 NORMAL/UV，保留 glTF 材质即可，不要再 material_override。
	# 低角度强侧光会在 1.9m 坐骑上拉出细长扭曲长影；只用贴地软接触阴影 blob。
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		(mi as MeshInstance3D).cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	# 隐藏 loft 兽形的所有网格（含描边 pass），但保留 mount_body pivot：
	# _step_mount 继续驱动隐藏部件，同时把 bob / 前倾传给这份静态 glb。
	for mi in mount_body.find_children("*", "MeshInstance3D", true, false):
		(mi as MeshInstance3D).visible = false
	sc.scale = Vector3.ONE * MOUNT_SCALE
	# 3000 导出的鹿头朝局部 -x，而 mount_root.rotation.y = face_yaw 约定局部 +z 为前方；
	# 绕 Y 转 90° 让鹿与人物同向，否则鹿横着走、人看着像站不到鞍上。
	sc.rotation.y = PI * 0.5
	mount_body.add_child(sc)
	mount_glb = sc
	mount_ap = sc.find_child("AnimationPlayer", true, false) as AnimationPlayer
	_setup_mount_anim()
	print("[megastructure-mount] loaded bytes=%d scale=%.2f clips=%s" % [
		body.size(), MOUNT_SCALE,
		str(mount_ap.get_animation_list()) if mount_ap != null else "none"])

# 与主角同一套三态状态机：idle / trot / gallop 双向 xfade，外层 TimeScale 用
# _step_mount 算出的 rate 对齐步频；glb 到位前（程序化坐骑回落）不建树。
func _setup_mount_anim() -> void:
	if mount_ap == null:
		return
	for an in mount_ap.get_animation_list():
		mount_ap.get_animation(an).loop_mode = Animation.LOOP_LINEAR
	var bt := AnimationNodeBlendTree.new()
	var ts := AnimationNodeTimeScale.new()
	var sm := AnimationNodeStateMachine.new()
	bt.add_node("scale", ts)
	bt.add_node("sm", sm)
	for st in MOUNT_ANIM_STATES:
		var an := AnimationNodeAnimation.new()
		an.animation = StringName(st)
		sm.add_node(StringName(st), an)
	for from_st in MOUNT_ANIM_STATES:
		for to_st in MOUNT_ANIM_STATES:
			if from_st == to_st:
				continue
			var tr := AnimationNodeStateMachineTransition.new()
			tr.xfade_time = MOUNT_ANIM_BLEND
			tr.advance_mode = AnimationNodeStateMachineTransition.ADVANCE_MODE_AUTO
			sm.add_transition(StringName(from_st), StringName(to_st), tr)
	bt.connect_node("scale", 0, "sm")
	bt.connect_node("output", 0, "scale")
	mount_tree = AnimationTree.new()
	mount_tree.tree_root = bt
	mount_root.add_child(mount_tree)
	mount_tree.anim_player = mount_tree.get_path_to(mount_ap)
	mount_tree.active = true
	print("[megastructure-mount-anim] tree ready states=%s xfade=%.2f" % [
		str(MOUNT_ANIM_STATES), MOUNT_ANIM_BLEND])

func _sync_mount_anim(want: String, rate: float) -> void:
	if mount_tree == null:
		return
	if mount_playback == null:
		mount_playback = mount_tree.get("parameters/sm/playback") as AnimationNodeStateMachinePlayback
		if mount_playback == null:
			return
		mount_playback.start("idle")
	if want != mount_anim_state:
		mount_playback.travel(want)
		mount_anim_state = want
	mount_tree.set("parameters/scale/scale", 1.0 if want == "idle" else rate)

func _mount() -> void:
	if mount_off:
		return
	mount_outline_sh = Shader.new()
	mount_outline_sh.code = MTOON_OUTLINE_GLSL
	mount_root = Node3D.new()
	mount_root.name = "Mount"
	mount_root.visible = false
	add_child(mount_root)
	var ink := Color(0.055, 0.090, 0.155)
	var fur := _mount_mat(Color(0.74, 0.85, 0.92), Color(0.26, 0.40, 0.57))
	var fur2 := _mount_mat(Color(0.56, 0.73, 0.87), Color(0.19, 0.33, 0.51))
	var mane := _mount_mat(Color(0.40, 0.78, 0.97), Color(0.16, 0.40, 0.66))
	var gold := _mount_mat(Color(0.74, 0.47, 0.21), Color(0.33, 0.18, 0.08), 1.0)
	var jewel := _mount_mat(Color(0.34, 0.95, 0.96), Color(0.14, 0.50, 0.62))
	var dark := _mount_mat(Color(0.10, 0.15, 0.22), Color(0.05, 0.08, 0.12))

	# 贴地软接触阴影 + 职业色脚下环（召唤时给一个「落地」的视觉锚）
	var plane := PlaneMesh.new()
	plane.size = Vector2.ONE
	var blob := _part(mount_root, plane, _contact_shadow_mat(), Vector3(0, 0.02, 0), Vector3(3.0, 2.0, 1.0))
	blob.rotation.x = -PI * 0.5
	blob.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mount_ring = _npc_ring(Color(0.42, 0.86, 0.98))
	mount_root.add_child(mount_ring)

	mount_body = _pivot(mount_root, Vector3.ZERO)
	# 躯干：肩—腰—臀三段半径起伏，背线略上扬，尾根/颈根收成小截面
	var torso := _loft([
		{"c": Vector3(0, 1.42, -1.24), "rx": 0.15, "ry": 0.16},
		{"c": Vector3(0, 1.43, -0.98), "rx": 0.43, "ry": 0.44},
		{"c": Vector3(0, 1.44, -0.55), "rx": 0.46, "ry": 0.47},
		{"c": Vector3(0, 1.43,  0.00), "rx": 0.39, "ry": 0.42},
		{"c": Vector3(0, 1.45,  0.55), "rx": 0.45, "ry": 0.47},
		{"c": Vector3(0, 1.50,  0.98), "rx": 0.43, "ry": 0.45},
		{"c": Vector3(0, 1.56,  1.24), "rx": 0.19, "ry": 0.21},
	], 12)
	_mount_part(mount_body, torso, fur, Vector3.ZERO, Vector3.ONE, ink)
	# 腹侧深色块：三段色阶下把躯干体积读出来，不是一整块平涂
	var belly := _loft([
		{"c": Vector3(0, 1.10, -0.80), "rx": 0.30, "ry": 0.10},
		{"c": Vector3(0, 1.09,  0.00), "rx": 0.28, "ry": 0.10},
		{"c": Vector3(0, 1.12,  0.80), "rx": 0.30, "ry": 0.11},
	], 10)
	_mount_part(mount_body, belly, fur2, Vector3.ZERO, Vector3.ONE, ink)

	# 颈与头：各自独立 pivot，跑动时能做前倾/点头
	mount_neck = _pivot(mount_body, Vector3(0, 1.55, 1.02))
	mount_neck.rotation.x = -0.62
	var neck := _loft([
		{"c": Vector3(0, 0, 0.00), "rx": 0.29, "ry": 0.30},
		{"c": Vector3(0, 0, 0.28), "rx": 0.24, "ry": 0.26},
		{"c": Vector3(0, 0, 0.58), "rx": 0.20, "ry": 0.21},
		{"c": Vector3(0, 0, 0.86), "rx": 0.17, "ry": 0.18},
	], 12)
	_mount_part(mount_neck, neck, fur, Vector3.ZERO, Vector3.ONE, ink)
	mount_head = _pivot(mount_neck, Vector3(0, 0, 0.86))
	mount_head.rotation.x = 0.42
	var head := _loft([
		{"c": Vector3(0, 0, 0.00), "rx": 0.20, "ry": 0.21},
		{"c": Vector3(0, 0, 0.20), "rx": 0.18, "ry": 0.18},
		{"c": Vector3(0, 0, 0.44), "rx": 0.12, "ry": 0.12},
		{"c": Vector3(0, 0, 0.62), "rx": 0.09, "ry": 0.08},
	], 10)
	_mount_part(mount_head, head, fur, Vector3.ZERO, Vector3.ONE, ink)
	var muzzle := _loft([
		{"c": Vector3(0, -0.05, 0.46), "rx": 0.11, "ry": 0.08},
		{"c": Vector3(0, -0.06, 0.66), "rx": 0.09, "ry": 0.07},
	], 8)
	_mount_part(mount_head, muzzle, dark, Vector3.ZERO, Vector3.ONE, ink)
	# 眼、耳、分叉鹿角：小体块但决定「灵兽」而不是「马」的剪影
	for k in range(2):
		var sx := -1.0 if k == 0 else 1.0
		var eye := _loft([
			{"c": Vector3(sx * 0.165, 0.055, 0.22), "rx": 0.035, "ry": 0.045},
			{"c": Vector3(sx * 0.17, 0.055, 0.27), "rx": 0.035, "ry": 0.045},
		], 6)
		_mount_part(mount_head, eye, jewel, Vector3.ZERO, Vector3.ONE, ink)
		var ear := _loft([
			{"c": Vector3(sx * 0.14, 0.16, -0.02), "rx": 0.075, "ry": 0.05},
			{"c": Vector3(sx * 0.30, 0.34, -0.10), "rx": 0.045, "ry": 0.035},
			{"c": Vector3(sx * 0.38, 0.42, -0.16), "rx": 0.012, "ry": 0.012},
		], 6)
		_mount_part(mount_head, ear, fur2, Vector3.ZERO, Vector3.ONE, ink)
		var antler := _loft([
			{"c": Vector3(sx * 0.10, 0.18, -0.10), "rx": 0.045, "ry": 0.045},
			{"c": Vector3(sx * 0.16, 0.46, -0.24), "rx": 0.038, "ry": 0.038},
			{"c": Vector3(sx * 0.30, 0.72, -0.36), "rx": 0.026, "ry": 0.026},
			{"c": Vector3(sx * 0.46, 0.86, -0.46), "rx": 0.008, "ry": 0.008},
		], 6)
		_mount_part(mount_head, antler, gold, Vector3.ZERO, Vector3.ONE, ink)
		var branch := _loft([
			{"c": Vector3(sx * 0.20, 0.55, -0.28), "rx": 0.028, "ry": 0.028},
			{"c": Vector3(sx * 0.40, 0.66, -0.18), "rx": 0.016, "ry": 0.016},
			{"c": Vector3(sx * 0.54, 0.74, -0.10), "rx": 0.006, "ry": 0.006},
		], 6)
		_mount_part(mount_head, branch, gold, Vector3.ZERO, Vector3.ONE, ink)

	# 四条腿：上/下两段独立 pivot，trot 对角同相、gallop 四拍，全部由 _loft 锥台生成
	var upper := _loft([
		{"c": Vector3(0, 0, 0.00), "rx": 0.165, "ry": 0.175},
		{"c": Vector3(0, 0, 0.22), "rx": 0.135, "ry": 0.140},
		{"c": Vector3(0, 0, 0.44), "rx": 0.105, "ry": 0.110},
		{"c": Vector3(0, 0, 0.62), "rx": 0.095, "ry": 0.100},
	], 10)
	var lower := _loft([
		{"c": Vector3(0, 0, 0.00), "rx": 0.095, "ry": 0.100},
		{"c": Vector3(0, 0, 0.20), "rx": 0.070, "ry": 0.075},
		{"c": Vector3(0, 0, 0.42), "rx": 0.055, "ry": 0.060},
		{"c": Vector3(0, 0, 0.47), "rx": 0.052, "ry": 0.058},
	], 8)
	var hoof := _loft([
		{"c": Vector3(0, 0, 0.44), "rx": 0.075, "ry": 0.080},
		{"c": Vector3(0, 0, 0.55), "rx": 0.085, "ry": 0.090},
	], 8)
	for k in range(4):
		var side := -1.0 if k < 2 else 1.0
		var front := (k % 2) == 0
		var hip := _pivot(mount_body, Vector3(side * 0.33, 1.10, 0.82 if front else -0.82))
		hip.rotation.x = PI * 0.5
		_mount_part(hip, upper, fur, Vector3.ZERO, Vector3.ONE, ink)
		var knee := _pivot(hip, Vector3(0, 0, 0.62))
		_mount_part(knee, lower, fur2, Vector3.ZERO, Vector3.ONE, ink)
		_mount_part(knee, hoof, dark, Vector3.ZERO, Vector3.ONE, ink)
		var cuff := _loft([
			{"c": Vector3(0, 0, 0.10), "rx": 0.098, "ry": 0.102},
			{"c": Vector3(0, 0, 0.17), "rx": 0.098, "ry": 0.102},
		], 8)
		_mount_part(knee, cuff, gold, Vector3.ZERO, Vector3.ONE, ink)
		# trot：对角同相（左前/右后 0，右前/左后 0.5）；gallop 四拍
		var ph := 0.0
		if (k == 1 or k == 2): ph = 0.5
		var gp: float = [0.0, 0.14, 0.52, 0.66][k]
		mount_legs.append({"hip": hip, "knee": knee, "phase": ph, "gallop": gp})

	# 鬃毛与尾巴：细长 loft 飘带，逐条挂在独立 pivot 上做错相摆动
	for k in range(7):
		var u := float(k) / 6.0
		var s := _pivot(mount_neck, Vector3((u - 0.5) * 0.10, 0.24 - 0.05 * u, 0.06 + 0.72 * u))
		var strand := _loft([
			{"c": Vector3(0, 0, 0.00), "rx": 0.055, "ry": 0.070},
			{"c": Vector3(0, 0, 0.18), "rx": 0.040, "ry": 0.065},
			{"c": Vector3(0, 0, 0.38), "rx": 0.012, "ry": 0.030},
		], 6)
		_mount_part(s, strand, mane if k % 2 == 0 else jewel, Vector3.ZERO, Vector3.ONE, ink)
		mount_strands.append({"node": s, "phase": u * 0.8, "tail": false})
	var tail_root := _pivot(mount_body, Vector3(0, 1.50, -1.18))
	tail_root.rotation.x = 0.55
	for k in range(4):
		var u := float(k) / 3.0
		var s2 := _pivot(tail_root, Vector3((u - 0.5) * 0.16, 0, 0))
		var tuft := _loft([
			{"c": Vector3(0, 0, 0.00), "rx": 0.070, "ry": 0.080},
			{"c": Vector3(0, 0, 0.34), "rx": 0.055, "ry": 0.070},
			{"c": Vector3(0, 0, 0.78), "rx": 0.010, "ry": 0.025},
		], 6)
		_mount_part(s2, tuft, mane, Vector3.ZERO, Vector3.ONE, ink)
		mount_strands.append({"node": s2, "phase": u * 0.6, "tail": true})

	# 鞍具：鞍座 + 前后鞍桥 + 镫环 + 缰绳 + 胸口宝石，赭金硬质件走 u_metal 高光带
	mount_saddle = _pivot(mount_body, Vector3(0, MOUNT_SADDLE_Y, -0.06))
	var seat := _loft([
		{"c": Vector3(0, 0, -0.42), "rx": 0.30, "ry": 0.075},
		{"c": Vector3(0, 0, -0.10), "rx": 0.40, "ry": 0.095},
		{"c": Vector3(0, 0,  0.28), "rx": 0.38, "ry": 0.090},
		{"c": Vector3(0, 0,  0.44), "rx": 0.26, "ry": 0.070},
	], 10)
	_mount_part(mount_saddle, seat, gold, Vector3.ZERO, Vector3.ONE, ink)
	for k in range(2):
		var bridge := _loft([
			{"c": Vector3(0, 0.04, -0.40 if k == 0 else 0.40), "rx": 0.26, "ry": 0.10},
			{"c": Vector3(0, 0.20, -0.44 if k == 0 else 0.44), "rx": 0.20, "ry": 0.07},
		], 8)
		_mount_part(mount_saddle, bridge, gold, Vector3.ZERO, Vector3.ONE, ink)
		var torus := TorusMesh.new()
		torus.inner_radius = 0.075
		torus.outer_radius = 0.105
		_mount_part(mount_saddle, torus, gold, Vector3(-0.40 if k == 0 else 0.40, -0.42, -0.02),
			Vector3.ONE, ink)
	var rein := _loft([
		{"c": Vector3(0.14, 0.10, 0.44), "rx": 0.018, "ry": 0.018},
		{"c": Vector3(0.20, 0.52, 1.30), "rx": 0.016, "ry": 0.016},
		{"c": Vector3(0.16, 0.72, 1.86), "rx": 0.014, "ry": 0.014},
	], 6)
	_mount_part(mount_saddle, rein, dark, Vector3.ZERO, Vector3.ONE, ink)
	var gem := SphereMesh.new()
	gem.radius = 0.5
	gem.radial_segments = 10
	gem.rings = 6
	_mount_part(mount_body, gem, jewel, Vector3(0, 1.30, 1.22), Vector3(0.24, 0.30, 0.20), ink)
	print("[megastructure-mount] built parts=%d legs=%d strands=%d outlines=%d" % [
		mount_parts, mount_legs.size(), mount_strands.size(), mtoon_outline_mats.size()])
	# MToon / 描边 ShaderMaterial 的 Vulkan pipeline 在材质**首次被提交渲染**时同步编译。
	# 坐骑构建完一直 visible=false，用户点"召唤坐骑"时首次提交会一次性编译全部部件，
	# 主线程卡住（表现为点击后卡死）。启动时用极小缩放先渲染一帧把编译挪到加载阶段。
	mount_root.position = figure_pos - Vector3(sin(face_yaw), 0.0, cos(face_yaw)) * MOUNT_FOLLOW_R
	mount_root.scale = Vector3.ONE * 0.002
	mount_root.visible = true
	mount_warmup_frames = 2
	_load_mount()

# GLB 角色异步到位时 _apply_mtoon() 会 clear() 两个材质数组重建自己的渲染链，
# 坐骑先于它登记的表面/描边会被冲掉；这里重新挂回去，缩放镜头时线宽才仍随跟距刷新。
func _rebind_mount_toon() -> void:
	if mount_off:
		return
	mtoon_surf_mats.append_array(mount_surf_mats)
	mtoon_outline_mats.append_array(mount_om)

func _sync_mount_btns() -> void:
	if mount_btn != null:
		mount_btn.text = "收起坐骑" if mount_visible else "召唤坐骑"
	if ride_btn != null:
		ride_btn.text = "下马" if mount_riding else ("上马" if mount_visible else "召唤并上马")

# 召唤/收起。未骑乘时坐骑跟在玩家身后，骑乘时与玩家同位并同朝向。
func _toggle_mount() -> void:
	if mount_off or mount_root == null:
		return
	if mount_riding:
		_set_riding(false)
	mount_visible = not mount_visible
	mount_root.visible = mount_visible
	if mount_visible:
		mount_root.position = figure_pos - Vector3(sin(face_yaw), 0.0, cos(face_yaw)) * MOUNT_FOLLOW_R
		mount_root.rotation.y = face_yaw
	print("[megastructure-mount] %s at=%s" % [
		"summon" if mount_visible else "dismiss", str(mount_root.position)])
	_sync_mount_btns()

# 上马 / 下马：走按钮回调的完整链路，不直接改状态变量。
func _toggle_ride() -> void:
	if mount_off or mount_root == null:
		return
	if not mount_visible:
		_toggle_mount()
	if not mount_riding and mount_root.position.distance_to(figure_pos) > MOUNT_BOARD_R:
		mount_root.position = figure_pos - Vector3(sin(face_yaw), 0.0, cos(face_yaw)) * 2.0
	_set_riding(not mount_riding)

func _set_riding(on: bool) -> void:
	mount_riding = on
	# 上马把碰撞半径从 PLAYER_R(0.8) 突变到 MOUNT_R(1.35)：玩家可能瞬间
	# 落进 NPC 圆判定内，此后 _step_player 每帧都从「正面顶住」分支 return，
	# 位移 0 但相机输入独立，表现就是「人物卡住还能转镜头」。
	var stuck_at_board := on and _blocked(figure_pos)
	if stuck_at_board:
		figure_pos = _unstuck(figure_pos)
		# _unstuck 只处理 NPC 圆；上马点也可能落进建筑矩形的 MOUNT_R 膨胀区，
		# 那样自动漫游每帧撞墙掉头 -> 原地转圈。再沿径向找最近的安全点。
		if _blocked(figure_pos):
			figure_pos = _unstuck_rect(figure_pos)
	_apply_rider_pose(on)
	print("[megastructure-mount] boarding unstuck=%s blocked_now=%s at=%s" % [
		str(stuck_at_board), str(_blocked(figure_pos)), str(figure_pos)])
	_sync_mount_btns()
	print("[megastructure-mount] %s saddle_y=%.2f rider_y=%.2f" % [
		"ride" if on else "dismount", MOUNT_SADDLE_Y, MOUNT_RIDER_Y])

# 骑乘时人物站立动画会让腿插进鞍里：冻结角色 AnimationTree，给腿骨叠一层骑姿，
# 位移动态交给坐骑的 trot/gallop；下马恢复状态机并清掉姿态覆盖。
func _apply_rider_pose(on: bool) -> void:
	if char_tree != null:
		char_tree.active = not on
	var sk: Skeleton3D = null
	if char_scene != null:
		sk = char_scene.find_child("Skeleton3D", true, false) as Skeleton3D
	if sk == null:
		return
	var angles := {"J_Bip_L_UpperLeg": -1.02, "J_Bip_R_UpperLeg": -1.02,
		"J_Bip_L_LowerLeg": 1.28, "J_Bip_R_LowerLeg": 1.28,
		"J_Bip_L_Foot": -0.26, "J_Bip_R_Foot": -0.26}
	for bn in angles.keys():
		var bi := sk.find_bone(bn)
		if bi < 0:
			continue
		sk.set_bone_pose_rotation(bi, Quaternion(Vector3(1, 0, 0), angles[bn]) if on else Quaternion.IDENTITY)
	if on:
		# 上半身略前倾、双手握缰的感觉由场景根节点给，避免改到 GLB 的绑定姿态
		char_scene.rotation.x = -0.10
		char_scene.position.y = -0.06
	else:
		char_scene.rotation.x = 0.0
		char_scene.position.y = 0.0

# 步态与实测速度匹配：trot 对角同相、gallop 四拍，周期长/步频由速度归一；
# 未召唤不推进，未骑乘时坐骑以同一套步态跟随玩家，不会站死或滑步。
func _step_mount(delta: float) -> void:
	if mount_off or mount_root == null or not mount_visible:
		return
	var before := mount_root.position
	if mount_riding:
		mount_speed = move_speed
		mount_root.position = figure_pos
		mount_root.rotation.y = face_yaw
	else:
		var tgt := figure_pos - Vector3(sin(face_yaw), 0.0, cos(face_yaw)) * MOUNT_FOLLOW_R
		var d := mount_root.position.distance_to(tgt)
		if d > MOUNT_BOARD_R * 3.0:
			mount_root.position = tgt
		elif d > 0.4:
			mount_root.position = mount_root.position.lerp(tgt, clampf(delta * 2.4, 0.0, 1.0))
		mount_speed = (mount_root.position - before).length() / maxf(delta, 0.0001)
		mount_root.rotation.y = lerp_angle(mount_root.rotation.y, face_yaw, clampf(delta * 4.0, 0.0, 1.0))
	var want := "idle"
	if mount_speed > MOUNT_GALLOP_NOMINAL * 0.72:
		want = "gallop"
	elif mount_speed > IDLE_SPEED:
		want = "trot"
	var period := MOUNT_TROT_T if want == "trot" else MOUNT_GALLOP_T
	var rate := 1.0
	if want == "trot":
		rate = clampf(mount_speed / MOUNT_TROT_NOMINAL, 0.55, 1.8)
	elif want == "gallop":
		rate = clampf(mount_speed / MOUNT_GALLOP_NOMINAL, 0.80, 1.5)
	if want != "idle":
		mount_t += delta * rate / period
		mount_state = want
	else:
		mount_state = "idle"
	# 3000 四足骨骼动作接管可见形体：同一套 want/rate 驱动 AnimationTree，
	# 下面隐藏的 loft 部件步态继续跑（自检与回落链不受影响）。
	_sync_mount_anim(want, rate)
	var amp := 0.0
	if want == "trot":
		amp = 0.44
	elif want == "gallop":
		amp = 0.72
	for e in mount_legs:
		var ph: float = e.gallop if want == "gallop" else e.phase
		var s := sin(TAU * (mount_t + ph))
		var hip: Node3D = e.hip
		var knee: Node3D = e.knee
		hip.rotation.x = PI * 0.5 + amp * s
		knee.rotation.x = 0.16 + 0.62 * maxf(0.0, -s * (1.0 if want == "trot" else 1.3))
	var bob := sin(TAU * mount_t * 2.0)
	mount_body.position.y = (0.055 if want == "trot" else 0.085) * absf(bob) if want != "idle" else 0.012 * sin(t * 1.4)
	mount_body.rotation.x = 0.035 * bob if want != "idle" else 0.0
	mount_neck.rotation.x = -0.62 + (0.10 if want == "gallop" else 0.04 if want == "trot" else 0.0) \
		+ 0.025 * sin(TAU * mount_t)
	mount_head.rotation.x = 0.42 + 0.035 * sin(TAU * mount_t + 0.8)
	for e in mount_strands:
		var s2: Node3D = e.node
		var p2: float = e.phase
		s2.rotation.z = 0.10 * sin(TAU * mount_t * 1.3 + p2) + (0.06 if e.tail else 0.03)
		s2.rotation.x = 0.07 * sin(TAU * mount_t * 0.9 + p2 * 2.0)
	if mount_ring != null:
		var k := 1.0 + 0.06 * sin(t * 2.2)
		mount_ring.scale = Vector3(k, 1.0, k)

# 自检走真实调用链（按钮回调 -> 摇杆 -> _step_player -> _step_mount -> 骨骼骑姿），
# 分阶段推进，才能测到位移速度而不是给变量直接赋值。
func _selfcheck_mount() -> void:
	var phases := []
	for e in mount_legs:
		phases.append("%.2f" % (e.hip.rotation.x))
	var bones := 0
	var sk: Skeleton3D = null
	if char_scene != null:
		sk = char_scene.find_child("Skeleton3D", true, false) as Skeleton3D
	if sk != null:
		var bi := sk.find_bone("J_Bip_L_UpperLeg")
		if bi >= 0 and sk.get_bone_pose_rotation(bi).angle_to(Quaternion.IDENTITY) > 0.2:
			bones += 1
	print("[megastructure-mount-check] visible=%s riding=%s speed=%.2f state=%s parts=%d legs=%d strands=%d rider_bones=%d leg_angles=%s at=%s" % [
		mount_visible, mount_riding, mount_speed, mount_state, mount_parts,
		mount_legs.size(), mount_strands.size(), bones, ",".join(phases),
		str(mount_root.position)])

# 场景全是 MultiMesh 实例、没有物理碰撞体，所以按贴地实心体的 x/z 矩形做轻量阻挡。
# 只列挡人的低空部分：巨环整条挂在 170m 以上高空，不列。
func _build_blockers() -> void:
	blockers = [
		# 无限墙（2600×14，含 72 根柱列 z 再外扩 3m）
		{"x0": -1300.0, "x1": 1300.0, "z0": -80.0, "z1": -60.0, "h": 14.0},
		# 主巨构 + 裙房 + 扶壁连成一片：z −345…−106，x ±450
		{"x0": -450.0, "x1": 450.0, "z0": -345.0, "z1": -106.0, "h": 900.0},
		# 那辆 4.2m 的车
		{"x0": 31.9, "x1": 36.1, "z0": 47.05, "z1": 48.95, "h": 1.5},
	]

func _blocked(p: Vector3) -> bool:
	# 飞行时离开贴地层，建筑/NPC 的地面判定全部跳过（仍受世界边界钳制）
	if flying:
		return false
	# 骑上坐骑后体型变大，碰撞半径要跟着走，否则鹿头会插进墙里
	var r := MOUNT_R if mount_riding else PLAYER_R
	for b in blockers:
		if p.x > b.x0 - r and p.x < b.x1 + r \
				and p.z > b.z0 - r and p.z < b.z1 + r:
			return true
	# 骑乘时碰撞半径放大到 MOUNT_R，NPC 圆判定会把正面与左右分轴一起封死：
	# 每帧 np 都 _blocked，_step_player 直接 return，位移 0 但相机输入独立，
	# 表现就是「召唤并上马后人物卡住、还能转镜头」。骑乘只保留建筑矩形阻挡。
	if mount_riding:
		return false
	# 站街 NPC 也是实心的，别从人身上走过去；圆判定比矩形更贴人形
	for n in npcs:
		var q: Vector3 = n.root.position
		if Vector2(p.x - q.x, p.z - q.z).length() < r + NPC_R:
			return true
	return false

# 骑乘时体型放大到 MOUNT_R，巡逻 NPC 的圆判定会把正面与左右分轴一起封死；
# 于是推着摇杆却每帧都从 _step_player 的「正面顶住」分支 return，位移 / 步态 /
# 相机同时冻结（画面看起来就是「上马后卡死」）。沿最近阻挡圆的切线滑出去脱困。
# 上马瞬间半径变大后，把落进 NPC 圆内的人沿多个径向角度推到最近安全点。
func _unstuck(p: Vector3) -> Vector3:
	var r := MOUNT_R + NPC_R + 0.25
	for n in npcs:
		var q: Vector3 = n.root.position
		var v := Vector2(p.x - q.x, p.z - q.z)
		var d := v.length()
		if d >= r:
			continue
		var out := Vector2(1.0, 0.0) if d < 0.001 else v / d
		for k in range(16):
			var o := out.rotated(k * TAU / 16.0)
			var cand := Vector3(q.x, p.y, q.z) + Vector3(o.x, 0.0, o.y) * r
			if not _blocked(cand):
				return cand
	return p

# 建筑矩形阻挡（骑乘时用 MOUNT_R 膨胀）里的最近安全点：逐圈沿 16 个方向试探。
func _unstuck_rect(p: Vector3) -> Vector3:
	for rad in [0.6, 1.2, 2.4, 4.8, 9.6]:
		for k in range(16):
			var o: Vector2 = Vector2(1.0, 0.0).rotated(k * TAU / 16.0)
			var cand: Vector3 = p + Vector3(o.x, 0.0, o.y) * rad
			if not _blocked(cand):
				return cand
	return p

func _npc_slide(from: Vector3, dir: Vector3, step: float) -> Vector3:
	var r := MOUNT_R + NPC_R
	var best := Vector3.ZERO
	var best_d := 1e20
	for n in npcs:
		var q: Vector3 = n.root.position
		var v := Vector2(from.x - q.x, from.z - q.z)
		var d := v.length()
		if d > r * 2.2:
			continue
		var out := Vector3(1.0, 0.0, 0.0) if d < 0.001 else Vector3(v.x / d, 0.0, v.y / d)
		var tangent := Vector3(-out.z, 0.0, out.x)
		if tangent.dot(dir) < 0.0:
			tangent = -tangent
		# 先退出圆外再沿切线走一步，避免 NPC 巡逻走进玩家身上把人钉在圆内
		var cand := Vector3(q.x, from.y, q.z) + out * (r + 0.08) + tangent * step
		if _blocked(cand):
			continue
		if d < best_d:
			best_d = d
			best = cand
	return best

# 左摇杆接管方向：按相机 yaw 拆成 forward / right（上推前进、右推向右）。
# 不推时保持原本的极慢自动漫游，继续朝 face_yaw 走 —— 巨构的尺度标尺不能站死。
# 人物朝移动方向平滑转身，相机 yaw 独立（MMO 手感）；暂停时世界时间与移动一起停。
# 人物位移、摇杆、相机、状态机全部由模板 Player.tscn 驱动；这里只把模板状态
# 读回给巨构的 HUD / 坐骑 / NPC / 光晕 / 动画状态机，不再自行积分位移。
func _tpc_stick_value() -> Vector2:
	if tpc_player == null:
		return Vector2.ZERO
	var ctl := tpc_player.get_node_or_null("Controls")
	if ctl == null:
		return Vector2.ZERO
	return ctl.call("get_movement_vector")

func _step_player(delta: float) -> void:
	if tpc_player == null:
		return
	var before := figure_pos
	figure_pos = tpc_player.global_position
	if frame % 60 == 0:
		print("[tpc-pos] %.1f %.1f %.1f" % [figure_pos.x, figure_pos.y, figure_pos.z])
	# 模板 Running.gd 把目标速度写进 horizontal_velocity（10 / sprint 14 m/s），
	# 直接读它比在 30fps _process 里差分 60fps 物理位移准得多，步频才不会滑步。
	var hv: Vector3 = tpc_player.get("horizontal_velocity")
	move_speed = hv.length()
	if move_speed <= 0.0001:
		move_speed = Vector2(figure_pos.x - before.x, figure_pos.z - before.z).length() 			/ maxf(delta, 0.0001)
	var skin := tpc_player.get_node_or_null("Skin") as Node3D
	if skin != null:
		face_yaw = skin.rotation.y
	if figure_halo != null:
		figure_halo.p = figure_pos + Vector3(0, 2.2, 0)

# ------------------------------------------------------------------ 混凝土纹理
# 建筑物原本只有顶点色纯色块。场景无外部资源、pck 只放 GDScript，所以纹理在
# _ready() 里用 FastNoiseLite 程序生成为 ImageTexture，再按**世界坐标三平面采样**：
# 纹理按米铺、跨实例连续，块与块之间不会各自拉伸出一张放大噪声。
const CONCRETE_GLSL := "shader_type spatial;\n" \
	+ "uniform sampler2D u_concrete : repeat_enable, filter_linear_mipmap;\n" \
	+ "uniform float u_tile;\n" \
	+ "uniform float u_macro;\n" \
	+ "uniform sampler2D u_lightmap : repeat_disable, filter_linear;\n" \
	+ "uniform sampler2D u_facade : repeat_disable, filter_linear;\n" \
	+ "uniform float u_bake_ext;\n" \
	+ "uniform float u_facade_h;\n" \
	+ "varying vec3 v_world;\n" \
	+ "varying vec3 v_wn;\n" \
	+ "vec3 tri(vec3 w, vec2 sc) {\n" \
	+ "  return texture(u_concrete, v_world.zy * sc).rgb * w.x\n" \
	+ "       + texture(u_concrete, v_world.xz * sc).rgb * w.y\n" \
	+ "       + texture(u_concrete, v_world.xy * sc).rgb * w.z;\n" \
	+ "}\n" \
	+ "void vertex() {\n" \
	+ "  v_world = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;\n" \
	+ "  v_wn = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);\n" \
	+ "}\n" \
	+ "void fragment() {\n" \
	+ "  vec3 w = pow(abs(v_wn), vec3(4.0));\n" \
	+ "  w /= max(w.x + w.y + w.z, 0.0001);\n" \
	+ "  float macro = textureLod(u_concrete, v_world.xy / u_macro, 3.0).r;\n" \
	+ "  float fine = tri(w, vec2(1.0) / u_tile).r;\n" \
	+ "  float v = 1.0 + 1.25 * (macro - 0.82) + 0.35 * (fine - 0.82);\n" \
	+ "  float vc = w.x > w.z ? v_world.z : v_world.x;\n" \
	+ "  float vj = abs(fract(vc / 12.0) - 0.5) * 2.0;\n" \
	+ "  v -= 0.10 * smoothstep(0.96, 0.999, vj);\n" \
	+ "  vec2 luv = (v_world.xz + vec2(u_bake_ext)) / (2.0 * u_bake_ext);\n" \
	+ "  vec3 lm = texture(u_lightmap, luv).rgb;\n" \
	+ "  float ao = clamp(lm.g, 0.35, 1.0);\n" \
	+ "  float hmask = 1.0 - smoothstep(20.0, 200.0, v_world.y);\n" \
	+ "  float baked = mix(1.0, ao, hmask);\n" \
	+ "  float fsun = 1.0;\n" \
	+ "  if (w.z > 0.40) {\n" \
	+ "    vec2 fuv = vec2((v_world.x + u_bake_ext) / (2.0 * u_bake_ext), v_world.y / u_facade_h);\n" \
	+ "    fsun = texture(u_facade, fuv).r;\n" \
	+ "  }\n" \
	+ "  float shadow = mix(0.92, 1.14, fsun);\n" \
	+ "  vec3 tint = mix(vec3(0.96, 0.97, 1.0), vec3(1.03, 1.0, 0.96), macro);\n" \
	+ "  vec3 gi = mix(vec3(0.94, 0.98, 1.06), vec3(1.06, 1.01, 0.95), clamp(lm.b * baked * fsun, 0.0, 1.0));\n" \
	+ "  ALBEDO = COLOR.rgb * clamp(v, 0.42, 1.45) * tint * mix(0.78, 1.10, baked) * mix(0.90, 1.06, lm.b) * gi * shadow;\n" \
	+ "  ROUGHNESS = 0.92;\n" \
	+ "  METALLIC = 0.0;\n" \
	+ "}\n"

var concrete_mat: ShaderMaterial
var bake_tex: ImageTexture
var facade_tex: ImageTexture
var bake_boxes: Array = []

func _make_concrete() -> ImageTexture:
	const N := 256
	var img := Image.create(N, N, false, Image.FORMAT_RGBA8)
	var coarse := FastNoiseLite.new()
	coarse.seed = 9137
	coarse.frequency = 0.018
	coarse.fractal_octaves = 4
	coarse.fractal_gain = 0.55
	var fine := FastNoiseLite.new()
	fine.seed = 4421
	fine.frequency = 0.16
	for y in range(N):
		for x in range(N):
			var fx := float(x)
			var fy := float(y)
			var big := coarse.get_noise_2d(fx, fy)
			var grain := fine.get_noise_2d(fx, fy)
			# 水平模板缝：每 64px 一道暗线（宏尺度 16m、细尺度 1.5m 各读一遍）
			var m := fmod(fy, 64.0)
			var seam := 1.0 if (m < 2.4 or m > 61.6) else 0.0
			# 竖向水痕：x 方向变化快、y 方向拉长
			var drip := fine.get_noise_2d(fx * 0.35, fy * 0.04)
			var v := 0.86 + 0.14 * big + 0.06 * grain - 0.34 * seam
			v -= 0.16 * smoothstep(0.35, 0.85, drip)
			v = clampf(v, 0.38, 1.0)
			img.set_pixel(x, y, Color(v, v * 0.995, v * 0.985))
	img.generate_mipmaps()
	return ImageTexture.create_from_image(img)

func _concrete_mat() -> ShaderMaterial:
	if concrete_mat != null:
		return concrete_mat
	var tex := _make_concrete()
	var s := Shader.new()
	s.code = CONCRETE_GLSL
	var m := ShaderMaterial.new()
	m.shader = s
	m.set_shader_parameter("u_concrete", tex)
	m.set_shader_parameter("u_tile", 6.0)    # 细颗粒 / 模板缝
	m.set_shader_parameter("u_macro", 64.0)  # 大尺度风化与浇筑分层，远景读得出来
	m.set_shader_parameter("u_bake_ext", BAKE_EXT)
	m.set_shader_parameter("u_facade_h", BAKE_H)
	m.set_shader_parameter("u_lightmap", _lm_or_placeholder())
	m.set_shader_parameter("u_facade", _lm_or_placeholder())
	concrete_mat = m
	return m

# 材质层的 PCG / 3000 结合：宏观布局、三平面采样、实例色、烘焙光照图全不动，
# 只把 u_concrete 从 FastNoiseLite 程序噪声换成 3000 生成的平扫贴图，
# 并按贴图自身的模板缝间距重设两个采样尺度（细 12m / 宏 96m）。
func _load_concrete_tex() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_concrete)
	if req.request(CONCRETE_URL) != OK:
		print("[megastructure-tex] request failed, keep procedural concrete")

func _on_concrete(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200 or concrete_mat == null:
		print("[megastructure-tex] http failed result=%d code=%d, keep procedural" % [result, code])
		return
	var img := Image.new()
	if img.load_webp_from_buffer(body) != OK:
		print("[megastructure-tex] webp decode failed, keep procedural")
		return
	img.generate_mipmaps()
	concrete_mat.set_shader_parameter("u_concrete", ImageTexture.create_from_image(img))
	concrete_mat.set_shader_parameter("u_tile", 12.0)
	concrete_mat.set_shader_parameter("u_macro", 96.0)
	print("[megastructure-tex] 3000 concrete applied bytes=%d size=%s tile=12 macro=96" % [
		body.size(), str(img.get_size())])

# ------------------------------------------------- 模块层：3000 构件 × PCG 确定性实例化
# 不替换主巨构的任何盒体、不动 bake_boxes 与立面光照图：只在裙房前沿补一排
# 3000 生成的风化扶壁，拉不到 glb 就完全退回纯 PCG 场景。
func _load_kit() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_kit)
	if req.request(KIT_URL) != OK:
		print("[megastructure-kit] request failed, keep pure PCG")

func _on_kit(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		print("[megastructure-kit] http failed result=%d code=%d, keep pure PCG" % [result, code])
		return
	var doc := GLTFDocument.new()
	var state := GLTFState.new()
	if doc.append_from_buffer(body, "", state) != OK:
		print("[megastructure-kit] gltf parse failed, keep pure PCG")
		return
	var sc: Node3D = doc.generate_scene(state)
	var found := sc.find_children("*", "MeshInstance3D", true, false) if sc != null else []
	if found.is_empty():
		return
	var mi := found[0] as MeshInstance3D
	var mesh: Mesh = mi.mesh
	if mesh == null or mesh.get_surface_count() == 0:
		return
	var mat: Material = mesh.surface_get_material(0)
	if mat == null:
		return
	# 3000 平扫出来的混凝土偏亮偏暖，压一层冷青灰与场景的冷暖对冲对齐
	if mat is StandardMaterial3D:
		(mat as StandardMaterial3D).albedo_color = Color(0.62, 0.68, 0.75)
	_emit_kit(mesh, mat)
	print("[megastructure-kit] applied bytes=%d surfaces=%d instances=%d" % [
		body.size(), mesh.get_surface_count(), kit_count])

var kit_count: int = 0

func _emit_kit(mesh: Mesh, mat: Material) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 7731                       # 与主巨构同一个确定性 seed
	var items: Array = []
	var n := 15
	for i in range(n):
		var x := -595.0 + float(i) * 85.0
		var h := 52.0 + rng.randf_range(-5.0, 5.0)
		# 贴着主巨构正面（front=-175）立，而不是插在玩家和立面之间
		items.append(_item(Vector3(x, 0.0, -162.0),
			Vector3(26.0, h, 20.0), Color(1, 1, 1)))
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.instance_count = items.size()
	mm.multimesh = multi
	mm.material_override = mat
	add_child(mm)
	for i in range(items.size()):
		var it: Dictionary = items[i]
		multi.set_instance_transform(i, Transform3D(Basis(it.q).scaled(it.s), it.p))
	kit_count = items.size()

# ------------------------------------------------- 近景英雄层：单个 3000 高精度单体
# 和 kit 的区别：不实例化、不进 bake_boxes，直接挂一份解析结果，摆在出生点前方，
# 让「1.8m 的人」与「24m 的沉默纪念碑」同框形成尺度与质量的双重锚点。
func _load_hero() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_hero)
	if req.request(HERO_URL) != OK:
		print("[megastructure-hero] request failed, keep pure PCG")

func _on_hero(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		print("[megastructure-hero] http failed result=%d code=%d, keep pure PCG" % [result, code])
		return
	var doc := GLTFDocument.new()
	var state := GLTFState.new()
	if doc.append_from_buffer(body, "", state) != OK:
		print("[megastructure-hero] gltf parse failed, keep pure PCG")
		return
	var sc: Node3D = doc.generate_scene(state)
	if sc == null:
		return
	for mi in sc.find_children("*", "MeshInstance3D", true, false):
		var inst := mi as MeshInstance3D
		inst.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		var mesh: Mesh = inst.mesh
		if mesh == null:
			continue
		for s in range(mesh.get_surface_count()):
			var m := mesh.surface_get_material(s) as StandardMaterial3D
			if m != null:
				m.albedo_color = Color(0.62, 0.68, 0.75)
	# 摆在出生点右前方的侧景位，不挡住沿 -z 的主漫游方向，
	# 这样 30m 纪念碑与 1.8m 主角能同框，走近才读到浮雕细节。
	sc.position = Vector3(36.0, 0.0, 6.0)
	sc.rotation.y = PI
	sc.scale = Vector3.ONE * 30.0
	add_child(sc)
	# 贴地实心体按 x/z 矩形做轻量阻挡，避免从纪念碑里穿过去
	blockers.append({"x0": 31.0, "x1": 41.0, "z0": 2.0, "z1": 10.0})
	print("[megastructure-hero] applied bytes=%d scale=30 at=%s" % [body.size(), str(sc.position)])

# ------------------------------------------------- 地貌层：3000 树木 × PCG 确定性分布
# 与地面 shader 的分区同一套解析判断：草地上撒树，湖泊/海洋/巨构足迹/墙根/
# 出生点/纪念碑/扶壁排都不长树。
func _terrain_tree_ok(x: float, z: float) -> bool:
	if z < -20.0 or z > 330.0 or absf(x) > 900.0:
		return false
	if Vector2(x - 220.0, z - 130.0).length() / 115.0 < 1.15 \
			or Vector2(x + 270.0, z - 190.0).length() / 88.0 < 1.15:
		return false
	if absf(z + 70.0) < 30.0 or absf(z + 162.0) < 25.0:
		return false
	if Vector2(x - 14.0, z + 20.0).length() < 32.0 \
			or Vector2(x - 36.0, z - 6.0).length() < 22.0:
		return false
	return true

func _load_tree() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_tree)
	if req.request(TREE_URL) != OK:
		print("[megastructure-terrain] tree request failed, keep bare grassland")

func _on_tree(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		print("[megastructure-terrain] tree http failed result=%d code=%d" % [result, code])
		return
	var doc := GLTFDocument.new()
	var state := GLTFState.new()
	if doc.append_from_buffer(body, "", state) != OK:
		return
	var sc: Node3D = doc.generate_scene(state)
	var found := sc.find_children("*", "MeshInstance3D", true, false) if sc != null else []
	if found.is_empty():
		return
	var mesh: Mesh = (found[0] as MeshInstance3D).mesh
	if mesh == null or mesh.get_surface_count() == 0:
		return
	var mat: Material = mesh.surface_get_material(0)
	if mat == null:
		return
	if mat is StandardMaterial3D:
		(mat as StandardMaterial3D).albedo_color = Color(0.82, 0.92, 0.86)
	_emit_trees(mesh, mat)
	print("[megastructure-terrain] 3000 trees applied bytes=%d instances=%d" % [
		body.size(), tree_count])

var tree_count: int = 0
var grass_inst_count: int = 0
var grass_inst_mat: ShaderMaterial

# 3 片交叉叶（每片 2 三角形）的单位草簇，本地高度 1、根部在原点，
# UV.y 供 shader 做叶尖收窄与明暗渐变；实例化时再按米缩放。
func _grass_cluster() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for k in range(3):
		var a := float(k) * PI / 3.0
		var dx := cos(a) * 0.30
		var dz := sin(a) * 0.30
		var top_x := dx * 0.35
		var top_z := dz * 0.35
		var quad := [[Vector3(-dx, 0.0, -dz), Vector2(0.0, 0.0)],
			[Vector3(dx, 0.0, dz), Vector2(1.0, 0.0)],
			[Vector3(top_x, 1.0, top_z), Vector2(1.0, 1.0)],
			[Vector3(-top_x, 1.0, -top_z), Vector2(0.0, 1.0)]]
		for idx in [0, 1, 2, 0, 2, 3]:
			st.set_uv(quad[idx][1])
			st.add_vertex(quad[idx][0])
	st.generate_normals()
	return st.commit()

func _emit_grass_instances() -> void:
	var sh := Shader.new()
	sh.code = GRASS_INST_GLSL
	grass_inst_mat = ShaderMaterial.new()
	grass_inst_mat.shader = sh
	grass_inst_mat.set_shader_parameter("u_wind", 0.16)
	# 与地面共用同一张 3000 草地贴图（_on_grass 到位后会同步替换）
	var gi := Image.create(1, 1, false, Image.FORMAT_RGBA8)
	gi.set_pixel(0, 0, Color(0.22, 0.30, 0.20))
	gi.generate_mipmaps()
	grass_inst_mat.set_shader_parameter("u_grass", ImageTexture.create_from_image(gi))

	var rng := RandomNumberGenerator.new()
	rng.seed = 20261226
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = _grass_cluster()
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.use_colors = true
	multi.use_custom_data = true       # INSTANCE_CUSTOM：风摆相位 + 贴图偏移
	multi.instance_count = VEG_GRASS_N
	mm.multimesh = multi
	mm.material_override = grass_inst_mat
	add_child(mm)
	for i in range(VEG_GRASS_N):
		var x := rng.randf_range(-260.0, 260.0)
		var z := rng.randf_range(-10.0, 240.0)
		# 与地面 shader 分区保持一致：湖里/海里/建筑足迹/墙根不长草
		if not _terrain_tree_ok(x, z):
			x = rng.randf_range(-260.0, 260.0)
			z = rng.randf_range(-10.0, 240.0)
		var h := rng.randf_range(0.38, 0.95)
		var q := Quaternion(Vector3.UP, rng.randf_range(0.0, TAU))
		multi.set_instance_transform(i, Transform3D(Basis(q).scaled(Vector3(h, h, h)), Vector3(x, 0.0, z)))
		var shade := rng.randf_range(0.78, 1.18)
		multi.set_instance_color(i, Color(shade * 0.88, shade, shade * 0.82))
		multi.set_instance_custom_data(i, Color(rng.randf_range(0.0, TAU),
			rng.randf(), rng.randf()))
	grass_inst_count = VEG_GRASS_N
	print("[megastructure-veg] GPU instanced grass=%d (1 MultiMesh / 1 draw call, custom_data+colors)" % grass_inst_count)

func _emit_trees(mesh: Mesh, mat: Material) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261226                  # 与云海同一确定性 seed
	var items: Array = []
	for k in range(240):
		if items.size() >= 36:
			break
		var x := rng.randf_range(-900.0, 900.0)
		var z := rng.randf_range(-20.0, 330.0)
		if not _terrain_tree_ok(x, z):
			continue
		var h := rng.randf_range(7.0, 15.0)
		items.append(_item(Vector3(x, 0.0, z), Vector3(h, h, h),
			Color(1, 1, 1), Quaternion(Vector3.UP, rng.randf_range(0.0, TAU))))
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.instance_count = items.size()
	mm.multimesh = multi
	mm.material_override = mat
	add_child(mm)
	for i in range(items.size()):
		var it: Dictionary = items[i]
		multi.set_instance_transform(i, Transform3D(Basis(it.q).scaled(it.s), it.p))
	tree_count = items.size()

# ------------------------------------------------------------------ 光照图烘焙
# 场景全是 MultiMesh 且 pck 里只有 GDScript，用不了 Godot 的 LightmapGI
# （它要 UV2 + LightmapGIData 资源文件）。改成运行时把静态体块栅格化成
# 256² 的 XZ 高度场，再一次性烘焙：R=顶面高度 / G=天空可见度(AO) /
# B=沿光方向的太阳可见度；shader 按世界坐标取样，等于一张世界空间光照图。
# GPU instanced 草簇：一次 draw call 画 VEG_GRASS_N 株，顶点阶段用 INSTANCE_CUSTOM
# 的相位做风摆（只有叶尖弯），fragment 从 3000 草地贴图取色并把四边形裁成叶形。
const GRASS_INST_GLSL := "shader_type spatial;\n" \
	+ "render_mode cull_disabled;\n" \
	+ "uniform sampler2D u_grass : repeat_enable, filter_linear_mipmap;\n" \
	+ "uniform float u_wind;\n" \
	+ "varying vec2 v_uv;\n" \
	+ "varying vec2 v_shift;\n" \
	+ "void vertex() {\n" \
	+ "  v_uv = UV;\n" \
	+ "  v_shift = vec2(INSTANCE_CUSTOM.y, INSTANCE_CUSTOM.z);\n" \
	+ "  float ph = INSTANCE_CUSTOM.x;\n" \
	+ "  vec3 wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;\n" \
	+ "  float sway = sin(TIME * 1.25 + ph + wp.x * 0.035 + wp.z * 0.028) * u_wind;\n" \
	+ "  VERTEX.x += sway * max(VERTEX.y, 0.0);\n" \
	+ "  VERTEX.z += sway * 0.45 * max(VERTEX.y, 0.0);\n" \
	+ "}\n" \
	+ "void fragment() {\n" \
	+ "  float taper = 1.0 - v_uv.y * v_uv.y * 0.95;\n" \
	+ "  if (abs(v_uv.x - 0.5) * 2.0 > taper) discard;\n" \
	+ "  vec3 g = texture(u_grass, v_uv * 0.35 + v_shift).rgb;\n" \
	+ "  ALBEDO = g * COLOR.rgb * (1.25 + 0.75 * v_uv.y);\n" \
	+ "  EMISSION = g * 0.10;\n" \
	+ "  ROUGHNESS = 0.94;\n" \
	+ "  METALLIC = 0.0;\n" \
	+ "}\n"

# 地貌分区全在这一个地面 shader 里按世界坐标解析算出：草地贴图 + 两片湖泊 + 远处海洋，
# 不新增任何 draw call；湖泊/海洋共用波纹与低粗糙度水面，岸线用 smoothstep 过渡。
const GROUND_GLSL := "shader_type spatial;\n" \
	+ "uniform sampler2D u_lightmap : repeat_disable, filter_linear;\n" \
	+ "uniform sampler2D u_grass : repeat_enable, filter_linear_mipmap;\n" \
	+ "uniform float u_bake_ext;\n" \
	+ "uniform float u_grass_tile;\n" \
	+ "uniform vec3 u_ground_col;\n" \
	+ "varying vec3 v_world;\n" \
	+ "void vertex() {\n" \
	+ "  v_world = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;\n" \
	+ "}\n" \
	+ "void fragment() {\n" \
	+ "  vec2 luv = (v_world.xz + vec2(u_bake_ext)) / (2.0 * u_bake_ext);\n" \
	+ "  vec3 lm = texture(u_lightmap, luv).rgb;\n" \
	+ "  float ao = clamp(lm.g, 0.35, 1.0);\n" \
	+ "  vec2 p = v_world.xz;\n" \
	+ "  float la = 1.0 - smoothstep(0.78, 1.0, length((p - vec2(220.0, 130.0)) / vec2(115.0, 78.0)));\n" \
	+ "  float lb = 1.0 - smoothstep(0.78, 1.0, length((p - vec2(-270.0, 190.0)) / vec2(88.0, 62.0)));\n" \
	+ "  float lake = max(la, lb);\n" \
	+ "  float sea = smoothstep(330.0, 480.0, p.y);\n" \
	+ "  float bare = (1.0 - smoothstep(470.0, 540.0, abs(p.x))) * smoothstep(-380.0, -340.0, p.y) * (1.0 - smoothstep(-180.0, -140.0, p.y));\n" \
	+ "  float wall = 1.0 - smoothstep(16.0, 34.0, abs(p.y + 70.0));\n" \
	+ "  float barren = clamp(max(bare, wall), 0.0, 1.0);\n" \
	+ "  float grass_mix = (1.0 - barren) * (1.0 - lake) * (1.0 - sea) * (0.58 + 0.42 * ao);\n" \
	+ "  vec3 grass = texture(u_grass, p / u_grass_tile).rgb * vec3(0.92, 1.08, 0.92);\n" \
	+ "  vec3 land = mix(u_ground_col, grass, grass_mix);\n" \
	+ "  float shore = clamp(lake * (1.0 - lake) * 4.0, 0.0, 1.0);\n" \
	+ "  land = mix(land, u_ground_col * 1.25, shore * 0.6);\n" \
	+ "  float wave = sin(p.x * 0.09 + TIME * 0.55) * sin(p.y * 0.11 - TIME * 0.42);\n" \
	+ "  vec3 lake_col = mix(vec3(0.10, 0.24, 0.30), vec3(0.18, 0.38, 0.45), 0.5 + 0.5 * wave);\n" \
	+ "  vec3 sea_col = mix(vec3(0.07, 0.18, 0.27), vec3(0.14, 0.32, 0.40), 0.5 + 0.5 * wave);\n" \
	+ "  vec3 col = mix(mix(land, lake_col, lake), sea_col, sea);\n" \
	+ "  ALBEDO = col * mix(0.45, 1.10, ao) * mix(0.88, 1.06, lm.b);\n" \
	+ "  float water = max(lake, sea);\n" \
	+ "  EMISSION = mix(lake_col, sea_col, sea) * 0.32 * water;\n" \
	+ "  ROUGHNESS = mix(0.98, 0.22, water);\n" \
	+ "  METALLIC = 0.0;\n" \
	+ "}\n"

var ground_mat: ShaderMaterial
var placeholder_lm: ImageTexture

# 几何先于烘焙完成，先给一张「全天空」的 1×1 占位图，_bake_lightmap() 再换真图。
func _lm_or_placeholder() -> ImageTexture:
	if bake_tex != null:
		return bake_tex
	if placeholder_lm == null:
		var img := Image.create(1, 1, false, Image.FORMAT_RGBA8)
		img.set_pixel(0, 0, Color(1.0, 1.0, 1.0, 1.0))
		placeholder_lm = ImageTexture.create_from_image(img)
	return placeholder_lm

func _ground_mat() -> ShaderMaterial:
	if ground_mat != null:
		return ground_mat
	var s := Shader.new()
	s.code = GROUND_GLSL
	var m := ShaderMaterial.new()
	m.shader = s
	m.set_shader_parameter("u_ground_col", Vector3(GROUND_COL.r, GROUND_COL.g, GROUND_COL.b))
	m.set_shader_parameter("u_bake_ext", BAKE_EXT)
	m.set_shader_parameter("u_grass_tile", 14.0)
	m.set_shader_parameter("u_lightmap", _lm_or_placeholder())
	# 占位草地色（3000 平扫贴图到位前），保证离线也能读出草/湖/海分区
	var gi := Image.create(1, 1, false, Image.FORMAT_RGBA8)
	gi.set_pixel(0, 0, Color(0.22, 0.30, 0.20))
	gi.generate_mipmaps()
	m.set_shader_parameter("u_grass", ImageTexture.create_from_image(gi))
	ground_mat = m
	return m

func _load_grass_tex() -> void:
	var req := HTTPRequest.new()
	req.timeout = 8.0
	req.use_threads = true
	add_child(req)
	req.request_completed.connect(_on_grass)
	if req.request(GRASS_URL) != OK:
		print("[megastructure-terrain] grass request failed, keep placeholder")

func _on_grass(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	if result != HTTPRequest.RESULT_SUCCESS or code != 200 or ground_mat == null:
		return
	var img := Image.new()
	if img.load_webp_from_buffer(body) != OK:
		return
	img.generate_mipmaps()
	var tex := ImageTexture.create_from_image(img)
	ground_mat.set_shader_parameter("u_grass", tex)
	# 草簇实例复用同一张 3000 草地贴图取色，地面与草叶不会脱色
	if grass_inst_mat != null:
		grass_inst_mat.set_shader_parameter("u_grass", tex)
	print("[megastructure-terrain] 3000 grass applied bytes=%d size=%s" % [
		body.size(), str(img.get_size())])

func _apply_lightmap() -> void:
	if concrete_mat != null:
		concrete_mat.set_shader_parameter("u_lightmap", bake_tex)
		concrete_mat.set_shader_parameter("u_facade", facade_tex)
	if ground_mat != null:
		ground_mat.set_shader_parameter("u_lightmap", bake_tex)

# 立面阴影图：XZ 光照图只有「顶面高度」，表达不了垂直立面上谁被谁挡。
# 再烘一张按 (x,y) 索引的正交立面图，覆盖 x ∈ ±700m、y ∈ [0,512m]：
# R = 从该立面点沿 SUN_DIR 能否看见太阳（0.30 阴影 / 1.0 亮）。
# 逆光机位下巨构正面本来就背光，烘焙后主体稳定处于阴影、冠部与 +x 边缘见光，
# 不再靠 4-split CSM 在 900m 立面上硬算（那正是 acne / 条纹 / 接触阴影脱离的来源）。
func _bake_facade() -> void:
	var n := BAKE_N
	var step := 2.0 * BAKE_EXT / float(n)
	var dy := BAKE_H / float(n)
	var depth := PackedFloat32Array()
	depth.resize(n * n)
	for k in range(n * n):
		depth[k] = -10000.0
	# 1) 栅格化「最靠前的立面表面 z」，只收主巨构立面（排除无限墙与巨环）
	for b in bake_boxes:
		var q: Quaternion = b.q
		var sz: Vector3 = b.s
		var basis := Basis(q).scaled(sz)
		var hx := 0.5 * (absf(basis.x.x) + absf(basis.y.x) + absf(basis.z.x))
		var hy := 0.5 * (absf(basis.x.y) + absf(basis.y.y) + absf(basis.z.y))
		var hz := 0.5 * (absf(basis.x.z) + absf(basis.y.z) + absf(basis.z.z))
		var p: Vector3 = b.p
		var zf := p.z + hz
		if zf < -400.0 or zf > -100.0:
			continue
		if p.x + hx < -BAKE_EXT or p.x - hx > BAKE_EXT \
				or p.y + hy < 0.0 or p.y - hy > BAKE_H:
			continue
		var ix0 := clampi(int(floor((p.x - hx + BAKE_EXT) / step)), 0, n - 1)
		var ix1 := clampi(int(floor((p.x + hx + BAKE_EXT) / step)), 0, n - 1)
		var iy0 := clampi(int(floor((p.y - hy) / dy)), 0, n - 1)
		var iy1 := clampi(int(floor((p.y + hy) / dy)), 0, n - 1)
		for iy in range(iy0, iy1 + 1):
			var row := iy * n
			for ix in range(ix0, ix1 + 1):
				var k := row + ix
				if zf > depth[k]:
					depth[k] = zf
	# 2) 每个立面 texel 沿 SUN_DIR 步进，与深度图比较得烘焙阴影
	var img := Image.create(n, n, false, Image.FORMAT_RGBA8)
	var lit := 0
	var surf := 0
	var slit := 0
	for iy in range(n):
		var y := (float(iy) + 0.5) * dy
		for ix in range(n):
			var x := -BAKE_EXT + (float(ix) + 0.5) * step
			var z0 := depth[iy * n + ix]
			var vis := 1.0
			if z0 > -9000.0:
				for i in range(1, 13):
					var d := float(i) * 18.0
					var qx := x + SUN_DIR.x * d
					var qy := y + SUN_DIR.y * d
					var qz := z0 + 1.5 + SUN_DIR.z * d
					if qx < -BAKE_EXT or qx > BAKE_EXT or qy < 0.0 or qy > BAKE_H:
						break
					var jx := clampi(int((qx + BAKE_EXT) / step), 0, n - 1)
					var jy := clampi(int(qy / dy), 0, n - 1)
					if depth[jy * n + jx] > qz:
						vis = 0.30
						break
			if z0 > -9000.0:
				surf += 1
				if vis > 0.9:
					slit += 1
			if vis > 0.9:
				lit += 1
			img.set_pixel(ix, iy, Color(vis, vis, vis, 1.0))
	facade_tex = ImageTexture.create_from_image(img)
	print("[megastructure-facade] lightmap=%dx%d lit=%d/%d surface=%d lit_surface=%d" % [n, n, lit, n * n, surf, slit])

func _bake_lightmap() -> void:
	var n := BAKE_N
	var step := 2.0 * BAKE_EXT / float(n)
	var height := PackedFloat32Array()
	height.resize(n * n)
	# 1) 栅格化：按每个实例的旋转后 AABB 覆盖的 texel 写最大顶面高度
	for b in bake_boxes:
		var q: Quaternion = b.q
		var sz: Vector3 = b.s
		var basis := Basis(q).scaled(sz)
		var hx := 0.5 * (absf(basis.x.x) + absf(basis.y.x) + absf(basis.z.x))
		var hy := 0.5 * (absf(basis.x.y) + absf(basis.y.y) + absf(basis.z.y))
		var hz := 0.5 * (absf(basis.x.z) + absf(basis.y.z) + absf(basis.z.z))
		var p: Vector3 = b.p
		if p.x + hx < -BAKE_EXT or p.x - hx > BAKE_EXT \
				or p.z + hz < -BAKE_EXT or p.z - hz > BAKE_EXT:
			continue
		var top := p.y + hy
		var ix0 := clampi(int(floor((p.x - hx + BAKE_EXT) / step)), 0, n - 1)
		var ix1 := clampi(int(floor((p.x + hx + BAKE_EXT) / step)), 0, n - 1)
		var iz0 := clampi(int(floor((p.z - hz + BAKE_EXT) / step)), 0, n - 1)
		var iz1 := clampi(int(floor((p.z + hz + BAKE_EXT) / step)), 0, n - 1)
		for iz in range(iz0, iz1 + 1):
			var row := iz * n
			for ix in range(ix0, ix1 + 1):
				var k := row + ix
				if top > height[k]:
					height[k] = top
	# 2) 地平线遮挡：4 个方向 × 3 个半径取最大仰角正切，得天空可见度
	var sky := PackedFloat32Array()
	sky.resize(n * n)
	var dirs := [Vector2(1.0, 0.0), Vector2(-1.0, 0.0), Vector2(0.0, 1.0), Vector2(0.0, -1.0)]
	var radii := [1.0, 2.0, 4.0]
	for iz in range(n):
		for ix in range(n):
			var k := iz * n + ix
			var h0 := height[k]
			var occ := 0.0
			for d in dirs:
				var ma := 0.0
				for r in radii:
					var sx := clampi(ix + int(roundf(d.x * r)), 0, n - 1)
					var sy := clampi(iz + int(roundf(d.y * r)), 0, n - 1)
					var slope: float = maxf(0.0, height[sy * n + sx] - h0) / (r * step)
					if slope > ma:
						ma = slope
				occ += ma
			sky[k] = clampf(1.0 - 0.85 * occ / float(dirs.size()), 0.0, 1.0)
	# 3) 沿 SUN_DIR 在高度场里步进，烘焙贴地阴影 / 太阳可见度
	var sun := PackedFloat32Array()
	sun.resize(n * n)
	for iz in range(n):
		for ix in range(n):
			var x := -BAKE_EXT + (float(ix) + 0.5) * step
			var z := -BAKE_EXT + (float(iz) + 0.5) * step
			var vis := 1.0
			for i in range(1, 9):
				var d := float(i) * 20.0
				var fx := (x + SUN_DIR.x * d + BAKE_EXT) / step
				var fz := (z + SUN_DIR.z * d + BAKE_EXT) / step
				if fx < 0.0 or fx >= float(n) or fz < 0.0 or fz >= float(n):
					break
				if height[int(fz) * n + int(fx)] > SUN_DIR.y * d:
					vis = 0.30
					break
			sun[iz * n + ix] = vis
	var img := Image.create(n, n, false, Image.FORMAT_RGBA8)
	var sky_sum := 0.0
	var sun_sum := 0.0
	var occ_cells := 0
	for iz in range(n):
		for ix in range(n):
			var k := iz * n + ix
			sky_sum += sky[k]
			sun_sum += sun[k]
			if height[k] > 1.0:
				occ_cells += 1
			img.set_pixel(ix, iz, Color(clampf(height[k] / BAKE_H, 0.0, 1.0), sky[k], sun[k], 1.0))
	bake_tex = ImageTexture.create_from_image(img)
	_apply_lightmap()
	print("[megastructure-bake] boxes=%d lightmap=%dx%d texel=%.2fm sky=%.3f sun=%.3f occ=%d" % [
		bake_boxes.size(), n, n, step, sky_sum / float(n * n), sun_sum / float(n * n), occ_cells])

# ------------------------------------------------------------------ 全屏后期
const POST_GLSL := "shader_type canvas_item;\n" \
	+ "uniform sampler2D screen_tex : hint_screen_texture, repeat_disable, filter_linear;\n" \
	+ "uniform vec2 u_res;\n" \
	+ "uniform float u_frame;\n" \
	+ "uniform float u_fade;\n" \
	+ "uniform float u_letterbox;\n" \
	+ "uniform float u_vignette;\n" \
	+ "uniform float u_grain;\n" \
	+ "uniform float u_chroma;\n" \
	+ "uniform vec4 u_halo[9];\n" \
	+ "uniform vec3 u_halocol[9];\n" \
	+ "uniform int u_halon;\n" \
	+ "uniform vec2 u_sun;\n" \
	+ "uniform float u_shafts;\n" \
	+ "uniform vec3 u_shaftcol;\n" \
	+ "uniform vec3 u_shadow_tint;\n" \
	+ "uniform vec3 u_high_tint;\n" \
	+ "float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\n" \
	+ "void fragment(){\n" \
	+ " vec2 uv=SCREEN_UV; vec2 c=uv-0.5; float r2=dot(c,c);\n" \
	+ " vec2 off=c*r2*u_chroma*8.0; vec3 col;\n" \
	+ " col.r=texture(screen_tex,uv+off).r; col.g=texture(screen_tex,uv).g; col.b=texture(screen_tex,uv-off).b;\n" \
	+ " for(int i=0;i<9;i++){ if(i>=u_halon) break;\n" \
	+ "  vec2 d=(uv-u_halo[i].xy)*vec2(u_res.x/max(u_res.y,1.0),1.0);\n" \
	+ "  float q=dot(d,d)/max(u_halo[i].z*u_halo[i].z,0.0001);\n" \
	+ "  col+=u_halocol[i]*u_halo[i].w/(1.0+q*q); }\n" \
	+ " if(u_shafts>0.001){\n" \
	+ "  vec2 dir=(u_sun-uv)/12.0; vec2 p=uv; float acc=0.0,w=1.0,wsum=0.0;\n" \
	+ "  for(int i=0;i<12;i++){ p+=dir;\n" \
	+ "   vec3 s=texture(screen_tex,clamp(p,vec2(0.0),vec2(1.0))).rgb;\n" \
	+ "   acc+=smoothstep(0.10,0.46,dot(s,vec3(0.33)))*w; wsum+=w; w*=0.92; }\n" \
	+ "  float d=length((uv-u_sun)*vec2(u_res.x/max(u_res.y,1.0),1.0));\n" \
	+ "  float beam=acc/max(wsum,0.001)*exp(-d*1.35)*smoothstep(0.0,0.12,d);\n" \
	+ "  float pre=dot(col,vec3(0.2126,0.7152,0.0722));\n" \
	+ "  col+=u_shaftcol*beam*u_shafts*(1.0-smoothstep(0.30,0.90,pre)); }\n" \
	+ " float gl=dot(col,vec3(0.2126,0.7152,0.0722));\n" \
	+ " col+=u_shadow_tint*(1.0-smoothstep(0.04,0.34,gl));\n" \
	+ " col+=u_high_tint*smoothstep(0.18,0.62,gl);\n" \
	+ " col*=1.0-u_vignette*smoothstep(0.08,0.72,r2*1.9);\n" \
	+ " vec2 gq=uv*u_res/1.8+vec2(u_frame*13.7,u_frame*7.3); vec2 gi=floor(gq),gf=fract(gq);\n" \
	+ " gf=gf*gf*(3.0-2.0*gf); float fo=u_frame*0.61;\n" \
	+ " float g2=mix(mix(h12(gi+fo),h12(gi+vec2(1,0)+fo),gf.x),mix(h12(gi+vec2(0,1)+fo),h12(gi+vec2(1,1)+fo),gf.x),gf.y)-0.5;\n" \
	+ " float g1=h12(uv*u_res+u_frame*17.13)-0.5; float lum=dot(col,vec3(0.33));\n" \
	+ " col+=(g2*1.7+g1*0.35)*u_grain*(0.55+0.9*(1.0-abs(lum*2.0-0.8)));\n" \
	+ " col*=u_fade; if(abs(c.y)>0.5-u_letterbox) col=vec3(0.0);\n" \
	+ " COLOR=vec4(col,1.0);\n" \
	+ "}\n"

func _post() -> void:
	var layer := CanvasLayer.new()
	layer.layer = -1
	add_child(layer)
	var rect := ColorRect.new()
	rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sh := Shader.new()
	sh.code = POST_GLSL
	post_mat = ShaderMaterial.new()
	post_mat.shader = sh
	rect.material = post_mat
	layer.add_child(rect)
	var vp := get_viewport().get_visible_rect().size
	post_mat.set_shader_parameter("u_res", vp)
	post_mat.set_shader_parameter("u_fade", 1.0)
	post_mat.set_shader_parameter("u_letterbox", 0.0)
	post_mat.set_shader_parameter("u_vignette", 0.34)
	post_mat.set_shader_parameter("u_grain", 0.022)
	post_mat.set_shader_parameter("u_chroma", 0.0005)
	post_mat.set_shader_parameter("u_sun", Vector2(0.5, 0.5))
	post_mat.set_shader_parameter("u_shafts", 0.0)
	post_mat.set_shader_parameter("u_shaftcol", Vector3(0.90, 0.60, 0.30))
	# 三段式色彩分级：暗部补冷青、亮部补赭金，拉开冷暖对冲但不动明度结构
	post_mat.set_shader_parameter("u_shadow_tint", Vector3(-0.006, 0.002, 0.030))
	post_mat.set_shader_parameter("u_high_tint", Vector3(0.034, 0.015, -0.006))
	post_mat.set_shader_parameter("u_halon", 0)
	var hv := PackedVector4Array(); hv.resize(9)
	var hc := PackedVector3Array(); hc.resize(9)
	post_mat.set_shader_parameter("u_halo", hv)
	post_mat.set_shader_parameter("u_halocol", hc)
	# 逆光侧的天光 + 巨构顶部冷灯 + 荒原上的一点余温
	halos.append({"p": Vector3(820, 300, -1500), "r": 260.0, "c": Color(0.95, 0.60, 0.30)})
	for k in range(-1, 2):
		halos.append({"p": Vector3(float(k) * 260.0, BODY_H + 42.0, BODY_Z),
			"r": 46.0, "c": Color(0.78, 0.82, 0.90)})
	halos.append({"p": Vector3(14, 2.2, 42), "r": 2.4, "c": Color(1.0, 0.62, 0.30)})
	figure_halo = halos[halos.size() - 1]

func _update_halos() -> void:
	if post_mat == null:
		return
	var vp := get_viewport().get_visible_rect().size
	var hv := PackedVector4Array(); hv.resize(9)
	var hc := PackedVector3Array(); hc.resize(9)
	var n := 0
	for hh in halos:
		if n >= 9:
			break
		var wp: Vector3 = hh.p
		if not cam.is_position_in_frustum(wp):
			continue
		var sp := cam.unproject_position(wp)
		var d := cam.global_position.distance_to(wp)
		var rad := clampf(float(hh.r) / maxf(d, 1.0)
			/ maxf(2.0 * tan(deg_to_rad(cam.fov) * 0.5), 0.01), 0.03, 0.65)
		hv[n] = Vector4(sp.x / vp.x, sp.y / vp.y, rad, 0.10 * exp(-0.0009 * d))
		var cc: Color = hh.c
		hc[n] = Vector3(cc.r, cc.g, cc.b)
		n += 1
	post_mat.set_shader_parameter("u_halon", n)
	post_mat.set_shader_parameter("u_halo", hv)
	post_mat.set_shader_parameter("u_halocol", hc)
	# 逆光光源投影到屏幕：径向遮挡采样会把巨构轮廓切成放射状体积光束
	var sun := Vector3(820, 300, -1500)
	var shafts := 0.0
	if cam.is_position_in_frustum(sun):
		var ssp := cam.unproject_position(sun)
		var suv := Vector2(ssp.x / vp.x, ssp.y / vp.y)
		post_mat.set_shader_parameter("u_sun", suv)
		# 默认站定后屏幕不再随漫游变化，光束叠加容易自激到过曝，压低上限
		shafts = clampf(0.90 - (suv - Vector2(0.5, 0.5)).length() * 0.85, 0.0, 0.90)
	else:
		post_mat.set_shader_parameter("u_sun", Vector2(0.5, 0.5))
	post_mat.set_shader_parameter("u_shafts", shafts)
	post_mat.set_shader_parameter("u_frame", float(frame))

# ------------------------------------------------------------------ 电影分镜
const TIMELINE := [
	{"n": "f_void", "s": 0.0, "e": 9.0, "p": [60, 120, 1500], "g": [0, 190, -260],
		"fov": 32.0, "push": 90.0, "lb": 0.055},
	{"n": "f_scale", "s": 9.0, "e": 18.0, "p": [40, 8, 130], "g": [14, 2.2, 42],
		"fov": 58.0, "push": 22.0, "lb": 0.0},
	{"n": "f_low", "s": 18.0, "e": 27.0, "p": [10, 1.6, 65], "g": [0, 300, -260],
		"fov": 42.0, "push": 18.0, "lb": 0.0},
	{"n": "f_edge", "s": 27.0, "e": 35.0, "p": [-25, 4, 20], "g": [60, 120, -260],
		"fov": 52.0, "push": 30.0, "lb": 0.0},
	{"n": "f_arc", "s": 35.0, "e": 43.0, "p": [120, 90, 300], "g": [220, 380, -1750],
		"fov": 44.0, "push": 60.0, "lb": 0.0},
	{"n": "f_wall", "s": 43.0, "e": 51.0, "p": [-200, 12, 100], "g": [0, 20, -70],
		"fov": 36.0, "push": 55.0, "lb": 0.0},
	{"n": "f_top", "s": 51.0, "e": 58.0, "p": [0, 520, 200], "g": [0, 180, -260],
		"fov": 50.0, "push": 70.0, "lb": 0.0},
	{"n": "f_away", "s": 58.0, "e": 64.0, "p": [200, 160, 1200], "g": [0, 160, -260],
		"fov": 30.0, "push": -140.0, "lb": 0.055},
]

func _eval_shot(ct: float) -> Dictionary:
	var seg: Dictionary = TIMELINE[TIMELINE.size() - 1]
	for g in TIMELINE:
		var gg: Dictionary = g
		if ct >= float(gg.s) and ct < float(gg.e):
			seg = gg
			break
	var tl: float = ct - float(seg.s)
	var span: float = float(seg.e) - float(seg.s)
	var k := _ease3(tl / span)
	var pa: Array = seg.p
	var ga: Array = seg.g
	var p := Vector3(float(pa[0]), float(pa[1]), float(pa[2]))
	var tg := Vector3(float(ga[0]), float(ga[1]), float(ga[2]))
	# 缓慢推进：不剪辑、不疯狂运镜，让观众有时间建立尺度
	p += (tg - p).normalized() * float(seg.push) * k
	# 只在片头淡入、片尾淡出；分镜之间不黑场，靠缓慢推进建立尺度
	var fade := 1.0
	if String(seg.n) == "f_void":
		fade = _ease3(clampf((tl - 0.2) / 1.8, 0.0, 1.0))
	elif String(seg.n) == "f_away":
		fade = 1.0 - _ease3(clampf((tl - 3.2) / 2.6, 0.0, 1.0))
	return {"name": String(seg.n), "pos": p, "tgt": tg, "fov": float(seg.fov),
		"fade": fade, "letterbox": float(seg.lb)}

# ------------------------------------------------------------------ 镜头 / HUD
func _camera_and_hud() -> void:
	# 3D 内部分辨率降到 75% 再双线性放大（2D HUD / CanvasLayer 不受影响），
	# 片元着色与带宽约降 44%，是移动端降温最有效的一刀。
	var vp3d := get_viewport()
	vp3d.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR
	vp3d.scaling_3d_scale = 0.65
	cam = tpc_camera if tpc_camera != null else Camera3D.new()
	cam.fov = 58.0
	cam.far = 6500.0
	if cam.get_parent() == null:
		add_child(cam)
	_post()
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(18, 18)
	hud.add_theme_font_size_override("font_size", 26)
	hud.add_theme_color_override("font_color", Color(0.88, 0.92, 0.96))
	layer.add_child(hud)
	shot_btn = Button.new()
	shot_btn.add_theme_font_size_override("font_size", 22)
	var vp := get_viewport().get_visible_rect().size
	shot_btn.position = Vector2(18, vp.y - 78)
	shot_btn.size = Vector2(320, 56)
	# 按钮点击统一由 _input 的轻点分发命中，不依赖 Button.gui_input
	layer.add_child(shot_btn)
	_sync_btn()
	_settings_ui(layer, vp)
	# 坐骑两个按钮放右下角：左下是固定摇杆、右半屏其余区域留给自由转视角
	mount_btn = Button.new()
	mount_btn.add_theme_font_size_override("font_size", 20)
	mount_btn.size = Vector2(190, 56)
	layer.add_child(mount_btn)
	ride_btn = Button.new()
	ride_btn.add_theme_font_size_override("font_size", 20)
	ride_btn.size = Vector2(190, 56)
	layer.add_child(ride_btn)
	_sync_mount_buttons_pos()
	_sync_mount_btns()
	sticks = JoystickLayer.new()
	sticks.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	sticks.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(sticks)
	_restick_bases()
	_apply_camera()

# 设置按钮挨着左下「镜头」按钮；面板是模态的，打开时摇杆/转视角不吃输入，
# 命中分发仍走 _ui_tap -> _dispatch_ui_tap，和现有三个按钮同一套链路。
func _settings_ui(layer: CanvasLayer, vp: Vector2) -> void:
	settings_btn = Button.new()
	settings_btn.add_theme_font_size_override("font_size", 20)
	settings_btn.position = Vector2(350, vp.y - 78.0)
	settings_btn.size = Vector2(190, 56)
	layer.add_child(settings_btn)

	settings_panel = Panel.new()
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.055, 0.075, 0.105, 0.95)
	sb.set_corner_radius_all(16)
	sb.border_color = Color(0.42, 0.52, 0.62, 0.75)
	sb.set_border_width_all(2)
	settings_panel.add_theme_stylebox_override("panel", sb)
	settings_panel.size = Vector2(900, 540)
	settings_panel.position = (vp - settings_panel.size) * 0.5
	settings_panel.visible = false
	layer.add_child(settings_panel)

	var title := Label.new()
	title.text = "设置 · 渲染 / 移动"
	title.add_theme_font_size_override("font_size", 30)
	title.add_theme_color_override("font_color", Color(0.92, 0.95, 1.0))
	title.position = Vector2(30, 20)
	title.size = Vector2(840, 44)
	settings_panel.add_child(title)

	fps_value_label = Label.new()
	fps_value_label.add_theme_font_size_override("font_size", 20)
	fps_value_label.add_theme_color_override("font_color", Color(0.70, 0.80, 0.90))
	fps_value_label.position = Vector2(30, 70)
	fps_value_label.size = Vector2(400, 34)
	settings_panel.add_child(fps_value_label)
	speed_value_label = Label.new()
	speed_value_label.add_theme_font_size_override("font_size", 20)
	speed_value_label.add_theme_color_override("font_color", Color(0.70, 0.80, 0.90))
	speed_value_label.position = Vector2(470, 70)
	speed_value_label.size = Vector2(400, 34)
	settings_panel.add_child(speed_value_label)

	for i in range(FPS_CHOICES.size()):
		var b := Button.new()
		b.add_theme_font_size_override("font_size", 22)
		b.position = Vector2(30, 118 + i * 62)
		b.size = Vector2(400, 52)
		settings_panel.add_child(b)
		fps_buttons.append({"btn": b, "fps": int(FPS_CHOICES[i])})
	for i in range(SPEED_CHOICES.size()):
		var b2 := Button.new()
		b2.add_theme_font_size_override("font_size", 22)
		b2.position = Vector2(470, 118 + i * 62)
		b2.size = Vector2(400, 52)
		settings_panel.add_child(b2)
		speed_buttons.append({"btn": b2, "mul": int(SPEED_CHOICES[i])})

	settings_close_btn = Button.new()
	settings_close_btn.text = "关闭"
	settings_close_btn.add_theme_font_size_override("font_size", 22)
	settings_close_btn.position = Vector2(30, 470)
	settings_close_btn.size = Vector2(840, 52)
	settings_panel.add_child(settings_close_btn)

	# 左下按钮区：镜头 / 设置 / 飞行 / 升 / 降 / 加速，右下仍是坐骑两个按钮。
	fly_btn = Button.new()
	fly_btn.add_theme_font_size_override("font_size", 20)
	fly_btn.position = Vector2(550, vp.y - 78.0)
	fly_btn.size = Vector2(190, 56)
	layer.add_child(fly_btn)
	fly_up_btn = Button.new()
	fly_up_btn.text = "升"
	fly_up_btn.add_theme_font_size_override("font_size", 20)
	fly_up_btn.position = Vector2(750, vp.y - 78.0)
	fly_up_btn.size = Vector2(90, 56)
	layer.add_child(fly_up_btn)
	fly_down_btn = Button.new()
	fly_down_btn.text = "降"
	fly_down_btn.add_theme_font_size_override("font_size", 20)
	fly_down_btn.position = Vector2(850, vp.y - 78.0)
	fly_down_btn.size = Vector2(90, 56)
	layer.add_child(fly_down_btn)
	boost_btn = Button.new()
	boost_btn.add_theme_font_size_override("font_size", 20)
	boost_btn.position = Vector2(950, vp.y - 78.0)
	boost_btn.size = Vector2(190, 56)
	layer.add_child(boost_btn)
	_sync_fps_ui()

func _fps_text(v: int) -> String:
	return "不限制（跟随屏幕刷新率）" if v <= 0 else "%d 帧/秒" % v

func _sync_fps_ui() -> void:
	if settings_btn != null:
		settings_btn.text = "设置 · %s" % ("%d帧" % fps_cap if fps_cap > 0 else "不限制")
	if fps_value_label != null:
		fps_value_label.text = "帧率上限：%s   ·   实测 %.0f fps" % [_fps_text(fps_cap), fps]
	if speed_value_label != null:
		speed_value_label.text = "移速倍率：%d×   ·   飞行 %s" % [
			speed_mul, "开 · %.0f m" % fly_alt if flying else "关"]
	for e in fps_buttons:
		var b: Button = e.btn
		var v: int = e.fps
		b.text = ("●  " if v == fps_cap else "○  ") + _fps_text(v)
	for e in speed_buttons:
		var sb2: Button = e.btn
		var m: int = e.mul
		sb2.text = ("●  " if m == speed_mul else "○  ") + "%d× 移速" % m
	if fly_btn != null:
		fly_btn.text = "飞行：开 %.0fm" % fly_alt if flying else "飞行：关"
	if boost_btn != null:
		boost_btn.text = "加速：%d×" % speed_mul
	if fly_up_btn != null:
		fly_up_btn.visible = flying
	if fly_down_btn != null:
		fly_down_btn.visible = flying

# 引擎侧 max_fps 直接决定 _process 的节奏；有上限时关掉 VSync，
# 否则屏幕刷新率会抢在 max_fps 之前把帧率锁死。
func _apply_fps_cap() -> void:
	Engine.max_fps = fps_cap
	DisplayServer.window_set_vsync_mode(
		DisplayServer.VSYNC_DISABLED if fps_cap > 0 else DisplayServer.VSYNC_ENABLED)
	_sync_fps_ui()
	print("[megastructure-settings] max_fps=%d" % fps_cap)

func _save_settings() -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("render", "max_fps", fps_cap)
	cfg.set_value("render", "speed_mul", speed_mul)
	cfg.save(SETTINGS_FILE)

func _load_settings() -> void:
	var cfg := ConfigFile.new()
	if cfg.load(SETTINGS_FILE) == OK:
		fps_cap = int(cfg.get_value("render", "max_fps", DEFAULT_FPS))
		speed_mul = int(cfg.get_value("render", "speed_mul", 1))
	else:
		fps_cap = DEFAULT_FPS
		speed_mul = 1
	_apply_fps_cap()

func _save_fps_cap(v: int) -> void:
	fps_cap = v
	_save_settings()
	_apply_fps_cap()

func _save_speed_mul(v: int) -> void:
	speed_mul = v
	_save_settings()
	_sync_fps_ui()
	print("[megastructure-settings] speed_mul=%d" % speed_mul)

func _cycle_boost() -> void:
	var i := SPEED_CHOICES.find(speed_mul)
	_save_speed_mul(int(SPEED_CHOICES[(i + 1) % SPEED_CHOICES.size()] if i >= 0 else 0))

# 飞行只改 figure_pos.y（相机 / 小人 / 坐骑 / halo 全都跟着这个向量走）；
# 空中忽略贴地矩形阻挡，但保留世界边界钳制。
func _toggle_fly() -> void:
	flying = not flying
	fly_alt = 12.0 if flying else 0.0
	# 暂停时 _step_player 不跑，开关也要立刻见效；之后升降由 _step_player 平滑插值
	figure_pos.y = fly_alt
	_sync_fps_ui()
	print("[megastructure-settings] flying=%s alt=%.1f" % [str(flying), fly_alt])

func _change_alt(d: float) -> void:
	if not flying:
		return
	fly_alt = clampf(fly_alt + d, 0.0, FLY_MAX)
	if fly_alt <= 0.01:
		flying = false
		fly_alt = 0.0
	_sync_fps_ui()

func _toggle_settings() -> void:
	if settings_panel == null:
		return
	settings_panel.visible = not settings_panel.visible
	_sync_fps_ui()

func _sync_mount_buttons_pos() -> void:
	if mount_btn == null:
		return
	var vp := get_viewport().get_visible_rect().size
	mount_btn.position = Vector2(vp.x - 410.0, vp.y - 78.0)
	ride_btn.position = Vector2(vp.x - 200.0, vp.y - 78.0)

func _restick_bases() -> void:
	if sticks == null:
		return
	stick_vp = get_viewport().get_visible_rect().size
	sticks.base = Vector2(STICK_R + 54.0, stick_vp.y - STICK_R - 54.0)
	sticks.queue_redraw()
	_sync_mount_buttons_pos()

# 左侧 40% 归属固定摇杆，其余全是自由转视角区（MMO 手机端惯例）
func _stick_press(id: int, p: Vector2) -> void:
	if settings_panel != null and settings_panel.visible:
		return
	if p.x < stick_vp.x * STICK_ZONE:
		if stick_l_id != -2:
			return
		stick_l_id = id
		_apply_stick(p)
		sticks.active = true
		sticks.queue_redraw()
	elif look_id == -2:
		look_id = id
		look_last = p

# 固定基座算偏移：按下点就决定方向，不用去找浮动原点
func _apply_stick(p: Vector2) -> void:
	var v := (p - sticks.base) / STICK_R
	if v.length() > 1.0:
		v = v.normalized()
	stick_l = v if v.length() > STICK_DEAD else Vector2.ZERO
	sticks.knob = stick_l
	_to_third()
	sticks.queue_redraw()

func _stick_drag(id: int, p: Vector2) -> void:
	if id == stick_l_id:
		_apply_stick(p)
	elif id == look_id:
		var rel := p - look_last
		look_last = p
		yaw -= rel.x * LOOK_SENS
		pitch = clampf(pitch + rel.y * LOOK_PITCH, -0.05, 0.80)
		_to_third()

func _stick_release(id: int) -> void:
	if id == stick_l_id:
		stick_l_id = -2
		stick_l = Vector2.ZERO
		sticks.active = false
		sticks.knob = Vector2.ZERO
		sticks.queue_redraw()
	if id == look_id:
		look_id = -2

func _sync_btn() -> void:
	if shot_btn != null:
		shot_btn.text = "镜头：电影（点回第三人称）" if film else "镜头：第三人称（点看电影）"

func _toggle_film() -> void:
	film = not film
	_sync_btn()

# 任何视角操作都把电影分镜切回可操控的第三人称
func _to_third() -> void:
	if film:
		film = false
		_sync_btn()

func _forward() -> Vector3:
	return Vector3(sin(yaw), 0.0, cos(yaw))

func _drift(p: Vector3, tg: Vector3) -> Vector3:
	var hd := p.distance_to(tg) * 0.0016
	var hx := (sin(t * 0.41 + 1.3) + 0.5 * sin(t * 0.93 + 0.4)) * hd
	var hy := (sin(t * 0.53 + 2.9) + 0.5 * sin(t * 1.11 + 1.7)) * hd * 0.6
	return Vector3(hx, hy, hx * 0.5)

func _apply_camera() -> void:
	if film:
		var sh := _eval_shot(fmod(t, DURATION))
		shot_name = String(sh.name)
		cam.fov = float(sh.fov)
		var p: Vector3 = sh.pos
		var tg: Vector3 = sh.tgt
		cam.set_as_top_level(true)
		cam.global_position = p
		cam.global_position.y = maxf(cam.global_position.y, 0.6)
		cam.look_at(tg + _drift(p, tg))
		if post_mat != null:
			post_mat.set_shader_parameter("u_fade", float(sh.fade))
			post_mat.set_shader_parameter("u_letterbox", float(sh.letterbox))
	else:
		# 第三人称相机完全由模板 ControllableCamera 的 GimbalH/GimbalV 驱动
		cam.set_as_top_level(false)
		cam.fov = 58.0
		if post_mat != null:
			post_mat.set_shader_parameter("u_fade", 1.0)
			post_mat.set_shader_parameter("u_letterbox", 0.0)

# ------------------------------------------------------------------ 生命周期
# 模板 Player 的 DeepWaterDetector / WaterSurfaceDetector 是 collision_mask=4 的 Area3D，
# 需要世界里存在 collision_layer=4 的水体才会 emit movement_state_changed("Swimming/...")。
# 巨构的湖泊/海洋只是地面 shader 分区，这里按 shader 的椭圆与海面范围补检测体。
# 模板 CharacterBody3D 用 move_and_slide，巨构的建筑原本只有 MultiMesh 视觉网格，
# 手写 _blocked() 也不再被控制器调用，所以会直接穿墙。这里按 _build_blockers()
# 的同一批矩形补 StaticBody3D，让物理层真正挡住；h 是各建筑的实际高度。
# 细粒度建筑碰撞：复用 _emit() 为光照图收集的同一批实例 bake_boxes（世界空间
# p/s/q），不再用旧手写漫游的 3 个大矩形。只保留与玩家站立高度带相交的盒子
# （430m 立面的窗格/横带/竖肋都在高处，碰撞不到，建了纯浪费），把它们三角化
# 合并进一个 ConcavePolygonShape3D —— 一个 StaticBody3D 承载全部建筑，
# 既有实例级精度，又不会为几千个实例各建一个物理节点。
func _tpc_colliders() -> void:
	var lo := -0.1
	var hi := 2.6
	var corners := [
		Vector3(-0.5, -0.5, -0.5), Vector3(0.5, -0.5, -0.5),
		Vector3(0.5, 0.5, -0.5), Vector3(-0.5, 0.5, -0.5),
		Vector3(-0.5, -0.5, 0.5), Vector3(0.5, -0.5, 0.5),
		Vector3(0.5, 0.5, 0.5), Vector3(-0.5, 0.5, 0.5)]
	var faces_idx := [0,2,1, 0,3,2, 4,5,6, 4,6,7, 0,4,7, 0,7,3,
		1,2,6, 1,6,5, 0,1,5, 0,5,4, 3,7,6, 3,6,2]
	var faces := PackedVector3Array()
	var used := 0
	for b in bake_boxes:
		var basis := Basis(b.q).scaled(b.s)
		var hy := 0.5 * (absf(basis.x.y) + absf(basis.y.y) + absf(basis.z.y))
		var c: Vector3 = b.p
		if c.y + hy < lo or c.y - hy > hi:
			continue
		var v := []
		for k in range(8):
			v.append(c + basis * corners[k])
		for f in faces_idx:
			faces.append(v[f])
		used += 1
	var shape := ConcavePolygonShape3D.new()
	shape.backface_collision = true
	shape.set_faces(faces)
	var body := StaticBody3D.new()
	body.collision_layer = 1
	body.collision_mask = 0
	var cs := CollisionShape3D.new()
	cs.shape = shape
	body.add_child(cs)
	add_child(body)
	# 那辆 4.2m 的车不是 MultiMesh 实例，不进 bake_boxes，单独补精确盒
	var car := StaticBody3D.new()
	car.collision_layer = 1
	car.collision_mask = 0
	var ccs := CollisionShape3D.new()
	var cbox := BoxShape3D.new()
	cbox.size = Vector3(4.2, 1.5, 1.9)
	ccs.shape = cbox
	car.add_child(ccs)
	car.position = Vector3(34.0, 0.65, 48.0)
	add_child(car)
	print("[megastructure-tpc] building colliders: %d boxes / %d tris" % [used, faces.size() / 3])

func _tpc_water() -> void:
	for w in [{"p": Vector3(220.0, 0.5, 130.0), "s": Vector3(230.0, 2.0, 156.0)},
			{"p": Vector3(-270.0, 0.5, 190.0), "s": Vector3(176.0, 2.0, 124.0)},
			{"p": Vector3(0.0, 0.5, 1400.0), "s": Vector3(6000.0, 2.0, 2200.0)}]:
		var area := Area3D.new()
		area.collision_layer = 4
		area.collision_mask = 0
		var cs := CollisionShape3D.new()
		var box := BoxShape3D.new()
		box.size = w.s
		cs.shape = box
		area.add_child(cs)
		area.position = w.p
		add_child(area)

func _tpc_spawn() -> void:
	_tpc_water()
	# 模板 Player 是 CharacterBody3D + move_and_slide，需要物理地面；
	# 巨构的地面只是 MultiMesh 盒子，补一层与它同位置的 StaticBody3D。
	var floor_body := StaticBody3D.new()
	var cs := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(6000.0, 4.0, 6000.0)
	cs.shape = box
	floor_body.add_child(cs)
	floor_body.position = Vector3(0.0, -2.1, -600.0)
	add_child(floor_body)
	tpc_player = TPC_PLAYER_SCENE.instantiate() as CharacterBody3D
	tpc_player.global_position = Vector3(14.0, 0.0, -20.0)
	add_child(tpc_player)
	# 角色/骨骼/动画/状态机全部用模板 Player.tscn 原厂配套：
	# CombatPack.glb（65 骨 Mixamo 蒙皮 + 13 段动作）+ AnimationTree，
	# 由 states/*.gd 直接驱动 anim_tree 参数，不做任何本地绑定或状态映射。
	# 巨构那套 figure_root（程序化人形 + 外部 GLB 主角）隐藏，避免两套角色重叠；
	# NPC 仍复用 GLB 解析结果 sc.duplicate(0)，不受影响。
	tpc_camera = tpc_player.get_node_or_null("CamRoot/ControllableCamera/GimbalH/GimbalV/Camera3D") as Camera3D
	if not tpc_player.is_connected("movement_state_changed", Callable(self, "_on_tpc_state")):
		tpc_player.connect("movement_state_changed", Callable(self, "_on_tpc_state"))
	print("[megastructure-tpc] Player.tscn spawned pos=%s cam=%s" % [
		str(tpc_player.global_position), str(tpc_camera != null)])

var tpc_state_path: String = ""

func _on_tpc_state(p: Variant) -> void:
	tpc_state_path = String(p)
	print("[megastructure-tpc] movement state=%s" % tpc_state_path)

func _ready() -> void:
	_tpc_spawn()
	_world()
	_ground()
	_megastructure()
	_arc()
	_wall()
	_figure()
	if figure_root != null:
		figure_root.visible = false   # 主角由模板 Player.tscn 原厂链接管
	_build_blockers()
	_tpc_colliders()
	_bake_facade()
	_bake_lightmap()
	_camera_and_hud()
	_load_settings()
	_selfcheck_stick()
	# 放在自检参数解析之后：--wb-mount-off 才能真正跳过坐骑生成（A/B 基线）
	_mount()
	_load_concrete_tex()
	_load_kit()
	_load_hero()
	_emit_grass_instances()
	_load_grass_tex()
	_load_tree()
	fps_t0 = Time.get_ticks_msec()
	print("[megastructure-vulkan] ready segs=%d duration=%.0f" % [SEG, DURATION])
	print("[megastructure-perf] scale3d=0.65 shadow=2splits/60m glow=off kit=15 tex=1k clouds=1/3")

# Xvfb 自检没有可用的触摸注入，用 -- --wb-stick=left|look 走**完整输入链路**
# （_stick_press / _apply_stick / _stick_drag），不再直接改 stick_l 绕过输入处理。
func _selfcheck_stick() -> void:
	var args := OS.get_cmdline_user_args()
	# 自检走真实调用链（_step_player 位移 / 速度 / 状态机转移），需要漫游开着；
	# 正常运行仍是默认站定。
	if not args.is_empty():
		walking = true
	for a in args:
		if a == "--wb-stick=left":
			# 推侧向，好和默认自动前进区分开
			var p := sticks.base + Vector2(STICK_R, 0.0)
			_stick_press(-1, p)
			_stick_drag(-1, p)
		elif a == "--wb-stick=look":
			look_auto = 40.0
		elif a == "--wb-collide":
			_selfcheck_collide()
		elif a == "--wb-anim":
			anim_stage = 1
		elif a == "--wb-toon":
			# 渲染链自检：GLB 到位后打印实际替换的 shader 表面数/描边数，
			# 而不是只靠肉眼看画面；0 说明 MToon 表没读到或材质名没对上。
			toon_check = true
		elif a == "--wb-npc":
			npc_check = true
		elif a == "--wb-npc-off":
			npc_off = true
		elif a == "--wb-mount":
			mount_check = true
		elif a == "--wb-mount-stay":
			mount_check = true
			mount_stay = true
		elif a == "--wb-mount-off":
			mount_off = true

# 动画状态机自检：不直接改 char_state，而是按阶段走完整输入链路，让实测速度自己驱动
# 状态转移。预期日志依次出现 idle->walk(1.60) / walk->run(2.90) / run->idle(0.00)。
func _anim_script() -> void:
	# 按帧而不是按 t：headless / Xvfb 首帧 delta 可能差很多，帧数保证三段都跑到
	anim_frames += 1
	if anim_stage == 1 and anim_frames >= 6:
		anim_stage = 2
		var p := sticks.base + Vector2(STICK_R, 0.0)
		_stick_press(-1, p)
		_stick_drag(-1, p)
	elif anim_stage == 2 and anim_frames >= 14:
		anim_stage = 3
		_stick_release(-1)
		walking = false

# 从墙前直冲无限墙跑 300s 等效步数，断言人物从不进入任何阻挡矩形、不越过墙面
func _selfcheck_collide() -> void:
	var save := figure_pos
	var fy := face_yaw
	figure_pos = Vector3(14.0, 0.0, -30.0)
	face_yaw = PI
	var inside := 0
	var past := 0
	for i in range(1200):
		_step_player(0.25)
		if _blocked(figure_pos):
			inside += 1
		if figure_pos.z < -60.0:
			past += 1
	print("[megastructure-collide] wall final=%s inside=%d past_wall=%d" % [figure_pos, inside, past])
	# 第二轮：从墙与裙房之间的空隙直冲主巨构，确认也进不去
	figure_pos = Vector3(0.0, 0.0, -90.0)
	face_yaw = PI
	var inside2 := 0
	for i in range(1200):
		_step_player(0.25)
		if _blocked(figure_pos):
			inside2 += 1
	print("[megastructure-collide] body final=%s inside=%d" % [figure_pos, inside2])
	figure_pos = save
	face_yaw = fy

func _process(delta: float) -> void:
	if mount_warmup_frames > 0:
		mount_warmup_frames -= 1
		if mount_warmup_frames == 0 and mount_root != null:
			mount_root.visible = false
			mount_root.scale = Vector3.ONE
	# 站定只停玩家位移：世界时间照常走，云海漂移/电影分镜/后处理不会冻成静止稳态
	t += delta
	if sticks != null and get_viewport().get_visible_rect().size != stick_vp:
		_restick_bases()
	if anim_stage > 0:
		_anim_script()
	if look_auto > 0.0:
		if look_id == -2:
			look_id = -1
			look_last = Vector2(stick_vp.x * 0.8, stick_vp.y * 0.5)
		# 传「新位置」进去，_stick_drag 内部才会算出非零 rel 并更新 look_last
		_stick_drag(-1, look_last + Vector2(look_auto * delta, 0.0))
	_step_player(delta)
	_apply_camera()
	if figure_root == null or figure_root.visible:
		_pose_figure()
		_sync_outline_width()
	_pose_clouds()
	_update_halos()
	_step_npcs(delta)
	_step_mount(delta)
	frame += 1
	# 坐骑自检分阶段走真实调用链：召唤+上马+推摇杆 -> 观察位移动态 -> 下马
	if mount_check:
		mount_frames += 1
		if not mount_reported and mount_root != null:
			if mount_frames == 12:
				_toggle_mount()
				_toggle_ride()
				var mp := sticks.base + Vector2(0.0, -STICK_R)
				_stick_press(-3, mp)
				_stick_drag(-3, mp)
			elif mount_frames == 26:
				_selfcheck_mount()
			elif mount_frames >= 30 and not mount_stay:
				_stick_release(-3)
				_toggle_ride()
				mount_reported = true
			if mount_stay and mount_frames == 30:
				mount_stay_pos = figure_pos
			elif mount_stay and mount_frames == 60:
				var moved := mount_stay_pos.distance_to(figure_pos)
				print("[megastructure-mount-slide] moved=%.2f stuck=%s speed=%.2f state=%s pos=%s" % [
					moved, moved < 1.0, mount_speed, mount_state, str(figure_pos)])
	if npc_check:
		npc_frames += 1
	if npc_check and not npc_reported and npc_frames >= 12 and npcs.size() == 6:
		npc_reported = true
		_selfcheck_npc()
	if toon_check:
		toon_frames += 1
	if toon_check and not toon_reported and toon_frames >= 12:
		toon_reported = true
		print("[megastructure-toon-check] surfaces=%d outlines=%d skinned=%d params=%d shaders=%d outline_mats=%d normals=%d widthmaps=%d metals=%d" % [
			mtoon_stats.surfaces, mtoon_stats.outlines, mtoon_stats.skinned,
			mtoon_stats.params, mtoon_shaders.size(), mtoon_outline_mats.size(),
			mtoon_stats.normals, mtoon_stats.owt, mtoon_stats.metals])
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
		# 面板打开时「实测 fps」跟着每秒统计刷新，切完帧率能立刻看到变化
		if settings_panel != null and settings_panel.visible and fps_value_label != null:
			fps_value_label.text = "帧率上限：%s   ·   实测 %.0f fps" % [_fps_text(fps_cap), fps]
	if hud != null:
		var npc_hint := ""
		if npc_line_t > 0.0:
			npc_hint = "\n" + npc_line
		elif npc_near >= 0:
			var d: Dictionary = npcs[npc_near].def
			npc_hint = "\n靠近 %s · %s · 轻点交谈" % [d.name, d.role]
		var mount_hint := ""
		if mount_riding:
			mount_hint = "\n骑乘中 · 云鹿霜行 · %s · %.1f m/s" % [mount_state, mount_speed]
		elif mount_visible:
			mount_hint = "\n坐骑已召唤 · 点右下「上马」"
		var diag := "\n[diag] %.0f fps · %.2f m/s · riding=%s · blocked=%s · stick=%.2f" % [
			fps, move_speed, str(mount_riding), str(_blocked(figure_pos)), _tpc_stick_value().length()]
		var fly_hint := ""
		if flying:
			fly_hint = "\n飞行中 · 高度 %.0fm · 移速 %d× · 升/降 每次 ±%dm" % [
				fly_alt, speed_mul, FLY_STEP]
		elif speed_mul > 1:
			fly_hint = "\n加速 %d×（点「加速」循环档位）" % speed_mul
		hud.text = "巨构 · 绝对尺度 · %.0f fps · %s\n左下摇杆行走 · 右侧拖动转视角 · %s · 轻点%s%s%s%s%s" % [
			fps, ("电影 " + shot_name) if film else "第三人称", char_state,
			"暂停" if walking else "继续", npc_hint, mount_hint, fly_hint, diag]

# 用 _input 而不是 _unhandled_input：shared/godot/web_fps_touch_base.gd 已注明，
# 带全屏 HUD/Control 的工程里触摸衍生的输入会被 Control 先消费，后者收不到。
# 轻点暂停不能吃掉 UI 按钮：否则点「召唤并上马」会先把 walking 置 false，
# _step_player 直接 return，人物停在 idle，而相机拖动独立所以看着像「卡住但能转镜头」。
func _ui_tap(p: Vector2) -> String:
	if settings_panel != null and settings_panel.visible:
		for e in fps_buttons:
			var fb: Control = e.btn
			if Rect2(settings_panel.position + fb.position, fb.size).has_point(p):
				return "fps:%d" % int(e.fps)
		for e in speed_buttons:
			var sb2: Control = e.btn
			if Rect2(settings_panel.position + sb2.position, sb2.size).has_point(p):
				return "mul:%d" % int(e.mul)
		if settings_close_btn != null and is_instance_valid(settings_close_btn) \
				and Rect2(settings_panel.position + settings_close_btn.position,
					settings_close_btn.size).has_point(p):
			return "settings_close"
		# 面板内空白只吃掉点击，面板外一点即关闭
		if Rect2(settings_panel.position, settings_panel.size).has_point(p):
			return "settings_block"
		return "settings_close"
	for pair in [["film", shot_btn], ["settings", settings_btn], ["fly", fly_btn],
			["fly_up", fly_up_btn], ["fly_down", fly_down_btn], ["boost", boost_btn],
			["mount", mount_btn], ["ride", ride_btn]]:
		var b: Control = pair[1]
		if b != null and is_instance_valid(b) and b.visible \
				and Rect2(b.position, b.size).has_point(p):
			return pair[0]
	return ""

func _dispatch_ui_tap(which: String) -> void:
	if which == "settings":
		_toggle_settings()
	elif which == "settings_close":
		if settings_panel != null:
			settings_panel.visible = false
	elif which == "settings_block":
		pass
	elif which.begins_with("fps:"):
		_save_fps_cap(int(which.substr(4)))
	elif which.begins_with("mul:"):
		_save_speed_mul(int(which.substr(4)))
	elif which == "fly":
		_toggle_fly()
	elif which == "fly_up":
		_change_alt(FLY_STEP)
	elif which == "fly_down":
		_change_alt(-FLY_STEP)
	elif which == "boost":
		_cycle_boost()
	elif which == "film":
		_toggle_film()
	elif which == "mount":
		_toggle_mount()
	elif which == "ride":
		_toggle_ride()

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var st := event as InputEventScreenTouch
		if st.pressed:
			touches[st.index] = st.position
			drag_amount = 0.0
		else:
			# 轻点先判 NPC 头顶牌附近是否命中：命中就交谈，否则仍是原来的暂停 / 继续
			if touches.size() == 1 and drag_amount < 10.0 and not _npc_tap(st.position):
				var hit := _ui_tap(st.position)
				print("[megastructure-ui] tap=%s hit=%s drag=%.1f vp=%s ride=%s" % [
					str(st.position), hit, drag_amount,
					str(get_viewport().get_visible_rect().size), str(ride_btn.position)])
				if hit != "":
					_dispatch_ui_tap(hit)
				else:
					walking = not walking
			touches.erase(st.index)
	elif event is InputEventScreenDrag:
		var sd := event as InputEventScreenDrag
		drag_amount += sd.relative.length()
	elif event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		if mb.button_index == MOUSE_BUTTON_LEFT:
			pass
		elif mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_UP:
			_to_third()
			dist = clampf(dist - 1.5, CAM_MIN, CAM_MAX)
		elif mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			_to_third()
			dist = clampf(dist + 1.5, CAM_MIN, CAM_MAX)
	elif event is InputEventMagnifyGesture:
		var mg := event as InputEventMagnifyGesture
		_to_third()
		dist = clampf(dist / mg.factor, CAM_MIN, CAM_MAX)
