#!/usr/bin/env python3
"""Godot 4 Vulkan 原生通道：把 Web 导出的 .pck 打进 Godot Android 运行时 APK。

    python scripts/godot-vulkan-channel.py --pck dl/pong.pck --scene res://pong.tscn
    python scripts/godot-vulkan-channel.py --pck ... --out build/godot-vulkan.apk --install

实测路径（2026-12-25，Android 17 / Godot 4.3 模板）：
  * Godot 4 Android 非 Gradle 导出把 res:// 文件散装进 APK 的 assets/（见
    platform/android/export/export_plugin.cpp 的 save_apk_file），不是整包 pck；
    pck 里的路径带 \\0 补齐到 4 字节，解包时要 rstrip。
  * Web 版 project.binary 的 application/run/main_scene 是相对路径（如 "pong.tscn"），
    原生加载会当成 /pong.tscn 找不到；用 assets/_cl_ 指定主场景绕过。
    _cl_ 格式见 CommandLineFileParser.kt：argc(u32 LE) + [len(u32 LE)][utf8]...
  * 模板 APK 未签名，且 targetSdk 34 要求 v2 签名 + resources.arsc 未压缩对齐；
    用 apksig 的 ApkSigner（v1+v2）签名，见 scripts/godot-vulkan/SignV2.java。
"""
import argparse
import io
import os
import struct
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DL = os.path.join(ROOT, 'dl')
TPZ = os.path.join(DL, 'godot-4.3', 'Godot_v4.3-stable_export_templates.tpz')
APKSIG = os.path.join(DL, 'apksig.jar')
APKSIG_URL = 'https://dl.google.com/dl/android/maven2/com/android/tools/build/apksig/8.6.1/apksig-8.6.1.jar'
SIGN_SRC = os.path.join(ROOT, 'scripts', 'godot-vulkan', 'SignV2.java')
SIGN_CLASSES = os.path.join(DL, 'godot-vulkan-sign')
KEYSTORE = os.path.join(DL, 'godot-vulkan.jks')
TEMPLATE = os.path.join(DL, 'godot-vulkan-template.apk')


def parse_pck(data):
    """Godot 4 PCK v2 -> {res://path: bytes}"""
    if data[:4] != b'GDPC':
        raise SystemExit('不是 Godot PCK 文件')
    p = 4
    ver = struct.unpack_from('<I', data, p)[0]
    p += 4
    p += 12  # godot major/minor/patch
    p += 4   # pack flags
    base = struct.unpack_from('<Q', data, p)[0]
    p += 8 + 16 * 4
    cnt = struct.unpack_from('<I', data, p)[0]
    p += 4
    out = {}
    for _ in range(cnt):
        ln = struct.unpack_from('<I', data, p)[0]
        p += 4
        path = data[p:p + ln].rstrip(b'\x00').decode('utf-8')
        p += ln
        off, size = struct.unpack_from('<QQ', data, p)
        p += 16 + 16 + (4 if ver >= 2 else 0)
        out[path] = data[base + off:base + off + size]
    return out


def command_line(args):
    cl = struct.pack('<I', len(args))
    for a in args:
        b = a.encode('utf-8')
        cl += struct.pack('<I', len(b)) + b
    return cl


def run(*cmd):
    subprocess.run(cmd, check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--pck', required=True, help='Godot 导出的 .pck（Web 导出也可）')
    ap.add_argument('--scene', required=True, help='主场景，如 res://pong.tscn')
    ap.add_argument('--tpz', default=TPZ)
    ap.add_argument('--template', default='', help='直接给 android_release.apk，跳过 1GB tpz')
    ap.add_argument('--out', default=os.path.join(ROOT, 'build', 'godot-vulkan.apk'))
    ap.add_argument('--extra-args', default='', help='附加命令行参数，空格分隔')
    ap.add_argument('--install', action='store_true')
    ap.add_argument('--keystore', default='', help='复用已有 keystore（签名稳定，便于升级安装）')
    ap.add_argument('--alias', default='godotvulkan')
    a = ap.parse_args()

    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    os.makedirs(DL, exist_ok=True)
    if a.template:
        template = open(a.template, 'rb').read()
    else:
        if not os.path.exists(a.tpz):
            raise SystemExit('缺导出模板包: ' + a.tpz + '（或给 --template）')
        with zipfile.ZipFile(a.tpz) as z:
            template = z.read('templates/android_release.apk')
            if not os.path.exists(TEMPLATE):
                open(TEMPLATE, 'wb').write(template)
    files = parse_pck(open(a.pck, 'rb').read())
    print('pck 文件数', len(files))

    raw = a.out + '.unsigned.apk'
    with zipfile.ZipFile(io.BytesIO(template)) as zin, zipfile.ZipFile(raw, 'w') as zout:
        for i in zin.infolist():
            zout.writestr(i, zin.read(i.filename))
        for path, data in files.items():
            zout.writestr('assets/' + path.replace('res://', ''), data)
        # Web 导出的 .tscn 被 remap 成 .scn；原生 assets 下 remap 不生效时，
        # 若存在同名 .remap，直接把目标二进制写到原路径。
        for path in list(files):
            if path.endswith('.remap'):
                txt = files[path].decode('utf-8', 'ignore')
                for line in txt.splitlines():
                    if line.startswith('path="res://'):
                        target = line.split('"')[1]
                        if target in files:
                            zout.writestr('assets/' + path[:-6].replace('res://', ''), files[target])
        cl = [a.scene] + (a.extra_args.split() if a.extra_args else [])
        zout.writestr('assets/_cl_', command_line(cl))

    if not os.path.exists(APKSIG):
        print('下载 apksig ...')
        run('curl', '-sfL', '--max-time', '120', '-o', APKSIG, APKSIG_URL)
    ks = a.keystore or KEYSTORE
    alias = a.keystore and 'workbuddy' or a.alias
    if not os.path.exists(ks):
        run('keytool', '-genkeypair', '-keystore', ks, '-alias', alias,
            '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000',
            '-storepass', 'android', '-keypass', 'android', '-dname', 'CN=GodotVulkan, O=DSH, C=CN')
    os.makedirs(SIGN_CLASSES, exist_ok=True)
    if not os.path.exists(os.path.join(SIGN_CLASSES, 'SignV2.class')):
        cp = APKSIG + os.pathsep + SIGN_CLASSES
        run('javac', '-cp', APKSIG, '-d', SIGN_CLASSES, SIGN_SRC)
    else:
        cp = APKSIG + os.pathsep + SIGN_CLASSES
    run('java', '-cp', cp, 'SignV2', ks, alias, raw, a.out)
    print('已生成', a.out, os.path.getsize(a.out))
    if a.install:
        run('adb', 'install', '-r', a.out)
        print('adb shell am start -n com.godot.game/.GodotApp')


if __name__ == '__main__':
    main()
