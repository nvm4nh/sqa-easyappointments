# Chương 5: GIẢI PHÁP CẢI TIẾN, HÀNH ĐỘNG KHẮC PHỤC VÀ XÁC MINH HIỆU QUẢ

Chương 5 trình bày trọn vẹn chu trình cải tiến chất lượng phần mềm theo chuẩn ISO 9000-3 (Mục 4.14 – Hành động khắc phục và phòng ngừa CAPA): phân định rõ ràng giữa việc đề xuất giải pháp trên lý thuyết với việc **trực tiếp hiện thực hóa hành động khắc phục trên `Baseline 2` (`BL-2.0`)** và **chạy thực nghiệm đối chứng tự động để xác minh hiệu quả cải tiến Trước – Sau**, kèm lộ trình chuyển giao an toàn vào vận hành thực tế tại phòng khám.

## 5.1 Chu trình cải tiến chất lượng khép kín 5 bước (CAPA) và nguyên tắc ưu tiên

Trong quản trị chất lượng phần mềm (Galin, 2004), việc khẳng định chất lượng đã được cải thiện chỉ có giá trị khi đi hết **5 bước phân biệt rạch ròi** sau đây:
1. **Phát hiện lỗi (*Defect Detection*):** Nhận diện hỏng hóc và thiếu hụt chất lượng bằng kiểm thử, đo lường trên `Baseline 1` (`16` lỗi `BUG-01..16`, `F1 = 78,0%`, `F3 = 68,4%`, `R2 = 3/12`, `R3 > 0`, `U2 = 81/100`, `U3/U4` không đạt).
2. **Phân tích nguyên nhân gốc (*Root Cause Analysis – RCA*):** Truy vết ngược từ hỏng hóc về đúng dòng mã/kiến trúc gây lỗi trong 5 nhóm nguyên nhân A–E (Bảng 3.8).
3. **Đề xuất giải pháp (*Solution Proposal*):** Thiết kế **07 giải pháp (`GP1–GP7`)** xử lý tận gốc cả 5 nhóm nguyên nhân kiến trúc lẫn quy trình QA, sắp xếp ưu tiên theo mức độ rủi ro y tế (*Critical → Major → Minor*, ưu tiên bảo vệ dữ liệu bệnh nhân và chống trùng lịch bác sĩ trước).
4. **Thực hiện hành động khắc phục (*Corrective Action Implementation*):** Xây dựng gói bản vá thực tế gồm các tệp PHP, JavaScript, View và gói ngôn ngữ tiếng Việt trong `env/cai-tien/overlay/`, nạp chồng chỉ đọc lên image gốc `1.6.1` qua `env/docker-compose.cai-tien.yml` để hình thành **`Baseline 2` (`BL-2.0`)** mà không làm xáo trộn `Baseline 1`.
5. **Xác minh thực nghiệm hiệu quả cải tiến (*Experimental Verification & Regression*):** Chạy cùng một bộ kiểm thử xác minh tự động `GP7` (`testing/xac-minh-cai-tien/chay-kiem-chung.py` kết hợp Lighthouse và `kiem-chung-cai-tien.side`) trên cả `Baseline 1` và `Baseline 2` để đo lường sự thay đổi định lượng và kiểm chứng không phát sinh lỗi hồi quy.

## 5.2 Thiết kế và hiện thực hóa 07 giải pháp cải tiến (`GP1 – GP7`)

Mỗi giải pháp dưới đây bao gồm: vấn đề & nguyên nhân gốc, biện pháp tạm thời (*workaround*) bằng quy trình cho phòng khám, và **nội dung hành động khắc phục thực tế đã được nhóm lập trình trong gói `Baseline 2` (`env/cai-tien/overlay/`)**:

