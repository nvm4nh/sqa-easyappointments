# Biên bản Thực nghiệm Tái kiểm Baseline 1 và Xác minh Hiệu quả Cải tiến Baseline 2 (16/12/2026)

**Ngày thực hiện:** `16/12/2026`  
**Môi trường:** Docker cục bộ (`sqa-ea`: `php:8.3-apache`, `mysql:8.0`, `mailpit`, `phpmyadmin`), dữ liệu chuẩn hóa `env/seed/seed-data.php`  
**Cấu hình đối chứng:**
- **Baseline 1 (`BL-1.1`):** Bản phát hành gốc `Easy!Appointments 1.6.1` (`env/docker-compose.yml`).
- **Baseline 2 (`BL-2.0`):** Bản gốc `1.6.1` nạp chồng gói bản vá khắc phục chỉ đọc `env/cai-tien/overlay/` qua `env/docker-compose.cai-tien.yml` (`GP1–GP6`).
- **Bộ công cụ thực nghiệm:** `testing/xac-minh-cai-tien/chay-kiem-chung.py` (Playwright Chromium + Python HTTP/MySQL + Lighthouse 12.x), Apache JMeter `5.6.3`, Selenium IDE (`testing/selenium/kiem-chung-cai-tien.side`).

---

## 1. Kết quả Thực nghiệm Làm rõ 03 Vấn đề Nhất quán trên Baseline 1

### 1.1 Xác nhận thực nghiệm phát hiện phân tích tĩnh `SA-10` (CSRF GET `/logout`)
- **Giả thuyết đọc mã (`Logout.php:27-39`):** Phương thức `Logout::index()` hủy phiên bằng `GET /index.php/logout` mà không kiểm tra CSRF token hay nguồn gốc trang gọi.
- **Thực nghiệm 04/12 (`TC-M7-19`):** Thẻ nhúng tài nguyên con `<img src="http://localhost:8888/index.php/logout">` bị trình duyệt chặn gửi cookie do thuộc tính `SameSite=Lax`.
- **Thực nghiệm bổ sung 16/12:** Trang khác nguồn (`http://127.0.0.1:<port>/poc`) thực hiện điều hướng cấp cao nhất (`window.location = "http://localhost:8888/index.php/logout"`). Theo chuẩn trình duyệt, cookie `SameSite=Lax` **được đính kèm** trong điều hướng top-level GET; kết quả phiên quản trị `admin` bị hủy ngay lập tức (minh chứng: `SA-10_csrf_logout_confirmed.png`, `baseline1_recheck_results.json`).
- **Kết luận đồng bộ:** **11/12 phát hiện phân tích tĩnh (`SA-01` đến `SA-11`) đã được xác nhận hoàn toàn bằng thực nghiệm** (`0` bác bỏ; `1` phát hiện `SA-12` thuộc đặc tính bảo trì giữ ở mức nhận xét mã nguồn). Trên `Baseline 2`, yêu cầu cross-site tới `/logout` bị chặn với mã **`HTTP 403`**.

### 1.2 Đối chiếu phạm vi assertion của `TC-M1-05` (Thủ công vs. Tự động hóa)
- **Tách bạch mã kịch bản trong `kiem-chung-cai-tien.side` và Playwright:**
  - `SMK-M1-05` (*Smoke Partial Check*): Chỉ kiểm tra 2 điều kiện kỹ thuật (`#book-appointment-submit` không hiển thị + `#phone-number` có lớp `.is-invalid`) → **Đạt (`PASS`)** trên cả `Baseline 1` và `Baseline 2`.
  - `TC-M1-05-Full` (*Full Specification Check*): Kiểm tra đủ 3 điều kiện của đặc tả test case thủ công, bao gồm vùng `#form-message` hiển thị thông báo chữ bằng tiếng Việt → **Không đạt (`FAIL`)** trên `Baseline 1` (`cond3_form_message_count = 0`, ảnh `TC-M1-05_baseline1_before.png`), và **Đạt (`PASS`)** trên `Baseline 2` (`"Vui lòng nhập đầy đủ các trường bắt buộc có dấu *."`, ảnh `baseline2_GP5_TC-M1-05.png`).

