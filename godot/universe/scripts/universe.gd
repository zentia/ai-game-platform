extends Node3D

# Pure universe view: rotate + zoom, nothing else. No HUD, no buttons, no
# other modes. Touch input is handled directly here (two-finger pinch, one
# finger drag) so no Control/GUI layer can swallow the gestures.

const SUN_R := 180.0
const MIN_DIST := 45.0
const SUN_SAFE_DIST := 500.0
const MOON_ORBIT := 130.0
const MOON_R := 9.0
const MAX_DIST := 3.0e11
# The solar system sits on an outer arm, ~0.53 R from the galactic centre.
const GALAXY_CENTER := Vector3(-26000.0, -1200.0, -9000.0)
const GALAXY_R := 52000.0
const ARMS := 4
const STARS_PER_ARM := 1400
const CORE_STARS := 1200
const GALAXY_FADE_FROM := 12000.0
const GALAXY_FADE_TO := 60000.0
const CLUSTER_FADE_FROM := 4.0e5
const CLUSTER_FADE_TO := 2.0e6
const WEB_FADE_FROM := 3.0e7
const WEB_FADE_TO := 2.0e9
const OBSERVABLE_R := 4.65e10
const HORIZON_FADE_FROM := 2.0e10
const HORIZON_FADE_TO := 1.2e11
const ZOOM_SMOOTH := 10.0
const PINCH_GAIN := 1.0
const PINCH_DEADZONE := 0.001
const DRAG_SPEED := 0.006
const WHEEL_STEP := 0.10

var cam: Camera3D
var bodies: Array = []
var earth_body: Node3D
var moon: Node3D
var moon_angle := 0.0
var galaxy: Node3D
var galaxy_mat: StandardMaterial3D
var galaxy_core: MeshInstance3D
var sun_marker: MeshInstance3D
var cluster_mat: StandardMaterial3D
var web_mat: StandardMaterial3D
var horizon_mat: StandardMaterial3D
var cam_dist := 9200.0
var cam_dist_target := 9200.0
var cam_yaw := 0.0
var cam_pitch := -0.42
var cam_focus := Vector3.ZERO
var animate := true

var _touches := {}
var _pinch_prev := -1.0
var _pinch_active := false
var _mouse_dragging := false
var _mouse_last := Vector2.ZERO

func _ready() -> void:
    _build_environment()
    _build()
    # Dev-only entry point for screenshots: `godot ... -- --focus=Earth --dist=60`.
    # No effect in the Web export (user args are empty there).
    for a in OS.get_cmdline_user_args():
        if a.begins_with("--focus="):
            var n := get_node_or_null(a.substr(8))
            if n != null: cam_focus = n.position
        elif a.begins_with("--dist="):
            cam_dist_target = float(a.substr(7))
            cam_dist = cam_dist_target
    _place_camera()

