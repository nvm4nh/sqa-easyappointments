# Kết quả chạy test case ngày 05/12/2026 (M1–M9; cùng ngày 04/12 là đủ 59/59 case)

Hệ thống: Easy!Appointments 1.6.1, Docker cục bộ `env/` trên máy Nam Anh (http://localhost:8888, Mailpit http://localhost:8025). Giờ ghi là giờ máy (UTC+7). Hôm nay là Thứ 7.
Mọi kết quả dưới đây là quan sát thật khi chạy; không có kết quả suy đoán. Điểm nào đọc từ mã nguồn ghi rõ "dự đoán từ code".

## Ghi chú môi trường

| Mục | Giá trị |
| --- | --- |
| Máy | Windows 11 của Nam Anh |
| Container | `sqa-ea-app-1`, `sqa-ea-mysql-1`, `sqa-ea-mailpit-1`. Docker Desktop đang tắt lúc bắt đầu (19:11); đã mở lại, container tự chạy; bật `mailpit` bằng `docker compose up -d mailpit`. |
| Trạng thái đầu | 0 lịch hẹn; Mailpit 0 thư; cài đặt mặc định (`book_advance_timeout` 30, `future_booking_limit` 90, `require_phone_number` 1, `disable_booking` 0, `require_captcha` 0). |
| Công cụ | Python 3.12.10 + Playwright 1.65.3, Chromium headless, viewport 1366×850, locale en-US, timezone trình duyệt Asia/Ho_Chi_Minh. Mỗi case một trình duyệt mới (tương đương cửa sổ ẩn danh). |
| Đọc kết quả | Mã HTTP và body của `POST /index.php/booking/register` bắt bằng `route.fetch` trước khi trang chuyển hướng; slot giờ lấy từ response `get_available_hours` và từ nút trên trang; CSDL đọc bằng `mysql` trong container; thư đọc bằng API Mailpit. |

Sai khác so với bước viết sẵn:

1. **Ô Timezone ở bước 2 trang đặt lịch mặc định là `UTC`**, không phải giờ Việt Nam. Ở mọi case đặt lịch, script chọn `Asia/Ho_Chi_Minh` trước khi xem giờ. Trang đổi lịch (link trong email) thì mặc định đúng `Asia/Ho_Chi_Minh`. Đây là quan sát, chưa thành case (xem cuối file).
2. TC-M1-01 lần chạy đầu (19:15:20) đã đặt lịch thành công nhưng script lỗi khi đọc body response (trang đã chuyển hướng), nên không chụp được ảnh trang kết quả ngay lúc đó. Lịch id 3 và 4 thư đã có trong CSDL / Mailpit. Ảnh `TC-M1-01_5.png` chụp lúc 19:15:41 bằng cách mở lại đúng URL trang kết quả `/index.php/booking_confirmation/of/<hash>`. Đã sửa cách bắt response cho các case sau.
3. TC-M2-03 bước 2 (lý do trống) bị chạy **hai lần** do lỗi thao tác script (lần 2 lúc 19:19:55–20:04, không in log). Cả hai lần lịch id 4 không bị hủy (bước 3 lúc 19:20:08 vẫn tìm thấy và hủy được lịch đó). Ảnh `TC-M2-03_1.png` là của lần 2.
4. Ở TC-M1-06 và TC-M1-07, khi đặt bằng email bn1 / bn2 / bn3 đã có, script nhập đúng họ tên và SĐT đang lưu của bệnh nhân đó để không ghi đè hồ sơ (ghi đè là nội dung của TC-M6-03).
5. Bước xem Calendar bằng tài khoản admin (TC-M1-01 bước 6) lúc 19:15 chưa làm được vì chưa có mật khẩu admin. Khoảng 20:14 Claude đặt mật khẩu admin mới theo yêu cầu của Nam Anh (lưu ở `admin.txt` trên máy Nam Anh, không đưa vào repo) và chạy lại toàn bộ TC-M1-01 lúc 20:15 (phần "Buổi tối" bên dưới).

## Tổng hợp

| Mã | Thời điểm chạy | Kết quả | Mã lỗi |
| --- | --- | --- | --- |
| TC-M1-02 | 19:13:58 – 19:14:10 | Đạt | |
| TC-M1-03 | 19:14:20 – 19:15:02 | Đạt | |
| TC-M1-01 (lần 1) | 19:15:12 – 19:15:45 | Chưa xong (còn bước 6 Calendar admin), xem lần 2 | |
| TC-M1-04 | 19:15:56 – 19:16:01 | Đạt | |
| TC-M1-05 | 19:16:10 – 19:16:20 | Không đạt | BUG-05 (#33) |
| TC-M1-06 | 19:17:02 – 19:17:28 | Đạt (ghi chú HTTP 500) | |
| TC-M1-07 | 19:17:37 – 19:18:21 | Không đạt | BUG-06 (#34) |
| TC-M2-01 | 19:18:33 – 19:18:54 | Đạt | |
| TC-M2-02 | 19:19:16 – 19:19:31 | Đạt | |
| TC-M2-03 | 19:19:39 – 19:20:12 | Không đạt | BUG-07 (#35) |
| TC-M7-19 | 19:20:31 – 19:20:38 | Đạt | |
| TC-M7-14 | 19:41:19 – 19:41:46 | Không đạt | BUG-08 (#36) |
| TC-M1-01 (lần 2) | 20:15:03 – 20:16:10 | Đạt | |
| TC-M9-04 | 20:16:24 – 20:16:45 | Đạt (ô Ghi chú không có dòng chữ báo lỗi, cùng nguyên nhân BUG-05) | |
| TC-M9-02 | 20:17:18 – 20:19:02 | Đạt (bước 3 chỉ kiểm được một phần) | |
| TC-M9-03 | 20:19:27 – 20:19:57 | Đạt | |
| TC-M7-18 | 20:22:44 – 20:22:49 | Không đạt | BUG-09 (#38) |
| TC-M7-20 | 20:23:34 – 20:24:11 | Đạt | |
| TC-M3-01 | 20:24:58 – 20:26:05 | Đạt | |
| TC-M3-02 | 20:26:13 – 20:26:55 | Đạt | |
| TC-M3-03 | 20:27:00 – 20:27:29 | Đạt | |
| TC-M3-04 | 20:27:40 – 20:28:52 | Đạt | |
| TC-M3-05 | 20:28:57 – 20:29:56 | Đạt | |
| TC-M4-01 | 20:30:30 – 20:30:53 | Đạt | |
| TC-M4-02 | 20:31:00 – 20:31:10 | Đạt | |
| TC-M4-03 | 20:31:15 – 20:31:38 | Đạt | |
| TC-M4-05 | 20:31:45 – 20:32:15 | Đạt | |
| TC-M4-04 | 20:32:25 – 20:33:41 | Đạt | |
| TC-M5-01 | 20:33:50 – 20:34:03 | Đạt | |
| TC-M5-02 | 20:34:09 – 20:35:13 | Đạt | |
| TC-M5-03 | 20:35:20 – 20:36:07 | Đạt | |
| TC-M5-04 | 20:36:15 – 20:37:58 | Đạt | |
| TC-M5-05 | 20:38:00 – 20:39:42 | Đạt | |
| TC-M8-01 | 20:40:26 | Đạt | |
| TC-M8-02 | 20:40:26 – 20:40:27 | Đạt | |
| TC-M6-01 | 20:40:35 – 20:40:43 | Đạt | |
| TC-M6-02 | 20:40:50 – 20:41:24 | Không đạt | BUG-10 (#39) |
| TC-M8-04 | 20:41:30 | Không đạt | BUG-12 (#41) |
| TC-M8-05 | 20:41:31 – 20:41:44 | Không đạt | BUG-13 (#42) |
| TC-M8-03 | 20:41:44 – 20:41:50 | Đạt | |
| TC-M6-03 | 20:42:05 – 20:42:47 | Không đạt | BUG-11 (#40) |
| TC-M6-04 | 20:42:55 – 20:43:24 | Đạt | |
| TC-M2-04 | 21:04:02 – 21:15:10 | Không đạt | BUG-14 (#43) |
| TC-M9-01 | 21:03:43 – 21:30:01 | Đạt | |

Đạt 7, Không đạt 4, chưa xong 1. Chưa chạy: TC-M9-02, -03, -04, TC-M7-18 (cần mật khẩu admin); TC-M9-01, TC-M2-04 (cần giờ làm việc của BS. An, sớm nhất Thứ 2 07/12); TC-M7-20 (CAPTCHA, người thật đọc, và cần admin bật CAPTCHA).

## Chi tiết từng case

### TC-M1-02 – Khung giờ trống loại trừ giờ nghỉ trưa và giờ tan ca

- Ngày 08/12/2026 (Thứ 3), BS. An chưa có lịch (CSDL 0 lịch hẹn).
- Khám tổng quát (30 phút): response `get_available_hours` = 30 khung `08:00, 08:15, …, 11:30, 13:00, 13:15, …, 16:30`. Trên trang: "8:00 am" … "11:30 am", "1:00 pm" … "4:30 pm" (trùng). Không có 11:45, 12:00–12:45, 16:45 (`TC-M1-02_1.png`, `_2.png`).
- Tái khám (15 phút): 32 khung, sáng cuối `11:45`, chiều `13:00` … `16:45` (`TC-M1-02_3.png`).
- So sánh: **Đạt**.

### TC-M1-03 – Ngày bác sĩ không làm việc không cho đặt

- Khám tổng quát, BS. An. Lịch tháng 12 làm mờ (`flatpickr-disabled`): 1–6/12 (đã qua hoặc hết giờ hôm nay), 12, 13, 19, 20, 26, 27 (mọi T7, CN) (`TC-M1-03_1.png`).
- Bấm 12/12 và 13/12: không có request lấy giờ nào (chờ 15 giây mỗi ngày), không chọn được (`_2.png`).
- 09/12 (Thứ 4): 30 khung 8:00 am … 4:30 pm (`_3.png`).
- Bước 4: Khám nhi, BS. Bình: ngày làm mờ chỉ có 1–6/12 và các CN 13, 20, 27. Thứ 7 12/12: 15 khung `08:00` … `11:30` (`_4.png`).
- So sánh: **Đạt**.

### TC-M1-01 – Đặt lịch khám hợp lệ, đi hết luồng (chưa xong)

- Mailpit trước khi chạy: 0 thư.
- Khám tổng quát, BS. An → Next; ngày 07/12/2026 (Thứ 2, ngày làm việc kế tiếp), 9:00 am (`TC-M1-01_1.png`, `_2.png`).
- Form: Họ `Nguyễn`, Tên `Minh`, Email `minh.nguyen@test.local`, SĐT `0901234567`. Nhãn trường: First Name *, Last Name *, Email *, Phone Number *, Address, City, Zip Code, Notes (`_3.png`).
- Trang xác nhận: "Khám tổng quát / An Nguyễn Văn / 07/12/2026 9:00 am / 30 Minutes / Ho Chi Minh (+07:00) / 200000.00 VND / Minh Nguyễn / minh.nguyen@test.local / 0901234567" (`_4.png`). Tên bác sĩ hiện "An Nguyễn Văn" (đảo thứ tự tên Việt).
- Confirm 19:15:20: CSDL có lịch id 3, 2026-12-07 09:00–09:30, BS. An, khách Minh Nguyễn, hash `jGZCTYlFJcLe`. Trang kết quả: "Your appointment has been successfully registered! An email with the appointment details has been sent to you. …" (`_5.png`, chụp lại lúc 19:15:41, xem sai khác 2).
- Mailpit 19:15:20: **4 thư**: "Your appointment has been successfully booked" tới minh.nguyen@test.local; "A new appointment has been added to your plan." tới bs.an@test.local, admin@test.local, letan.ha@test.local. Nội dung: Khám tổng quát, An Nguyễn Văn, Start 07/12/2026 9:00 am, End 9:30 am, Ho Chi Minh (+07:00), có link "Reschedule / Cancel Appointment" (`/index.php/booking/reschedule/jGZCTYlFJcLe` cho bệnh nhân, `/index.php/calendar/reschedule/jGZCTYlFJcLe` cho nhân viên) (`_6.png`, `_7.png`).
- Còn thiếu: đăng nhập admin, xem Calendar 07/12. Lưu ý: lịch id 3 đã bị dời (TC-M2-01) rồi hủy (TC-M2-02), nên phải đặt lại một lịch mới khi làm bước này.
- Ghi chú cho nhóm: kết quả mong đợi ghi "2 email (bệnh nhân và BS. An)", thực tế 4 email (thêm admin và lễ tân được giao BS. An).

### TC-M1-04 – Khung giờ đã có người đặt bị ẩn với người khác

- Trình duyệt mới, Khám tổng quát, BS. An, 07/12. Lịch 09:00–09:30 (id 3) đang có.
- Response: `08:00, 08:15, 08:30, 09:30, 09:45, …`. Không có 8:45 am, 9:00 am, 9:15 am; có 8:30 am và 9:30 am (`TC-M1-04_1.png`).
- So sánh: **Đạt**.

### TC-M1-05 – Bỏ trống trường bắt buộc ở bước nhập thông tin

- Khám tổng quát, BS. An, 10/12 10:00. Họ `Trần`, Tên `Lan`, Email `lan.tran@test.local`.
- Bước 3 (SĐT trống) → Next: vẫn ở bước 3; ô SĐT class `required form-control is-invalid` (viền đỏ, biểu tượng !). Không có dòng chữ thông báo nào trên trang (`TC-M1-05_1.png`).
- Bước 4 (SĐT `abc`) → Next: như trên, không có chữ báo sai định dạng (`_2.png`).
- Số phần tử `#form-message` trên trang đặt lịch: 0. CSDL: 0 lịch của lan.tran.
- So sánh: **Không đạt** (thiếu thông báo). → BUG-05.
- Nguyên nhân (dự đoán từ code): `assets/js/pages/booking.js:702`, `:718` ghi thông báo vào `#form-message`, phần tử chỉ có ở các trang quản trị (ví dụ `application/views/pages/customers.php:76`), không có ở trang đặt lịch.

### TC-M1-06 – Hai người cùng giữ một khung giờ

- Hai trình duyệt Chromium độc lập. Cả hai: Khám tổng quát, BS. An, 07/12, 10:00 am có trong danh sách, đi tới trang xác nhận (A: Một Bệnh nhân bn1@test.local; B: Hai Bệnh nhân bn2@test.local) (`TC-M1-06_1.png`, `_2.png`).
- A Confirm (19:17:21): HTTP 200 `{"appointment_id": 4, "appointment_hash": "gBumolRb72xA"}`, trang kết quả thành công (`_3.png`).
- B Confirm (19:17:25): **HTTP 500** `{"success": false, "message": "The requested appointment is unfortunately not available. Please select a different hour for your appointment."}`; hộp thoại "The operation could not be completed." với thông điệp trên; B ở lại trang xác nhận (`_4.png`).
- CSDL 07/12 10:00: chỉ 1 lịch (id 4, bn1, 10:00–10:30).
- So sánh: **Đạt**. Ghi chú: lỗi nghiệp vụ trả mã HTTP 500 (lỗi máy chủ) thay cho mã 4xx.

### TC-M1-07 – Cùng bệnh nhân đặt 2 lịch chồng giờ một phần

- Ngày X = 09/12/2026 (Thứ 4). Email bn3@test.local (Ba Bệnh nhân, 0900000003).
- Bước 1: Khám tổng quát, BS. An, 10:30 → HTTP 200, lịch id 5, 10:30–11:00 (`TC-M1-07_1.png`).
- Bước 2: Khám nhi, BS. Bình, 10:30 (10:30–10:50, nằm trọn) → HTTP 500 `"This customer already has an appointment during the requested reservation period."`, không tạo lịch (`_2.png`). Không cần hủy.
- Bước 3: Khám nhi, BS. Bình, 10:45 (10:45–11:05) → **HTTP 200 `{"appointment_id": 6, …}`**, "Your appointment has been successfully registered!" (`_3.png`).
- CSDL: bn3 có lịch 5 (10:30–11:00, BS. An) và lịch 6 (10:45–11:05, BS. Bình), chồng nhau 15 phút.
- So sánh: **Không đạt** ở bước 3. → BUG-06. Khớp dự đoán từ code `application/controllers/Booking.php:504-505`.

### TC-M2-01 – Đổi lịch qua link trong email

- Mở `/index.php/booking/reschedule/jGZCTYlFJcLe` (link trong thư của Minh): trang đặt lịch ở chế độ đổi lịch, có thanh "Cancel Appointment" (`TC-M2-01_1.png`). Timezone mặc định Asia/Ho_Chi_Minh.
- Bước 2: 07/12 có 9:00 am và 9:15 am (lịch đang đổi không chặn chính nó) (`_2.png`).
- Chọn 2:00 pm; form điền sẵn Minh / Nguyễn / minh.nguyen@test.local / 0901234567; trang xác nhận có nút "Update" (`_3.png`). Update: HTTP 200 `{"appointment_id": 3, "appointment_hash": "jGZCTYlFJcLe"}` (`_4.png`).
- CSDL: Minh chỉ có 1 lịch, id 3, 14:00–14:30. Trang đặt lịch 07/12: có lại 9:00 am, không còn 2:00 pm (cũng mất 1:45 và 2:15) (`_5.png`).
- Mailpit: 4 thư "Appointment details have changed" (Minh, bs.an, admin, letan.ha), Start 07/12/2026 2:00 pm.
- So sánh: **Đạt**.

### TC-M2-02 – Hủy lịch có nhập lý do

- Link đổi lịch của lịch 3 → "Cancel Appointment": hộp thoại "Please take a minute to write the reason you are deleting the appointment:"; nhập `Bận việc đột xuất` (`TC-M2-02_1.png`) → Confirm.
- Chuyển tới `/index.php/booking_cancellation/of/jGZCTYlFJcLe`: "Appointment Cancelled – Your appointment has been successfully cancelled." (`_2.png`).
- CSDL: Minh 0 lịch. Trang đặt lịch 07/12 có lại 2:00 pm (`_3.png`).
- Mailpit: 4 thư "Appointment Cancelled" (Minh, bs.an, admin, letan.ha), có dòng "Reason Bận việc đột xuất".
- So sánh: **Đạt**.

### TC-M2-03 – Hủy lịch nhưng bỏ trống lý do

- Lịch id 4 (bn1, 07/12 10:00, hash `gBumolRb72xA`).
- Bước 2, lý do trống → Confirm: URL không đổi, hộp thoại vẫn mở, ô lý do viền đỏ, **không có dòng chữ thông báo**; CSDL còn lịch 4 (`TC-M2-03_1.png`, xem sai khác 3).
- Bước 3, lý do `"   "` (3 dấu cách) → Confirm (19:20:08): chuyển tới trang "Appointment Cancelled – Your appointment has been successfully cancelled."; **lịch 4 không còn trong CSDL**; Mailpit nhận 4 thư "Appointment Cancelled" (bn1, bs.an, admin, letan.ha) (`_2.png`).
- So sánh: **Không đạt** (bước 3 hủy được; bước 2 không có thông báo). → BUG-07.
- Nguyên nhân (dự đoán từ code): `assets/js/pages/booking.js:585` so `=== ''`; `application/controllers/Booking_cancellation.php:75` kiểm `empty()` trước khi `trim` ở `:83`.
- Lưu ý khi chạy tiếp: `Booking_cancellation.php:79-80` giới hạn 5 lần hủy / 10 phút / IP (dự đoán từ code). Hôm nay đã hủy 2 lần (19:19:21, 19:20:09).

### TC-M7-19 – Mã phiên đổi sau đăng nhập và hết hiệu lực sau đăng xuất

- Bộ đếm khóa đã xóa (không có file `login_attempts_*`).
- B1 trang login: cookie `ea_session` = `ed2c0b2b…` (HttpOnly, SameSite=Lax) (`TC-M7-19_1.png`).
- B2 đăng nhập `bs.an` / `Bacsi@123`: vào `/index.php/calendar`; `ea_session` = `59698a88…`, khác B1 (`_2.png`).
- B3 `/index.php/logout`: trang đăng xuất; cookie `ea_session` bị xóa khỏi trình duyệt (`_3.png`).
- B4 đặt lại cookie bằng giá trị B2, mở `/index.php/calendar`: HTTP 200 sau chuyển hướng, URL cuối `/index.php/login`, tiêu đề "Login | Easy!Appointments" (`_4.png`).
- So sánh: **Đạt**.

### TC-M7-14 – Tài khoản bị khóa thì không đăng nhập được từ IP khác

- 19:41:19 bộ đếm sạch (không có file `login_attempts_*`). IP thứ hai theo HD-05: container `curlimages/curl` (vừa `docker pull`) trong mạng `sqa-ea_default`, IP 172.19.0.5. Trình duyệt trên máy được app thấy là 172.19.0.1.
- Bước 1, máy A: `bs.an` / `saimatkhau` 5 lần (19:41:22 – 19:41:29), cả 5 lần HTTP 200 "Invalid credentials provided, please try again." (`TC-M7-14_1.png`). File `login_attempts_172_19_0_1` có `data=5`.
- Bước 2, IP B (19:41:30): GET `http://app/index.php/login` HTTP 200, lấy `csrf_cookie`; POST `/login/validate` `bs.an` / `Bacsi@123` → **HTTP 200 `{"success":true}`**; GET `/calendar` bằng phiên đó HTTP 200, không chuyển về login. Không có file bộ đếm cho 172.19.0.5 (`TC-M7-14_ipB.txt`).
- Đối chứng (19:41:44, không thuộc các bước viết sẵn): máy A `bs.an` / `Bacsi@123` → HTTP 429 "Too many login attempts. Please try again in a few minutes." (`TC-M7-14_2.png`). Sau đó đã xóa bộ đếm.
- So sánh: **Không đạt**. → BUG-08 (#36). Khớp dự đoán từ code (`Login.php:207`, khóa theo IP), SA-01.

## Dữ liệu còn lại trên môi trường (19:21)

| Lịch | Bệnh nhân | Bác sĩ | Giờ | Ghi chú |
| --- | --- | --- | --- | --- |
| id 5 | bn3 | BS. An | 09/12 10:30–11:00 | từ TC-M1-07 |
| id 6 | bn3 | BS. Bình | 09/12 10:45–11:05 | lịch chồng giờ của BUG-06, giữ làm minh chứng |

- Lịch id 3 (Minh) và id 4 (bn1) đã hủy. Bệnh nhân mới: Minh Nguyễn (id 12). Hồ sơ bn1, bn2, bn3 không đổi.
- Mailpit: 27 thư.

## Quan sát chưa thành case (để nhóm xem)

- Trang đặt lịch mặc định timezone `UTC`. Người dùng không đổi sẽ thấy giờ lệch 7 tiếng so với giờ phòng khám. Nếu nhóm thấy cần, thêm một test case riêng trước khi ghi lỗi.
- Lỗi nghiệp vụ khi đặt lịch (khung giờ đã có người đặt, bệnh nhân trùng lịch) trả HTTP 500.
- Thư thông báo lịch mới / đổi / hủy gửi cả admin và lễ tân, ngoài bệnh nhân và bác sĩ.

## Buổi tối 20:15 – 20:43: các case còn lại (chạy theo yêu cầu "hoàn tất các task chưa hoàn thành trên sheet")

Cùng môi trường, cùng công cụ như trên. Ngoài trình duyệt, các case API (TC-M7-18, M8) gọi bằng Python `urllib` trên máy Nam Anh, tương đương curl (curl/Postman ngoài bài giảng, giảng viên đã đồng ý 03/12). Các case của Hoàn (M3, M4, M5) và Phượng (M6, M8) do Claude chạy hộ trên máy Nam Anh, không phải trên máy của hai bạn. Thời điểm lấy từ log script (giờ máy, UTC+7).

Sai khác chung so với bước viết sẵn:

1. Thao tác trên Calendar admin: mở hộp "New appointment" / "Unavailability" bằng `$('#insert-appointment').trigger('click')` (menu thả xuống), đặt ngày giờ bằng API của flatpickr rồi đóng picker để form tự tính giờ kết thúc, đúng như khi người dùng chọn giờ.
2. Sau mỗi lần lưu lịch, hệ thống hỏi "Would you like to send out a notification about this change?". Case nào cần kiểm tra email thì chọn Yes, còn lại chọn No (ghi ở từng case).
3. Các bản ghi tạo ra để thử (loại khám "Test thời lượng", "Test giá", loại khám chứa mã HTML, lịch 5 phút của TC-M3-04, lịch trùng của TC-M8-05, ngoại lệ giờ làm, blocked period) đã xóa ngay sau khi chụp minh chứng để không làm sai các case sau. Hồ sơ bn1 bị ghi đè ở TC-M6-02 và TC-M6-03 đã sửa lại về "Một Bệnh nhân", 0900000001. bn2 bị xóa ở TC-M6-04 đã tạo lại (id mới 22) để dùng cho TC-M2-04.

### TC-M1-01 (lần 2) – Đặt lịch khám hợp lệ, đi hết luồng

- 20:15:03 Khám tổng quát, BS. An, 07/12 09:00, Minh Nguyễn, minh.nguyen@test.local. Confirm → trang "Appointment Registered", lịch id 7 (`TC-M1-01_r2_1..2.png`).
- Mailpit 20:15:12 nhận 4 thư: bệnh nhân "Your appointment has been successfully booked"; bs.an, admin, letan.ha "A new appointment has been added to your plan."
- Đăng nhập admin, Calendar tuần 6–12/12: "9:00 am - 9:30 am Minh Nguyễn - Khám tổng quát", popover đúng (`_3..4.png`). **Đạt.**

### TC-M9-04, TC-M9-02, TC-M9-03 – Cài đặt đặt lịch

- TC-M9-04: lưu cài đặt (bỏ bắt buộc SĐT, bật + bắt buộc Ghi chú, ẩn Địa chỉ). Bước 2: không sang bước xác nhận, ô Ghi chú viền đỏ nhưng không có dòng chữ báo lỗi (cùng nguyên nhân BUG-05), SĐT không bị báo, không có ô Địa chỉ. Bước 3: sang được bước xác nhận. Trả cài đặt mặc định, kiểm tra CSDL. **Đạt.**
- TC-M9-02: giới hạn 7 ngày: BS. Bình chọn được tới 12/12 (hôm nay + 7, đủ 15 khung), 14/12 không chọn được (13/12 là CN). Kiểm thêm giới hạn 6: 11/12 được, 12/12 không. Giới hạn 0: không ngày nào chọn được, kể cả hôm nay; vì chạy tối Thứ 7 sau giờ làm nên không kiểm được ý "chỉ hôm nay có khung giờ". Trả về 90. **Đạt** (bước 3 chỉ kiểm một phần).
- TC-M9-03: bật Disable booking với "Phòng khám tạm ngưng nhận lịch". Trang đặt lịch và link đổi lịch chỉ hiện "Booking Is Disabled!" + thông báo, không có form. Tab cũ bấm Confirm: HTTP 403, hộp thoại "The operation could not be completed. An Error Was Encountered" (không nói lý do); không tạo lịch. Tắt lại. **Đạt.**

### TC-M7-18 – Thử sai mật khẩu nhiều lần qua API Basic Auth

- 20:22:44 xóa bộ đếm. Lần 1–10 `admin` / `saimatkhau`: HTTP 401 "You are not authorized to use the API.", không bị chặn; sau 10 lần không có file `login_attempts_*`.
- Lần 11 mật khẩu đúng: HTTP 200. Đăng nhập web ngay sau đó: vào Calendar (`TC-M7-18_log.txt`, `TC-M7-18_1.png`).
- **Không đạt** → BUG-09 (#38). Khớp dự đoán từ code (`application/libraries/Api.php:77-90`), SA-04.

### TC-M7-20 – CAPTCHA sai và CAPTCHA dùng lại

- Bật Require CAPTCHA (CSDL `require_captcha` 1, `altcha_enabled` 0).
- Bước 1: `bs.an` đúng mật khẩu, CAPTCHA "SAI99" → `{"success":false,"captcha_verification":false}`, báo "CAPTCHA verification failed, please try again.", ảnh mới hiện ra (`TC-M7-20_1.png`).
- Bước 2: Claude xem ảnh CAPTCHA (`TC-M7-20_cap2.png`), nhập "NEKcp" → vào `/index.php/calendar` (`_2.png`).
- Bước 3: gửi lại đúng request bước 2 (cùng phiên, cùng captcha, bằng `context.request.post`) → `{"success":false,"captcha_verification":false}` (`TC-M7-20_log.txt`).
- Tắt CAPTCHA, xóa bộ đếm. **Đạt.** Khớp `Login.php:110-125` (phrase bị xóa khỏi session sau mỗi lần thử).

### TC-M3-01 … TC-M3-05 – Quản lý lịch hẹn

- M3-01: 07/12 15:00, BS. An, bn2, chọn Yes gửi thông báo → lịch id 8 15:00–15:30; trang đặt lịch 07/12 mất 2:45, 3:00, 3:15; bn2 nhận "Your appointment has been successfully booked". **Đạt.**
- M3-02: bn3 15:15 → hộp "Scheduling Conflict … Would you like to proceed anyway?" (Cancel / Proceed) trước khi lưu; Cancel → không lưu. bn3 15:30 → không cảnh báo, lưu được (id 9). **Đạt.** Điểm nghi lỗi 4 ("không có cảnh báo trùng lịch") không đúng với Calendar admin; vẫn đúng với API (BUG-13).
- M3-03: sửa id 8 thành 16:00–16:30, Yes → khung 2:45 và 3:00 có lại; bn2 nhận "Appointment details have changed". **Đạt.**
- M3-04: 10/12 08:00, kết thúc 08:00 và 08:04 → hệ thống hỏi gửi thông báo trước, rồi HTTP 400, hộp thoại "The appointment duration cannot be less than 5 minutes."; form còn hiện thêm "A server communication error occurred, please try again." Kết thúc 08:05 → lưu được (id 10), sau đó xóa. **Đạt** (ghi chú khả dụng).
- M3-05: giờ bận BS. An 08/12 14:00–15:00 (id 11, còn giữ). Trang đặt lịch 08/12: chiều có 1:00, 1:15, 1:30 rồi 3:00…4:30. **Đạt.**

### TC-M4-01 … TC-M4-05 – Loại khám

- M4-01: "Khám da liễu" 20 phút, 180000, Nội tổng quát, BS. An (id 6, còn giữ). Trang đặt lịch 10/12: 30 khung, sáng cuối 11:30, chiều cuối 4:30. **Đạt.**
- M4-02: 0 và 4 phút → "Invalid duration.", không lưu; 5 phút lưu được. **Đạt.**
- M4-03: giá -1 → "Invalid price."; giá 0 lưu được; trang đặt lịch không hiện dòng giá. **Đạt.**
- M4-05: tên `Khám <img src=x onerror=alert(1)>`, mô tả `<script>alert('xss')</script>`: Services, Calendar, trang đặt lịch, bước xác nhận đều hiện dạng chữ (đã escape), không có alert. **Đạt.**
- M4-04: Tư vấn dinh dưỡng nhóm, BS. Bình, 09/12 9:00: nhom1…nhom5 HTTP 200 (id 12–16). Sau người 4 vẫn có 9:00; sau người 5 chỉ còn 8:00; người 6 không thấy 9:00. **Đạt.**

### TC-M5-01 … TC-M5-05 – Bác sĩ và giờ làm việc

- M5-01: trống email → "Fields with * are required."; `bs.chau@` → "Invalid email address."; email đúng → lưu (id 18). **Đạt.**
- M5-02: `abc123` → "Password must be at least 7 characters long."; `abc1234` lưu (id 19); `abc1234`/`abc1235` → "Passwords mismatch.". **Đạt.**
- M5-03: username `bs.an` → HTTP 400 "The provided username is already in use…"; `bs.moi` + email `bs.an@test.local` → HTTP 400 "The provided email address is already in use…". **Đạt.**
- M5-04: ngày Z 09/12 (BS. An đã có lịch 10:30 từ TC-M1-07, lệch tiền điều kiện). Ngoại lệ nghỉ 09/12: không chọn được 09/12; 10/12 đủ 30 khung. Làm thêm T7 12/12 08:00–10:00: 7 khung 8:00…9:30. Đã xóa hai ngoại lệ (nút xóa không hỏi xác nhận). **Đạt.**
- M5-05: blocked period 11/12 cả ngày. Không có loại khám nào có 2 bác sĩ nên trang không hiện "Any Provider" (`booking.js:409`); đã gán tạm BS. Bình vào "Khám da liễu". BS. An, BS. Bình, Any Provider: 11/12 đều không chọn được. Đã xóa blocked period, bỏ gán BS. Bình. **Đạt.**

### TC-M8-01 … TC-M8-05, TC-M6-01 … TC-M6-04 – API và bệnh nhân

- M8-01: không xác thực, GET appointments và customers: HTTP 401. **Đạt.**
- M8-02: Basic Auth admin: appointments HTTP 200 (10 lịch, đủ khóa id/start/end/serviceId/providerId/customerId); providers HTTP 200. BS. An = 4, Khám tổng quát = 2. **Đạt.**
- M6-01: thêm Phạm Thu 0912345678 (id 20); tìm theo SĐT ra đúng 1 kết quả. **Đạt.**
- M6-02: thêm "Hoàng Nam" với bn1@test.local → HTTP 200 `{"success":true,"id":7}`, hồ sơ bn1 bị đổi thành Nam Hoàng / 0933333333, không báo lỗi. **Không đạt** → BUG-10 (#39). Đã khôi phục bn1.
- M8-04: POST customers `phone":"abc"` → HTTP 201 (id 21). **Không đạt** → BUG-12 (#41).
- M8-05: POST appointments trùng lịch id 7 (BS. An 07/12 09:00) → HTTP 201 (id 17), Calendar có 2 lịch 9:00. Đã xóa id 17 (HTTP 204). **Không đạt** → BUG-13 (#42).
- M8-03: 08/12, BS. An, Khám tổng quát. Lệch: không so với danh sách TC-M1-02 vì TC-M3-05 đã thêm giờ bận; lấy lại danh sách trên trang ngay trước khi gọi API. Trang 25 khung = API 25 giờ, trùng 100%. **Đạt.**
- M6-03: đặt lịch công khai bằng bn1@test.local với "Kẻ Mạo Danh" / 0999999999 → HTTP 200 (lịch id 18); hồ sơ bn1 thành Kẻ Mạo Danh / 0999999999. **Không đạt** → BUG-11 (#40). Đã khôi phục bn1 (lịch id 18 còn).
- M6-04: bn2 có lịch id 8. Delete có hộp xác nhận chung "This action cannot be undone." (không nói đang có lịch). Sau khi xóa: lịch id 8 xóa theo, 0 lịch mồ côi, Calendar không lỗi. **Đạt.** Đã tạo lại bn2 (id 22).

## Dữ liệu còn lại trên môi trường (20:43)

| Lịch | Bệnh nhân | Bác sĩ | Giờ | Ghi chú |
| --- | --- | --- | --- | --- |
| id 7 | Minh Nguyễn | BS. An | 07/12 09:00–09:30 | TC-M1-01 lần 2 |
| id 9 | bn3 | BS. An | 07/12 15:30–16:00 | TC-M3-02 |
| id 11 | (giờ bận) | BS. An | 08/12 14:00–15:00 | TC-M3-05 |
| id 5 | bn3 | BS. An | 09/12 10:30–11:00 | TC-M1-07 |
| id 6 | bn3 | BS. Bình | 09/12 10:45–11:05 | BUG-06 |
| id 12–16 | nhom1…nhom5 | BS. Bình | 09/12 09:00–10:00 | TC-M4-04 |
| id 18 | bn1 | BS. An | 10/12 10:00–10:30 | TC-M6-03 |

- Thêm mới: loại khám "Khám da liễu" (id 6, BS. An); bác sĩ Châu (id 18) và "Mật khẩu BS Test" (id 19), chưa gán loại khám; bệnh nhân Phạm Thu (id 20), Test API (id 21, SĐT "abc"), bn2 tạo lại (id 22), nhom1…nhom5, Kẻ Mạo Danh không còn (đã sửa lại thành bn1).
- Cài đặt đã về mặc định: `require_captcha` 0, `disable_booking` 0, `future_booking_limit` 90, `require_phone_number` 1, `display_notes` 1, `require_notes` 0, `display_address` 1; không có blocked period; không có file bộ đếm đăng nhập.
- Mật khẩu admin đã đổi (20:14), lưu ở `admin.txt` trên máy Nam Anh.

## Quan sát thêm (buổi tối)

- Trang đặt lịch vẫn mặc định timezone `UTC` (như buổi chiều).
- Lỗi nghiệp vụ trên Calendar admin hiện hai thông báo cùng lúc: hộp thoại đúng lý do và dòng "A server communication error occurred" trong form (TC-M3-04).
- Hệ thống hỏi "gửi thông báo?" trước khi kiểm tra thời lượng, nên người dùng trả lời xong mới biết lịch không lưu được (TC-M3-04).
- Lỗi khi đặt lịch lúc đã tắt đặt lịch chỉ hiện "An Error Was Encountered", không nói lý do (TC-M9-03).
- Xóa ngoại lệ giờ làm không hỏi xác nhận; xóa bệnh nhân đang có lịch chỉ hỏi chung chung và xóa luôn lịch (TC-M5-04, TC-M6-04).
- API tạo bệnh nhân mặc định timezone `UTC`; API tạo lịch trả `status` rỗng (TC-M8-04, M8-05).


## Dọn dữ liệu sau buổi chạy (20:5x)

- Theo quyết định của Nam Anh, đã xóa lịch id 7 (Minh, 07/12 09:00) và id 9 (bn3, 07/12 15:30) bằng API (HTTP 204) để ngày 07/12 BS. An trống lịch cho TC-M9-01. CSDL còn 0 lịch ngày 07/12.
- Các quan sát ở trên được đưa vào giải pháp cải tiến (`docs/03-nhat-ky-quyet-dinh.md`).

## TC-M9-01 và TC-M2-04 (21:02 – 21:31)

Nam Anh báo hạn chạy test là 06/12, nên không chờ Thứ 2 07/12. Để có "giờ làm việc hôm nay", thêm ngoại lệ giờ làm cho BS. An ngày 05/12 20:00–23:45 (không giờ nghỉ). Đây là lệch tiền điều kiện "T2–T6 trong giờ làm"; quy tắc 30 phút (`book_advance_timeout` = 30) không phụ thuộc thứ trong tuần. Lần lưu ngoại lệ đầu (21:03:01) sai ngày do script đặt ngày sai, đã xóa và lưu lại đúng lúc 21:03:23. Sau khi chạy đã xóa ngoại lệ (21:30:45) và mọi lịch ngày 05/12.

### TC-M9-01 – Khung sớm nhất cách giờ hiện tại ít nhất 30 phút

- Lần 1, 21:03:45 (BS. An chưa có lịch): khung `9:45 pm … 11:15 pm`, không có 9:30 (`TC-M9-01_1.png`).
- Lần 2, 21:16:43: khung sớm nhất 10:00 pm (`_3.png`).
- Biên: mở sẵn trang, bấm ngày đúng 21:30:00.024 → không có 10:00 pm (bằng đúng giờ hiện tại + 30), khung đầu 10:15 pm (`_4.png`). Response `get_available_hours` khớp nút trên trang.
- Lần thử biên lúc 21:15:00 không tính: lúc đó BS. An có 2 lịch của TC-M2-04 (21:29, 21:39) nên lưới khung lệch thành 22:09, 22:24… (`_2.png`).
- **Đạt.**

### TC-M2-04 – Không cho đổi / hủy lịch khi còn dưới 30 phút

- 21:04 admin tạo cho bn2 lịch id 19 (21:29, +25 phút) và id 20 (21:39, +35 phút, có hộp Scheduling Conflict vì trùng id 19, chọn Proceed), chọn Yes gửi thông báo (`TC-M2-04_0a`, `_0b`, `_0b_conflict.png`). Link đổi lịch lấy từ email trong Mailpit.
- Bước 1 (21:04:47) lịch +25: "Modification impossible! The appointment cannot be changed less than 00:30 hours in advance." (`_1.png`).
- Bước 2 (21:04:51) lịch +35: mở được trang đổi lịch, có nút Cancel Appointment (`_2.png`). Để nguyên tab.
- Bước 3 (21:15:03, lịch còn 24 phút): Cancel Appointment, lý do "Test khóa lịch", Confirm → "Appointment Cancelled – Your appointment has been successfully cancelled.", lịch id 20 không còn trong CSDL (`_3.png`, `_4.png`).
- **Không đạt** → BUG-14 (#43). Dự đoán từ code, khớp kết quả: giới hạn chỉ kiểm khi mở trang đổi lịch (`Booking.php:184`, `:242-250`); `Booking_cancellation.php:49-148` không kiểm `book_advance_timeout`.
