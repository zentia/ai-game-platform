extends Node3D
"""Voxel Musou · Godot 原生复刻：体素赵云 vs 300 士兵。

上游 three.js 版设备实测 9.7fps；这里 300 个士兵全部走 MultiMesh
（每帧只更新 transform），触屏摇杆 + 攻击键 + 清场后自动开下一波。
"""

const ENEMIES := 300
const ARENA := 90.0
const SPEED := 13.0

var cam: Camera3D
var hud: Label
var player: Node3D
var spear: MeshInstance3D
var bodies: MultiMeshInstance3D
var heads: MultiMeshInstance3D
var stick_base: ColorRect
var stick_knob: ColorRect
var attack_button: Button
var enemies: Array = []
var player_pos: Vector3 = Vector3.ZERO
var stick: Vector2 = Vector2.ZERO
var stick_index: int = -1
var look_index: int = -1
var look_last: Vector2 = Vector2.ZERO
var cam_yaw: float = 0.6
var cam_pitch: float = 0.55
var attack_time: float = 0.0
var kills: int = 0
var wave: int = 1
var alive: int = ENEMIES
var view_size: Vector2 = Vector2(1280, 720)
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0

func _mat(c: Color, rough: float = 0.85) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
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

func _multi(mesh: Mesh, mat: Material, count: int) -> MultiMeshInstance3D:
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	multi.mesh = mesh
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.use_colors = true
	multi.instance_count = count
	mm.multimesh = multi
	mm.material_override = mat
	add_child(mm)
	return mm

func _world() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.58, 0.66, 0.74)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.60, 0.62, 0.68)
	env.ambient_light_energy = 0.9
	env.fog_enabled = true
	env.fog_light_color = Color(0.68, 0.70, 0.72)
	env.fog_density = 0.0035
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	var sun := DirectionalLight3D.new()
	sun.light_color = Color(1.0, 0.90, 0.74)
	sun.light_energy = 1.7
	sun.rotation_degrees = Vector3(-48, -30, 0)
	add_child(sun)
	_box(self, Vector3(0, -0.6, 0), Vector3(2 * ARENA + 40, 1, 2 * ARENA + 40), _mat(Color(0.36, 0.40, 0.30)))
	# 战场边缘的营寨与旗杆
	var wood := _mat(Color(0.38, 0.26, 0.18))
	var red := _mat(Color(0.65, 0.18, 0.16))
	for i in range(12):
		var a := float(i) * TAU / 12.0
		var p := Vector3(cos(a) * (ARENA - 4), 0, sin(a) * (ARENA - 4))
		_box(self, p + Vector3(0, 2, 0), Vector3(3, 4, 3), wood)
		_box(self, p + Vector3(0, 4.6, 0), Vector3(0.18, 2.2, 0.18), wood)
		_box(self, p + Vector3(0.7, 5.4, 0), Vector3(1.4, 0.8, 0.1), red)

func _player() -> void:
	player = Node3D.new()
	add_child(player)
	var blue := _mat(Color(0.22, 0.40, 0.72))
	_box(player, Vector3(0, 1.3, 0), Vector3(1.2, 2.0, 0.9), blue)
	_box(player, Vector3(0, 2.65, 0), Vector3(0.8, 0.8, 0.8), _mat(Color(0.88, 0.76, 0.60)))
	_box(player, Vector3(0, 3.15, 0), Vector3(1.0, 0.3, 1.0), _mat(Color(0.85, 0.85, 0.90)))
	_box(player, Vector3(0, 0.25, 0), Vector3(1.4, 0.5, 1.1), _mat(Color(0.20, 0.22, 0.28)))
	spear = _box(player, Vector3(1.1, 1.7, 0), Vector3(0.14, 4.4, 0.14), _mat(Color(0.70, 0.70, 0.74)))
	spear.rotation_degrees = Vector3(0, 0, 18)

func _army() -> void:
	var bm := BoxMesh.new()
	bm.size = Vector3(0.9, 1.6, 0.7)
	var hm := BoxMesh.new()
	hm.size = Vector3(0.62, 0.62, 0.62)
	var mat := _mat(Color.WHITE)
	mat.vertex_color_use_as_albedo = true
	var head_mat := _mat(Color.WHITE)
	head_mat.vertex_color_use_as_albedo = true
	bodies = _multi(bm, mat, ENEMIES)
	heads = _multi(hm, head_mat, ENEMIES)
	_spawn()