func _build_environment() -> void:
    var we := WorldEnvironment.new()
    var env := Environment.new()
    # No skybox texture: the background is real geometry (distant galaxies
    # in the deep field), so rotating the camera gives genuine parallax.
    env.background_mode = Environment.BG_COLOR
    env.background_color = Color(0.004, 0.005, 0.010)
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

    # Procedural planet surfaces: no textures, one shared shader with per-body
    # uniforms. Terrestrial bodies get continents/oceans/clouds/ice caps,
    # gas giants get banded turbulence.
    var planet_shader := Shader.new()
    planet_shader.code = """
shader_type spatial;
uniform vec3 c1;
uniform vec3 c2;
uniform float style;
uniform float seed;
uniform float bands;
uniform float features;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; }
    return s;
}
void fragment() {
    vec2 uv = UV;
    vec2 q = vec2(uv.x * 2.0, uv.y);
    float n = fbm(q * vec2(9.0, 6.0) + seed);
    vec3 col;
    if (style < 0.5) {
        float land = smoothstep(0.46, 0.54, n);
        col = mix(c1, c2, land);
        col = mix(col, c2 * vec3(1.15, 0.95, 0.70),
                  smoothstep(0.62, 0.78, n) * land * 0.6);
        float lat = abs(uv.y - 0.5) * 2.0;
        col = mix(col, vec3(0.90, 0.94, 0.98),
                  smoothstep(0.80, 0.96, lat) * features);
        float cl = fbm(q * vec2(16.0, 10.0) + vec2(seed * 1.7 + 4.0, 2.0));
        col = mix(col, vec3(1.0), smoothstep(0.60, 0.74, cl) * 0.55 * features);
    } else {
        float b = sin(uv.y * bands + fbm(q * vec2(6.0, 4.0) + seed) * 3.0);
        col = mix(c1, c2, 0.5 + 0.5 * b);
        col *= 0.9 + 0.2 * fbm(q * vec2(20.0, 8.0) + seed);
    }
    ALBEDO = col;
    EMISSION = col * 0.30;
    ROUGHNESS = 0.9;
}
"""
    # name: [deep/base colour, land/high colour, style, band frequency]
    var surfaces := {
        "Mercury": [Vector3(0.26, 0.25, 0.23), Vector3(0.62, 0.60, 0.56), 0.0, 0.0],
        "Venus": [Vector3(0.68, 0.54, 0.32), Vector3(0.95, 0.85, 0.60), 0.0, 0.0],
        "Earth": [Vector3(0.03, 0.16, 0.40), Vector3(0.16, 0.42, 0.18), 0.0, 0.0],
        "Mars": [Vector3(0.42, 0.18, 0.11), Vector3(0.78, 0.40, 0.24), 0.0, 0.0],
        "Jupiter": [Vector3(0.60, 0.46, 0.32), Vector3(0.92, 0.80, 0.62), 1.0, 34.0],
        "Saturn": [Vector3(0.60, 0.52, 0.34), Vector3(0.94, 0.86, 0.66), 1.0, 28.0],
        "Uranus": [Vector3(0.38, 0.64, 0.70), Vector3(0.70, 0.88, 0.90), 1.0, 18.0],
        "Neptune": [Vector3(0.16, 0.28, 0.64), Vector3(0.42, 0.60, 0.92), 1.0, 20.0],
    }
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
        var mat := ShaderMaterial.new()
        mat.shader = planet_shader
        var sd: Array = surfaces[d[0]]
        mat.set_shader_parameter("c1", sd[0])
        mat.set_shader_parameter("c2", sd[1])
        mat.set_shader_parameter("style", sd[2])
        mat.set_shader_parameter("bands", sd[3])
        mat.set_shader_parameter("seed", float(i) * 3.7)
        mat.set_shader_parameter("features", 1.0 - sd[2])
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
        if d[0] == "Earth": earth_body = p
        bodies.append({"node": p, "orbit": float(d[2]), "speed": float(d[3]),
                       "angle": angle})
        _add_orbit(float(d[2]))

    # Earth's moon: a separate world-space node so it does not inherit the
    # planet's spin. The same surface shader with grey tones and no clouds/ice
    # gives a cratered look without any texture.
    moon = Node3D.new()
    moon.name = "Moon"
    var mm := MeshInstance3D.new()
    var msm := SphereMesh.new()
    msm.radius = MOON_R
    msm.height = MOON_R * 2.0
    msm.radial_segments = 24
    msm.rings = 12
    mm.mesh = msm
    var mmat := ShaderMaterial.new()
    mmat.shader = planet_shader
    mmat.set_shader_parameter("c1", Vector3(0.26, 0.26, 0.28))
    mmat.set_shader_parameter("c2", Vector3(0.72, 0.72, 0.74))
    mmat.set_shader_parameter("style", 0.0)
    mmat.set_shader_parameter("bands", 0.0)
    mmat.set_shader_parameter("seed", 11.3)
    mmat.set_shader_parameter("features", 0.0)
    mm.material_override = mmat
    moon.add_child(mm)
    add_child(moon)

    cam = Camera3D.new()
    cam.name = "UniverseCamera"
    cam.fov = 68.0
    cam.near = 1.0
    cam.far = 600000.0
    cam.current = true
    add_child(cam)
    _build_galaxy()
    _build_cluster()
    _build_web()
    _build_horizon()

