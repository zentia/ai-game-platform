"""把巨构主体 HISM 落盘进关卡（Editor Python 路径，不改项目 C++）。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

调用 MegastructureWorldActor.build_world() 在 Editor 里生成 259 个 HISM 分块，
只保留主体分块（C++ 里 bUseAsOccluder = !bGrass && !bDetail），
删掉窗格/竖肋/横带等细节与草，然后保存关卡，供 GPU Lightmass 烘焙。
细节与草仍由运行时 BuildWorld() 生成。
"""
import unreal

EAL = unreal.EditorAssetLibrary
ELL = unreal.EditorLevelLibrary
EAS = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
LOG = "[static_body]"


def log(*a):
    unreal.log(LOG + " " + " ".join(str(x) for x in a))


def ensure_cube_with_lightmap_uv():
    """复制引擎 Cube 到项目内并生成 lightmap UV（不动引擎资产）。"""
    dst = "/Game/Meshes/SM_MegaCube"
    if not EAL.does_asset_exist(dst):
        EAL.make_directory("/Game/Meshes")
        ok = EAL.duplicate_asset("/Engine/BasicShapes/Cube", dst)
        log("duplicated engine cube", ok)
    cube = EAL.load_asset(dst)
    sms = unreal.get_editor_subsystem(unreal.StaticMeshEditorSubsystem)
    try:
        log("set_generate_lightmap_uv", sms.set_generate_lightmap_uv(cube, True))
    except Exception as e:
        log("set_generate_lightmap_uv ERR", str(e)[:120])
    EAL.save_loaded_asset(cube)
    return cube


def main():
    ELL.load_level("/Game/Maps/Main")
    cube = ensure_cube_with_lightmap_uv()
    world = None
    for a in EAS.get_all_level_actors():
        if a.get_class().get_name() == "MegastructureWorldActor":
            world = a
            break
    if not world:
        log("ERROR MegastructureWorldActor not found")
        return

    # 清掉上次落盘留下的组件，保证可重复执行
    old = world.get_components_by_class(unreal.HierarchicalInstancedStaticMeshComponent)
    for c in old:
        c.destroy_component(c)
    log("cleared old components", len(old))

    world.build_world()
    comps = world.get_components_by_class(unreal.HierarchicalInstancedStaticMeshComponent)
    log("generated HISM chunks", len(comps))

    kept = 0
    removed = 0
    for c in comps:
        try:
            is_body = c.get_editor_property("use_as_occluder")
        except Exception:
            is_body = False
        if is_body:
            c.modify()
            c.set_editor_property("component_tags", [unreal.Name("MegastructureStaticBody")])
            c.set_static_mesh(cube)
            for prop, val in (("mobility", unreal.ComponentMobility.STATIC),):
                try:
                    c.set_editor_property(prop, val)
                    log("set", prop, val)
                except Exception as e:
                    log("set", prop, "ERR", str(e)[:100])
            kept += 1
        else:
            c.destroy_component(c)
            removed += 1
    world.modify()
    world.set_editor_property("generate_body_at_runtime", False)
    ELL.save_current_level()
    log("generate_body_at_runtime =", world.get_editor_property("generate_body_at_runtime"))
    log("kept body chunks", kept, "removed detail/grass", removed)
    log("saved /Game/Maps/Main")


main()
