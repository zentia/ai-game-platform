#!/usr/bin/env python
"""合并「3000 动画库产物」的 FBX 成一个干净、尺度归一的可变形 GLB。

    blender.exe --background --factory-startup --python scripts/blender-merge-animation-lib.py -- \
        <out.glb> <tex.glb> <clip1=file1.fbx> <clip2=file2.fbx> ...

与 blender-merge-anims.py 的区别：动画库回传的每段 FBX 都自带
「同一套几何 + 同一套蒙皮骨架 + 本段 action」。通用合并脚本每次导入都会留下
Armature 数据块、贴图回贴又留下 glb 的骨架，导出会带出多个 skin / 多个顶层节点，
Godot 导入后角色不可见。这里每段只取 action，导入的其它对象与数据块立刻清掉，
最后统一把主体缩放到 1.15m 绑定高度（对齐 CHAR_SCALE 的 1.8m 尺度标尺）。
"""
import sys
import bpy
from mathutils import Vector

TARGET_HEIGHT = 1.15
# 不要在 Blender 里改 edit_bones 的 head/tail：glTF 导出写的是相对父骨骼的
# translation，二次缩放会把层级相对量算炸（实测 spine_03 变成 16990），
# IBM 与顶点空间不一致，Godot 里角色会完全消失。尺度统一交给 Godot 的 sc.scale。
BAKE_SCALE = False


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 3:
        raise SystemExit("用法: blender -b --python blender-merge-animation-lib.py -- "
                         "<out.glb> <tex.glb> clip=fbx ...")
    return a[0], a[1], [x.split("=", 1) for x in a[2:]]


def bbox_height(obj):
    pts = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    return max(p.z for p in pts) - min(p.z for p in pts)


def purge(objs):
    """删对象，并把它们独占的 armature / mesh / action 数据块一并清掉。"""
    for o in objs:
        data = o.data
        bpy.data.objects.remove(o, do_unlink=True)
        if data is not None and data.users == 0:
            if isinstance(data, bpy.types.Armature):
                bpy.data.armatures.remove(data)
            elif isinstance(data, bpy.types.Mesh):
                bpy.data.meshes.remove(data)


