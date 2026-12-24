extends Node2D
## 俯视角 roguelite 垂直切片：左摇杆移动 / 自动瞄准ATK / DASH，波次敌人 + 经验升级 + 死亡重开。
## 全部逻辑在 GDScript，素材取上游 vorlac/godot-roguelite 里的 Kenney CC0 精灵（见 CREDITS.md）。
## 坐标系固定 1280x720 虚拟画面（原点居中），_draw() 里按实际视口等比缩放，适配手机横竖屏。

const VIEW := Vector2(1280, 720)
const ARENA := Vector2(1180, 640)
const JOY_POS := Vector2(-490, 190)
const JOY_R := 92.0
const ATK_POS := Vector2(490, 190)
const DASH_POS := Vector2(320, 250)
const BTN_R := 68.0

var tex_player: Texture2D
var tex_enemy: Texture2D
var tex_elite: Texture2D
var tex_survivor: Texture2D
var tex_tile: Texture2D

var player := Vector2.ZERO
var hp := 100.0
var max_hp := 100.0
var level := 1
var xp := 0.0
var xp_next := 8.0
var wave := 0
var kills := 0
var dead := false
var facing := Vector2.RIGHT

var enemies: Array = []
var bullets: Array = []
var orbs: Array = []
var fx: Array = []
var notices: Array = []

var atk_cd := 0.0
var dash_cd := 0.0
var dash_time := 0.0
var spawn_left := 0
var spawn_timer := 0.0
var intermission := 1.2
var hurt_flash := 0.0
var invuln := 0.0
var up_flash := 0.0
var time := 0.0

# 触摸：index -> Vector2（虚拟坐标，已换算）。-2 是鼠标模拟的桌面输入。
var touches := {}
var joy_index := -1
var joy_vec := Vector2.ZERO
var atk_index := -1
var dash_index := -1
var scale_factor := 1.0


func _ready() -> void:
	tex_player = load("res://art/player.png")
	tex_enemy = load("res://art/zombie.png")
	tex_elite = load("res://art/robot.png")
	tex_survivor = load("res://art/survivor.png")
	tex_tile = load("res://art/tile.png")
	randomize()
	restart()


func restart() -> void:
	player = Vector2.ZERO
	hp = 100.0
	max_hp = 100.0
	level = 1
	xp = 0.0
	xp_next = 8.0
	wave = 0
	kills = 0
	dead = false
	facing = Vector2.RIGHT
	enemies.clear()
	bullets.clear()
	orbs.clear()
	fx.clear()
	notices.clear()
	atk_cd = 0.0
	dash_cd = 0.0
	dash_time = 0.0
	hurt_flash = 0.0
	invuln = 0.0
	spawn_left = 0
	intermission = 1.2
	joy_index = -1
	atk_index = -1
	dash_index = -1
	joy_vec = Vector2.ZERO
	touches.clear()
	notice("JOYSTICK MOVE / HOLD ATTACK / DASH", 3.0)


func notice(text: String, life: float) -> void:
	notices.append({"t": text, "life": life})


func virt(p: Vector2) -> Vector2:
	return (p - get_viewport_rect().size / 2.0) / scale_factor


func scale_now() -> float:
	var v := get_viewport_rect().size
	return max(0.25, min(v.x / VIEW.x, v.y / VIEW.y))


func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var idx: int = event.index
		var p := virt(event.position)
		if event.pressed:
			touches[idx] = p
			if dead:
				restart()
				return
			if idx == joy_index or (joy_index == -1 and p.distance_to(JOY_POS) < JOY_R * 2.2):
				joy_index = idx
				joy_vec = Vector2.ZERO
			elif p.distance_to(ATK_POS) < BTN_R * 1.3:
				atk_index = idx
			elif p.distance_to(DASH_POS) < BTN_R * 1.3:
				dash_index = idx
				try_dash()
			else:
				try_dash()
		else:
			touches.erase(idx)
			if idx == joy_index:
				joy_index = -1
				joy_vec = Vector2.ZERO
			if idx == atk_index:
				atk_index = -1
			if idx == dash_index:
				dash_index = -1
	elif event is InputEventScreenDrag:
		var idx: int = event.index
		var p := virt(event.position)
		touches[idx] = p
		if idx == joy_index:
			joy_vec = (p - JOY_POS).limit_length(JOY_R)
	elif event is InputEventMouseButton:
		var idx := -2
		var p := virt(event.position)
		if event.pressed:
			touches[idx] = p
			if dead:
				restart()
			elif p.distance_to(JOY_POS) < JOY_R * 2.2:
				joy_index = idx
				joy_vec = Vector2.ZERO
			elif p.distance_to(ATK_POS) < BTN_R * 1.3:
				atk_index = idx
			elif p.distance_to(DASH_POS) < BTN_R * 1.3:
				dash_index = idx
				try_dash()
			else:
				try_dash()
		else:
			touches.erase(idx)
			if idx == joy_index:
				joy_index = -1
				joy_vec = Vector2.ZERO
			if idx == atk_index:
				atk_index = -1
			if idx == dash_index:
				dash_index = -1
	elif event is InputEventMouseMotion:
		if joy_index == -2 and Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
			var p := virt(event.position)
			touches[-2] = p
			joy_vec = (p - JOY_POS).limit_length(JOY_R)
	elif event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_SPACE or event.keycode == KEY_SHIFT:
			try_dash()
		elif event.keycode == KEY_R and dead:
			restart()


