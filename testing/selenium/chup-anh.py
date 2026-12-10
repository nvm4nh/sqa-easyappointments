# Chup anh minh chung cho muc 4.9: (1) log chay selenium-side-runner lan 1, (2) Calendar admin co 3 lich do Selenium tao.
import html, re, pathlib
from playwright.sync_api import sync_playwright

here = pathlib.Path(r'C:\Users\Admin\Downloads\QAQC\_selenium-run')
pw = open(r'C:\Users\Admin\Downloads\QAQC\admin.txt', encoding='utf-8').read().splitlines()[2].split(':', 1)[1].strip()

def log_html(n):
    t = (here / f'selenium-run-lan{n}.log').read_text(encoding='utf-8', errors='replace')
    t = re.sub(r'\x1b\[\d+m', '', t).replace('\u0393\u00ea\u00dc', '\u221a')
    t = '\n'.join(l for l in t.splitlines() if 'DeprecationWarning' not in l and 'trace-deprecation' not in l and 'RemoteException' not in l)
    return ('<html><body style="margin:0;background:#0c0c0c"><pre style="font:14px Consolas,monospace;color:#ccc;'
            'padding:16px;white-space:pre-wrap;width:1100px">PS C:\\...\\_selenium-run&gt; .\\chay-smoke.ps1 -lan %d\n%s</pre></body></html>'
            % (n, html.escape(t)))

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1140, 'height': 600}, device_scale_factor=1)
    for n in (1, 2, 3):
        pg.set_content(log_html(n))
        pg.screenshot(path=str(here / f'SEL-log-lan{n}.png'), full_page=True)
    ctx = b.new_context(viewport={'width': 1366, 'height': 900}, timezone_id='Asia/Ho_Chi_Minh')
    pg = ctx.new_page()
    pg.goto('http://localhost:8888/index.php/login')
    pg.fill('#username', 'admin'); pg.fill('#password', pw); pg.click('#login')
    pg.wait_for_selector('#calendar', timeout=20000)
    pg.wait_for_timeout(3000)
    pg.screenshot(path=str(here / 'SEL-calendar.png'))
    b.close()
print('ok')
