extends Node3D
"""Unsung Vale · Godot 原生复刻：程序化 2km 谷地 + 第三人称漫游。

上游 three.js 版设备实测 0.7fps（GLB 角色 + 大世界逐帧绘制）；这里用
SurfaceTool 一次生成地形网格、MultiMesh 铺树与岩石，虚拟摇杆 + 视角拖动。
"""

const HALF := 120.0
const GRID := 48
const MOVE_SPEED := 16.0

var cam: Camera3D
var hud: Label
var player: Node3D
var body: MeshInstance3D
var stick_base: ColorRect
var stick_knob: ColorRect
var cam_yaw: float = 0.4
var cam_pitch: float = 0.32
var stick: Vector2 = Vector2.ZERO
var stick_index: int = -1
var look_index: int = -1
var look_last: Vector2 = Vector2.ZERO
var player_pos: Vector3 = Vector3.ZERO
var walked: float = 0.0
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0
var view_size: Vector2 = Vector2(1280, 720)

func _mat(c: Color, rough: float = 0.9) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	return m

func _height(x: float, z: float) -> float:
	return 0.0042 * x * x + 0.0012 * z * z + 2.6 * sin(x * 0.055) * cos(z * 0.048) \
		+ 1.3 * sin(z * 0.11 + x * 0.027) + 0.6

func _box(parent: Node, pos: Vector3, size: Vector3, mat: Material) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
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
	env.background_color = Color(0.62, 0.76, 0.88)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.55, 0.65, 0.78)
	env.ambient_light_energy = 0.95
	env.fog_enabled = true
	env.fog_light_color = Color(0.72, 0.81, 0.88)
	env.fog_density = 0.0028
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	var sun := DirectionalLight3D.new()
	sun.light_color = Color(1.0, 0.94, 0.80)
	sun.light_energy = 1.6
	sun.rotation_degrees = Vector3(-42, -38, 0)
	add_child(sun)

func _terrain() -> void:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var step := 2.0 * HALF / float(GRID)
	for i in range(GRID):
		for j in range(GRID):
			var x := -HALF + float(i) * step
			var z := -HALF + float(j) * step
			var p00 := Vector3(x, _height(x, z), z)
			var p10 := Vector3(x + step, _height(x + step, z), z)
			var p01 := Vector3(x, _height(x, z + step), z + step)
			var p11 := Vector3(x + step, _height(x + step, z + step), z + step)
			for p in [p00, p10, p11, p00, p11, p01]:
				st.set_color(_terrain_color(p.y))
				st.add_vertex(p)
	st.generate_normals()
	var mesh := st.commit()
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	var mat := _mat(Color.WHITE)
	mat.vertex_color_use_as_albedo = true
	mi.material_override = mat
	add_child(mi)

func _terrain_color(h: float) -> Color:
	if h > 22.0:
		return Color(0.86, 0.88, 0.90)
	if h > 13.0:
		return Color(0.46, 0.45, 0.42)
	return Color(0.24 + h * 0.004, 0.42 + h * 0.005, 0.20)

func _scatter() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 2024
	var trunk := CylinderMesh.new()
	trunk.top_radius = 0.22
	trunk.bottom_radius = 0.36
	trunk.height = 4.0
	var crown := SphereMesh.new()
	crown.radius = 1.8
	crown.height = 3.0
	var trunks := _multi(self, trunk, _mat(Color(0.32, 0.24, 0.16)), 260)
	var crowns := _multi(self, crown, _mat(Color(0.18, 0.38, 0.22)), 260)
	var rocks := _multi(self, BoxMesh.new(), _mat(Color(0.52, 0.52, 0.50)), 140)
	rocks.multimesh.mesh.size = Vector3(1, 1, 1)
	var n := 0
	while n < 260:
		var x := rng.randf_range(-HALF, HALF)
		var z := rng.randf_range(-HALF, HALF)
		var h := _height(x, z)
		if h > 16.0 or h < 0.0 or (abs(x) < 9.0 and abs(z) < 9.0):
			continue
		var s := rng.randf_range(0.7, 1.7)
		trunks.multimesh.set_instance_transform(n,
			Transform3D(Basis.IDENTITY.scaled(Vector3(s, s, s)), Vector3(x, h + 2.0 * s, z)))
		crowns.multimesh.set_instance_transform(n,
			Transform3D(Basis.IDENTITY.scaled(Vector3(s, s * 0.85, s)), Vector3(x, h + 5.0 * s, z)))
		n += 1
	for i in range(140):
		var x := rng.randf_range(-HALF, HALF)
		var z := rng.randf_range(-HALF, HALF)
		var s := rng.randf_range(0.8, 3.2)
		rocks.multimesh.set_instance_transform(i,
			Transform3D(Basis.IDENTITY.scaled(Vector3(s, s * 0.6, s)),
				Vector3(x, _height(x, z) + s * 0.25, z)))

