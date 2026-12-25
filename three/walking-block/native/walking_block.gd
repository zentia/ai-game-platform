extends Node3D
"""行走的楼 · Godot 原生复刻（程序化几何 + 八足步态 + 自由视角）。

上游 three.js 版在手机上约 7fps；这里把重复的窗、栏杆、芦苇、水洼都压成
MultiMesh，八条机械腿用两根圆柱逐帧摆位，蓝暮雾用 Environment 原生雾。
"""

const LEG_COUNT := 8
const WALK_SPEED := 1.25

var cam: Camera3D
var hud: Label
var building: Node3D
var legs: Array = []
var yaw: float = -0.75
var pitch: float = 0.28
var dist: float = 78.0
var touches: Dictionary = {}
var phase: float = 0.0
var walking: bool = true
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0
var drag_amount: float = 0.0

func _mat(c: Color, rough: float = 0.8, metal: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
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

func _multi(parent: Node, mesh: Mesh, mat: Material, count: int, colors: bool = false) -> MultiMeshInstance3D:
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	if colors:
		multi.use_colors = true
	multi.instance_count = count
	mm.multimesh = multi
	mm.material_override = mat
	parent.add_child(mm)
	return mm

func _world() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.20, 0.30, 0.46)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.34, 0.45, 0.66)
	env.ambient_light_energy = 0.85
	env.fog_enabled = true
	env.fog_light_color = Color(0.30, 0.42, 0.62)
	env.fog_density = 0.0065
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	var sun := DirectionalLight3D.new()
	sun.light_color = Color(0.72, 0.80, 1.0)
	sun.light_energy = 1.2
	sun.rotation_degrees = Vector3(-28, -55, 0)
	add_child(sun)

func _marsh(wet: Material, reed: Material, water: Material) -> void:
	_box(self, Vector3(0, -1.2, 0), Vector3(420, 2, 420), wet)
	# 水洼：一次提交的扁盒子
	var puddles := _multi(self, BoxMesh.new(), water, 46)
	puddles.multimesh.mesh.size = Vector3(1, 1, 1)
	var rng := RandomNumberGenerator.new()
	rng.seed = 41
	for i in range(46):
		var x := rng.randf_range(-150, 150)
		var z := rng.randf_range(-150, 150)
		var w := rng.randf_range(5, 18)
		puddles.multimesh.set_instance_transform(i,
			Transform3D(Basis.IDENTITY.scaled(Vector3(w, 0.06, w * 0.6)), Vector3(x, -0.14, z)))
	# 芦苇：细圆柱 MultiMesh
	var cm := CylinderMesh.new()
	cm.top_radius = 0.10
	cm.bottom_radius = 0.16
	cm.height = 1.0
	var reeds := _multi(self, cm, reed, 320)
	for i in range(320):
		var x := rng.randf_range(-130, 130)
		var z := rng.randf_range(-130, 130)
		if abs(x) < 22 and abs(z) < 26:
			x += 30.0 if x > 0 else -30.0
		var h := rng.randf_range(1.4, 3.6)
		reeds.multimesh.set_instance_transform(i,
			Transform3D(Basis.IDENTITY.scaled(Vector3(1, h, 1)), Vector3(x, h * 0.5, z)))

func _building() -> void:
	building = Node3D.new()
	building.name = "Building"
	building.position = Vector3(0, 8.5, 0)
	add_child(building)
	var concrete := _mat(Color(0.55, 0.53, 0.48))
	var dark := _mat(Color(0.16, 0.19, 0.24))
	var rust := _mat(Color(0.36, 0.24, 0.19), 0.9, 0.2)
	var glass := _mat(Color(0.10, 0.16, 0.26), 0.25, 0.35)
	glass.vertex_color_use_as_albedo = true
	_box(building, Vector3(0, 0, 0), Vector3(17, 13, 34), concrete)
	_box(building, Vector3(0, 6.9, 0), Vector3(18.4, 0.9, 35), rust)
	_box(building, Vector3(0, -6.6, 0), Vector3(18.6, 0.6, 35), dark)
	# 窗：5 层 × 9 列 × 前后两面 = 90，MultiMesh 一次提交
	var bm := BoxMesh.new()
	bm.size = Vector3(1.6, 1.7, 0.14)
	var win := _multi(building, bm, glass, 90, true)
	var rng := RandomNumberGenerator.new()
	rng.seed = 9
	var k := 0
	for side in [-1.0, 1.0]:
		for f in range(5):
			for c in range(9):
				var p := Vector3(-7.0 + c * 1.75, -4.6 + f * 2.45, side * 17.08)
				win.multimesh.set_instance_transform(k, Transform3D(Basis.IDENTITY, p))
				var lit := rng.randf() < 0.22
				win.multimesh.set_instance_color(k, Color(1.0, 0.78, 0.44) if lit else Color(0.35, 0.48, 0.68))
				k += 1
	# 阳台与管线
	var rail := _multi(building, BoxMesh.new(), rust, 30)
	rail.multimesh.mesh.size = Vector3(3.0, 0.14, 1.3)
	for f in range(5):
		for c in range(3):
			var i := f * 3 + c
			rail.multimesh.set_instance_transform(i,
				Transform3D(Basis.IDENTITY, Vector3(-5.6 + c * 5.6, -3.8 + f * 2.45, 17.8)))
			rail.multimesh.set_instance_transform(15 + i,
				Transform3D(Basis.IDENTITY, Vector3(-5.6 + c * 5.6, -3.8 + f * 2.45, -17.8)))
	# 屋顶水箱与天线
	_box(building, Vector3(4.5, 8.4, -8), Vector3(3, 2.4, 3), rust)
	_cyl(building, Vector3(-5, 9.6, 6), 0.12, 5.0, rust)

