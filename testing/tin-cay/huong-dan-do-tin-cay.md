# Đo chỉ số Tính tin cậy (đầu việc 16)

Người phụ trách: Khiếu Hoàng Nam Anh. Hạn 09/12/2026. Chạy trên Docker `env/` của máy Nam Anh.

Tài liệu này là **cách đo và bảng ghi**. Cột kết quả chỉ điền từ file log thật do `do-tin-cay.bat` sinh ra hoặc từ quan sát khi chạy. Phần "Số liệu đã có" ở mục 4 là kết quả thật đã ghi trong các lần chạy test ngày 04–05/12.

## 1. Chỉ số và ngưỡng (kế hoạch QA/QC mục 3)

| Mã | Đặc tính con (ISO 9126) | Chỉ số | Ngưỡng |
| --- | --- | --- | --- |
| R1 | Khả năng phục hồi (Recoverability) | Tỉ lệ dữ liệu còn nguyên sau `docker compose restart` và sau `docker compose down` + `up -d` | 100% |
| R2 | Khả năng chịu lỗi (Fault tolerance) | Số phản hồi HTTP 5xx khi gửi dữ liệu sai | 0 |
| R3 | Độ hoàn thiện (Maturity) | Số lịch trùng giờ của cùng bác sĩ khi đặt đồng thời | 0 |

## 2. Cách chạy

1. Môi trường đang chạy (`env\start.bat`), có dữ liệu mẫu. Mật khẩu admin xem trong `admin.txt` trên máy Nam Anh.
2. Nếu mật khẩu admin có ký tự `&`, `%`, `^`, `|`, `<`, `>`: đổi tạm sang mật khẩu không có các ký tự này, vì file `.bat` không truyền đúng các ký tự đó.
3. Nhấp đúp `testing\tin-cay\do-tin-cay.bat`, nhập tên và mật khẩu admin. Script chạy khoảng 3 phút:
   - R1: đếm số lịch, người dùng, loại khám, cài đặt; `docker compose restart`; đếm lại; `docker compose down` rồi `up -d` (không có `-v`, không xóa dữ liệu); đếm lại; gọi trang đặt lịch.
   - R2: gửi 12 request sai qua REST API (thiếu trường, email sai, body không phải JSON, id không tồn tại, giờ kết thúc trước giờ bắt đầu, thời lượng âm, ngày sai định dạng) và ghi mã HTTP.
   - R3: truy vấn CSDL tìm các cặp lịch chồng giờ của cùng bác sĩ (bỏ qua loại khám nhóm và giờ bận).
4. Log nằm ở `testing\evidence\tin-cay\tin-cay-<ngày giờ>.txt`. Chụp thêm ảnh cửa sổ Docker Desktop trước và sau khi khởi động lại làm minh chứng (`R1_1.png`, `R1_2.png`).
5. Request nào trả HTTP 201 (tạo được bản ghi từ dữ liệu sai) thì đó là phát hiện mới: ghi vào bảng R2, chụp bản ghi trong trang quản trị, rồi xóa bản ghi đó.

Script chưa chạy thử trên Docker thật (môi trường soạn script không có Docker). Nếu dòng SQL báo lỗi tên cột, mở phpMyAdmin http://localhost:8080, xem tên cột của bảng `ea_appointments` / `ea_services` rồi sửa lệnh. Ghi lại lỗi đó, không bỏ qua bước.

### R3 thủ công: đặt đồng thời từ 3 trình duyệt

Script chỉ đếm lịch trùng có trong CSDL. Muốn có dữ liệu đặt đồng thời mới (ngoài TC-M1-06 đã chạy), làm thêm:

1. Mở 3 trình duyệt khác nhau (Chrome ẩn danh, Edge, Firefox) hoặc 3 máy cùng mạng LAN.
2. Cả 3 chọn Khám tổng quát, BS. An, cùng một ngày Thứ 2 – Thứ 6 tuần sau, cùng giờ 11:00, nhập 3 email khác nhau, dừng ở bước xác nhận.
3. Đếm ngược và bấm Confirm gần như cùng lúc (người thứ hai, thứ ba bấm trong vòng 1 giây).
4. Ghi mỗi trình duyệt nhận thông báo gì (DevTools > Network > `register`: mã HTTP và body), chụp ảnh.
5. Chạy lại `do-tin-cay.bat` (hoặc chỉ phần R3) để đếm lịch trùng. Lặp lại 3 lần với 3 giờ khác nhau.

