"""完全无人工 GUI 操作的 Android 抓帧：qrenderdoc --ui-python 启动脚本。

    "/c/Program Files/RenderDoc/qrenderdoc.exe" --ui-python scripts/rdoc-headless-capture.py

用 qrenderdoc 内嵌的 renderdoc 1.47 Python 绑定（模块级同步执行；QTimer 回调在
--ui-python 阶段不触发，pyrenderdoc 的 UI 对象会阻塞 Qt 事件循环）。
ident 不是 EnumerateRemoteTargets 的返回值，而是 `adb forward --list` 里
映射 localabstract:renderdoc_38920 的 PC 端 TCP 端口。

前置：
    adb shell settings put global enable_gpu_debug_layers 1 ...（见 README）
    adb shell am start -n org.renderdoc.renderdoccmd.arm64/.Loader -e renderdoccmd remoteserver
    adb shell am start -n io.dsh.workbuddy/.MainActivity --es game <id>
    adb forward tcp:38969 localabstract:renderdoc_39920

抓到 .rdc 后用 renderdoc-mcp（headless）或 scripts/rdoc-frame-report.py 分析。
"""
import json
import os
import re
import subprocess
import traceback

LOG = os.path.join('build', 'rdoc-headless-capture.json')
OUT = os.path.abspath(os.path.join('build', 'frame.rdc'))
URL = os.environ.get('RDOC_URL', '127.0.0.1:38969')
log = {'url': URL, 'steps': []}


def save():
    os.makedirs(os.path.dirname(LOG) or '.', exist_ok=True)
    with open(LOG, 'w') as f:
        json.dump(log, f, ensure_ascii=False, indent=2)


def step(name, fn):
    try:
        v = fn()
        log['steps'].append({'name': name, 'ok': True, 'value': str(v)[:1000]})
        save()
        return v
    except Exception as e:
        log['steps'].append({'name': name, 'ok': False, 'error': str(e),
                             'trace': traceback.format_exc()[-600:]})
        save()
        return None


def find_ident():
    out = subprocess.check_output(['adb', 'forward', '--list'], text=True)
    for line in out.splitlines():
        if 'localabstract:renderdoc_38920' in line:
            m = re.search(r'tcp:(\d+)', line)
            if m:
                return int(m.group(1))
    return None


try:
    import renderdoc
    step('VersionString', lambda: renderdoc.GetVersionString())
    ident = step('find_ident', find_ident)
    log['ident'] = ident
    save()
    if ident:
        tc = step('CreateTargetControl',
                  lambda: renderdoc.CreateTargetControl(URL, int(ident), 'workbuddy', True))
        if tc is not None:
            step('Connected', lambda: tc.Connected())
            step('GetPID', lambda: tc.GetPID())
            step('GetTarget', lambda: tc.GetTarget())
            step('GetAPI', lambda: tc.GetAPI())
            step('TriggerCapture', lambda: tc.TriggerCapture(1))
            # 制造一次重绘，确保目标有 presentation 调用可供捕获
            try:
                subprocess.run(['adb', 'shell', 'input', 'swipe', '1200', '600', '900', '600', '300'],
                               capture_output=True, timeout=10)
            except Exception:
                pass
            msgs = []
            for i in range(200):
                m = tc.ReceiveMessage(None)
                s = str(m)
                try:
                    fields = {k: str(getattr(m, k))[:300] for k in dir(m)
                              if not k.startswith('_') and not callable(getattr(m, k))}
                except Exception:
                    fields = {}
                try:
                    nc = getattr(m, 'newCapture')
                    fields['newCapture_fields'] = {k: str(getattr(nc, k))[:200]
                        for k in dir(nc) if not k.startswith('_') and not callable(getattr(nc, k))}
                except Exception:
                    pass
                msgs.append({'text': s[:400], 'fields': fields})
                if 'NewCapture' in s or 'newCapture' in s or 'CaptureCopied' in s:
                    break
            log['messages'] = msgs
            save()
            cap_id = None
            for m in msgs:
                f = m.get('fields', {})
                for k in ('captureId', 'newCapture', 'ident', 'ID'):
                    if k in f and f[k] not in ('None', '0', ''):
                        try:
                            cap_id = int(f[k])
                            break
                        except ValueError:
                            pass
                if cap_id:
                    break
            log['capture_id'] = cap_id
            save()
            if cap_id:
                step('CopyCapture', lambda: tc.CopyCapture(cap_id, OUT))
                for i in range(40):
                    m = tc.ReceiveMessage(None)
                    if 'CaptureCopied' in str(m):
                        log['copied'] = str(m)[:400]
                        break
                save()
            log['local_rdc'] = OUT if os.path.exists(OUT) else None
            save()
except Exception:
    log['fatal'] = traceback.format_exc()
    save()
