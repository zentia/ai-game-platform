extends Node3D
"""行走的楼 · Godot 原生复刻。

几何、步态与蓝暮雾全部对齐上游 three/walking-block：
  config.js  楼体 88×15、6 层、底盘 4.5、8 条腿的髋/膝/踝尺寸
  gait.js    tetrapod 交替步态 + 解析两骨 IK
  look.js    黄昏天光、雾色、暖窗光与后期参数
  shots.js   9 段 film timeline 镜头、手持漂移、fade / letterbox
  post.js    体积暖光晕、暗角、颗粒、色差、淡入淡出
重复构件一律走 MultiMesh；每帧只改 8 条腿的十几节圆柱与镜头。
"""

# ------------------------------------------------------------------ config.js
const BODY_LEN := 88.0
const BODY_DEPTH := 15.0
const FLOOR_H := 3.0
const RIDE_H := 17.0
const CHASSIS_H := 4.5
const LEG_X := [-33.0, -11.0, 11.0, 33.0]
const HIP_Y := -2.6
const HIP_Z := 9.2
const FOOT_Z := 23.0
const ANKLE_H := 1.9
const THIGH := 12.5
const SHIN := 18.0
const Y0 := 0.7
const TW := 3.0

# --------------------------------------------------------------------- gait.js
const GAIT_T := 6.4
const DUTY := 0.70
const STRIDE := 13.0
const LIFT := 4.6
const SPEED := STRIDE / (DUTY * GAIT_T)
const TAU := PI * 2.0

# --------------------------------------------------------------------- look.js
const ZENITH := Color(0.040, 0.092, 0.218)
const HORIZON := Color(0.066, 0.132, 0.262)
const FOG_COLOR := Color(0.066, 0.130, 0.252)
const MIST_COLOR := Color(0.105, 0.150, 0.225)
const HEMI_SKY := Color(0.70, 0.74, 0.82)
const KEY_COLOR := Color(0.90, 0.93, 1.0)
const AMBER := Color(1.0, 0.375, 0.124)

const TILE := 260.0
const DURATION := 45.0

var cam: Camera3D
var hud: Label
var walker: Node3D
var terrain: Node3D
var leg_parts: Array = []
var t: float = 0.0
var walking: bool = true
var yaw: float = -0.92     # ref2 英雄机位：低 3/4、仰看楼体
var pitch: float = -0.20
var dist: float = 97.5
var touches: Dictionary = {}
var drag_amount: float = 0.0
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0
var film: bool = true
var shot_name: String = ""
var shot_btn: Button
var post_mat: ShaderMaterial
var halos: Array = []

# ------------------------------------------------------------------- 工具
func _mat(c: Color, rough: float = 0.85, metal: float = 0.0, colors: bool = false) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
	if colors:
		m.vertex_color_use_as_albedo = true
	return m

func _glow_mat(c: Color, energy: float) -> StandardMaterial3D:
	var m := _mat(c, 0.4, 0.0, true)
	m.emission_enabled = true
	m.emission = c
	m.emission_energy = energy
	return m

func _box(parent: Node, pos: Vector3, size: Vector3, mat: Material) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	mi.material_override = mat
	mi.position = pos
	parent.add_child(mi)
	return mi

func _cyl(parent: Node, pos: Vector3, r: float, h: float, mat: Material) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = r
	cm.bottom_radius = r
	cm.height = h
	mi.mesh = cm
	mi.material_override = mat
	mi.position = pos
	parent.add_child(mi)
	return mi

func _item(p: Vector3, s: Vector3, c: Color, q: Quaternion = Quaternion.IDENTITY) -> Dictionary:
	return {"p": p, "s": s, "c": c, "q": q}

func _emit(parent: Node, items: Array, mesh: Mesh, mat: Material) -> void:
	if items.is_empty():
		return
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.use_colors = true          # 必须早于 instance_count，否则 Godot 报错
	multi.instance_count = items.size()
	mm.multimesh = multi
	mm.material_override = mat
	parent.add_child(mm)
	for i in range(items.size()):
		var it: Dictionary = items[i]
		multi.set_instance_transform(i, Transform3D(Basis(it.q).scaled(it.s), it.p))
		multi.set_instance_color(i, it.c)

func _unit_box() -> BoxMesh:
	var b := BoxMesh.new()
	b.size = Vector3.ONE
	return b

func _segment(m: MeshInstance3D, a: Vector3, b: Vector3, thickness: float) -> void:
	var d := b - a
	m.position = (a + b) * 0.5
	m.scale = Vector3(thickness, d.length(), thickness)
	if d.length() > 0.001:
		m.quaternion = Quaternion(Vector3.UP, d.normalized())

func _fract(x: float) -> float:
	return x - floor(x)

func _ease3(k: float) -> float:
	var v := clampf(k, 0.0, 1.0)
	return v * v * (3.0 - 2.0 * v)

