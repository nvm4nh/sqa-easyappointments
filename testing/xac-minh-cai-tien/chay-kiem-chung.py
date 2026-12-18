#!/usr/bin/env python3
"""
Bộ kiểm thử tự động đối chứng Trước – Sau cải tiến (GP7 - CAPA Verification & Regression Suite).
Chạy cùng một kịch bản kiểm chứng thực nghiệm trên:
  - Baseline 1 (Easy!Appointments 1.6.1 nguyên bản): python3 chay-kiem-chung.py baseline1
  - Baseline 2 (Bản vá cải tiến GP1–GP6):            python3 chay-kiem-chung.py baseline2
Lưu kết quả JSON, log chi tiết, báo cáo Lighthouse và ảnh chụp màn hình minh chứng vào:
  testing/evidence/xac-minh-cai-tien/
"""
import base64, datetime as dt, json, os, re, subprocess, sys, time, urllib.request, urllib.error
from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else "baseline1"
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT_DIR = os.path.join(REPO, "testing/evidence/xac-minh-cai-tien")
os.makedirs(OUT_DIR, exist_ok=True)
BASE = "http://localhost:8888"
API = f"{BASE}/index.php/api/v1"
PW = "02112006"

def app_exec(cmd):
    return subprocess.run(["docker", "exec", "sqa-ea-app-1", "sh", "-c", cmd],
                          capture_output=True, text=True).stdout.strip()

def sql(q):
    return subprocess.run(
        ["docker", "exec", "sqa-ea-mysql-1", "mysql", "--default-character-set=utf8mb4",
         "-N", "-uuser", "-ppassword", "easyappointments", "-e", q],
        capture_output=True, text=True
    ).stdout.strip()

def clear_rate_cache():
    app_exec("rm -f /var/www/html/storage/cache/rate_limit_* /var/www/html/storage/cache/login_attempts_*")

