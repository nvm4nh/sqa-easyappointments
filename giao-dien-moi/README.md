# Giao diện mới cho phòng khám (đề xuất cải tiến)

Thư mục này hiện thực bản mockup giao diện đã duyệt (hướng 1, 2, 4, 5: y tế sạch sẽ, đặt lịch theo thẻ 4 bước, bảng điều khiển hiện đại, nhận diện phòng khám). Đây là **đề xuất cải tiến tính khả dụng** cho chương giải pháp của báo cáo, không phải một phần của hệ thống được kiểm thử.

Nguyên tắc của đồ án vẫn giữ nguyên: **không sửa mã nguồn Easy!Appointments 1.6.1**. Mọi kết quả kiểm thử chính thức vẫn chạy trên giao diện gốc (theme `default`).

Mockup gốc: https://claude.ai/artifact/TurMZJRHtiQaSUnsKmrpce

## Gồm hai phần

| Phần | Ở đâu | Làm được gì | Giới hạn |
| --- | --- | --- | --- |
| Theme CSS `phongkham` | `theme/phongkham.css` | Đổi giao diện **hệ thống thật**: phông Be Vietnam Pro, màu xanh ngọc, bo góc; trang đặt lịch có thanh tiến trình 4 bước có tên bước, khung giờ dạng lưới nút bấm, thẻ tóm tắt ở bước xác nhận, chân trang màu đậm; trang quản trị có thanh menu nền trắng, thanh công cụ lịch sáng, lịch hẹn chữ trắng bo góc; **chế độ tối tự động** cho trang quản trị theo cài đặt của máy | Chỉ là CSS nên không thêm được chức năng hay chữ mới: chữ vẫn tiếng Anh (bản 1.6.1 không có gói tiếng Việt), không có menu bên trái, ô thống kê hay nút bật chế độ tối |
| Trang mẫu HTML | `prototype/dat-lich.html`, `prototype/bang-dieu-khien.html` | Hiện thực đầy đủ mockup bằng HTML/CSS/JS thuần, toàn bộ tiếng Việt: đặt lịch dạng thẻ 4 bước; bảng điều khiển có menu trái, 4 ô thống kê, lịch tuần tô màu theo trạng thái, nút chế độ tối | Trang tĩnh, dữ liệu mẫu theo `env/seed/seed-data.php`, không nối với hệ thống |

Theme được bật bằng **chức năng có sẵn** của Easy!Appointments: trang Cài đặt liệt kê mọi file `assets/css/themes/*.min.css` (dự đoán từ code: `application/controllers/General_settings.php` dòng 59–77) và các layout nạp file theme theo cài đặt `theme` (`application/views/layouts/backend_layout.php` dòng 22, `booking_layout.php` dòng 27). Vì vậy chỉ cần **thêm** một file CSS, không đổi dòng code nào.

## Bật theme trên máy nhóm (Docker)

1. Trong `env/`, nhấp đúp `giao-dien-moi.bat` (hoặc chạy `docker compose -f docker-compose.yml -f docker-compose.giao-dien.yml up -d --build`). File `docker-compose.giao-dien.yml` chỉ gắn thêm `phongkham.css` vào thư mục themes của container, ở chế độ chỉ đọc.
2. Mở http://localhost:8888, đăng nhập admin, vào **Settings → General Settings**:
   - **Theme**: chọn `phongkham`
   - **Company Color**: `#0B7A83`
   - (Tùy chọn) **Company Logo**: tải logo phòng khám lên
   - Bấm **Save**.
3. Muốn có chế độ tối ở trang quản trị: bật Dark mode của Windows (Settings → Personalization → Colors).

**Tắt theme:** đổi **Theme** về `default` và **Company Color** về `#ffffff` rồi mới chạy lại `start.bat`. Nếu tắt container mà cài đặt vẫn là `phongkham`, trang quản trị sẽ không tìm thấy file theme và mất toàn bộ định dạng (trang đặt lịch thì tự quay về `default`, dự đoán từ code: `application/controllers/Booking.php` dòng 195).

> Khi chạy test chính thức, Selenium hay chụp ảnh minh chứng, để theme `default`. Theme chỉ đổi CSS, không đổi `id` hay nhãn, nên kịch bản Selenium vẫn tìm được phần tử, nhưng ảnh minh chứng sẽ khác với bản gốc.

## Xem trang mẫu

Mở thẳng `prototype/dat-lich.html` hoặc `prototype/bang-dieu-khien.html` bằng trình duyệt (cần mạng để tải phông chữ, không có mạng thì dùng phông hệ thống).

## Ảnh trước/sau

Ảnh trong `anh/` chụp ngày 07/12/2026 trên **bản cài tạm** Easy!Appointments 1.6.1 (bản phát hành chính thức, PHP 8.3 + MySQL 8.0, dữ liệu từ `env/seed/seed-data.php` và 7 lịch hẹn tạo thêm bằng API), khung nhìn 1366×900. Đây không phải môi trường Docker của nhóm, nên nhóm cần bật thử lại trên máy mình trước khi dùng ảnh trong báo cáo.

| Ảnh | Nội dung |
| --- | --- |
| `truoc-sau-1..4-dat-lich-*.jpg` | 4 bước đặt lịch, trái là `default`, phải là `phongkham` |
| `truoc-sau-5-dang-nhap.jpg` | Trang đăng nhập |
| `truoc-sau-6-lich-hen.jpg`, `truoc-sau-7-benh-nhan.jpg`, `truoc-sau-8-cai-dat.jpg` | Trang quản trị |
| `che-do-toi-*.jpg` | Trang quản trị khi máy ở chế độ tối |
| `mau-*.jpg` | Hai trang mẫu HTML |

## Gợi ý dùng trong báo cáo (chương giải pháp)

Các điểm theme CSS **không** làm được chính là các giải pháp cần nhà phát triển sửa code, có thể đưa vào danh sách cải tiến:

- Bổ sung gói ngôn ngữ tiếng Việt (`application/language/vietnamese`), vì 1.6.1 chưa có.
- Thêm bảng điều khiển tổng quan (số lịch hôm nay, chờ xác nhận, đã hủy) cho admin và bác sĩ.
- Tô màu lịch hẹn theo trạng thái thay vì theo màu chọn tay (1.6.1 lấy màu từ trường `color` của từng lịch hẹn, dự đoán từ code: `assets/js/utils/calendar_default_view.js` dòng 922). Trong lúc chờ, lễ tân có thể chọn màu theo quy ước: xanh ngọc `#0B7A83` đã xác nhận, cam `#C98A12` chờ xác nhận, xanh dương `#2F64D6` đã khám, xám `#8A979C` đã hủy.
- Thêm nút chuyển chế độ sáng/tối trong trang quản trị.

Mỗi giải pháp nên gắn với một lỗi hoặc số đo cụ thể (ví dụ kết quả thử nghiệm khả dụng) theo quy định của đồ án.