func _emit_galaxy(st: SurfaceTool, rng: RandomNumberGenerator, center: Vector3,
        radius: float, count: int, spiral: bool, tint: Color) -> void:
    var b := Basis.from_euler(Vector3(rng.randf_range(-0.7, 0.7),
                                      rng.randf() * TAU,
                                      rng.randf_range(-0.7, 0.7)))
    for i in range(count):
        var t: float = rng.randf()
        var r: float = pow(t, 0.7) * radius
        var a: float
        if spiral:
            a = float(i % 3) * TAU / 3.0 + log(1.0 + t * 10.0) * 2.4 \
                    + rng.randf_range(-0.25, 0.25)
        else:
            a = rng.randf() * TAU
        var flat: float = 0.12 if spiral else 0.55
        var local := Vector3(cos(a) * r, rng.randf_range(-1.0, 1.0) * radius * flat,
                            sin(a) * r)
        st.set_color(tint * rng.randf_range(0.7, 1.1))
        st.add_vertex(center + b * local)

func _build_cluster() -> void:
    # Local Group and nearby galaxies at ~1 unit = 1 light-year, so M31 sits
    # ~2.5 million units away. All points share ONE PRIMITIVE_POINTS mesh.
    var defs := [
        ["M31", Vector3(2.20e6, 1.20e5, -8.0e5), 74000.0, 1500, true, Color(1.0, 0.88, 0.72)],
        ["M33", Vector3(2.50e6, -2.0e5, 8.0e5), 34000.0, 700, true, Color(0.85, 0.90, 1.0)],
        ["LMC", Vector3(1.20e5, -1.4e5, 1.0e5), 8000.0, 400, false, Color(0.80, 0.90, 1.0)],
        ["SMC", Vector3(1.60e5, -1.8e5, 5.0e4), 5500.0, 300, false, Color(0.90, 0.85, 1.0)],
        ["M81", Vector3(-3.0e6, 6.0e5, 2.20e6), 60000.0, 900, true, Color(1.0, 0.90, 0.75)],
        ["NGC253", Vector3(-1.8e6, -8.0e5, -2.4e6), 45000.0, 600, true, Color(0.90, 0.95, 1.0)],
        ["CenA", Vector3(1.0e6, -2.2e6, -1.5e6), 50000.0, 700, false, Color(1.0, 0.84, 0.70)],
        ["Maffei1", Vector3(-2.4e6, 1.4e6, -1.0e6), 30000.0, 400, false, Color(1.0, 0.86, 0.75)],
        ["Sculptor", Vector3(-6.0e5, 1.8e6, 2.6e6), 38000.0, 500, true, Color(0.88, 0.92, 1.0)],
        ["M101", Vector3(2.8e6, 2.4e6, 1.8e6), 68000.0, 800, true, Color(0.95, 0.92, 0.85)],
        ["NGC6822", Vector3(1.6e6, -1.4e6, 6.0e5), 9000.0, 300, false, Color(0.85, 0.92, 1.0)],
        ["IC10", Vector3(2.2e6, 3.0e5, -1.1e6), 6000.0, 250, false, Color(0.90, 0.90, 1.0)],
        ["WLM", Vector3(2.9e6, -1.6e6, 1.4e6), 7000.0, 250, false, Color(0.85, 0.90, 1.0)],
        ["Maffei2", Vector3(-2.6e6, 1.5e6, -1.2e6), 22000.0, 350, true, Color(1.0, 0.87, 0.72)],
        ["Circinus", Vector3(1.3e6, -3.2e6, -2.0e6), 28000.0, 350, true, Color(0.92, 0.94, 1.0)],
        ["NGC55", Vector3(-1.2e6, 1.9e6, 3.0e6), 26000.0, 350, true, Color(0.90, 0.93, 1.0)],
    ]
    # Nearby galaxy groups beyond the Local Group, distributed in loose
    # clusters rather than uniformly (the real neighbourhood is clumped).
    var groups := [
        [Vector3(9.0e6, 2.0e6, -4.0e6), 1.5e6, 6],
        [Vector3(-1.1e7, -3.0e6, 5.0e6), 2.0e6, 7],
        [Vector3(2.0e7, 8.0e6, 1.2e7), 3.0e6, 8],
        [Vector3(-2.4e7, 1.0e7, -1.6e7), 3.5e6, 8],
        [Vector3(6.0e6, -2.6e7, 2.0e7), 3.0e6, 7],
        [Vector3(-4.0e7, -1.2e7, 3.0e7), 4.0e6, 8],
        [Vector3(5.0e7, 1.5e7, -2.0e7), 5.0e6, 8],
    ]
    var st := SurfaceTool.new()
    st.begin(Mesh.PRIMITIVE_POINTS)
    var rng := RandomNumberGenerator.new()
    rng.seed = 20261222
    for d in defs:
        _emit_galaxy(st, rng, d[1], float(d[2]), int(d[3]), d[4], d[5])
    for g in groups:
        var center: Vector3 = g[0]
        var spread: float = float(g[1])
        for k in range(int(g[2])):
            var c := center + Vector3(rng.randf_range(-spread, spread),
                                      rng.randf_range(-spread, spread) * 0.5,
                                      rng.randf_range(-spread, spread))
            var tint := Color(rng.randf_range(0.8, 1.0), rng.randf_range(0.82, 1.0), 1.0)
            _emit_galaxy(st, rng, c, rng.randf_range(9000.0, 38000.0),
                    rng.randi_range(150, 400), rng.randf() > 0.45, tint)
    var galaxies := MeshInstance3D.new()
    galaxies.name = "OtherGalaxies"
    galaxies.mesh = st.commit()
    var mat := StandardMaterial3D.new()
    mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mat.vertex_color_use_as_albedo = true
    mat.use_point_size = true
    mat.point_size = 3.0
    mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    mat.albedo_color = Color(0, 0, 0)
    galaxies.material_override = mat
    add_child(galaxies)
    cluster_mat = mat

