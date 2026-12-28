#!/usr/bin/env python3
"""RenderDoc 1.47 帧分析 MCP Server（headless，无 GUI）。

PyPI 的 renderdoc-mcp 捆绑 Replay 运行时 1.30/1.43，读不了 1.47 抓的
Vulkan capture（v32 vs newest 25）；SWIG 绑定也无法直接换 1.47 的
renderdoc.dll（ABI 不匹配）。这里改为把本机 RenderDoc 1.47 的
`renderdoccmd convert` 作为后端，用 MCP 工具暴露帧结构。

    dl/rdoc-mcp-venv/Scripts/python.exe scripts/rdoc-mcp-147.py

客户端配置（mcpServers）：
    {"command": "uvx", "args": ["--python", "3.13", "--with", "mcp<2",
                               "python", "scripts/rdoc-mcp-147.py"]}
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter

from mcp.server.fastmcp import FastMCP

RENDERDOC_CMD = os.environ.get('RENDERDOC_CMD', r'C:\Program Files\RenderDoc\renderdoccmd.exe')
STATE = {'rdc': None, 'xml': None, 'chrome': None}


def convert(rdc, suffix, fmt):
    out = os.path.splitext(rdc)[0] + suffix
    r = subprocess.run([RENDERDOC_CMD, 'convert', '-f', rdc, '-o', out,
                        '-i', 'rdc', '-c', fmt], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError('renderdoccmd convert 失败: ' + (r.stderr or r.stdout)[-500:])
    return out


def chunks():
    if not STATE['xml']:
        raise RuntimeError('先用 open_capture 打开 .rdc')
    return list(ET.parse(STATE['xml']).getroot().iter('chunk'))


mcp = FastMCP('renderdoc-147')


@mcp.tool()
def open_capture(filepath: str) -> dict:
    """打开 RenderDoc .rdc 抓帧（1.47 抓的也能读），转成 XML + chrome.json 并缓存。"""
    rdc = os.path.abspath(filepath)
    if not os.path.exists(rdc):
        return {'error': 'file not found', 'path': rdc}
    xml = convert(rdc, '.mcp.xml', 'xml')
    chrome = convert(rdc, '.mcp.chrome.json', 'chrome.json')
    STATE.update(rdc=rdc, xml=xml, chrome=chrome)
    return {'ok': True, 'rdc': rdc, 'xml': xml, 'timeline': chrome,
            'chunks': len(chunks())}


@mcp.tool()
def get_frame_overview() -> dict:
    """帧总览：驱动、应用/引擎名、chunk 数、pass/draw/bind/barrier/present 统计。"""
    cs = chunks()
    root = ET.parse(STATE['xml']).getroot()
    names = [c.get('name') or '' for c in cs]
    header = root.find('header')
    kw = {}
    for key, pat in {
        'draw': r'CmdDraw|CmdDispatch|CmdTraceRays',
        'pass': r'CmdBeginRenderPass|CmdEndRenderPass|CmdNextSubpass',
        'present': r'QueuePresent|PresentKHR',
        'barrier': r'CmdPipelineBarrier|CmdSetEvent|CmdWaitEvents',
        'bind': r'CmdBind',
        'descriptor': r'CmdPushDescriptor|UpdateDescriptor|CmdSetDescriptor',
        'transfer': r'CmdCopy|CmdBlit|CmdResolve',
    }.items():
        kw[key] = sum(1 for n in names if re.search(pat, n, re.I))
    dur = []
    for c in cs:
        try:
            dur.append(float(c.get('duration') or 0))
        except ValueError:
            pass
    strings = {x.get('name'): (x.text or '') for x in root.iter('string')}
    return {
        'driver': header.findtext('driver') if header is not None else '',
        'app_name': strings.get('AppName', ''),
        'engine_name': strings.get('EngineName', ''),
        'chunks': len(cs), 'keywords': kw,
        'total_chunk_duration_us': sum(dur),
        'top_api_calls': [{'name': n, 'count': c} for n, c in Counter(names).most_common(25)],
    }


@mcp.tool()
def list_actions(name_filter: str = '', limit: int = 100) -> list:
    """按 API 名过滤列出 chunk（name / duration / threadID / chunkIndex）。"""
    out = []
    for c in chunks():
        n = c.get('name') or ''
        if name_filter and not re.search(name_filter, n, re.I):
            continue
        out.append({'chunkIndex': c.get('chunkIndex'), 'name': n,
                    'duration': c.get('duration'), 'threadID': c.get('threadID'),
                    'timestamp': c.get('timestamp')})
        if len(out) >= limit:
            break
    return out


@mcp.tool()
def get_api_call_counts(limit: int = 40) -> list:
    """每个 Vulkan API 调用的出现次数（降序）。"""
    return [{'name': n, 'count': c} for n, c in
            Counter(c.get('name') or '' for c in chunks()).most_common(limit)]


@mcp.tool()
def get_timeline(limit: int = 50) -> list:
    """chrome.json 时间线事件（名称/时间/耗时），用于看 pass 分布。"""
    if not STATE['chrome']:
        raise RuntimeError('先用 open_capture')
    with open(STATE['chrome'], encoding='utf-8') as f:
        ev = json.load(f)
    if isinstance(ev, dict):
        ev = ev.get('traceEvents', [])
    return ev[:limit]


if __name__ == '__main__':
    mcp.run(transport='stdio')
