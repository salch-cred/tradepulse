from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome');errors=[]
 for w,h in [(1440,900),(390,844),(320,568),(768,1024),(1024,720),(1920,1080)]:
  t=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<760);t.on('pageerror',lambda e:errors.append(str(e)));t.goto(sys.argv[1] if len(sys.argv)>1 else Path('index.html').resolve().as_uri());t.evaluate('document.fonts.ready');t.wait_for_timeout(300)
  for x in [0,.42,.92]:
   t.evaluate('p=>window.scrollTo({top:p*(document.querySelector("header").offsetHeight-document.querySelector(".stage").offsetHeight),behavior:"instant"})',x);t.wait_for_timeout(120);assert t.evaluate('document.documentElement.scrollWidth<=innerWidth');
   if w in (1440,390,320,768):t.screenshot(path=str(Path.home()/f'AppData/Local/hermes/cache/scratch/h{w}-{x}.jpg'))
  t.click('#freeze');assert t.locator('body.still').count();t.click('#freeze');t.locator('.mosaic button').first.click();t.keyboard.press('Escape');t.locator('[data-photo]').nth(1).click();t.wait_for_selector('#route');assert 'BR' in t.inner_text('#route');print(w,'passed');t.close()
 print(errors);assert not errors;b.close()