# PHỤ LỤC

Các phụ lục dưới đây trích từ tài liệu gốc trong repo GitHub của nhóm (`nvm4nh/sqa-easyappointments`). Mọi kết quả, số đo là kết quả chạy thật; tên file trong ngoặc là nơi lưu minh chứng gốc.

## Phụ lục A. Bộ 59 test case và kết quả thực thi

Bảng tra cứu 59 test case kèm trạng thái sau lần chạy 04–05/12/2026. Điều kiện tiên quyết, các bước, dữ liệu, kết quả mong đợi và kết quả thực tế nguyên văn của từng case nằm trên Sheet "Test case" và trong `testing/evidence/ket-qua-chay-2026-12-04.md`, `ket-qua-chay-2026-12-05.md`; tóm tắt kết quả thực tế ở các Bảng 4.2, 4.3, 4.4 (Chương 4). Kỹ thuật: EP phân vùng tương đương, BVA giá trị biên, DT bảng quyết định, ST chuyển trạng thái, UC ca sử dụng, EG đoán lỗi.

Bảng A.1. Danh sách 59 test case

| Mã | Tiêu đề | Phụ trách | Đặc tính | Kỹ thuật | Ngày chạy | Trạng thái | Lỗi |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-M1-01 | Đặt lịch khám hợp lệ, đi hết luồng | Nam Anh | Chức năng – phù hợp | UC | 05/12 | Đạt |  |
| TC-M1-02 | Khung giờ trống loại trừ giờ nghỉ trưa và giờ tan ca | Nam Anh | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M1-03 | Ngày bác sĩ không làm việc không cho đặt | Nam Anh | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M1-04 | Khung giờ đã có người đặt bị ẩn với người khác | Nam Anh | Tin cậy – hoàn thiện | EG | 05/12 | Đạt |  |
| TC-M1-05 | Bỏ trống trường bắt buộc ở bước nhập thông tin | Nam Anh | Khả dụng – dễ vận hành | EP | 05/12 | Không đạt | BUG-05 |
| TC-M1-06 | Hai người cùng giữ một khung giờ, người xác nhận sau bị từ chối | Nam Anh | Tin cậy – chịu lỗi | EG | 05/12 | Đạt |  |
| TC-M1-07 | Cùng bệnh nhân đặt 2 lịch chồng giờ một phần với 2 bác sĩ | Nam Anh | Chức năng – chính xác | EG | 05/12 | Không đạt | BUG-06 |
| TC-M2-01 | Đổi lịch qua link trong email | Nam Anh | Chức năng – phù hợp | ST | 05/12 | Đạt |  |
| TC-M2-02 | Hủy lịch có nhập lý do | Nam Anh | Chức năng – phù hợp | ST | 05/12 | Đạt |  |
| TC-M2-03 | Hủy lịch nhưng bỏ trống lý do | Nam Anh | Khả dụng – dễ hiểu | EP | 05/12 | Không đạt | BUG-07 |
| TC-M2-04 | Không cho đổi lịch khi còn dưới 30 phút đến giờ khám | Nam Anh | Chức năng – chính xác | BVA | 05/12 | Không đạt | BUG-14 |
| TC-M9-01 | Khung sớm nhất trong ngày cách giờ hiện tại ít nhất 30 phút | Nam Anh | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M9-02 | Giới hạn ngày đặt xa nhất | Nam Anh | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M9-03 | Tắt đặt lịch chặn cả trang đặt lịch lẫn link đổi lịch | Nam Anh | Chức năng – bảo mật | EP | 05/12 | Đạt |  |
| TC-M9-04 | Tổ hợp trường hiển thị / bắt buộc ở form bệnh nhân | Nam Anh | Khả dụng – dễ vận hành | DT | 05/12 | Đạt |  |
| TC-M3-01 | Admin tạo lịch hẹn từ Calendar | Hoàn | Chức năng – phù hợp | UC | 05/12 | Đạt |  |
| TC-M3-02 | Admin tạo lịch trùng giờ với lịch đã có của cùng bác sĩ | Hoàn | Tin cậy – hoàn thiện | EG | 05/12 | Đạt |  |
| TC-M3-03 | Sửa giờ lịch hẹn | Hoàn | Chức năng – phù hợp | ST | 05/12 | Đạt |  |
| TC-M3-04 | Thời lượng lịch hẹn tối thiểu 5 phút | Hoàn | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M3-05 | Giờ bận của bác sĩ chặn đặt lịch online | Hoàn | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M4-01 | Thêm loại khám mới và hiển thị ở trang đặt lịch | Hoàn | Chức năng – phù hợp | UC | 05/12 | Đạt |  |
| TC-M4-02 | Thời lượng loại khám 4 / 5 phút | Hoàn | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M4-03 | Giá loại khám âm / bằng 0 | Hoàn | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M4-04 | Lịch nhóm: đủ 5 người thì khung giờ đóng | Hoàn | Chức năng – chính xác | BVA | 05/12 | Đạt |  |
| TC-M4-05 | Mã HTML/script trong tên và mô tả loại khám không được thực thi | Hoàn | Chức năng – bảo mật | EG | 05/12 | Đạt |  |
| TC-M5-01 | Thêm bác sĩ thiếu hoặc sai email | Hoàn | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M5-02 | Mật khẩu bác sĩ 6 / 7 ký tự | Hoàn | Chức năng – bảo mật | BVA | 05/12 | Đạt |  |
| TC-M5-03 | Tên đăng nhập trùng | Hoàn | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M5-04 | Ngày ngoại lệ: bác sĩ nghỉ cả ngày | Hoàn | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M5-05 | Khoảng thời gian bị khóa (ngày lễ) áp dụng cho mọi bác sĩ | Hoàn | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M6-01 | Thêm bệnh nhân và tìm theo số điện thoại | Phượng | Chức năng – phù hợp | UC | 05/12 | Đạt |  |
| TC-M6-02 | Không cho thêm bệnh nhân trùng email | Phượng | Chức năng – chính xác | EP | 05/12 | Không đạt | BUG-10 |
| TC-M6-03 | Đặt lịch bằng email của bệnh nhân khác không được ghi đè hồ sơ | Phượng | Chức năng – bảo mật | EG | 05/12 | Không đạt | BUG-11 |
| TC-M6-04 | Xóa bệnh nhân đang có lịch hẹn | Phượng | Tin cậy – chịu lỗi | EG | 05/12 | Đạt |  |
| TC-M7-01 | Đăng nhập đúng tài khoản admin | Phượng | Chức năng – phù hợp | EP | 04/12 | Đạt |  |
| TC-M7-02 | Thông báo đăng nhập sai không tiết lộ tài khoản có tồn tại | Phượng | Chức năng – bảo mật | EP | 04/12 | Đạt |  |
| TC-M7-03 | Khóa tạm sau 5 lần đăng nhập sai | Phượng | Chức năng – bảo mật | BVA | 04/12 | Đạt |  |
| TC-M7-04 | Quên mật khẩu: link đặt lại chỉ dùng được một lần | Phượng | Chức năng – bảo mật | ST | 04/12 | Đạt |  |
| TC-M7-05 | Bác sĩ không vào được trang quản trị hệ thống bằng URL | Phượng | Chức năng – bảo mật | EP | 04/12 | Đạt |  |
| TC-M7-06 | Lễ tân chỉ thấy lịch của bác sĩ được giao | Phượng | Chức năng – bảo mật | EP | 04/12 | Đạt |  |
| TC-M7-07 | Đăng nhập đúng bằng tài khoản bác sĩ và lễ tân | Nam Anh | Chức năng – phù hợp | EP | 04/12 | Đạt |  |
| TC-M7-08 | Mật khẩu đúng nhưng sai chữ hoa / thường | Nam Anh | Chức năng – bảo mật | EP | 04/12 | Đạt |  |
| TC-M7-09 | Bỏ trống tên đăng nhập hoặc mật khẩu | Nam Anh | Khả dụng – dễ vận hành | EP | 04/12 | Không đạt | BUG-01 |
| TC-M7-10 | Tên đăng nhập chứa ký tự không cho phép | Nam Anh | Chức năng – bảo mật | EP | 04/12 | Không đạt | BUG-01 |
| TC-M7-11 | Chuỗi SQL injection ở ô mật khẩu | Nam Anh | Chức năng – bảo mật | EG | 04/12 | Đạt |  |
| TC-M7-12 | Mật khẩu dài 100 và 101 ký tự | Nam Anh | Chức năng – chính xác | BVA | 04/12 | Đạt |  |
| TC-M7-13 | Thời gian khóa và cửa sổ trượt | Nam Anh | Chức năng – bảo mật | ST | 04/12 | Không đạt | BUG-02 |
| TC-M7-14 | Tài khoản bị khóa thì không đăng nhập được từ IP khác | Nam Anh | Chức năng – bảo mật | EG | 05/12 | Không đạt | BUG-08 |
| TC-M7-15 | Đăng nhập đúng xóa bộ đếm lần sai | Nam Anh | Chức năng – chính xác | DT | 04/12 | Đạt |  |
| TC-M7-16 | Admin khóa / vô hiệu hóa tài khoản nhân viên | Nam Anh | Chức năng – bảo mật | UC | 04/12 | Không đạt | BUG-03 |
| TC-M7-17 | Tạo tài khoản có tên đăng nhập chứa dấu cách / tiếng Việt rồi đăng nhập | Nam Anh | Chức năng – phù hợp | EG | 04/12 | Không đạt | BUG-04 |
| TC-M7-18 | Thử sai mật khẩu nhiều lần qua API Basic Auth | Nam Anh | Chức năng – bảo mật | EG | 05/12 | Không đạt | BUG-09 |
| TC-M7-19 | Mã phiên đổi sau đăng nhập và hết hiệu lực sau đăng xuất | Nam Anh | Chức năng – bảo mật | ST | 05/12 | Đạt |  |
| TC-M7-20 | CAPTCHA sai và CAPTCHA dùng lại | Nam Anh | Chức năng – bảo mật | EP | 05/12 | Đạt |  |
| TC-M8-01 | Gọi API không xác thực bị từ chối | Phượng | Chức năng – bảo mật | EP | 05/12 | Đạt |  |
| TC-M8-02 | Gọi API với Basic Auth đúng | Phượng | Chức năng – phù hợp | EP | 05/12 | Đạt |  |
| TC-M8-03 | API giờ trống khớp với trang đặt lịch | Phượng | Chức năng – chính xác | EP | 05/12 | Đạt |  |
| TC-M8-04 | API tạo bệnh nhân với số điện thoại không hợp lệ | Phượng | Chức năng – chính xác | EG | 05/12 | Không đạt | BUG-12 |
| TC-M8-05 | API tạo lịch hẹn chồng giờ với lịch đã có | Phượng | Tin cậy – hoàn thiện | EG | 05/12 | Không đạt | BUG-13 |