func _spawn() -> void:
	enemies.clear()
	var rng := RandomNumberGenerator.new()
	rng.seed = 1000 + wave * 37
	for i in range(ENEMIES):
		var a := rng.randf_range(0.0, TAU)
		var r := rng.randf_range(26.0, ARENA - 8.0)
		var p := Vector3(cos(a) * r, 0, sin(a) * r)
		enemies.append({"p": p, "alive": true, "ph": rng.randf(), "spd": rng.randf_range(1.8, 3.2)})
		var c := Color(0.52, 0.30, 0.22).lerp(Color(0.68, 0.20, 0.18), rng.randf())
		bodies.multimesh.set_instance_color(i, c)
		heads.multimesh.set_instance_color(i, Color(0.82, 0.68, 0.52))
	alive = ENEMIES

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
	hud.add_theme_color_override("font_color", Color(0.12, 0.14, 0.20))
	layer.add_child(hud)
	view_size = Vector2(get_viewport().size)
	stick_base = ColorRect.new()
	stick_base.color = Color(0.90, 0.92, 0.96, 0.22)
	stick_base.size = Vector2(150, 150)
	stick_base.position = Vector2(view_size.x * 0.04, view_size.y * 0.68)
	layer.add_child(stick_base)
	stick_knob = ColorRect.new()
	stick_knob.color = Color(0.20, 0.45, 0.85, 0.65)
	stick_knob.size = Vector2(64, 64)
	stick_knob.position = stick_base.position + Vector2(43, 43)
	layer.add_child(stick_knob)
	attack_button = Button.new()
	attack_button.text = "攻击"
	attack_button.add_theme_font_size_override("font_size", 32)
	attack_button.size = Vector2(170, 110)
	attack_button.position = Vector2(view_size.x - 220, view_size.y - 180)
	attack_button.pressed.connect(_attack)
	layer.add_child(attack_button)

func _attack() -> void:
	attack_time = 0.34

func _update_cam() -> void:
	var d := Vector3(sin(cam_yaw) * cos(cam_pitch), sin(cam_pitch), cos(cam_yaw) * cos(cam_pitch))
	cam.position = player_pos + Vector3(0, 2.0, 0) + d * 28.0
	cam.look_at(player_pos + Vector3(0, 1.6, 0))

func _ready() -> void:
	_world()
	_player()
	_army()
	_camera_and_hud()
	_update_cam()
	fps_t0 = Time.get_ticks_msec()
	print("[voxel-musou-vulkan] ready")

func _process(delta: float) -> void:
	if stick.length() > 0.05:
		var fwd := Vector3(-sin(cam_yaw), 0, -cos(cam_yaw))
		var right := Vector3(cos(cam_yaw), 0, -sin(cam_yaw))
		var dir := (fwd * (-stick.y) + right * stick.x).normalized()
		player_pos += dir * SPEED * delta
		player_pos.x = clampf(player_pos.x, -ARENA, ARENA)
		player_pos.z = clampf(player_pos.z, -ARENA, ARENA)
		player.position = player_pos
		player.rotation.y = atan2(-dir.x, -dir.z)
		_update_cam()
	if attack_time > 0.0:
		attack_time -= delta
		spear.rotation_degrees.z = 18.0 - 115.0 * sin((0.34 - attack_time) / 0.34 * PI)
	else:
		spear.rotation_degrees.z = 18.0
	for i in range(ENEMIES):
		var e: Dictionary = enemies[i]
		if not e.alive:
			continue
		var p: Vector3 = e.p
		var to := player_pos - p
		to.y = 0.0
		var d := to.length()
		if d < 70.0 and d > 1.6:
			p += to.normalized() * e.spd * delta
			e.p = p
		var bob := sin(Time.get_ticks_msec() * 0.006 + e.ph * TAU) * 0.08
		bodies.multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, p + Vector3(0, 0.85 + bob, 0)))
		heads.multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, p + Vector3(0, 2.0 + bob, 0)))
		if attack_time > 0.0 and d < 6.5:
			e.alive = false
			alive -= 1
			kills += 1
			bodies.multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, Vector3(0, -100, 0)))
			heads.multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, Vector3(0, -100, 0)))
	if alive <= 0:
		wave += 1
		_spawn()
	frame += 1
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
	if hud != null:
		hud.text = "Voxel Musou · Vulkan · %.0f fps\n第 %d 波 · 击倒 %d · 场上 %d\n左下摇杆移动 · 攻击键/点右侧挥枪" % [fps, wave, kills, alive]

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed:
			if t.position.x < view_size.x * 0.4 and stick_index < 0:
				stick_index = t.index
				stick = Vector2.ZERO
			else:
				if look_index < 0:
					look_index = t.index
					look_last = t.position
				_attack()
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
			cam_pitch = clampf(cam_pitch + rel.y * 0.004, 0.15, 1.1)
			_update_cam()
