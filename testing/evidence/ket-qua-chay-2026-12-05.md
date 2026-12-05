# Kết quả chạy test case M1, M2, M7-14, M7-19 – 05/12/2026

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
5. **Bước xem Calendar bằng tài khoản admin (TC-M1-01 bước 6) chưa làm** vì chưa có mật khẩu admin. TC-M1-01 để "Chưa chạy" trên Sheet đến khi làm xong bước này.

## Tổng hợp

| Mã | Thời điểm chạy | Kết quả | Mã lỗi |
| --- | --- | --- | --- |
| TC-M1-02 | 19:13:58 – 19:14:10 | Đạt | |
| TC-M1-03 | 19:14:20 – 19:15:02 | Đạt | |
| TC-M1-01 | 19:15:12 – 19:15:45 | Chưa xong (còn bước 6 Calendar admin) | |
| TC-M1-04 | 19:15:56 – 19:16:01 | Đạt | |
| TC-M1-05 | 19:16:10 – 19:16:20 | Không đạt | BUG-05 (#33) |
| TC-M1-06 | 19:17:02 – 19:17:28 | Đạt (ghi chú HTTP 500) | |
| TC-M1-07 | 19:17:37 – 19:18:21 | Không đạt | BUG-06 (#34) |
| TC-M2-01 | 19:18:33 – 19:18:54 | Đạt | |
| TC-M2-02 | 19:19:16 – 19:19:31 | Đạt | |
| TC-M2-03 | 19:19:39 – 19:20:12 | Không đạt | BUG-07 (#35) |
| TC-M7-19 | 19:20:31 – 19:20:38 | Đạt | |
| TC-M7-14 | 19:41:19 – 19:41:46 | Không đạt | BUG-08 (#36) |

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