### GP1. Bảo vệ toàn vẹn hồ sơ bệnh nhân khi trùng email (`BUG-11` Critical, `BUG-10` Major; chỉ số `F2, F3`)
- **Nguyên nhân gốc:** `Customers_model.php:67-69` và `Booking.php:498-499, :553` tự động tra cứu `id` bệnh nhân theo email rồi lưu đè họ tên, SĐT mới lên hồ sơ cũ.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:**
  1. Tại `Booking.php`: Khi khách đặt lịch công khai nhập email đã tồn tại trong CSDL, hệ thống **chỉ liên kết lịch hẹn mới vào `id_users_customer` hiện có và giữ nguyên vẹn họ tên, SĐT gốc của hồ sơ bệnh nhân**; nếu thông tin người đặt nhập khác hồ sơ gốc, hệ thống ghi chú phần chênh lệch vào trường `notes` của lịch hẹn để lễ tân đối chiếu xác minh khi tiếp đón (`TC-M6-03`).
  2. Tại `Customers_model.php`: Khi quản trị viên tạo mới bệnh nhân (`empty($customer['id'])`), nếu email đã thuộc về bệnh nhân khác thì ném ngoại lệ `InvalidArgumentException` trả `HTTP 400` báo trùng rõ ràng thay vì âm thầm chuyển thành lệnh ghi đè (`TC-M6-02`).
- **Biện pháp tạm thời khi chưa vá mã:** Lễ tân đối chiếu SĐT gốc khi gọi xác nhận lịch khám; ẩn bớt các trường thông tin nhạy cảm trên biểu mẫu công khai.

### GP2. Kiểm tra trùng lịch thống nhất và khóa nguyên tử ở mọi đường vào (`BUG-06, BUG-13, BUG-15`; chỉ số `R3`)
- **Nguyên nhân gốc:** `Booking.php:504-505` chỉ xét điều kiện bao trọn; REST API bỏ qua kiểm tra trùng lịch; giữa bước kiểm tra giờ trống và bước ghi CSDL không có khóa giao dịch nguyên tử.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:** Xây dựng phương thức kiểm tra xung đột tập trung ngay trong tầng `Appointments_model.php` sử dụng giao dịch CSDL kèm khóa dòng **`SELECT id FROM ea_appointments WHERE ... AND start_datetime < :end AND end_datetime > :start FOR UPDATE`**. Hàm này kiểm tra đồng thời hai ràng buộc: (a) số lịch giao nhau của bác sĩ không vượt quá `attendants_number` của dịch vụ khám, và (b) cùng một bệnh nhân không thể có hai lịch khám giao nhau dù chỉ 1 phút. Mọi đường tạo/sửa lịch (trang đặt lịch công khai `Booking.php`, trang `Calendar.php` và `Appointments_api_v1.php`) đều đi qua chốt chặn nguyên tử này và trả mã chuẩn **`HTTP 409 Conflict`** khi phát hiện trùng lịch.

### GP3. Tăng cường cơ chế xác thực, khóa đa chiều và quản trị tài khoản nhân viên (`BUG-03, BUG-04, BUG-08, BUG-09`; chỉ số `F3`)
- **Nguyên nhân gốc:** Bộ đếm sai mật khẩu chỉ gắn với khóa IP trên form web (`Login.php:207`); thiếu cột trạng thái kích hoạt tài khoản; `Api.php` không kiểm giới hạn thử sai; tạo tài khoản không kiểm regex tên đăng nhập.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:**
  1. Bổ sung tự động cột `is_active TINYINT(1) DEFAULT 1` vào bảng `ea_user_settings`, chặn đăng nhập đối với tài khoản bị khóa ở `Accounts.php` và bổ sung nút **Khóa / Mở khóa tài khoản** trực tiếp trên giao diện quản trị `pages/providers.php` & `providers.js` (`TC-M7-16`).
  2. Áp dụng bộ đếm khóa đăng nhập kép theo **cả định danh `username` lẫn địa chỉ `IP`** dùng chung cho cả `Login.php` và xác thực Basic Auth trong `Api.php` (chặn đứng tấn công đổi IP ở `TC-M7-14` và brute-force qua API ở `TC-M7-18` với mã `HTTP 429`).
  3. Chuẩn hóa hàm kiểm tra biểu thức chính quy username `^[a-zA-Z0-9_@.-]+$` ngay trong `Admins_model.php`, `Providers_model.php`, `Secretaries_model.php` (`TC-M7-17`) và chặn yêu cầu đăng xuất liên trang `Sec-Fetch-Site: cross-site` tại `Logout.php` với `HTTP 403` (`SA-10`).
