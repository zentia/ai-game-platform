extends Node3D
"""原生 pck 的热重载 bootloader。

--main-pack 在引擎启动时就固定，pck 内的脚本没法被覆盖。这里把整个场景放在一个
World 子节点上，脚本从 18082 拉源码动态编译，轮询目录的 __build 自动换脚本；
改 GDScript 后运行中的游戏直接换画面，不用重新进游戏、也不用重新导出 pck。
网络不通或源码编译失败时一律用 pck 内置脚本兜底，离线照样能玩。
"""

const BASE := "http://127.0.0.1:18082/megastructure/"
const EMBEDDED = preload("res://megastructure.gd")

var world: Node3D
var req: HTTPRequest
var timer: Timer
var build: String = ""
var mode: int = 0            # 0 = 拉 __build，1 = 拉源码
var busy: bool = false
var swaps: int = 0

func _ready() -> void:
	_swap(EMBEDDED)
	req = HTTPRequest.new()
	req.timeout = 4.0
	add_child(req)
	req.request_completed.connect(_on_request)
	timer = Timer.new()
	timer.wait_time = 1.5
	timer.autostart = true
	add_child(timer)
	timer.timeout.connect(_poll)
	_poll()

func _swap(s: GDScript) -> void:
	if world != null and is_instance_valid(world):
		remove_child(world)
		world.queue_free()
	world = Node3D.new()
	world.name = "World"
	world.set_script(s)
	add_child(world)          # 触发新脚本的 _ready()，整场景重建
	swaps += 1

func _poll() -> void:
	if busy or req == null:
		return
	mode = 0
	busy = true
	if req.request(BASE + "__build?t=" + str(Time.get_ticks_msec())) != OK:
		busy = false

func _on_request(result: int, code: int, _headers: PackedStringArray, body: PackedByteArray) -> void:
	busy = false
	if result != HTTPRequest.RESULT_SUCCESS or code != 200:
		return
	var text := body.get_string_from_utf8().strip_edges()
	if mode == 0:
		if text.is_empty():
			return
		# 首次启动也要拉一次源码：否则冷启动只会用 pck 内置脚本，
		# 直到进入游戏之后恰好又有一次 __build 变化才会换画面。
		if build.is_empty() or text != build:
			build = text
			mode = 1
			busy = true
			if req.request(BASE + "megastructure.gd?t=" + str(Time.get_ticks_msec())) != OK:
				busy = false
		return
	var s := GDScript.new()
	s.source_code = text
	if s.reload() != OK or not s.can_instantiate():
		print("[megastructure-hot] compile failed, keep current scene")
		return
	_swap(s)
	print("[megastructure-hot] swapped to live script swaps=%d" % swaps)
