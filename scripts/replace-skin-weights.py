#!/usr/bin/env python
"""把「权重已修好」的 glb 的 JOINTS_0/WEIGHTS_0 移植到「空间/动作已验证」的 glb。

    python scripts/replace-skin-weights.py <base.glb> <weights.glb> <out.glb>

前提：两份 glb 是同一份 3000 几何、同一套骨架模板（顶点数、顶点顺序、
skins[0].joints 顺序一致），只是 FBX->Blender->glTF 单位链造成整体尺度不同。
这样就能只换权重、保留 base 的骨架 rest 空间、动画轨道与贴图，避免重跑动画库。

写回前会断言顶点顺序（归一化后逐点距离）与 joints 顺序一致，避免静默绑错。
"""
import json
import struct
import sys

import numpy as np

COMP = {"VEC3": 3, "VEC4": 4, "SCALAR": 1, "VEC2": 2, "MAT4": 16}
DTYPE = {5126: ("f4", 4), 5123: ("u2", 2), 5125: ("u4", 4), 5121: ("u1", 1)}


def parse(path):
    b = open(path, "rb").read()
    total = struct.unpack_from("<I", b, 8)[0]
    off, j, bin_off, bin_len = 12, None, None, None
    while off < total:
        length, typ = struct.unpack_from("<II", b, off)
        off += 8
        if typ == 0x4E4F534A:
            j = json.loads(b[off:off + length].decode("utf-8"))
        elif typ == 0x004E4942:
            bin_off, bin_len = off, length
        off += length
    return j, bytearray(b), bin_off, bin_len


def read(j, buf, ai, bin_off=0):
    a = j["accessors"][ai]
    bv = j["bufferViews"][a["bufferView"]]
    o = bin_off + bv.get("byteOffset", 0) + a.get("byteOffset", 0)
    comp = COMP[a["type"]]
    fmt, size = DTYPE[a["componentType"]]
    stride = bv.get("byteStride") or comp * size
    return np.ndarray((a["count"], comp), dtype=np.dtype(fmt), buffer=buf,
                      offset=o, strides=(stride, size)).copy()


def main():
    base_p, weights_p, out_p = sys.argv[1], sys.argv[2], sys.argv[3]
    B, bb, bo, bl = parse(base_p)
    W, wb, wo, _ = parse(weights_p)
    ba = B["meshes"][0]["primitives"][0]["attributes"]
    wa = W["meshes"][0]["primitives"][0]["attributes"]
    pb = read(B, bb, ba["POSITION"], bo).astype(float)
    pw = read(W, wb, wa["POSITION"], wo).astype(float)
    assert len(pb) == len(pw), "顶点数不同"
    nb = (pb - pb.min(0)) / (pb.max(0) - pb.min(0))
    nw = (pw - pw.min(0)) / (pw.max(0) - pw.min(0))
    d = np.linalg.norm(nb - nw, axis=1)
    assert d.max() < 0.001, "顶点顺序不一致 (max %.4f)" % d.max()
    # JOINTS_0 的值是 skin.joints 数组的局部索引，两份 glb 的骨骼顺序可能不同，
    # 但名称集合一致即可按名称重映射。
    na = [B["nodes"][i].get("name") for i in B["skins"][0]["joints"]]
    nb = [W["nodes"][i].get("name") for i in W["skins"][0]["joints"]]
    assert set(na) == set(nb) and len(na) == len(nb), "骨骼名称集合不同"
    to_base = np.array([na.index(nb[i]) for i in range(len(nb))], dtype=np.int64)
    print("[weights] joint remap needed=%s" % (na != nb))
    print("[weights] vertices=%d, order ok (max %.5f), joints=%d" %
          (len(pb), d.max(), len(B["skins"][0]["joints"])))

    for key in ("JOINTS_0", "WEIGHTS_0"):
        src = read(W, wb, wa[key], wo)
        if key == "JOINTS_0" and na != nb:
            src = to_base[src.astype(np.int64)].astype(src.dtype)
        a = B["accessors"][ba[key]]
        bv = B["bufferViews"][a["bufferView"]]
        fmt, size = DTYPE[a["componentType"]]
        assert src.shape[0] == a["count"] and src.shape[1] == COMP[a["type"]]
        assert src.dtype == np.dtype(fmt)
        o = bo + bv.get("byteOffset", 0) + a.get("byteOffset", 0)
        stride = bv.get("byteStride") or COMP[a["type"]] * size
        if stride == COMP[a["type"]] * size:
            bb[o:o + a["count"] * stride] = src.tobytes()
        else:
            for k in range(a["count"]):
                bb[o + k * stride:o + k * stride + COMP[a["type"]] * size] = src[k].tobytes()
        print("[weights] replaced %s (%d x %s)" % (key, a["count"], fmt))
    open(out_p, "wb").write(bb)
    print("[weights] wrote %s" % out_p)


if __name__ == "__main__":
    main()
