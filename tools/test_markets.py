from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome')
    page = browser.new_page(offline=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto((root/'explorer.html').as_uri())
    script = root/'markets.js'
    if not page.locator('#markets').count(): page.add_script_tag(path=str(script))
    print(page.evaluate('[Object.keys(C).length,route.a,route.b]'))
    assert page.locator('.layout + #markets').count() == 1
    origin = page.evaluate('C[route.a][0]')
    page.click('#swap')
    assert page.locator('#markets h3').last.inner_text().endswith(origin)
    page.evaluate("route.a='US';route.b='AQ';document.querySelector('#route').textContent='test'")
    assert page.locator('#markets svg:not(h2 svg)').count() == 5
    assert page.locator('#markets').inner_text().count('Unavailable') == 5
    print(page.locator('#markets').inner_text()[:240])
    print(page.evaluate('''async()=>{const counts=[];for(const id of Object.keys(C)){route.a=id;document.querySelector('#route').textContent=id;await Promise.resolve();const card=document.querySelector('#markets article');if(!card.querySelector('h3').textContent.endsWith(C[id][0]))throw Error(id);counts.push(card.querySelectorAll('time').length)}return [counts.filter(Boolean).length,counts.filter(x=>x===5).length]}'''))
    for width in [320,390,768,1366]:
        page.set_viewport_size({'width':width,'height':840})
        assert page.locator('#markets').evaluate('e=>e.scrollWidth<=e.clientWidth'),width
    assert not errors,errors
    browser.close()
