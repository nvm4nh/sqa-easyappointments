# Kiểm thử lại (tái hiện) 16 lỗi trên môi trường sạch, 10/12/2026 (đầu việc 9)

## Môi trường

- Máy Nam Anh (Windows 11, Docker Desktop), Easy!Appointments 1.6.1 dựng từ `env/` nhưng chạy thành một bản cài **mới hoàn toàn**: `docker compose -p sqa-ea-retest up -d --build app mysql mailpit` (volume CSDL mới, rỗng). Bản cài cũ `sqa-ea` được dừng (`docker compose stop`, không xóa dữ liệu) trong lúc chạy và bật lại sau khi xong.
- Cài đặt qua trình cài web lúc 10:17 (`00_cai-dat.png`), nhập dữ liệu mẫu bằng `env/seed/seed-data.php` (`01_seed-output.txt`): BS. An id 4, BS. Bình id 5, lễ tân Hà id 6, bệnh nhân bn1–bn3 id 7–9, loại khám id 2–5, giống bản cài dùng cho lần chạy 04–05/12.
- Công cụ: Playwright 1.x (Chromium headless) và `urllib` của Python, script trong `script/`. Mật khẩu admin đọc từ file cục bộ, không ghi trong script.
- Thời gian chạy: 10:17–10:30 ngày 10/12/2026.

## Kết quả

