#!/usr/bin/env python
"""headless Blender：给 3000 几何补骨骼权重，再合并 VISVISE 动画成可变形的 GLB。

    blender.exe --background --factory-startup --python scripts/blender-skin-anims.py -- \
        <rig.fbx> <out.glb> <textures_from.glb> <clip1=file1.fbx> ...

背景：3000 单图生3D 的几何没有骨骼，`blender-rig.py` 补的 HIK 骨架也没写顶点权重，
VISVISE 回传的 FBX 只带骨架 action。之前 `blender-merge-anims.py` 合并出来的 glb
因此只有「骨架在动、网格是刚体」，AnimationTree 日志有状态转移但画面没有跑步/跳跃。
Bone Heat 对这个 29 万顶点的复杂单体 mesh 会失败（failed to find solution），
改用 ARMATURE_ENVELOPE 封套权重：全部顶点都能分到 22 根 HIK 骨骼上。
"""
import sys
import bpy


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 4:
        raise SystemExit("用法: blender -b --python blender-skin-anims.py -- "
                         "<rig.fbx> <out.glb> <tex.glb> clip=fbx ...")
    return a[0], a[1], a[2], [x.split("=", 1) for x in a[3:]]


def main():
    rig, dst, tex_src, clips = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=rig)
    arm = next(o for o in bpy.context.scene.objects if o.type == "ARMATURE")
    mesh = next(o for o in bpy.context.scene.objects if o.type == "MESH")
    print("[skin] rig %s: %d verts, %d bones" % (mesh.name, len(mesh.data.vertices), len(arm.data.bones)))

    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    arm.select_set(True)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.parent_set(type="ARMATURE_ENVELOPE", keep_transform=True)
    weighted = sum(1 for v in mesh.data.vertices if len(v.groups) > 0)
    print("[skin] envelope weighted=%d/%d groups=%d" %
          (weighted, len(mesh.data.vertices), len(mesh.vertex_groups)))
    if weighted == 0:
        raise SystemExit("封套绑定没产出权重")

    for name, fbx in clips:
        before = set(bpy.data.objects)
        acts_before = set(bpy.data.actions)
        bpy.ops.import_scene.fbx(filepath=fbx)
        added = [o for o in bpy.context.scene.objects if o not in before]
        for o in added:
            bpy.data.objects.remove(o, do_unlink=True)
        new_acts = [a for a in bpy.data.actions if a not in acts_before]
        if not new_acts:
            print("[skin] %s: no action" % name)
            continue
        act = new_acts[0]
        act.name = name
        arm.animation_data_create()
        track = arm.animation_data.nla_tracks.new()
        track.name = name
        strip = track.strips.new(name, 1, act)
        strip.action_frame_start = act.frame_range[0]
        strip.action_frame_end = act.frame_range[1]
        print("[skin] %s: frames %s" % (name, tuple(act.frame_range)))

    # 贴图从已降采样的 3000 角色 glb 取回，避免 VISVISE FBX 丢材质
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=tex_src)
    added = [o for o in bpy.context.scene.objects if o not in before and o.type == "MESH"]
    src_mat = next((m for o in added for m in o.data.materials if m and m.use_nodes), None)
    if src_mat:
        mesh.data.materials.clear()
        mesh.data.materials.append(src_mat)
        print("[skin] reapplied %s" % src_mat.name)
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
    print("[skin] exported %s" % dst)


main()