func try_dash() -> void:
	if dead or dash_cd > 0.0:
		return
	var dir := move_dir()
	if dir == Vector2.ZERO:
		dir = facing
	dash_cd = 2.4
	dash_time = 0.18
	for i in 6:
		fx.append({"p": player, "v": -dir * randf_range(40, 140) + Vector2(randf_range(-60, 60), randf_range(-60, 60)),
			"life": 0.35, "c": Color(0.45, 0.85, 1.0)})


func move_dir() -> Vector2:
	var d := joy_vec / JOY_R
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		d.y -= 1
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		d.y += 1
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		d.x -= 1
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		d.x += 1
	return d.limit_length(1.0)


func attack_held() -> bool:
	return atk_index != -1 or Input.is_key_pressed(KEY_J) or Input.is_key_pressed(KEY_ENTER)


func start_wave() -> void:
	wave += 1
	spawn_left = 3 + wave * 2
	spawn_timer = 0.0
	notice("WAVE %d%s" % [wave, "  * ELITE *" if wave % 5 == 0 else ""], 2.0)


func spawn_enemy() -> void:
	var a := randf() * TAU
	var p := Vector2(cos(a), sin(a)) * Vector2(ARENA.x / 2.0 + 40, ARENA.y / 2.0 + 40)
	var elite := wave % 5 == 0 and spawn_left == 1
	var e := {"p": p, "hp": (55.0 + wave * 14.0) * (4.0 if elite else 1.0),
		"speed": randf_range(72, 108) + wave * 2.0, "r": 30.0 if elite else 19.0,
		"elite": elite, "cd": 0.0, "flash": 0.0}
	enemies.append(e)