- **Biện pháp tạm thời:** Bật sẵn tùy chọn `Require CAPTCHA`, ưu tiên dùng API Bearer Token thay cho Basic Auth (đồng thời tránh chi phí giải băm `bcrypt` dưới tải cao như đã chứng minh ở mục 3.5).

### GP4. Đưa toàn bộ kiểm tra dữ liệu và ràng buộc thời gian xuống máy chủ (`BUG-07, BUG-12, BUG-14`)
- **Nguyên nhân gốc:** Quy tắc định dạng SĐT, lý do hủy khác khoảng trắng và ngưỡng hủy trước 30 phút bị bỏ sót ở tầng Model / Controller xử lý POST.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:** Bổ sung kiểm tra định dạng SĐT hợp lệ (`^[0-9+()\-\s]{7,20}$`) trong `Customers_model::validate()` để chặn `"phone":"abc"` ở cả Web và REST API (`TC-M8-04`); thực hiện `trim()` lý do hủy trước khi kiểm tra rỗng và kiểm tra lại điều kiện `start_datetime - now >= book_advance_timeout` (`30 phút`) ngay trong `Booking_cancellation::cancel()` trước khi xóa bản ghi (`TC-M2-03, TC-M2-04`).

### GP5. Chuẩn hóa vùng thông báo lỗi khả dụng và mã trạng thái HTTP (`BUG-01, BUG-02, BUG-05, BUG-16`; chỉ số `U3, R2`)
- **Nguyên nhân gốc:** Thiếu thẻ `#form-message` trong `booking_info_step.php`; `Login.php` ném lỗi định dạng ra hộp thoại kỹ thuật; `EA_Input::json()` và `Availabilities_api_v1.php` chưa bắt dữ liệu hỏng trước khi gọi kiểu nghiêm ngặt/MySQL.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:** Bổ sung khung cảnh báo `<div id="form-message" class="alert d-none" role="alert"></div>` vào `booking_info_step.php` kết hợp chuỗi thông báo tiếng Việt rõ ràng trong `booking.js` (`TC-M1-05`); đồng nhất phản hồi sai định dạng đăng nhập với thông báo sai thông tin xác thực và hiển thị rõ thời gian chờ mở khóa `"Vui lòng thử lại sau 5 phút (300 giây)."` mà không tự gia hạn lại bộ đếm (`TC-M7-10, TC-M7-13`); kiểm tra chặt cú pháp JSON đầu vào trong `EA_Input.php`, tham số `providerId, serviceId, date` (`YYYY-MM-DD`) trong `Availabilities_api_v1.php` để trả đúng `HTTP 400 Bad Request` và mở rộng bộ lọc che lỗi nhạy cảm SQL trong `http_helper.php` (`BUG-16`, `R2 = 0/12`).

### GP6. Bản địa hóa tiếng Việt, múi giờ phòng khám và chuẩn tiếp cận WCAG AA (chỉ số `U4, U2, U1b`)
- **Nguyên nhân gốc:** Thiếu thư mục `application/language/vietnamese/`, mặc định `UTC`, ghép tên phương Tây và 3 lỗi WCAG làm `U2 = 81/100`.
- **Hành động khắc phục đã thực thi trên `Baseline 2`:** Xây dựng gói ngôn ngữ tiếng Việt `application/language/vietnamese/` và đặt `language = 'vietnamese'` làm mặc định; thiết lập múi giờ hiển thị mặc định của bệnh nhân theo múi giờ phòng khám **`Asia/Ho_Chi_Minh (+07:00)`** (`Timezones.php`, `Booking.php`); đổi thứ tự hiển thị tên bác sĩ sang chuẩn Việt Nam **`Họ + Tên`** (`"Nguyễn Văn An"`); đồng thời sửa triệt để cả 3 lỗi tiếp cận trong `booking_layout.php` (cho phép phóng to `maximum-scale=5.0`, bọc nội dung trong thẻ ngữ nghĩa `<main>` và nâng độ tương phản màu chủ đạo lên `#0e5a47` đạt chuẩn WCAG AA).

