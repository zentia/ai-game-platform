import json, os
res = {}
def dump(o):
    return [m for m in dir(o) if not m.startswith('_')] if o is not None else None
try:
    d = pyrenderdoc.GetCaptureDialog()
    res['capture_dialog'] = dump(d)
except Exception as e: res['dialog_err'] = str(e)
try:
    res['replay'] = dump(pyrenderdoc.Replay())
except Exception as e: res['replay_err'] = str(e)
try:
    import renderdoc
    res['renderdoc_capture'] = [m for m in dir(renderdoc) if 'capture' in m.lower() or 'remote' in m.lower()][:60]
except Exception as e: res['rd_err'] = str(e)
with open('build/rdoc-ui-probe2.json','w') as f: json.dump(res,f,indent=2)
