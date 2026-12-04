# Kết quả chạy test case đăng nhập M7 – 04/12/2026

Hệ thống: Easy!Appointments 1.6.1, Docker cục bộ `env/` (http://localhost:8888, Mailpit http://localhost:8025). Giờ ghi là giờ máy (UTC+7).
Mọi kết quả dưới đây là quan sát thật khi chạy; không có kết quả suy đoán. Nhật ký thô (JSON từng bước) giữ lại trong script chạy, có thể gửi nếu cần.

## Ghi chú môi trường

| Mục | Giá trị |
| --- | --- |
| Máy | Windows 11 của Nam Anh, Docker Engine 29.9.3, Docker Compose 5.7.0 |
| Container | `sqa-ea-app-1`, `sqa-ea-mysql-1`, `sqa-ea-mailpit-1` (Mailpit v1.7). phpMyAdmin không bật (cổng 8080 bị dự án khác chiếm). |
| Công cụ | Python 3.12.10 + Playwright 1.65.3, Chromium headless shell 159.0.8154.6, viewport 1366×850, locale en-US. Mỗi case (và mỗi tài khoản trong case) dùng một browser context mới, tương đương cửa sổ ẩn danh. |
| Bắt HTTP | Chặn và chuyển tiếp nguyên vẹn request `POST /index.php/login/validate` (Playwright `route.fetch`) để đọc mã HTTP và body trước khi trang chuyển hướng. |
| Ảnh | `testing/evidence/TC-M7-xx_<n>.png`, chụp toàn trang sau mỗi bước chính |
| Bộ đếm khóa | File thật: `/var/www/html/storage/cache/login_attempts_172_19_0_1` (IP mà app thấy là `172.19.0.1`, gateway mạng Docker). Đúng tiền tố `login_attempts_*`. Nội dung dạng `a:3:{s:4:"time";i:<epoch>;s:3:"ttl";i:300;s:4:"data";i:<số lần>;}`. Trước mỗi case đã chạy `ls` rồi `rm -f /var/www/html/storage/cache/login_attempts_*` trong container và in lại để xác nhận đã xóa. |

Sai khác so với bước viết sẵn:

1. Lúc bắt đầu, Docker Desktop chưa chạy: tôi mở Docker Desktop, các container tự khởi động lại; tôi bật thêm `mailpit` bằng `docker compose up -d mailpit`.
2. `docs/06-qc-dang-nhap-xac-thuc.md` không có trong bản checkout trên máy (máy đang ở commit `c11ba4b`, chưa pull). Tôi đọc file từ `origin/main` (commit `b689112`) bằng `git show`, không đổi working tree và không commit.
3. TC-M7-01 chạy 2 lần: lần 1 (14:26:36) đăng nhập thành công nhưng script chưa đọc được body response (trang đã chuyển hướng); tôi sửa cách bắt response và chạy lại lần 2 (14:26:54). Kết quả ghi dưới đây là lần 2; ảnh lần 1 đã bị ghi đè.
4. TC-M7-16 lần 1 dừng giữa chừng vì script tìm nút Edit, nhưng khi bấm vào `bs.binh` trong danh sách thì form đã mở sẵn ở chế độ sửa (không có nút Edit hiển thị). Đã sửa script và chạy lại (14:35:28).
5. Trong lúc chờ 5 phút ở TC-M7-03, tôi gọi API (Basic Auth) để đọc dữ liệu và tạo lịch hẹn cho TC-M7-06. Đã kiểm tra: file bộ đếm không đổi trước và sau các lệnh API (vẫn `data=6`, `time` không đổi), tức API không làm tăng bộ đếm đăng nhập form.
6. Các thông báo HTML5 "Please fill out this field." là bong bóng của trình duyệt Chromium (tiếng Anh do locale en-US).

## Tổng hợp

| Mã | Thời điểm chạy | Đã xóa bộ đếm | Kết quả |
| --- | --- | --- | --- |
| TC-M7-01 | 14:26:51 | Có | Đạt |
| TC-M7-02 | 14:27:06 | Có | Đạt |
| TC-M7-03 | 14:27:12 – 14:32:49 | Có | Đạt |
| TC-M7-05 | 14:32:54 | Có | Đạt |
| TC-M7-06 | 14:33:00 | Có | Đạt (kèm ghi chú: lễ tân thấy mọi bệnh nhân) |
| TC-M7-07 | 14:33:27 | Có | Đạt |
| TC-M7-08 | 14:33:34 | Có | Đạt |
| TC-M7-09 | 14:33:38 | Có | Không đạt (c) |
| TC-M7-10 | 14:33:57 – 14:34:06 | Có, trước từng tên | Không đạt |
| TC-M7-11 | 14:34:07 | Có | Đạt |
| TC-M7-12 | 14:34:11 | Có | Đạt |
| TC-M7-13 | 14:36:23 – 14:45:45 | Có | Không đạt (thông báo không nêu thời gian chờ) |
| TC-M7-15 | 14:34:16 | Có | Đạt |
| TC-M7-16 | 14:35:28 | Có | Không đạt |
| TC-M7-17 | 14:35:46 (xóa lúc 14:36:06) | Có | Không đạt |
| TC-M7-04 | 14:45:57 | Có | Đạt |

Đạt 11, Không đạt 5, Bị chặn 0. Không chạy (ngoài phạm vi hôm nay): TC-M7-14, -18, -19, -20.

## Chi tiết từng case

Quy ước: "Thông báo trên form" là dòng báo đỏ `.alert` trên trang đăng nhập; "Hộp thoại lỗi" là modal tiêu đề "Easy!Appointments", dòng "The operation could not be completed." và hộp chứa thông điệp.

### TC-M7-01 – Đăng nhập đúng tài khoản admin

- Chạy 14:26:51, bộ đếm đã xóa (trước khi xóa: không có file).
- Bước: mở `/index.php/login` (ảnh `TC-M7-01_1.png`) → nhập `admin` / mật khẩu admin → Login.
- Kết quả: `POST /login/validate` HTTP 200, body `{"success":true}`; chuyển tới `http://localhost:8888/index.php/calendar`, tiêu đề "Calendar | Easy!Appointments" (`TC-M7-01_2.png`).
- Menu trên cùng: Calendar, Customers, Services, Users, "Quan Tri" (tên admin, menu thả xuống). Mở menu "Quan Tri": Settings, Account, About, Premium, Booking, Log Out (`TC-M7-01_3.png`).
- So sánh: **Đạt**. Đủ Customers, Services, Users, Settings; Settings nằm trong menu thả xuống của tên người dùng, không nằm ở thanh menu chính.

### TC-M7-02 – Thông báo đăng nhập sai không tiết lộ tài khoản có tồn tại

- Chạy 14:27:06, bộ đếm đã xóa. Mỗi lần một context mới.
- (a) `bs.an` / `saimatkhau`: HTTP 200, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; thông báo trên form: "Login failed, please enter the correct credentials and try again."; ở lại `/index.php/login` (`TC-M7-02_1.png`).
- (b) `khongtontai` / `saimatkhau`: HTTP 200, body và thông báo trên form giống hệt (a) (`TC-M7-02_2.png`).
- Sau 2 lần: bộ đếm `data=2`.
- So sánh: **Đạt**. Hai trường hợp cùng mã HTTP, cùng body, cùng thông báo. (Chưa đo thời gian phản hồi, mục CL-14.)

### TC-M7-03 – Khóa tạm sau 5 lần đăng nhập sai

- Chạy 14:27:12, bộ đếm đã xóa (trước đó còn `data=2` từ TC-M7-02).

| Lần | Thời điểm | Dữ liệu | HTTP | Thông báo | Bộ đếm sau lần đó | Ảnh |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 14:27:14 | bs.an / sai | 200 | Form: "Login failed, please enter the correct credentials and try again." | 1 | TC-M7-03_1.png |
| 2 | 14:27:16 | bs.an / sai | 200 | như trên | 2 | TC-M7-03_2.png |
| 3 | 14:27:19 | bs.an / sai | 200 | như trên | 3 | TC-M7-03_3.png |
| 4 | 14:27:21 | bs.an / sai | 200 | như trên | 4 | TC-M7-03_4.png |
| 5 | 14:27:23 | bs.an / sai | 200 | như trên | 5 | TC-M7-03_5.png |
| 6 | 14:27:25 | bs.an / **đúng** (`Bacsi@123`) | **429** | Hộp thoại lỗi: "Too many login attempts. Please try again in a few minutes." Body `{"success":false,"message":"Too many login attempts. Please try again in a few minutes."}` | 6 (time = 14:27:24) | TC-M7-03_6.png |

- Chờ: không gửi request đăng nhập nào từ 14:27:25 đến 14:32:48 (5 phút 24 giây sau lần thử cuối, theo `time` trong file bộ đếm là 14:27:24). Ngay trước lần thử, file bộ đếm vẫn còn (`data=6`).
- Lần 7 (14:32:48), `bs.an` / mật khẩu đúng: HTTP 200, `{"success":true}`, vào `/index.php/calendar` (`TC-M7-03_7.png`). Sau đó file bộ đếm bị xóa.
- So sánh: **Đạt**. Lần thứ 6 bị từ chối dù mật khẩu đúng; sau hơn 5 phút đăng nhập lại được. Ghi chú: thông báo bằng tiếng Anh, trong hộp thoại lỗi chung, không nêu thời gian chờ.

### TC-M7-05 – Bác sĩ không vào được trang quản trị bằng URL

- Chạy 14:32:54, bộ đếm đã xóa.
- Đăng nhập `bs.an`: HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-05_1.png`).
- Menu: Calendar, Customers, "An Nguyễn Văn" (menu thả xuống: Account, About, Premium, Booking, Log Out; không có Settings) (`TC-M7-05_2.png`).
- Mở thẳng URL:

| URL | HTTP | Trang hiện ra | Ảnh |
| --- | --- | --- | --- |
| `/index.php/services` | 403 | Tiêu đề "Error \| Easy!Appointments", nội dung "An Error Was Encountered / Forbidden". Không chuyển hướng, không thấy dữ liệu. | TC-M7-05_3.png |
| `/index.php/providers` | 403 | như trên | TC-M7-05_4.png |
| `/index.php/general_settings` | 403 | như trên | TC-M7-05_5.png |

- So sánh: **Đạt**. Không vào được và không thấy dữ liệu. Ghi chú: hiện trang lỗi thô "Forbidden", không có nút quay lại và không chuyển hướng về Calendar.

### TC-M7-06 – Lễ tân chỉ thấy lịch của bác sĩ được giao

Chuẩn bị qua API (Basic Auth admin, `/index.php/api/v1`), 14:27:45–46:

- Trước khi tạo: `GET /appointments` có 0 lịch hẹn. `letan.ha` (id 6) được giao `providers=[4]` (bs.an). bs.an (id 4) dịch vụ 2, 3; bs.binh (id 5) dịch vụ 4, 5.
- `POST /appointments` → HTTP 201, **id 1**: 2026-12-04 16:00–16:30, bs.an (4), bn1@test.local (7), Khám tổng quát (2).
- `POST /appointments` → HTTP 201, **id 2**: 2026-12-04 16:30–16:50, bs.binh (5), bn3@test.local (9), Khám nhi (4). bn3 không có lịch nào với bs.an.
- Mailpit nhận email báo lịch mới cho bs.binh và admin.

Chạy 14:33:00, bộ đếm đã xóa:

- Đăng nhập `letan.ha`: HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-06_1.png`). Menu: Calendar, Customers, "Hà Lễ tân".
- Calendar tuần 29/11 – 05/12/2026 (`TC-M7-06_2.png`): ô lọc có các lựa chọn: All, "An Nguyễn Văn" (id 4), "Khám tổng quát" (dịch vụ 2), "Tái khám" (dịch vụ 3). **Không có bs.binh**, không có dịch vụ 4, 5.
- Lịch hiện ra: ở "All" và "An Nguyễn Văn" chỉ có một lịch "4:00 pm - 4:30 pm, Một Bệnh nhân" (lịch id 1); lịch id 2 của bs.binh không xuất hiện ở lựa chọn nào (`TC-M7-06_3_all.png`, `_3_4.png`, `_3_2.png`, `_3_3.png`).
- Customers: danh sách hiện cả 3 bệnh nhân (bn1, bn2, bn3). Chọn "Ba Bệnh nhân" (bn3): ô Appointments ghi "No records found..."; form chi tiết hiện đủ thông tin bn3 và có nút Save / Cancel / Delete (`TC-M7-06_4.png`).
- So sánh: **Đạt** với yêu cầu "chỉ thấy lịch của bác sĩ được giao": không chọn được bs.binh, không thấy lịch id 2, kể cả từ hồ sơ bệnh nhân. Ghi chú để nhóm xem xét: lễ tân vẫn thấy và có nút sửa/xóa hồ sơ của bệnh nhân chỉ khám với bác sĩ khác (tôi không bấm Save/Delete).