### GP7. Cải tiến quy trình QA bằng bộ kiểm thử hồi quy và xác minh tự động đa đường vào
- **Nguyên nhân gốc:** Cùng một quy tắc nghiệp vụ có 3 đường vào (Web công khai, Quản trị, REST API) nhưng thiếu bộ kiểm thử tự động kiểm chứng xuyên suốt sau mỗi bản sửa.
- **Hành động thực thi:** Xây dựng kịch bản kiểm chứng đối chứng tự động hóa toàn diện `testing/xac-minh-cai-tien/chay-kiem-chung.py` (19 phép kiểm tra bao phủ cả UI Playwright, REST API, đồng thời 3 luồng, kiểm tra CSDL trực tiếp và kiểm toán Lighthouse) cùng dự án Selenium `kiem-chung-cai-tien.side`, thực thi trọn gói dưới `90 giây` cho mỗi baseline.

Bảng 5.1. Tổng hợp 07 giải pháp cải tiến và ánh xạ hạng mục bản vá trong Baseline 2

| Mã GP | Tên giải pháp cải tiến | Lỗi / Chỉ số giải quyết | Ưu tiên | Các tệp bản vá thực tế trong `env/cai-tien/overlay/` |
| --- | --- | --- | --- | --- |
| `GP1` | Bảo vệ hồ sơ bệnh nhân khi trùng email | `BUG-11, BUG-10`; `F2, F3` | Rất cao | `controllers/Booking.php`, `models/Customers_model.php` |
| `GP2` | Chống trùng lịch nguyên tử mọi đường vào | `BUG-06, 13, 15`; `R3` | Cao | `models/Appointments_model.php`, `Booking.php`, `Calendar.php` |
| `GP3` | Khóa đăng nhập đa chiều & quản lý trạng thái TK | `BUG-03, 04, 08, 09`, `SA-10`; `F3` | Cao | `Login.php`, `Logout.php`, `Api.php`, `Accounts.php`, `Providers*.php`, `providers.js` |
| `GP4` | Kiểm tra ràng buộc dữ liệu & 30 phút ở server | `BUG-07, 12, 14` | Trung bình | `Booking_cancellation.php`, `Customers_model.php`, `booking.js` |
| `GP5` | Chuẩn hóa thông báo lỗi UI & mã lỗi HTTP API | `BUG-01, 02, 05, 16`; `U3, R2` | Trung bình | `booking_info_step.php`, `EA_Input.php`, `Availabilities_api_v1.php`, `http_helper.php`, `login.js` |
| `GP6` | Bản địa hóa tiếng Việt, `UTC+7` & WCAG AA | `U4, U2, U1b` | Cao | `language/vietnamese/*`, `config.php`, `Timezones.php`, `booking_layout.php` |
| `GP7` | Tự động hóa kiểm chứng hồi quy đa đường vào | Quy trình SQA/QC (`PM-09, 10`) | Xuyên suốt | `testing/xac-minh-cai-tien/chay-kiem-chung.py`, `kiem-chung-cai-tien.side` |

## 5.3 Kết quả thực nghiệm xác minh hiệu quả cải tiến (`Baseline 1` vs. `Baseline 2`)

Ngày `16/12/2026`, nhóm thực thi kịch bản kiểm chứng `chay-kiem-chung.py` hoàn toàn giống nhau lần lượt trên `Baseline 1` (`env/docker-compose.yml` – bản gốc `1.6.1`) và `Baseline 2` (`env/docker-compose.cai-tien.yml` – bản nạp chồng gói bản vá `GP1–GP6`). Toàn bộ dữ liệu xuất thô và ảnh chụp đối chứng được lưu tại `testing/evidence/xac-minh-cai-tien/capa_verification_baseline1.json`, `capa_verification_baseline2.json` và biên bản `ket-qua-xac-minh-2026-12-16.md`.

Kết quả thực nghiệm chứng minh sự thay đổi rõ rệt và kiểm chứng được bằng số đo (Hình 5.1 và Bảng 5.2): trên **`Baseline 1` chỉ có `1/19` phép kiểm tra đạt** (duy nhất luồng đặt lịch chuẩn `TC-M1-01` đạt, toàn bộ 18 phép kiểm lỗi và thiếu hụt chất lượng đều thất bại đúng như báo cáo), trong khi trên **`Baseline 2` cả `19/19` phép kiểm tra đều ĐẠT tuyệt đối (`100%`)**, kèm kiểm chứng `SA-10` chặn `HTTP 403` và không phát sinh bất kỳ lỗi hồi quy nào.

