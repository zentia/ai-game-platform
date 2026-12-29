"""用 UnrealEditor-Cmd 生成巨构的基础 Content 资产（可重复执行）。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

只建 C++ 侧已经引用的东西：启动地图 /Game/Maps/Main、混凝土主材质、
以及灯光/雾/PlayerStart/PostProcessVolume。AnimBP、UMG Widget BP、
SkeletalMesh 需要先导入源资产后再补。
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


def ensure_material():
    if EAL.does_asset_exist(MAT_PATH):
        log("material exists", MAT_PATH)
        return EAL.load_asset(MAT_PATH)
    factory = unreal.MaterialFactoryNew()
    mat = unreal.AssetToolsHelpers.get_asset_tools().create_asset(
        "M_Concrete", "/Game/Materials", unreal.Material, factory)
    if not mat:
        log("ERROR material create failed")
        return None
    # HISM 的 NumCustomDataFloats=3 写的是 RGB，用 PerInstanceCustomData 读回，
    # 让 6 个纪元的 palette 与每个盒体实例色都生效。
    try:
        nodes = []
        for i in range(3):
            n = MEL.create_material_expression(
                mat, unreal.MaterialExpressionPerInstanceCustomData, -600, -200 + i * 160)
            n.set_editor_property("data_index", i)
            nodes.append(n)
        append01 = MEL.create_material_expression(
            mat, unreal.MaterialExpressionAppendVector, -360, -100)
        append012 = MEL.create_material_expression(
            mat, unreal.MaterialExpressionAppendVector, -160, -100)
        MEL.connect_material_expressions(nodes[0], "", append01, "A")
        MEL.connect_material_expressions(nodes[1], "", append01, "B")
        MEL.connect_material_expressions(append01, "", append012, "A")
        MEL.connect_material_expressions(nodes[2], "", append012, "B")
        MEL.connect_material_property(append012, "", unreal.MaterialProperty.MP_BASE_COLOR)
        log("material graph: PerInstanceCustomData RGB -> BaseColor")
    except Exception as e:
        log("WARN material graph failed, use constant BaseColor:", e)
        c = MEL.create_material_expression(mat, unreal.MaterialExpressionConstant3Vector, -300, 0)
        c.set_editor_property("constant", unreal.LinearColor(0.42, 0.43, 0.45, 1.0))
        MEL.connect_material_property(c, "", unreal.MaterialProperty.MP_BASE_COLOR)
    mat.set_editor_property("two_sided", False)
    MEL.recompile_material(mat)
    EAL.save_loaded_asset(mat)
    return mat


def build_level(mat):
    if EAL.does_asset_exist(MAP):
        log("map exists, load", MAP)
        ELL.load_level(MAP)
    else:
        log("new level", MAP)
        ELL.new_level(MAP)

    # 清掉模板默认 Actor，避免重复执行时堆积
    for a in EAS.get_all_level_actors():
        if a.get_class().get_name() in (
                "MegastructureWorldActor", "DirectionalLight", "SkyLight",
                "ExponentialHeightFog", "PlayerStart", "PostProcessVolume"):
            EAS.destroy_actor(a)

    def spawn(cls, loc, **props):
        a = EAS.spawn_actor_from_class(cls, unreal.Vector(*loc), unreal.Rotator(0, 0, 0))
        if a:
            for k, v in props.items():
                try:
                    a.set_editor_property(k, v)
                except Exception as e:
                    log("WARN set", k, e)
        return a

    world = spawn(unreal.MegastructureWorldActor, (0, 0, 0))
    if world and mat:
        world.set_editor_property("concrete_material", mat)
    sun = spawn(unreal.DirectionalLight, (0, 0, 50000),
                intensity=4.0)
    if sun:
        sun.set_actor_rotation(unreal.Rotator(-28, -40, 0), False)
    spawn(unreal.SkyLight, (0, 0, 5000))
    spawn(unreal.ExponentialHeightFog, (0, 0, 0))
    spawn(unreal.PlayerStart, (1400, -2000, 100))
    pp = spawn(unreal.PostProcessVolume, (0, 0, 0))
    if pp:
        try:
            pp.set_editor_property("b_unbound", True)
        except Exception:
            pass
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
