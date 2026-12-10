from rlib import *
OUT=[]
def L(*a):
    s=" ".join(str(x) for x in a); log(s); OUT.append(now()+" "+s)
def book(p,service,prov,date,hour,cust,shotname):
    b,c=ctx(p); pg=c.new_page()
    open_booking(pg,service,prov); body,h=pick_date(pg,date)
    if hour not in h: L("KHONG co gio",hour,h[:12]); b.close(); return None,None
    choose_hour(pg,hour); fill_customer(pg,*cust); to_confirm(pg)
    st,bd=submit(pg); shot(pg,shotname); b.close(); return st,bd
errs_js="els=>els.filter(e=>e.offsetParent).map(e=>(e.id||e.className)+': '+e.textContent.trim())"
with sync_playwright() as p:
    # BUG-05
    L("===== BUG-05 (TC-M1-05)")
    b,c=ctx(p); pg=c.new_page()
    open_booking(pg,"Khám tổng quát","An"); pick_date(pg,"2026-12-15"); choose_hour(pg,"10:00 am")
    fill_customer(pg,"Lan","Trần","lan.tran@test.local",""); pg.click("#button-next-3"); pg.wait_for_timeout(1200)
    vis=lambda: [f for f in range(1,5) if pg.is_visible(f"#wizard-frame-{f}")]
    L("SDT trong: buoc dang hien",vis(),"| class o SDT:",pg.get_attribute("#phone-number","class"),"| phan tu loi hien:",pg.eval_on_selector_all(".invalid-feedback, .text-danger, #form-message, .alert",errs_js)); shot(pg,"BUG-05_1")
    pg.fill("#phone-number","abc"); pg.click("#button-next-3"); pg.wait_for_timeout(1200)
    L("SDT 'abc': buoc dang hien",vis(),"| class o SDT:",pg.get_attribute("#phone-number","class"),"| phan tu loi hien:",pg.eval_on_selector_all(".invalid-feedback, .text-danger, #form-message, .alert",errs_js)); shot(pg,"BUG-05_2")
    L("So phan tu #form-message tren trang:",pg.locator("#form-message").count()); b.close()
    # BUG-06
    L("===== BUG-06 (TC-M1-07), bn3, ngay 15/12")
    BN3=("Ba","Bệnh nhân","bn3@test.local","0900000003")
    for svc,prov,hr,sn in [("Khám tổng quát","An","10:30 am","BUG-06_1"),("Khám nhi","Bình","10:30 am","BUG-06_2"),("Khám nhi","Bình","10:45 am","BUG-06_3")]:
        st,bd=book(p,svc,prov,"2026-12-15",hr,BN3,sn); L(svc,prov,hr,"-> HTTP",st,json.dumps(bd,ensure_ascii=False)[:150])
    L("CSDL lich bn3 15/12:",sql("select a.id,a.start_datetime,a.end_datetime,a.id_users_provider from ea_appointments a where a.id_users_customer=9 and a.start_datetime like '2026-12-15%' order by a.start_datetime;").replace("\n"," | "))
    # BUG-11
    L("===== BUG-11 (TC-M6-03)")
    L("Ho so bn1 truoc:",sql("select id,first_name,last_name,phone_number from ea_users where email='bn1@test.local';"))
    st,bd=book(p,"Khám tổng quát","An","2026-12-15","2:00 pm",("Kẻ Mạo","Danh","bn1@test.local","0999999999"),"BUG-11_1"); L("Dat lich bang email bn1, ten 'Kẻ Mạo Danh' -> HTTP",st,json.dumps(bd,ensure_ascii=False)[:150])
    L("Ho so bn1 sau:",sql("select id,first_name,last_name,phone_number from ea_users where email='bn1@test.local';"))
    # BUG-07
    L("===== BUG-07 (TC-M2-03)")
    H=sql("select hash from ea_appointments where id_users_customer=9 and start_datetime='2026-12-15 10:30:00' and id_users_provider=4;")
    b,c=ctx(p); pg=c.new_page(); pg.goto(BASE+"/index.php/booking/reschedule/"+H); pg.wait_for_timeout(2000)
    pg.click("#cancel-appointment"); pg.wait_for_timeout(800)
    pg.fill("#cancellation-reason",""); pg.click(".modal.show button:has-text('Confirm')"); pg.wait_for_timeout(2000)
    L("Ly do trong: modal con mo?",pg.locator(".modal.show").count(),"| class textarea:",pg.get_attribute("#cancellation-reason","class"),"| loi hien:",pg.eval_on_selector_all(".modal.show .invalid-feedback, .modal.show .text-danger, .modal.show .alert",errs_js)); shot(pg,"BUG-07_1")
    pg.fill("#cancellation-reason","   "); pg.click(".modal.show button:has-text('Confirm')"); pg.wait_for_timeout(3000)
    L("Ly do 3 dau cach: url",pg.url,"| trang:",re.sub(r"\s+"," ",pg.inner_text("body"))[:160]); shot(pg,"BUG-07_2"); b.close()
    L("CSDL lich hash",H,":",sql(f"select id from ea_appointments where hash='{H}';") or "KHONG CON (da huy)")
    # admin UI
    b,c=ctx(p); pg=c.new_page(); login(pg,"admin",PW)
    L("===== BUG-03 (TC-M7-16)")
    pg.goto(BASE+"/index.php/providers"); pg.wait_for_timeout(2500)
    pg.locator("#filter-providers .results > div", has_text="Bình").first.click(); pg.wait_for_timeout(1000); pg.click("#edit-provider"); pg.wait_for_timeout(800)
    fields=pg.eval_on_selector_all("#providers input, #providers select","els=>els.filter(e=>e.offsetParent||e.type=='checkbox').map(e=>e.id||e.name).filter(Boolean)")
    L("Truong trong form bac si:",fields)
    L("Co truong khoa/vo hieu hoa?",[f for f in fields if re.search(r"lock|activ|disab|enable|status",f,re.I)] or "KHONG")
    L("Cot cua ea_user_settings:",sql("select group_concat(column_name) from information_schema.columns where table_schema='easyappointments' and table_name='ea_user_settings';"))
    shot(pg,"BUG-03_1")
    L("===== BUG-10 (TC-M6-02)")
    L("Ho so co email bn2@test.local truoc:",sql("select id,first_name,last_name,phone_number from ea_users where email='bn2@test.local';"))
    pg.goto(BASE+"/index.php/customers"); pg.wait_for_timeout(2500); pg.click("#add-customer"); pg.wait_for_timeout(800)
    pg.fill("#first-name","Nam"); pg.fill("#last-name","Hoàng"); pg.fill("#email","bn2@test.local"); pg.fill("#phone-number","0933333333")
    pg.click("#save-customer"); pg.wait_for_timeout(3000); shot(pg,"BUG-10_1")
    L("Sau Save, thong bao tren trang:",pg.evaluate("()=>[...document.querySelectorAll('.modal.show, #notification, .toast, .alert')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().slice(0,150))"))
    L("Ho so email bn2@test.local sau:",sql("select id,first_name,last_name,phone_number from ea_users where email='bn2@test.local';").replace("\n"," | "))
    b.close()
open(os.path.join(EVR,"log-B-dat-lich-quan-tri.txt"),"w",encoding="utf-8").write("\n".join(OUT)+"\n")