![](../../testing/evidence/xac-minh-cai-tien/before-after-dashboard.png){width=13.8cm}

Hình 5.1. Dashboard đối chiếu kết quả thực nghiệm xác minh Trước cải tiến (Baseline 1) và Sau cải tiến (Baseline 2) (testing/evidence/xac-minh-cai-tien/before-after-dashboard.png)

Bảng 5.2. Bảng kết quả thực nghiệm chi tiết 19 phép kiểm chứng tự động trên Baseline 1 và Baseline 2

| # | Mã phép kiểm chứng | GP & Lỗi/Chỉ số | Kết quả thực nghiệm trên `Baseline 1` (`v1.6.1` gốc) | Kết quả thực nghiệm trên `Baseline 2` (`BL-2.0` cải tiến) |
| --- | --- | --- | --- | --- |
| 1 | `TC-M6-03_BUG-11` | `GP1` / `BUG-11` (`F2`) | **FAIL** – Hồ sơ `bn1` bị ghi đè thành `Kẻ Mạo\|Danh\|0999888777` | **PASS** – Hồ sơ `bn1` bảo toàn nguyên vẹn `Một\|Bệnh nhân\|0900000001` |
| 2 | `TC-M6-02_BUG-10` | `GP1` / `BUG-10` | **FAIL** – `HTTP 200`, hồ sơ `bn2` bị ghi đè không cảnh báo | **PASS** – Chặn `HTTP 400`, giữ nguyên hồ sơ `bn2` |
| 3 | `TC-M8-05_BUG-13` | `GP2` / `BUG-13` (`R3`) | **FAIL** – `POST /appointments` trùng giờ BS. An trả `HTTP 201` | **PASS** – Trả **`HTTP 409 Conflict`**, từ chối tạo lịch trùng |
| 4 | `TC-M1-07_BUG-06` | `GP2` / `BUG-06` | **FAIL** – `bn3` đặt lọt 2 lịch chồng giờ `10:45–11:05` (`count=2`) | **PASS** – Chặn `HTTP 409`, CSDL chỉ giữ đúng `1` lịch (`count=1`) |
| 5 | `R3_BUG-15_Concurrency` | `GP2` / `BUG-15` (`R3`) | **FAIL** – `6` cặp lịch trùng qua 3 đợt bắn đồng thời 3 luồng | **PASS** – **`0` cặp trùng** (mỗi đợt đúng `1 × HTTP 200`, `2 × HTTP 409`) |
| 6 | `TC-M7-14_BUG-08` | `GP3` / `BUG-08` (`F3`) | **FAIL** – Đổi sang IP thứ 2 đăng nhập `bs.an` trả `200 success:true` | **PASS** – Khóa theo tài khoản, IP thứ 2 bị chặn **`HTTP 429`** |
| 7 | `TC-M7-18_BUG-09` | `GP3` / `BUG-09` (`F3`) | **FAIL** – 6 lần sai Basic Auth API trả `[401..401]`, không khóa | **PASS** – Lần 6 bị khóa, trả đúng `[401, 401, 401, 401, 401, 429]` |
| 8 | `TC-M7-16_BUG-03` | `GP3` / `BUG-03` (`F3`) | **FAIL** – Không có cột `is_active` và nút khóa trên giao diện | **PASS** – Có `is_active`, nút Khóa/Mở UI, chặn đăng nhập khi khóa |
| 9 | `TC-M7-17_BUG-04` | `GP3` / `BUG-04` (`F3`) | **FAIL** – Tạo `username='le tan'` có dấu cách trả `HTTP 201` | **PASS** – Chặn ngay lúc tạo với **`HTTP 400 Bad Request`** |
| 10 | `TC-M8-04_BUG-12` | `GP4` / `BUG-12` | **FAIL** – `POST /customers` với `phone='abc'` trả `HTTP 201` | **PASS** – Kiểm regex SĐT ở Model, từ chối với **`HTTP 400`** |
| 11 | `TC-M2-03_BUG-07` | `GP4` / `BUG-07` | **FAIL** – Lý do hủy `'   '` (3 dấu cách) vẫn xóa mất lịch hẹn | **PASS** – Chặn lý do chỉ có khoảng trắng, bảo toàn lịch trong CSDL |
| 12 | `TC-M2-04_BUG-14` | `GP4` / `BUG-14` | **FAIL** – Gửi POST hủy khi còn `20 phút` (`<30p`) vẫn xóa lịch | **PASS** – Chặn hủy sát giờ ở server, bản ghi lịch được bảo vệ |
| 13 | `TC-M7-10_BUG-01` | `GP5` / `BUG-01` (`U3`) | **FAIL** – `username='admin!'` ném lỗi `HTTP 500` khác sai mật khẩu | **PASS** – Trả thông báo chuẩn hóa `"Tên đăng nhập hoặc mật khẩu không đúng."` |
| 14 | `TC-M7-13_BUG-02` | `GP5` / `BUG-02` (`U3`) | **FAIL** – Báo `Too Many Requests`, không nêu thời gian chờ | **PASS** – Báo rõ `"Vui lòng thử lại sau 5 phút (300 giây)."` |
| 15 | `TC-M1-05_BUG-05` | `GP5` / `BUG-05` (`U3`) | **FAIL** – Thiếu `#form-message`, không có câu thông báo lỗi | **PASS** – Hiện rõ `"Vui lòng nhập đầy đủ các trường bắt buộc có dấu *."` |
| 16 | `R2_BUG-16_API_5xx` | `GP5` / `BUG-16` (`R2`) | **FAIL** – `3/12` request (`R2-03, 11, 12`) trả `500`, lộ lỗi SQL | **PASS** – **`0/12` phản hồi `5xx`** (100% trả `400/404`), `0` lộ SQL |
| 17 | `GP6_U4_Localization` | `GP6` / `U4`, Múi giờ | **FAIL** – Mặc định `english`, `UTC`, tên `"An Nguyễn Văn"` | **PASS** – Mặc định `vietnamese`, `Asia/Ho_Chi_Minh`, `"Nguyễn Văn An"` |
| 18 | `GP6_U2_Lighthouse` | `GP6` / `U2, E1` | **FAIL** – `U2 = 81/100` (còn 3 lỗi WCAG) | **PASS** – **`U2 = 100/100`** (`0` lỗi WCAG), Desktop Perf `99/100` (`LCP=1,02s`) |
| 19 | `GP7_Regression_M1-01` | `GP7` / Hồi quy chính | **PASS** – Đặt lịch hợp lệ đi hết 4 bước thành công | **PASS** – Đặt lịch hợp lệ đi hết 4 bước thành công (`0` lỗi hồi quy) |