### 1.3 Thực nghiệm JMeter `5.6.3` làm rõ hiện tượng `HTTP 429` ở chỉ số `E2`
- **Truy vết mã nguồn:** `EA_Controller.php:93` gọi `rate_limit($this->input->ip_address(), 100, 120)` (`rate_limit_helper.php:28-76`), giới hạn cứng **100 request / 120 giây / 1 IP**. Bộ đếm dùng file cache không khóa nguyên tử (`get` rồi `save($requests + 1)`), gây tranh chấp ghi (race condition) khi 20 luồng đến đồng thời và trả `HTTP 429` tức thì (`exit()` ở dòng 75 sau `~10–22 ms`) khi chạm ngưỡng 100.
- **Loạt A – 3 đợt × 200 request liên tiếp từ 1 IP (`jmeter_seriesA_200req_run1..3.jtl`):**
  - Đợt 1: `100` request `HTTP 200` (`mean = 1192,5 ms`, `p90 = 1747,5 ms` do chi phí băm `bcrypt cost=12` của Basic Auth dưới tải cao) + `100` request `HTTP 429` (`mean = 22,0 ms`, `p90 = 37,2 ms`). Nếu gộp chung toàn bộ 200 mẫu, các phản hồi từ chối sớm `429` kéo lệch phân vị chung xuống thấp giả tạo.
  - Đợt 2 & 3 (trong cùng cửa sổ 120 giây): `200/200` (`100%`) trả `HTTP 429` (`p90 = 12,0 ms`).
- **Loạt B – 3 đợt × 80 request (20 người dùng đồng thời × 4 vòng lặp, cách cửa sổ rate-limit, `jmeter_seriesB_80req_clean_run1..3.jtl`):**
  - Đợt 1: `80/80` (`100%`) `HTTP 200`, `0%` lỗi, `mean = 528,1 ms`, **`p90 = 936,1 ms`** (`≤ 1000 ms`).
  - Đợt 2: `80/80` (`100%`) `HTTP 200`, `0%` lỗi, `mean = 507,1 ms`, **`p90 = 880,7 ms`** (`≤ 1000 ms`).
  - Đợt 3: `80/80` (`100%`) `HTTP 200`, `0%` lỗi, `mean = 520,5 ms`, **`p90 = 917,1 ms`** (`≤ 1000 ms`).

---

## 2. Bảng Đối chiếu Thực nghiệm Trước và Sau Cải tiến (`Baseline 1` vs. `Baseline 2`)

Nguồn dữ liệu gốc: `capa_verification_baseline1.json` (`1/19` đạt) và `capa_verification_baseline2.json` (`19/19` đạt – `100%`).

