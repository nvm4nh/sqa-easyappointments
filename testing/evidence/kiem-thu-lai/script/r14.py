from rlib import *
import base64, urllib.request, time, datetime as dt
OUT=[]
def L(*a):
    s=" ".join(str(x) for x in a); log(s); OUT.append(now()+" "+s)
st=(dt.datetime.now()+dt.timedelta(minutes=36)).replace(second=0,microsecond=0)
en=st+dt.timedelta(minutes=30)
req=urllib.request.Request(BASE+"/index.php/api/v1/appointments",method="POST",data=json.dumps({"start":st.strftime("%Y-%m-%d %H:%M:%S"),"end":en.strftime("%Y-%m-%d %H:%M:%S"),"serviceId":2,"providerId":4,"customerId":8}).encode())
req.add_header("Content-Type","application/json"); req.add_header("Authorization","Basic "+base64.b64encode(("admin:"+PW).encode()).decode())
r=json.loads(urllib.request.urlopen(req).read()); H=r["hash"]
L("===== BUG-14 (TC-M2-04): tao lich cho bn2 qua API, BS. An, bat dau",st,"id",r["id"],"hash",H,"; book_advance_timeout =",sql("select value from ea_settings where name='book_advance_timeout';"))
with sync_playwright() as p:
    b,c=ctx(p); pg=c.new_page(); pg.goto(BASE+"/index.php/booking/reschedule/"+H); pg.wait_for_timeout(2500)
    L("Mo trang doi lich luc con",round((st-dt.datetime.now()).total_seconds()/60,1),"phut; co nut Cancel?",pg.locator("#cancel-appointment").count()); shot(pg,"BUG-14_1")
    while (st-dt.datetime.now()).total_seconds()>29*60: time.sleep(10)
    L("Con",round((st-dt.datetime.now()).total_seconds()/60,1),"phut (duoi 30).")
    b2,c2=ctx(p); p2=c2.new_page(); p2.goto(BASE+"/index.php/booking/reschedule/"+H); p2.wait_for_timeout(2500)
    L("Doi chung: mo LAI link doi lich bay gio ->",re.sub(r"\s+"," ",p2.inner_text("body"))[:200]); shot(p2,"BUG-14_2"); b2.close()
    pg.click("#cancel-appointment"); pg.wait_for_timeout(800); pg.fill("#cancellation-reason","Test khoa lich")
    pg.click(".modal.show button:has-text('Confirm')"); pg.wait_for_timeout(3500)
    L("Tab cu bam Cancel + Confirm -> url",pg.url,"| trang:",re.sub(r"\s+"," ",pg.inner_text("body"))[:200]); shot(pg,"BUG-14_3"); b.close()
L("CSDL lich hash",H,":",sql(f"select id,start_datetime from ea_appointments where hash='{H}';") or "KHONG CON (da bi huy)")
open(os.path.join(EVR,"log-BUG-14.txt"),"w",encoding="utf-8").write("\n".join(OUT)+"\n")
