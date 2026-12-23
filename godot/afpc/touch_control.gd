extends Node

# 手机 WebView 触屏适配层：Advanced FPS Controller 资产是键鼠/手柄第一人称，这里补最小操作。
# 左半屏按住拖动 = 虚拟摇杆移动；右半屏拖动 = 转视角；点按由引擎的
# emulate_mouse_from_touch 交给 UI（不要再手工命中 Button，会重复触发）。

const JOY_RADIUS := 80.0
const LOOK_SCALE := 1.0

var _move_index := -1
var _look_index := -1
var _move_origin := Vector2.ZERO
var _last_look := Vector2.ZERO
var _last_sz := Vector2i.ZERO
var _check_t := 0.0
var _dbg: Label
var _look_hits := 0
var _move_hits := 0


func _dbg_ready() -> void:
	var cl := CanvasLayer.new()
	cl.layer = 100
	_dbg = Label.new()
	_dbg.text = "READY"
	_dbg.position = Vector2(400, 20)
	_dbg.add_theme_font_size_override("font_size", 22)
	_dbg.modulate = Color(0.4, 1.0, 0.6)
	cl.add_child(_dbg)
	add_child(cl)


func _ready() -> void:
	_dbg_ready()
	if not OS.has_feature("web"):
		return
	_setup_viewport.call_deferred()


func _setup_viewport() -> void:
	# Godot 4.3 Web 的 canvas_items stretch 会按 1280x720 基准缩放并 letterbox，
	# 即使 canvas 已被 canvasResizePolicy=2 拉到 WebView 物理尺寸，渲染视口仍只占
	# 一条 720px 高的区域，触摸坐标也随之错位。关掉 stretch，把 Window 尺寸写成
	# DisplayServer 实测的 canvas 物理尺寸，逻辑视口与 canvas 1:1：铺满且点击直达 UI。
	var root := get_tree().root
	# policy=1 下 window_get_size() 就是基准值，写回去等于没变；
	# 用浏览器实测的物理尺寸作为 Window / WebGL 视口的目标。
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
	# 2D/CanvasItem 铺满还不够：Web 的 WebGL 视口由 DisplayServer 的
	# desired_size 决定，必须同步写入，3D 场景才会一起铺满。
	DisplayServer.window_set_size(sz)
	# 屏幕旋转（竖屏 <-> 横屏）时 canvas 尺寸会变，重新对齐一次。
	get_viewport().size_changed.connect(_setup_viewport, CONNECT_DEFERRED)


func _process(delta: float) -> void:
	# 模板的启动/选项脚本与场景切换可能把窗口尺寸重置回 1280x720；
	# 轻量看门狗每 0.5s 把 WebGL 视口拉回画布实测尺寸。
	if _last_sz == Vector2i.ZERO:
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


func _unhandled_input(event: InputEvent) -> void:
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
			# 两个索引都要清，否则上一次残留的 _look_index 会让左半屏拖动也转视角。
			if t.index == _move_index:
				_move_index = -1
				_release_move()
			if t.index == _look_index:
				_look_index = -1
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		_dbg.text = "D pos=%s vp=%s mi=%d li=%d mv=%d lk=%d" % [d.position, vp, _move_index, _look_index, _move_hits, _look_hits]
		# 按当前触点所在半屏硬约束：左半屏只移动、右半屏只转视角，
		# 即使两个 index 意外相同也不会串。
		if d.index == _move_index:
			_move_hits += 1
			if d.position.x < vp.x * 0.5:
				_apply_move((d.position - _move_origin) / JOY_RADIUS)
			else:
				_apply_move(Vector2.ZERO) # 划出左半屏时立刻松开，避免卡住移动
		elif d.index == _look_index and d.position.x >= vp.x * 0.5:
			_look_hits += 1
			# Web 导出下注入的 InputEventMouseMotion 不进 viewport 输入分发，
			# 直接旋转资产的 CameraObject（水平）和它的 Camera3D（俯仰），口径与
			# camera_script.gd 一致：sensibility 0.05 / 10，俯仰夹在 ±90 度。
			var delta: Vector2 = (d.position - _last_look) * LOOK_SCALE
			_last_look = d.position
			var holder := _camera_object(get_tree().root)
			if holder:
				holder.rotate_y(-delta.x * 0.005)
				var cam := holder.get_node_or_null("Camera") as Node3D
				if cam:
					cam.rotation.x = clampf(cam.rotation.x - delta.y * 0.005,
						deg_to_rad(-90.0), deg_to_rad(90.0))


func _apply_move(v: Vector2) -> void:
	v = v.limit_length(1.0)
	_set_action("play_char_move_forward_action", clampf(-v.y, 0.0, 1.0))
	_set_action("play_char_move_backward_action", clampf(v.y, 0.0, 1.0))
	_set_action("play_char_move_left_action", clampf(-v.x, 0.0, 1.0))
	_set_action("play_char_move_right_action", clampf(v.x, 0.0, 1.0))


func _set_action(action: String, strength: float) -> void:
	if strength > 0.05:
		Input.action_press(action, strength)
	else:
		Input.action_release(action)


func _release_move() -> void:
	for a in ["play_char_move_forward_action", "play_char_move_backward_action",
			"play_char_move_left_action", "play_char_move_right_action"]:
		Input.action_release(a)




func _camera_object(n: Node) -> Node3D:
	if n is CameraObject:
		return n as Node3D
	for c in n.get_children():
		var r := _camera_object(c)
		if r:
			return r
	return null

