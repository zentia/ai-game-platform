#!/usr/bin/env python
"""headless Blender：把 3000 单图生3D 的构件规范化成可 PCG 实例化的单位件。

    blender.exe --background --factory-startup --python scripts/blender-kit-normalize.py -- \
        <in.glb> <out.glb> [decimate_ratio]

规范：水平居中、底面在原点、高度归一到 1m（于是 MultiMesh 的 it.s 直接是米制尺寸），
减面到给的比例，保留 glTF PBR 材质与 UV，导出干净 GLB 给 18082 部署。
"""
import sys
import bpy
from mathutils import Vector


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(a) < 2:
        raise SystemExit("用法: blender -b --python blender-kit-normalize.py -- <in.glb> <out.glb> [ratio]")
    return a[0], a[1], (float(a[2]) if len(a) > 2 else 0.25)


def main():
    src, dst, ratio = args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        raise SystemExit("GLB 里没有 MESH")
    o = meshes[0]
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    vs = [v.co.copy() for v in o.data.vertices]
    lo = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
    hi = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
    h = hi.z - lo.z
    cx, cy = (lo.x + hi.x) / 2.0, (lo.y + hi.y) / 2.0
    print("[kit] before aabb=%s .. %s h=%.4f verts=%d faces=%d" %
          (tuple(round(x, 4) for x in lo), tuple(round(x, 4) for x in hi),
           h, len(o.data.vertices), len(o.data.polygons)))
    for v in o.data.vertices:
        v.co = Vector(((v.co.x - cx) / h, (v.co.y - cy) / h, (v.co.z - lo.z) / h))
    mod = o.modifiers.new("kit_decimate", "DECIMATE")
    mod.ratio = ratio
    bpy.ops.object.modifier_apply(modifier=mod.name)
    # 只留规范化后的网格与它的 PBR 材质
    for other in list(bpy.context.scene.objects):
        if other != o:
            bpy.data.objects.remove(other, do_unlink=True)
    print("[kit] after verts=%d faces=%d materials=%s" %
          (len(o.data.vertices), len(o.data.polygons),
           [m.name if m else None for m in o.data.materials]))
    bpy.ops.export_scene.gltf(filepath=dst, export_format="GLB", export_apply=True)
    print("[kit] exported %s" % dst)


main()
