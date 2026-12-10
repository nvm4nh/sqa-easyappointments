from rlib import *
import base64, urllib.request, urllib.error, time
OUT=[]
def L(*a):
    s=" ".join(str(x) for x in a); log(s); OUT.append(now()+" "+s)
def clear(): app("rm -f /var/www/html/storage/cache/login_attempts_*")
def counters(): return app("cd /var/www/html/storage/cache && for f in login_attempts_*; do [ -e \"$f\" ] && echo \"$f: $(cat $f)\"; done; true") or "(khong co file)"
def api(method, path, body=None, pw=None, raw=None):
    data = raw.encode() if raw is not None else (json.dumps(body).encode() if body is not None else None)
    req=urllib.request.Request(BASE+"/index.php/api/v1/"+path, method=method, data=data)
    if data is not None: req.add_header("Content-Type","application/json")
    req.add_header("Authorization","Basic "+base64.b64encode(("admin:"+(pw or PW)).encode()).decode())
    try: r=urllib.request.urlopen(req); return r.status, r.read().decode("utf-8","replace")
    except urllib.error.HTTPError as e: return e.code, e.read().decode("utf-8","replace")
def web_login(pg,u,pw):
    pg.goto(BASE+"/index.php/login"); pg.fill("#username",u); pg.fill("#password",pw)
    res={}
    def h(route):
        r=route.fetch(); res["s"]=r.status; res["b"]=r.text()[:200]; route.fulfill(response=r)
    pg.route("**/login/validate",h); pg.click("button[type=submit]"); pg.wait_for_timeout(2000); pg.unroute("**/login/validate")
    return res.get("s"),res.get("b")
