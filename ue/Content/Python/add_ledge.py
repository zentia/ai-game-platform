"""在 Main 关卡放一个 100cm 台沿，用于真机验证 ALS 自带 Mantle。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

ALS InAirTrace.LedgeHeight={50,150}cm、ReachDistance=70cm，
Cube 默认边长 100cm，缩放 1.0 正好落在区间内。
"""
import unreal

EAL = unreal.EditorAssetLibrary
ELL = unreal.EditorLevelLibrary
EAS = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
LOG = "[ledge]"


def log(*a):
    unreal.log(LOG + " " + " ".join(str(x) for x in a))


def main():
    ELL.load_level("/Game/Maps/Main")
    cube = EAL.load_asset("/Game/Meshes/SM_MegaCube")
    log("cube", cube)

    # 清掉上次的台沿，保证可重复执行
    for a in EAS.get_all_level_actors():
        if a.get_actor_label().startswith("MantleTestLedge"):
            EAS.destroy_actor(a)

    # PlayerStart 在 (1400, -2000, 100)，角色沿 +X 方向走向台沿
    for i, (x, y, z) in enumerate([(2600, -2000, 50), (2600, -1600, 50)]):
        a = EAS.spawn_actor_from_class(unreal.StaticMeshActor,
                                       unreal.Vector(x, y, z), unreal.Rotator(0, 0, 0))
        if not a:
            log("ERROR spawn failed", i)
            continue
        smc = a.get_editor_property("static_mesh_component")
        smc.set_static_mesh(cube)
        a.set_actor_label("MantleTestLedge_%d" % i)
        log("spawned", a.get_actor_label(), a.get_actor_location())

    ELL.save_current_level()
    log("saved /Game/Maps/Main")


main()
