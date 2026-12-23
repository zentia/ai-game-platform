extends CanvasLayer
# Loading screen script is heavily dependent on Cogito Scene Manager and scene states.
# MODIFY AT YOUR OWN RISK. Besides the forced_delay, there aren't really any tweakable parameters here.


## Adds a forced wait time to the loading screen. Used to avoid loading screen flickering if load time is too short.
@export var forced_delay : float = 0.5

var next_scene_path : String
var connector_name : String
var next_scene_state_filename : String
var passed_slot : String
var load_mode

func _ready():
	if OS.has_feature("web"):
		JavaScriptBridge.eval("fetch('/__diag?d=LOADSCREEN_BUS_SFX=" + str(AudioServer.get_bus_index("SFX")) + "_MUSIC=" + str(AudioServer.get_bus_index("Music")) + "_COUNT=" + str(AudioServer.bus_count) + "')")
	if OS.has_feature("web"):
		# Web 单线程导出没有真正的后台加载线程：load_threaded_request 可能一直停在
		# IN_PROGRESS 或变成 FAILED，而原来的 _process 只处理 LOADED，于是永久 LOADING。
		# 直接同步加载并在失败时退出加载画面。
		set_process(false)
		_finish.call_deferred()
	else:
		ResourceLoader.load_threaded_request(next_scene_path) # Start loading the next scene


func _process(_delta):
	var status := ResourceLoader.load_threaded_get_status(next_scene_path)
	if status == ResourceLoader.THREAD_LOAD_LOADED:
		set_process(false)
		_finish()
	elif status == ResourceLoader.THREAD_LOAD_FAILED or status == ResourceLoader.THREAD_LOAD_INVALID_RESOURCE:
		CogitoGlobals.debug_log(true, "loading_screen.gd", "Threaded load failed: " + next_scene_path)
		set_process(false)
		queue_free() # 别把玩家卡在 LOADING 画面


func _finish() -> void:
	_report("begin " + next_scene_path)
	CogitoGlobals.debug_log(true, "loading_screen.gd", "Attempting to load " + next_scene_path)
	await get_tree().create_timer(forced_delay).timeout
	_report("timer")
	var new_scene_packed: PackedScene
	if OS.has_feature("web"):
		new_scene_packed = load(next_scene_path) as PackedScene
	else:
		new_scene_packed = ResourceLoader.load_threaded_get(next_scene_path) as PackedScene
	if not new_scene_packed:
		CogitoGlobals.debug_log(true, "loading_screen.gd", "Failed to load " + next_scene_path)
		queue_free()
		return
	_report("loaded")
	var new_scene_node = new_scene_packed.instantiate()
	_report("instantiated")
	var current_scene = get_tree().current_scene # Stores currently active scene so it can be set later
	get_tree().get_root().add_child(new_scene_node) # Adds the instatiated new scene as a node.
	_report("add_child")
	
	CogitoGlobals.debug_log(true, "loading_screen.gd", "Load_mode is " + str(load_mode) )
	
	#If load_mode asks for it, scene state will be loaded.
	if load_mode != 2: #Checking that load_mode is not set to 2 which would ignore scene states.
		
		next_scene_state_filename = new_scene_node.get_name()
		
		# This flag is used if the scene transition was called from loading a save
		if load_mode == 1: #Load_Mode one is attempting to load a save
			CogitoGlobals.debug_log(true, "loading_screen.gd", "Attempting to load a save for passsed_slot " + passed_slot)
			CogitoSceneManager._current_scene_name = new_scene_node.name #Manually setting new scene name
			CogitoSceneManager.loading_saved_game(passed_slot)
		else:
			CogitoGlobals.debug_log(true, "loading_screen.gd", "Attempting to load scene state: " + next_scene_state_filename)
			CogitoSceneManager.load_scene_state(next_scene_state_filename,"temp") # Loading temp scene state
			CogitoSceneManager.load_player_state(CogitoSceneManager._current_player_node,"temp") # Loading temp player state.
	
	get_tree().current_scene = new_scene_node # Assigns new scene as current scene
	_report("current_scene")
	
	if connector_name != "": #If a connector name has been passed, move the player to it. This requires the target scene to have a cogito scene script attached to it's root scene node.
		new_scene_node.move_player_to_connector(connector_name)
		
	current_scene.queue_free() # Removing previous scene.
	_report("done")


func _report(msg: String) -> void:
	if OS.has_feature("web"):
		JavaScriptBridge.eval("fetch('/__diag?d=LOADSCREEN_" + msg.replace("'", " ") + "')")


	if OS.has_feature("web"):
		JavaScriptBridge.eval("fetch('/__diag?d=' + encodeURIComponent('LOADSCREEN " + msg.replace("'", " ") + "'))")