func _emit_filament(st: SurfaceTool, rng: RandomNumberGenerator,
        a: Vector3, b: Vector3, count: int) -> void:
    for i in range(count):
        var t: float = rng.randf()
        var w: float = 3.0e7 * (0.4 + 0.6 * sin(t * PI))
        var p: Vector3 = a.lerp(b, t) + Vector3(rng.randf_range(-w, w),
                rng.randf_range(-w, w), rng.randf_range(-w, w))
        st.set_color(Color(0.62, 0.72, 1.0) * rng.randf_range(0.6, 1.0))
        st.add_vertex(p)

func _build_web() -> void:
    # Largest scale: galaxy-cluster nodes joined by filaments (cosmic web),
    # spanning ~1e9..1e10 light-years. One POINTS mesh, one draw call.
    var rng := RandomNumberGenerator.new()
    rng.seed = 20261223
    var nodes: Array = []
    for i in range(18):
        var dir := Vector3(rng.randf_range(-1.0, 1.0), rng.randf_range(-1.0, 1.0),
                           rng.randf_range(-1.0, 1.0)).normalized()
        nodes.append(dir * rng.randf_range(1.5e9, 9.0e9))
    var st := SurfaceTool.new()
    st.begin(Mesh.PRIMITIVE_POINTS)
    for n in nodes:
        for i in range(220):
            var p: Vector3 = n + Vector3(rng.randf_range(-1.0, 1.0),
                    rng.randf_range(-1.0, 1.0), rng.randf_range(-1.0, 1.0)) * 2.0e8
            st.set_color(Color(0.85, 0.88, 1.0) * rng.randf_range(0.6, 1.0))
            st.add_vertex(p)
    # Connect each node to its two nearest neighbours.
    for i in range(nodes.size()):
        var best := [-1.0, -1]
        var second := [-1.0, -1]
        for j in range(nodes.size()):
            if j == i: continue
            var d: float = nodes[i].distance_to(nodes[j])
            if best[1] == -1 or d < best[0]:
                second = best
                best = [d, j]
            elif second[1] == -1 or d < second[0]:
                second = [d, j]
        if best[1] >= 0:
            _emit_filament(st, rng, nodes[i], nodes[best[1]], 160)
        if second[1] >= 0:
            _emit_filament(st, rng, nodes[i], nodes[second[1]], 100)
    var web := MeshInstance3D.new()
    web.name = "CosmicWeb"
    web.mesh = st.commit()
    var mat := StandardMaterial3D.new()
    mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mat.vertex_color_use_as_albedo = true
    mat.use_point_size = true
    mat.point_size = 3.0
    mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    mat.albedo_color = Color(0, 0, 0)
    web.material_override = mat
    add_child(web)
    web_mat = mat