# ------------------------------------------------------------------ 天光 / 雾 / 后期
func _world() -> void:
	var sky := Sky.new()
	var pm := ProceduralSkyMaterial.new()
	pm.sky_top_color = ZENITH
	pm.sky_horizon_color = HORIZON
	pm.ground_horizon_color = MIST_COLOR
	pm.ground_bottom_color = Color(0.012, 0.020, 0.022)
	sky.sky_material = pm

	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = HEMI_SKY
	env.ambient_light_energy = 1.15
	env.fog_enabled = true
	env.fog_mode = Environment.FOG_MODE_EXPONENTIAL
	env.fog_light_color = FOG_COLOR
	env.fog_density = 0.0021
	env.fog_sky_affect = 0.35
	env.fog_height = 2.8          # 贴地雾，对应 LOOK.mistHeight / mistDensity
	env.fog_height_density = 0.0025
	env.glow_enabled = true
	env.glow_intensity = 0.62     # LOOK.bloom
	env.glow_bloom = 0.25
	env.glow_hdr_threshold = 0.75
	env.glow_blend_mode = Environment.GLOW_BLEND_MODE_SCREEN
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 1.0
	env.adjustment_enabled = true
	env.adjustment_contrast = 1.10
	env.adjustment_saturation = 1.06
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	var key := DirectionalLight3D.new()
	key.light_color = KEY_COLOR
	key.light_energy = 1.15
	key.position = Vector3(-0.35, 1.0, 0.45).normalized() * 100.0   # LOOK.keyDir
	key.shadow_enabled = true
	key.directional_shadow_max_distance = 260.0
	add_child(key)
	key.look_at(Vector3.ZERO)

# ------------------------------------------------------------------ 湿地（滚动平铺）
func _terrain() -> void:
	terrain = Node3D.new()
	add_child(terrain)
	_box(terrain, Vector3(0, -1.1, 0), Vector3(1600, 2, 900), _mat(Color(0.030, 0.042, 0.044), 0.32, 0.25))
	for b in range(3):
		var band := Node3D.new()
		band.position.x = (b - 1) * TILE
		terrain.add_child(band)
		_fill_band(band, 41 + b * 17)

func _fill_band(band: Node3D, seed: int) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = seed
	var puddles: Array = []
	var reeds: Array = []
	for i in range(54):
		var x := rng.randf_range(-TILE * 0.5, TILE * 0.5)
		var z := rng.randf_range(-95, 95)
		var w := rng.randf_range(4, 17)
		puddles.append(_item(Vector3(x, -0.08, z), Vector3(w, 0.05, w * rng.randf_range(0.4, 0.8)),
			Color(0.16, 0.26, 0.36)))
	for i in range(240):
		var x := rng.randf_range(-TILE * 0.5, TILE * 0.5)
		var z := rng.randf_range(-100, 100)
		if absf(z) < 25.0:
			z += 26.0 if z > 0.0 else -26.0
		var hh := rng.randf_range(0.9, 3.1)
		reeds.append(_item(Vector3(x, hh * 0.5, z), Vector3(1, hh, 1),
			Color(0.20, 0.26, 0.21).lerp(Color(0.38, 0.40, 0.28), rng.randf())))
	var cm := CylinderMesh.new()
	cm.top_radius = 0.055
	cm.bottom_radius = 0.10
	cm.height = 1.0
	_emit(band, puddles, _unit_box(), _mat(Color.WHITE, 0.08, 0.45, true))
	_emit(band, reeds, cm, _mat(Color.WHITE, 0.95, 0.0, true))

