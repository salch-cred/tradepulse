from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    t=b.new_page(); errors=[]; t.on('pageerror',lambda e:errors.append(str(e)))
    t.goto(Path(__file__).with_name('explorer.html').as_uri());t.on('dialog',lambda d:d.accept())
    assert t.is_disabled('#useA')
    for x in 'AB':
        for i in range(6): t.fill(f'#q{x}{i}',str(100 if x=='A' else 200))
    print(t.inner_text('#compare')); assert '600' in t.inner_text('#compare')
    for k,v in zip(['freeDay','returnDay','rate','units'],['2026-12-30','2027-01-02','100','2']): t.fill('#'+k,v)
    print(t.inner_text('#delay')); assert '600' in t.inner_text('#delay')
    t.check('#ready0');t.click('#useA');assert float(t.input_value('#n6'))==500
    t.reload();assert t.is_checked('#ready0');t.click('#swap');assert not t.is_checked('#ready0')
    t.click('#swap');assert t.is_checked('#ready0');t.click('#clearDesk');assert not t.is_checked('#ready0')
    for w in [320,390,900,1366]:
        t.set_viewport_size({'width':w,'height':840});print(w,t.evaluate('document.documentElement.scrollWidth'))
        assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
