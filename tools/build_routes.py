# uv run --with searoute==1.7.1 --with networkx python tools/build_routes.py
import json,searoute
from pathlib import Path
m=searoute.setup_M(backend='networkx');ids={p:i for i,p in enumerate(m)}
ports=json.loads(Path('ports.js').read_text(encoding='utf8').split('/* WPI DATA */')[1].strip()[:-2]);print([p for p in ports if p[0]=='SG'][:5]);print([p for p in ports if p[4] in ['USLAX','INMUN','NLRTM','CNSHA']]);
data={'nodes':list(m),'edges':[[ids[a],ids[b],d['weight'],d.get('passage')] for a,b,d in m.edges(data=True)],'ports':[p[:6] for p in ports]}
Path('network.js').write_text('// Adapted from searoute-py 1.7.1 Marnet and NGA WPI. See ROUTES.md\nwindow.lanes='+json.dumps(data,separators=(',',':'))+';',encoding='utf8')