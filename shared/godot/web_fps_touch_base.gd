class_name WebFpsTouchBase
extends Node

## 手机 WebView 里第一人称 Godot 工程的触屏/视口适配基类。
##
## 共性：
##   1. 关掉 Web stretch，把 Window 与 WebGL 视口对齐 canvas 物理尺寸（含 0.5s 看门狗）；
##   2. 左半屏 = 虚拟摇杆移动，右半屏 = 转视角，按触点所在半屏硬约束互斥；
##   3. 把摇杆向量映射到项目的 4 个移动动作（Input.action_press 带力度）。
## 项目特有部分：
##   - 动作名（move_*）在子类 _ready() 里设置；
##   - 相机怎么转可覆盖 _apply_look()，默认实现会找当前场景的 Camera3D，
##     绕其父 Node3D 的 Y 轴与相机自身 X 轴旋转（适合 CameraHolder -> Camera 结构）。
##
## 本文件是单一真源，位于 shared/godot/；用 node scripts/sync-shared-godot.mjs
## 同步到各 Godot 工程根目录（各工程自包含，CI 与设备侧 watch 无需额外步骤）。

@export var move_forward: StringName = &"forward"
@export var move_back: StringName = &"back"
@export var move_left: StringName = &"left"
@export var move_right: StringName = &"right"
@export var joy_radius: float = 80.0
@export var look_scale: float = 1.0
## 弧度/像素。afpc 的 camera_script.gd 用 sensibility 0.05 / 10 = 0.005。
@export var look_sens: float = 0.005
## 留空时：yaw = 相机的父 Node3D，pitch = 相机自身。
@export var look_yaw_path: NodePath = ^""
@export var look_pitch_path: NodePath = ^""
@export var adapt_viewport: bool = true

var _move_index := -1
var _look_index := -1
var _move_origin := Vector2.ZERO
var _last_look := Vector2.ZERO
var _last_sz := Vector2i.ZERO
var _check_t := 0.0
var _viewport_connected := false


func _ready() -> void:
	if not OS.has_feature("web"):
		return
	if adapt_viewport:
		_setup_viewport.call_deferred()


func _setup_viewport() -> void:
	# Godot Web 的 canvas_items stretch 会按 project.godot 基准缩放并 letterbox，
	# 即使 canvas 已被 canvasResizePolicy 拉到 WebView 物理尺寸，渲染视口仍只占
	# 基准大小、触摸坐标也随之错位。关掉 stretch，把 Window 尺寸写成浏览器实测
	# 的物理尺寸，逻辑视口与 canvas 1:1：铺满且点击直达 UI。
	var root := get_tree().root
	# policy=1 下 window_get_size() 就是基准值，写回去等于没变。
	var cw: Variant = JavaScriptBridge.eval("window.innerWidth * (window.devicePixelRatio || 1)", true)
	var ch: Variant = JavaScriptBridge.eval("window.innerHeight * (window.devicePixelRatio || 1)", true)
	var sz: Vector2i = Vector2i(int(cw), int(ch)) if (cw is float or cw is int) and (ch is float or ch is int) \
			else Vector2i(DisplayServer.window_get_size())
	if sz.x <= 0 or sz.y <= 0 or sz == _last_sz:
		return
	_last_sz = sz
	root.content_scale_mode = Window.CONTENT_SCALE_MODE_DISABLED
	root.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_IGNORE
	root.content_scale_size = sz
	root.size = sz
	get_viewport().size = sz
	# 2D/CanvasItem 铺满还不够：Web 的 WebGL 视口由 DisplayServer 的 desired_size 决定。
	DisplayServer.window_set_size(sz)
	if not _viewport_connected:
		# 屏幕旋转（竖屏 <-> 横屏）时 canvas 尺寸会变，重新对齐一次。
		get_viewport().size_changed.connect(_setup_viewport, CONNECT_DEFERRED)
		_viewport_connected = true