# ------------------------------------------------------------------ 楼体 / 底盘 / 屋顶
func _build_block() -> void:
	walker = Node3D.new()
	walker.name = "Walker"
	add_child(walker)

	var concrete := _mat(Color(0.34, 0.35, 0.33), 0.95)
	var dark := _mat(Color(0.075, 0.090, 0.105), 0.9)
	var steel := _mat(Color(0.17, 0.19, 0.21), 0.55, 0.55)
	var rust := _mat(Color(0.28, 0.17, 0.11), 0.9, 0.2)
	var glass := _mat(Color.WHITE, 0.25, 0.35, true)
	var lit := _glow_mat(AMBER, 3.4)

	# 基座与机械底盘（local y in [-CHASSIS_H, 0]）
	_box(walker, Vector3(0, Y0 - 0.35, 0), Vector3(BODY_LEN + 0.6, 0.7, 17.6), dark)
	_box(walker, Vector3(0, -CHASSIS_H * 0.5, 0), Vector3(BODY_LEN - 1.0, CHASSIS_H, 17.0), steel)
	var belly: Array = []
	for i in range(9):
		belly.append(_item(Vector3(-38.0 + i * 9.5, -CHASSIS_H - 0.05, 0),
			Vector3(5.0, 0.12, 15.0), Color(1.0, 0.55, 0.24)))
	_emit(walker, belly, _unit_box(), _glow_mat(Color(1.0, 0.42, 0.16), 2.4))

	var panels: Array = []
	var windows: Array = []
	var lights: Array = []
	var frames: Array = []
	var rails: Array = []
	var laundry: Array = []
	var cables: Array = []
	var roofs: Array = []
	var beacons: Array = []
	var stains: Array = []
	var wires: Array = []
	var vines: Array = []
	var dishes: Array = []

	var bays: Array[int] = [4, 5, 6, 5, 4]
	var floors: Array[int] = [6, 7, 5, 6, 7]
	var zf: Array[float] = [7.5, 7.9, 7.3, 7.9, 7.6]
	var zb: Array[float] = [7.8, 7.5, 7.9, 7.4, 7.8]
	var tint: Array[Color] = [Color(1.00, 0.985, 0.95), Color(0.95, 0.99, 0.985),
		Color(1.0, 1.0, 1.0), Color(1.03, 1.0, 0.94), Color(0.94, 0.97, 1.0)]
	var bw := (BODY_LEN - 4.0 * TW) / 24.0
	var rng := RandomNumberGenerator.new()
	rng.seed = 90210
	var x := -BODY_LEN * 0.5

	for s in range(5):
		var x0 := x
		var x1 := x + bays[s] * bw
		var n_f: int = floors[s]
		var roof_y := Y0 + float(n_f) * FLOOR_H
		var col := tint[s]
		# 混凝土芯（凹进的走廊后面那层暗墙）
		_box(walker, Vector3((x0 + x1) * 0.5, (Y0 + roof_y) * 0.5, 0),
			Vector3(x1 - x0, roof_y - Y0, BODY_DEPTH), dark)
		for side in [1.0, -1.0]:
			var raw: float = side
			var face_z: float = (zf[s] if raw > 0.0 else zb[s])
			var z: float = raw * face_z
			for i in range(bays[s]):
				var u := x0 + (float(i) + 0.5) * bw
				var typ := rng.randf()
				for f in range(n_f):
					var y := Y0 + (float(f) + 0.5) * FLOOR_H
					var shade: Color = Color(0.37, 0.38, 0.35) * col * rng.randf_range(0.82, 1.12)
					panels.append(_item(Vector3(u, y, z), Vector3(bw - 0.10, FLOOR_H - 0.10, 0.16), shade))
					# 窗 / 双窗 / 凹廊
					var wc := Color(0.055, 0.085, 0.135) * rng.randf_range(0.8, 1.4)
					var wy := y + 0.10
					var wx := u
					var ws := Vector3(1.45, 1.75, 0.10)
					if typ > 0.82:
						ws = Vector3(bw - 0.55, 1.75, 0.10)
					if typ < 0.20:
						wc = Color(0.035, 0.045, 0.055)     # 凹廊，暗口
					var p := Vector3(wx, wy, z + side * 0.10)
					if rng.randf() < 0.22:
						var warm := Color(1.0, rng.randf_range(0.335, 0.43), rng.randf_range(0.10, 0.16))
						lights.append(_item(p, ws, warm))
					else:
						windows.append(_item(p, ws, wc))
					# 窗框：上下横 + 左右竖
					var fr: Color = Color(0.47, 0.48, 0.44) * col
					frames.append(_item(Vector3(wx, wy + ws.y * 0.5, z + side * 0.17),
						Vector3(ws.x + 0.22, 0.10, 0.09), fr))
					frames.append(_item(Vector3(wx, wy - ws.y * 0.5, z + side * 0.17),
						Vector3(ws.x + 0.22, 0.10, 0.09), fr))
					frames.append(_item(Vector3(wx - ws.x * 0.5, wy, z + side * 0.17),
						Vector3(0.10, ws.y, 0.09), fr))
					frames.append(_item(Vector3(wx + ws.x * 0.5, wy, z + side * 0.17),
						Vector3(0.10, ws.y, 0.09), fr))
					# 阳台 / 栏杆（约 1/3 的单元）
					if typ > 0.34 and typ < 0.68:
						rails.append(_item(Vector3(u, y - 0.95, z + side * 0.65),
							Vector3(bw - 0.25, 0.12, 1.25), Color(0.30, 0.24, 0.19)))
						rails.append(_item(Vector3(u, y - 0.45, z + side * 1.22),
							Vector3(bw - 0.25, 1.05, 0.09), Color(0.26, 0.29, 0.27)))
						if rng.randf() < 0.35:
							var cloths := [Color(0.80, 0.79, 0.75), Color(0.49, 0.13, 0.12),
								Color(0.20, 0.28, 0.43), Color(0.61, 0.49, 0.19), Color(0.63, 0.65, 0.63)]
							var cloth: Color = cloths[rng.randi() % 5]
							laundry.append(_item(Vector3(u + rng.randf_range(-0.7, 0.7), y - 0.15,
								z + side * 1.30), Vector3(0.75, 1.15, 0.04), cloth))
				# 沿楼层线的燃气管与电缆束
				var gy := Y0 + FLOOR_H - 0.22
				cables.append(_item(Vector3((x0 + x1) * 0.5, gy, z + side * 0.20),
					Vector3(x1 - x0 - 0.4, 0.09, 0.09), Color(0.42, 0.36, 0.11)))
				for k in range(3):
					var cy := Y0 + float(1 + k * 2) * FLOOR_H
					if cy < roof_y:
						cables.append(_item(Vector3((x0 + x1) * 0.5, cy, z + side * 0.22),
							Vector3(x1 - x0 - 0.5, 0.025, 0.025), Color(0.05, 0.05, 0.055)))
			# 污渍贴花：沿立面流挂的水痕 / 锈斑（building.js addDecal / makeStains）
			for j in range(7):
				var du := rng.randf_range(x0 + 0.4, x1 - 1.2)
				var dy := rng.randf_range(Y0 + 0.4, roof_y - 1.0)
				var dh := rng.randf_range(0.8, 4.2)
				stains.append(_item(Vector3(du, dy - dh * 0.5, z + side * 0.19),
					Vector3(rng.randf_range(0.7, 2.6), dh, 0.02),
					Color(0.12, 0.11, 0.10) if rng.randf() < 0.65 else Color(0.24, 0.13, 0.07)))
			# 长垂挂电缆：悬链线用 6 段细杆近似（building.js catenary）
			for j in range(5):
				var a := Vector3(rng.randf_range(x0, x1 - 5.0), Y0 + rng.randf_range(1.0, float(n_f)) * FLOOR_H,
					z + side * 0.26)
				var b := Vector3(a.x + rng.randf_range(3.0, 11.0), a.y + rng.randf_range(-0.5, 0.5), a.z)
				var sag := rng.randf_range(0.3, 1.5)
				var prev := a
				for q in range(6):
					var f0 := float(q + 1) / 6.0
					var nxt := a.lerp(b, f0) + Vector3(0, -sag * sin(PI * f0), 0)
					var dv := nxt - prev
					wires.append(_item((prev + nxt) * 0.5, Vector3(0.028, dv.length(), 0.028),
						Color(0.05, 0.05, 0.055), Quaternion(Vector3.UP, dv.normalized())))
					prev = nxt
			# 屋檐藤蔓
			for j in range(5):
				var vl := rng.randf_range(0.5, 2.4)
				vines.append(_item(Vector3(rng.randf_range(x0 + 0.3, x1 - 0.3), roof_y - vl * 0.5,
					z + side * 0.30), Vector3(1, vl, 1), Color(0.10, 0.16, 0.09)))
			if rng.randf() < 0.6:
				var dq := Quaternion(Vector3.UP, Vector3(0, 0, side))
				dishes.append(_item(Vector3(rng.randf_range(x0 + 1, x1 - 1), roof_y - 2.0,
					z + side * 0.6), Vector3(0.55, 0.06, 0.55), Color(0.42, 0.42, 0.40), dq))
			# 女儿墙 / 屋顶杂物
			roofs.append(_item(Vector3((x0 + x1) * 0.5, roof_y + 0.45, z),
				Vector3(x1 - x0, 0.9, 0.35), Color(0.38, 0.39, 0.36) * col))
		roofs.append(_item(Vector3((x0 + x1) * 0.5, roof_y + 0.15, 0),
			Vector3(x1 - x0, 0.30, BODY_DEPTH + 0.6), concrete.albedo_color))
		for k in range(3):
			if rng.randf() < 0.7:
				roofs.append(_item(Vector3(x0 + rng.randf_range(1.0, x1 - x0 - 1.0),
					roof_y + 0.8, rng.randf_range(-5, 5)),
					Vector3(rng.randf_range(1.2, 2.8), rng.randf_range(1.0, 2.2), rng.randf_range(1.0, 2.4)),
					Color(0.30, 0.22, 0.16)))
		if s == 1 or s == 3:
			beacons.append(_item(Vector3(x1 - 1.0, roof_y + 1.4, 0), Vector3(0.35, 0.35, 0.35), Color.RED))
		x = x1
		if s < 4:
			# 楼梯塔：比相邻两段高一层
			var tf := maxi(floors[s], floors[s + 1]) + 1
			var ty := Y0 + float(tf) * FLOOR_H
			_box(walker, Vector3(x + TW * 0.5, (Y0 + ty) * 0.5, 0),
				Vector3(TW, ty - Y0, 16.5), dark)
			for f in range(tf):
				for side in [1.0, -1.0]:
					var tz: float = side * (8.5 if side > 0.0 else 8.05)
					panels.append(_item(Vector3(x + TW * 0.5, Y0 + (float(f) + 0.5) * FLOOR_H, tz),
						Vector3(TW - 0.12, FLOOR_H - 0.12, 0.16), Color(0.40, 0.42, 0.42)))
					windows.append(_item(Vector3(x + TW * 0.5, Y0 + (float(f) + 0.5) * FLOOR_H + 0.1, tz + side * 0.10),
						Vector3(0.85, 1.8, 0.10), Color(0.045, 0.06, 0.09)))
			roofs.append(_item(Vector3(x + TW * 0.5, ty + 0.5, 0),
				Vector3(TW + 0.4, 1.0, 17.0), Color(0.34, 0.35, 0.33)))
			x += TW

	_emit(walker, panels, _unit_box(), _mat(Color.WHITE, 0.95, 0.0, true))
	_emit(walker, windows, _unit_box(), glass)
	_emit(walker, lights, _unit_box(), lit)
	_emit(walker, frames, _unit_box(), _mat(Color.WHITE, 0.9, 0.0, true))
	_emit(walker, rails, _unit_box(), _mat(Color.WHITE, 0.85, 0.1, true))
	_emit(walker, laundry, _unit_box(), _mat(Color.WHITE, 0.95, 0.0, true))
	_emit(walker, cables, _unit_box(), _mat(Color.WHITE, 0.7, 0.4, true))
	_emit(walker, roofs, _unit_box(), _mat(Color.WHITE, 0.95, 0.0, true))
	_emit(walker, beacons, _unit_box(), _glow_mat(Color(1.0, 0.12, 0.08), 2.4))
	_emit(walker, stains, _unit_box(), _mat(Color.WHITE, 1.0, 0.0, true))
	_emit(walker, wires, _unit_box(), _mat(Color.WHITE, 0.8, 0.2, true))
	var vine_mesh := CylinderMesh.new()
	vine_mesh.top_radius = 0.02
	vine_mesh.bottom_radius = 0.05
	vine_mesh.height = 1.0
	_emit(walker, vines, vine_mesh, _mat(Color.WHITE, 0.95, 0.0, true))
	var dish_mesh := CylinderMesh.new()
	dish_mesh.top_radius = 1.0
	dish_mesh.bottom_radius = 1.0
	dish_mesh.height = 1.0
	_emit(walker, dishes, dish_mesh, _mat(Color.WHITE, 0.7, 0.35, true))

	# 屋顶天线与水箱
	var ant := rust
	_cyl(walker, Vector3(-28, Y0 + 7.0 * FLOOR_H + 3.0, -3), 0.09, 6.0, ant)
	_cyl(walker, Vector3(21, Y0 + 6.0 * FLOOR_H + 4.2, 4), 0.07, 8.0, ant)
	_box(walker, Vector3(-6, Y0 + 5.0 * FLOOR_H + 1.6, -2), Vector3(3.4, 2.6, 3.0), rust)