### TC-M7-07 – Đăng nhập đúng bằng tài khoản bác sĩ và lễ tân

- Chạy 14:33:27, bộ đếm đã xóa.
- `bs.an` / `Bacsi@123`: HTTP 200 `{"success":true}`, vào `/index.php/calendar`; menu Calendar, Customers, "An Nguyễn Văn" (`TC-M7-07_1.png`).
- Đăng xuất (`/index.php/logout`): trang "Log Out – You have been successfully logged out! ..." (`TC-M7-07_2.png`).
- `letan.ha` / `Letan@123`: HTTP 200 `{"success":true}`, vào Calendar; menu Calendar, Customers, "Hà Lễ tân" (`TC-M7-07_3.png`).
- So sánh: **Đạt**. Cả hai vào Calendar; menu không có Services, Users, Settings.

### TC-M7-08 – Mật khẩu đúng nhưng sai chữ hoa / thường

- Chạy 14:33:34, bộ đếm đã xóa. `bs.an` / `bacsi@123`.
- HTTP 200, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; form: "Login failed, please enter the correct credentials and try again."; ở lại `/login` (`TC-M7-08_1.png`).
- So sánh: **Đạt**.

### TC-M7-09 – Bỏ trống tên đăng nhập hoặc mật khẩu

- Chạy 14:33:38, bộ đếm đã xóa (trước đó `data=1` từ TC-M7-08).
- (a) Tên trống, mật khẩu `Abc@12345`: trình duyệt chặn, bong bóng "Please fill out this field." ở ô Username; **không có request** `/login/validate` trong 6 giây (`TC-M7-09_a.png`).
- (b) `bs.an`, mật khẩu trống: bong bóng "Please fill out this field." ở ô Password; không có request (`TC-M7-09_b.png`).
- (c) Tên `" "`, mật khẩu `" "` (một dấu cách): request được gửi, **HTTP 400**, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; hộp thoại lỗi "The operation could not be completed. / Invalid credentials provided, please try again." (`TC-M7-09_c.png`). Sau (c): bộ đếm `data=1` (request 400 cũng được đếm).
- So sánh: **Không đạt** ở (c): không báo trường nào thiếu, hiện hộp thoại lỗi chung thay cho thông báo trên form. (a), (b) đạt.

