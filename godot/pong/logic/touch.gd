extends Node2D

# 手机 WebView 触控适配：左半屏拖动控制左挡板，右半屏拖动控制右挡板。
# 原键盘 / 手柄输入（left_move_* / right_move_*）保持不变。

const VIEWPORT_WIDTH := 640.0
const VIEWPORT_HEIGHT := 400.0
const PADDLE_MARGIN := 16.0


func _unhandled_input(event: InputEvent) -> void:
	if not (event is InputEventScreenTouch or event is InputEventScreenDrag):
		return
	var p: Vector2 = event.position
	var paddle: Area2D = get_node("Left" if p.x < VIEWPORT_WIDTH / 2 else "Right")
	paddle.position.y = clampf(p.y, PADDLE_MARGIN, VIEWPORT_HEIGHT - PADDLE_MARGIN)
