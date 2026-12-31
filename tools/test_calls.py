from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome'); t=b.new_page(); errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(4500)
 t.goto(sys.argv[1] if len(sys.argv)>1 else Path('explorer.html').resolve().as_uri()+'#calls');assert t.locator('#newCall').count()==1,'Port call planner missing'
 def add(name,start,end):
  t.click('#newCall');t.fill('#vessel',name);t.fill('#berth','B 1');t.fill('#eta','2025-01-02T'+start);t.fill('#etd','2025-01-02T'+end);t.click('#saveCall')
 add('Test One','09:00','12:00');assert 'Arrival overdue' in t.inner_text('#callRows');t.reload();assert 'Test One' in t.inner_text('#callRows')
 add('Test Two','10:00','11:00');assert 'Test One' in t.inner_text('#callError');t.fill('#eta','2025-01-02T12:00');t.fill('#etd','2025-01-02T14:00');t.click('#saveCall');assert t.locator('#callRows article').count()==2
 t.locator('#callRows button').first.click();t.select_option('#callStatus','Berthed');t.click('#saveCall');assert 'Departure overdue' in t.inner_text('#callRows');
 for w in (320,390,768,1440):
  t.set_viewport_size({'width':w,'height':920});assert t.evaluate('innerWidth>=document.documentElement.scrollWidth');t.locator('#calls').screenshot(path=str(Path.home()/f'AppData/Local/hermes/cache/scratch/calls{w}.jpg'))
 with t.expect_download() as d:t.click('#callsBackup')
 t.on('dialog',lambda d:d.accept());t.locator('#callRows button').first.click();t.click('#deleteCall');assert t.locator('#callRows article').count()==1
 t.set_input_files('#callsFile',str(d.value.path()));t.wait_for_selector('#callRows article:nth-child(2)');assert not errors,errors;print('PASS: persistence, adjacent berths, overlap, overdue, edit, delete, restore, responsive');b.close()