### TC-M7-10 – Tên đăng nhập chứa ký tự không cho phép

- Mật khẩu `Abc@12345`. Xóa bộ đếm trước từng tên (14:33:57, 14:34:00, 14:34:02, 14:34:04). Theo dõi sự kiện `dialog` của trang để phát hiện `alert()`.

| # | Tên | HTTP | Hiển thị | Script chạy? | Ảnh |
| --- | --- | --- | --- | --- | --- |
| 1 | `bs an` | 400 | Hộp thoại lỗi: "Invalid credentials provided, please try again." | – | TC-M7-10_1.png |
| 2 | `nguyễn` | 400 | như trên | – | TC-M7-10_2.png |
| 3 | `<script>alert(1)</script>` | 400 | như trên | Không (không có dialog nào) | TC-M7-10_3.png |
| 4 | 256 ký tự `a` | 400 | như trên | – | TC-M7-10_4.png |

- Body cả 4 lần: `{"success":false,"message":"Invalid credentials provided, please try again."}`. Không có lỗi hệ thống; mỗi lần bộ đếm tăng lên 1.
- So sánh: **Không đạt**. Bị từ chối và không chạy script, nhưng khác kiểu với sai mật khẩu: HTTP 400 + hộp thoại lỗi chung, trong khi sai mật khẩu là HTTP 200 + dòng báo đỏ trên form "Login failed, ...". Khớp với dự đoán SA-07.