| STT | Mã kiểm chứng | Giải pháp & Lỗi/Chỉ số mục tiêu | Kết quả trên Baseline 1 (`v1.6.1` gốc) | Kết quả trên Baseline 2 (`BL-2.0` cải tiến) | Kết luận |
| --- | --- | --- | --- | --- | --- |
| 1 | `TC-M6-03_BUG-11` | `GP1` / `BUG-11` (Critical), `F2` | **FAIL** – Hồ sơ `bn1` bị ghi đè thành `Kẻ Mạo\|Danh\|0999888777` | **PASS** – Hồ sơ `bn1` giữ nguyên `Một\|Bệnh nhân\|0900000001` | Đã triệt tiêu lỗi Critical |
| 2 | `TC-M6-02_BUG-10` | `GP1` / `BUG-10` (Major) | **FAIL** – `HTTP 200`, hồ sơ `bn2` bị gộp/ghi đè theo email | **PASS** – `HTTP 400`, chặn ghi đè hồ sơ bệnh nhân khác | Đã khắc phục |
| 3 | `TC-M8-05_BUG-13` | `GP2` / `BUG-13` (Major) | **FAIL** – `POST /api/v1/appointments` trùng giờ BS. An trả `HTTP 201` | **PASS** – Trả `HTTP 409 Conflict`, từ chối tạo lịch trùng | Đã khắc phục |
| 4 | `TC-M1-07_BUG-06` | `GP2` / `BUG-06` (Major) | **FAIL** – Cùng bệnh nhân `bn3` đặt được 2 lịch chồng giờ (`count=2`) | **PASS** – `HTTP 409`, chặn cùng bệnh nhân đặt chồng giờ (`count=1`) | Đã khắc phục |
| 5 | `R3_BUG-15_Concurrency` | `GP2` / `BUG-15` (Major), `R3` | **FAIL** – `6` cặp lịch trùng (cả 3/3 request đồng thời đều lọt ở 3 khung giờ) | **PASS** – `0` cặp lịch trùng (mỗi đợt đúng `1 × HTTP 200`, `2 × HTTP 409`) | `R3` đạt ngưỡng `0` |
| 6 | `TC-M7-14_BUG-08` | `GP3` / `BUG-08` (Major), `F3` | **FAIL** – Đổi sang IP thứ hai đăng nhập đúng `bs.an` trả `200 success:true` | **PASS** – Khóa theo cả `username` & `IP`, IP thứ hai bị chặn `HTTP 429` | Đã khắc phục |
| 7 | `TC-M7-18_BUG-09` | `GP3` / `BUG-09` (Major), `F3` | **FAIL** – 6 lần sai Basic Auth API trả toàn `[401..401]`, không khóa | **PASS** – Lần thứ 6 bị khóa trả `[401, 401, 401, 401, 401, 429]` | Đã khắc phục |
| 8 | `TC-M7-16_BUG-03` | `GP3` / `BUG-03` (Major), `F3` | **FAIL** – Không có `is_active` và không có nút khóa tài khoản trên UI | **PASS** – Có cột `is_active`, nút Khóa/Mở khóa trên UI, chặn đăng nhập | Đã khắc phục |
| 9 | `TC-M7-17_BUG-04` | `GP3` / `BUG-04` (Major), `F3` | **FAIL** – Tạo tài khoản `username='le tan'` (có khoảng trắng) trả `HTTP 201` | **PASS** – Từ chối định dạng sai với `HTTP 400 Bad Request` | Đã khắc phục |
| 10 | `TC-M8-04_BUG-12` | `GP4` / `BUG-12` (Minor) | **FAIL** – `POST /api/v1/customers` với `phone='abc'` trả `HTTP 201` | **PASS** – Kiểm tra regex SĐT phía server, trả `HTTP 400` | Đã khắc phục |
| 11 | `TC-M2-03_BUG-07` | `GP4` / `BUG-07` (Minor) | **FAIL** – Lý do hủy chỉ gồm 3 dấu cách `'   '` vẫn xóa mất lịch trong CSDL | **PASS** – `trim()` chặn lý do rỗng cả client & server, lịch được giữ nguyên | Đã khắc phục |
| 12 | `TC-M2-04_BUG-14` | `GP4` / `BUG-14` (Minor) | **FAIL** – Gửi POST hủy lịch khi còn 20 phút (`< 30 phút`) vẫn xóa được lịch | **PASS** – Chặn hủy sát giờ (`< 30 phút`) ở `Booking_cancellation.php` | Đã khắc phục |
| 13 | `TC-M7-10_BUG-01` | `GP5` / `BUG-01` (Minor), `U3` | **FAIL** – `username='admin!'` trả `HTTP 500` với thông báo kỹ thuật mơ hồ | **PASS** – Trả thông báo chuẩn hóa không tiết lộ lỗi nội bộ | Đã khắc phục |
| 14 | `TC-M7-13_BUG-02` | `GP5` / `BUG-02` (Minor), `U3` | **FAIL** – Thông báo `Too Many Requests` không nêu thời gian chờ mở khóa | **PASS** – Nêu rõ `"Vui lòng thử lại sau 5 phút (300 giây)."` | `U3` đạt |
| 15 | `TC-M1-05_BUG-05` | `GP5` / `BUG-05` (Minor), `U3` | **FAIL** – Bỏ trống SĐT chỉ tô viền đỏ, vùng `#form-message` rỗng | **PASS** – Hiển thị rõ `"Vui lòng nhập đầy đủ các trường bắt buộc có dấu *."` | `U3` đạt |
| 16 | `R2_BUG-16_API_5xx` | `GP5` / `BUG-16` (Minor), `R2` | **FAIL** – `3/12` request (`R2-03, 11, 12`) trả `HTTP 500`, `R2-12` lộ lỗi SQL | **PASS** – `0/12` phản hồi `5xx` (100% trả `400/404`), `0` lộ SQL | `R2` đạt ngưỡng `0` |
| 17 | `GP6_U4_Localization` | `GP6` / `U4`, Múi giờ, Họ Tên | **FAIL** – Mặc định `english`, `UTC`, hiển thị `An Nguyễn Văn` | **PASS** – Mặc định `vietnamese`, `Asia/Ho_Chi_Minh (+07:00)`, `Nguyễn Văn An` | `U4` đạt |
| 18 | `GP6_U2_Lighthouse` | `GP6` / `U2`, `E1` | **FAIL** – `U2 = 81/100` (còn 3 lỗi `color-contrast`, `meta-viewport`, `landmark-one-main`) | **PASS** – **`U2 = 100/100`** (`0` lỗi WCAG), Performance Desktop `99/100` (`LCP = 1,02s`) | Vượt xa ngưỡng `80` |
| 19 | `GP7_Regression_TC-M1-01` | `GP7` / Kiểm thử hồi quy | **PASS** – Đặt lịch hợp lệ đi trọn 4 bước thành công | **PASS** – Đặt lịch hợp lệ đi trọn 4 bước thành công, không lỗi hồi quy | Hồi quy an toàn |
