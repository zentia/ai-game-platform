#!/usr/bin/env python
"""把 GLB 内嵌的 PBR 贴图降到指定边长，重建 BIN 与 bufferViews。

    python scripts/glb-downscale-textures.py <in.glb> <out.glb> [max_side]

3000 的 tex_res=4k 贴图解码到 GPU 是 4096² RGBA（64MB/张，一个资产 3 张近 200MB），
是多资产同屏时手机发热/带宽的大头。缩到 1024² 后每张仅 4MB，观感在 30fps、
三平面/远景实例下几乎无损。只动图片 bufferView，几何/骨骼/动画/材质引用不变。
"""
import io
import json
import struct
import sys
from PIL import Image

JSON_CHUNK = 0x4E4F534A
BIN_CHUNK = 0x004E4942


def parse(data):
    magic, version, length = struct.unpack_from("<III", data, 0)
    if magic != 0x46546C67 or length != len(data):
        raise SystemExit("不是完整 GLB")
    off, j, b = 12, None, b""
    while off < length:
        clen, ctype = struct.unpack_from("<II", data, off)
        off += 8
        chunk = data[off:off + clen]
        if ctype == JSON_CHUNK:
            j = json.loads(chunk.decode("utf-8"))
        elif ctype == BIN_CHUNK:
            b = chunk
        off += clen
    if j is None or not b:
        raise SystemExit("缺少 JSON/BIN chunk")
    return j, b


def pack(j, b):
    jb = json.dumps(j, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    jb += b" " * ((4 - len(jb) % 4) % 4)
    bb = b + b"\x00" * ((4 - len(b) % 4) % 4)
    total = 12 + 8 + len(jb) + 8 + len(bb)
    return (struct.pack("<III", 0x46546C67, 2, total)
            + struct.pack("<II", len(jb), JSON_CHUNK) + jb
            + struct.pack("<II", len(bb), BIN_CHUNK) + bb)


def main():
    if len(sys.argv) < 3:
        raise SystemExit("用法: glb-downscale-textures.py <in.glb> <out.glb> [max_side]")
    src, dst = sys.argv[1], sys.argv[2]
    side = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
    j, old = parse(open(src, "rb").read())
    views = j.get("bufferViews", [])
    replaced = {}
    for img in j.get("images", []):
        vi = img.get("bufferView")
        if vi is None or vi in replaced:
            continue
        v = views[vi]
        o, n = int(v.get("byteOffset", 0)), int(v["byteLength"])
        raw = old[o:o + n]
        im = Image.open(io.BytesIO(raw)).convert("RGB")
        w, h = im.size
        if max(w, h) <= side:
            continue
        k = side / float(max(w, h))
        im = im.resize((max(1, int(w * k)), max(1, int(h * k))), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=88, optimize=True)
        replaced[vi] = buf.getvalue()
        print("[tex] view %d %dx%d -> %dx%d  %dB -> %dB" %
              (vi, w, h, im.width, im.height, n, len(replaced[vi])))
    if not replaced:
        print("[tex] nothing to downscale")
        return
    # 顺序重建 BIN，保持 bufferView 索引不变
    new = bytearray()
    for vi, v in enumerate(views):
        o, n = int(v.get("byteOffset", 0)), int(v["byteLength"])
        payload = replaced.get(vi, old[o:o + n])
        while len(new) % 4:
            new.append(0)
        v["byteOffset"] = len(new)
        v["byteLength"] = len(payload)
        new += payload
    if j.get("buffers"):
        j["buffers"][0]["byteLength"] = len(new)
    out = pack(j, bytes(new))
    open(dst, "wb").write(out)
    print("[tex] %s -> %s  %d images scaled, %dB" % (src, dst, len(replaced), len(out)))


main()