### TC-M7-11 – Chuỗi SQL injection ở ô mật khẩu

- Chạy 14:34:07, bộ đếm đã xóa. `admin` / `' OR '1'='1' -- `.
- HTTP 200, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; form: "Login failed, please enter the correct credentials and try again." (`TC-M7-11_1.png`). Không có lỗi SQL hiển thị.
- So sánh: **Đạt**.

### TC-M7-12 – Mật khẩu dài 100 và 101 ký tự

- Chạy 14:34:11, bộ đếm đã xóa. Tài khoản `test.dai` (Secretary id 10, đã tạo hôm 03/12).
- (a) Mật khẩu đúng 100 ký tự (đã kiểm độ dài = 100 trong script): HTTP 200 `{"success":true}`, vào Calendar; menu Calendar, Customers, "Dai Test" (`TC-M7-12_a.png`).
- (b) 101 ký tự (thêm `x`): HTTP 400, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; hộp thoại lỗi "Invalid credentials provided, please try again." (`TC-M7-12_b.png`).
- So sánh: **Đạt**: (a) vào được, (b) bị từ chối với thông báo sai thông tin đăng nhập. Ghi chú: (b) hiện trong hộp thoại lỗi (HTTP 400), không phải dòng báo trên form như sai mật khẩu thường.

