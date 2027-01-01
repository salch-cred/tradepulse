from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome');t=b.new_page();t.set_default_timeout(25000);errors=[];t.on('pageerror',lambda e:errors.append(str(e)));t.goto(sys.argv[1] if len(sys.argv)>1 else Path('explorer.html').resolve().as_uri()+'#jobs',wait_until='domcontentloaded');assert t.locator('#reviewQueue').count(),'Missing cash review'
 def add(name):
  t.click('#newQuote')
  for k,v in [('clientName',name),('jobCargo','Rice'),('validUntil','2031-01-01'),('sell0','1200'),('buy0','900')]:t.fill('#'+k,v)
  t.click('#saveJob')
 add('Test One');t.click('.auditJob');assert 'Incomplete' in t.inner_text('#auditResult')
 for k,v in [('actual0','1050'),('actual1','200'),('actual2','0'),('actual3','0'),('billRef','B-007'),('dueOn','2025-04-03'),('received','450.25')]:t.fill('#'+k,v)
 print(t.inner_text('#auditResult'));assert '-50.00' in t.inner_text('#auditResult') and '749.75' in t.inner_text('#auditResult');t.click('#saveAudit');t.reload();assert 'Overdue' in t.inner_text('#reviewQueue');add('Test Two');t.locator('.auditJob').first.click();t.fill('#billRef','b-007');assert 'duplicate' in t.inner_text('#auditResult').lower();t.click('#cancelAudit');t.locator('.auditJob').last.click();t.fill('#received','1200');t.click('#saveAudit');assert 'Overdue' not in t.inner_text('#reviewQueue')
 for w in [320,390,768,1440]:
  t.set_viewport_size({'width':w,'height':900});assert t.evaluate('document.documentElement.scrollWidth<=innerWidth');t.locator('.auditJob').last.click();assert t.evaluate('document.querySelector("#auditModal").scrollWidth<=document.querySelector("#auditModal").clientWidth');t.click('#cancelAudit')
 assert not errors,errors;print('PASS: incomplete cost protection, margin loss, overdue, partial payment, duplicate, paid, four widths');b.close()