def main():
    dst, tex_src, clips = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    arm = None
    mesh = None
    for idx, (name, fbx) in enumerate(clips):
        before = set(bpy.data.objects)
        acts_before = set(bpy.data.actions)
        arm_before = set(bpy.data.armatures)
        bpy.ops.import_scene.fbx(filepath=fbx)
        added = [o for o in bpy.context.scene.objects if o not in before]
        new_acts = [a for a in bpy.data.actions if a not in acts_before]
        is_rig = (name == "rig")   # 正确权重的绑定主体，不贡献 action
        if idx == 0:
            arm = next((o for o in added if o.type == "ARMATURE"), None)
            mesh = next((o for o in added if o.type == "MESH"), None)
            if arm is None or mesh is None:
                raise SystemExit("第一段 FBX 没有 ARMATURE 或 MESH")
            purge([o for o in added if o is not arm and o is not mesh])
            for d in bpy.data.armatures:
                if d not in arm_before and d is not arm.data:
                    bpy.data.armatures.remove(d)
        else:
            purge(added)
            for d in bpy.data.armatures:
                if d not in arm_before:
                    bpy.data.armatures.remove(d)
        if is_rig:
            print("[libmerge] rig body: %s" % fbx)
            for a in new_acts:
                bpy.data.actions.remove(a)
            continue
        if not new_acts:
            print("[libmerge] %s: no action" % name)
            continue
        act = new_acts[0]
        act.name = name
        arm.animation_data_create()
        track = arm.animation_data.nla_tracks.new()
        track.name = name
        strip = track.strips.new(name, 1, act)
        strip.action_frame_start = act.frame_range[0]
        strip.action_frame_end = act.frame_range[1]
        print("[libmerge] %s: frames %s" % (name, tuple(act.frame_range)))

    # VISVISE 回传 FBX 的 mesh 顶点与骨骼 rest 姿态不在同一单位：实测顶点 y 范围
    # 0..0.0077，骨骼 head_local.y 0.02..1.04，差约 135 倍。只把顶点数据按骨骼空间
    # 比例烘焙放大（不动 edit_bones，避免相对 translation 被算炸），两者才对齐。
    from mathutils import Matrix
    vy = [v.co.y for v in mesh.data.vertices]
    by = [b.head_local.y for b in arm.data.bones]
    vh, bh = max(vy) - min(vy), max(by) - min(by)
    if vh > 1e-6 and bh > 1e-6 and abs(vh - bh) / bh > 0.05:
        f = bh / vh
        mesh.data.transform(Matrix.Scale(f, 4))
        print("[libmerge] aligned mesh to bones x%.3f (mesh %.5f -> bones %.5f)" % (f, vh, bh))
    print("[libmerge] before scale: height=%.5f objects=%d armatures=%d" %
          (bbox_height(mesh), len(bpy.context.scene.objects), len(bpy.data.armatures)))
    # 缩放必须落进顶点数据和骨骼 rest 姿态本身：只改 object.scale 的话 glTF 的
    # POSITION accessor 仍是原始小数值，Godot 按 mesh.get_aabb() 归一就会重复缩放。
    def bake(k):
        mesh.data.transform(Matrix.Scale(k, 4))
        bpy.ops.object.select_all(action="DESELECT")
        arm.select_set(True)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.mode_set(mode="EDIT")
        for eb in arm.data.edit_bones:
            eb.head *= k
            eb.tail *= k
        bpy.ops.object.mode_set(mode="OBJECT")
        bpy.context.view_layer.update()

    k = TARGET_HEIGHT / max(bbox_height(mesh), 1e-6)
    if BAKE_SCALE:
        bake(k)
        print("[libmerge] scale=%.3f height=%.5f (baked)" % (k, bbox_height(mesh)))
    else:
        print("[libmerge] keep native height=%.5f (Godot sc.scale handles it)" % bbox_height(mesh))

    # 贴图从已降采样的 3000 角色 glb 取回，取完立即清掉导入的全部数据
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=tex_src)
    added = [o for o in bpy.context.scene.objects if o not in before]
    src_mat = next((m for o in added if o.type == "MESH"
                    for m in o.data.materials if m and m.use_nodes), None)
    if src_mat:
        mesh.data.materials.clear()
        mesh.data.materials.append(src_mat)
        print("[libmerge] reapplied %s" % src_mat.name)
    purge(added)
    for d in bpy.data.armatures:
        if d is not arm.data:
            bpy.data.armatures.remove(d)

    print("[libmerge] final objects=%d armatures=%d actions=%d" %
          (len(bpy.context.scene.objects), len(bpy.data.armatures), len(bpy.data.actions)))
    bpy.ops.export_scene.gltf(
        filepath=dst,
        export_format="GLB",
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
        export_skins=True,
        export_yup=True,
        export_apply=False,
    )
    print("[libmerge] exported %s" % dst)
    # FBX -> Blender -> glTF 的单位链还有一层约 1/25.4 的换算，按产物实测高度
    # 再补偿一次，保证 Godot 侧 mesh.get_aabb() 读到 1.15m 量级。
    h = glb_pos_height(dst)
    if BAKE_SCALE and h > 1e-6 and abs(h - TARGET_HEIGHT) / TARGET_HEIGHT > 0.05:
        factor = TARGET_HEIGHT / h
        bake(factor)
        print("[libmerge] glb height=%.5f, compensating x%.3f" % (h, factor))
        bpy.ops.export_scene.gltf(
            filepath=dst, export_format="GLB", export_animations=True,
            export_animation_mode="NLA_TRACKS", export_skins=True,
            export_yup=True, export_apply=False)
        print("[libmerge] re-exported height=%.5f" % glb_pos_height(dst))


def glb_pos_height(path):
    import struct
    import json
    b = open(path, "rb").read()
    total = struct.unpack_from("<I", b, 8)[0]
    off = 12
    j = None
    while off < total:
        length, typ = struct.unpack_from("<II", b, off)
        off += 8
        if typ == 0x4E4F534A:
            j = json.loads(b[off:off + length].decode("utf-8"))
        off += length
    acc = j["accessors"][j["meshes"][0]["primitives"][0]["attributes"]["POSITION"]]
    return acc["max"][1] - acc["min"][1]


main()