## 3. Bảng ghi kết quả (điền từ log)

Ngày chạy: ………… Người chạy: ………… File log: …………

### R1. Phục hồi

| Thời điểm | Số lịch | Số người dùng | Số loại khám | Số cài đặt | id lịch lớn nhất | Trang đặt lịch (HTTP, giây) |
| --- | --- | --- | --- | --- | --- | --- |
| Trước khởi động lại | | | | | | |
| Sau `restart` | | | | | | |
| Sau `down` + `up -d` | | | | | | |

Tỉ lệ dữ liệu còn nguyên: ……… (100% nếu mọi số đếm bằng nhau). Đạt / Không đạt: ………

### R2. Dữ liệu sai qua API

| Mã | Request | Mong đợi | HTTP thực tế | 5xx? |
| --- | --- | --- | --- | --- |
| R2-01 | POST customers thiếu email | 4xx | | |
| R2-02 | POST customers email `abc` | 4xx | | |
| R2-03 | POST customers body không phải JSON | 4xx | | |
| R2-04 | POST appointments bác sĩ 9999 | 4xx | | |
| R2-05 | POST appointments kết thúc trước bắt đầu | 4xx | | |
| R2-06 | POST appointments ngày giờ `abc` | 4xx | | |
| R2-07 | GET appointments/999999 | 404 | | |
| R2-08 | PUT customers/999999 | 404 | | |
| R2-09 | DELETE appointments/999999 | 404 | | |
| R2-10 | POST services thời lượng -5 | 4xx | | |
| R2-11 | GET availabilities thiếu tham số | 4xx | | |
| R2-12 | GET availabilities ngày `abc` | 4xx | | |

Số phản hồi 5xx: ……… /12. Cộng với các lần HTTP 500 đã quan sát ở mục 4: ……… Đạt / Không đạt: ………

### R3. Đặt đồng thời

| Lần | Giờ thử | Trình duyệt 1 (HTTP, thông báo) | Trình duyệt 2 | Trình duyệt 3 | Số lịch tạo được | Lịch trùng (từ truy vấn R3) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |

## 4. Số liệu đã có từ các lần chạy test (kết quả thật)

| Chỉ số | Quan sát | Nguồn |
| --- | --- | --- |
| R2 – HTTP 500 khi dữ liệu nghiệp vụ không hợp lệ | Người thứ hai xác nhận khung giờ đã có người đặt nhận **HTTP 500** `"The requested appointment is unfortunately not available..."` | TC-M1-06, 05/12 19:17:25, `testing/evidence/ket-qua-chay-2026-12-05.md` |
| R2 – HTTP 500 | Bệnh nhân đặt lịch nằm trọn trong lịch đã có nhận **HTTP 500** `"This customer already has an appointment during the requested reservation period."` | TC-M1-07 bước 2, 05/12 |
| R2 – HTTP 500 | Dùng lại link đặt lại mật khẩu lần 2 bị từ chối bằng **HTTP 500**, thông báo lỗi chung | CL-27, `testing/evidence/ket-qua-qc-dang-nhap-2026-12-05.md` |
| R3 – đặt đồng thời trên trang công khai | 2 trình duyệt xác nhận cùng khung 07/12 10:00: chỉ 1 lịch được tạo, người sau bị từ chối. **0 lịch trùng** | TC-M1-06 |
| R3 – tạo lịch qua API | API tạo được lịch trùng giờ với lịch đã có của BS. An (HTTP 201), Calendar hiện 2 lịch 9:00 | TC-M8-05, BUG-13 (#42) |
| R3 – bệnh nhân | Cùng bệnh nhân có 2 lịch chồng 15 phút với 2 bác sĩ | TC-M1-07, BUG-06 (#34) |
| R1 | Chưa đo | |

Như vậy, ngay cả trước khi chạy script, R2 đã có ít nhất 3 lần HTTP 500 với dữ liệu sai (ngưỡng 0), và R3 đã có lịch trùng qua API. Kết luận cuối cho Tính tin cậy ghi ở Chương 3 sau khi có R1.
