#!/usr/bin/env python
"""headless Blender：把 VISVISE 生成的多段 FBX 动作合并成一个带 idle/walk/run 的 GLB。

    blender.exe --background --factory-startup --python scripts/blender-merge-anims.py -- \
        <out.glb> <textures_from.glb> <clip1=file1.fbx> <clip2=file2.fbx> ...

第一段 FBX 的网格 + 骨架作为导出主体；后续 FBX 只取 action，push 成同名 NLA strip，
glTF 用 NLA_TRACKS 模式把每条 strip 导出成一个 animation（Godot 里就是 AnimationPlayer 的 clip）。
贴图从原始 3000 角色 glb 取回，避免 VISVISE 回传 FBX 丢材质。
"""
import sys
import bpy


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 3:
        raise SystemExit("用法: blender -b --python blender-merge-anims.py -- <out.glb> <tex.glb> clip=fbx ...")
    return a[0], a[1], [x.split("=", 1) for x in a[2:]]


def main():
    dst, tex_src, clips = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    arm = None
    for idx, (name, fbx) in enumerate(clips):
        before = set(bpy.data.objects)
        acts_before = set(bpy.data.actions)
        bpy.ops.import_scene.fbx(filepath=fbx)
        added = [o for o in bpy.context.scene.objects if o not in before]
        new_acts = [a for a in bpy.data.actions if a not in acts_before]
        if idx == 0:
            arm = next((o for o in added if o.type == "ARMATURE"), None)
            if arm is None:
                raise SystemExit("第一个 FBX 没有 ARMATURE")
        else:
            for o in added:
                bpy.data.objects.remove(o, do_unlink=True)
        if not new_acts:
            print("[merge] %s: no action" % name)
            continue
        act = new_acts[0]
        act.name = name
        arm.animation_data_create()
        track = arm.animation_data.nla_tracks.new()
        track.name = name
        strip = track.strips.new(name, 1, act)
        strip.action_frame_start = act.frame_range[0]
        strip.action_frame_end = act.frame_range[1]
        print("[merge] %s: %s frames %s" % (name, act.name, tuple(act.frame_range)))

    if tex_src:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=tex_src)
        added = [o for o in bpy.context.scene.objects if o not in before and o.type == "MESH"]
        src_mat = next((m for o in added for m in o.data.materials if m and m.use_nodes), None)
        if src_mat:
            for o in bpy.context.scene.objects:
                if o.type == "MESH" and o not in added:
                    o.data.materials.clear()
                    o.data.materials.append(src_mat)
            print("[merge] reapplied material %s" % src_mat.name)
        for o in added:
            bpy.data.objects.remove(o, do_unlink=True)

    bpy.ops.export_scene.gltf(
        filepath=dst,
        export_format="GLB",
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_skins=True,
        export_yup=True,
        export_apply=False,
    )
    print("[merge] exported %s" % dst)


main()
