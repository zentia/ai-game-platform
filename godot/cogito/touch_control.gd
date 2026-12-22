extends Node

# 手机 WebView 触屏适配层：COGITO 原模板是键鼠/手柄第一人称，这里补最小操作。
# 左半屏按住拖动 = 虚拟摇杆移动；右半屏拖动 = 转视角；点按由 emulate_mouse_from_touch 交给 UI。

const JOY_RADIUS := 80.0
const LOOK_SCALE := 1.0

var _move_index := -1
var _look_index := -1
var _move_origin := Vector2.ZERO
var _last_look := Vector2.ZERO
var _dbg: Label


func _ready() -> void:
	# 临时触摸诊断：左上角显示最近一次触摸与坐标，确认事件到达了引擎。
	var cl := CanvasLayer.new()
	cl.layer = 100
	_dbg = Label.new()
	_dbg.text = "TOUCH READY"
	_dbg.position = Vector2(16, 16)
	_dbg.add_theme_font_size_override("font_size", 26)
	_dbg.modulate = Color(0.4, 1.0, 0.6)
	cl.add_child(_dbg)
	add_child(cl)


func _unhandled_input(event: InputEvent) -> void:
	var vp: Vector2 = get_viewport().get_visible_rect().size
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		_dbg.text = "PUSH %s %s" % ["DOWN" if t.pressed else "UP", t.position]
		# Input.parse_input_event 只能被 _input 读到（转视角有效），但 UI 按钮
		# 走 Viewport 的 _gui_input；这里直接把事件推进 viewport 并补齐 mask。
		var mb := InputEventMouseButton.new()
		mb.button_index = MOUSE_BUTTON_LEFT
		mb.pressed = t.pressed
		mb.button_mask = MOUSE_BUTTON_MASK_LEFT if t.pressed else 0
		mb.position = t.position
		mb.global_position = t.position
		get_viewport().push_input(mb, true)
		if t.pressed:
			if t.position.x < vp.x * 0.5 and _move_index < 0:
				_move_index = t.index
				_move_origin = t.position
			elif _look_index < 0:
				_look_index = t.index
				_last_look = t.position
		else:
			if t.index == _move_index:
				_move_index = -1
				_release_move()
			elif t.index == _look_index:
				_look_index = -1
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		if d.index == _move_index:
			_apply_move((d.position - _move_origin) / JOY_RADIUS)
		elif d.index == _look_index:
			var mm := InputEventMouseMotion.new()
			mm.relative = (d.position - _last_look) * LOOK_SCALE
			mm.position = d.position
			Input.parse_input_event(mm)
			_last_look = d.position


func _apply_move(v: Vector2) -> void:
	v = v.limit_length(1.0)
	_set_action("forward", clampf(-v.y, 0.0, 1.0))
	_set_action("back", clampf(v.y, 0.0, 1.0))
	_set_action("left", clampf(-v.x, 0.0, 1.0))
	_set_action("right", clampf(v.x, 0.0, 1.0))


func _set_action(action: String, strength: float) -> void:
	if strength > 0.05:
		Input.action_press(action, strength)
	else:
		Input.action_release(action)


func _release_move() -> void:
	for a in ["forward", "back", "left", "right"]:
		Input.action_release(a)
