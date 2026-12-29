#!/usr/bin/env python
"""把 3000 生成的任意几何绑到「骨架模板」的蒙皮上，产出可交给动画库的 FBX。

    blender.exe --background --factory-startup --python scripts/blender-skin-from-template.py -- \
        <geometry.fbx> <template.fbx> <out.fbx>

背景：3000 单图生3D 的几何没有骨骼，动画库（VISVISE text2motion）又要求
「已绑骨蒙皮、HIK 标准化」的 FBX 作为输入，且会把输入模型的蒙皮一并带回产物。
Bone Heat 对 29 万顶点复杂单体 mesh 会失败，封套权重质量也偏粗糙；这里改用
Data Transfer，把官方示例（或任意已蒙皮骨架模板）的顶点权重按最近面插值迁移到
3000 几何上，保留外观的同时拿到优质绑定。

骨架无关：换 <template.fbx> 即可切人形 / 四足 / 多足，只要模板里有
「带 vertex_groups 的 MESH + ARMATURE」。产物带 4 骨/顶点以内的归一化权重，
glTF/FBX 与 Godot 都能直接吃。
"""
import sys
import bpy
from mathutils import Vector


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 3:
        raise SystemExit("用法: blender -b --python blender-skin-from-template.py -- "
                         "<geometry.fbx> <template.fbx> <out.fbx>")
    return a[0], a[1], a[2]


def height(objs):
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    return max(p.z for p in pts) - min(p.z for p in pts)


def main():
    geo, template, dst = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=geo)
    mesh = next(o for o in bpy.context.scene.objects if o.type == "MESH")
    old_arm = next((o for o in bpy.context.scene.objects if o.type == "ARMATURE"), None)

    before = set(bpy.data.objects)
    bpy.ops.import_scene.fbx(filepath=template)
    added = [o for o in bpy.context.scene.objects if o not in before]
    donors = [o for o in added if o.type == "MESH" and len(o.vertex_groups) > 0]
    arm = next(o for o in added if o.type == "ARMATURE")
    if not donors:
        raise SystemExit("骨架模板里没有带权重的 MESH")
    print("[bind] geometry %d verts; template %d bones, %d donors" %
          (len(mesh.data.vertices), len(arm.data.bones), len(donors)))

    # 按整体高度对齐两套模型，姿态均为站立/自然姿态
    k = height([mesh]) / height(donors)
    for o in added:
        o.scale *= k
        o.location *= k
    bpy.context.view_layer.update()
    print("[bind] scale %.4f" % k)

    for b in arm.data.bones:
        if b.name not in mesh.vertex_groups:
            mesh.vertex_groups.new(name=b.name)
    bpy.ops.object.select_all(action="DESELECT")
    mesh.select_set(True)
    bpy.context.view_layer.objects.active = mesh
    # 只从「主体 donor」（vgroup 最多的那个，官方模板里是 body_mesh / 79 groups）
    # 迁一次。对 5 个 donor 逐个 modifier_apply 时，后导入的小 donor（head_mesh）
    # 会用 NAME 覆盖同名 group 的权重，最终 head 吃掉 99% 顶点 —— 这就是之前
    # 绑定语义错误的根因。配件 donor 不代表我们单体 mesh 的对应区域，直接跳过。
    src = max(donors, key=lambda o: len(o.vertex_groups))
    print("[bind] donor=%s groups=%d (of %d donors)" %
          (src.name, len(src.vertex_groups), len(donors)))
    m = mesh.modifiers.new("weight_transfer", "DATA_TRANSFER")
    m.object = src
    m.use_vert_data = True
    m.data_types_verts = {"VGROUP_WEIGHTS"}
    m.vert_mapping = "POLYINTERP_NEAREST"
    m.layers_vgroup_select_src = "ALL"
    m.layers_vgroup_select_dst = "NAME"
    bpy.ops.object.modifier_apply(modifier=m.name)

    # glTF / FBX 常规约束：每顶点最多 4 根骨骼，权重归一化
    for v in mesh.data.vertices:
        allg = [(g.group, g.weight) for g in v.groups]
        keep = sorted(allg, key=lambda x: x[1], reverse=True)[:4]
        total = sum(w for _, w in keep) or 1.0
        keep_idx = {gi for gi, _ in keep}
        for gi, _ in allg:
            if gi not in keep_idx:
                mesh.vertex_groups[gi].remove([v.index])
        for gi, w in keep:
            mesh.vertex_groups[gi].add([v.index], w / total, "REPLACE")
    weighted = sum(1 for v in mesh.data.vertices if len(v.groups) > 0)
    print("[bind] weighted %d/%d, groups %d" %
          (weighted, len(mesh.data.vertices), len(mesh.vertex_groups)))
    if weighted != len(mesh.data.vertices):
        raise SystemExit("有顶点没拿到权重，检查尺度对齐")

    for m in list(mesh.modifiers):
        if m.type == "ARMATURE":
            mesh.modifiers.remove(m)
    mesh.parent = None
    if old_arm is not None:
        bpy.data.objects.remove(old_arm, do_unlink=True)
    mesh.parent = arm
    am = mesh.modifiers.new("Armature", "ARMATURE")
    am.object = arm
    for o in donors:
        bpy.data.objects.remove(o, do_unlink=True)

    bpy.ops.export_scene.fbx(
        filepath=dst,
        use_selection=False,
        object_types={"ARMATURE", "MESH"},
        add_leaf_bones=False,
        bake_anim=False,
        global_scale=1.0,
        apply_unit_scale=True,
    )
    print("[bind] exported %s" % dst)


main()
