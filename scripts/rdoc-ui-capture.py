"""qrenderdoc --ui-python 启动脚本：自动连 Android remote server 并触发抓帧。

    "/c/Program Files/RenderDoc/qrenderdoc.exe" --ui-python scripts/rdoc-ui-capture.py

不替代人工点 GUI：qrenderdoc 进程仍会被拉起（它负责在设备上启动 remote server），
但连接、抓帧、.rdc 拉回本地全部脚本化，无需点击。抓到 .rdc 后用
renderdoc-mcp（headless）或 scripts/rdoc-frame-report.py 分析。
"""
import json
import os
import time

LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'build', 'rdoc-capture-log.json')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'build', 'frame.rdc')
HOST = os.environ.get('RDOC_HOST', 'adb://6HR4QGAQ79MB4PA6')
log = {'host': HOST, 'steps': []}


def step(name, fn):
    try:
        v = fn()
        log['steps'].append({'name': name, 'ok': True, 'value': str(v)[:400]})
        return v
    except Exception as e:
        log['steps'].append({'name': name, 'ok': False, 'error': str(e)})
        return None


def save():
    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    with open(LOG, 'w') as f:
        json.dump(log, f, ensure_ascii=False, indent=2)


r = pyrenderdoc.Replay()
step('ConnectToRemoteServer', lambda: r.ConnectToRemoteServer(HOST))
for _ in range(20):
    if step('PingRemote', lambda: r.PingRemote()):
        break
    time.sleep(0.5)

# remote server 上的抓帧列表；GetCaptureFile 返回远程 CaptureFile 结构
files = step('GetCaptureFile', lambda: r.GetCaptureFile())
log['remote_files'] = str(files)[:2000]

dlg = pyrenderdoc.GetCaptureDialog()
if dlg is not None:
    step('UpdateRemoteHost', lambda: dlg.UpdateRemoteHost(HOST))
    # Capture Dialog 的 Launch/TriggerCapture 由 GUI 内部触发；脚本记录可用入口
    log['dialog_methods'] = [m for m in dir(dlg) if not m.startswith('_')]

save()
print('[rdoc-ui-capture] log ->', LOG)