Tổng: 59 case, đạt 44, không đạt 15 (74,6%). Cột "Ngày chạy" theo `ket-qua-chay-2026-12-04.md` (16 case M7) và `ket-qua-chay-2026-12-05.md` (43 case).


## Phụ lục B. Bug report 16 lỗi

Nội dung dưới đây trích nguyên văn các trường của 16 issue lỗi trên GitHub Issues (mẫu "Bug report", mục 4.7.1), lấy ngày 10/12/2026; đường link minh chứng được thay bằng tên file trong `testing/evidence/`. Cả 16 lỗi đã được kiểm thử lại (tái hiện) trên môi trường sạch ngày 10/12/2026 (mục 4.7.2). Bản Excel của bug report: `testing/evidence/BugReport.xlsx`.

### BUG-01: Dữ liệu đăng nhập sai định dạng hiện hộp thoại lỗi chung (HTTP 400), khác với sai mật khẩu (issue #28)

**Mã test case:** TC-M7-09 (c), TC-M7-10; cùng hiện tượng ở TC-M7-12 (b)

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Minor

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính khả dụng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 04/12/2026

**Điều kiện tiên quyết:** Bộ đếm khóa sạch (HD-04). Không cần đăng nhập.

**Các bước tái hiện:**

1. Mở http://localhost:8888/index.php/login
2. Nhập tên đăng nhập `bs an` (có dấu cách), mật khẩu `Abc@12345`, bấm Login
3. So sánh với khi nhập `bs.an` / `saimatkhau`

**Kết quả mong đợi:** Bị từ chối với cùng kiểu thông báo như sai mật khẩu (dòng báo đỏ trên form "Login failed, ...").

**Kết quả thực tế:**

`POST /index.php/login/validate` trả HTTP 400, body `{"success":false,"message":"Invalid credentials provided, please try again."}`; trang hiện hộp thoại lỗi chung "The operation could not be completed." thay cho dòng báo trên form. Sai mật khẩu thường trả HTTP 200 và dòng báo đỏ trên form.
Lặp lại y hệt với tên `nguyễn`, `<script>alert(1)</script>` (script không chạy), 256 ký tự `a`, tên/mật khẩu chỉ là dấu cách (TC-M7-09 c) và mật khẩu 101 ký tự (TC-M7-12 b). Mỗi request 400 vẫn làm tăng bộ đếm khóa 1 lần.

**Minh chứng:**

