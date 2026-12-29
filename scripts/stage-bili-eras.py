#!/usr/bin/env python
"""把 B 站「巨构AI」的 6 个合集变成 UE6 场景资产（3000 / 混元3D 单图生几何）。

    python scripts/stage-bili-eras.py [--only=<id>] [--face-count=100000]

读 ue/Config/SceneCatalog.json（合集主题、视频数、封面 URL、代表视频），
下载封面到 build/era/，再逐个用 scripts/sanqian3d.py generate 提交图生 3D，
产出 build/era/<id>.glb。已有 glb 会跳过，方便中断后继续。

150 算力点足够跑完 6 个（实测每个 4.5 点、约 2 分钟）。
后续若要扩到全部 163 条投稿，需要先拿到登录态下的投稿列表
（未登录时 B 站 space API 会 -403/412 风控），把条目追加进 catalog 即可。
"""
import json
import os
import subprocess
import sys
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG = os.path.join(ROOT, 'ue', 'Config', 'SceneCatalog.json')
OUT = os.path.join(ROOT, 'build', 'era')


def main():
    only = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--only=')), None)
    face = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--face-count=')), '100000')
    eras = json.load(open(CATALOG, encoding='utf-8'))['eras']
    os.makedirs(OUT, exist_ok=True)
    for e in eras:
        if only and e['id'] != only:
            continue
        glb = os.path.join(OUT, e['glb'])
        if os.path.isfile(glb) and os.path.getsize(glb) > 0:
            print('[era] skip', e['id'], os.path.getsize(glb), 'B')
            continue
        ref = os.path.join(OUT, 'ref-' + e['id'] + '.jpg')
        if not os.path.isfile(ref):
            r = requests.get(e['cover'], timeout=30,
                             headers={'Referer': 'https://www.bilibili.com/'})
            r.raise_for_status()
            open(ref, 'wb').write(r.content)
            print('[era] cover', e['id'], len(r.content), 'B')
        cmd = [sys.executable, os.path.join(ROOT, 'scripts', 'sanqian3d.py'),
               'generate', '--image', ref, '--face-count', face,
               '--wait', '--timeout', '600', '--interval', '10', '--out', glb]
        print('[era] generating', e['id'], e['title'], e['videos'], 'videos')
        p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
        tail = (p.stdout + p.stderr).strip().splitlines()[-3:]
        for line in tail:
            print('   ', line)
        print('[era] ->', glb, os.path.getsize(glb) if os.path.isfile(glb) else 'FAILED')
    print('[era] done')


if __name__ == '__main__':
    main()
