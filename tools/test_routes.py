from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome');t=b.new_page();t.set_default_timeout(7000);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.goto(sys.argv[1] if len(sys.argv)>1 else Path('routes.html').resolve().as_uri());assert t.locator('#distance').count(),'No sea route result'
 for a,z in [('INMUN','AEJEA'),('SGKEP','NLRTM'),('JPTYO','USLAX'),('USNYC','USLAX')]:
  t.fill('#origin',a);t.fill('#dest',z);t.click('#go');print(a,z,t.inner_text('#summary'));assert t.inner_text('#distance')!='—';assert t.evaluate('track.slice(1).every((p,i)=>Math.abs(p[1]-track[i][1])<180)')
  if a=='SGKEP':
   assert 'Suez' in t.inner_text('#via');d=t.inner_text('#distance');t.check('#suez');assert 'Suez' not in t.inner_text('#via') and t.inner_text('#distance')!=d;t.uncheck('#suez')
  if a=='USNYC':assert 'Panama' in t.inner_text('#via')
 t.fill('#freight','500');t.fill('#cost','3000');t.fill('#revenue','4200');assert '700' in t.inner_text('#profit');t.click('#swapRoute');assert 'Los Angeles' in t.input_value('#origin');
 for w in [320,390,768,1440]:
  t.set_viewport_size({'width':w,'height':900});t.wait_for_timeout(400);assert t.evaluate('innerWidth>=document.documentElement.scrollWidth');t.screenshot(path=str(Path.home()/f'AppData/Local/hermes/cache/scratch/route{w}.jpg'))
 assert not errors,errors;b.close()