func _player() -> void:
	player = Node3D.new()
	add_child(player)
	var cloak := _mat(Color(0.22, 0.36, 0.68))
	body = _box(player, Vector3(0, 1.05, 0), Vector3(0.95, 1.7, 0.7), cloak)
	_box(player, Vector3(0, 2.15, 0), Vector3(0.6, 0.6, 0.6), _mat(Color(0.86, 0.72, 0.56)))
	_box(player, Vector3(0.6, 1.4, 0.2), Vector3(0.16, 2.4, 0.16), _mat(Color(0.72, 0.72, 0.76)))
	_box(player, Vector3(0, 0.3, 0), Vector3(1.1, 0.35, 0.8), _mat(Color(0.20, 0.20, 0.24)))

func _camera_and_hud() -> void:
	cam = Camera3D.new()
	cam.fov = 62.0
	cam.far = 600.0
	add_child(cam)
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(18, 18)
	hud.add_theme_font_size_override("font_size", 26)
	hud.add_theme_color_override("font_color", Color(0.12, 0.18, 0.26))
	layer.add_child(hud)
	view_size = Vector2(get_viewport().size)
	stick_base = ColorRect.new()
	stick_base.color = Color(0.85, 0.90, 0.95, 0.22)
	stick_base.size = Vector2(150, 150)
	stick_base.position = Vector2(view_size.x * 0.04, view_size.y * 0.68)
	layer.add_child(stick_base)
	stick_knob = ColorRect.new()
	stick_knob.color = Color(0.20, 0.45, 0.80, 0.65)
	stick_knob.size = Vector2(64, 64)
	stick_knob.position = stick_base.position + Vector2(43, 43)
	layer.add_child(stick_knob)

func _update_cam() -> void:
	var d := Vector3(sin(cam_yaw) * cos(cam_pitch), sin(cam_pitch), cos(cam_yaw) * cos(cam_pitch))
	cam.position = player_pos + Vector3(0, 2.2, 0) + d * 15.0
	cam.look_at(player_pos + Vector3(0, 1.8, 0))

func _ready() -> void:
	_world()
	_terrain()
	_scatter()
	_player()
	_camera_and_hud()
	player_pos = Vector3(0, _height(0, 0), 0)
	player.position = player_pos
	_update_cam()
	fps_t0 = Time.get_ticks_msec()
	print("[unsung-vale-vulkan] ready")

func _process(delta: float) -> void:
	if stick.length() > 0.05:
		var fwd := Vector3(-sin(cam_yaw), 0, -cos(cam_yaw))
		var right := Vector3(cos(cam_yaw), 0, -sin(cam_yaw))
		var dir := (fwd * (-stick.y) + right * stick.x).normalized()
		player_pos += dir * MOVE_SPEED * delta
		walked += MOVE_SPEED * delta
		player_pos.x = clampf(player_pos.x, -HALF + 3.0, HALF - 3.0)
		player_pos.z = clampf(player_pos.z, -HALF + 3.0, HALF - 3.0)
		player_pos.y = _height(player_pos.x, player_pos.z)
		player.position = player_pos + Vector3(0, sin(walked * 1.4) * 0.12, 0)
		player.rotation.y = atan2(-dir.x, -dir.z)
		_update_cam()
	frame += 1
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
	if hud != null:
		hud.text = "Unsung Vale · Vulkan · %.0f fps\n左下摇杆行走 · 右侧拖动转视角\n已走 %.0f m" % [fps, walked]

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed:
			if t.position.x < view_size.x * 0.4 and stick_index < 0:
				stick_index = t.index
				stick = Vector2.ZERO
			elif look_index < 0:
				look_index = t.index
				look_last = t.position
		else:
			if t.index == stick_index:
				stick_index = -1
				stick = Vector2.ZERO
				stick_knob.position = stick_base.position + Vector2(43, 43)
			if t.index == look_index:
				look_index = -1
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		if d.index == stick_index:
			var c := stick_base.position + Vector2(75, 75)
			stick = (d.position - c) / 75.0
			if stick.length() > 1.0:
				stick = stick.normalized()
			stick_knob.position = c + stick * 75.0 - Vector2(32, 32)
		elif d.index == look_index:
			var rel := d.position - look_last
			look_last = d.position
			cam_yaw -= rel.x * 0.005
			cam_pitch = clampf(cam_pitch + rel.y * 0.004, 0.05, 1.1)
			_update_cam()
	elif event is InputEventMouseMotion:
		if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			var m := event as InputEventMouseMotion
			cam_yaw -= m.relative.x * 0.005
			cam_pitch = clampf(cam_pitch + m.relative.y * 0.004, 0.05, 1.1)
			_update_cam()