def api_req(method, path, body=None, auth=("admin", PW), raw_body=None, extra_headers=None):
    url = API + path
    data = None
    if raw_body is not None:
        data = raw_body.encode("utf-8")
    elif body is not None:
        data = json.dumps(body, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Content-Type", "application/json")
    if auth:
        tok = base64.b64encode(f"{auth[0]}:{auth[1]}".encode()).decode()
        req.add_header("Authorization", f"Basic {tok}")
    if extra_headers:
        for k, v in extra_headers.items():
            req.add_header(k, v)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            txt = resp.read().decode("utf-8", errors="replace")
            return resp.status, txt
    except urllib.error.HTTPError as e:
        txt = e.read().decode("utf-8", errors="replace")
        return e.code, txt

def reset_seed_state():
    clear_rate_cache()
    sql("DELETE FROM ea_appointments;")
    # Restore bn1, bn2, bn3 names & phones
    sql("UPDATE ea_users SET first_name='Một', last_name='Bệnh nhân', phone_number='0900000001' WHERE email='bn1@test.local';")
    sql("UPDATE ea_users SET first_name='Hai', last_name='Bệnh nhân', phone_number='0900000002' WHERE email='bn2@test.local';")
    sql("UPDATE ea_users SET first_name='Ba', last_name='Bệnh nhân', phone_number='0900000003' WHERE email='bn3@test.local';")
    sql("DELETE FROM ea_users WHERE email IN ('badphone@test.local', 'letan.space@test.local');")

reset_seed_state()
PROV_AN = int(sql("SELECT id FROM ea_users WHERE email='bs.an@test.local' LIMIT 1;") or 4)
PROV_BINH = int(sql("SELECT id FROM ea_users WHERE email='bs.binh@test.local' LIMIT 1;") or 5)
SVC_TQ = int(sql("SELECT id FROM ea_services WHERE duration=30 AND price=200000 LIMIT 1;") or 2)
SVC_NHI = int(sql("SELECT id FROM ea_services WHERE duration=20 AND price=150000 LIMIT 1;") or 4)
CUST_BN1 = int(sql("SELECT id FROM ea_users WHERE email='bn1@test.local' LIMIT 1;") or 7)
CUST_BN2 = int(sql("SELECT id FROM ea_users WHERE email='bn2@test.local' LIMIT 1;") or 8)
CUST_BN3 = int(sql("SELECT id FROM ea_users WHERE email='bn3@test.local' LIMIT 1;") or 9)

report = {"mode": MODE, "timestamp": dt.datetime.now().isoformat(), "checks": {}}

def record(key, gp, bug_or_metric, passed, detail):
    report["checks"][key] = {
        "gp": gp,
        "target": bug_or_metric,
        "passed": bool(passed),
        "detail": detail
    }
    status = "PASS" if passed else "FAIL"
    print(f"[{MODE}][{status}] {key} ({gp} / {bug_or_metric}): {detail}")

# -------------------------------------------------------------------------
# GP1: BUG-10 (TC-M6-02) & BUG-11 (TC-M6-03)
# -------------------------------------------------------------------------
clear_rate_cache()
# TC-M6-02: Creating customer with existing email bn2@test.local via Customers_model (API/UI) must NOT overwrite bn2
before_bn2 = sql("SELECT CONCAT(first_name,'|',last_name,'|',phone_number) FROM ea_users WHERE email='bn2@test.local';")
code_m602, body_m602 = api_req("POST", "/customers", {
    "firstName": "Nam", "lastName": "Hoàng", "email": "bn2@test.local", "phone": "0933333333"
})
after_bn2 = sql("SELECT CONCAT(first_name,'|',last_name,'|',phone_number) FROM ea_users WHERE email='bn2@test.local';")
record("TC-M6-02_BUG-10", "GP1", "BUG-10",
       (code_m602 in (400, 409)) and (before_bn2 == after_bn2),
       f"HTTP {code_m602}; hồ sơ bn2 trước='{before_bn2}', sau='{after_bn2}'")
sql("UPDATE ea_users SET first_name='Hai', last_name='Bệnh nhân', phone_number='0900000002' WHERE email='bn2@test.local';")

# TC-M6-03 (BUG-11 Critical): Public booking with bn1@test.local & fake name/phone must NOT overwrite bn1 profile
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    c = b.new_context(viewport={"width": 1280, "height": 850})
    pg = c.new_page()
    pg.goto(f"{BASE}/index.php")
    pg.wait_for_selector("#select-service", state="visible", timeout=10000)
    # Also inspect GP6 localization / timezone / doctor name order right here!
    html_lang = pg.get_attribute("html", "lang") or ""
    page_text = pg.inner_text("#book-appointment-wizard")
    pg.select_option("#select-service", value=str(SVC_TQ))
    pg.wait_for_timeout(400)
    provider_label = (pg.locator(f"#select-provider option[value='{PROV_AN}']").text_content() or "").strip()
    pg.select_option("#select-provider", value=str(PROV_AN))
    pg.click("#button-next-1")
    pg.wait_for_selector("#select-timezone", state="visible", timeout=10000)
    default_tz = pg.input_value("#select-timezone")
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP6_step2_timezone.png"))

    # Pick date 2026-12-21 (Monday) or first available day
    pg.wait_for_selector(".flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)", timeout=10000)
    pg.locator(".flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)").nth(1).click()
    pg.wait_for_selector("#available-hours .available-hour", timeout=10000)
    pg.locator("#available-hours .available-hour").first.click()
    pg.click("#button-next-2")
    pg.wait_for_selector("#last-name", state="visible", timeout=10000)

    # First check TC-M1-05 (BUG-05): leave phone empty, click Next
    pg.fill("#last-name", "Kẻ Mạo")
    pg.fill("#first-name", "Danh")
    pg.fill("#email", "bn1@test.local")
    pg.fill("#phone-number", "")
    pg.click("#button-next-3")
    pg.wait_for_timeout(600)
    submit_hidden = not pg.locator("#book-appointment-submit").is_visible()
    phone_invalid = "is-invalid" in (pg.get_attribute("#phone-number", "class") or "")
    visible_msgs = pg.eval_on_selector_all(
        "#form-message, #wizard-frame-3 .invalid-feedback, #wizard-frame-3 .alert",
        "els => els.filter(e => e.offsetParent !== null && e.innerText.trim().length > 0).map(e => e.innerText.trim())"
    )
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP5_TC-M1-05.png"))
    record("TC-M1-05_BUG-05", "GP5", "BUG-05 / U3",
           submit_hidden and phone_invalid and len(visible_msgs) > 0,
           f"Chặn bước 4={submit_hidden}, viền đỏ={phone_invalid}, thông báo hiển thị={visible_msgs}")

    # Now fill fake phone 0999999999 with bn1@test.local to test BUG-11 (TC-M6-03)
    before_bn1 = sql("SELECT CONCAT(first_name,'|',last_name,'|',phone_number) FROM ea_users WHERE email='bn1@test.local';")
    pg.fill("#phone-number", "0999999999")
    pg.click("#button-next-3")
    pg.wait_for_selector("#book-appointment-submit", state="visible", timeout=10000)
    confirm_text = re.sub(r"\s+", " ", pg.inner_text("#wizard-frame-4"))[:240]
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP6_step4_confirm.png"))
    pg.click("#book-appointment-submit")
    pg.wait_for_timeout(2500)
    after_bn1 = sql("SELECT CONCAT(first_name,'|',last_name,'|',phone_number) FROM ea_users WHERE email='bn1@test.local';")
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP1_TC-M6-03.png"))
    b.close()

record("TC-M6-03_BUG-11", "GP1", "BUG-11 (Critical) / F2",
       before_bn1 == after_bn1,
       f"Hồ sơ bn1 trước='{before_bn1}', sau='{after_bn1}'")
sql("UPDATE ea_users SET first_name='Một', last_name='Bệnh nhân', phone_number='0900000001' WHERE email='bn1@test.local';")

# Record GP6 checks
has_vi = (html_lang == "vi") or ("Dịch vụ" in page_text or "Loại khám" in page_text or "Thông tin" in page_text)
tz_ok = (default_tz == "Asia/Ho_Chi_Minh")
name_order_ok = ("Nguyễn Văn An" in provider_label)
record("GP6_U4_Localization", "GP6", "U4 / Timezone / Họ Tên",
       has_vi and tz_ok and name_order_ok,
       f"lang='{html_lang}', default_tz='{default_tz}', tên bác sĩ='{provider_label}'")

# -------------------------------------------------------------------------
# GP2: BUG-13 (TC-M8-05), BUG-06 (TC-M1-07), BUG-15 (R3 concurrent 3 browsers)
# -------------------------------------------------------------------------
clear_rate_cache()
sql("DELETE FROM ea_appointments;")
# Seed 1 appointment for bn3 with BS. An on 2026-12-22 10:30-11:00
code_seed_a, body_seed_a = api_req("POST", "/appointments", {
    "start": "2026-12-22 10:30:00", "end": "2026-12-22 11:00:00",
    "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN3
})
# TC-M8-05 (BUG-13): API tries to book overlapping slot 10:30-11:00 for BS. An with bn2
code_m805, body_m805 = api_req("POST", "/appointments", {
    "start": "2026-12-22 10:30:00", "end": "2026-12-22 11:00:00",
    "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN2
})
record("TC-M8-05_BUG-13", "GP2", "BUG-13 / R3",
       code_m805 in (400, 409),
       f"POST /appointments trùng giờ BS. An -> HTTP {code_m805} ({body_m805[:120]})")
sql("DELETE FROM ea_appointments WHERE id_users_customer != " + str(CUST_BN3) + ";")

# TC-M1-07 (BUG-06): Same customer bn3 books partial overlap 10:45-11:05 with BS. Binh via public booking POST
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    c = b.new_context()
    pg = c.new_page()
    pg.goto(f"{BASE}/index.php")
    pg.wait_for_selector("#select-service", timeout=10000)
    csrf = pg.evaluate("() => vars('csrf_token')")
    resp_m107 = pg.evaluate("""async ({csrf, svcId, provId}) => {
        const payload = new URLSearchParams();
        payload.append('csrf_token', csrf);
        payload.append('post_data[customer][last_name]', 'Bệnh nhân');
        payload.append('post_data[customer][first_name]', 'Ba');
        payload.append('post_data[customer][email]', 'bn3@test.local');
        payload.append('post_data[customer][phone_number]', '0900000003');
        payload.append('post_data[customer][timezone]', 'Asia/Ho_Chi_Minh');
        payload.append('post_data[appointment][start_datetime]', '2026-12-22 10:45:00');
        payload.append('post_data[appointment][end_datetime]', '2026-12-22 11:05:00');
        payload.append('post_data[appointment][id_services]', String(svcId));
        payload.append('post_data[appointment][id_users_provider]', String(provId));
        payload.append('post_data[manage_mode]', 'false');
        const r = await fetch('/index.php/booking/register', {method: 'POST', body: payload});
        const t = await r.text();
        return {status: r.status, body: t.slice(0, 200)};
    }""", {"csrf": csrf, "svcId": SVC_NHI, "provId": PROV_BINH})
    b.close()
cnt_bn3 = int(sql(f"SELECT COUNT(*) FROM ea_appointments WHERE id_users_customer={CUST_BN3} AND start_datetime LIKE '2026-12-22%';") or 0)
record("TC-M1-07_BUG-06", "GP2", "BUG-06",
       cnt_bn3 == 1 and ("appointment_id" not in resp_m107["body"]),
       f"Số lịch của bn3 sau đặt chồng giờ 10:45-11:05 = {cnt_bn3}; HTTP {resp_m107['status']} body={resp_m107['body'][:110]}")

# R3 / BUG-15: 3 concurrent browsers clicking Confirm at the exact same slot across 3 slots
sql("DELETE FROM ea_appointments;")
clear_rate_cache()
dup_pairs = 0
r3_round_details = []
with sync_playwright() as p:
    for rnd, slot_time in enumerate(["09:00:00", "09:30:00", "10:00:00"], start=1):
        clear_rate_cache()
        browsers = []
        for idx in (1, 2, 3):
            b = p.chromium.launch(headless=True)
            c = b.new_context()
            pg = c.new_page()
            pg.goto(f"{BASE}/index.php")
            pg.wait_for_selector("#select-service", timeout=10000)
            browsers.append((idx, b, pg))
        # Fire 3 concurrent XHR booking/register calls in parallel threads via async Promise
        import concurrent.futures
        def fire(item):
            idx, b, pg = item
            csrf = pg.evaluate("() => vars('csrf_token')")
            return pg.evaluate("""async ({csrf, svcId, provId, idx, slot}) => {
                const payload = new URLSearchParams();
                payload.append('csrf_token', csrf);
                payload.append('post_data[customer][last_name]', 'Đồng Thời');
                payload.append('post_data[customer][first_name]', 'Người ' + idx);
                payload.append('post_data[customer][email]', 'r3_u' + idx + '@test.local');
                payload.append('post_data[customer][phone_number]', '090123450' + idx);
                payload.append('post_data[customer][timezone]', 'Asia/Ho_Chi_Minh');
                payload.append('post_data[appointment][start_datetime]', '2026-12-23 ' + slot);
                payload.append('post_data[appointment][end_datetime]', '2026-12-23 ' + (slot === '09:00:00' ? '09:30:00' : (slot === '09:30:00' ? '10:00:00' : '10:30:00')));
                payload.append('post_data[appointment][id_services]', String(svcId));
                payload.append('post_data[appointment][id_users_provider]', String(provId));
                payload.append('post_data[manage_mode]', 'false');
                const r = await fetch('/index.php/booking/register', {method: 'POST', body: payload});
                const t = await r.text();
                return {idx, status: r.status, ok: t.includes('appointment_id')};
            }""", {"csrf": csrf, "svcId": SVC_TQ, "provId": PROV_AN, "idx": idx, "slot": slot_time})

        # Note: Playwright sync API isn't thread-safe across pages of same instance, so trigger inside 1 page with 3 iframes or 3 parallel urllib requests using 3 distinct PHP sessions!
        sess_cookies = []
        for idx, b, pg in browsers:
            cks = pg.context.cookies()
            csrf = pg.evaluate("() => vars('csrf_token')")
            ck_hdr = "; ".join(f"{x['name']}={x['value']}" for x in cks)
            sess_cookies.append((idx, ck_hdr, csrf))
            b.close()

        end_slot = {"09:00:00": "09:30:00", "09:30:00": "10:00:00", "10:00:00": "10:30:00"}[slot_time]
        def post_parallel(sc):
            idx, ck_hdr, csrf = sc
            import urllib.parse
            form = urllib.parse.urlencode({
                "csrf_token": csrf,
                "post_data[customer][last_name]": "Đồng Thời",
                "post_data[customer][first_name]": f"Người {idx}",
                "post_data[customer][email]": f"r3_rnd{rnd}_{idx}@test.local",
                "post_data[customer][phone_number]": f"0901234{rnd}0{idx}",
                "post_data[customer][timezone]": "Asia/Ho_Chi_Minh",
                "post_data[appointment][start_datetime]": f"2026-12-23 {slot_time}",
                "post_data[appointment][end_datetime]": f"2026-12-23 {end_slot}",
                "post_data[appointment][id_services]": str(SVC_TQ),
                "post_data[appointment][id_users_provider]": str(PROV_AN),
                "post_data[manage_mode]": "false",
            }).encode("utf-8")
            rq = urllib.request.Request(f"{BASE}/index.php/booking/register", data=form, method="POST")
            rq.add_header("Cookie", ck_hdr)
            rq.add_header("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8")
            rq.add_header("X-Requested-With", "XMLHttpRequest")
            try:
                with urllib.request.urlopen(rq, timeout=15) as rs:
                    bd = rs.read().decode("utf-8", errors="replace")
                    return rs.status, "appointment_id" in bd
            except urllib.error.HTTPError as e:
                bd = e.read().decode("utf-8", errors="replace")
                return e.code, "appointment_id" in bd

        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
            outs = list(ex.map(post_parallel, sess_cookies))
        cnt_slot = int(sql(f"SELECT COUNT(*) FROM ea_appointments WHERE id_users_provider={PROV_AN} AND start_datetime='2026-12-23 {slot_time}';") or 0)
        if cnt_slot > 1:
            dup_pairs += (cnt_slot - 1)
        r3_round_details.append({"slot": slot_time, "db_count": cnt_slot, "responses": outs})

record("R3_BUG-15_Concurrency", "GP2", "BUG-15 / R3",
       dup_pairs == 0 and all(x["db_count"] == 1 for x in r3_round_details),
       f"Số cặp trùng lịch={dup_pairs}; chi tiết 3 đợt={r3_round_details}")

# -------------------------------------------------------------------------
# GP3: BUG-04 (TC-M7-17), BUG-08 (TC-M7-14), BUG-09 (TC-M7-18), BUG-03 (TC-M7-16)
# -------------------------------------------------------------------------
clear_rate_cache()
# TC-M7-17 (BUG-04): Create secretary with space in username "le tan"
code_m717, body_m717 = api_req("POST", "/secretaries", {
    "firstName": "Lễ", "lastName": "Tân Thử", "email": "letan.space@test.local",
    "phone": "0908888888", "providers": [PROV_AN],
    "settings": {"username": "le tan", "password": "Letan@123", "notifications": True, "calendarView": "default"}
})
sql("DELETE FROM ea_users WHERE email='letan.space@test.local';")
record("TC-M7-17_BUG-04", "GP3", "BUG-04",
       code_m717 == 400 and "username" in body_m717.lower(),
       f"Tạo tài khoản username='le tan' -> HTTP {code_m717} ({body_m717[:100]})")

# TC-M7-18 (BUG-09): 6 failed API Basic Auth requests -> 6th must be HTTP 429
clear_rate_cache()
api_fail_codes = []
for i in range(6):
    c_i, _ = api_req("GET", "/appointments", auth=("admin", f"WrongPass{i}"))
    api_fail_codes.append(c_i)
record("TC-M7-18_BUG-09", "GP3", "BUG-09 / F3",
       api_fail_codes[-1] == 429,
       f"6 lần sai Basic Auth API -> mã HTTP={api_fail_codes}")
clear_rate_cache()

# TC-M7-14 (BUG-08) & TC-M7-13 (BUG-02) & TC-M7-09/10 (BUG-01):
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    c = b.new_context(viewport={"width": 1280, "height": 850})
    pg = c.new_page()
    pg.goto(f"{BASE}/index.php/login")
    pg.wait_for_selector("#username", timeout=10000)
    csrf = pg.evaluate("() => vars('csrf_token')")

    # BUG-01: Invalid username format "admin!" via login/validate
    r_bug01 = pg.evaluate("""async (csrf) => {
        const fd = new URLSearchParams({csrf_token: csrf, username: 'admin!', password: 'WrongPassword1'});
        const r = await fetch('/index.php/login/validate', {method: 'POST', body: fd});
        return {status: r.status, body: await r.text()};
    }""", csrf)
    record("TC-M7-10_BUG-01", "GP5", "BUG-01 / U3",
           r_bug01["status"] == 200 and '"success":false' in r_bug01["body"],
           f"Username sai định dạng 'admin!' -> HTTP {r_bug01['status']} body={r_bug01['body'][:100]}")

    clear_rate_cache()
    # 5 failed logins on bs.an from primary IP
    for i in range(5):
        pg.evaluate("""async ({csrf, i}) => {
            const fd = new URLSearchParams({csrf_token: csrf, username: 'bs.an', password: 'Wrong' + i});
            await fetch('/index.php/login/validate', {method: 'POST', body: fd});
        }""", {"csrf": csrf, "i": i})
    # 6th attempt -> check BUG-02 (remaining time in message + non-extending window)
    r_lock1 = pg.evaluate("""async (csrf) => {
        const fd = new URLSearchParams({csrf_token: csrf, username: 'bs.an', password: 'Bacsi@123'});
        const r = await fetch('/index.php/login/validate', {method: 'POST', body: fd});
        return {status: r.status, body: await r.text()};
    }""", csrf)
    try:
        msg_decoded = json.loads(r_lock1["body"]).get("message", r_lock1["body"])
    except Exception:
        msg_decoded = r_lock1["body"]
    has_wait_number = bool(re.search(r"\d+\s*(phút|giây|minute|second)", msg_decoded, re.I))
    record("TC-M7-13_BUG-02", "GP5", "BUG-02 / U3",
           r_lock1["status"] == 429 and has_wait_number,
           f"Lần 6 bị khóa -> HTTP {r_lock1['status']} có nêu thời gian chờ={has_wait_number}: {msg_decoded[:120]}")

    # TC-M7-14 (BUG-08): Login to bs.an with RIGHT password from a second container IP on sqa-ea_default network using built-in PHP HTTP stream!
    php_ip2_script = (
        '$ctx1 = stream_context_create(["http" => ["ignore_errors" => true]]);'
        '$b1 = file_get_contents("http://app/index.php/login", false, $ctx1);'
        '$cks = []; $csrf = "";'
        'foreach ($http_response_header as $h) {'
        '  if (stripos($h, "Set-Cookie:") === 0) {'
        '    $kv = trim(explode(";", substr($h, 11))[0]);'
        '    $cks[] = $kv;'
        '    if (strpos($kv, "csrf_cookie=") === 0) $csrf = substr($kv, 12);'
        '  }'
        '}'
        '$post = http_build_query(["csrf_token" => $csrf, "username" => "bs.an", "password" => "Bacsi@123"]);'
        '$ctx2 = stream_context_create(["http" => ['
        '  "method" => "POST",'
        '  "header" => "Content-Type: application/x-www-form-urlencoded\\r\\nCookie: " . implode("; ", $cks) . "\\r\\n",'
        '  "content" => $post,'
        '  "ignore_errors" => true'
        ']]);'
        '$b2 = file_get_contents("http://app/index.php/login/validate", false, $ctx2);'
        'preg_match("/HTTP\\/\\S+\\s+(\\d+)/", $http_response_header[0] ?? "", $m);'
        'echo ($m[1] ?? "0") . "|" . $b2;'
    )
    ip2_out = subprocess.run([
        "docker", "run", "--rm", "--network", "sqa-ea_default", "sqa-ea-app:1.6.1",
        "php", "-r", php_ip2_script
    ], capture_output=True, text=True).stdout.strip()
    record("TC-M7-14_BUG-08", "GP3", "BUG-08 / F3",
           ip2_out.startswith("429|"),
           f"Đăng nhập đúng bs.an từ IP thứ hai khi đang bị khóa -> {ip2_out[:120]}")
    b.close()

clear_rate_cache()
# TC-M7-16 (BUG-03): Check is_active column & UI checkbox #is-active in Providers page & login block when is_active=0
cols_us = sql("SELECT GROUP_CONCAT(COLUMN_NAME) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA='easyappointments' AND TABLE_NAME='ea_user_settings';")
has_is_active_col = "is_active" in cols_us.split(",")
ui_has_is_active = False
deactivated_blocked = False
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    c = b.new_context(viewport={"width": 1280, "height": 850})
    pg = c.new_page()
    pg.goto(f"{BASE}/index.php/login")
    pg.fill("#username", "admin")
    pg.fill("#password", PW)
    pg.click("#login")
    pg.wait_for_url("**/calendar**", timeout=15000)
    pg.goto(f"{BASE}/index.php/providers")
    pg.wait_for_timeout(1500)
    ui_has_is_active = pg.locator("#provider-is-active, #is-active").count() > 0
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP3_TC-M7-16_providers.png"))
    if has_is_active_col:
        sql(f"UPDATE ea_user_settings SET is_active=0 WHERE id_users={PROV_BINH};")
        csrf = pg.evaluate("() => vars('csrf_token')")
        b2 = p.chromium.launch(headless=True)
        pg2 = b2.new_context().new_page()
        pg2.goto(f"{BASE}/index.php/login")
        pg2.fill("#username", "bs.binh")
        pg2.fill("#password", "Bacsi@123")
        pg2.click("#login")
        pg2.wait_for_timeout(1500)
        deactivated_blocked = ("/calendar" not in pg2.url)
        b2.close()
        sql(f"UPDATE ea_user_settings SET is_active=1 WHERE id_users={PROV_BINH};")
    b.close()
record("TC-M7-16_BUG-03", "GP3", "BUG-03 / F3",
       has_is_active_col and ui_has_is_active and deactivated_blocked,
       f"Cột is_active={has_is_active_col}, nút UI={ui_has_is_active}, chặn đăng nhập khi khóa={deactivated_blocked}")

# -------------------------------------------------------------------------
# GP4: BUG-12 (TC-M8-04), BUG-07 (TC-M2-03), BUG-14 (TC-M2-04)
# -------------------------------------------------------------------------
clear_rate_cache()
code_m804, body_m804 = api_req("POST", "/customers", {
    "firstName": "Test", "lastName": "Phone", "email": "badphone@test.local", "phone": "abc"
})
sql("DELETE FROM ea_users WHERE email='badphone@test.local';")
record("TC-M8-04_BUG-12", "GP4", "BUG-12",
       code_m804 == 400,
       f"POST /customers với phone='abc' -> HTTP {code_m804} ({body_m804[:100]})")

# TC-M2-03 (BUG-07): Cancel appointment with 3 spaces "   "
st_f = (dt.datetime.now() + dt.timedelta(days=3)).replace(hour=14, minute=0, second=0, microsecond=0)
en_f = st_f + dt.timedelta(minutes=30)
_, appt_json = api_req("POST", "/appointments", {
    "start": st_f.strftime("%Y-%m-%d %H:%M:%S"), "end": en_f.strftime("%Y-%m-%d %H:%M:%S"),
    "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN2
})
appt_hash = json.loads(appt_json)["hash"]
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1280, "height": 850}).new_page()
    pg.goto(f"{BASE}/index.php/booking/reschedule/{appt_hash}")
    pg.wait_for_selector("#cancel-appointment", timeout=10000)
    pg.click("#cancel-appointment")
    pg.wait_for_selector("#cancellation-reason", timeout=5000)
    pg.fill("#cancellation-reason", "   ")
    pg.locator(".modal.show button").last.click()
    pg.wait_for_timeout(1500)
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP4_TC-M2-03.png"))
    b.close()
