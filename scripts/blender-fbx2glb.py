#!/usr/bin/env python
"""headless Blender：把 VISVISE 产出的动画 FBX 转成带骨骼动画的 GLB 给 Godot 用。

    blender.exe --background --factory-startup --python scripts/blender-fbx2glb.py -- \
        <input.fbx> <output.glb> [clip_name] [textures_from.glb]

默认把唯一的 action 重命名为 walk；idle / run 可用不同 prompt 生成后各自转一次，
或在游戏侧把 clip 名对齐 _setup_char_anim() 的 ANIM_STATES。
VISVISE 回传的 FBX 只带骨架动画、不带贴图，可选的 textures_from.glb 用来把
原始 3000 角色的 PBR 材质（三张 JPEG）赋回动画网格，导出时嵌入 GLB。
"""
import sys
import bpy


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 2:
        raise SystemExit("用法: blender -b --python blender-fbx2glb.py -- <in.fbx> <out.glb> [clip]")
    return a[0], a[1], (a[2] if len(a) > 2 else "walk"), (a[3] if len(a) > 3 else "")


def main():
    src, dst, clip, tex_src = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=src)
    acts = list(bpy.data.actions)
    print("[fbx2glb] actions=%d frames=%s" %
          (len(acts), [tuple(a.frame_range) for a in acts]))
    for i, a in enumerate(acts):
        a.name = clip if i == 0 else "%s_%d" % (clip, i)
    arm = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]
    print("[fbx2glb] armatures=%s bones=%s" %
          ([o.name for o in arm], [len(o.data.bones) for o in arm]))
    if acts:
        bpy.context.scene.frame_start = int(acts[0].frame_range[0])
        bpy.context.scene.frame_end = int(acts[0].frame_range[1])
    if tex_src:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=tex_src)
        added = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
        src_mat = next((m for o in added for m in o.data.materials if m and m.use_nodes), None)
        if src_mat is None:
            print("[fbx2glb] no textured material in %s" % tex_src)
        else:
            for o in bpy.context.scene.objects:
                if o.type == "MESH" and o.name not in [x.name for x in added]:
                    o.data.materials.clear()
                    o.data.materials.append(src_mat)
            # 移除仅用于取材质的临时网格，别把它一起导出
            for o in added:
                bpy.data.objects.remove(o, do_unlink=True)
            print("[fbx2glb] reapplied material %s" % src_mat.name)
    bpy.ops.export_scene.gltf(
        filepath=dst,
        export_format="GLB",
        export_animations=True,
        export_animation_mode="ACTIONS",
        export_frame_range=True,
        export_skins=True,
        export_yup=True,
        export_apply=False,
    )
    print("[fbx2glb] exported %s" % dst)


main()
