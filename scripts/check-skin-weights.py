#!/usr/bin/env python
"""判定 glb 蒙皮绑定是否「语义正确」，而不只是「有 JOINTS_0/WEIGHTS_0」。

    python scripts/check-skin-weights.py three/megastructure/megastructure-character.glb

结构完整（每个顶点有权重、权重和=1、skin joints 与动画轨道骨骼名一致）只说明
文件合法，不能说明网格真的跟着四肢动。真正判据是权重的解剖分布：
每根骨骼作为主导骨骼（max weight）的顶点数应该分散在 pelvis/spine/上肢/下肢，
且这些顶点的质心应落在对应骨骼的 rest 位置附近。若某根骨骼吃掉绝大多数顶点
（实测 head 占 99.15%），动画就只是整块网格跟着一根骨头动。
"""
import collections
import json
import struct
import sys

import numpy as np

COMP = {"VEC3": 3, "VEC4": 4, "SCALAR": 1, "VEC2": 2, "MAT4": 16}
DTYPE = {5126: ("f4", 4), 5123: ("u2", 2), 5125: ("u4", 4), 5121: ("u1", 1)}


def parse(path):
    b = open(path, "rb").read()
    total = struct.unpack_from("<I", b, 8)[0]
    off, j, bins = 12, None, None
    while off < total:
        length, typ = struct.unpack_from("<II", b, off)
        off += 8
        if typ == 0x4E4F534A:
            j = json.loads(b[off:off + length].decode("utf-8"))
        elif typ == 0x004E4942:
            bins = b[off:off + length]
        off += length
    return j, bins


def read(j, bins, ai):
    a = j["accessors"][ai]
    bv = j["bufferViews"][a["bufferView"]]
    o = bv.get("byteOffset", 0) + a.get("byteOffset", 0)
    comp = COMP[a["type"]]
    fmt, size = DTYPE[a["componentType"]]
    stride = bv.get("byteStride") or comp * size
    if stride != comp * size:
        return np.ndarray((a["count"], comp), dtype=np.dtype(fmt),
                          buffer=bins, offset=o, strides=(stride, size)).copy()
    return np.frombuffer(bins, dtype=np.dtype(fmt), count=a["count"] * comp,
                         offset=o).reshape(a["count"], comp).copy()


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else \
        "three/megastructure/megastructure-character.glb"
    j, bins = parse(path)
    prim = next(p for p in j["meshes"][0]["primitives"] if "JOINTS_0" in p["attributes"])
    at = prim["attributes"]
    sk = j["skins"][0]
    pos = read(j, bins, at["POSITION"]).astype(float)
    joi = read(j, bins, at["JOINTS_0"]).astype(int)
    wei = read(j, bins, at["WEIGHTS_0"]).astype(float)
    ibm = read(j, bins, sk["inverseBindMatrices"]).reshape(-1, 4, 4).astype(float)
    # glTF MAT4 是列主序，reshape 后要转置才是数学矩阵
    bind = np.linalg.inv(ibm.transpose(0, 2, 1))
    names = {i: n.get("name", "?") for i, n in enumerate(j["nodes"])}
    joints = sk["joints"]

    n = len(pos)
    sums = wei.sum(1)
    dom = joi[np.arange(n), wei.argmax(1)]
    cnt = collections.Counter(dom)
    tot = np.zeros(len(joints))
    for c in range(4):
        np.add.at(tot, joi[:, c], wei[:, c])

    print("verts=%d joints=%d weight_sum=[%.3f,%.3f]" % (n, len(joints), sums.min(), sums.max()))
    print("dominant bones used: %d/%d" % (len(cnt), len(joints)))
    print("%-18s %9s %8s %-22s %-22s" % ("bone", "dominant", "share", "weighted centroid", "bind head"))
    for k, v in cnt.most_common(15):
        m = dom == k
        ctr = pos[m].mean(0)
        nm = names.get(joints[k], "?")
        print("%-18s %9d %7.2f%% %-22s %-22s" %
              (nm, v, 100 * v / n, str(ctr.round(3)), str(bind[k][:3, 3].round(3))))

    # 解剖判据：主导骨骼的权重点质心应落在它自己的 rest 位置附近。
    # 之前 Data Transfer 版本整体偏低 0.25~0.35m，就是靠这一项抓出来的。
    devs = []
    for k, _ in cnt.most_common(12):
        m = dom == k
        devs.append(np.linalg.norm(pos[m].mean(0) - bind[k][:3, 3]))
    mad = float(np.median(devs))
    top = cnt.most_common(1)[0]
    share = 100 * top[1] / n
    print("\nVERDICT: top '%s' %.2f%%, dominant bones %d/%d, centroid-vs-rest median %.4fm" %
          (names.get(joints[top[0]], "?"), share, len(cnt), len(joints), mad))
    if share > 40 or len(cnt) < len(joints) * 0.25 or mad > 0.12:
        print("FAIL: 权重集中或权重点与骨骼 rest 位置偏离，绑定语义不正确")
        return 1
    print("PASS: 权重分散且解剖位置吻合（仍需单骨骼旋转测试与动作轨迹复核）")
    return 0


if __name__ == "__main__":
    sys.exit(main())
