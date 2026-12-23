extends WebFpsTouchBase

var _dbg: Label
var _look_n := 0
var _move_n := 0

func _ready() -> void:
	var cl := CanvasLayer.new()
	cl.layer = 100
	_dbg = Label.new()
	_dbg.text = "READY"
	_dbg.position = Vector2(600, 20)
	_dbg.add_theme_font_size_override("font_size", 22)
	_dbg.modulate = Color(0.4, 1.0, 0.6)
	cl.add_child(_dbg)
	add_child(cl)
	super._ready()


func _input(event: InputEvent) -> void:
	if event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		_dbg.text = "D idx=%d pos=%s vp=%s mi=%d li=%d n=%d" % [d.index, d.position,
			get_viewport().get_visible_rect().size, _move_index, _look_index, _look_n]
	super._input(event)


func _apply_look(delta: Vector2) -> void:
	_look_n += 1
	var player: Node = get_tree().get_first_node_in_group("Player")
	var body: Node3D = player.get_node_or_null("Body") as Node3D if player else null
	var head: Node3D = player.get_node_or_null("Body/Neck/Head") as Node3D if player else null
	var sens: float = 0.25
	if body:
		body.rotate_y(deg_to_rad(-delta.x * sens))
	if head:
		head.rotation.x = clampf(head.rotation.x + deg_to_rad(delta.y * sens),
				deg_to_rad(-90.0), deg_to_rad(90.0))


func _apply_move(v: Vector2) -> void:
	_move_n += 1
	super._apply_move(v)