func _process(delta: float) -> void:
	time += delta
	scale_factor = scale_now()
	atk_cd = max(0.0, atk_cd - delta)
	dash_cd = max(0.0, dash_cd - delta)
	dash_time = max(0.0, dash_time - delta)
	hurt_flash = max(0.0, hurt_flash - delta)
	invuln = max(0.0, invuln - delta)
	up_flash = max(0.0, up_flash - delta)
	for n in notices:
		n.life -= delta
	notices = notices.filter(func(n): return n.life > 0.0)
	if dead:
		queue_redraw()
		return

	# 玩家移动
	var dir := move_dir()
	if dir != Vector2.ZERO:
		facing = dir.normalized()
	var speed := 270.0 * (3.3 if dash_time > 0.0 else 1.0)
	player += dir * speed * delta
	player.x = clampf(player.x, -ARENA.x / 2.0, ARENA.x / 2.0)
	player.y = clampf(player.y, -ARENA.y / 2.0, ARENA.y / 2.0)

	# 自动瞄准射击
	if attack_held() and atk_cd <= 0.0:
		atk_cd = max(0.12, 0.30 - level * 0.008)
		var target: Variant = nearest_enemy(player, 420.0)
		var aim: Vector2 = facing if target == null else (target.p - player).normalized()
		for i in range(1 + int(level >= 4)):
			var v: Vector2 = aim.rotated((i - 0.5 * int(level >= 4)) * 0.14) * 720.0
			bullets.append({"p": player + aim * 22.0, "v": v, "life": 0.9,
				"dmg": 18.0 + level * 5.0})

	# 波次
	if spawn_left > 0:
		spawn_timer -= delta
		if spawn_timer <= 0.0:
			spawn_enemy()
			spawn_left -= 1
			spawn_timer = 0.6
	elif enemies.is_empty():
		intermission -= delta
		if intermission <= 0.0:
			intermission = 2.2
			start_wave()

	# 敌人
	for e in enemies:
		var to: Vector2 = player - e.p
		if to.length() > 1.0:
			e.p += to.normalized() * e.speed * delta
		e.cd = max(0.0, e.cd - delta)
		e.flash = max(0.0, e.flash - delta)
		if to.length() < e.r + 18.0 and e.cd <= 0.0:
			e.cd = 0.9
			if dash_time <= 0.0 and invuln <= 0.0:
				invuln = 0.6
				hp -= 5.0 + wave * 0.4
				hurt_flash = 0.25
				player -= to.normalized() * 22.0
				for i in 5:
					fx.append({"p": player, "v": Vector2(randf_range(-120, 120), randf_range(-120, 120)),
						"life": 0.3, "c": Color(1.0, 0.35, 0.3)})
				if hp <= 0.0:
					hp = 0.0
					dead = true
					notice("DEAD - TAP TO RESTART", 99.0)

	# 子弹
	var alive_bullets: Array = []
	for b in bullets:
		b.p += b.v * delta
		b.life -= delta
		var hit := false
		for e in enemies:
			if b.p.distance_to(e.p) < e.r + 10.0:
				e.hp -= b.dmg
				e.flash = 0.12
				e.p += b.v.normalized() * 12.0
				hit = true
				break
		if hit:
			for i in 4:
				fx.append({"p": b.p, "v": Vector2(randf_range(-90, 90), randf_range(-90, 90)),
					"life": 0.25, "c": Color(1.0, 0.85, 0.45)})
		elif b.life > 0.0 and abs(b.p.x) < ARENA.x / 2.0 + 60 and abs(b.p.y) < ARENA.y / 2.0 + 60:
			alive_bullets.append(b)
	bullets = alive_bullets

	# 死亡与掉落
	var alive_enemies: Array = []
	for e in enemies:
		if e.hp > 0.0:
			alive_enemies.append(e)
		else:
			kills += 1
			orbs.append({"p": e.p, "xp": 3.0 if e.elite else 1.0})
			for i in 8:
				fx.append({"p": e.p, "v": Vector2(randf_range(-160, 160), randf_range(-160, 160)),
					"life": 0.45, "c": Color(0.9, 0.4, 0.3) if e.elite else Color(0.8, 0.75, 0.5)})
	enemies = alive_enemies

	# 经验球
	var alive_orbs: Array = []
	for o in orbs:
		var d: Vector2 = player - o.p
		if d.length() < 150.0:
			o.p += d.normalized() * (200.0 + 260.0 * (1.0 - d.length() / 150.0)) * delta
		if d.length() < 26.0:
			xp += o.xp
			if xp >= xp_next:
				xp -= xp_next
				xp_next *= 1.35
				level += 1
				max_hp += 8.0
				hp = min(max_hp, hp + 22.0)
				up_flash = 1.2
				notice("LEVEL UP %d  (ATK SPD / DMG / MULTISHOT)" % level, 1.8)
		else:
			alive_orbs.append(o)
	orbs = alive_orbs

	var alive_fx: Array = []
	for f in fx:
		f.p += f.v * delta
		f.v *= 1.0 - 2.5 * delta
		f.life -= delta
		if f.life > 0.0:
			alive_fx.append(f)
	fx = alive_fx
	queue_redraw()


func nearest_enemy(from: Vector2, dist: float) -> Variant:
	var best = null
	var bd := dist
	for e in enemies:
		var d := from.distance_to(e.p)
		if d < bd:
			bd = d
			best = e
	return best


func sprite(tex: Texture2D, p: Vector2, rot: float, sz: float, mod := Color.WHITE) -> void:
	if tex == null:
		return
	# draw_set_transform 是绝对覆盖（不与外层相乘），这里手动合成外层缩放 + 精灵自身变换。
	var origin := get_viewport_rect().size / 2.0
	draw_set_transform(origin + p * scale_factor, rot, Vector2(scale_factor * sz, scale_factor * sz))
	draw_texture(tex, -tex.get_size() / 2.0, mod)
	draw_set_transform(origin, 0.0, Vector2(scale_factor, scale_factor))


func circle(p: Vector2, r: float, c: Color) -> void:
	draw_circle(p, r, c)