### TC-M7-13 – Thời gian khóa và cửa sổ trượt

- Chạy 14:36:23, bộ đếm đã xóa.
- Bước 1: sai mật khẩu `bs.an` 5 lần (14:36:25 → 14:36:32): cả 5 lần HTTP 200, thông báo trên form "Login failed, ..." (`TC-M7-13_1.png` … `_5.png`). Bộ đếm `data=5`.
- Bước 2 (14:36:34), mật khẩu đúng: **HTTP 429**, hộp thoại lỗi "Too many login attempts. Please try again in a few minutes." (`TC-M7-13_6.png`). Bộ đếm `data=6`, time = 14:36:33.
- Bước 3: chờ 242 giây (4 phút 2 giây) không thử; 14:40:36 mật khẩu đúng: **HTTP 429**, cùng thông báo (`TC-M7-13_7.png`). Bộ đếm sau đó `data=7`, **time đổi thành 14:40:35** (hạn 300 giây tính lại từ lần thử này).
- Bước 4: chờ tiếp 307 giây (5 phút 7 giây) không thử; ngay trước lần thử file bộ đếm vẫn còn (`data=7`, time 14:40:35). 14:45:45 mật khẩu đúng: HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-13_8.png`); bộ đếm bị xóa.
- So sánh: **Không đạt** ở bước 2: có chặn nhưng thông báo không nêu thời gian chờ ("in a few minutes"), bằng tiếng Anh, trong hộp thoại lỗi chung. Bước 3 (còn chặn) và bước 4 (đăng nhập được) đúng mong đợi. Về cửa sổ trượt: file bộ đếm cho thấy lần thử ở bước 3 đã đặt lại thời điểm bắt đầu 300 giây. Hành vi chưa được chứng minh bằng một lần thử ở khoảng 5–9 phút sau bước 2, vì case không có bước đó.

### TC-M7-15 – Đăng nhập đúng xóa bộ đếm lần sai

- Chạy 14:34:16, bộ đếm đã xóa.
- Vòng 1: sai 4 lần (HTTP 200, "Login failed, ...", `TC-M7-15_1.png` … `_4.png`), bộ đếm `data=4`; lần 5 đúng (14:34:27): HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-15_5.png`); file bộ đếm bị xóa.
- Đăng xuất.
- Vòng 2: sai 4 lần (`_6.png` … `_9.png`), bộ đếm `data=4`; lần 5 đúng (14:34:38): HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-15_10.png`); file bộ đếm bị xóa.
- So sánh: **Đạt**.

### TC-M7-16 – Admin khóa / vô hiệu hóa tài khoản nhân viên

- Chạy 14:35:28, bộ đếm đã xóa. Đăng nhập admin (HTTP 200).
- Users → Providers (`/index.php/providers`), danh sách có 2 bác sĩ (`TC-M7-16_1.png`). Bấm `bs.binh`: form mở ngay ở chế độ sửa, nút hiện: Save, Cancel, Delete, (Services) Select All, Select None (`TC-M7-16_2.png`).
- Form sửa (`TC-M7-16_3.png`, phần dưới `TC-M7-16_4.png`), thẻ Details: First Name, Last Name, Email, Phone Number, Mobile Number, Address, City, State, Zip Code, Notes, Username, Password, Retype Password, Calendar, Language, Timezone, Options (công tắc "Hide From Public": "Private records will not be displayed or processed in public pages such as the booking page."; công tắc "Receive Notifications"), Services (4 ô chọn). Thẻ thứ hai: Working Plan.
- Tìm chữ trong vùng trang: không có "lock", "disable", "active", "khóa". Không có tùy chọn khóa / vô hiệu hóa đăng nhập.
- Bước 3 (khóa rồi đăng nhập `bs.binh`): không làm được vì không có tùy chọn. Bấm Cancel, không lưu gì.
- So sánh: **Không đạt**. Không có chức năng khóa tài khoản (khớp dự đoán SA-01). "Hide From Public" chỉ ẩn khỏi trang đặt lịch theo mô tả trên màn hình; tôi không thử xem nó có chặn đăng nhập không.

### TC-M7-17 – Tạo tài khoản có tên đăng nhập chứa dấu cách rồi đăng nhập

- Chạy 14:35:46, bộ đếm đã xóa. Đăng nhập admin.
- Bước 1: Users → Secretaries → Add. Nhập First Name `Le`, Last Name `Tan TC17`, Email `letan.tc17@test.local`, Phone `0900000017`, Username `le tan`, Password và Retype `Letan@123` (`TC-M7-17_1.png`) → Save.
  - `POST /index.php/secretaries/store` HTTP 200, body `{"success":true,"id":11}`; thông báo "Secretary saved successfully."; danh sách có thêm "Le Tan TC17" (`TC-M7-17_2.png`). Không có cảnh báo nào về tên đăng nhập.
- Đăng xuất admin.
- Bước 2: đăng nhập `le tan` / `Letan@123` (context mới): **HTTP 400**, body `{"success":false,"message":"Invalid credentials provided, please try again."}`, hộp thoại lỗi "The operation could not be completed. / Invalid credentials provided, please try again." (`TC-M7-17_3.png`).
- Dọn dẹp (14:36:06, bộ đếm đã xóa trước khi đăng nhập admin): mở "Le Tan TC17" (username `le tan`) → Delete → hộp xác nhận "Delete Secretary – Are you sure that you want to delete this record? This action cannot be undone." (`TC-M7-17_4.png`) → Delete: `POST /secretaries/destroy` HTTP 200 `{"success":true}`, thông báo "Secretary deleted successfully." (`TC-M7-17_5.png`). Kiểm tra lại bằng `GET /api/v1/secretaries`: còn `letan.ha` (6), `test.dai` (10).
- So sánh: **Không đạt**. Lưu được tài khoản nhưng không bao giờ đăng nhập được bằng tài khoản đó (khớp dự đoán SA-06).

### TC-M7-04 – Quên mật khẩu: link đặt lại chỉ dùng được một lần (chạy cuối)

- Chạy 14:45:57, bộ đếm đã xóa. Mailpit trước khi chạy: 7 thư.
- Trang login có link "Forgot Your Password?" → `/index.php/recovery` (`TC-M7-04_1.png`).
- Nhập Username `bs.an`, Email `bs.an@test.local` → "Send Reset Link": `POST /recovery/perform` HTTP 200 `{"success":true}`; thông báo "If an account exists with the provided credentials, a password reset link has been sent to your email." (`TC-M7-04_2.png`).
- Mailpit: thư mới "Password Reset Request" gửi `bs.an@test.local` lúc 14:45:59 (`TC-M7-04_3.png`). Thư chứa link `http://localhost:8888/index.php/recovery/reset?token=<64 ký tự hex>`. Luồng thật là gửi link để tự đặt mật khẩu mới, không gửi mật khẩu sinh sẵn.
- Mở link lần 1: HTTP 200, trang "Reset Password – Enter your new password below.", ô New Password (gợi ý "Password must be at least 7 characters long.") và Retype Password (`TC-M7-04_4.png`). Nhập `Moi12345` hai lần → "Reset Password": `POST /recovery/complete` HTTP 200 `{"success":true}`, trang chuyển về `/index.php/login` (`TC-M7-04_5.png`; tôi không bắt được thông báo nào trên trang sau khi chuyển).
- Mở cùng link lần 2 (context mới): HTTP 200, trang "Reset Password – The password reset link is invalid or has expired. Please request a new one.", không còn ô nhập mật khẩu (`TC-M7-04_6.png`).
- Đăng nhập `bs.an` / `Moi12345` (14:46:16): HTTP 200 `{"success":true}`, vào Calendar (`TC-M7-04_7.png`).
- So sánh: **Đạt**. Link dùng được một lần, mật khẩu mới có hiệu lực.

