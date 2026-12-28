#!/usr/bin/env python
"""headless Blender：把 3000 生成的鹿形坐骑绑成四足骨架并导出 FBX。

    blender.exe --background --factory-startup --python scripts/blender-quadruped-rig.py -- \
        <input.glb> <output.fbx>

坐骑 glb 经 Blender 导入后是 Z-up：头朝 -x、尾朝 +x，四条腿在 x≈-0.12 / +0.30、
y≈±0.07，躯干 z≈0.55、鹿角到 z≈1.03。骨骼按这个包围盒比例摆放，命名用
四足 HIK 常见的 Left/Right + Front/Back 语义，便于 VISVISE 动物动画校验。
"""
import sys
import bpy
from mathutils import Vector


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 2:
        raise SystemExit("用法: blender -b --python blender-quadruped-rig.py -- <in.glb> <out.fbx>")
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
    lx, ly, lz = hi.x - lo.x, hi.y - lo.y, hi.z - lo.z
    print("[quad] AABB %s .. %s size=(%.3f,%.3f,%.3f) verts=%d" %
          (tuple(round(x, 3) for x in lo), tuple(round(x, 3) for x in hi),
           lx, ly, lz, len(verts)))

    # 用 AABB 归一化坐标摆骨骼：x 沿头(-)->尾(+)，z 向上，y 为左右。
    def p(fx, fy, fz):
        return (lo.x + fx * lx, lo.y + fy * ly, lo.z + fz * lz)

    arm = bpy.data.armatures.new("QuadrupedHIK")
    rig = bpy.data.objects.new("QuadrupedHIK", arm)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm.edit_bones
    bone(eb, "Hips", p(.72, .5, .54), p(.55, .5, .54))
    bone(eb, "Spine", p(.55, .5, .54), p(.38, .5, .56), "Hips")
    bone(eb, "Spine1", p(.38, .5, .56), p(.22, .5, .60), "Spine")
    bone(eb, "Neck", p(.22, .5, .60), p(.13, .5, .79), "Spine1")
    bone(eb, "Head", p(.13, .5, .79), p(.09, .5, .95), "Neck")
    bone(eb, "Tail", p(.76, .5, .54), p(.88, .5, .50), "Hips")
    bone(eb, "Tail1", p(.88, .5, .50), p(.97, .5, .44), "Tail")
    for side, sy in (("Left", .78), ("Right", .22)):
        for leg, fx in (("Front", .27), ("Back", .78)):
            up = "%s%sUpLeg" % (side, leg)
            bone(eb, up, p(fx, sy, .54), p(fx, sy, .29), "Hips" if leg == "Back" else "Spine1")
            bone(eb, "%s%sLeg" % (side, leg), p(fx, sy, .29), p(fx, sy, .09), up)
            ft = "%s%sFoot" % (side, leg)
            bone(eb, ft, p(fx, sy, .09), p(fx + .05, sy, .025), "%s%sLeg" % (side, leg))
            bone(eb, "%s%sToeBase" % (side, leg), p(fx + .05, sy, .025),
                 p(fx + .10, sy, .025), ft)
    bpy.ops.object.mode_set(mode="OBJECT")
    print("[quad] bones=%d" % len(arm.bones))

    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    rig.select_set(True)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")
    print("[quad] vertex_groups=%d" % len(mesh.vertex_groups))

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
    print("[quad] exported %s" % dst)


main()