Hình 5.2 và Hình 5.3 minh họa trực quan giao diện thực tế của `Baseline 2` được chụp tự động trong quá trình chạy bộ kiểm chứng: các rào cản lớn nhất với bệnh nhân Việt Nam (thiếu thông báo lỗi `#form-message`, giao diện tiếng Anh, múi giờ mặc định `UTC`, tên bác sĩ bị đảo ngược và độ tương phản màu thấp) đều đã được khắc phục hoàn chỉnh, đưa điểm tiếp cận Lighthouse `U2` từ `81/100` lên mức tối đa **`100/100`**, tỉ lệ đạt 50 test case Chức năng `F1` từ **`78,0%` lên `100,0%`** (tổng 59 test case từ `74,6%` lên `100,0%`), `F2` về `0`, `F3` đạt `100%`, `R2` và `R3` đều về `0`. *(Lưu ý trung thực khoa học: các chỉ số `U1, U1b, U1c` cần được đo lặp lại với một nhóm 5 người dùng độc lập mới khi triển khai tại phòng khám thực để khẳng định mức tăng tỉ lệ đặt đúng ngoài thực địa).*

![](../../testing/evidence/xac-minh-cai-tien/baseline2_GP5_TC-M1-05.png){width=12.5cm}

Hình 5.2. Giao diện bước 3 trên Baseline 2 sau cải tiến GP5 & GP6: hiển thị rõ thông báo lỗi tiếng Việt trong #form-message, tên bác sĩ đúng thứ tự Nguyễn Văn An và màu tương phản chuẩn WCAG AA (testing/evidence/xac-minh-cai-tien/baseline2_GP5_TC-M1-05.png)

