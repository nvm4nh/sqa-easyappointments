from rlib import *
import time
for _ in range(60):
    try:
        import urllib.request; urllib.request.urlopen(BASE+"/index.php/installation",timeout=5); break
    except Exception as e: time.sleep(3)
with sync_playwright() as p:
    b,c=ctx(p); pg=c.new_page(); pg.goto(BASE+"/index.php/installation"); pg.wait_for_timeout(1500)
    print(pg.url); print([ (e.get_attribute('id')) for e in pg.query_selector_all('input,select')])
    vals={"first-name":"Quan","last-name":"Tri","email":"admin@test.local","phone-number":"0900000000","username":"admin","password":PW,"password-confirm":PW,"company-name":"Phong kham SQA","company-email":"admin@test.local","company-link":"http://localhost:8888"}
    for k,v in vals.items():
        if pg.locator("#"+k).count(): pg.fill("#"+k,v)
        else: print("missing",k)
    pg.click("#install"); pg.wait_for_timeout(8000); shot(pg,"00_cai-dat"); print(pg.inner_text("body")[:400]); b.close()
