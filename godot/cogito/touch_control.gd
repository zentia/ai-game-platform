extends Node

# 手机 WebView 触屏适配层：COGITO 原模板是键鼠/手柄第一人称，这里补最小操作。
# 左半屏按住拖动 = 虚拟摇杆移动；右半屏拖动 = 转视角；点按由引擎的
# emulate_mouse_from_touch 交给 UI（不要再手工命中 Button，会重复触发）。

const JOY_RADIUS := 80.0
const LOOK_SCALE := 1.0

var _move_index := -1
var _look_index := -1
var _move_origin := Vector2.ZERO
var _last_look := Vector2.ZERO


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