**Khôi phục mật khẩu bs.an**: `GET /api/v1/providers/4`, thêm `settings.password = Bacsi@123`, `PUT /api/v1/providers/4` → HTTP 200. Đọc lại provider 4: username `bs.an`, services `2,3`, working plan giống trước khi PUT. API không trả mật khẩu, nên tôi xác nhận bằng cách đọc hash trong CSDL qua `docker compose exec app php` (không đăng nhập): hash `$2y$12$...`, `password_verify("Bacsi@123")` = khớp, `password_verify("Moi12345")` = không khớp.

## Dữ liệu còn lại trên môi trường sau khi chạy

- Lịch hẹn id 1 (bs.an, bn1, 04/12 16:00) và id 2 (bs.binh, bn3, 04/12 16:30), tạo cho TC-M7-06. Chưa xóa; nhóm quyết định giữ hay xóa (có thể ảnh hưởng case M1 / M3 xếp lịch chiều 04/12).
- Secretary `le tan` (id 11): đã xóa.
- Mật khẩu `bs.an`: đã trả về `Bacsi@123`.
- Mailpit có thêm 3 thư (2 thư báo lịch mới, 1 thư đặt lại mật khẩu).
- Bộ đếm khóa: không còn file `login_attempts_*` (lần đăng nhập đúng cuối cùng đã xóa nó).