func _build_horizon() -> void:
    # Final scale: the observable universe. Beyond the cosmic web matter is
    # homogeneous ("End of Greatness"), so the deep field is a uniform galaxy
    # sea, bounded by the CMB last-scattering surface at ~46.5 billion ly.
    var rng := RandomNumberGenerator.new()
    rng.seed = 20261224

    # Always-visible distant galaxies: this REPLACES the skybox, so the
    # background is real geometry with genuine parallax, not a fixed texture.
    var field := SurfaceTool.new()
    field.begin(Mesh.PRIMITIVE_POINTS)
    for i in range(9000):
        var d := Vector3(rng.randf_range(-1.0, 1.0), rng.randf_range(-1.0, 1.0),
                         rng.randf_range(-1.0, 1.0))
        if d.length() < 0.05: d = Vector3(1.0, 0.0, 0.0)
        var tint := Color(0.75, 0.80, 1.0)
        if rng.randf() < 0.3: tint = Color(1.0, 0.82, 0.68)
        field.set_color(tint * rng.randf_range(0.35, 0.9))
        # Nearby-galaxy scale (~1e5 ly) keeps the field inside the camera's
        # near-distance far plane while still giving real parallax.
        field.add_vertex(d.normalized() * rng.randf_range(1.0e5, 5.0e5))
    var deep := MeshInstance3D.new()
    deep.name = "DeepField"
    deep.mesh = field.commit()
    var fm := StandardMaterial3D.new()
    fm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    fm.vertex_color_use_as_albedo = true
    fm.use_point_size = true
    fm.point_size = 3.0
    fm.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    deep.material_override = fm
    add_child(deep)

    # CMB last-scattering surface (fades in only at the largest distances).
    var st := SurfaceTool.new()
    st.begin(Mesh.PRIMITIVE_POINTS)
    for i in range(6000):
        var y: float = rng.randf_range(-1.0, 1.0)
        var a: float = rng.randf() * TAU
        var s: float = sqrt(1.0 - y * y)
        st.set_color(Color(1.0, 0.55, 0.32) * rng.randf_range(0.35, 0.8))
        st.add_vertex(Vector3(cos(a) * s, y, sin(a) * s) * OBSERVABLE_R)
    var horizon := MeshInstance3D.new()
    horizon.name = "ObservableHorizon"
    horizon.mesh = st.commit()
    var mat := StandardMaterial3D.new()
    mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mat.vertex_color_use_as_albedo = true
    mat.use_point_size = true
    mat.point_size = 3.0
    mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    mat.albedo_color = Color(0, 0, 0)
    horizon.material_override = mat
    add_child(horizon)
    horizon_mat = mat

func _star_color(rng: RandomNumberGenerator) -> Color:
    var t: float = rng.randf()
    if t < 0.12: return Color(0.65, 0.78, 1.0)
    elif t < 0.35: return Color(1.0, 0.95, 0.85)
    elif t < 0.75: return Color(1.0, 0.86, 0.62)
    else: return Color(1.0, 0.66, 0.45)

