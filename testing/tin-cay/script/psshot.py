import subprocess, sys, html, datetime
from playwright.sync_api import sync_playwright
name, title = sys.argv[1], sys.argv[2]
env = r"C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\env"
ps = subprocess.run(["docker","compose","ps","-a"],cwd=env,capture_output=True,text=True).stdout
vol = subprocess.run(["docker","volume","ls"],capture_output=True,text=True).stdout
ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
txt = f"{title}\nThoi diem: {ts}\n\nPS {env}> docker compose ps -a\n{ps}\nPS> docker volume ls\n{vol}"
page = f"<html><body style='margin:0;background:#0c0c0c'><pre style='color:#ccc;font:14px Consolas,monospace;padding:16px;white-space:pre'>{html.escape(txt)}</pre></body></html>"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1500,"height":400}, device_scale_factor=2)
    pg.set_content(page); pg.screenshot(path=rf"C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\testing\evidence\tin-cay\{name}.png", full_page=True); b.close()
print(txt)
