import json, os
LOG = os.path.join('build', 'rdoc-ident-probe.json')
URL = os.environ.get('RDOC_URL', '127.0.0.1:38969')
out = {'url': URL, 'tries': []}
import renderdoc
for ident in [1, 2, 38920, 39920, 38960]:
    try:
        tc = renderdoc.CreateTargetControl(URL, ident, 'workbuddy', True)
        out['tries'].append({'ident': ident, 'tc': str(tc),
                             'connected': str(tc.Connected()) if tc else None,
                             'pid': str(tc.GetPID()) if tc else None})
        if tc: tc.Shutdown()
    except Exception as e:
        out['tries'].append({'ident': ident, 'error': str(e)})
with open(LOG, 'w') as f: json.dump(out, f, indent=2)
