#!/usr/bin/env python
"""按骨骼最近距离重算 glb 的 JOINTS_0/WEIGHTS_0（骨架无关、解剖可自检）。

    python scripts/rebuild-skin-knn.py <base.glb> <out.glb> [sigma]

用于 Data Transfer 迁移失败的场合：官方模板 donor 的表面覆盖不到 3000 角色的
头发/裙摆，最近面插值会把这些顶点绑到肩颈等错误区域（实测权重点质心比骨骼
rest 位置系统性低 0.25~0.35m）。这里直接按「顶点 -> 骨骼 rest 全局位置」的
高斯软权重取 top4，天然分散且骨架无关（人形/多足都能用）。

骨骼全局位置由 inverseBindMatrices 求逆得到（glTF MAT4 列主序需转置）。
其余数据（动画轨道、贴图、节点层级）全部保留，只改 JOINTS_0/WEIGHTS_0。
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
    off, j, bin_off = 12, None, None
    while off < total:
        length, typ = struct.unpack_from("<II", b, off)
        off += 8
        if typ == 0x4E4F534A:
            j = json.loads(b[off:off + length].decode("utf-8"))
        elif typ == 0x004E4942:
            bin_off = off
        off += length
    return j, bytearray(b), bin_off


def read(j, buf, ai, bin_off):
    a = j["accessors"][ai]
    bv = j["bufferViews"][a["bufferView"]]
    o = bin_off + bv.get("byteOffset", 0) + a.get("byteOffset", 0)
    comp = COMP[a["type"]]
    fmt, size = DTYPE[a["componentType"]]
    stride = bv.get("byteStride") or comp * size
    return np.ndarray((a["count"], comp), dtype=np.dtype(fmt), buffer=buf,
                      offset=o, strides=(stride, size)).copy()


def main():
    base_p, out_p = sys.argv[1], sys.argv[2]
    j, buf, bo = parse(base_p)
    at = j["meshes"][0]["primitives"][0]["attributes"]
    sk = j["skins"][0]
    pos = read(j, buf, at["POSITION"], bo).astype(np.float64)
    ibm = read(j, buf, sk["inverseBindMatrices"], bo).reshape(-1, 4, 4).astype(np.float64)
    bind = np.linalg.inv(ibm.transpose(0, 2, 1))
    heads = bind[:, :3, 3]
    n, m = len(pos), len(heads)

    # sigma 取角色高度的一个比例，保证相邻骨骼之间有权重过渡
    height = pos[:, 1].max() - pos[:, 1].min()
    sigma = float(sys.argv[3]) if len(sys.argv) > 3 else height * 0.09
    print("[knn] verts=%d bones=%d height=%.3f sigma=%.4f" % (n, m, height, sigma))

    jt = np.zeros((n, 4), dtype=np.uint16)
    wt = np.zeros((n, 4), dtype=np.float32)
    chunk = 8192
    for s in range(0, n, chunk):
        v = pos[s:s + chunk]
        d2 = ((v[:, None, :] - heads[None, :, :]) ** 2).sum(2)
        w = np.exp(-d2 / (2 * sigma * sigma))
        idx = np.argsort(-w, axis=1)[:, :4]
        rows = np.arange(len(v))[:, None]
        sel = w[rows, idx]
        sel /= sel.sum(1, keepdims=True)
        jt[s:s + chunk] = idx.astype(np.uint16)
        wt[s:s + chunk] = sel.astype(np.float32)
    print("[knn] dominant bones=%d" % len(np.unique(jt[:, 0])))

    for key, data in (("JOINTS_0", jt), ("WEIGHTS_0", wt)):
        a = j["accessors"][at[key]]
        bv = j["bufferViews"][a["bufferView"]]
        fmt, size = DTYPE[a["componentType"]]
        assert data.shape == (a["count"], COMP[a["type"]])
        o = bo + bv.get("byteOffset", 0) + a.get("byteOffset", 0)
        stride = bv.get("byteStride") or COMP[a["type"]] * size
        raw = data.astype(np.dtype(fmt)).tobytes()
        if stride == COMP[a["type"]] * size:
            buf[o:o + a["count"] * stride] = raw
        else:
            for k in range(a["count"]):
                buf[o + k * stride:o + k * stride + COMP[a["type"]] * size] = \
                    raw[k * COMP[a["type"]] * size:(k + 1) * COMP[a["type"]] * size]
        print("[knn] wrote %s (%s)" % (key, fmt))
    open(out_p, "wb").write(buf)
    print("[knn] wrote %s" % out_p)


if __name__ == "__main__":
    main()