func _process(delta: float) -> void:
	# 模板的启动/选项脚本与场景切换可能把窗口尺寸重置回基准值；
	# 轻量看门狗每 0.5s 把 WebGL 视口拉回画布实测尺寸。
	if not adapt_viewport or _last_sz == Vector2i.ZERO:
		return
	_check_t += delta
	if _check_t < 0.5:
		return
	_check_t = 0.0
	if Vector2i(DisplayServer.window_get_size()) != _last_sz:
		DisplayServer.window_set_size(_last_sz)
	var root := get_tree().root
	if root.content_scale_mode != Window.CONTENT_SCALE_MODE_DISABLED:
		root.content_scale_mode = Window.CONTENT_SCALE_MODE_DISABLED
	if Vector2i(get_viewport().size) != _last_sz:
		get_viewport().size = _last_sz
		root.size = _last_sz


# 用 _input 而不是 _unhandled_input：带全屏 HUD/UI 的工程（COGITO）里，
# emulate_mouse_from_touch 产生的鼠标事件会被 Control 消费，_unhandled_input
# 收不到；_input 在输入管线更早，且这里不调用 set_input_as_handled，不影响 UI 点按。
func _input(event: InputEvent) -> void:
	var vp: Vector2 = get_viewport().get_visible_rect().size
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed:
			if t.position.x < vp.x * 0.5 and _move_index < 0:
				_move_index = t.index
				_move_origin = t.position
			elif _look_index < 0:
				_look_index = t.index
				_last_look = t.position
		else:
			# 两个索引都要清，否则残留的 _look_index 会让左半屏拖动也转视角。
			if t.index == _move_index:
				_move_index = -1
				_release_move()
			if t.index == _look_index:
				_look_index = -1
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		# 按当前触点所在半屏硬约束：左半屏只移动、右半屏只转视角，
		# 即使两个 index 意外相同也不会串。
		if d.index == _move_index:
			if d.position.x < vp.x * 0.5:
				_apply_move((d.position - _move_origin) / joy_radius)
			else:
				_apply_move(Vector2.ZERO) # 划出左半屏时立刻松开，避免卡住移动
		elif d.index == _look_index and d.position.x >= vp.x * 0.5:
			var delta: Vector2 = (d.position - _last_look) * look_scale
			_last_look = d.position
			_apply_look(delta)


func _apply_move(v: Vector2) -> void:
	v = v.limit_length(1.0)
	_set_action(move_forward, clampf(-v.y, 0.0, 1.0))
	_set_action(move_back, clampf(v.y, 0.0, 1.0))
	_set_action(move_left, clampf(-v.x, 0.0, 1.0))
	_set_action(move_right, clampf(v.x, 0.0, 1.0))


func _set_action(action: StringName, strength: float) -> void:
	if action == &"":
		return
	if strength > 0.05:
		Input.action_press(action, strength)
	else:
		Input.action_release(action)


func _release_move() -> void:
	for a in [move_forward, move_back, move_left, move_right]:
		if a != &"":
			Input.action_release(a)


## 子类可覆盖：项目自己的相机结构/灵敏度与这里不同。
func _apply_look(delta: Vector2) -> void:
	var cam: Camera3D = _active_camera()
	if not cam:
		return
	var yaw: Node3D = null
	var pitch: Node3D = null
	if look_yaw_path != ^"":
		yaw = cam.get_node_or_null(look_yaw_path) as Node3D
	elif cam.get_parent() is Node3D:
		yaw = cam.get_parent() as Node3D
	if look_pitch_path != ^"":
		pitch = cam.get_node_or_null(look_pitch_path) as Node3D
	else:
		pitch = cam
	if yaw:
		yaw.rotate_y(-delta.x * look_sens)
	if pitch:
		pitch.rotation.x = clampf(pitch.rotation.x - delta.y * look_sens,
				deg_to_rad(-90.0), deg_to_rad(90.0))


func _active_camera() -> Camera3D:
	var scene: Node = get_tree().current_scene
	return _find_camera(scene if scene else get_tree().root)


func _find_camera(n: Node) -> Camera3D:
	# SubViewport 里的相机（例如 COGITO 的光照计）不是主视角，跳过。
	if n is SubViewport:
		return null
	if n is Camera3D:
		return n as Camera3D
	for c in n.get_children():
		var r: Camera3D = _find_camera(c)
		if r:
			return r
	return null