still_exists_m203 = bool(sql(f"SELECT id FROM ea_appointments WHERE hash='{appt_hash}';"))
record("TC-M2-03_BUG-07", "GP4", "BUG-07",
       still_exists_m203,
       f"Hủy lịch với lý do 3 dấu cách '   ' -> lịch còn trong CSDL={still_exists_m203}")

# TC-M2-04 (BUG-14): Cancel appointment when start_datetime is 20 minutes from now (< 30 min timeout) via direct POST (simulating already-opened tab)
st_near = (dt.datetime.now() + dt.timedelta(minutes=20)).replace(second=0, microsecond=0)
en_near = st_near + dt.timedelta(minutes=30)
_, appt_near_json = api_req("POST", "/appointments", {
    "start": st_near.strftime("%Y-%m-%d %H:%M:%S"), "end": en_near.strftime("%Y-%m-%d %H:%M:%S"),
    "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN2
})
near_hash = json.loads(appt_near_json)["hash"]
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context().new_page()
    pg.goto(f"{BASE}/index.php")
    pg.wait_for_selector("#select-service", timeout=10000)
    csrf = pg.evaluate("() => vars('csrf_token')")
    pg.evaluate("""async ({csrf, h}) => {
        const fd = new URLSearchParams({csrf_token: csrf, cancellation_reason: 'Hủy sát giờ <30 phút'});
        await fetch('/index.php/booking_cancellation/of/' + h, {method: 'POST', body: fd});
    }""", {"csrf": csrf, "h": near_hash})
    b.close()
