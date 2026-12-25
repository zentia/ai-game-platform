extends Node3D
"""金色寺院 · Vulkan 原生移植（程序化几何 + 自由旋转相机）。

上游 three.js 版本是 2324 万三角形、WebGL2 上 1.2fps；这里用 Godot 4
Vulkan mobile renderer 重写几何生成，重复构件走 MultiMeshInstance3D，
把每帧预算压到几万三角形，并保留可交互的自由旋转相机。
"""

var cam: Camera3D
var hud: Label
var yaw: float = -0.62
var pitch: float = 0.34
var dist: float = 52.0
var target: Vector3 = Vector3(0, 5, 0)
var touches: Dictionary = {}
var frame: int = 0
var fps_t0: int = 0
var fps: float = 0.0

func _mat(c: Color, rough: float = 0.8, metal: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metal
	return m

func _box(parent: Node, pos: Vector3, size: Vector3, mat: Material, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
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

func _world() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.86, 0.66, 0.42)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.58, 0.45, 0.34)
	env.ambient_light_energy = 0.9
	env.fog_enabled = true
	env.fog_light_color = Color(0.92, 0.74, 0.50)
	env.fog_density = 0.0035
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	var sun := DirectionalLight3D.new()
	sun.light_color = Color(1.0, 0.80, 0.55)
	sun.light_energy = 2.1
	sun.rotation_degrees = Vector3(-34, -42, 0)
	sun.shadow_enabled = true
	sun.directional_shadow_max_distance = 160.0
	add_child(sun)

func _ground(stone: Material, gold: Material) -> void:
	_box(self, Vector3(0, -0.6, 0), Vector3(220, 1, 220), _mat(Color(0.26, 0.23, 0.17)))
	_box(self, Vector3(0, 0.05, 0), Vector3(44, 0.4, 34), stone)
	for i in range(5):
		_box(self, Vector3(0, 0.3 + i * 0.14, 20 + i * 2.2), Vector3(20 - i * 2, 0.28, 2.4), stone)
	# 主殿平台与两侧石灯
	_box(self, Vector3(0, 0.6, -6), Vector3(30, 1.0, 22), _mat(Color(0.42, 0.36, 0.28)))
	for x in [-13.0, 13.0]:
		_cyl(self, Vector3(x, 1.6, 8), 0.5, 2.2, stone)
		_box(self, Vector3(x, 2.9, 8), Vector3(1.6, 0.5, 1.6), gold)

func _hall(wood: Material, roof: Material, gold: Material) -> void:
	var h := Node3D.new()
	h.name = "Hall"
	add_child(h)
	_box(h, Vector3(0, 3.6, -6), Vector3(22, 5.0, 13), wood)
	# 正面柱廊：8 根柱用 MultiMesh，一次提交
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	var cm := CylinderMesh.new()
	cm.top_radius = 0.42
	cm.bottom_radius = 0.5
	cm.height = 6.4
	multi.mesh = cm
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.instance_count = 8
	for i in range(8):
		var t := Transform3D(Basis.IDENTITY, Vector3(-9.0 + i * 2.6, 3.4, 1.2))
		multi.set_instance_transform(i, t)
	mm.multimesh = multi
	mm.material_override = wood
	h.add_child(mm)
	# 双坡屋顶（金色时刻的暖木/铜瓦）
	_box(h, Vector3(-5.4, 7.3, -6), Vector3(14, 0.7, 17), roof, Vector3(0, 0, 0.36))
	_box(h, Vector3(5.4, 7.3, -6), Vector3(14, 0.7, 17), roof, Vector3(0, 0, -0.36))
	_box(h, Vector3(0, 8.5, -6), Vector3(1.2, 1.0, 18), gold)
	for x in [-10.6, 10.6]:
		_box(h, Vector3(x, 7.0, -6), Vector3(1.0, 0.8, 18), gold)
	# 门前台阶
	for i in range(4):
		_box(h, Vector3(0, 0.9 + i * 0.28, 3.2 + i * 0.9), Vector3(9 - i, 0.3, 1.1), wood)

func _pagoda(wood: Material, roof: Material, gold: Material) -> void:
	var p := Node3D.new()
	p.name = "Pagoda"
	p.position = Vector3(-32, 0, -22)
	add_child(p)
	_box(p, Vector3(0, 0.6, 0), Vector3(11, 1.2, 11), _mat(Color(0.40, 0.34, 0.26)))
	for i in range(5):
		var y := 2.0 + i * 3.2
		var w := 8.4 - i * 1.15
		_box(p, Vector3(0, y, 0), Vector3(w, 2.6, w), wood)
		_box(p, Vector3(0, y + 1.7, 0), Vector3(w + 2.6, 0.55, w + 2.6), roof)
		_box(p, Vector3(0, y + 2.0, 0), Vector3(w + 1.4, 0.25, w + 1.4), gold)
	_cyl(p, Vector3(0, 19.5, 0), 0.22, 4.2, gold)

