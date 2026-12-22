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
	_dbg.add_theme_font_size_override("font_size", 18)
	_dbg.modulate = Color(0.4, 1.0, 0.6)
	cl.add_child(_dbg)
	add_child(cl)


func _tap_button(pos: Vector2) -> String:
	# Web 导出下 viewport 的输入分发不接收注入的鼠标事件，改为按坐标命中
	# Button 并直接发 pressed 信号。
	# InputEventScreenTouch.position 是画布物理像素；用 CanvasItem.get_screen_transform()
	# 把 Button 的本地矩形投到同一坐标系，避免手工猜 stretch / letterbox 缩放。
	var viewport := get_viewport()
	var vp_size: Vector2 = viewport.get_visible_rect().size
	var win_size := Vector2(DisplayServer.window_get_size())
	var k: Vector2 = win_size / vp_size if vp_size.x > 0.0 and vp_size.y > 0.0 else Vector2.ONE
	# Godot Web 的 adaptive canvas 铺满 WebView，但 stretch/aspect=keep 让 1280x720
	# 视口按 1:1 贴在画布底部，上方是 letterbox 黑边（实测偏移 2712-720=1992）。
	# 同时保留居中/等比缩放几种口径，换设备或改 resize policy 也不会失效。
	var d: Vector2 = win_size - vp_size
	var coords := [pos, pos - Vector2(0, d.y), pos - d * 0.5, pos - d, pos / k, pos * k]
	var probe := ""
	var stack: Array = [viewport]
	while not stack.is_empty():
		var n: Node = stack.pop_back()
		for child in n.get_children():
			stack.append(child)
			if not (child is Button) or not child.is_visible_in_tree() \
					or child.mouse_filter == Control.MOUSE_FILTER_IGNORE:
				continue
			var btn := child as Button
			var screen_rect: Rect2 = btn.get_screen_transform() * Rect2(Vector2.ZERO, btn.size)
			if probe.is_empty():
				probe = "%s g=%s s=%s" % [btn.name, btn.get_global_rect(), screen_rect]
			for c in coords:
				if btn.get_global_rect().has_point(c) or screen_rect.has_point(c):
					btn.grab_focus()
					btn.emit_signal("pressed")
					return btn.name + " | " + probe
	return "none | " + probe


func _unhandled_input(event: InputEvent) -> void:
	var vp: Vector2 = get_viewport().get_visible_rect().size
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		var hit := "none"
		if not t.pressed: hit = _tap_button(t.position)
		_dbg.text = "%s %s vp=%s hit=%s" % [
			"DOWN" if t.pressed else "UP", t.position, vp, hit]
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