# ------------------------------------------------------------------ 八条腿
func _legs() -> void:
	var steel := _mat(Color(0.17, 0.19, 0.21), 0.55, 0.55)
	var joint := _mat(Color(0.34, 0.24, 0.15), 0.7, 0.3)
	var rod := _mat(Color(0.42, 0.44, 0.46), 0.35, 0.8)
	for i in range(8):
		var side := 1.0 if i < 4 else -1.0
		var k := i % 4
		var group := (k + (0 if side > 0.0 else 1)) % 2
		var ph := _fract(float(group) * 0.5 + float(k) * 0.035 + (0.02 if side < 0.0 else 0.0))
		var hip := Vector3(LEG_X[k], HIP_Y, side * HIP_Z)
		var upper := _cyl(walker, Vector3.ZERO, 1.0, 1.0, steel)
		var lower := _cyl(walker, Vector3.ZERO, 1.0, 1.0, steel)
		var piston := _cyl(walker, Vector3.ZERO, 1.0, 1.0, rod)
		var knee := MeshInstance3D.new()
		var sm := SphereMesh.new()
		sm.radius = 1.0
		sm.height = 2.0
		knee.mesh = sm
		knee.material_override = joint
		walker.add_child(knee)
		var foot := _box(walker, Vector3.ZERO, Vector3(3.6, 0.55, 2.0), steel)
		leg_parts.append({"i": i, "side": side, "k": k, "phase": ph, "hip": hip,
			"upper": upper, "lower": lower, "piston": piston, "knee": knee, "foot": foot})

