# Chup minh chung thu nghiem kha dung (12/12/2026): lich do ND1..ND5 tao ngay 09/12 cho ngay 15/12,
# xem bang tai khoan le tan (chi duoc giao BS. An) va admin (thay ca BS. Binh).
# Mat khau admin doc tu admin.txt tren may truong nhom, khong luu trong repo.
import pathlib
from playwright.sync_api import sync_playwright
here = pathlib.Path(r'C:\Users\Admin\Downloads\QAQC\_selenium-run\kd')
adm = open(r'C:\Users\Admin\Downloads\QAQC\admin.txt', encoding='utf-8').read().splitlines()[2].split(':', 1)[1].strip()

def shot(b, user, pw, name):
    ctx = b.new_context(viewport={'width': 1366, 'height': 1000}, timezone_id='Asia/Ho_Chi_Minh')
    pg = ctx.new_page()
    pg.goto('http://localhost:8888/index.php/login')
    pg.fill('#username', user); pg.fill('#password', pw); pg.click('#login')
    pg.wait_for_selector('#calendar', timeout=20000)
    pg.wait_for_timeout(2500)
    if pg.locator('.fc-timeGridWeek-button').count():
        pg.click('.fc-timeGridWeek-button'); pg.wait_for_timeout(800)
    pg.click('.fc-next-button'); pg.wait_for_timeout(3000)
    pg.screenshot(path=str(here / f'{name}.png'), full_page=True)
    print(name, pg.locator('.fc-event').count(), 'su kien;', pg.locator('.fc-toolbar-title').inner_text())
    ctx.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    shot(b, 'letan.ha', 'Letan@123', 'KD-lich-le-tan')  # mat khau mau cua seed-data.php
    shot(b, 'admin', adm, 'KD-lich-admin')
    b.close()