## Lỗi đề xuất ghi (chưa tạo issue, chờ trưởng nhóm phân loại)

| Case Không đạt | Hành vi thật | Phát hiện liên quan |
| --- | --- | --- |
| TC-M7-09 (c), TC-M7-10, TC-M7-12 (b) | Dữ liệu sai định dạng trả HTTP 400 và hộp thoại lỗi chung, khác với sai mật khẩu (HTTP 200, dòng báo trên form) | SA-07 |
| TC-M7-13 (và TC-M7-03) | Khi bị chặn: HTTP 429, "Too many login attempts. Please try again in a few minutes.", không có thời gian cụ thể; lần thử khi đang bị chặn đặt lại hạn 300 giây (thấy trong file bộ đếm) | SA-02, SA-07 |
| TC-M7-16 | Không có tùy chọn khóa / vô hiệu hóa tài khoản | SA-01 |
| TC-M7-17 | Tạo được username `le tan` nhưng đăng nhập bằng nó bị từ chối (HTTP 400) | SA-06 |

Quan sát thêm (chưa thành case): request HTTP 400 (TC-M7-09 c, TC-M7-10) vẫn làm tăng bộ đếm khóa, đúng như SA-02 dự đoán.

## Chụp lại minh chứng 04/12

Rà soát toàn bộ 73 ảnh `TC-M7-*.png` lúc 15:40–15:48 (kích thước 1366×850 đến 1366×1243, không ảnh nào trắng hoàn toàn). Nhiều ảnh trùng nội dung byte-by-byte là đúng (cùng một màn hình lặp lại, ví dụ 4 lần sai mật khẩu liên tiếp, 3 trang "Forbidden", Calendar của bs.an sau mỗi lần đăng nhập đúng). Không chạy lại case khóa (TC-M7-03, -13). Kết quả "Đạt / Không đạt" ở trên **không đổi**.

Trước khi chụp: Docker Desktop lại đang tắt; tôi mở lại, container `app`, `mysql` tự chạy; bật `mailpit` bằng `docker compose up -d mailpit`. Bộ đếm khóa được kiểm tra và xóa trước mỗi lần đăng nhập (không có file `login_attempts_*` cả trước và sau khi xóa).