func _foot_x(l: Dictionary, u: float) -> float:
	var k: int = l.k
	var home: float = LEG_X[k] + 1.5 + (5.0 if LEG_X[k] > 0.0 else -5.0) * (1.0 if absf(LEG_X[k]) > 20.0 else 0.44)
	if u < DUTY:
		return home + STRIDE * (0.5 - u / DUTY)
	var s := (u - DUTY) / (1.0 - DUTY)
	return home + STRIDE * (-0.5 + _ease3(s))

func _foot_lift(u: float) -> float:
	if u < DUTY:
		return 0.0
	var s := (u - DUTY) / (1.0 - DUTY)
	var up := minf(1.0, s / 0.38)
	var dn := maxf(0.0, (s - 0.62) / 0.38)
	var rise := 1.0 - (1.0 - up) * (1.0 - up)
	var fall := dn * dn * dn
	return maxf(0.0, LIFT * (rise - fall))

func _solve_knee(hip: Vector3, foot: Vector3, pole: Vector3) -> Vector3:
	var axis := foot - hip
	var d := axis.length()
	if d < 0.001:
		return hip
	var dc := clampf(d, absf(THIGH - SHIN) * 1.001 + 0.001, (THIGH + SHIN) * 0.999)
	var n := axis / d
	var a := (THIGH * THIGH - SHIN * SHIN + dc * dc) / (2.0 * dc)
	var hh := sqrt(maxf(0.0, THIGH * THIGH - a * a))
	var p := pole - n * pole.dot(n)
	if p.length() < 0.001:
		p = Vector3.FORWARD
	return hip + n * a + p.normalized() * hh

