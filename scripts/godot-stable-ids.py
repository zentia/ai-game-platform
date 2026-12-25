#!/usr/bin/env python3
"""aapt2 dump resources 输出 -> aapt2 link --stable-ids 输入。

Godot 模板 dex 里的 org.godotengine.godot.R 常量是模板 APK 的资源 ID；
把主 APK 的 aapt2 资源分配固定成同一组 ID，classes2.dex 才能直接用。
"""
import re
import sys

for line in sys.stdin:
    m = re.search(r'resource (0x[0-9a-f]+) ([a-z]+)/(\S+)', line)
    if m:
        print('io.dsh.workbuddy:%s/%s = %s' % (m.group(2), m.group(3), m.group(1)))
