from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome');t=b.new_page();t.set_default_timeout(4500);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.goto(sys.argv[1] if len(sys.argv)>1 else Path('explorer.html').resolve().as_uri()+'#jobs');assert t.locator('#newQuote').count(),'No quote workflow'
 t.click('#newQuote');t.fill('#clientName','Test & Co');t.fill('#jobCargo','Rice');t.fill('#sell0','1250.50');t.fill('#buy0','900');t.fill('#sell1','110');t.fill('#buy1','100');t.fill('#validUntil','2031-01-01');t.click('#saveJob');assert '360.50' in t.inner_text('#jobs');t.reload();t.click('#jobs .previewJob');assert '1,360.50' in t.inner_text('#customerCopy') and '900' not in t.inner_text('#customerCopy');import pymupdf
 doc=pymupdf.open(stream=t.pdf(),filetype='pdf');content=''.join(page.get_text() for page in doc);print(content[:210]);assert '1,360.50' in content and '900.00' not in content and '360.50 USD' not in content
 t.keyboard.press('Escape');t.click('#jobs .advance');t.click('#jobs .advance');assert 'Booked' in t.inner_text('#jobList');t.click('#newQuote');assert t.locator('#customers option').count()==1;t.keyboard.press('Escape');
 for w in [320,390,768,1440]:
  t.set_viewport_size({'width':w,'height':920});assert t.evaluate('innerWidth>=document.documentElement.scrollWidth');t.locator('#jobs').screenshot(path=str(Path.home()/f'AppData/Local/hermes/cache/scratch/jobs{w}.jpg'))
 with t.expect_download() as d:t.click('#backupJobs')
 t.on('dialog',lambda d:d.accept());t.click('#jobs .editJob');t.click('#removeJob');assert not t.locator('.editJob').count();t.set_input_files('#restoreJobs',str(d.value.path()));t.wait_for_selector('.editJob');assert not errors,errors;print('PASS: quote totals, private costs, customer reuse, booking, persistence, backup and four widths');b.close()