func _body_pose() -> Dictionary:
	var ph2 := 2.0 * t / GAIT_T
	var age := _fract(ph2) * (GAIT_T * 0.5)
	return {
		"y": RIDE_H - 0.34 * cos(TAU * (ph2 - 0.13)) + 0.07 * exp(-age * 2.6) * sin(age * 15.0),
		"surge": 0.35 * sin(TAU * (ph2 - 0.3)),
		"z": 0.28 * sin(TAU * (t / GAIT_T) + 0.4),
		"roll": 0.013 * sin(TAU * (t / GAIT_T) - 0.5),
		"yaw": 0.004 * sin(TAU * (t / GAIT_T) + 2.0),
		"pitch": 0.006 * sin(TAU * ph2 + 1.0),
	}

func _pose_legs(pose: Dictionary) -> void:
	for l in leg_parts:
		var u := _fract(t / GAIT_T + l.phase)
		var hip: Vector3 = l.hip
		var foot := Vector3(_foot_x(l, u) - pose.surge,
			ANKLE_H + _foot_lift(u) - pose.y - pose.z * 0.0, l.side * FOOT_Z)
		var knee := _solve_knee(hip, foot, Vector3.UP)
		_segment(l.upper, hip, knee, 0.72)
		_segment(l.lower, knee, foot, 0.52)
		_segment(l.piston, hip + Vector3(0, 1.1, 0), knee.lerp(hip, 0.45), 0.20)
		l.knee.position = knee
		l.knee.scale = Vector3(0.95, 0.95, 0.95)
		l.foot.position = foot + Vector3(0, -0.45, 0)

# ------------------------------------------------------------------ shots.js 分镜
const TIMELINE := [
	{"n": "f_open", "s": 0.0, "e": 5.5},
	{"n": "f_side", "s": 5.5, "e": 11.0},
	{"n": "f_hero", "s": 11.0, "e": 16.5},
	{"n": "f_foot", "s": 16.5, "e": 20.5},
	{"n": "f_belly", "s": 20.5, "e": 26.0},
	{"n": "f_life", "s": 26.0, "e": 31.5},
	{"n": "f_knee", "s": 31.5, "e": 35.5},
	{"n": "f_puddle", "s": 35.5, "e": 40.5},
	{"n": "f_away", "s": 40.5, "e": 45.0},
]

func _lerp3(a: Vector3, b: Vector3, k: float) -> Vector3:
	return a.lerp(b, k)

func _eval_shot(ct: float) -> Dictionary:
	var seg: Dictionary = TIMELINE[TIMELINE.size() - 1]
	for g in TIMELINE:
		var gg: Dictionary = g
		if ct >= float(gg.s) and ct < float(gg.e):
			seg = gg
			break
	var tl: float = ct - float(seg.s)
	var P := SPEED * ct
	var k := 0.0
	var e := 0.0
	var p := Vector3.ZERO
	var tg := Vector3.ZERO
	var fov := 44.0
	var shake := 1.0
	var fade := 1.0
	var letterbox := 0.0
	var world := false
	match String(seg.n):
		"f_open":
			k = _ease3(tl / 5.5)
			p = Vector3(150.0 - 2.0 * k, 0.40 + 0.35 * k, 50.0)
			tg = Vector3(P + 22.0, 13.0 + 5.0 * k, 2.0)
			fov = 31.0 - 2.5 * k
			shake = 1.7
			fade = _ease3(tl / 1.3)
			world = true
		"f_side":
			k = tl / 5.5
			p = Vector3(lerpf(-14.0, 6.0, k), 4.2, lerpf(158.0, 146.0, k))
			tg = Vector3(lerpf(-5.0, 2.0, k), 18.2, 0)
			fov = 29.0
			shake = 0.6
		"f_hero":
			k = tl / 5.5
			p = Vector3(lerpf(-84.0, -70.0, k), lerpf(1.7, 2.4, k), lerpf(60.0, 50.0, k))
			tg = Vector3(lerpf(-8.0, 2.0, k), lerpf(18.5, 20.5, k), 0)
			fov = lerpf(42.0, 46.0, k)
			shake = 1.2
		"f_foot":
			k = _ease3(tl / 4.0)
			p = Vector3(86.7 - 1.2 * k, 0.5 + 0.1 * k, 34.0)
			tg = Vector3(lerpf(72.2, 68.2, k), lerpf(8.5, 12.0, k), lerpf(20.0, 13.0, k))
			fov = 56.0
			shake = 2.4
			world = true
		"f_belly":
			k = tl / 5.5
			p = Vector3(SPEED * 23.2 + 14.0, 1.25, 1.5)
			tg = Vector3(P - 14.0 + 8.0 * k, 17.0, lerpf(-1.5, 1.0, k))
			fov = 60.0
			shake = 1.5
			world = true
		"f_life":
			k = tl / 5.5
			e = _ease3(k)
			p = Vector3(lerpf(-27.0, -15.0, k), lerpf(21.0, 30.0, e), lerpf(21.5, 19.5, k))
			tg = Vector3(lerpf(-22.0, -11.0, k), lerpf(22.0, 29.5, e), 7.5)
			fov = 33.0
			shake = 0.35
		"f_knee":
			k = tl / 4.0
			p = Vector3(lerpf(-36.0, -32.0, k), lerpf(9.5, 12.0, k), lerpf(46.0, 42.0, k))
			tg = Vector3(-15.0, lerpf(11.5, 13.5, k), 21.0)
			fov = 40.0
			shake = 1.2
		"f_puddle":
			k = tl / 5.0
			p = Vector3(136.6 - 1.2 * k, 1.25 + 0.25 * k, 43.8)
			tg = Vector3(lerpf(104.0, 112.0, k), lerpf(8.5, 10.5, k), 0)
			fov = 56.0
			shake = 1.4
			world = true
		"f_away":
			k = tl / 4.5
			e = _ease3(k)
			p = Vector3(SPEED * 40.5 - 84.0 - 8.0 * k, 5.0 + 24.0 * e, -36.0 + 4.0 * k)
			tg = Vector3(P - 6.0, 18.5 + 3.0 * e, 0)
			fov = 36.0
			shake = 0.8
			fade = 1.0 - _ease3((tl - 2.9) / 1.55)
			world = true
	# shots.js 的非 world 镜头定义在 path frame；world 镜头要减去 P(t) 才是本机坐标。
	if world:
		p.x -= P
		tg.x -= P
	return {"name": String(seg.n), "pos": p, "tgt": tg, "fov": fov,
		"shake": shake, "fade": fade, "letterbox": letterbox}