func _build_galaxy() -> void:
    galaxy = Node3D.new()
    galaxy.name = "MilkyWay"
    galaxy.position = GALAXY_CENTER
    add_child(galaxy)

    var st := SurfaceTool.new()
    st.begin(Mesh.PRIMITIVE_POINTS)
    var rng := RandomNumberGenerator.new()
    rng.seed = 20261221
    # Logarithmic spiral arms with a thin disc that thickens towards the core.
    for arm in range(ARMS):
        var base: float = float(arm) * TAU / float(ARMS)
        for i in range(STARS_PER_ARM):
            var t: float = float(i) / float(STARS_PER_ARM)
            var r: float = minf(2500.0 + t * (GALAXY_R - 2500.0)
                    * (0.85 + rng.randf() * 0.3), GALAXY_R)
            var a: float = base + log(1.0 + t * 12.0) * 2.6 \
                    + rng.randf_range(-0.18, 0.18) / (0.4 + t)
            var thick: float = 900.0 * (1.0 - t * 0.65)
            st.set_color(_star_color(rng))
            st.add_vertex(Vector3(cos(a) * r, rng.randf_range(-thick, thick),
                                  sin(a) * r))
    # Dense central bulge.
    for i in range(CORE_STARS):
        var r: float = pow(rng.randf(), 1.7) * 9000.0
        var a: float = rng.randf() * TAU
        var y: float = rng.randf_range(-2600.0, 2600.0) * (1.0 - r / 9000.0)
        st.set_color(Color(1.0, 0.88, 0.66))
        st.add_vertex(Vector3(cos(a) * r, y, sin(a) * r))
    var stars := MeshInstance3D.new()
    stars.name = "Stars"
    stars.mesh = st.commit()
    var mat := StandardMaterial3D.new()
    mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mat.vertex_color_use_as_albedo = true
    mat.use_point_size = true
    mat.point_size = 3.0
    mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    mat.albedo_color = Color(0, 0, 0)  # faded in by _process
    stars.material_override = mat
    galaxy.add_child(stars)
    galaxy_mat = mat

    var core := MeshInstance3D.new()
    core.name = "CoreGlow"
    var cm := SphereMesh.new()
    cm.radius = 5200.0
    cm.height = 10400.0
    cm.radial_segments = 32
    cm.rings = 16
    core.mesh = cm
    var coremat := StandardMaterial3D.new()
    coremat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    coremat.albedo_color = Color(1.0, 0.78, 0.5, 0.1)
    coremat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
    coremat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    coremat.cull_mode = BaseMaterial3D.CULL_FRONT
    core.material_override = coremat
    galaxy.add_child(core)
    galaxy_core = core

    # Marks the solar system's place on the arm once it shrinks below a pixel.
    sun_marker = MeshInstance3D.new()
    sun_marker.name = "SolarMarker"
    var mm := SphereMesh.new()
    mm.radius = 1.0
    mm.height = 2.0
    mm.radial_segments = 12
    mm.rings = 6
    sun_marker.mesh = mm
    var mmat := StandardMaterial3D.new()
    mmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
    mmat.albedo_color = Color(0.45, 0.92, 1.0)
    mmat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
    sun_marker.material_override = mmat
    sun_marker.visible = false
    add_child(sun_marker)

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
    cam.position = cam_focus + d * cam_dist
    cam.near = clampf(cam_dist * 0.001, 1.0, 2.0e8)
    cam.far = clampf(cam_dist * 8.0, 600000.0, 3.0e12)
    cam.look_at(cam_focus, Vector3(0, 1, 0))

func zoom(delta: float) -> void:
    # Multiplicative zoom on the eased target; wheel and pinch share one path.
    cam_dist_target = clampf(cam_dist_target * exp(delta), MIN_DIST, MAX_DIST)

func rotate_view(dyaw: float, dpitch: float) -> void:
    cam_yaw -= dyaw
    cam_pitch = clampf(cam_pitch + dpitch, -1.45, 1.45)
    _place_camera()

func pan(dx: float, dy: float) -> void:
    if cam == null: return
    # Visible width is ~2.4 * cam_dist at fov 68 on a 16:9 screen, so ~1 px
    # of drag becomes ~1 px of screen motion, independent of zoom level.
    var s: float = cam_dist * 0.0018
    var right: Vector3 = cam.global_transform.basis.x
    var up: Vector3 = cam.global_transform.basis.y
    # Limit only the per-frame step, not the absolute focus: an absolute
    # clamp tied to cam_dist would yank the anchor back toward the sun when
    # zooming in (so you could never zoom in on a planet you panned to).
    var step: Vector3 = (-right * dx + up * dy) * s
    var max_step: float = cam_dist * 0.15
    if step.length() > max_step:
        step = step.normalized() * max_step
    cam_focus += step
    _place_camera()

