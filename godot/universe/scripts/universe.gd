extends Node3D

# Pure universe view: rotate + zoom, nothing else. No HUD, no buttons, no
# other modes. Touch input is handled directly here (two-finger pinch, one
# finger drag) so no Control/GUI layer can swallow the gestures.

const SUN_R := 180.0
const MIN_DIST := 700.0
const MAX_DIST := 60000.0
const ZOOM_SMOOTH := 10.0
const PINCH_GAIN := 1.0
const PINCH_DEADZONE := 0.001
const DRAG_SPEED := 0.006
const WHEEL_STEP := 0.10

var cam: Camera3D
var bodies: Array = []
var cam_dist := 9200.0
var cam_dist_target := 9200.0
var cam_yaw := 0.0
var cam_pitch := -0.42
var animate := true

var _touches := {}
var _pinch_prev := -1.0
var _mouse_dragging := false
var _mouse_last := Vector2.ZERO

func _ready() -> void:
    _build_environment()
    _build()
    _place_camera()

func _build_environment() -> void:
    var we := WorldEnvironment.new()
    var env := Environment.new()
    env.background_mode = Environment.BG_SKY
    var sky := Sky.new()
    var pano := PanoramaSkyMaterial.new()
    pano.panorama = load("res://assets/starfield.png")
    sky.sky_material = pano
    env.sky = sky
    env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
    env.ambient_light_color = Color(0.12, 0.13, 0.18)
    we.environment = env
    add_child(we)

func _build() -> void:
    var sun := MeshInstance3D.new()
    sun.name = "Sun"
    var sm := SphereMesh.new()
    sm.radius = SUN_R
    sm.height = SUN_R * 2.0
    sm.radial_segments = 48
    sm.rings = 24
    sun.mesh = sm
    var sunmat := StandardMaterial3D.new()
    sunmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    sunmat.albedo_color = Color(1.0, 0.82, 0.42)
    sunmat.emission_enabled = true
    sunmat.emission = Color(1.0, 0.62, 0.20)
    sunmat.emission_energy_multiplier = 2.4
    sun.material_override = sunmat
    add_child(sun)

    var glow := MeshInstance3D.new()
    glow.name = "SunGlow"
    var gm := SphereMesh.new()
    gm.radius = SUN_R * 2.1
    gm.height = SUN_R * 4.2
    gm.radial_segments = 32
    gm.rings = 16
    glow.mesh = gm
    var gmat := StandardMaterial3D.new()
    gmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    gmat.albedo_color = Color(1.0, 0.62, 0.22, 0.16)
    gmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
    gmat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    gmat.cull_mode = BaseMaterial3D.CULL_FRONT
    glow.material_override = gmat
    add_child(glow)

    var light := OmniLight3D.new()
    light.name = "SunLight"
    light.light_energy = 3.0
    light.omni_range = 30000.0
    light.light_color = Color(1.0, 0.92, 0.78)
    add_child(light)

    var defs := [
        ["Mercury", 20.0, 380.0, 1.60, Color(0.62, 0.60, 0.56), false],
        ["Venus", 33.0, 620.0, 1.18, Color(0.86, 0.72, 0.45), false],
        ["Earth", 35.0, 880.0, 1.00, Color(0.30, 0.56, 0.88), false],
        ["Mars", 26.0, 1180.0, 0.80, Color(0.78, 0.36, 0.24), false],
        ["Jupiter", 96.0, 1780.0, 0.44, Color(0.82, 0.66, 0.48), false],
        ["Saturn", 82.0, 2420.0, 0.32, Color(0.88, 0.78, 0.56), true],
        ["Uranus", 56.0, 3100.0, 0.23, Color(0.55, 0.82, 0.86), false],
        ["Neptune", 54.0, 3800.0, 0.18, Color(0.34, 0.48, 0.86), false],
    ]
    for i in range(defs.size()):
        var d: Array = defs[i]
        var p := Node3D.new()
        p.name = d[0]
        var mi := MeshInstance3D.new()
        var pm := SphereMesh.new()
        pm.radius = float(d[1])
        pm.height = float(d[1]) * 2.0
        pm.radial_segments = 32
        pm.rings = 16
        mi.mesh = pm
        var mat := StandardMaterial3D.new()
        mat.albedo_color = d[4]
        mat.roughness = 0.85
        mat.emission_enabled = true
        mat.emission = d[4]
        mat.emission_energy_multiplier = 0.45
        mi.material_override = mat
        p.add_child(mi)
        if d[5]:
            var ring := MeshInstance3D.new()
            var tm := TorusMesh.new()
            tm.inner_radius = float(d[1]) * 1.5
            tm.outer_radius = float(d[1]) * 2.3
            tm.rings = 8
            tm.ring_segments = 48
            ring.mesh = tm
            var rm := StandardMaterial3D.new()
            rm.albedo_color = Color(0.82, 0.76, 0.60, 0.85)
            rm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
            ring.material_override = rm
            ring.rotate_x(deg_to_rad(22.0))
            p.add_child(ring)
        var angle: float = float(i) * 1.1
        p.position = Vector3(cos(angle) * float(d[2]), 0.0, sin(angle) * float(d[2]))
        add_child(p)
        bodies.append({"node": p, "orbit": float(d[2]), "speed": float(d[3]),
                       "angle": angle})
        _add_orbit(float(d[2]))

    cam = Camera3D.new()
    cam.name = "UniverseCamera"
    cam.fov = 68.0
    cam.near = 1.0
    cam.far = 200000.0
    cam.current = true
    add_child(cam)

