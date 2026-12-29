"""补天光/环境光，修垂直墙面死黑（只改关卡里的 SkyLight 与 WorldSettings）。

    UnrealEditor-Cmd.exe <uproject> -ExecutePythonScript=<this> -unattended -nop4 -nosplash

用 ALS 插件自带的 HDRI Cubemap 替代"捕获黑天空"，并给 Lightmass 一个
非零环境底色；改完需重跑 -run=ResavePackages -buildlighting。
"""
import unreal

EAL = unreal.EditorAssetLibrary
ELL = unreal.EditorLevelLibrary
EAS = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
LOG = "[ambient]"


def log(*a):
    unreal.log(LOG + " " + " ".join(str(x) for x in a))


def main():
    ELL.load_level("/Game/Maps/Main")
    cubemap = EAL.load_asset("/ALS/ALSExtras/Environment/Textures/TC_Als_WhiteLight_HDRI")
    log("cubemap", cubemap)

    for actor in EAS.get_all_level_actors():
        if actor.get_class().get_name() != "SkyLight":
            continue
        c = actor.get_editor_property("light_component")
        c.modify()
        c.set_editor_property("source_type", unreal.SkyLightSourceType.SLS_SPECIFIED_CUBEMAP)
        c.set_editor_property("cubemap", cubemap)
        c.set_editor_property("lower_hemisphere_color", unreal.LinearColor(0.12, 0.14, 0.18, 1.0))
        c.set_editor_property("intensity", 1.5)
        log("skylight", c.get_editor_property("source_type"),
            c.get_editor_property("cubemap"), c.get_editor_property("intensity"))

    ws = ELL.get_editor_world().get_world_settings()
    s = ws.get_editor_property("lightmass_settings")
    s.set_editor_property("environment_color", unreal.Color(18, 22, 28, 255))
    s.set_editor_property("environment_intensity", 2.0)
    ws.modify()
    ws.set_editor_property("lightmass_settings", s)
    log("lightmass env", s.get_editor_property("environment_color"),
        s.get_editor_property("environment_intensity"))

    ELL.save_current_level()
    log("saved")


main()
