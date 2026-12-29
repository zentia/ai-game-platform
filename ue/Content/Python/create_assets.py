"""用 UnrealEditor-Cmd 生成巨构的 Content 资产（可重复执行）。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

生成：/Game/Maps/Main、/Game/Materials/M_Concrete（世界空间程序化混凝土 +
PerInstanceCustomData 实例色）、天空大气/光照/雾/PlayerStart/PostProcessVolume。
AnimBP、UMG Widget BP、SkeletalMesh 需先导入源资产后再补。
"""
import unreal

MAP = "/Game/Maps/Main"
MAT_PATH = "/Game/Materials/M_Concrete"
EAL = unreal.EditorAssetLibrary
ELL = unreal.EditorLevelLibrary
EAS = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
MEL = unreal.MaterialEditingLibrary
LOG = "[create_assets]"


def log(*a):
    unreal.log(LOG + " " + " ".join(str(x) for x in a))


def expr(mat, cls, x, y, **props):
    e = MEL.create_material_expression(mat, cls, x, y)
    for k, v in props.items():
        try:
            e.set_editor_property(k, v)
        except Exception as ex:
            log("WARN expr set", cls, k, ex)
    return e


def link(a, b, pin="", out=""):
    try:
        MEL.connect_material_expressions(a, out, b, pin)
        return True
    except Exception as ex:
        log("WARN link", a.get_name(), "->", b.get_name(), pin, ex)
        return False


def ensure_material():
    if EAL.does_asset_exist(MAT_PATH):
        log("material exists, rebuild graph", MAT_PATH)
        mat = EAL.load_asset(MAT_PATH)
        MEL.delete_all_material_expressions(mat)
    else:
        mat = unreal.AssetToolsHelpers.get_asset_tools().create_asset(
            "M_Concrete", "/Game/Materials", unreal.Material, unreal.MaterialFactoryNew())
    if not mat:
        log("ERROR material create failed")
        return None

    # 世界空间程序化混凝土：WorldPosition/800 -> Noise -> 0.96±0.12 明度，
    # 再乘 HISM 的 3 个 PerInstanceCustomData float（实例色 × 纪元 palette）。
    # 用世界坐标避免 430m 立面的 UV 拉伸，移动端也不需要额外贴图采样。
    wp = expr(mat, unreal.MaterialExpressionWorldPosition, -1000, 0)
    tile = expr(mat, unreal.MaterialExpressionConstant, -1000, 260, r=800.0)
    div = expr(mat, unreal.MaterialExpressionDivide, -800, 0)
    link(wp, div, "A")
    link(tile, div, "B")
    noise = expr(mat, unreal.MaterialExpressionNoise, -600, 0)
    if not link(div, noise, "Position"):
        link(div, noise)
    amp = expr(mat, unreal.MaterialExpressionConstant, -600, 260, r=0.12)
    mul = expr(mat, unreal.MaterialExpressionMultiply, -400, 0)
    link(noise, mul, "A")
    link(amp, mul, "B")
    base = expr(mat, unreal.MaterialExpressionConstant, -400, 220, r=0.96)
    add = expr(mat, unreal.MaterialExpressionAdd, -220, 0)
    link(mul, add, "A")
    link(base, add, "B")

    custom = [expr(mat, unreal.MaterialExpressionPerInstanceCustomData, -1000, -320 + i * 140,
                   data_index=i) for i in range(3)]
    ap1 = expr(mat, unreal.MaterialExpressionAppendVector, -760, -240)
    ap2 = expr(mat, unreal.MaterialExpressionAppendVector, -560, -240)
    link(custom[0], ap1, "A")
    link(custom[1], ap1, "B")
    link(ap1, ap2, "A")
    link(custom[2], ap2, "B")

    final = expr(mat, unreal.MaterialExpressionMultiply, -60, -100)
    link(add, final, "A")
    link(ap2, final, "B")
    MEL.connect_material_property(final, "", unreal.MaterialProperty.MP_BASE_COLOR)

    rough = expr(mat, unreal.MaterialExpressionConstant, -60, 260, r=0.88)
    MEL.connect_material_property(rough, "", unreal.MaterialProperty.MP_ROUGHNESS)
    log("material graph: WorldPosition/800 -> Noise -> BaseColor * PerInstanceCustomData RGB")
    # HISM 必须带这个 usage，否则运行时报 missing usage flag 并退回默认材质
    for prop in ("b_used_with_instanced_static_meshes", "used_with_instanced_static_meshes"):
        try:
            mat.set_editor_property(prop, True)
            log("material usage set via", prop)
            break
        except Exception:
            pass
    MEL.recompile_material(mat)
    EAL.save_loaded_asset(mat)
    return mat


def set_light(actor, **props):
    if not actor:
        return
    try:
        c = actor.get_editor_property("light_component")
        for k, v in props.items():
            try:
                c.set_editor_property(k, v)
            except Exception as e:
                log("WARN light_component set", k, e)
    except Exception as e:
        log("WARN light_component", e)


def build_level(mat):
    if EAL.does_asset_exist(MAP):
        ELL.load_level(MAP)
    else:
        ELL.new_level(MAP)

    keep = ("MegastructureWorldActor", "DirectionalLight", "SkyLight", "SkyAtmosphere",
            "ExponentialHeightFog", "PlayerStart", "PostProcessVolume")
    for a in EAS.get_all_level_actors():
        if a.get_class().get_name() in keep:
            EAS.destroy_actor(a)

    def spawn(cls, loc, **props):
        a = EAS.spawn_actor_from_class(cls, unreal.Vector(*loc), unreal.Rotator(0, 0, 0))
        for k, v in props.items():
            try:
                a.set_editor_property(k, v)
            except Exception as e:
                log("WARN set", k, e)
        return a

    world = spawn(unreal.MegastructureWorldActor, (0, 0, 0))
    if world and mat:
        world.set_editor_property("concrete_material", mat)

    sun = spawn(unreal.DirectionalLight, (0, 0, 50000))
    if sun:
        sun.set_actor_rotation(unreal.Rotator(-28, -40, 0), False)
        set_light(sun, intensity=4.0, cast_shadows=True, mobility=unreal.ComponentMobility.STATIONARY)
    sky = spawn(unreal.SkyLight, (0, 0, 5000))
    set_light(sky, intensity=1.2, real_time_capture=False, mobility=unreal.ComponentMobility.STATIONARY)
    spawn(unreal.SkyAtmosphere, (0, 0, 0))
    spawn(unreal.ExponentialHeightFog, (0, 0, 0))
    spawn(unreal.PlayerStart, (1400, -2000, 100))
    pp = spawn(unreal.PostProcessVolume, (0, 0, 0))
    if pp:
        try:
            for prop in ("unbound", "b_unbound"):
                try:
                    pp.set_editor_property(prop, True)
                    break
                except Exception:
                    pass
            s = pp.get_editor_property("settings")
            s.set_editor_property("bloom_intensity", 0.35)
            pp.set_editor_property("settings", s)
        except Exception as e:
            log("WARN postprocess", e)
    log("actors", len(EAS.get_all_level_actors()))
    ELL.save_current_level()


def main():
    EAL.make_directory("/Game/Maps")
    EAL.make_directory("/Game/Materials")
    mat = ensure_material()
    build_level(mat)
    EAL.save_directory("/Game", only_if_is_dirty=False, recursive=True)
    log("done; assets:", EAL.list_assets("/Game", recursive=True))


main()