func _add_orbit(r: float) -> void:
    var st := SurfaceTool.new()
    st.begin(Mesh.PRIMITIVE_LINE_STRIP)
    for i in range(129):
        var a: float = float(i) / 128.0 * TAU
        st.add_vertex(Vector3(cos(a) * r, 0.0, sin(a) * r))
    var line := MeshInstance3D.new()
    line.mesh = st.commit()
    var mat := StandardMaterial3D.new()
    mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mat.albedo_color = Color(0.48, 0.58, 0.78, 0.8)
    mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
    line.material_override = mat
    add_child(line)

func _place_camera() -> void:
    if cam == null: return
    var d := Vector3(sin(cam_yaw) * cos(cam_pitch), -sin(cam_pitch),
                     cos(cam_yaw) * cos(cam_pitch))
    cam.position = d * cam_dist
    cam.look_at(Vector3.ZERO, Vector3(0, 1, 0))

func zoom(delta: float) -> void:
    # Multiplicative zoom on the eased target; wheel and pinch share one path.
    cam_dist_target = clampf(cam_dist_target * exp(delta), MIN_DIST, MAX_DIST)

func rotate_view(dyaw: float, dpitch: float) -> void:
    cam_yaw -= dyaw
    cam_pitch = clampf(cam_pitch + dpitch, -1.45, 1.45)
    _place_camera()

func _sync_pinch() -> void:
    if _touches.size() < 2:
        _pinch_prev = -1.0
        return
    var pts := _touches.values()
    var d: float = pts[0].distance_to(pts[1])
    if d < 1.0: return
    if _pinch_prev > 0.0:
        # Ratio-based (log space): screen-size/DPI independent and 1:1 with
        # the fingers. Absolute pixel deltas were the old broken behaviour.
        var dz: float = clampf(-log(d / _pinch_prev) * PINCH_GAIN, -0.4, 0.4)
        if absf(dz) > PINCH_DEADZONE:
            zoom(dz)
    _pinch_prev = d

func _input(event: InputEvent) -> void:
    if event is InputEventScreenTouch:
        if event.pressed:
            _touches[event.index] = event.position
        else:
            _touches.erase(event.index)
        _sync_pinch()
    elif event is InputEventScreenDrag and _touches.has(event.index):
        _touches[event.index] = event.position
        if _touches.size() >= 2:
            _sync_pinch()
        else:
            rotate_view(-event.relative.x * DRAG_SPEED, -event.relative.y * DRAG_SPEED)
    elif event is InputEventMouseButton:
        if event.button_index == MOUSE_BUTTON_WHEEL_UP:
            zoom(-WHEEL_STEP)
        elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
            zoom(WHEEL_STEP)
        elif event.button_index == MOUSE_BUTTON_LEFT:
            _mouse_dragging = event.pressed
            _mouse_last = event.position
    elif event is InputEventMouseMotion and _mouse_dragging:
        rotate_view(-event.relative.x * DRAG_SPEED, -event.relative.y * DRAG_SPEED)
    elif event is InputEventKey and event.pressed:
        if event.keycode == KEY_LEFT: rotate_view(-0.12, 0.0)
        elif event.keycode == KEY_RIGHT: rotate_view(0.12, 0.0)
        elif event.keycode == KEY_UP: rotate_view(0.0, 0.10)
        elif event.keycode == KEY_DOWN: rotate_view(0.0, -0.10)

func _process(delta: float) -> void:
    var k: float = 1.0 - exp(-ZOOM_SMOOTH * delta)
    cam_dist = exp(lerpf(log(cam_dist), log(cam_dist_target), k))
    if absf(log(cam_dist / cam_dist_target)) < 0.0005:
        cam_dist = cam_dist_target
    _place_camera()
    if not animate: return
    for b in bodies:
        b["angle"] += b["speed"] * delta * 0.12
        var a: float = b["angle"]
        var node: Node3D = b["node"]
        node.position = Vector3(cos(a) * b["orbit"], 0.0, sin(a) * b["orbit"])
        node.rotate_y(delta * 0.4)