func _pond(water: Material, gold: Material) -> void:
	var p := Node3D.new()
	p.name = "Pond"
	p.position = Vector3(26, 0, 10)
	add_child(p)
	_box(p, Vector3(0, 0.12, 0), Vector3(20, 0.25, 15), water)
	_box(p, Vector3(0, 0.3, 0), Vector3(21.2, 0.5, 16.2), _mat(Color(0.36, 0.31, 0.23)))
	_box(p, Vector3(0, 0.15, 0), Vector3(19, 0.2, 14), water)
	# 莲花：MultiMesh 一片提交
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	var sm := SphereMesh.new()
	sm.radius = 0.34
	sm.height = 0.18
	multi.mesh = sm
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.instance_count = 26
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	for i in range(26):
		var t := Transform3D(Basis.IDENTITY,
			Vector3(rng.randf_range(-8.5, 8.5), 0.32, rng.randf_range(-6.0, 6.0)))
		multi.set_instance_transform(i, t)
	mm.multimesh = multi
	mm.material_override = gold
	p.add_child(mm)

func _trees(trunk: Material, leaf: Material) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 19
	var mm := MultiMeshInstance3D.new()
	var multi := MultiMesh.new()
	var cm := CylinderMesh.new()
	cm.top_radius = 0.24
	cm.bottom_radius = 0.36
	cm.height = 4.2
	multi.mesh = cm
	multi.transform_format = MultiMesh.TRANSFORM_3D
	multi.instance_count = 120
	var cm2 := MeshInstance3D.new()
	for i in range(120):
		var x := rng.randf_range(-85, 85)
		var z := rng.randf_range(-85, 85)
		if abs(x) < 26 and abs(z) < 26:
			x += 40.0 if x > 0 else -40.0
		var s := rng.randf_range(0.7, 1.5)
		multi.set_instance_transform(i,
			Transform3D(Basis.IDENTITY.scaled(Vector3(s, s, s)), Vector3(x, 2.0 * s, z)))
	mm.multimesh = multi
	mm.material_override = trunk
	add_child(mm)
	var crowns := MultiMeshInstance3D.new()
	var mc := MultiMesh.new()
	var sm := SphereMesh.new()
	sm.radius = 1.7
	sm.height = 2.6
	mc.mesh = sm
	mc.transform_format = MultiMesh.TRANSFORM_3D
	mc.instance_count = 120
	for i in range(120):
		var t := multi.get_instance_transform(i)
		t.origin.y += 2.1 * t.basis.get_scale().y
		t.basis = t.basis.scaled(Vector3(1.0, 0.72, 1.0))
		mc.set_instance_transform(i, t)
	crowns.multimesh = mc
	crowns.material_override = leaf
	add_child(crowns)

func _camera_and_hud() -> void:
	cam = Camera3D.new()
	cam.fov = 58.0
	cam.far = 600.0
	add_child(cam)
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(18, 18)
	hud.add_theme_font_size_override("font_size", 26)
	hud.add_theme_color_override("font_color", Color(0.20, 0.15, 0.09))
	layer.add_child(hud)
	_update_cam()

func _update_cam() -> void:
	var d := Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch))
	cam.position = target + d * dist
	cam.look_at(target)

func _ready() -> void:
	var wood := _mat(Color(0.38, 0.20, 0.12), 0.85)
	var roof := _mat(Color(0.30, 0.20, 0.14), 0.55, 0.25)
	var gold := _mat(Color(0.92, 0.70, 0.32), 0.35, 0.65)
	var stone := _mat(Color(0.50, 0.45, 0.36))
	var water := _mat(Color(0.18, 0.36, 0.36), 0.18, 0.20)
	var leaf := _mat(Color(0.32, 0.42, 0.22))
	_world()
	_ground(stone, gold)
	_hall(wood, roof, gold)
	_pagoda(wood, roof, gold)
	_pond(water, gold)
	_trees(wood, leaf)
	_camera_and_hud()
	fps_t0 = Time.get_ticks_msec()
	print("[golden-temple-vulkan] ready, meshes+instances generated")

func _process(_delta: float) -> void:
	_update_cam()
	frame += 1
	var now := Time.get_ticks_msec()
	if now - fps_t0 >= 1000:
		fps = float(frame) * 1000.0 / float(now - fps_t0)
		frame = 0
		fps_t0 = now
	if hud != null:
		hud.text = "Golden Temple · Vulkan · 自由旋转  %.0f fps\n拖动旋转 · 双指/滚轮缩放" % fps

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed: touches[t.index] = t.position
		else: touches.erase(t.index)
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		if touches.size() < 2:
			yaw -= d.relative.x * 0.006
			pitch = clampf(pitch + d.relative.y * 0.005, -0.15, 1.25)
	elif event is InputEventMouseMotion:
		if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			var m := event as InputEventMouseMotion
			yaw -= m.relative.x * 0.006
			pitch = clampf(pitch + m.relative.y * 0.005, -0.15, 1.25)
	elif event is InputEventMouseButton:
		var b := event as InputEventMouseButton
		if b.pressed and b.button_index == MOUSE_BUTTON_WHEEL_UP: dist = clampf(dist - 4.0, 12.0, 140.0)
		if b.pressed and b.button_index == MOUSE_BUTTON_WHEEL_DOWN: dist = clampf(dist + 4.0, 12.0, 140.0)
	elif event is InputEventMagnifyGesture:
		var g := event as InputEventMagnifyGesture
		dist = clampf(dist / g.factor, 12.0, 140.0)
