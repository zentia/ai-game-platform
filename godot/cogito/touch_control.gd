extends WebFpsTouchBase

## COGITO 的薄适配层：移动动作名恰好是基类的默认值；
## 只有相机结构与通用实现不同（Body 转水平、Head 转俯仰，灵敏度 deg/px），覆盖钩子。

func _apply_look(delta: Vector2) -> void:
	var player: Node = get_tree().get_first_node_in_group("Player")
	if not player:
		return
	var body: Node3D = player.get_node_or_null("Body") as Node3D
	var head: Node3D = player.get_node_or_null("Body/Neck/Head") as Node3D
	var sens: float = 0.25 # cogito_player.gd 的 MOUSE_SENS（度/像素）
	if body:
		body.rotate_y(deg_to_rad(-delta.x * sens))
	if head:
		# 默认 INVERT_Y_AXIS = true，与原 _input() 的 head.rotate_x 口径一致。
		head.rotation.x = clampf(head.rotation.x + deg_to_rad(delta.y * sens),
				deg_to_rad(-90.0), deg_to_rad(90.0))