# ------------------------------------------------------------------ post.js 全屏后期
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
	+ "float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\n" \
	+ "void fragment(){\n" \
	+ " vec2 uv=SCREEN_UV; vec2 c=uv-0.5; float r2=dot(c,c);\n" \
	+ " vec2 off=c*r2*u_chroma*8.0; vec3 col;\n" \
	+ " col.r=texture(screen_tex,uv+off).r; col.g=texture(screen_tex,uv).g; col.b=texture(screen_tex,uv-off).b;\n" \
	+ " for(int i=0;i<9;i++){ if(i>=u_halon) break;\n" \
	+ "  vec2 d=(uv-u_halo[i].xy)*vec2(u_res.x/max(u_res.y,1.0),1.0);\n" \
	+ "  float q=dot(d,d)/max(u_halo[i].z*u_halo[i].z,0.0001);\n" \
	+ "  col+=u_halocol[i]*u_halo[i].w/(1.0+q*q); }\n" \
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
	layer.layer = -1              # 压在 3D 之上、HUD 之下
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
	post_mat.set_shader_parameter("u_vignette", 0.30)
	post_mat.set_shader_parameter("u_grain", 0.024)
	post_mat.set_shader_parameter("u_chroma", 0.0006)
	post_mat.set_shader_parameter("u_halon", 0)
	var hv := PackedVector4Array(); hv.resize(9)
	var hc := PackedVector3Array(); hc.resize(9)
	post_mat.set_shader_parameter("u_halo", hv)
	post_mat.set_shader_parameter("u_halocol", hc)
	# main.js addGlow：三段立面各两只暖灯 + 腹部一只，共 9 个体积光晕源
	for k in range(-1, 2):
		for zz in [10.0, -10.0]:
			halos.append({"p": Vector3(float(k) * 28.0, 9.0, zz), "r": 7.0,
				"c": Color(1.0, 0.55, 0.22)})
		halos.append({"p": Vector3(float(k) * 28.0, -4.0, 0.0), "r": 5.0,
			"c": Color(0.8, 0.42, 0.16)})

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
		var lp: Vector3 = hh.p
		var wp := walker.to_global(lp)
		if not cam.is_position_in_frustum(wp):
			continue
		var sp := cam.unproject_position(wp)
		var d := cam.position.distance_to(wp)
		var rad := clampf(float(hh.r) / maxf(d, 1.0)
			/ maxf(2.0 * tan(deg_to_rad(cam.fov) * 0.5), 0.01), 0.03, 0.65)
		hv[n] = Vector4(sp.x / vp.x, sp.y / vp.y, rad, 0.11 * exp(-0.0032 * d))
		var cc: Color = hh.c
		hc[n] = Vector3(cc.r, cc.g, cc.b)
		n += 1
	post_mat.set_shader_parameter("u_halon", n)
	post_mat.set_shader_parameter("u_halo", hv)
	post_mat.set_shader_parameter("u_halocol", hc)
	post_mat.set_shader_parameter("u_frame", float(frame))

# ------------------------------------------------------------------ 镜头 / HUD
func _camera_and_hud() -> void:
	cam = Camera3D.new()
	cam.fov = 44.0
	cam.far = 1200.0
	add_child(cam)
	_post()
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(18, 18)
	hud.add_theme_font_size_override("font_size", 26)
	hud.add_theme_color_override("font_color", Color(0.90, 0.94, 1.0))
	layer.add_child(hud)
	shot_btn = Button.new()
	shot_btn.add_theme_font_size_override("font_size", 22)
	var vp := get_viewport().get_visible_rect().size
	shot_btn.position = Vector2(18, vp.y - 78)
	shot_btn.size = Vector2(320, 56)
	shot_btn.pressed.connect(_toggle_film)
	layer.add_child(shot_btn)
	_sync_btn()
	_apply_camera()