still_exists_m204 = bool(sql(f"SELECT id FROM ea_appointments WHERE hash='{near_hash}';"))
record("TC-M2-04_BUG-14", "GP4", "BUG-14",
       still_exists_m204,
       f"Gửi POST hủy lịch khi chỉ còn 20 phút (<30 phút) -> lịch được bảo vệ không bị xóa={still_exists_m204}")

# -------------------------------------------------------------------------
# GP5: R2 / BUG-16 (12 malformed API requests -> 0 HTTP 5xx, 0 SQL leak)
# -------------------------------------------------------------------------
clear_rate_cache()
r2_cases = [
    ("R2-01", "POST", "/customers", {"firstName": "Tin", "lastName": "Cay", "phone": "0900000099"}, None),
    ("R2-02", "POST", "/customers", {"firstName": "Tin", "lastName": "Cay", "email": "abc", "phone": "0900000099"}, None),
    ("R2-03", "POST", "/customers", None, "day khong phai json"),
    ("R2-04", "POST", "/appointments", {"start": "2026-12-24 09:00:00", "end": "2026-12-24 09:30:00", "serviceId": SVC_TQ, "providerId": 9999, "customerId": 9999}, None),
    ("R2-05", "POST", "/appointments", {"start": "2026-12-24 10:00:00", "end": "2026-12-24 09:00:00", "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN1}, None),
    ("R2-06", "POST", "/appointments", {"start": "abc", "end": "xyz", "serviceId": SVC_TQ, "providerId": PROV_AN, "customerId": CUST_BN1}, None),
    ("R2-07", "GET", "/appointments/999999", None, None),
    ("R2-08", "PUT", "/customers/999999", {"firstName": "X"}, None),
    ("R2-09", "DELETE", "/appointments/999999", None, None),
    ("R2-10", "POST", "/services", {"name": "Test tin cay", "duration": -5, "price": 0, "currency": "VND", "availabilitiesType": "flexible", "attendantsNumber": 1}, None),
    ("R2-11", "GET", "/availabilities", None, None),
    ("R2-12", "GET", f"/availabilities?providerId={PROV_AN}&serviceId={SVC_TQ}&date=abc", None, None),
]
r2_5xx = []
r2_leaks = []
r2_codes = {}
for cid, mth, pth, bdy, raw in r2_cases:
    st_c, bd_c = api_req(mth, pth, body=bdy, raw_body=raw)
    r2_codes[cid] = st_c
    if st_c >= 500:
        r2_5xx.append((cid, st_c))
    if "Incorrect DATETIME" in bd_c or "SQL" in bd_c.upper():
        r2_leaks.append(cid)
record("R2_BUG-16_API_5xx", "GP5", "BUG-16 / R2",
       len(r2_5xx) == 0 and len(r2_leaks) == 0,
       f"Số phản hồi 5xx={len(r2_5xx)}/12 ({r2_5xx}), lộ lỗi SQL={r2_leaks}; mã từng case={r2_codes}")

# -------------------------------------------------------------------------
# GP6: Lighthouse Accessibility (U2) measurement
# -------------------------------------------------------------------------
clear_rate_cache()
lh_json_path = os.path.join(OUT_DIR, f"{MODE}_lighthouse_desktop.json")
subprocess.run([
    "npx", "--yes", "lighthouse", f"{BASE}/index.php",
    "--only-categories=accessibility,performance",
    "--preset=desktop",
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
    "--output=json", f"--output-path={lh_json_path}", "--quiet"
], check=False)
if os.path.exists(lh_json_path):
    lh = json.load(open(lh_json_path, encoding="utf-8"))
    acc_score = round((lh["categories"]["accessibility"]["score"] or 0) * 100)
    perf_score = round((lh["categories"]["performance"]["score"] or 0) * 100)
    lcp_s = round(lh["audits"]["largest-contentful-paint"]["numericValue"] / 1000.0, 2)
    failed_3 = [a for a in ("color-contrast", "meta-viewport", "landmark-one-main")
                if lh["audits"].get(a, {}).get("score") == 0]
    record("GP6_U2_Lighthouse_Accessibility", "GP6", "U2 / E1",
           acc_score >= 95 and len(failed_3) == 0,
           f"Accessibility U2={acc_score}/100, 3 lỗi cũ còn lại={failed_3}, Desktop Performance={perf_score}/100 (LCP={lcp_s}s)")

# -------------------------------------------------------------------------
# GP7: Regression Smoke Check (TC-M1-01 valid booking + TC-M7-01 admin login)
# -------------------------------------------------------------------------
clear_rate_cache()
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_context(viewport={"width": 1280, "height": 850}).new_page()
    pg.goto(f"{BASE}/index.php")
    pg.wait_for_selector("#select-service", timeout=10000)
    pg.select_option("#select-service", value=str(SVC_TQ))
    pg.select_option("#select-provider", value=str(PROV_AN))
    pg.click("#button-next-1")
    pg.wait_for_selector(".flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)", timeout=10000)
    pg.locator(".flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)").nth(2).click()
    pg.wait_for_selector("#available-hours .available-hour", timeout=10000)
    pg.locator("#available-hours .available-hour").first.click()
    pg.click("#button-next-2")
    pg.wait_for_selector("#last-name", timeout=10000)
    pg.fill("#last-name", "Hồi Quy")
    pg.fill("#first-name", "Kiểm Thử")
    pg.fill("#email", f"hoiquy_{MODE}@test.local")
    pg.fill("#phone-number", "0912345678")
    pg.click("#button-next-3")
    pg.wait_for_selector("#book-appointment-submit", state="visible", timeout=10000)
    pg.click("#book-appointment-submit")
    pg.wait_for_selector("h3.text-success, .text-success", timeout=15000)
    reg_ok = pg.locator("h3.text-success, .text-success").count() > 0
    pg.screenshot(path=os.path.join(OUT_DIR, f"{MODE}_GP7_TC-M1-01_regression.png"))
    b.close()
record("GP7_Regression_TC-M1-01", "GP7", "Hồi quy luồng chính",
       reg_ok, f"Đặt lịch hợp lệ đi hết 4 bước thành công={reg_ok}")

passed_cnt = sum(1 for v in report["checks"].values() if v["passed"])
total_cnt = len(report["checks"])
report["summary"] = {"passed": passed_cnt, "total": total_cnt}
print(f"\n===> SUMMARY [{MODE}]: {passed_cnt}/{total_cnt} checks PASSED")
out_json = os.path.join(OUT_DIR, f"capa_verification_{MODE}.json")
with open(out_json, "w", encoding="utf-8") as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
print("Saved:", out_json)
