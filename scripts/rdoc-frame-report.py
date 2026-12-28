#!/usr/bin/env python3
"""把 RenderDoc 抓到的 .rdc 转成结构化帧报告，替代"截图/录屏肉眼看"。

    python scripts/rdoc-frame-report.py <capture.rdc> [--out build/rdoc-report.json]

依赖 PC 端 RenderDoc 1.47 的 renderdoccmd.exe（convert 子命令）。
流程：.rdc -> XML capture -> 统计 pass / draw call / 资源，另出 chrome.json 供时间线查看。
Android 抓帧前置条件见 README「RenderDoc 抓帧」。
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET

DEFAULT_RDC = r'C:\Program Files\RenderDoc\renderdoccmd.exe'


def find_renderdoccmd():
    p = os.environ.get('RENDERDOC_CMD') or shutil.which('renderdoccmd')
    if p and os.path.exists(p):
        return p
    if os.path.exists(DEFAULT_RDC):
        return DEFAULT_RDC
    raise SystemExit('找不到 renderdoccmd.exe，设置 RENDERDOC_CMD 环境变量')


def convert(cmd, src, dst, fmt):
    r = subprocess.run([cmd, 'convert', '-f', src, '-o', dst,
                        '-i', 'rdc', '-c', fmt], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout[-800:], r.stderr[-800:])
        raise SystemExit('renderdoccmd convert 失败: ' + fmt)
    return dst


def analyze_xml(path):
    tree = ET.parse(path)
    root = tree.getroot()
    chunks = [el for el in root.iter('chunk')]
    names = [c.get('name') or '' for c in chunks]
    durations = []
    for c in chunks:
        try:
            durations.append(float(c.get('duration') or 0))
        except ValueError:
            pass
    kw = {}
    for key, pat in {
        'shadow': r'shadow|depth|split|csm',
        'glow': r'glow|bloom|blur|downsample|upsample',
        'outline': r'outline|mtoon',
        'draw': r'CmdDraw|CmdDispatch|CmdTraceRays',
        'pass': r'CmdBeginRenderPass|CmdEndRenderPass|CmdNextSubpass',
        'present': r'QueuePresent|PresentKHR',
        'barrier': r'CmdPipelineBarrier|CmdSetEvent|CmdWaitEvents',
        'bind': r'CmdBind',
    }.items():
        kw[key] = sum(1 for n in names if re.search(pat, n, re.I))
    # 每个 API 调用的出现次数，供快速看帧结构
    from collections import Counter
    top = Counter(names).most_common(25)
    header = root.find('header')
    return {
        'chunks': len(chunks),
        'driver': (header.findtext('driver') if header is not None else ''),
        'app_name': next((x.text for x in root.iter('string')
                          if x.get('name') == 'AppName'), ''),
        'engine_name': next((x.text for x in root.iter('string')
                             if x.get('name') == 'EngineName'), ''),
        'keywords': kw,
        'total_chunk_duration_us': sum(durations),
        'top_api_calls': [{'name': n, 'count': c} for n, c in top],
    }

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('rdc')
    ap.add_argument('--out', default='build/rdoc-report.json')
    a = ap.parse_args()
    cmd = find_renderdoccmd()
    base = os.path.splitext(a.rdc)[0]
    xml = convert(cmd, a.rdc, base + '.xml', 'xml')
    convert(cmd, a.rdc, base + '.chrome.json', 'chrome.json')
    report = {'capture': os.path.abspath(a.rdc), 'xml': os.path.abspath(xml),
              'timeline': os.path.abspath(base + '.chrome.json')}
    report.update(analyze_xml(xml))
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(json.dumps({k: v for k, v in report.items() if k != 'top_api_calls'},
                     ensure_ascii=False, indent=2))
    print('报告:', a.out)


if __name__ == '__main__':
    main()