with sync_playwright() as p:
    b,c=ctx(p); pg=c.new_page()
    # BUG-01
    L("===== BUG-01 (TC-M7-09/10)"); clear()
    s,bd=web_login(pg,"bs an","Abc@12345"); L("'bs an' / Abc@12345 -> HTTP",s,bd); shot(pg,"BUG-01_1")
    L("Hop thoai hien:", re.sub(r"\s+"," ",pg.inner_text("body"))[:200])
    s,bd=web_login(pg,"bs.an","saimatkhau"); L("'bs.an' / saimatkhau -> HTTP",s,bd); shot(pg,"BUG-01_2")
    # BUG-02
    L("===== BUG-02 (TC-M7-13)"); clear(); c.clear_cookies()
    for i in range(1,6): s,bd=web_login(pg,"bs.an","saimatkhau"); L(f"sai lan {i}: HTTP",s,bd)
    s,bd=web_login(pg,"bs.an","Bacsi@123"); L("lan 6 dung mat khau: HTTP",s,bd); shot(pg,"BUG-02_1")
    L("Thong bao tren trang:", re.sub(r"\s+"," ",pg.inner_text("body"))[:250])
    L("Bo dem sau lan 6:", counters())
    time.sleep(65)
    s,bd=web_login(pg,"bs.an","Bacsi@123"); L("sau 65 s, thu lai dung mat khau: HTTP",s,bd)
    L("Bo dem sau lan thu lai (so sanh 'time' voi lan truoc):", counters())
    b.close()
    # BUG-04
    L("===== BUG-04 (TC-M7-17)"); clear()
    st,bd=api("POST","secretaries",{"firstName":"Le","lastName":"Tan TC17","email":"letan.tc17@test.local","phone":"0900000017","providers":[],"settings":{"username":"le tan","password":"Letan@123","notifications":False,"calendarView":"default"}})
    L("Tao le tan username 'le tan' qua API: HTTP",st,bd[:200])
    L("CSDL:", sql("select u.id,s.username from ea_users u join ea_user_settings s on s.id_users=u.id where s.username='le tan';"))
    b,c=ctx(p); pg=c.new_page()
    s,bd=web_login(pg,"le tan","Letan@123"); L("Dang nhap 'le tan' / Letan@123 -> HTTP",s,bd); shot(pg,"BUG-04_1"); b.close()
    # BUG-08
    L("===== BUG-08 (TC-M7-14)"); clear()
    b,c=ctx(p); pg=c.new_page()
    for i in range(1,6): s,bd=web_login(pg,"bs.an","saimatkhau"); L(f"May A sai lan {i}: HTTP",s,bd)
    s,bd=web_login(pg,"bs.an","Bacsi@123"); L("May A dung mat khau (doi chung): HTTP",s,bd); shot(pg,"BUG-08_1"); b.close()
    L("Bo dem:", counters())
    script='''BASE=http://app/index.php
echo "IP B: $(hostname -i 2>/dev/null)"
curl -s -c /tmp/j "$BASE/login" -o /dev/null -w "GET login HTTP %{http_code}\\n"
T=$(grep csrf_cookie /tmp/j | awk '{print $7}')
curl -s -b /tmp/j -c /tmp/j -w "\\nHTTP %{http_code}\\n" --data-urlencode "csrf_token=$T" --data-urlencode "username=bs.an" --data-urlencode "password=Bacsi@123" "$BASE/login/validate"
curl -s -b /tmp/j -o /dev/null -w "GET calendar HTTP %{http_code} -> %{redirect_url}\\n" "$BASE/calendar"
'''
    r=subprocess.run(["docker","run","--rm","--network","sqa-ea-retest_default","--entrypoint","sh","curlimages/curl","-c",script],capture_output=True,text=True)
    L("IP B (container curl) dang nhap dung mat khau:\n"+r.stdout+r.stderr)
    # BUG-09
    L("===== BUG-09 (TC-M7-18)"); clear()
    for i in range(1,11): s,bd=api("GET","services",pw="saimatkhau"); L(f"API sai lan {i}: HTTP {s} {bd[:80]!r}")
    s,bd=api("GET","services"); L(f"Lan 11 dung mat khau: HTTP {s} {bd[:60]!r}")
    L("Bo dem:", counters())
    # BUG-12
    L("===== BUG-12 (TC-M8-04)")
    s,bd=api("POST","customers",{"firstName":"Test","lastName":"API","email":"api1@test.local","phone":"abc"}); L("POST customers phone 'abc': HTTP",s,bd[:200])
    L("CSDL:", sql("select id,email,phone_number from ea_users where email='api1@test.local';"))
    # BUG-13
    L("===== BUG-13 (TC-M8-05)")
    s,bd=api("POST","appointments",{"start":"2026-12-14 09:00:00","end":"2026-12-14 09:30:00","serviceId":2,"providerId":4,"customerId":7}); L("Lich 1 (bn1) BS. An 14/12 09:00: HTTP",s,bd[:160])
    s,bd=api("POST","appointments",{"start":"2026-12-14 09:00:00","end":"2026-12-14 09:30:00","serviceId":2,"providerId":4,"customerId":9}); L("Lich 2 (bn3) trung gio cung bac si: HTTP",s,bd[:160])
    L("CSDL lich BS. An 14/12 09:00:", sql("select id,start_datetime,end_datetime,id_users_customer from ea_appointments where id_users_provider=4 and start_datetime='2026-12-14 09:00:00';").replace("\n"," | "))
    # BUG-16
    L("===== BUG-16 (R2-03, R2-11, R2-12)")
    s,bd=api("POST","customers",raw="day khong phai json"); L("R2-03 body khong phai JSON: HTTP",s,bd[:300].replace("\n"," "))
    s,bd=api("GET","availabilities"); L("R2-11 availabilities khong tham so: HTTP",s,bd[:300].replace("\n"," "))
    s,bd=api("GET","availabilities?providerId=4&serviceId=2&date=abc"); L("R2-12 date=abc: HTTP",s,bd[:400].replace("\n"," "))
open(os.path.join(EVR,"log-A-dang-nhap-api.txt"),"w",encoding="utf-8").write("\n".join(OUT)+"\n")
