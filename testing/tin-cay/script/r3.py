import sys, threading, re, json, time
sys.path.insert(0, r"C:\Users\Admin\Downloads\QAQC\_run0512")
import lib
from lib import *
lib.EV = r"C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\testing\evidence\tin-cay"
DATE = "2026-12-16"
runs = [(1, "11:00 am"), (2, "11:30 am"), (3, "1:00 pm")]
results = []
with sync_playwright() as p:
    for lan, hour in runs:
        log(f"===== R3 lan {lan}: Kham tong quat, BS. An, {DATE} {hour}, 3 trinh duyet Chromium doc lap =====")
        bs = []
        for i in (1, 2, 3):
            b, c = ctx(p)
            c.add_init_script("""(()=>{const o=XMLHttpRequest.prototype.open,sd=XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.open=function(m,u){this._u=u;return o.apply(this,arguments)};
XMLHttpRequest.prototype.send=function(){this.addEventListener('loadend',()=>{if(String(this._u).includes('booking/register'))localStorage.setItem('r3reg',JSON.stringify({status:this.status,body:this.responseText.slice(0,400)}))});return sd.apply(this,arguments)};})();""")
            pg = c.new_page()
            open_booking(pg, "Khám tổng quát", "An")
            body, hours = pick_date(pg, DATE)
            log(f"TD{i} co {hour}?", hour in hours)
            choose_hour(pg, hour)
            fill_customer(pg, "Dong", f"Thoi {i}", f"dongthoi{i}@test.local", f"09000001{lan}{i}")
            to_confirm(pg)
            log(f"TD{i} buoc xac nhan:", re.sub(r"\s+", " ", pg.inner_text("#wizard-frame-4"))[:160])
            res = {}
            # nghe thu dong (khong chan request) de trinh duyet tu gui register song song
            def mk(res):
                def h(resp):
                    if "booking/register" in resp.url:
                        res["status"] = resp.status; res["t"] = time.time()
                        try: res["body"] = resp.json()
                        except Exception:
                            try: res["body"] = resp.text()[:300]
                            except Exception as e: res["body"] = "KHONG DOC DUOC BODY: " + str(e)[:100]
                return h
            pg.on("response", mk(res))
            bs.append((i, b, pg, res))
        # bam Confirm cung luc: 3 trinh duyet trong cung tien trinh -> bam lien tiep khong cho (no_wait_after)
        t0 = time.time(); clicks = []
        for i, b, pg, res in bs:
            pg.click("#book-appointment-submit", no_wait_after=True); clicks.append(round(time.time() - t0, 3))
        log("Thoi diem bam Confirm (giay so voi lan bam dau):", clicks)
        for i, b, pg, res in bs:
            for _ in range(40):
                if "body" in res: break
                pg.wait_for_timeout(250)
            pg.wait_for_timeout(1500)
        for i, b, pg, res in bs:
            log(f"TD{i} register HTTP {res.get('status')} (phan hoi sau {round(res.get('t', t0) - t0, 3)} s):", json.dumps(res.get("body"), ensure_ascii=False))
            log(f"TD{i} URL:", pg.url)
            try: log(f"TD{i} XHR register (ghi trong trinh duyet):", pg.evaluate("localStorage.getItem('r3reg')"))
            except Exception as e: log(f"TD{i} khong doc duoc localStorage:", e)
            shot(pg, f"R3_{lan}_{i}")
            results.append((lan, hour, i, res.get("status"), res.get("body"), round(res.get("t", t0) - t0, 3)))
            b.close()
        time.sleep(1)
        log("DB lich BS. An", DATE, hour, ":", sql(f"select a.id,a.start_datetime,a.end_datetime,c.email from ea_appointments a join ea_users c on c.id=a.id_users_customer where a.id_users_provider=4 and a.start_datetime like '{DATE}%' order by a.id;").replace("\n", " | "))
print(json.dumps(results, ensure_ascii=False))