func _segment(m: MeshInstance3D, a: Vector3, b: Vector3, thickness: float) -> void:
	var d := b - a
	m.position = (a + b) * 0.5
	m.scale = Vector3(thickness, d.length(), thickness)
	if d.length() > 0.001:
		m.quaternion = Quaternion(Vector3.UP, d.normalized())

func _legs() -> void:
	var steel := _mat(Color(0.30, 0.31, 0.34), 0.55, 0.55)
	var joint := _mat(Color(0.52, 0.38, 0.24), 0.7, 0.3)
	for i in range(LEG_COUNT):
		var side := -1.0 if i < 4 else 1.0
		var idx := i % 4
		var hip := Vector3(side * 9.2, 6.4, -12.6 + idx * 8.4)
		var cm := CylinderMesh.new()
		cm.top_radius = 1.0
		cm.bottom_radius = 1.0
		cm.height = 1.0
		var upper := MeshInstance3D.new()
		upper.mesh = cm
		upper.material_override = steel
		add_child(upper)
		var lower := MeshInstance3D.new()
		lower.mesh = cm
		lower.material_override = steel
		add_child(lower)
		var foot := MeshInstance3D.new()
		var sm := SphereMesh.new()
		sm.radius = 0.75
		sm.height = 0.6
		foot.mesh = sm
		foot.material_override = joint
		add_child(foot)
		legs.append({"hip": hip, "side": side, "upper": upper, "lower": lower, "foot": foot, "i": i})

func _pose_legs() -> void:
	for l in legs:
		var i: int = l.i
		var hip: Vector3 = l.hip
		var side: float = l.side
		var t := phase + float(i % 4) * PI * 0.5 + (0.0 if side < 0.0 else PI)
		var swing := sin(t)
		var lift := maxf(0.0, cos(t)) * 2.6
		var foot := Vector3(hip.x + side * 5.2, -0.2 + lift, hip.z + swing * 3.6)
		var knee := (hip + foot) * 0.5 + Vector3(side * 2.4, 1.4, 0.0)
		_segment(l.upper, hip, knee, 0.62)
		_segment(l.lower, knee, foot, 0.44)
		l.foot.position = foot

func _camera_and_hud() -> void:
	cam = Camera3D.new()
	cam.fov = 58.0
	cam.far = 700.0
	add_child(cam)
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(18, 18)
	hud.add_theme_font_size_override("font_size", 26)
	hud.add_theme_color_override("font_color", Color(0.90, 0.94, 1.0))
	layer.add_child(hud)
	_update_cam()

func _update_cam() -> void:
	var d := Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch))
	cam.position = Vector3(0, 8.0, 0) + d * dist
	cam.look_at(Vector3(0, 8.0, 0))

func _ready() -> void:
	_world()
	_marsh(_mat(Color(0.16, 0.20, 0.22)), _mat(Color(0.30, 0.36, 0.30)),
		_mat(Color(0.22, 0.34, 0.46), 0.12, 0.35))
	_building()
	_legs()
	_camera_and_hud()
	_pose_legs()
	fps_t0 = Time.get_ticks_msec()
	print("[walking-block-vulkan] ready")

func _process(delta: float) -> void:
	if walking:
		phase += delta * WALK_SPEED
	_pose_legs()
	building.position.y = 8.5 + sin(phase * 2.0) * 0.18
	frame += 1
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
	if hud != null:
		hud.text = "行走的楼 · Vulkan · %.0f fps\n拖动转视角 · 双指缩放 · 轻点%s" % [fps, "暂停" if walking else "继续"]

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed:
			touches[t.index] = t.position
			drag_amount = 0.0
		else:
			if touches.size() == 1 and drag_amount < 10.0:
				walking = not walking
			touches.erase(t.index)
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		drag_amount += d.relative.length()
		if touches.size() < 2:
			yaw -= d.relative.x * 0.006
			pitch = clampf(pitch + d.relative.y * 0.005, -0.12, 1.2)
		_update_cam()
	elif event is InputEventMouseMotion:
		if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			var m := event as InputEventMouseMotion
			yaw -= m.relative.x * 0.006
			pitch = clampf(pitch + m.relative.y * 0.005, -0.12, 1.2)
			_update_cam()
	elif event is InputEventMouseButton:
		var b := event as InputEventMouseButton
		if b.pressed and b.button_index == MOUSE_BUTTON_WHEEL_UP: dist = clampf(dist - 5.0, 22.0, 220.0)
		if b.pressed and b.button_index == MOUSE_BUTTON_WHEEL_DOWN: dist = clampf(dist + 5.0, 22.0, 220.0)
		_update_cam()
	elif event is InputEventMagnifyGesture:
		var g := event as InputEventMagnifyGesture
		dist = clampf(dist / g.factor, 22.0, 220.0)
		_update_cam()