| Lỗi | Test case | Cách tái hiện lần này | Kết quả 10/12 | Minh chứng |
| --- | --- | --- | --- | --- |
| BUG-01 | TC-M7-09, -10 | Đăng nhập `bs an` / `Abc@12345` và `bs.an` / `saimatkhau` | Tái hiện: tên có dấu cách trả HTTP 400 (hộp thoại "The operation could not be completed"), sai mật khẩu trả HTTP 200 | `log-A-dang-nhap-api.txt`, `BUG-01_1.png`, `BUG-01_2.png` |
| BUG-02 | TC-M7-13 | 5 lần sai, lần 6 đúng; chờ 65 giây, thử lại đúng | Tái hiện: thông báo "Too many login attempts. Please try again in a few minutes." (không nêu thời gian, tiếng Anh); lần thử lại khi đang khóa vẫn HTTP 429 và file bộ đếm được ghi lại với `time` mới (1796872730 → 1796872798, `ttl` 300), tức thời gian khóa tính lại | `log-A-dang-nhap-api.txt`, `BUG-02_1.png` |
| BUG-03 | TC-M7-16 | Mở form thêm bác sĩ, xem cột bảng `ea_user_settings` | Tái hiện: form không có trường khóa / vô hiệu hóa; bảng không có cột trạng thái tài khoản | `log-B-dat-lich-quan-tri.txt`, `BUG-03_1.png` |
| BUG-04 | TC-M7-17 | Tạo lễ tân username `le tan` (lần này tạo qua REST API thay cho form), đăng nhập `le tan` / `Letan@123` | Tái hiện: tạo thành công (HTTP 201, id 10), đăng nhập trả HTTP 400 | `log-A-dang-nhap-api.txt`, `BUG-04_1.png` |
| BUG-05 | TC-M1-05 | Bước nhập thông tin: để trống SĐT, rồi nhập `abc` | Tái hiện: ô SĐT chỉ có class `is-invalid` (tô đỏ), không có dòng thông báo; trang có 0 phần tử `#form-message` | `log-B-dat-lich-quan-tri.txt`, `BUG-05_1.png`, `BUG-05_2.png` |
| BUG-06 | TC-M1-07 | bn3 đặt 15/12: Khám tổng quát BS. An 10:30; Khám nhi BS. Bình 10:30; Khám nhi BS. Bình 10:45 | Tái hiện: lịch 10:30–10:50 (nằm trọn) bị chặn, lịch 10:45–11:05 (chồng một phần) được tạo (id 5) | `log-B-dat-lich-quan-tri.txt`, `BUG-06_1..3.png` |
| BUG-07 | TC-M2-03 | Hủy lịch id 4: lý do trống, rồi lý do 3 dấu cách | Tái hiện: lý do trống chỉ giữ hộp thoại, không có thông báo; lý do 3 dấu cách hủy thành công, lịch bị xóa | `log-B-dat-lich-quan-tri.txt`, `BUG-07_1.png`, `BUG-07_2.png` |
| BUG-08 | TC-M7-14 | IP A (172.20.0.1) sai 5 lần; IP B (container curl 172.20.0.5) đăng nhập đúng | Tái hiện: IP A bị chặn HTTP 429, IP B đăng nhập thành công và vào được Calendar (HTTP 200) | `log-A-dang-nhap-api.txt`, `BUG-08_1.png` |
| BUG-09 | TC-M7-18 | Gọi API 10 lần sai mật khẩu, lần 11 đúng | Tái hiện: 10 lần HTTP 401, lần 11 HTTP 200; không có file bộ đếm | `log-A-dang-nhap-api.txt` |
| BUG-10 | TC-M6-02 | Admin thêm bệnh nhân "Nam Hoàng", email `bn2@test.local`, SĐT 0933333333 | Tái hiện: không có thông báo trùng; hồ sơ id 8 "Hai Bệnh nhân" bị ghi đè thành "Nam Hoàng", 0933333333 | `log-B-dat-lich-quan-tri.txt`, `BUG-10_1.png` |
| BUG-11 | TC-M6-03 | Trang đặt lịch, email `bn1@test.local`, tên "Kẻ Mạo Danh", SĐT 0999999999 | Tái hiện: HTTP 200, hồ sơ id 7 đổi từ "Một Bệnh nhân", 0900000001 thành "Kẻ Mạo Danh", 0999999999 | `log-B-dat-lich-quan-tri.txt`, `BUG-11_1.png` |
| BUG-12 | TC-M8-04 | POST `/api/v1/customers` với `phone` = `abc` | Tái hiện: HTTP 201, CSDL lưu `abc` | `log-A-dang-nhap-api.txt` |
| BUG-13 | TC-M8-05 | POST 2 lịch cùng BS. An 14/12 09:00–09:30 (bn1, bn3) | Tái hiện: cả hai HTTP 201 (id 1, 2) | `log-A-dang-nhap-api.txt` |
| BUG-14 | TC-M2-04 | Tạo lịch bn2 lúc 10:56; mở link đổi lịch lúc còn 35 phút; khi còn 29 phút bấm Cancel ở tab cũ | Tái hiện: mở lại link lúc còn 29 phút thì bị chặn ("cannot be changed less than 00:30 hours in advance"), nhưng tab mở từ trước vẫn hủy được, lịch bị xóa | `log-BUG-14.txt`, `BUG-14_1..3.png` |
| BUG-15 | Đo tin cậy R3 | 3 trình duyệt cùng bấm Confirm (lệch ≤ 0,13 giây), BS. An, 10 lần (16/12 × 3 giờ, 17/12 × 7 giờ) | Tái hiện 1/10 lần: lần 8 (17/12 14:00) hai trình duyệt cùng nhận HTTP 200, tạo 2 lịch trùng (id 14, 15); 9 lần còn lại chỉ 1 lịch được tạo. Truy vấn R3 trên CSDL sạch trả 2 cặp: (1, 2) do BUG-13 và (14, 15) do BUG-15 | `log-BUG-15-lan1-3.txt`, `log-BUG-15-lan4-10.txt`, `BUG-15_lan*_td*.png` |
| BUG-16 | Đo tin cậy R2 | R2-03 body không phải JSON; R2-11 availabilities không tham số; R2-12 `date=abc` | Tái hiện: cả 3 trả HTTP 500; R2-12 lộ câu lỗi `Incorrect DATETIME value: 'abc 00:00:00'` | `log-A-dang-nhap-api.txt` |

**Tổng hợp:** 16/16 lỗi tái hiện được trên môi trường sạch ngày 10/12/2026. BUG-15 là lỗi tranh chấp phụ thuộc thời điểm: lần này tái hiện 1/10 lần (ngày 09/12 là 2/3 lần trên CSDL nhiều dữ liệu hơn).

## Khác biệt so với lần chạy đầu

- BUG-04: tạo tài khoản qua REST API (`POST /api/v1/secretaries`) thay cho form Users → Secretaries; cả hai cùng lưu qua `Secretaries_model`.
- BUG-02: chờ 65 giây thay cho 4 phút; kiểm tra việc gia hạn khóa bằng trường `time` trong file bộ đếm thay cho việc chờ hết 5 phút.
- BUG-14: thay "ngoại lệ giờ làm buổi tối" bằng lịch tạo qua API trong giờ làm của BS. An (10:56 ngày 10/12).
