# qrenderdoc --ui-python 启动时执行，内省 pyrenderdoc 的自动化能力
import json, os
res = {}
try:
    res['methods'] = [m for m in dir(pyrenderdoc) if not m.startswith('_')]
except Exception as e:
    res['error'] = str(e)
try:
    import qrenderdoc
    res['qrenderdoc'] = [m for m in dir(qrenderdoc) if not m.startswith('_')][:80]
except Exception as e:
    res['qrenderdoc_error'] = str(e)
os.makedirs('build', exist_ok=True)
with open('build/rdoc-ui-probe.json', 'w') as f:
    json.dump(res, f, indent=2)
