extends Node2D

# 手机 WebView 触控适配：左半屏拖动控制左挡板，右半屏拖动控制右挡板。
# 原键盘 / 手柄输入（left_move_* / right_move_*）保持不变。

const PADDLE_MARGIN := 16.0


func _input(event: InputEvent) -> void:
	var p: Vector2
	if event is InputEventScreenTouch or event is InputEventScreenDrag:
		p = event.position
	elif event is InputEventMouseMotion:
		if event.button_mask == 0:
			return
		p = event.position
	elif event is InputEventMouseButton:
		p = event.position
	else:
		return
	var vp: Vector2 = get_viewport_rect().size
	var paddle: Area2D = get_node("Left" if p.x < vp.x / 2 else "Right")
	paddle.position.y = clampf(p.y, PADDLE_MARGIN, vp.y - PADDLE_MARGIN)