![](../../testing/evidence/xac-minh-cai-tien/baseline2_GP6_step2_timezone.png){width=12.5cm}

Hình 5.3. Giao diện bước 2 trên Baseline 2 sau cải tiến GP6: mặc định ngôn ngữ tiếng Việt và múi giờ Ho Chi Minh (+07:00) (testing/evidence/xac-minh-cai-tien/baseline2_GP6_step2_timezone.png)

## 5.4 Kế hoạch triển khai chuyển giao vào vận hành thực tế tại phòng khám

Dựa trên gói bản vá `Baseline 2` đã được kiểm chứng kỹ thuật, Bảng 5.3 đề xuất lộ trình 4 giai đoạn (6 tuần, nguồn lực 1 lập trình viên PHP + 1 nhân sự QA + quản trị phòng khám nghiệm thu) để chuyển giao an toàn hệ thống vào môi trường sản xuất (*Production*) của phòng khám.

Bảng 5.3. Lộ trình chuyển giao bản cải tiến Baseline 2 vào vận hành thực tế tại phòng khám

| Giai đoạn | Thời gian | Nội dung triển khai | Phụ trách | Tiêu chí nghiệm thu cổng (Exit Gate) |
| --- | --- | --- | --- | --- |
| 0. Cấu hình phòng vệ tức thời | Ngày `1–2` | Bật HTTPS (`Secure` cookie), bật CAPTCHA đăng nhập, đổi mật khẩu mạnh, cấp Bearer Token thay Basic Auth | Quản trị phòng khám | `CL-21` đạt `Secure=True`; `TC-M7-20` đạt |
| 1. Triển khai lõi an toàn dữ liệu & lịch hẹn | Tuần `1–2` | Tích hợp chính thức bản vá `GP1, GP2, GP3` vào nhánh phát hành nội bộ; kiểm toán phân quyền & sao lưu CSDL tự động | Lập trình viên, QA | `F2 = 0`, `F3 = 100%`, `R3 = 0` qua 10 đợt bắn tải đồng thời |
| 2. Chuẩn hóa kiểm tra server & API | Tuần `3–4` | Tích hợp `GP4, GP5`, cấu hình ngưỡng `rate_limit` tách riêng theo API Token cho đối tác tích hợp | Lập trình viên, QA | `R2 = 0/12` lỗi `5xx`; `E2` đạt `100%` HTTP 200 ở mức tải đỉnh |
| 3. Bản địa hóa & Thử nghiệm chấp nhận (UAT) | Tuần `5–6` | Triển khai `GP6`, tổ chức UAT lặp lại với 5 bệnh nhân mới (có người lớn tuổi) và đào tạo lễ tân, bác sĩ | QA, Quản trị, 5 người dùng thử | `U2 = 100/100`, `U4 = Có`, nghiệm thu thực địa `U1b ≥ 4/5`, `SUS ≥ 75` |
| Xuyên suốt & Vận hành | Tuần `1–6`+ | Tích hợp `GP7` (`chay-kiem-chung.py` + `.side`) vào CI/CD trước mọi bản cập nhật; theo dõi log `5xx` và trùng lịch hằng tuần | QA | `19/19` check xanh dưới 90 giây; `0` lỗi hồi quy sau phát hành |

## 5.5 Kết luận chương

Chương 5 đã hoàn tất khâu quan trọng nhất của vòng lặp quản trị chất lượng: không dừng ở việc đề xuất 07 giải pháp trên giấy, nhóm đã phân tách rõ 5 bước của chu trình **CAPA**, trực tiếp xây dựng gói bản vá **`Baseline 2` (`BL-2.0`)** cho `GP1–GP6` và xác minh bằng bộ kiểm thử tự động `GP7`. Kết quả thực nghiệm đối chứng chứng minh **`19/19` phép kiểm chứng chuyển sang ĐẠT (`100%` so với `1/19` trên `Baseline 1`)**, triệt tiêu toàn bộ 16 lỗi đã phát hiện mà không gây lỗi hồi quy, nâng `F1` từ `78,0%` lên `100%`, `F3` từ `68,4%` lên `100%`, `U2` từ `81/100` lên `100/100` và đưa `R2, R3, F2` về `0`.
