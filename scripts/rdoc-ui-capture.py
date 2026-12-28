"""qrenderdoc --ui-python 启动脚本：用内嵌的 renderdoc 1.47 Python 绑定做 headless 抓帧。

    "/c/Program Files/RenderDoc/qrenderdoc.exe" --ui-python scripts/rdoc-ui-capture.py

不用 pyrenderdoc 的 UI 对象（同步 ConnectToRemoteServer 会阻塞 Qt 事件循环死锁），
也不用 QTimer（--ui-python 阶段的回调不触发）。qrenderdoc 内嵌的 `renderdoc`
模块与设备端 remote server 同为 1.47，协议兼容；MCP 的 renderdoc.pyd 是 1.30，
直连会报 Incompatible version，只适合回放 .rdc。

前置：
    adb shell am start -n org.renderdoc.renderdoccmd.arm64/.Loader -e renderdoccmd remoteserver
    adb forward tcp:38969 localabstract:renderdoc_39920   # qrenderdoc 也会自动设置
"""
import json
import os
import traceback

LOG = os.path.join('build', 'rdoc-capture-log.json')
URL = os.environ.get('RDOC_URL', '127.0.0.1:38969')
APP = os.environ.get('RDOC_APP', 'io.dsh.workbuddy/.MainActivity')
CMDLINE = os.environ.get('RDOC_CMDLINE', '--es game golden-temple')
log = {'url': URL, 'steps': []}


def save():
    os.makedirs(os.path.dirname(LOG) or '.', exist_ok=True)
    with open(LOG, 'w') as f:
        json.dump(log, f, ensure_ascii=False, indent=2)


def step(name, fn):
    try:
        v = fn()
        log['steps'].append({'name': name, 'ok': True, 'value': str(v)[:800]})
        save()
        return v
    except Exception as e:
        log['steps'].append({'name': name, 'ok': False, 'error': str(e),
                             'trace': traceback.format_exc()[-600:]})
        save()
        return None


try:
    import renderdoc
    step('VersionString', lambda: renderdoc.GetVersionString())
    step('CheckRemoteServerConnection', lambda: renderdoc.CheckRemoteServerConnection(URL))
    res, srv = step('CreateRemoteServerConnection',
                    lambda: renderdoc.CreateRemoteServerConnection(URL)) or (None, None)
    if srv is not None:
        step('Ping', lambda: srv.Ping())
        step('GetHomeFolder', lambda: srv.GetHomeFolder())
    ident = step('EnumerateRemoteTargets',
                 lambda: renderdoc.EnumerateRemoteTargets(URL, 0))
    # 设备端 remote server 就绪前启动的 App 不会注册 target control，
    # 从 remote server 侧重新拉起目标（会注入 layer 并返回 ident）。
    if not ident and srv is not None and os.environ.get('RDOC_NO_INJECT') != '1':
        try:
            opts = renderdoc.CaptureOptions()
        except Exception:
            opts = renderdoc.GetDefaultCaptureOptions()
        ex = step('ExecuteAndInject',
                  lambda: srv.ExecuteAndInject(APP, '', CMDLINE, [], opts))
        log['execute_result'] = str(ex)
        try:
            log['execute_fields'] = {k: str(getattr(ex, k))[:300]
                for k in dir(ex) if not k.startswith('_') and not callable(getattr(ex, k))}
        except Exception as ee:
            log['execute_fields_error'] = str(ee)
        try:
            ident = ex.ident
        except Exception:
            ident = step('EnumerateRemoteTargets2',
                         lambda: renderdoc.EnumerateRemoteTargets(URL, 0))
    log['ident'] = str(ident)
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
            for i in range(30):
                msg = step('ReceiveMessage%d' % i, lambda: tc.ReceiveMessage(None))
                s = str(msg)
                if 'NewCapture' in s or 'CaptureCopied' in s or 'newCapture' in s:
                    log['capture_message'] = s
                    save()
                    break
            log['messages'] = [str(x.get('value'))[:200] for x in log['steps']
                               if x['name'].startswith('ReceiveMessage')]
            save()
except Exception:
    log['fatal'] = traceback.format_exc()
    save()