func _draw() -> void:
	var vp := get_viewport_rect().size
	scale_factor = scale_now()
	draw_set_transform(vp / 2.0, 0.0, Vector2(scale_factor, scale_factor))
	var font := ThemeDB.fallback_font
	# 背景与竞技场
	draw_rect(Rect2(-VIEW.x / 2.0, -VIEW.y / 2.0, VIEW.x, VIEW.y), Color(0.055, 0.07, 0.1))
	if tex_tile != null:
		var ts := tex_tile.get_size()
		for x in range(-8, 9):
			for y in range(-5, 6):
				draw_texture(tex_tile, Vector2(x * ts.x * 4 - ts.x / 2.0, y * ts.y * 4 - ts.y / 2.0), Color(1, 1, 1, 0.12))
	draw_rect(Rect2(-ARENA.x / 2.0, -ARENA.y / 2.0, ARENA.x, ARENA.y), Color(0.09, 0.11, 0.15), false, 3.0)

	for o in orbs:
		circle(o.p, 7.0, Color(0.4, 0.9, 0.65))
		circle(o.p, 3.0, Color(0.9, 1.0, 0.95))
	for f in fx:
		circle(f.p, 4.0 * f.life / 0.45 + 1.0, Color(f.c, f.life * 1.6))
	for b in bullets:
		circle(b.p, 6.0, Color(1.0, 0.88, 0.45))
		circle(b.p, 12.0, Color(1.0, 0.7, 0.2, 0.18))
	for e in enemies:
		var tex := tex_elite if e.elite else tex_enemy
		var sz := 1.6 if e.elite else 0.9
		sprite(tex, e.p, (player - e.p).angle() + PI / 2.0, sz, Color(1, 0.6, 0.6) if e.flash > 0.0 else Color.WHITE)
		if e.elite:
			draw_rect(Rect2(e.p.x - 30, e.p.y - 44, 60, 6), Color(0.25, 0.1, 0.12))
			draw_rect(Rect2(e.p.x - 30, e.p.y - 44, 60 * clampf(e.hp / (55.0 + wave * 14.0) / 4.0, 0, 1), 6), Color(1, 0.4, 0.35))

	# 玩家
	var pc := Color(1, 1, 1) if hurt_flash <= 0.0 else Color(1, 0.5, 0.5)
	if dash_time > 0.0:
		pc = Color(0.55, 0.9, 1.0)
	sprite(tex_player, player, facing.angle() + PI / 2.0, 1.05, pc)
	if dash_time > 0.0:
		draw_arc(player, 34, 0, TAU, 24, Color(0.5, 0.9, 1.0, 0.7), 3.0)

	# HUD
	draw_rect(Rect2(-600, -340, 300, 20), Color(0.18, 0.18, 0.22))
	draw_rect(Rect2(-600, -340, 300 * clampf(hp / max_hp, 0, 1), 20), Color(0.9, 0.28, 0.3))
	draw_string(font, Vector2(-596, -322), "HP %d / %d" % [roundi(hp), roundi(max_hp)], 0, -1, 15, Color.WHITE)
	draw_string(font, Vector2(300, -322), "WAVE %d   KILLS %d   LV %d" % [wave, kills, level], 0, -1, 18, Color(0.85, 0.9, 1.0))
	draw_rect(Rect2(300, -308, 290, 8), Color(0.2, 0.2, 0.25))
	draw_rect(Rect2(300, -308, 290 * clampf(xp / xp_next, 0, 1), 8), Color(0.4, 0.9, 0.65))

	# 摇杆 + 按钮
	var joy_draw := JOY_POS if joy_index == -1 else JOY_POS + joy_vec
	circle(JOY_POS, JOY_R, Color(0.5, 0.6, 0.8, 0.13))
	draw_arc(JOY_POS, JOY_R, 0, TAU, 32, Color(0.6, 0.7, 0.95, 0.35), 3.0)
	circle(joy_draw, 38.0, Color(0.65, 0.8, 1.0, 0.45))
	circle(ATK_POS, BTN_R, Color(1.0, 0.5, 0.25, 0.28 if atk_index == -1 else 0.6))
	draw_string(font, ATK_POS + Vector2(-30, 8), "ATK", 0, -1, 22, Color.WHITE)
	circle(DASH_POS, BTN_R - 12, Color(0.35, 0.8, 1.0, 0.2 if dash_cd > 0.0 else 0.42))
	draw_string(font, DASH_POS + Vector2(-30, 8), "DASH", 0, -1, 20, Color.WHITE)
	if dash_cd > 0.0:
		draw_string(font, DASH_POS + Vector2(-10, 38), "%.1f" % dash_cd, 0, -1, 14, Color(0.8, 0.9, 1.0))

	for i in notices.size():
		var n = notices[i]
		draw_string(font, Vector2(-260, -250 + i * 28), n.t, 0, -1, 20,
			Color(1.0, 0.9, 0.6, min(1.0, n.life)))
	if up_flash > 0.0:
		draw_string(font, Vector2(-90, 40), "LEVEL UP", 0, -1, 46, Color(0.5, 1.0, 0.7, up_flash))
	if dead:
		draw_rect(Rect2(-VIEW.x / 2.0, -VIEW.y / 2.0, VIEW.x, VIEW.y), Color(0, 0, 0, 0.6))
		draw_string(font, Vector2(-170, -30), "DEAD  /  WAVE %d  /  %d KILLS" % [wave, kills], 0, -1, 34, Color.WHITE)
		draw_string(font, Vector2(-150, 30), "TAP OR PRESS R TO RESTART", 0, -1, 24, Color(0.8, 0.85, 1.0))
