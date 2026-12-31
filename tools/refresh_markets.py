"""Run python tools/refresh_markets.py with curl on PATH. No runtime network dependency."""
import json, subprocess, sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

codes = 'NY.GDP.MKTP.CD SP.POP.TOTL NE.EXP.GNFS.CD NE.IMP.GNFS.CD NE.TRD.GNFS.ZS'.split()

def fetch(key):
    endpoint = 'country?format=json&per_page=500' if key == 'regions' else f'country/all/indicator/{key}?format=json&per_page=30000'
    url = 'https://api.worldbank.org/v2/' + endpoint
    print(url)
    raw = (Path(sys.argv[1])/key).read_bytes() if len(sys.argv)>1 else subprocess.check_output(['curl','-fsSL','--retry','3','--max-time','120',url])
    meta, rows = json.loads(raw)
    if meta['pages'] != 1 or len(rows)!=meta['total']: raise ValueError('Incomplete '+key)
    return meta,rows

with ThreadPoolExecutor(4) as pool:
    (_,regions), *sources = pool.map(fetch,['regions',*codes])
ids = {r['id']:r['iso2Code'] for r in regions if r['region']['value']!='Aggregates'}
data = {}
dates = set()
for i,(meta,rows) in enumerate(sources):
    if str(meta['sourceid'])!='2': raise ValueError('Not WDI')
    dates.add(meta['lastupdated'])
    by_country = {}
    for row in rows:
        if row['indicator']['id']!=codes[i]: raise ValueError('Wrong indicator')
        key = ids.get(row['countryiso3code'])
        if not key or row['value'] is None: continue
        by_country.setdefault(key,{})[int(row['date'])] = round(row['value'],4 if i==4 else 0)
    if len(by_country)<150: raise ValueError('Insufficient coverage')
    print(codes[i],len(by_country))
    for key,series in by_country.items():
        latest = max(series)
        values = [series.get(y) for y in range(latest-9,latest+1)]
        data.setdefault(key,[None]*5)[i] = [latest,*[int(v) if v is not None and i!=4 else v for v in values]]
if len(dates)!=1: raise ValueError('Mixed WDI releases')
path = Path(__file__).resolve().parents[1]/'markets.js'
before,_,after = path.read_text(encoding='utf8').split('/* WDI */')
blob = json.dumps(dict(updated=dates.pop(),codes=codes,data=data),sort_keys=True,separators=(',',':'),allow_nan=False)
path.write_text(before+'/* WDI */'+blob+'/* WDI */'+after,encoding='utf8')
print(len(data),'economies',sum(all(row) for row in data.values()),'complete')
