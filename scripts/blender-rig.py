#!/usr/bin/env python
"""headless Blender：把 3000 生成的无骨骼 GLB 绑成 HIK 人形骨架并导出 FBX。

    blender.exe --background --factory-startup --python scripts/blender-rig.py -- \
        <input.glb> <output.fbx>

背景：3000 的 VISVISE text2motion 要求「已绑骨蒙皮、HIK 标准人形」的 FBX，
而单图生3D 产物只有静态网格。这里用 bpy 按模型 AABB 比例生成一套 HIK 命名骨架，
ARMATURE_AUTO（bone heat）自动权重，再导出 FBX 交给 VISVISE。
骨骼命名/层级是否合 VISVISE 的 HIK 校验，需要以 text2motion 的返回为准。
"""
import sys
import bpy
from mathutils import Vector


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 2:
        raise SystemExit("用法: blender -b --python blender-rig.py -- <in.glb> <out.fbx>")
    return a[0], a[1]


def bone(eb, name, head, tail, parent=None):
    b = eb.new(name)
    b.head = head
    b.tail = tail
    if parent:
        b.parent = eb[parent]
        b.use_connect = False
    return b


def main():
    src, dst = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        raise SystemExit("GLB 里没有 MESH")
    mesh = meshes[0]
    verts = [mesh.matrix_world @ v.co for v in mesh.data.vertices]
    lo = Vector((min(v.x for v in verts), min(v.y for v in verts), min(v.z for v in verts)))
    hi = Vector((max(v.x for v in verts), max(v.y for v in verts), max(v.z for v in verts)))
    h = hi.z - lo.z
    w = hi.x - lo.x
    cx = (lo.x + hi.x) / 2.0
    cy = (lo.y + hi.y) / 2.0
    print("[rig] AABB %s .. %s h=%.3f w=%.3f verts=%d" %
          (tuple(round(x, 3) for x in lo), tuple(round(x, 3) for x in hi),
           h, w, len(verts)))

    # Blender 是 Z-up；FBX 导出默认 axis_forward=-Z / axis_up=Y 会转成 Y-up。
    # 模型脚尖朝 -y，按人形比例在 AABB 内摆一套 HIK 命名骨骼。
    def p(x, z, y=0.0):
        return (cx + x * w, cy + y * w, lo.z + z * h)

    arm = bpy.data.armatures.new("HIK")
    rig = bpy.data.objects.new("HIK", arm)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm.edit_bones
    bone(eb, "Hips", p(0, .50), p(0, .57))
    bone(eb, "Spine", p(0, .57), p(0, .65), "Hips")
    bone(eb, "Spine1", p(0, .65), p(0, .73), "Spine")
    bone(eb, "Spine2", p(0, .73), p(0, .82), "Spine1")
    bone(eb, "Neck", p(0, .82), p(0, .89), "Spine2")
    bone(eb, "Head", p(0, .89), p(0, .99), "Neck")
    for side, s in (("Left", 1.0), ("Right", -1.0)):
        bone(eb, side + "Shoulder", p(s * .04, .82), p(s * .13, .80), "Spine2")
        bone(eb, side + "Arm", p(s * .13, .80), p(s * .24, .71), side + "Shoulder")
        bone(eb, side + "ForeArm", p(s * .24, .71), p(s * .33, .60), side + "Arm")
        bone(eb, side + "Hand", p(s * .33, .60), p(s * .36, .55), side + "ForeArm")
        bone(eb, side + "UpLeg", p(s * .045, .50), p(s * .045, .28), "Hips")
        bone(eb, side + "Leg", p(s * .045, .28), p(s * .045, .06), side + "UpLeg")
        bone(eb, side + "Foot", p(s * .045, .06), p(s * .045, .02, -.06), side + "Leg")
        bone(eb, side + "ToeBase", p(s * .045, .02, -.06), p(s * .045, .02, -.11), side + "Foot")
    bpy.ops.object.mode_set(mode="OBJECT")
    print("[rig] bones=%d" % len(arm.bones))

    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    rig.select_set(True)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")
    groups = [g.name for g in mesh.vertex_groups]
    print("[rig] vertex_groups=%d %s" % (len(groups), groups[:8]))

    bpy.ops.export_scene.fbx(
        filepath=dst,
        use_selection=False,
        object_types={"ARMATURE", "MESH"},
        add_leaf_bones=False,
        use_armature_deform_only=True,
        bake_anim=False,
        axis_forward="-Z", axis_up="Y",
        global_scale=1.0, apply_scale_options="FBX_SCALE_NONE",
    )
    print("[rig] exported %s" % dst)


main()
