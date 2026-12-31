from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome'); errors=[]
 for w in [320,390,768,1440]:
  t=b.new_page(viewport={'width':w,'height':850},is_mobile=w<700);t.on('pageerror',lambda e:errors.append(str(e)));t.goto(sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri());t.evaluate('document.fonts.ready');t.evaluate('document.querySelector("#harbour").scrollIntoView({behavior:"instant"})');t.wait_for_timeout(400);assert t.evaluate('innerWidth>=document.documentElement.scrollWidth');
  if w in (390,1440): t.locator('#harbour').screenshot(path=str(Path.home()/f'AppData/Local/hermes/cache/scratch/foot{w}.jpg'))
  def image():return t.locator('.tide canvas').screenshot()
  assert image()!=image();t.click('#hold');assert image()==image();t.click('#hold');assert image()!=image();t.click('.sailing a');t.wait_for_selector('#route');print(w,'OK');t.close()
 assert not errors,errors;b.close()