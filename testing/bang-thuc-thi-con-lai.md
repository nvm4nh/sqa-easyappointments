# Bảng thực thi 43 test case chưa chạy (lập 05/12/2026)

Đã chạy 16/59 case (M7, ngày 04/12): Đạt 11, Không đạt 5 → BUG-01 (#28), BUG-02 (#29), BUG-03 (#30), BUG-04 (#31). Chi tiết: `testing/evidence/ket-qua-chay-2026-12-04.md` (PR #27).
Còn 43 case. Bảng này chỉ sắp **thứ tự chạy, phụ thuộc dữ liệu và thời điểm chạy được**. Bước, dữ liệu, kết quả mong đợi xem trên Sheet "Test case": https://claude.ai/artifact/PXTDJ41iEjA6k6mPuCvhHs

Các cột "Ngày giờ chạy", "Kết quả thực tế", "Trạng thái", "Mã lỗi", "Minh chứng" để trống: người chạy điền sau khi chạy thật trên Docker `env/` của mình. Không điền từ dự đoán.

## Lưu ý chung

1. **Hôm nay 05/12 là Thứ 7.** Theo `env/seed/seed-data.php:168-183`, BS. An làm T2–T6 08:00–17:00 (nghỉ trưa 12:00–13:00), BS. Bình làm T2–T7 08:00–12:00. Các case cần "giờ hiện tại nằm trong giờ làm việc của BS. An" (TC-M9-01, TC-M2-04) **chỉ chạy được từ Thứ 2 07/12, trong khoảng 08:00–16:00**. Các case còn lại chạy được ngay, đặt lịch vào ngày T2–T6 tuần tới (07–11/12).
2. Mỗi người chạy trên Docker máy mình, nên dữ liệu không đụng nhau giữa 3 máy. Trong một máy, giữ đúng thứ tự dưới đây vì case sau dùng dữ liệu case trước.
3. Case đổi cài đặt (M9, M5-05, M7-20) phải trả về mặc định ngay sau khi chạy, nếu không các case đặt lịch khác sẽ sai.
4. Case làm hỏng dữ liệu mẫu (TC-M6-03 ghi đè bn1, TC-M6-04 xóa bn2) chạy cuối. Nếu hỏng dữ liệu mẫu ngoài ý muốn: `env\reset.bat` (xóa toàn bộ, phải cài lại) rồi `env\seed.bat`.
5. Mỗi bước chụp ảnh, đặt tên `TC-Mx-yy_<n>.png`, để trong `testing/evidence/`. Ghi nguyên văn thông báo; với case API ghi mã HTTP và body.
6. Case Không đạt: tạo issue theo mẫu "Bug report", mã BUG tiếp theo là **BUG-05**. Cột "Nghi lỗi từ code" dưới đây là **dự đoán từ code** (`docs/02-ghi-chu-ma-nguon.md`), chưa phải kết quả.

## Nam Anh: M1, M2, M9 và 4 case M7 còn lại (19 case)

| STT | Mã | Phụ thuộc / dữ liệu cần có | Chạy được khi | Nghi lỗi từ code | Ngày giờ chạy | Kết quả thực tế | Trạng thái | Mã lỗi | Minh chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | TC-M1-02 | Một ngày T2–T6 BS. An chưa có lịch (đề xuất Thứ 3 08/12). Ghi đủ danh sách khung giờ: Phượng cần để đối chiếu ở TC-M8-03 | Ngay | | | | | | |
| 2 | TC-M1-03 | Thứ 7 12/12, CN 13/12, một ngày T2–T6 | Ngay | | | | | | |
| 3 | TC-M1-01 | Mailpit đang chạy. Đề xuất Thứ 2 07/12 09:00 | Ngay | Tên bác sĩ hiện ngược "An Nguyễn Văn" (`booking.js:391`), ghi vào quan sát khả dụng | | | | | |
| 4 | TC-M1-04 | Sau TC-M1-01, cùng ngày | Ngay | | | | | | |
| 5 | TC-M1-05 | | Ngay | | | | | | |
| 6 | TC-M1-06 | Hai trình duyệt khác nhau, bn1 và bn2, cùng một ngày 10:00 | Ngay | | | | | | |
| 7 | TC-M1-07 | Ngày X: T2–T6 mà cả hai bác sĩ còn trống 10:30–11:05 (đề xuất Thứ 4 09/12), bn3 | Ngay | Bước 3 lịch chồng một phần vẫn đặt được (`Booking.php:504-505`) | | | | | |
| 8 | TC-M2-01 | Lịch của TC-M1-01 và email trong Mailpit | Ngay | | | | | | |
| 9 | TC-M2-02 | Lịch sau TC-M2-01 | Ngay | | | | | | |
| 10 | TC-M2-03 | Một lịch còn hiệu lực (dùng lịch của bn1 ở TC-M1-06) | Ngay | | | | | | |
| 11 | TC-M9-04 | Trả cài đặt form về mặc định sau khi chạy | Ngay | | | | | | |
| 12 | TC-M9-02 | Trả giới hạn về 90 ngày sau khi chạy | Ngay | | | | | | |
| 13 | TC-M9-03 | Có một lịch còn link đổi lịch trong email. Tắt lại "Disable booking" sau khi chạy | Ngay | | | | | | |
| 14 | TC-M7-19 | DevTools > Application > Cookies | Ngay | | | | | | |
| 15 | TC-M7-18 | curl hoặc Postman (ngoài bài giảng, giảng viên đã đồng ý 03/12) | Ngay | Không bị chặn sau 10 lần sai (`Api.php:78-90`, SA-04 #18) | | | | | |
| 16 | TC-M7-20 | Bật "Require CAPTCHA"; người thật đọc CAPTCHA, không tự động được. Tắt lại sau khi chạy | Ngay | | | | | | |
| 17 | TC-M7-14 | IP thứ hai (máy khác trong LAN hoặc HD-05) | Khi có máy thứ hai | Đăng nhập được từ IP khác (`Login.php:207`, SA-01 #15) | | | | | |
| 18 | TC-M9-01 | Hôm nay BS. An chưa có lịch | **Thứ 2 07/12, 08:00–16:00** | | | | | | |
| 19 | TC-M2-04 | Admin tạo 2 lịch bn2 ở +25 và +35 phút; cần ngồi chờ thêm 10 phút | **Thứ 2 07/12, 08:00–16:00** | | | | | | |

## Hoàn: M3, M4, M5 (15 case)

| STT | Mã | Phụ thuộc / dữ liệu cần có | Chạy được khi | Nghi lỗi từ code | Ngày giờ chạy | Kết quả thực tế | Trạng thái | Mã lỗi | Minh chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | TC-M3-01 | Đề xuất Thứ 2 07/12 15:00, bn2 | Ngay | | | | | | |
| 2 | TC-M3-02 | Sau TC-M3-01 | Ngay | Không có cảnh báo trùng lịch (điểm nghi lỗi 4) | | | | | |
| 3 | TC-M3-03 | Sau TC-M3-02 | Ngay | | | | | | |
| 4 | TC-M3-04 | | Ngay | | | | | | |
| 5 | TC-M3-05 | Ngày Y: T2–T6 BS. An trống buổi chiều (đề xuất Thứ 3 08/12) | Ngay | | | | | | |
| 6 | TC-M4-01 | | Ngay | | | | | | |
| 7 | TC-M4-02 | | Ngay | | | | | | |
| 8 | TC-M4-03 | | Ngay | | | | | | |
| 9 | TC-M4-05 | Không bấm OK nếu có alert; chụp ảnh | Ngay | | | | | | |
| 10 | TC-M4-04 | "Tư vấn dinh dưỡng nhóm", BS. Bình 09:00 một ngày T2–T7 (đề xuất Thứ 4 09/12); 6 email nhom1…nhom6 | Ngay | | | | | | |
| 11 | TC-M5-01 | | Ngay | | | | | | |
| 12 | TC-M5-02 | | Ngay | | | | | | |
| 13 | TC-M5-03 | | Ngay | | | | | | |
| 14 | TC-M5-04 | Ngày Z = Thứ 4 tuần tới (09/12 nếu chạy trước 07/12); Thứ 7 12/12 làm thêm 08:00–10:00. Xóa ngoại lệ sau khi chạy | Ngay | | | | | | |
| 15 | TC-M5-05 | Ngày W: T2–T6 tuần tới. **Xóa blocked period ngay sau khi chạy** | Ngay | | | | | | |

## Phượng: M6, M8 (9 case)

| STT | Mã | Phụ thuộc / dữ liệu cần có | Chạy được khi | Nghi lỗi từ code | Ngày giờ chạy | Kết quả thực tế | Trạng thái | Mã lỗi | Minh chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | TC-M8-01 | Postman (`testing/postman/`) hoặc curl | Ngay | | | | | | |
| 2 | TC-M8-02 | Có ít nhất 1 lịch hẹn: tạo 1 lịch cho bn2 trước (cũng dùng cho TC-M6-04). Ghi id BS. An, id "Khám tổng quát" | Ngay | | | | | | |
| 3 | TC-M6-01 | | Ngay | | | | | | |
| 4 | TC-M6-02 | | Ngay | | | | | | |
| 5 | TC-M8-04 | | Ngay | API nhận `"phone":"abc"` (điểm nghi lỗi 3) | | | | | |
| 6 | TC-M8-05 | Thời điểm T lấy từ TC-M8-02 | Ngay | API tạo được lịch trùng (điểm nghi lỗi 4) | | | | | |
| 7 | TC-M8-03 | Tự ghi danh sách khung giờ trên trang đặt lịch của máy mình cho cùng ngày (cách làm như TC-M1-02) rồi gọi API ngay sau đó | Ngay | | | | | | |
| 8 | TC-M6-03 | Chụp hồ sơ bn1 trước. Sau khi chạy, sửa hồ sơ bn1 về tên "Một Bệnh nhân", SĐT 0900000001 | Ngay | Hồ sơ bn1 bị ghi đè (điểm nghi lỗi 2) | | | | | |
| 9 | TC-M6-04 | bn2 có lịch hẹn (từ bước 2). Chạy cuối vì xóa bn2 | Ngay | | | | | | |

TC-M7-01 đến TC-M7-06 của Phượng đã chạy ngày 04/12 trên máy Nam Anh.

## Gửi kết quả

Mỗi người gửi vào thread của nhóm (hoặc đẩy lên nhánh riêng như `ket-qua-chay-04-12`): bảng trên đã điền và thư mục ảnh. Claude sẽ ghi vào Sheet "Test case", tạo BUG-05 trở đi trên GitHub Issues và Sheet "Bug report". Không ghi kết quả nào chưa chạy thật.
