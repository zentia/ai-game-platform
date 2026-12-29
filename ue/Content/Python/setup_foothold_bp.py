"""创建 AFootholdCharacter 的 BP 子类并配好现成网格与输入资产。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

Core 的 C++ Pawn 只创建了 Mesh 组件，没设 SkeletalMesh/AnimClass，
也没有 Input Actions；这里用项目里现成的 ALS 网格与模板输入资产补齐。
"""
import unreal

EAL = unreal.EditorAssetLibrary
AT = unreal.AssetToolsHelpers.get_asset_tools()
LOG = "[fhbp]"
BP_PATH = "/Game/Characters/BP_MegaFoothold"


def log(*a):
    unreal.log(LOG + " " + " ".join(str(x) for x in a))


def load(path):
    a = EAL.load_asset(path)
    log("load", path, a.get_class().get_name() if a else "MISSING")
    return a


def main():
    EAL.make_directory("/Game/Characters")
    if EAL.does_asset_exist(BP_PATH):
        bp = EAL.load_asset(BP_PATH)
        log("bp exists")
    else:
        factory = unreal.BlueprintFactory()
        factory.set_editor_property("parent_class", unreal.FootholdCharacter)
        bp = AT.create_asset("BP_MegaFoothold", "/Game/Characters", unreal.Blueprint, factory)
        log("created bp", bp)
    if not bp:
        log("ERROR no blueprint")
        return

    cdo = unreal.get_default_object(bp.generated_class())
    imc = load("/Game/Input/IMC_Default")
    move = load("/Game/Input/Actions/IA_Move")
    look = load("/Game/Input/Actions/IA_Look")
    jump = load("/Game/Input/Actions/IA_Jump")
    skm = load("/ALS/ALS/Character/SKM_Als")

    for prop, value in (("default_mapping_context", imc), ("move_action", move),
                        ("look_action", look), ("jump_action", jump)):
        try:
            cdo.set_editor_property(prop, value)
            log("set", prop, "OK")
        except Exception as e:
            log("WARN set", prop, str(e)[:120])

    try:
        mesh = cdo.get_editor_property("mesh")
        mesh.set_skeletal_mesh(skm)
        log("mesh set", skm)
    except Exception as e:
        log("WARN mesh", str(e)[:120])

    try:
        unreal.BlueprintEditorLibrary.compile_blueprint(bp)
        log("compiled")
    except Exception as e:
        log("WARN compile", str(e)[:120])
    EAL.save_loaded_asset(bp)
    log("saved", BP_PATH)


main()
