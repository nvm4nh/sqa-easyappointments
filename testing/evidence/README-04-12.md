# Minh chứng chạy test case đăng nhập M7 – 04/12/2026

Kết quả chi tiết: [ket-qua-chay-2026-12-04.md](ket-qua-chay-2026-12-04.md). Dữ liệu mẫu đã nạp: [T0.2-seed-output.txt](T0.2-seed-output.txt).
Ảnh chụp bằng Playwright (Chromium headless, 1366×850, ảnh toàn trang). (*) = chụp lại lúc 15:49 ngày 04/12, xem mục "Chụp lại minh chứng 04/12".

| Case | Kết quả | Ảnh | Nội dung |
| --- | --- | --- | --- |
| TC-M7-01 | Đạt | `TC-M7-01_1.png` | Trang đăng nhập |
| | | `_2.png` | Calendar sau khi admin đăng nhập, menu Calendar/Customers/Services/Users |
| | | `_3.png` | Menu thả xuống "Quan Tri" có Settings |
| TC-M7-02 | Đạt | `TC-M7-02_1.png` | `bs.an` sai mật khẩu: "Login failed, ..." trên form |
| | | `_2.png` | Tài khoản không tồn tại: cùng thông báo |
| TC-M7-03 | Đạt | `TC-M7-03_1` … `_5.png` | 5 lần sai, dòng báo "Login failed, ..." (ảnh 2–5 giống nhau) |
| | | `_6.png` | Lần 6 (mật khẩu đúng): hộp thoại "Too many login attempts..." |
| | | `_7.png` | Sau hơn 5 phút: vào Calendar |
| TC-M7-04 | Đạt | `TC-M7-04_1.png` | Trang "Forgot Your Password?" |
| | | `_2.png` | Thông báo đã gửi link đặt lại |
| | | `_3.png` (*) | Thư "Password Reset Request" trong Mailpit |
| | | `_4.png` | Mở link lần 1: form đặt mật khẩu mới |
| | | `_5.png` | Sau khi đặt lại: về trang đăng nhập |
| | | `_6.png` | Mở link lần 2: "The password reset link is invalid or has expired..." |
| | | `_7.png` | Đăng nhập bằng mật khẩu mới: vào Calendar |
| TC-M7-05 | Đạt | `TC-M7-05_1.png` | bs.an vào Calendar |
| | | `_2.png` | Menu bs.an: không có Settings, Services, Users |
| | | `_3/_4/_5.png` | `/services`, `/providers`, `/general_settings`: trang "Forbidden" (3 ảnh giống nhau) |
| TC-M7-06 | Đạt (có ghi chú) | `TC-M7-06_1.png`, `_2.png` | letan.ha vào Calendar, menu Calendar/Customers |
| | | `_3_all.png` (*) | Lọc "All": chỉ lịch 16:00 của bs.an, khung 16:30 (lịch bs.binh) trống |
| | | `_3_4.png` (*) | Lọc "An Nguyễn Văn": lịch 16:00 |
| | | `_3_2.png` (*) | Lọc "Khám tổng quát": lịch 16:00 |
| | | `_3_3.png` (*) | Lọc "Tái khám": không có lịch |
| | | `_4.png` | Hồ sơ bn3: "No records found", có nút Save/Delete |
| TC-M7-07 | Đạt | `TC-M7-07_1.png` | bs.an vào Calendar |
| | | `_2.png` | Trang "Log Out" |
| | | `_3.png` | letan.ha vào Calendar |
| TC-M7-08 | Đạt | `TC-M7-08_1.png` | Sai chữ hoa/thường: "Login failed, ..." |
| TC-M7-09 | Không đạt | `TC-M7-09_a.png` | Tên trống: bong bóng "Please fill out this field." |
| | | `_b.png` | Mật khẩu trống: bong bóng ở ô Password |
| | | `_c.png` | Dấu cách: hộp thoại lỗi chung "Invalid credentials..." |
| TC-M7-10 | Không đạt | `TC-M7-10_1` … `_4.png` | `bs an`, `nguyễn`, `<script>…`, 256 ký tự: hộp thoại lỗi chung |
| TC-M7-11 | Đạt | `TC-M7-11_1.png` | Chuỗi SQL injection: "Login failed, ..." |
| TC-M7-12 | Đạt | `TC-M7-12_a.png` | Mật khẩu 100 ký tự: vào Calendar (Dai Test) |
| | | `_b.png` | 101 ký tự: hộp thoại lỗi "Invalid credentials..." |
| TC-M7-13 | Không đạt | `TC-M7-13_1` … `_5.png` | 5 lần sai |
| | | `_6.png`, `_7.png` | Bị chặn ngay và sau 4 phút: "Too many login attempts..." |
| | | `_8.png` | Sau 5 phút 7 giây: vào Calendar |
| TC-M7-15 | Đạt | `TC-M7-15_1` … `_4.png`, `_6` … `_9.png` | 4 lần sai mỗi vòng |
| | | `_5.png`, `_10.png` | Lần 5 đúng: vào Calendar |
| TC-M7-16 | Không đạt | `TC-M7-16_1.png` | Danh sách Providers |
| | | `_2/_3/_4.png` | Form sửa bs.binh, không có tùy chọn khóa (3 ảnh giống nhau) |
| TC-M7-17 | Không đạt | `TC-M7-17_1.png` | Form tạo Secretary username `le tan` |
| | | `_2.png` | "Secretary saved successfully." |
| | | `_3.png` | Đăng nhập `le tan`: hộp thoại lỗi "Invalid credentials..." |
| | | `_4.png`, `_5.png` | Dọn dẹp: xác nhận xóa, "Secretary deleted successfully." |
