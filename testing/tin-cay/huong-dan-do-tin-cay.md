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

## 3. Kết quả chạy ngày 09/12/2026 (18:50–18:57, Docker máy Nam Anh)

Log: `testing/evidence/tin-cay/tin-cay-20261209-185010.txt`. Script dùng để chạy: `testing/tin-cay/script/` (các lệnh của `do-tin-cay.bat` chạy lần lượt; R3 bằng Python + Playwright). Sai khác so với script gốc (đã ghi trong log): R2 ghi thêm body phản hồi; bước R1b dùng `docker compose up -d app mailpit` vì cổng 8080 của phpMyAdmin đang bị phần mềm khác chiếm (không dùng `-v`, volume CSDL còn nguyên).

### R1. Phục hồi: Đạt

| Thời điểm | Số lịch | Số người dùng | Số loại khám | Số cài đặt | id lịch lớn nhất | Trang đặt lịch |
| --- | --- | --- | --- | --- | --- | --- |
| Trước khởi động lại | 13 | 23 | 5 | 80 | 25 | HTTP 200, 0,086 s |
| Sau `restart` | 13 | 23 | 5 | 80 | 25 | HTTP 200, 0,160 s |
| Sau `down` + `up -d` | 13 | 23 | 5 | 80 | 25 | HTTP 200, 0,092 s |

Dữ liệu còn nguyên 100%. Ghi chú: Mailpit không có volume nên email cũ trong hộp thư mất sau bước `down`; container phpMyAdmin (trước đó chưa chạy được) bị xóa ở bước `down`. Ảnh R1_1.png, R1_2.png là output `docker compose ps -a` và `docker volume ls` tại thời điểm chạy.

### R2. Dữ liệu sai qua API: Không đạt (3/12 trả 5xx)

| Mã | Request | Mong đợi | HTTP thực tế | 5xx? |
| --- | --- | --- | --- | --- |
| R2-01 | POST customers thiếu email | 4xx | 400 | |
| R2-02 | POST customers email `abc` | 4xx | 400 | |
| R2-03 | POST customers body không phải JSON | 4xx | **500** (lỗi chung) | Có |
| R2-04 | POST appointments bác sĩ 9999 | 4xx | 400 | |
| R2-05 | POST appointments kết thúc trước bắt đầu | 4xx | 400 | |
| R2-06 | POST appointments ngày giờ `abc` | 4xx | 400 | |
| R2-07 | GET appointments/999999 | 404 | 404 | |
| R2-08 | PUT customers/999999 | 404 | 404 | |
| R2-09 | DELETE appointments/999999 | 404 | 404 | |
| R2-10 | POST services thời lượng -5 | 4xx | 400 | |
| R2-11 | GET availabilities thiếu tham số | 4xx | **500** | Có |
| R2-12 | GET availabilities ngày `abc` | 4xx | **500**, body lộ lỗi SQL `Incorrect DATETIME value: 'abc 00:00:00'` | Có |

Không request nào trả 201. → BUG-16 (#50).

### R3. Đặt đồng thời: Không đạt (2 cặp lịch trùng)

Khám tổng quát, BS. An, 16/12/2026, múi giờ Asia/Ho_Chi_Minh; 3 Chromium độc lập, 3 lần bấm Confirm lệch nhau dưới 0,06 giây. Truy vấn R3 trước khi chạy: 0 cặp.

| Lần | Giờ | Trình duyệt 1 | Trình duyệt 2 | Trình duyệt 3 | Số lịch tạo được | Lịch trùng |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 11:00 | 200 (id 29) | 200 (id 30) | 500 "not available" | 2 | 1 cặp (29–30) |
| 2 | 11:30 | 200 (id 31) | 200 (id 32) | 500 | 2 | 1 cặp (31–32) |
| 3 | 13:00 | 200 (id 33) | 500 | 500 | 1 | 0 |

Truy vấn R3 sau 3 lần: 2 cặp. → BUG-15 (#49). Hai lần chạy thử trước đó bị lỗi script (request tới máy chủ nhưng script không đọc được mã HTTP; một lần tạo 2 lịch trùng id 26, 27), ghi đầy đủ trong log, không tính vào bảng. Đã xóa toàn bộ lịch thử (id 26–33) và bệnh nhân dongthoi* qua API (HTTP 204); số đếm quay về 13/23/5/80.

## 4. Số liệu đã có từ các lần chạy test (kết quả thật)

| Chỉ số | Quan sát | Nguồn |
| --- | --- | --- |
| R2 – HTTP 500 khi dữ liệu nghiệp vụ không hợp lệ | Người thứ hai xác nhận khung giờ đã có người đặt nhận **HTTP 500** `"The requested appointment is unfortunately not available..."` | TC-M1-06, 05/12 19:17:25, `testing/evidence/ket-qua-chay-2026-12-05.md` |
| R2 – HTTP 500 | Bệnh nhân đặt lịch nằm trọn trong lịch đã có nhận **HTTP 500** `"This customer already has an appointment during the requested reservation period."` | TC-M1-07 bước 2, 05/12 |
| R2 – HTTP 500 | Dùng lại link đặt lại mật khẩu lần 2 bị từ chối bằng **HTTP 500**, thông báo lỗi chung | CL-27, `testing/evidence/ket-qua-qc-dang-nhap-2026-12-05.md` |
| R3 – đặt đồng thời trên trang công khai | 2 trình duyệt xác nhận cùng khung 07/12 10:00: chỉ 1 lịch được tạo, người sau bị từ chối. **0 lịch trùng** | TC-M1-06 |
| R3 – tạo lịch qua API | API tạo được lịch trùng giờ với lịch đã có của BS. An (HTTP 201), Calendar hiện 2 lịch 9:00 | TC-M8-05, BUG-13 (#42) |
| R3 – bệnh nhân | Cùng bệnh nhân có 2 lịch chồng 15 phút với 2 bác sĩ | TC-M1-07, BUG-06 (#34) |
| R1 | Đạt 100% (mục 3) | Log 09/12 |

Như vậy, ngay cả trước khi chạy script, R2 đã có ít nhất 3 lần HTTP 500 với dữ liệu sai (ngưỡng 0), và R3 đã có lịch trùng qua API. Kết luận cuối cho Tính tin cậy ghi ở Chương 3 sau khi có R1.
