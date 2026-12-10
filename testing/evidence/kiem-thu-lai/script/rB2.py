from rlib import *
OUT=[]
LOGF=os.path.join(EVR,"log-B-dat-lich-quan-tri.txt")
def L(*a):
    s=" ".join(str(x) for x in a); log(s)
    open(LOGF,"a",encoding="utf-8").write(now()+" "+s+"\n")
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
    # admin UI
    b,c=ctx(p); pg=c.new_page(); login(pg,"admin",PW)
    L("===== BUG-03 (TC-M7-16)")
    pg.goto(BASE+"/index.php/providers"); pg.wait_for_timeout(2500)
    pg.click("#add-provider"); pg.wait_for_timeout(1000)
    fields=pg.eval_on_selector_all("#providers input, #providers select","els=>els.filter(e=>e.offsetParent||e.type=='checkbox').map(e=>e.id||e.name).filter(Boolean)")
    L("Truong trong form them bac si (Details):",fields)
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

