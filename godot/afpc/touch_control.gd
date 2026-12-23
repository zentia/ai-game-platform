extends WebFpsTouchBase

## Advanced FPS Controller 的薄适配层：只声明动作名，其余（视口对齐、看门狗、
## 左右半屏手势、相机旋转、铺满）全部由 shared/godot/web_fps_touch_base.gd 提供。
## 资产的 CameraHolder/Camera 结构正好符合基类的默认 _apply_look 口径（0.005 rad/px）。

func _ready() -> void:
	move_forward = &"play_char_move_forward_action"
	move_back = &"play_char_move_backward_action"
	move_left = &"play_char_move_left_action"
	move_right = &"play_char_move_right_action"
	super._ready()