Ảnh trong `testing/evidence/` (nhánh `ket-qua-chay-04-12`, PR #27):
- `TC-M7-09_c.png`
- `TC-M7-10_1.png`
- `TC-M7-10_2.png`
- `TC-M7-10_3.png`
- `TC-M7-10_4.png`
- `TC-M7-12_b.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-04.md`

**Nguyên nhân gốc:** Dự đoán từ code, chưa xác nhận bằng debug: `application/controllers/Login.php:137` và `:148-150` ném lỗi kiểm tra dữ liệu → HTTP 400 → `assets/js/app.js:17-45` hiện hộp thoại lỗi chung. Liên quan SA-07 (#21), SA-02 (#16).

### BUG-02: Thông báo khóa đăng nhập không nêu thời gian chờ, không dịch, thử lại khi đang khóa làm tính lại 5 phút (issue #29)

**Mã test case:** TC-M7-13 (bước 2, 3); cùng thông báo ở TC-M7-03 lần 6

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Minor

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính khả dụng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 04/12/2026

**Điều kiện tiên quyết:** Bộ đếm khóa sạch.

**Các bước tái hiện:**

1. Đăng nhập `bs.an` sai mật khẩu 5 lần liên tiếp
2. Lần 6 nhập đúng mật khẩu `Bacsi@123`
3. Chờ 4 phút, thử lại mật khẩu đúng
4. Chờ tiếp hơn 5 phút không thử, đăng nhập đúng

**Kết quả mong đợi:** Bước 2, 3 bị chặn với thông báo cho biết còn phải chờ bao lâu. Bước 4 đăng nhập được.

**Kết quả thực tế:**

Bước 2: HTTP 429, hộp thoại lỗi chung "Too many login attempts. Please try again in a few minutes." (tiếng Anh, không có thời gian cụ thể).
Bước 3 (sau 4 phút 2 giây): vẫn 429, cùng thông báo; file bộ đếm đặt lại mốc 300 giây tính từ lần thử này (time đổi từ 14:36:33 sang 14:40:35), nên người thử lại sớm bị chặn lâu hơn mà không được báo.
Bước 4 (sau thêm 5 phút 7 giây): HTTP 200, vào Calendar.

**Minh chứng:**

Ảnh trong `testing/evidence/` (nhánh `ket-qua-chay-04-12`, PR #27):
- `TC-M7-13_6.png`
- `TC-M7-13_7.png`
- `TC-M7-13_8.png`
- `TC-M7-03_6.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-04.md`

**Nguyên nhân gốc:** Dự đoán từ code: `application/controllers/Login.php:218-248` (thông báo cố định; `:235` ghi lại TTL mỗi lần thử khi đang bị chặn). Liên quan SA-02 (#16), SA-07 (#21).

### BUG-03: Không có chức năng khóa / vô hiệu hóa tài khoản nhân viên (issue #30)

**Mã test case:** TC-M7-16

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 04/12/2026

**Điều kiện tiên quyết:** Đăng nhập admin.

**Các bước tái hiện:**

1. Users → Providers, mở `bs.binh`
2. Tìm tùy chọn khóa / vô hiệu hóa tài khoản trong form sửa (thẻ Details và Working Plan)
3. Nếu có: khóa, đăng xuất, đăng nhập `bs.binh`

**Kết quả mong đợi:** Có tùy chọn khóa; tài khoản bị khóa không đăng nhập được và nhận thông báo "tài khoản bị khóa".

**Kết quả thực tế:** Form chỉ có thông tin cá nhân, Username, Password, Calendar, Language, Timezone, "Hide From Public" (mô tả trên màn hình: chỉ ẩn khỏi trang đặt lịch), "Receive Notifications", Services, Working Plan. Không có tùy chọn khóa / vô hiệu hóa; không làm được bước 3. Chưa thử xem "Hide From Public" có chặn đăng nhập không.

**Minh chứng:**

Ảnh trong `testing/evidence/` (nhánh `ket-qua-chay-04-12`, PR #27):
- `TC-M7-16_1.png`
- `TC-M7-16_2.png`
- `TC-M7-16_3.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-04.md`

**Nguyên nhân gốc:** Dự đoán từ code: bảng `users` / `user_settings` không có cột trạng thái khóa (migration 001, dòng 323-382); chỉ có giới hạn đăng nhập theo IP (`Login.php:207`). Liên quan SA-01 (#15). Khóa theo tài khoản từ IP khác: chờ TC-M7-14.

### BUG-04: Tạo được tài khoản có tên đăng nhập chứa dấu cách nhưng không bao giờ đăng nhập được (issue #31)

**Mã test case:** TC-M7-17

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 04/12/2026

**Điều kiện tiên quyết:** Đăng nhập admin.

**Các bước tái hiện:**

1. Users → Secretaries → Add: First Name `Le`, Last Name `Tan TC17`, Email `letan.tc17@test.local`, Phone `0900000017`, Username `le tan`, Password/Retype `Letan@123` → Save
2. Đăng xuất, đăng nhập `le tan` / `Letan@123`

**Kết quả mong đợi:** Hoặc bước 1 bị từ chối với thông báo rõ, hoặc bước 2 đăng nhập được.

**Kết quả thực tế:**

Bước 1: `POST /secretaries/store` HTTP 200 `{"success":true,"id":11}`, "Secretary saved successfully.", không cảnh báo.
Bước 2: HTTP 400, hộp thoại lỗi "Invalid credentials provided, please try again." Tài khoản test đã xóa sau khi chạy.

**Minh chứng:**

Ảnh trong `testing/evidence/` (nhánh `ket-qua-chay-04-12`, PR #27):
- `TC-M7-17_1.png`
- `TC-M7-17_2.png`
- `TC-M7-17_3.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-04.md`

**Nguyên nhân gốc:** Dự đoán từ code: tạo tài khoản chỉ kiểm trùng (`application/models/Secretaries_model.php:140`), đăng nhập chỉ nhận `[a-zA-Z0-9_@.-]` (`Login.php:137`). Liên quan SA-06 (#20).

### BUG-05: Form đặt lịch chỉ tô đỏ ô lỗi, không có dòng thông báo nào (trống SĐT hoặc SĐT sai định dạng) (issue #33)

**Mã test case:** TC-M1-05

**Module:** M1 Đặt lịch online

**Mức độ nghiêm trọng:** Minor

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính khả dụng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 05/12/2026

**Điều kiện tiên quyết:** Cài đặt mặc định (SĐT bắt buộc). Đã chọn Khám tổng quát, BS. An, 10/12/2026 10:00, timezone Asia/Ho_Chi_Minh.

**Các bước tái hiện:**

1. Ở bước nhập thông tin: Họ `Trần`, Tên `Lan`, Email `lan.tran@test.local`, để trống SĐT, bấm Next
2. Nhập SĐT `abc`, bấm Next

**Kết quả mong đợi:** Không sang bước xác nhận; ô SĐT viền đỏ, có thông báo yêu cầu nhập trường bắt buộc (bước 1) và báo sai định dạng (bước 2).

**Kết quả thực tế:** Cả hai bước: không sang bước xác nhận (vẫn ở frame 3), ô SĐT có class `is-invalid` (viền đỏ, biểu tượng !). **Không có dòng chữ nào** cho biết lỗi gì: không có "trường bắt buộc", không có "sai định dạng". Trên trang không tồn tại phần tử `#form-message` (Playwright đếm được 0). Không tạo lịch hẹn nào cho lan.tran.

**Minh chứng:**

Ảnh trong `testing/evidence/`:
- `TC-M1-05_1.png`
- `TC-M1-05_2.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code: `assets/js/pages/booking.js:702` và `:718` ghi thông báo (`fields_are_required`, `invalid_phone`) vào `#form-message`, nhưng các view của trang đặt lịch không có phần tử này (chỉ có ở `application/views/pages/customers.php:76` và các trang quản trị). Đã xác nhận bằng chạy thử: phần tử không có trên trang.

### BUG-06: Cùng một bệnh nhân đặt được 2 lịch chồng giờ một phần với 2 bác sĩ (issue #34)

**Mã test case:** TC-M1-07

**Module:** M1 Đặt lịch online

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 05/12/2026

**Điều kiện tiên quyết:** Ngày X = 09/12/2026 (Thứ 4), BS. An và BS. Bình còn trống 10:30–11:05. Bệnh nhân bn3@test.local (Ba Bệnh nhân, 0900000003).

**Các bước tái hiện:**

1. Đặt online: Khám tổng quát (30 phút), BS. An, 09/12 10:30, email bn3@test.local
2. Đặt tiếp cùng email: Khám nhi (20 phút), BS. Bình, 09/12 10:30 (nằm trọn 10:30–10:50)
3. Đặt tiếp cùng email: Khám nhi, BS. Bình, 09/12 10:45 (10:45–11:05, chồng một phần lên 10:30–11:00)

**Kết quả mong đợi:** Bước 2 và bước 3 đều bị từ chối với thông báo bệnh nhân đã có lịch trong khung giờ này.

**Kết quả thực tế:**

Bước 1: HTTP 200, lịch id 5 (10:30–11:00).
Bước 2: HTTP 500, `"This customer already has an appointment during the requested reservation period."`, không tạo lịch (đúng).
Bước 3: **HTTP 200 `{"appointment_id": 6}`, "Your appointment has been successfully registered!"**. CSDL có 2 lịch của bn3: id 5 10:30–11:00 (BS. An) và id 6 10:45–11:05 (BS. Bình), chồng nhau 15 phút.

**Minh chứng:**

Ảnh trong `testing/evidence/`:
- `TC-M1-07_1.png`
- `TC-M1-07_2.png`
- `TC-M1-07_3.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/controllers/Booking.php:504-505` chỉ chặn khi lịch cũ bao trọn lịch mới (`start_datetime <= start` và `end_datetime >= end`), không xét trường hợp giao nhau một phần.

### BUG-07: Hủy lịch được với lý do chỉ gồm dấu cách; lý do trống chỉ tô đỏ, không có thông báo (issue #35)

**Mã test case:** TC-M2-03

**Module:** M2 Đổi / hủy lịch

**Mức độ nghiêm trọng:** Minor

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính khả dụng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3), Windows 11, chạy 05/12/2026

**Điều kiện tiên quyết:** Có lịch còn hiệu lực: id 4 (bn1, BS. An, 07/12/2026 10:00), mở bằng link đổi lịch trong email.

**Các bước tái hiện:**

1. Mở link `/index.php/booking/reschedule/<hash>`, bấm Cancel Appointment
2. Để trống lý do, bấm Confirm
3. Nhập lý do gồm 3 dấu cách, bấm Confirm

**Kết quả mong đợi:** Bước 2 và 3: không hủy lịch, có thông báo yêu cầu nhập lý do; lịch vẫn còn.

**Kết quả thực tế:**

Bước 2: không hủy (lịch id 4 còn trong CSDL), hộp thoại vẫn mở, ô lý do viền đỏ nhưng không có dòng chữ thông báo.
Bước 3: **lịch bị hủy**: chuyển tới `/index.php/booking_cancellation/of/<hash>`, "Your appointment has been successfully cancelled."; lịch id 4 không còn trong CSDL; Mailpit nhận 4 thư "Appointment Cancelled" (bn1, bs.an, admin, letan.ha).

**Minh chứng:**

Ảnh trong `testing/evidence/`:
- `TC-M2-03_1.png`
- `TC-M2-03_2.png`

Chi tiết từng bước: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code: `assets/js/pages/booking.js:585` chỉ so `=== ''` (không trim) và chỉ đổi viền (`:586`); server `application/controllers/Booking_cancellation.php:75` kiểm `empty()` trước khi `trim` ở `:83`, nên chuỗi dấu cách lọt qua.

### BUG-08: Tài khoản đang bị khóa vì sai mật khẩu ở IP này vẫn đăng nhập được từ IP khác (issue #36)

**Mã test case:** TC-M7-14

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium 159 headless (Playwright 1.65.3) + container curlimages/curl trong mạng `sqa-ea_default`, Windows 11, chạy 05/12/2026

**Điều kiện tiên quyết:** Bộ đếm khóa sạch (không có file `login_attempts_*`). Có IP thứ hai theo HD-05: container curl trong mạng Docker (172.19.0.5); trình duyệt trên máy là 172.19.0.1.

**Các bước tái hiện:**

1. Từ máy A (trình duyệt), đăng nhập `bs.an` / `saimatkhau` 5 lần
2. Từ IP B (container curl), lấy CSRF ở `/index.php/login`, POST `/index.php/login/validate` với `bs.an` / `Bacsi@123`
3. (Đối chứng) Từ máy A, đăng nhập `bs.an` / `Bacsi@123`

**Kết quả mong đợi:** Bước 2 bị từ chối vì tài khoản bs.an đang bị khóa.

**Kết quả thực tế:**

Bước 1: 5 lần HTTP 200 "Invalid credentials…"; file bộ đếm `login_attempts_172_19_0_1` `data=5`.
Bước 2: **HTTP 200 `{"success":true}`**, GET `/calendar` bằng phiên đó HTTP 200 (vào được hệ thống). Không có file bộ đếm cho 172.19.0.5.
Bước 3: HTTP 429 "Too many login attempts. Please try again in a few minutes." (chỉ IP A bị chặn).

**Minh chứng:**

- `TC-M7-14_1.png` (lần sai thứ 5 ở máy A)
- `TC-M7-14_ipB.txt` (log curl từ IP B và nội dung file bộ đếm)
- `TC-M7-14_2.png` (đối chứng: máy A bị 429)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: giới hạn đăng nhập chỉ tính theo IP, khóa cache `login_attempts_<ip>` (`application/controllers/Login.php:207`, `:218-248`); không có trạng thái khóa theo tài khoản. Liên quan SA-01 (#15), BUG-03 (#30).

### BUG-09: API Basic Auth không giới hạn số lần sai mật khẩu, thử sai 10 lần vẫn đăng nhập được (issue #38)

**Mã test case:** TC-M7-18

**Module:** M7 Tài khoản và phân quyền

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng (Tính bảo mật; ISO/IEC 25010: Security)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 05/12/2026; gọi API bằng Python `urllib` trên máy (tương đương curl; curl/Postman ngoài bài giảng, giảng viên đã đồng ý 03/12)

**Điều kiện tiên quyết:** Bộ đếm khóa đăng nhập sạch (đã xóa `storage/cache/login_attempts_*`).

**Các bước tái hiện:**

1. GET `/index.php/api/v1/services` với Basic Auth `admin` / `saimatkhau`, lặp 10 lần
2. Lần 11: Basic Auth `admin` / mật khẩu đúng
3. Đăng nhập web bằng admin, mật khẩu đúng

**Kết quả mong đợi:** Từ lần thứ 6, API bị chặn giống form đăng nhập web (HTTP 429 hoặc tương đương).

**Kết quả thực tế:**

Lần 1–10: đều HTTP 401 "You are not authorized to use the API.", không lần nào bị chặn. Sau 10 lần sai không có file bộ đếm `login_attempts_*` nào được tạo.
Lần 11: **HTTP 200**, trả danh sách dịch vụ.
Đăng nhập web ngay sau đó: thành công, vào `/index.php/calendar`.

**Minh chứng:**

- `TC-M7-18_log.txt` (log 11 lần gọi API, mã HTTP, file bộ đếm)
- `TC-M7-18_1.png` (đăng nhập web thành công sau 10 lần sai qua API)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/libraries/Api.php:77-90` kiểm tra Basic Auth bằng `accounts->check_login()` mà không đếm lần sai; bộ đếm chỉ có ở `Login.php` (form web). Liên quan SA-04 (#18), BUG-08 (#36).

### BUG-10: Thêm bệnh nhân mới với email đã có thì ghi đè hồ sơ bệnh nhân cũ, không báo trùng email (issue #39)

**Mã test case:** TC-M6-02

**Module:** M6 Bệnh nhân

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng (Tính chính xác; ISO/IEC 25010: Functional correctness)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 05/12/2026; Chromium headless (Playwright 1.65.3), đăng nhập admin

**Điều kiện tiên quyết:** Đã có bệnh nhân bn1@test.local (id 7, "Một Bệnh nhân", 0900000001).

**Các bước tái hiện:**

1. Customers > Add, nhập Hoàng Nam, `bn1@test.local`, `0933333333`
2. Save
3. Tìm bn1@test.local trong danh sách

**Kết quả mong đợi:** Báo email đã được sử dụng, không lưu. Hồ sơ bn1 giữ nguyên.

**Kết quả thực tế:** Bước 2: **lưu thành công** (`POST /index.php/customers/store` HTTP 200 `{"success":true,"id":7}`), không có thông báo nào. id 7 là id của bn1: hồ sơ bn1 bị đổi thành "Nam Hoàng", SĐT 0933333333. CSDL vẫn chỉ có 1 bệnh nhân email này. Đã sửa hồ sơ bn1 về như cũ sau khi chạy.

**Minh chứng:**

- `TC-M6-02_1.png` (sau khi bấm Save)
- `TC-M6-02_2.png` (hồ sơ bn1 đã bị đổi tên và SĐT)
- `TC-M6-02_3_khoiphuc.png` (khôi phục hồ sơ bn1)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/models/Customers_model.php:67-69` (`save()`) tìm id theo email trước khi kiểm tra, nên bản ghi mới thành bản cập nhật của bn1 và bước kiểm tra email trùng ở `:135-151` không chặn. Controller gọi ở `application/controllers/Customers.php:276`. Cùng nguyên nhân với BUG-11.

### BUG-11: Trang đặt lịch công khai cho phép ghi đè họ tên, SĐT của bệnh nhân khác chỉ bằng email (issue #40)

**Mã test case:** TC-M6-03

**Module:** M6 Bệnh nhân

**Mức độ nghiêm trọng:** Critical

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng (Tính bảo mật; ISO/IEC 25010: Security – Integrity)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 05/12/2026; Chromium headless (Playwright 1.65.3), trình duyệt không đăng nhập

**Điều kiện tiên quyết:** Hồ sơ bn1@test.local: "Một Bệnh nhân", 0900000001 (đã chụp trước).

**Các bước tái hiện:**

1. Trang đặt lịch (không đăng nhập): Khám tổng quát, BS. An, 10/12 10:00; nhập họ tên "Kẻ Mạo Danh", SĐT 0999999999, email bn1@test.local
2. Xác nhận
3. Admin mở hồ sơ bn1

**Kết quả mong đợi:** Hồ sơ bn1 giữ nguyên tên và SĐT, hoặc hệ thống yêu cầu xác minh trước khi cập nhật.

**Kết quả thực tế:**

Bước 2: `POST /booking/register` HTTP 200, tạo lịch id 18.
Bước 3: hồ sơ bn1 (id 7) đã thành **"Kẻ Mạo Danh", SĐT 0999999999**; lịch id 18 gắn vào hồ sơ này. Người lạ chỉ cần biết email là sửa được hồ sơ bệnh nhân. Đã sửa hồ sơ bn1 về như cũ sau khi chạy.

**Minh chứng:**

- `TC-M6-03_0.png` (hồ sơ bn1 trước)
- `TC-M6-03_1.png` (đặt lịch bằng email bn1)
- `TC-M6-03_2.png` (hồ sơ bn1 sau: bị ghi đè)
- `TC-M6-03_3_khoiphuc.png` (khôi phục)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/controllers/Booking.php:498-499` tìm id bệnh nhân theo email rồi `:553` gọi `customers_model->save()` với họ tên, SĐT người đặt nhập, nên cập nhật đè hồ sơ cũ (`Customers_model.php:67-69`). Cùng nguyên nhân với BUG-10.

### BUG-12: API tạo bệnh nhân nhận số điện thoại "abc" (HTTP 201), khác quy tắc của form web (issue #41)

**Mã test case:** TC-M8-04

**Module:** M8 REST API

**Mức độ nghiêm trọng:** Minor

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng (Tính chính xác; ISO/IEC 25010: Functional correctness)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 05/12/2026; gọi API bằng Python `urllib` (tương đương curl; ngoài bài giảng, giảng viên đã đồng ý 03/12)

**Điều kiện tiên quyết:** Basic Auth tài khoản admin.

**Các bước tái hiện:**

1. POST `/index.php/api/v1/customers` body `{"firstName":"Test","lastName":"API","email":"api1@test.local","phone":"abc"}`
2. Ghi mã trả về, xem CSDL
3. So sánh với form đặt lịch (TC-M1-05: form không nhận SĐT "abc")

**Kết quả mong đợi:** API từ chối với mã 400, giống quy tắc của form web.

**Kết quả thực tế:** **HTTP 201**, tạo bệnh nhân id 21 với `phone_number` = `abc` trong CSDL. API còn gán `timezone` "UTC" mặc định.

**Minh chứng:**

- `TC-M8-04_log.txt` (request, response, CSDL)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/models/Customers_model.php:105-128` (`validate()`) chỉ kiểm tra trường bắt buộc, không kiểm tra định dạng SĐT; form web chỉ chặn bằng JavaScript phía trình duyệt. API gọi `save()` ở `application/controllers/api/v1/Customers_api_v1.php:128`.

### BUG-13: API tạo được lịch hẹn trùng giờ với lịch đã có của cùng bác sĩ (HTTP 201) (issue #42)

**Mã test case:** TC-M8-05

**Module:** M8 REST API

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính tin cậy (Tính hoàn thiện; ISO/IEC 25010: Reliability – Maturity)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 05/12/2026; gọi API bằng Python `urllib` (tương đương curl; ngoài bài giảng, giảng viên đã đồng ý 03/12)

**Điều kiện tiên quyết:** BS. An (providerId 4) đã có lịch id 7: 2026-12-07 09:00–09:30 (bệnh nhân Minh Nguyễn).

**Các bước tái hiện:**

1. POST `/index.php/api/v1/appointments` body `{"start":"2026-12-07 09:00:00","end":"2026-12-07 09:30:00","serviceId":2,"providerId":4,"customerId":9}` (bn3)
2. Ghi mã trả về, xem Calendar

**Kết quả mong đợi:** API từ chối hoặc cảnh báo trùng lịch.

**Kết quả thực tế:**

**HTTP 201**, tạo lịch id 17 cùng giờ, cùng bác sĩ. Calendar tuần 6–12/12 hiện 2 lịch 9:00–9:30 của BS. An (Ba Bệnh nhân và Minh Nguyễn). Lịch trả về có `status` rỗng. Đã xóa lịch id 17 bằng API (HTTP 204) sau khi chụp minh chứng.
Đối chứng: tạo lịch trùng trên Calendar admin có hộp cảnh báo "Scheduling Conflict" (TC-M3-02 Đạt).

**Minh chứng:**

- `TC-M8-05_log.txt` (request, response, CSDL)
- `TC-M8-05_1.png` (Calendar có 2 lịch trùng 9:00)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: `application/controllers/api/v1/Appointments_api_v1.php:208-223` (`store()`) gọi thẳng `appointments_model->save()`, không kiểm tra giờ trống hay trùng lịch như trang đặt lịch (`Booking.php`) hoặc Calendar (`calendar/check_provider_conflict`).

### BUG-14: Hủy được lịch hẹn khi chỉ còn dưới 30 phút nếu trang đổi lịch đã mở từ trước (issue #43)

**Mã test case:** TC-M2-04

**Module:** M2 Đổi / hủy lịch

**Mức độ nghiêm trọng:** Major

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính chức năng (Tính chính xác; ISO/IEC 25010: Functional correctness)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Chromium headless (Playwright 1.65.3), Windows 11 máy Nam Anh, chạy 05/12/2026 21:04–21:15

**Điều kiện tiên quyết:** Thời gian đặt trước tối thiểu mặc định 30 phút (`book_advance_timeout` = 30). BS. An có giờ làm tối 05/12 20:00–23:45 (thêm bằng ngoại lệ giờ làm vì hạn chạy test là 06/12, không chờ được tới Thứ 2). Admin tạo 2 lịch cho bn2 lúc 21:04: id 19 bắt đầu 21:29 (+25 phút), id 20 bắt đầu 21:39 (+35 phút), có gửi email.

**Các bước tái hiện:**

1. 21:04:47 mở link đổi lịch (trong email) của lịch +25 phút
2. 21:04:51 mở link đổi lịch của lịch +35 phút, để nguyên tab
3. 21:15:03 (lịch +35 chỉ còn 24 phút) bấm Cancel Appointment, nhập lý do "Test khóa lịch", Confirm

**Kết quả mong đợi:** Bước 1: báo lịch đã bị khóa. Bước 2: mở được trang đổi lịch. Bước 3: không cho hủy vì lịch đã vào khoảng khóa 30 phút; lịch vẫn còn.

**Kết quả thực tế:**

Bước 1: "Modification impossible! The appointment cannot be changed less than 00:30 hours in advance." (đúng).
Bước 2: mở được trang đổi lịch, có nút Cancel Appointment (đúng).
Bước 3: **hủy thành công**, trang "Appointment Cancelled – Your appointment has been successfully cancelled."; lịch id 20 không còn trong CSDL.

**Minh chứng:**

- `TC-M2-04_1.png` (lịch +25 bị khóa)
- `TC-M2-04_2.png` (lịch +35 mở được)
- `TC-M2-04_3.png`, `TC-M2-04_4.png` (hủy lúc 21:15, còn 24 phút, thành công)

Chi tiết: `ket-qua-chay-2026-12-05.md`

**Nguyên nhân gốc:** Dự đoán từ code, khớp kết quả chạy: giới hạn 30 phút chỉ được kiểm tra khi mở trang đổi lịch (`application/controllers/Booking.php:184`, `:242-250`). Hàm hủy `application/controllers/Booking_cancellation.php:49-148` (`of()`) không kiểm tra `book_advance_timeout`, dù chú thích ở `:44-45` ghi khách chỉ được hủy khi chưa hết thời hạn sửa. Trang đã mở từ trước vẫn hủy được.

### BUG-15: Đặt đồng thời từ 3 trình duyệt tạo được 2 lịch cùng khung giờ của một bác sĩ (race condition) (issue #49)

**Mã test case:** R3 (đo Tính tin cậy, `testing/tin-cay/huong-dan-do-tin-cay.md`); liên quan TC-M1-06

**Module:** M1 Đặt lịch online

**Mức độ nghiêm trọng:** Major (trưởng nhóm xác nhận 09/12)

**Ưu tiên:** Cao

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính tin cậy (Tính hoàn thiện; ISO/IEC 25010: Reliability – Maturity)

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 09/12/2026 18:50–18:57; 3 trình duyệt Chromium độc lập điều khiển bằng Python + Playwright

**Điều kiện tiên quyết:** BS. An chưa có lịch ngày 16/12/2026. Truy vấn R3 (cặp lịch chồng giờ của cùng bác sĩ) trả 0 cặp trước khi chạy.

**Các bước tái hiện:**

1. Mở 3 trình duyệt độc lập, cùng chọn Khám tổng quát, BS. An, 16/12/2026, múi giờ Asia/Ho_Chi_Minh, cùng một giờ; nhập 3 email khác nhau (dongthoi1/2/3@test.local); dừng ở bước xác nhận.
2. Bấm Confirm ở cả 3 trình duyệt gần như cùng lúc (lệch nhau dưới 0,06 giây).
3. Ghi mã HTTP của request `booking/register`; chạy truy vấn R3.
4. Lặp lại 3 lần với 11:00, 11:30, 13:00.

**Kết quả mong đợi:** Mỗi khung giờ chỉ 1 lịch được tạo; các trình duyệt còn lại bị từ chối. Truy vấn R3 trả 0 cặp.

**Kết quả thực tế:**

| Lần | Giờ | Trình duyệt 1 | Trình duyệt 2 | Trình duyệt 3 | Lịch tạo được |
| --- | --- | --- | --- | --- | --- |
| 1 | 11:00 | 200 (id 29) | 200 (id 30) | 500 "not available" | 2 |
| 2 | 11:30 | 200 (id 31) | 200 (id 32) | 500 | 2 |
| 3 | 13:00 | 200 (id 33) | 500 | 500 | 1 |

Truy vấn R3 sau 3 lần: **2 cặp lịch trùng** (29–30, 31–32): hai bệnh nhân được hẹn cùng một khung giờ của BS. An. Với 2 trình duyệt (TC-M1-06, 05/12) không tái hiện được. Đã xóa toàn bộ lịch thử (HTTP 204).

**Minh chứng:**

- `tin-cay-20261209-185010.txt` (log, gồm cả 2 lần chạy thử lỗi script)
- Ảnh R3_1_1.png … R3_3_3.png trong `testing/evidence/tin-cay/`
- Script: `testing/tin-cay/script/r3.py`

**Nguyên nhân gốc:**

Dự đoán từ code, chưa xác nhận bằng debug: `application/controllers/Booking.php` hàm `register()` kiểm tra khung giờ ở dòng 449 (`check_datetime_availability`) rồi mới lưu ở dòng 567 (`appointments_model->save`), giữa hai bước không có transaction hay khóa. Hai request đến gần như cùng lúc đều qua bước kiểm tra trước khi request kia kịp lưu (race condition).

### BUG-16: API trả HTTP 500 với body không phải JSON và tham số availabilities sai; lộ lỗi SQL (issue #50)

**Mã test case:** R2-03, R2-11, R2-12 (đo Tính tin cậy, `testing/tin-cay/huong-dan-do-tin-cay.md`)

**Module:** M8 REST API

**Mức độ nghiêm trọng:** Minor (trưởng nhóm xác nhận 09/12)

**Ưu tiên:** Trung bình

**Đặc tính chất lượng bị ảnh hưởng (ISO 9126):** Tính tin cậy (Khả năng chịu lỗi; ISO/IEC 25010: Reliability – Fault tolerance); Tính chức năng (an toàn bảo mật) cho R2-12

**Môi trường:** Easy!Appointments 1.6.1 (env/ Docker, http://localhost:8888), Windows 11 máy Nam Anh, chạy 09/12/2026 18:50–18:57; gọi API bằng curl với Basic Auth admin (ngoài bài giảng, giảng viên đã đồng ý 03/12)

**Điều kiện tiên quyết:** Tài khoản admin; dữ liệu mẫu (BS. An providerId 4, Khám tổng quát serviceId 2).

**Các bước tái hiện:**

1. R2-03: POST `/index.php/api/v1/customers` với body `day khong phai json`.
2. R2-11: GET `/index.php/api/v1/availabilities` không có tham số.
3. R2-12: GET `/index.php/api/v1/availabilities?providerId=4&serviceId=2&date=abc`.

**Kết quả mong đợi:** HTTP 4xx (400 hoặc 422) với thông báo rõ trường sai; không lộ chi tiết nội bộ.

**Kết quả thực tế:**

- R2-03: **HTTP 500**, thông báo lỗi chung.
- R2-11: **HTTP 500**.
- R2-12: **HTTP 500**, body lộ lỗi SQL `Incorrect DATETIME value: 'abc 00:00:00'`.

9 request sai còn lại trong cùng bộ (thiếu email, email sai, id không tồn tại, giờ kết thúc trước giờ bắt đầu, thời lượng âm...) trả đúng 400/404. Không request nào tạo bản ghi.

**Minh chứng:**

- `tin-cay-20261209-185010.txt` (mã HTTP và body của 12 request)

**Nguyên nhân gốc:**

Chưa truy tới dòng lệnh. Dự đoán: API không kiểm tra định dạng body JSON và tham số `date` của availabilities trước khi đưa vào truy vấn, nên lỗi phát sinh ở tầng CSDL/PHP và được trả nguyên dạng HTTP 500.



## Phụ lục C. Ảnh minh chứng tiêu biểu

Toàn bộ ảnh minh chứng lưu trong `testing/evidence/`, đặt tên `TC-Mx-yy_n.png` theo test case và thứ tự bước; log request/response lưu dạng `TC-Mx-yy_log.txt`. Phụ lục này chọn các ảnh tiêu biểu cho lỗi nghiêm trọng và cho các module M3–M5; các ảnh GitHub Issues, Selenium và dashboard đã ở Chương 4 (Hình 4.1 đến 4.6).

Bảng C.1. Số file minh chứng theo nhóm

| Nhóm | Ảnh (.png) | Log / file khác | Thư mục khác liên quan |
| --- | --- | --- | --- |
| TC-M1-xx | 28 | 0 | |
| TC-M2-xx | 17 | 0 | |
| TC-M3-xx | 20 | 0 | |
| TC-M4-xx | 21 | 0 | |
| TC-M5-xx | 21 | 0 | |
| TC-M6-xx | 12 | 0 | |
| TC-M7-xx | 83 | 3 | |
| TC-M8-xx | 2 | 5 | |
| TC-M9-xx | 24 | 0 | |
| Kiểm thử lại 10/12 | | | `testing/evidence/kiem-thu-lai/` |
| Đo tin cậy R1–R3 | | | `testing/evidence/tin-cay/` |
| Thử khả dụng | | | `testing/evidence/kha-dung/` |
| Hiệu năng (Lighthouse, JMeter, docker stats) | | | `testing/evidence/lighthouse-*.html`, `testing/jmeter/report1..3`, `docker-stats-jmeter.png` |
| Selenium, dashboard | | | `testing/evidence/selenium/`, `testing/evidence/dashboard/` |

![](../../testing/evidence/TC-M1-05_2.png){width=14cm}

Hình C.1. TC-M1-05 (BUG-05): bỏ trống SĐT, ô SĐT viền đỏ nhưng không có dòng thông báo lỗi (`testing/evidence/TC-M1-05_2.png`)

![](../../testing/evidence/TC-M2-04_4.png){width=12cm}

Hình C.2. TC-M2-04 (BUG-14): trang mở khi còn 35 phút, bấm hủy khi còn 24 phút vẫn hủy thành công (`testing/evidence/TC-M2-04_4.png`)

![](../../testing/evidence/TC-M6-03_0.png){width=14cm}

Hình C.3. TC-M6-03 (BUG-11): hồ sơ bn1 trước khi đặt lịch bằng email của bn1 (`testing/evidence/TC-M6-03_0.png`)

![](../../testing/evidence/TC-M6-03_2.png){width=14cm}

Hình C.4. TC-M6-03 (BUG-11): hồ sơ bn1 sau khi người khác đặt lịch bằng email bn1, họ tên và SĐT bị ghi đè (`testing/evidence/TC-M6-03_2.png`)

![](../../testing/evidence/TC-M8-05_1.png){width=15cm}

Hình C.5. TC-M8-05 (BUG-13): Calendar có 2 lịch cùng khung 9:00 của BS. An sau khi tạo lịch trùng qua API (`testing/evidence/TC-M8-05_1.png`)

![](../../testing/evidence/TC-M3-02_1.png){width=15cm}

Hình C.6. TC-M3-02: Calendar quản trị hiện hộp thoại "Scheduling Conflict" khi tạo lịch trùng giờ (`testing/evidence/TC-M3-02_1.png`)

![](../../testing/evidence/TC-M3-04_1b.png){width=15cm}

Hình C.7. TC-M3-04: thời lượng 4 phút bị từ chối "The appointment duration cannot be less than 5 minutes." (`testing/evidence/TC-M3-04_1b.png`)

![](../../testing/evidence/TC-M4-05_4.png){width=13cm}

Hình C.8. TC-M4-05: tên loại khám chứa mã HTML hiển thị dạng chữ ở bước xác nhận, không thực thi (`testing/evidence/TC-M4-05_4.png`)

![](../../testing/evidence/TC-M5-03_1.png){width=13cm}

Hình C.9. TC-M5-03: tên đăng nhập trùng bị từ chối (`testing/evidence/TC-M5-03_1.png`)

## Phụ lục D. Kịch bản kiểm thử tự động và công cụ

Các công cụ ngoài bài giảng (Postman, JMeter, Lighthouse, PHPStan) được giảng viên đồng ý cho dùng ngày 03/12/2026.

### D.1 Selenium IDE (`testing/selenium/smoke.side`)

Bảng D.1. Kịch bản "TC-M1-01 Dat lich hop le" (23 lệnh)

| # | Lệnh | Đích (target) | Giá trị (value) |
| --- | --- | --- | --- |
| 1 | `open` | `/index.php` |  |
| 2 | `setWindowSize` | `1280x900` |  |
| 3 | `waitForElementVisible` | `id=select-service` | `10000` |
| 4 | `select` | `id=select-service` | `label=Khám tổng quát` |
| 5 | `waitForElementVisible` | `id=select-provider` | `10000` |
| 6 | `select` | `id=select-provider` | `label=An Nguyễn Văn` |
| 7 | `click` | `id=button-next-1` |  |
| 8 | `waitForElementVisible` | `css=.flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)` | `10000` |
| 9 | `click` | `css=.flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)` |  |
| 10 | `waitForElementVisible` | `css=#available-hours .available-hour` | `15000` |
| 11 | `click` | `css=#available-hours .available-hour` |  |
| 12 | `click` | `id=button-next-2` |  |
| 13 | `executeScript` | `return 'selenium' + Date.now() + '@test.local'` | `email` |
| 14 | `waitForElementVisible` | `id=last-name` | `10000` |
| 15 | `type` | `id=last-name` | `Selenium` |
| 16 | `type` | `id=first-name` | `Tự Động` |
| 17 | `type` | `id=email` | `${email}` |
| 18 | `type` | `id=phone-number` | `0909000000` |
| 19 | `click` | `id=button-next-3` |  |
| 20 | `waitForElementVisible` | `id=book-appointment-submit` | `10000` |
| 21 | `click` | `id=book-appointment-submit` |  |
| 22 | `waitForElementVisible` | `css=h3.text-success` | `20000` |
| 23 | `assertText` | `css=h3.text-success` | `Your appointment has been successfully registered!` |

Bảng D.2. Kịch bản "TC-M1-05 Bo trong SDT" (19 lệnh)

| # | Lệnh | Đích (target) | Giá trị (value) |
| --- | --- | --- | --- |
| 1 | `open` | `/index.php` |  |
| 2 | `setWindowSize` | `1280x900` |  |
| 3 | `waitForElementVisible` | `id=select-service` | `10000` |
| 4 | `select` | `id=select-service` | `label=Khám tổng quát` |
| 5 | `select` | `id=select-provider` | `label=An Nguyễn Văn` |
| 6 | `click` | `id=button-next-1` |  |
| 7 | `waitForElementVisible` | `css=.flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)` | `10000` |
| 8 | `click` | `css=.flatpickr-day:not(.flatpickr-disabled):not(.prevMonthDay)` |  |
| 9 | `waitForElementVisible` | `css=#available-hours .available-hour` | `15000` |
| 10 | `click` | `css=#available-hours .available-hour` |  |
| 11 | `click` | `id=button-next-2` |  |
| 12 | `waitForElementVisible` | `id=last-name` | `10000` |
| 13 | `type` | `id=last-name` | `Trần` |
| 14 | `type` | `id=first-name` | `Lan` |
| 15 | `type` | `id=email` | `lan.tran@test.local` |
| 16 | `click` | `id=button-next-3` |  |
| 17 | `pause` | `1000` |  |
| 18 | `waitForElementNotVisible` | `id=book-appointment-submit` | `2000` |
| 19 | `assertElementPresent` | `css=#phone-number.is-invalid` |  |

Bảng D.3. Kịch bản "TC-M7-01 Dang nhap admin" (8 lệnh)

| # | Lệnh | Đích (target) | Giá trị (value) |
| --- | --- | --- | --- |
| 1 | `open` | `/index.php/login` |  |
| 2 | `setWindowSize` | `1280x900` |  |
| 3 | `waitForElementVisible` | `id=username` | `10000` |
| 4 | `type` | `id=username` | `admin` |
| 5 | `type` | `id=password` | `MAT_KHAU_ADMIN` |
| 6 | `click` | `id=login` |  |
| 7 | `waitForElementVisible` | `id=calendar` | `20000` |
| 8 | `assertElementPresent` | `id=calendar` |  |

Script chạy: `testing/selenium/chay-smoke.ps1` (selenium-side-runner, Chrome headless, đọc mật khẩu admin từ file riêng, ghi log); script chụp ảnh minh chứng: `testing/selenium/chup-anh.py`. Kết quả ở mục 4.9.

### D.2 Postman (`testing/postman/`, M8 REST API)

Bảng D.4. Các request trong bộ Postman

| Nhóm (test case) | Request | Phương thức | URL |
| --- | --- | --- | --- |
| TC-M8-01 Khong xac thuc | GET appointments khong auth | GET | `{{baseUrl}}/appointments` |
| TC-M8-01 Khong xac thuc | GET customers khong auth | GET | `{{baseUrl}}/customers` |
| TC-M8-02 Basic Auth dung | GET appointments | GET | `{{baseUrl}}/appointments` |
| TC-M8-02 Basic Auth dung | GET providers (lay id BS. An) | GET | `{{baseUrl}}/providers` |
| TC-M8-02 Basic Auth dung | GET services (lay id Kham tong quat) | GET | `{{baseUrl}}/services` |
| TC-M8-02 Basic Auth dung | GET customers (lay id bn3) | GET | `{{baseUrl}}/customers?q=bn3@test.local` |
| TC-M8-03 API gio trong | GET availabilities | GET | `{{baseUrl}}/availabilities?providerId={{providerId}}&serviceId={{serviceId}}&date={{date}}` |
| TC-M8-04 SDT khong hop le | POST customer phone=abc | POST | `{{baseUrl}}/customers` |
| TC-M8-05 Lich trung gio | POST appointment trung gio | POST | `{{baseUrl}}/appointments` |

Biến môi trường (`local.postman_environment.json`): `baseUrl` = http://localhost:8888/index.php/api/v1, tài khoản Basic Auth admin (mật khẩu không lưu trong repo).

### D.3 JMeter (`testing/jmeter/availabilities-load.jmx`)

Kế hoạch "EA - API gio trong, 20 nguoi dung dong thoi": Thread Group 20 luồng, ramp-up 5 giây, Loop Controller 10 vòng; mỗi vòng gọi `GET /availabilities` với Basic Auth admin; kiểm tra mã 200; Summary Report. Chạy chế độ non-GUI 3 lần, báo cáo HTML ở `testing/jmeter/report1..3`, kết quả ở `testing/jmeter/ket-qua-jmeter.md` và mục 3.5.

### D.4 Script đo tính tin cậy (`testing/tin-cay/`)

`do-tin-cay.bat` chạy R1 (đếm dữ liệu trước và sau `docker compose restart`, `down` + `up -d`), R2 (12 request sai qua REST API, script `script/r12.sh`) và R3 (truy vấn lịch chồng giờ, `script/r3q.sql`; đặt đồng thời bằng `script/r3.py`). Hướng dẫn và kết quả: `testing/tin-cay/huong-dan-do-tin-cay.md`, mục 3.3.

## Phụ lục E. Thử nghiệm khả dụng với 5 người dùng mới

Kịch bản đầy đủ: `testing/kha-dung/kich-ban-thu-nghiem-kha-dung.md`; kết quả: `testing/kha-dung/ket-qua-kha-dung-2026-12-09.md`; bảng ghi gốc: `testing/evidence/kha-dung/`. Thử nghiệm chạy ngày 09/12/2026 trên Docker máy trưởng nhóm, ngày đặt lịch thử D = 15/12/2026.

### E.1 Chỉ số đo

Đo Tính khả dụng (ISO 9126: Usability; ISO/IEC 25010: Usability) của luồng đặt lịch khám trên trang công khai, theo ngưỡng trong kế hoạch QA/QC mục 3.

| Mã | Đặc tính con (ISO 9126) | Chỉ số | Cách đo | Ngưỡng đạt |
| --- | --- | --- | --- | --- |
| KD-1 | Dễ vận hành | Thời gian người mới đặt xong 1 lịch (nhiệm vụ N1) | Bấm giờ từ lúc người thử nhìn thấy trang đến khi hiện "Your appointment has been successfully registered!" | ≤ 3 phút (180 giây), tính trung vị của 5 người, và không người nào quá 6 phút |
| KD-2 | Dễ hiểu | Tỉ lệ hoàn thành N1 không cần trợ giúp | Đếm người tự làm xong | 5/5 (100%) |
| KD-3 | Dễ học | Số lần thao tác sai / quay lại trong N1 | Người quan sát đếm theo bảng ở mục 5 | Ghi nhận, không đặt ngưỡng |
| KD-4 | Dễ hiểu, hấp dẫn | Điểm SUS (System Usability Scale, 10 câu, thang 0–100) | Phiếu mục 6 | ≥ 68 (mức trung bình thường dùng của SUS) |
| KD-5 | Dễ hiểu | Người thử có nhận ra giờ đang hiện theo múi giờ UTC hay không | Quan sát ở bước chọn giờ, hỏi lại sau buổi | Ghi nhận (gắn với quan sát ngày 05/12) |

Ngưỡng KD-4 là đề xuất của tài liệu này, chưa có trong kế hoạch QA/QC. Nếu nhóm không dùng SUS thì bỏ dòng này, chỉ giữ KD-1, KD-2.

### E.2 Thẻ nhiệm vụ

> "Bạn là bệnh nhân. Bạn muốn khám tổng quát với bác sĩ Nguyễn Văn An vào ngày D lúc <giờ của người thử>, theo giờ Việt Nam. Hãy dùng trang web này để đặt lịch, dùng thông tin trên thẻ. Hãy vừa làm vừa nói ra điều mình đang nghĩ. Tôi không thể hướng dẫn trong lúc bạn làm. Khi nào bạn cho là đã xong thì nói 'xong'."

Nhiệm vụ phụ (làm sau N1, không tính vào KD-1, chỉ ghi nhận):

- **N2 – Đổi lịch:** người điều phối mở email xác nhận của người thử trong Mailpit, đưa link "Reschedule / Cancel Appointment". "Hãy đổi lịch vừa đặt sang 1 tiếng sau."
- **N3 – Hủy lịch:** "Hãy hủy lịch này, lý do: bận việc."

Quy tắc khi quan sát:

- Không gợi ý, không chỉ chỗ bấm. Nếu người thử hỏi, trả lời "Bạn cứ làm như bạn nghĩ".
- Nếu người thử bế tắc quá 6 phút ở N1 thì dừng, ghi **Không hoàn thành**, rồi mới giải thích.
- Ghi đúng lời người thử khi họ phân vân (ví dụ "Timezone là gì?", "Bác sĩ An Nguyễn Văn là ai?").
- Sau N1, kiểm tra lịch thật trong Calendar admin (sau khi người thử rời máy): đúng ngày, đúng giờ Việt Nam hay bị lệch 7 tiếng do để múi giờ UTC.

### E.3 Bảng ghi kết quả

| Mã | Tuổi | Quen web (1–5) | Ít tiếng Anh | Thời gian N1 (giây, theo cột ghi) | Hoàn thành N1 (người quan sát ghi) | Lịch trong CSDL | Số lần sai | Để UTC? | N2 | N3 | SUS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ND1 | 36 | 2 | Có | 107 | Có trợ giúp | 15/12 08:00, BS. An, Khám tổng quát (đúng) | 7 | Có | Không | Không | 67,5 |
| ND2 | 20 | 5 | Không | 200 | Có | 15/12 08:30, BS. An, Khám tổng quát (đúng) | (trống) | Không | Không | Không | 72,5 |
| ND3 | 24 | 4 | Không | 135 | Có trợ giúp | Không còn (đã hủy ở N3) | 2 | Không | Không | Có | 72,5 |
| ND4 | 27 | 3 | Có | 122 | Có | 15/12 09:30, **BS. Bình, Tư vấn dinh dưỡng nhóm** (sai bác sĩ và loại khám) | (trống) | Không | Không | Không | 72,5 |
| ND5 | 30 | 3 | Có | 187 | Có trợ giúp | 15/12 **10:30**, **BS. Bình, Khám nhi** (sai giờ, bác sĩ, loại khám) | 2 | Có | Không | Không | 57,5 |

Điểm SUS đã tính lại từ 10 câu của từng người, khớp cột ghi.

### E.4 Tổng hợp

Cách tính KD-2 (Nam Anh chốt 09/12): "hoàn thành" = đặt đúng ngày, giờ, bác sĩ, loại khám như thẻ nhiệm vụ và không cần trợ giúp.

| Chỉ số | Kết quả | Ngưỡng | Đạt / Không đạt |
| --- | --- | --- | --- |
| KD-1 Trung vị thời gian N1 | 135 giây | ≤ 180 giây | Đạt |
| KD-1 Thời gian lớn nhất | 200 giây (ND2) | ≤ 360 giây | Đạt |
| KD-2 Hoàn thành đúng, không trợ giúp | 1/5 (ND2) | 5/5 | Không đạt |
| KD-3 Số lần sai / quay lại | ND1 7, ND3 2, ND5 2; ND2, ND4 không ghi | Ghi nhận | |
| KD-4 Điểm SUS trung bình | 68,5 (thấp nhất 57,5, cao nhất 72,5) | ≥ 68 | Đạt sát ngưỡng |
| KD-5 Để nguyên UTC | 2/5 theo cột ghi (ND1, ND5) | Ghi nhận | |
| Đặt nhầm bác sĩ / loại khám (từ CSDL) | 2/5 (ND4, ND5) | Ghi nhận | |
| N2 đổi lịch / N3 hủy lịch | 0/5 / 1/5 | Ghi nhận | |

### E.5 Điểm vướng lặp lại (từ 2 người trở lên)

- Ô múi giờ (Timezone) khó tìm hoặc khó hiểu: ND1, ND2, ND3, ND4 (ND1: "Lúc đầu tôi nghĩ đó là chọn quốc gia"; ND3: "ô đấy hơi thừa"; ND4: "nên để chọn quốc gia dễ tìm hơn").
- Muốn có tiếng Việt: ND1, ND4, ND5 cần; ND2, ND3 thấy có thì tốt. ND5 cần trợ giúp khi điền thông tin bằng tiếng Anh.
- Chọn nhầm bác sĩ hoặc loại khám: ND4, ND5 (từ CSDL; người thử không nhận ra).
- Ghi nhận khác (1 người): tên bác sĩ hiện ngược "An Nguyễn Văn" (ND1); chữ nhỏ khó nhìn (ND5).

### E.6 Điểm cần soát lại trong bảng ghi

- ND1: CSDL ghi giờ đặt 11:23:07, sớm hơn "Giờ bắt đầu" 11:23:16; hiệu Giờ xong − Giờ bắt đầu là 112 giây, cột ghi 107. ND2: hiệu 201 giây, cột ghi 200. Báo cáo dùng số ở cột ghi; trung vị không đổi (135 giây).
- ND1, ND5 ghi "Để UTC = Có" nhưng lịch lưu đúng giờ Việt Nam và hồ sơ lưu múi giờ Asia/Ho_Chi_Minh. Hai điều này mâu thuẫn; KD-5 cần xác nhận lại.
- N2 ghi "Không" cho cả 5 người: chưa rõ là không làm hay làm không xong.
- Cột "Minh chứng" trống ở cả 5 người.

## Phụ lục F. Tình huống kiểm soát chất lượng chức năng đăng nhập

Bản đầy đủ: `docs/06-qc-dang-nhap-xac-thuc.md` (quy trình, hướng dẫn công việc, biểu mẫu BM-01 đến BM-04, checklist, cấu hình CASE tool, test case, phân tích tĩnh) và báo cáo Word riêng `Bao-cao-tinh-huong-QC-dang-nhap.docx`; kết quả chạy: `testing/evidence/ket-qua-qc-dang-nhap-2026-12-05.md`. Tóm tắt ở mục 4.8.

### F.1 Quy trình QT-DN

| Bước | Hoạt động | Đầu vào | Đầu ra | Người thực hiện | Điều kiện chuyển bước |
| --- | --- | --- | --- | --- | --- |
| B1 | Xác định yêu cầu chất lượng đăng nhập | Đề bài, mục 0 tài liệu này, mã nguồn | Danh sách yêu cầu (đúng mật khẩu, sai mật khẩu, khóa, dữ liệu vào, phiên, khôi phục) | Phụ trách QC đăng nhập | Trưởng nhóm đồng ý danh sách |
| B2 | Phân tích tĩnh mã xử lý đăng nhập | Mã 1.6.1, checklist mục F.2, BM-03 | Phiếu phân tích tĩnh (mục F.3) | Phụ trách QC đăng nhập + người rà soát | Mỗi phát hiện có file:dòng và test case kiểm chứng |
| B3 | Thiết kế test case hợp lệ / không hợp lệ | Yêu cầu B1, phát hiện B2 | Test case  trên Sheet | Phụ trách QC đăng nhập | |
| B4 | Rà soát chéo test case và checklist | Test case, checklist | Ghi chú rà soát; danh sách case được duyệt | Người rà soát, trưởng nhóm | Không còn góp ý mở |
| B5 | Chuẩn bị môi trường và dữ liệu | `env/`, `env/seed.bat` | Hệ thống chạy ở http://localhost:8888, có tài khoản test | Người chạy test | Smoke test đăng nhập admin đạt (TC-M7-01) |
| B6 | Thực thi test case | Test case đã duyệt | BM-01 (nhật ký thực thi), ảnh minh chứng trong `testing/evidence/` | Chủ M7 và phụ trách QC đăng nhập | Mọi case có trạng thái |
| B7 | Ghi nhận và quản lý lỗi | Case Fail | Issue `BUG-xx` trên CASE tool  theo BM-02 | Người chạy test | Issue đủ trường bắt buộc |
| B8 | Phân loại lỗi | Issue mới | Mức độ, ưu tiên, đặc tính ISO 9126 đã chốt | Trưởng nhóm | |
| B9 | Kiểm thử lại / hồi quy | Lỗi đã phân loại; sau mỗi lần đổi cấu hình (bật CAPTCHA, reset môi trường) | Kết quả chạy lại | Người chạy test | |
| B10 | Tổng hợp và đánh giá | BM-01, issue, checklist | BM-04; số liệu cho dashboard và bảng đánh giá chất lượng | Trưởng nhóm | |

Vì nhóm không sửa mã nguồn, vòng đời lỗi kết thúc ở "Đã xác nhận → Đề xuất cải tiến → Đóng", không có bước "Đã sửa".

### F.2 Kết quả checklist bảo mật đăng nhập (28 mục, chạy 05/12/2026)

Các mục gắn test case lấy kết quả của test case đó (chạy ngày 04–05/12, xem sheet Test case). Các mục không gắn test case được kiểm tra riêng tối 05/12, xem `CL-checklist_log.txt`.

| Mã | Mục kiểm tra | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| CL-01 | Mật khẩu lưu dạng băm mạnh | Đạt | Cả 7 tài khoản trong `ea_user_settings` đều có hash bắt đầu bằng `$2y$12$`, dài 60 ký tự (bcrypt cost 12). Log không in hash. |
| CL-02 | Có độ dài tối thiểu | Đạt | Tạo thư ký với mật khẩu 6 ký tự bị từ chối: HTTP 400 "must be at least 7 characters long". Thêm TC-M5-02 Đạt. |
| CL-03 | Có yêu cầu độ phức tạp | Không đạt | Tạo thư ký `cl03.7` với mật khẩu `1234567` (7 chữ số): HTTP 201; đăng nhập vào được Calendar (`CL-03_1.png`). Tài khoản đã xóa ngay sau đó (HTTP 204). |
| CL-04 | Mật khẩu phân biệt hoa thường | Đạt | TC-M7-08 Đạt |
| CL-05 | Độ dài tối đa xử lý rõ ràng | Đạt | TC-M7-12 Đạt: 100 ký tự đăng nhập được, 101 ký tự bị từ chối. Thông báo hiện ở hộp thoại lỗi chung, đã ghi ở BUG-01. |
| CL-06 | Giới hạn số lần đăng nhập sai | Đạt | TC-M7-03 Đạt: lần thứ 6 bị HTTP 429. Giới hạn tính theo IP, xem CL-07. |
| CL-07 | Khóa theo tài khoản, không chỉ theo IP | Không đạt | TC-M7-14, BUG-08 |
| CL-08 | Admin khóa / vô hiệu hóa được tài khoản | Không đạt | TC-M7-16, BUG-03 |
| CL-09 | Thông báo rõ khi bị khóa, có thời gian mở | Không đạt | TC-M7-13, BUG-02 |
| CL-10 | Giới hạn áp dụng cho cả form và API | Không đạt | TC-M7-18, BUG-09 |
| CL-11 | CAPTCHA bật được, dùng một lần | Đạt | TC-M7-20 Đạt |
| CL-12 | Cache lỗi không làm tắt giới hạn | Chưa kiểm | Muốn kiểm phải làm hỏng thư mục cache trong container, tức là thay đổi môi trường, nên không làm. Vẫn là dự đoán từ code (SA-03). |
| CL-13 | Sai tên và sai mật khẩu cùng thông báo | Đạt | TC-M7-02 Đạt. CL-14 cũng cho thấy cùng thông báo "Invalid credentials provided, please try again." |
| CL-14 | Thời gian phản hồi không lộ tên đăng nhập | Không đạt | 10 cặp lần thử (xóa bộ đếm trước mỗi cặp). Tên không tồn tại: trung vị 239 ms (129–325 ms). Tên có tồn tại, sai mật khẩu: trung vị 354 ms (271–463 ms). Chênh khoảng 115 ms. Hai khoảng có chồng lên nhau nên một lần đo đơn lẻ chưa đủ phân biệt, nhưng đo lặp nhiều lần thì phân biệt được. |
| CL-15 | Kiểm tra dữ liệu vào ở server | Đạt | TC-M7-10: server từ chối dữ liệu sai định dạng (HTTP 400). Case Không đạt vì cách hiển thị, xem CL-17. |
| CL-16 | Chống SQL injection | Đạt | TC-M7-11 Đạt |
| CL-17 | Lỗi dữ liệu vào hiển thị cùng kiểu với sai mật khẩu | Không đạt | TC-M7-10, BUG-01 |
| CL-18 | Quy tắc tên đăng nhập lúc tạo khớp lúc đăng nhập | Không đạt | TC-M7-17, BUG-04 |
| CL-19 | Đổi mã phiên sau đăng nhập | Đạt | TC-M7-19 Đạt |
| CL-20 | Đăng xuất hủy phiên | Đạt | TC-M7-19 Đạt |
| CL-21 | Cookie có HttpOnly, SameSite, Secure | Đạt một phần | Sau khi đăng nhập: cookie `ea_session` và `csrf_cookie` đều có HttpOnly và SameSite=Lax, nhưng Secure=False (`CL-21_1.png`, log). Môi trường thử chạy HTTP; theo code, Secure chỉ bật khi base_url là https (config.php:432-433). |
| CL-22 | Phiên hết hạn khi không hoạt động | Không đạt | Cookie `ea_session` hết hạn sau 168 giờ (7 ngày). Container có `sess_expiration = 604800` (config.php:395). Không có cơ chế hết hạn khi không hoạt động riêng. |
| CL-23 | Chống CSRF ở form đăng nhập | Đạt | Gửi POST `login/validate` không có `csrf_token` (mật khẩu đúng): HTTP 403, không đăng nhập được (mở /calendar bị chuyển về /login). Đối chứng có token: HTTP 200. |
| CL-24 | Link đặt lại mật khẩu dùng một lần, có hạn | Đạt | TC-M7-04 Đạt. Lần kiểm CL-27 cũng dùng lại cùng link lần 2: bị từ chối (HTTP 500, thông báo lỗi chung). |
| CL-25 | Quên mật khẩu không lộ tài khoản tồn tại | Đạt | Ba trường hợp (tồn tại và đúng email / không tồn tại / tồn tại nhưng sai email) đều trả HTTP 200 `{"success":true}`. Chỉ trường hợp đầu có thư gửi đi (Mailpit: +1, +0, +0). |
| CL-26 | Giới hạn yêu cầu quên mật khẩu | Không đạt | 10 yêu cầu liên tiếp cho bs.binh đều HTTP 200; Mailpit nhận thêm 10 thư. Chỉ gặp giới hạn chung 100 request / 120 giây / IP: lúc 22:59:25, sau nhiều lần nạp trang và gửi yêu cầu liên tiếp trong 2 phút, trang /recovery trả HTTP 429 (EA_Controller.php:93). |
| CL-27 | Đặt lại mật khẩu hủy phiên cũ | Không đạt | Phiên A đăng nhập bs.binh. Dùng link trong thư để đặt mật khẩu mới (HTTP 200). Sau đó phiên A mở lại /calendar vẫn vào được (`CL-27_1.png`). Mật khẩu bs.binh đã đặt lại về như cũ và đã thử đăng nhập lại thành công. |
| CL-28 | Ghi log đăng nhập kèm IP, không ghi mật khẩu | Đạt một phần | `log_threshold = 1`, tức chỉ ghi lỗi. Log có 8 dòng "Login rate limit exceeded for IP: 172.19.0.1", không có dòng nào cho đăng nhập thành công hay thất bại thường. Không tìm thấy các mật khẩu thử (saimatkhau, Bacsi@123, Tamthoi@123, 1234567) trong log. |

Tổng: **14 Đạt, 2 Đạt một phần, 11 Không đạt, 1 Chưa kiểm** (28 mục). Dự đoán từ code ban đầu là 12 Đạt, 3 Đạt một phần, 10 Không đạt, 3 Cần kiểm. Chỗ khác chính:
- CL-14 thành Không đạt sau khi đo;
- CL-09 thành Không đạt vì thông báo khóa không nêu thời gian chờ (BUG-02);
- CL-28 thành Đạt một phần.

### F.3 Phát hiện phân tích tĩnh SA-01 đến SA-12: trạng thái sau khi chạy

| Mã | Trạng thái | Căn cứ |
| --- | --- | --- |
| SA-01 | Đã xác nhận | TC-M7-14 (BUG-08), TC-M7-16 (BUG-03), CL-07, CL-08 |
| SA-02 | Đã xác nhận | TC-M7-13 (BUG-02): thử lại khi đang bị khóa làm tính lại 5 phút; request HTTP 400 vẫn tăng bộ đếm (BUG-01) |
| SA-03 | Còn dự đoán | CL-12 chưa kiểm; PHPStan cảnh báo Login.php:201 là cảnh báo giả, không đủ để kết luận |
| SA-04 | Đã xác nhận | TC-M7-18 (BUG-09), CL-10 |
| SA-05 | Đã xác nhận | CL-14: chênh trung vị khoảng 115 ms giữa tên có và không tồn tại |
| SA-06 | Đã xác nhận | TC-M7-17 (BUG-04), CL-18 |
| SA-07 | Đã xác nhận | TC-M7-09, TC-M7-10 (BUG-01), TC-M7-13 (BUG-02) |
| SA-08 | Đã xác nhận | CL-03: mật khẩu `1234567` được chấp nhận và đăng nhập được |
| SA-09 | Đã xác nhận | CL-21 (Secure=False trên HTTP), CL-22 (phiên 168 giờ) |
| SA-10 | Đã xác nhận một phần | TC-M7-19 bước 3 đăng xuất bằng GET /index.php/logout. Chưa thử tấn công CSRF từ trang khác. |
| SA-11 | Đã xác nhận | CL-27 (phiên cũ còn hiệu lực sau khi đặt lại mật khẩu), CL-26 (không có giới hạn riêng) |
| SA-12 | Giữ nguyên (đọc mã) | Phát hiện về tính bảo trì, không kiểm bằng chạy thử được |

Không phát hiện nào bị bác bỏ.

Mô tả từng phát hiện SA-01 đến SA-12 (file:dòng, loại, ảnh hưởng, mức độ đề xuất) ở mục 6.3 của `docs/06-qc-dang-nhap-xac-thuc.md`.