func _sync_btn() -> void:
	if shot_btn != null:
		shot_btn.text = "镜头：电影（点切自由）" if film else "镜头：自由（点回电影）"

func _toggle_film() -> void:
	film = not film
	_sync_btn()

func _free_camera() -> void:
	if film:
		film = false
		_sync_btn()

func _target() -> Vector3:
	return Vector3(-2.0, 21.0, 0.0)

func _drift(p: Vector3, tg: Vector3) -> Vector3:
	# main.js 的 ~0.12° 手持漂移，幅度按镜头到目标距离缩放，作用在 lookAt 目标上
	var hd := p.distance_to(tg) * 0.0021
	var hx := (sin(t * 0.83 + 1.3) + 0.5 * sin(t * 2.17 + 0.4)) * hd
	var hy := (sin(t * 1.07 + 2.9) + 0.5 * sin(t * 2.63 + 1.7)) * hd * 0.7
	return Vector3(hx, hy, hx * 0.6)

func _footfall(pos: Vector3) -> Vector3:
	# gait.shake：近镜头的落地冲击（三轴）
	var sx := 0.0
	var sy := 0.0
	for l in leg_parts:
		var u := _fract(t / GAIT_T + l.phase)
		var a := u * GAIT_T
		if a > 2.5:
			continue
		var d := Vector2(_foot_x(l, u) - pos.x, float(l.side) * FOOT_Z - pos.z).length()
		var amp := 0.16 / (1.0 + d / 14.0) * exp(-a * 2.8)
		sy += amp * sin(a * 34.0 + float(l.i))
		sx += amp * 0.5 * sin(a * 27.0 + float(l.i) * 2.1)
	return Vector3(sx, sy, sx * 0.6)

func _apply_camera() -> void:
	if film:
		var sh := _eval_shot(fmod(t, DURATION))
		shot_name = String(sh.name)
		cam.fov = float(sh.fov)
		var p: Vector3 = sh.pos
		var tg: Vector3 = sh.tgt
		var shk := _footfall(p) * float(sh.shake)
		var dr := _drift(p, tg)
		cam.position = p + shk
		cam.position.y = maxf(cam.position.y, 0.15)
		cam.look_at(tg + dr + Vector3(0, shk.y * 0.5, 0))
		if post_mat != null:
			post_mat.set_shader_parameter("u_fade", float(sh.fade))
			post_mat.set_shader_parameter("u_letterbox", float(sh.letterbox))
	else:
		cam.fov = 44.0
		var d := Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch))
		var tgt := _target()
		cam.position = tgt + d * dist
		cam.look_at(tgt)
		if post_mat != null:
			post_mat.set_shader_parameter("u_fade", 1.0)
			post_mat.set_shader_parameter("u_letterbox", 0.0)

# ------------------------------------------------------------------ 生命周期
func _ready() -> void:
	_world()
	_terrain()
	_build_block()
	_legs()
	_camera_and_hud()
	var pose := _body_pose()
	_pose_legs(pose)
	walker.position = Vector3(pose.surge, pose.y, pose.z)
	fps_t0 = Time.get_ticks_msec()
	print("[walking-block-vulkan] ready bays=24 legs=8 speed=%.2f" % SPEED)

func _process(delta: float) -> void:
	if walking:
		t += delta
	var pose := _body_pose()
	walker.position = Vector3(pose.surge, pose.y, pose.z)
	walker.rotation = Vector3(pose.roll, pose.yaw, pose.pitch)
	terrain.position.x = -fmod(SPEED * t, TILE)
	_pose_legs(pose)
	_apply_camera()
	_update_halos()
	frame += 1
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
	if hud != null:
		hud.text = "行走的楼 · Vulkan · %.0f fps · %s\n拖动转视角 · 双指缩放 · 轻点%s" % [
			fps, ("电影 " + shot_name) if film else "自由镜头", "暂停" if walking else "继续"]

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var st := event as InputEventScreenTouch
		if st.pressed:
			touches[st.index] = st.position
			drag_amount = 0.0
		else:
			if touches.size() == 1 and drag_amount < 10.0:
				walking = not walking
			touches.erase(st.index)
	elif event is InputEventScreenDrag:
		var sd := event as InputEventScreenDrag
		_free_camera()
		drag_amount += sd.relative.length()
		if touches.size() < 2:
			yaw -= sd.relative.x * 0.006
			pitch = clampf(pitch + sd.relative.y * 0.005, -0.45, 1.2)
	elif event is InputEventMouseMotion:
		if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			var mm := event as InputEventMouseMotion
			_free_camera()
			yaw -= mm.relative.x * 0.006
			pitch = clampf(pitch + mm.relative.y * 0.005, -0.45, 1.2)
	elif event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		if mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_UP:
			_free_camera()
			dist = clampf(dist - 5.0, 28.0, 260.0)
		if mb.pressed and mb.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			_free_camera()
			dist = clampf(dist + 5.0, 28.0, 260.0)
	elif event is InputEventMagnifyGesture:
		var mg := event as InputEventMagnifyGesture
		_free_camera()
		dist = clampf(dist / mg.factor, 28.0, 260.0)