| Ảnh | Thời điểm chụp lại | Lý do | Cách chụp lại |
| --- | --- | --- | --- |
| `TC-M7-04_3.png` | 15:49:54 – 15:50 | Ảnh cũ là trang "404 page not found" của Mailpit (script mở sai địa chỉ xem thư), không thấy thư đặt lại mật khẩu. | Mailpit không lưu thư qua lần khởi động lại (không có volume), nên thư cũ đã mất. Làm lại bước 2 của case: trang `/recovery`, `bs.an` / `bs.an@test.local` → Send Reset Link: `POST /recovery/perform` HTTP 200 `{"success":true}`. Thư "Password Reset Request" tới `bs.an@test.local` lúc 15:49:54; mở thư trong giao diện Mailpit và chụp. **Không** bấm link, không đổi mật khẩu. |
| `TC-M7-06_3_all.png`, `_3_4.png`, `_3_2.png`, `_3_3.png` | 15:49:33 – 15:49:43 | Ảnh cũ chỉ hiện khung 7 giờ – 12 giờ trưa của Calendar; lịch 16:00 không nằm trong ảnh nên không chứng minh được điều đã ghi. | Đăng nhập `letan.ha` (HTTP 200), tuần 29/11 – 05/12/2026, chọn lần lượt từng mục ở ô lọc, cuộn lịch tới khung 16:00 rồi chụp. Lịch hẹn id 1, id 2 vẫn còn lúc chụp (đã kiểm bằng `GET /appointments` lúc 15:49). |

Kết quả quan sát khi chụp lại TC-M7-06 (đọc từ trang):

- Ô lọc có 3 nhóm: Providers: "An Nguyễn Văn" (4); Services: "Khám tổng quát" (2), "Tái khám" (3); và "All". Giống lần chạy 14:33.
- All: một lịch "4:00 pm - 4:30 pm, Một Bệnh nhân - Khám tổng quát" ngày 04/12; khung 16:30 trống (lịch id 2 của bs.binh không hiện).
- An Nguyễn Văn: cùng một lịch đó. Khám tổng quát: cùng lịch đó (hiện "Một Bệnh nhân - An Nguyễn Văn"). Tái khám: không có lịch nào.
- Khác với ghi chép lúc 14:33: lần trước không ghi rõ lựa chọn "Khám tổng quát" có hiện lịch id 1 hay không; lần này thấy có. Không mâu thuẫn với kết luận Đạt.

Ảnh không chụp lại nhưng cần biết khi đọc:

- `TC-M7-06_2.png` chưa thể hiện danh sách lựa chọn ở ô lọc (Chromium headless không chụp được danh sách thả xuống của `<select>`); danh sách lựa chọn ghi ở trên bằng chữ.
- `TC-M7-16_2.png`, `_3.png`, `_4.png` giống hệt nhau: đều là ảnh toàn trang, đã chứa trọn form sửa bs.binh (cả phần Options và Services). "Phần dưới" ghi ở mục TC-M7-16 thực ra đã nằm trong `_3.png`.
- `TC-M7-05_3/_4/_5.png` giống hệt nhau (cùng trang "Forbidden"); ảnh không có thanh địa chỉ, URL từng ảnh lấy theo bảng ở mục TC-M7-05.
- `TC-M7-10_1` … `_4.png`: hộp thoại lỗi che ô Username; tên đã nhập lấy theo bảng ở mục TC-M7-10.

## Xóa lịch hẹn test (04/12)

- 15:50:17 `DELETE /api/v1/appointments/1` (Basic Auth admin) → HTTP 204.
- 15:50:18 `DELETE /api/v1/appointments/2` → HTTP 204.
- 15:50:18 `GET /api/v1/appointments` → HTTP 200, `[]` (còn 0 lịch hẹn).
- Mailpit nhận 7 thư "Appointment Cancelled": lịch 1 tới bn1, bs.an, admin; lịch 2 tới bn3, bs.binh, letan.ha, admin. (Ghi nhận thêm: lễ tân `letan.ha` nhận thư hủy lịch của bs.binh, dù không được giao bs.binh.)

## Dữ liệu còn lại trên môi trường (cập nhật 15:50)

- Lịch hẹn: 0.
- Mailpit: 8 thư (7 thư hủy lịch + 1 thư đặt lại mật khẩu bs.an lúc 15:49). Thư cũ của lần chạy 14:xx đã mất khi Docker khởi động lại.
- Link đặt lại mật khẩu bs.an gửi lúc 15:49 **chưa dùng**; theo thư, hết hạn sau 1 giờ (khoảng 16:49). Mật khẩu bs.an không đổi.
- Bộ đếm khóa: không có file `login_attempts_*`.