func _drag(pos: Vector2, dx: float, dy: float) -> void:
    # Left half rotates, right half pans. Two-finger pinch takes priority
    # (handled by the caller before reaching here).
    if pos.x < float(get_viewport().size.x) * 0.5:
        rotate_view(-dx * DRAG_SPEED, -dy * DRAG_SPEED)
    else:
        pan(dx, dy)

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
        # Once a pinch starts, suppress single-finger drags until ALL fingers
        # are up: the drag right before the 2nd touch (or after one lifts)
        # used to pan the focus by cam_dist * 0.0018 per pixel.
        if _touches.size() >= 2: _pinch_active = true
        elif _touches.is_empty(): _pinch_active = false
        _sync_pinch()
    elif event is InputEventScreenDrag and _touches.has(event.index):
        _touches[event.index] = event.position
        if _pinch_active or _touches.size() >= 2:
            _sync_pinch()
        else:
            _drag(event.position, event.relative.x, event.relative.y)
    elif event is InputEventMouseButton:
        if event.button_index == MOUSE_BUTTON_WHEEL_UP:
            zoom(-WHEEL_STEP)
        elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
            zoom(WHEEL_STEP)
        elif event.button_index == MOUSE_BUTTON_LEFT:
            _mouse_dragging = event.pressed
            _mouse_last = event.position
    elif event is InputEventMouseMotion and _mouse_dragging:
        _drag(event.position, event.relative.x, event.relative.y)
    elif event is InputEventKey and event.pressed:
        if event.keycode == KEY_LEFT: rotate_view(-0.12, 0.0)
        elif event.keycode == KEY_RIGHT: rotate_view(0.12, 0.0)
        elif event.keycode == KEY_UP: rotate_view(0.0, 0.10)
        elif event.keycode == KEY_DOWN: rotate_view(0.0, -0.10)

func _process(delta: float) -> void:
    # Planet close-ups need a tiny distance, but the same limit at the sun
    # would put the camera inside it (radius 180).
    var lo: float = SUN_SAFE_DIST if cam_focus.length() < 300.0 else MIN_DIST
    cam_dist_target = clampf(cam_dist_target, lo, MAX_DIST)
    var k: float = 1.0 - exp(-ZOOM_SMOOTH * delta)
    cam_dist = clampf(exp(lerpf(log(cam_dist), log(cam_dist_target), k)), lo, MAX_DIST)
    if absf(log(cam_dist / cam_dist_target)) < 0.0005:
        cam_dist = cam_dist_target
    _place_camera()
    # Fade the galaxy in log space so it emerges gradually as we pull back
    # from the solar system instead of popping into a wall of star points.
    var fade: float = clampf(log(cam_dist / GALAXY_FADE_FROM)
            / log(GALAXY_FADE_TO / GALAXY_FADE_FROM), 0.0, 1.0)
    if galaxy_mat != null:
        galaxy_mat.albedo_color = Color(fade, fade, fade)
    var cluster_fade: float = clampf(log(maxf(cam_dist, 1.0) / CLUSTER_FADE_FROM)
            / log(CLUSTER_FADE_TO / CLUSTER_FADE_FROM), 0.0, 1.0)
    if cluster_mat != null:
        cluster_mat.albedo_color = Color(cluster_fade, cluster_fade, cluster_fade)
    var web_fade: float = clampf(log(maxf(cam_dist, 1.0) / WEB_FADE_FROM)
            / log(WEB_FADE_TO / WEB_FADE_FROM), 0.0, 1.0)
    if web_mat != null:
        web_mat.albedo_color = Color(web_fade, web_fade, web_fade)
    var horizon_fade: float = clampf(log(maxf(cam_dist, 1.0) / HORIZON_FADE_FROM)
            / log(HORIZON_FADE_TO / HORIZON_FADE_FROM), 0.0, 1.0)
    if horizon_mat != null:
        horizon_mat.albedo_color = Color(horizon_fade, horizon_fade, horizon_fade)
    if galaxy_core != null:
        galaxy_core.visible = fade > 0.05
    if sun_marker != null:
        # Meaningless (and oversized) once the cosmic web is in view.
        sun_marker.visible = fade > 0.15 and web_fade < 0.5
        # Keep a roughly constant on-screen size across the scale jump.
        var s: float = cam_dist / 150000.0 * 4000.0
        sun_marker.scale = Vector3(s, s, s)
    if not animate: return
    if galaxy != null:
        galaxy.rotate_y(delta * 0.00002)
    for b in bodies:
        b["angle"] += b["speed"] * delta * 0.03
        var a: float = b["angle"]
        var node: Node3D = b["node"]
        node.position = Vector3(cos(a) * b["orbit"], 0.0, sin(a) * b["orbit"])
        node.rotate_y(delta * 0.08)
    if moon != null and earth_body != null:
        moon_angle += delta * 0.06
        moon.position = earth_body.position + Vector3(cos(moon_angle) * MOON_ORBIT,
                0.0, sin(moon_angle) * MOON_ORBIT)
        moon.rotate_y(delta * 0.06)
