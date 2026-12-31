from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
base=sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri()
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome');errors=[]
 for w in [1440,390,320,768,1081,1920]:
  t=b.new_page(viewport={'width':w,'height':940},is_mobile=w<700);t.on('pageerror',lambda e:errors.append(str(e)));t.set_default_timeout(5500);t.goto(base);t.evaluate('document.fonts.ready');t.wait_for_selector('.directoryList');t.evaluate('document.querySelector("#tools").scrollIntoView({behavior:"instant"})');t.wait_for_timeout(650);folder=Path.home()/'AppData/Local/hermes/cache/scratch';t.locator('#tools').screenshot(path=str(folder/f'tools{w}.jpg'));t.click('.directoryList a[href$=calc]');t.wait_for_selector('#pin');t.wait_for_timeout(450);t.evaluate('window.scrollTo(0,0)');t.screenshot(path=str(folder/f'dash{w}.jpg'));print(w,t.evaluate('document.documentElement.scrollWidth'),errors);assert t.evaluate('document.documentElement.scrollWidth<=innerWidth');t.click('#pin');t.click('#swap');t.reload();t.wait_for_selector('#pin');
  if w<=1080:t.click('#sideToggle')
  t.click('#recent button');assert 'IN → AE' in t.inner_text('#route');t.fill('#n2','500');assert '600' in t.inner_text('#parts');t.close()
 assert not errors,errors;b.close()