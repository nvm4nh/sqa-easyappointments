# Kế hoạch QA/QC – Hệ thống đặt lịch khám bệnh trực tuyến

Bản sống: https://claude.ai/artifact/Kympg2yFpGUUNSSEXrbMUX · Ảnh chụp ngày 02/12/2026.

## 1. Giới thiệu

Nhóm kiểm thử và đánh giá chất lượng Easy!Appointments 1.6.1, một hệ thống đặt lịch hẹn trực tuyến mã nguồn mở, dùng trong vai trò hệ thống đặt lịch khám bệnh của một phòng khám (Đề tài 12). Toàn bộ kiểm thử chạy trên bản tự cài bằng Docker, không chạm vào hệ thống thật nào.

| Khái niệm phòng khám | Thực thể trong Easy!Appointments | Vai trò người dùng |
| --- | --- | --- |
| Bệnh nhân | Customer | Đặt, đổi, hủy lịch qua trang công khai |
| Bác sĩ | Provider | Xem lịch, quản lý lịch hẹn của mình |
| Lễ tân | Secretary | Quản lý lịch hẹn của các bác sĩ được giao |
| Quản trị phòng khám | Admin | Cấu hình dịch vụ, bác sĩ, giờ làm việc, cài đặt |
| Loại khám (tổng quát, nhi, tái khám) | Service | Có thời lượng, giá, số người tối đa mỗi khung |
| Chuyên khoa | Service category | Nhóm các loại khám |

Mục tiêu: chạy tối thiểu 30 test case (đã thiết kế 59) phủ 9 module; đánh giá 4 đặc tính ISO 9126; ghi nhận và phân tích lỗi bằng bug report có bằng chứng; đề xuất tối thiểu 5 giải pháp cải tiến dựa trên lỗi và số đo.

## 2. Phạm vi kiểm thử

| Mã | Module | Chức năng chính được kiểm thử |
| --- | --- | --- |
| M1 | Đặt lịch khám online | Chọn loại khám, bác sĩ, ngày giờ trống, nhập thông tin bệnh nhân, xác nhận |
| M2 | Đổi / hủy lịch và email | Đổi lịch qua link trong email, hủy lịch kèm lý do, email gửi bệnh nhân và bác sĩ |
| M3 | Quản lý lịch hẹn (Calendar) | Tạo, sửa, xóa lịch hẹn ở trang quản trị; giờ bận |
| M4 | Loại khám và chuyên khoa | Service / Service category; thời lượng, giá, số người tối đa |
| M5 | Bác sĩ và giờ làm việc | Thêm bác sĩ, giờ làm theo ngày, giờ nghỉ, ngày ngoại lệ, thời gian bị khóa |
| M6 | Bệnh nhân | Thêm, sửa, tìm, xóa; kiểm tra trùng email |
| M7 | Tài khoản và phân quyền | Đăng nhập, khóa tạm, khôi phục mật khẩu, quyền Admin / Bác sĩ / Lễ tân |
| M8 | REST API | Xác thực Basic / Bearer, CRUD lịch hẹn và bệnh nhân, API giờ trống |
| M9 | Cài đặt đặt lịch | Đặt trước tối thiểu, đặt xa nhất, trường bắt buộc, tắt đặt lịch |

Ngoài phạm vi: đồng bộ Google Calendar, CalDAV, LDAP, Jitsi, Webhooks, Google Analytics / Matomo; cài đặt và nâng cấp phiên bản; mã nguồn framework CodeIgniter (`system/`).

## 3. Yêu cầu chất lượng (ISO 9126)

Ngưỡng do nhóm đặt ra cho một phòng khám quy mô nhỏ.

| Đặc tính | ISO 25010 | Đặc tính con | Chỉ số đo | Ngưỡng đạt | Cách đo |
| --- | --- | --- | --- | --- | --- |
| Tính chức năng | Functional suitability + Security | Phù hợp, Chính xác, Bảo mật | Tỉ lệ TC đạt; số lỗi Critical/Major còn mở; tỉ lệ TC bảo mật đạt | ≥ 90%; 0 Critical; 100% | Chạy test case, dashboard |
| Tính tin cậy | Reliability | Hoàn thiện, Chịu lỗi, Phục hồi | Lịch trùng khi đặt đồng thời; số lỗi 500 khi nhập sai; dữ liệu còn sau khởi động lại | 0; 0; 100% | 2 trình duyệt / JMeter; dữ liệu biên; `docker compose restart` |
| Tính khả dụng | Usability | Dễ hiểu, Dễ học, Dễ vận hành | Thời gian người mới đặt xong lịch; Lighthouse Accessibility; thông báo lỗi; tiếng Việt | ≤ 3 phút; ≥ 80; có thông báo; có | 5 người dùng thử; Lighthouse; checklist |
| Tính hiệu quả | Performance efficiency | Thời gian, Tài nguyên | Thời gian tải trang đặt lịch; p90 API giờ trống với 20 người dùng; RAM container | ≤ 3 s; ≤ 1 s; < 512 MB | Lighthouse; JMeter; `docker stats` |

Bản 1.6.1 có 43 ngôn ngữ nhưng không có tiếng Việt (`application/language`).

## 4. Chiến lược và kỹ thuật kiểm thử

QA (phòng ngừa): rà soát tài liệu `docs/` và `openapi.yml` của hệ thống; rà soát chéo test case theo checklist; rà soát mã nguồn (hàm `validate()` trong `application/models`, thư viện `Availability`), tùy chọn chạy PHPStan.

QC (phát hiện):

| Loại kiểm thử | Mục đích | Module | Đặc tính |
| --- | --- | --- | --- |
| Chức năng (thủ công) | Nghiệp vụ đúng yêu cầu | M1–M9 | Chức năng |
| Bảo mật | Phân quyền, xác thực, XSS, giới hạn đăng nhập | M6, M7, M8 | Chức năng (bảo mật) |
| Chịu lỗi và phục hồi | Nhập sai, đặt đồng thời, khởi động lại | M1, M3, M8 | Tin cậy |
| Khả dụng | Độ dễ dùng của luồng đặt lịch | M1, M2 | Khả dụng |
| Hiệu năng | Thời gian phản hồi, tải đồng thời | M1, M8 | Hiệu quả |
| Tự động (Selenium IDE) | Chạy lại luồng chính | M1, M7 | Chức năng |
| Hồi quy / kiểm thử lại | Xác nhận lỗi tái hiện được | Tất cả | — |

Kỹ thuật thiết kế: phân vùng tương đương, giá trị biên (5 phút, 7 ký tự, 5 lần sai, 30 phút, 90 ngày), bảng quyết định (trường hiển thị/bắt buộc), chuyển trạng thái (đặt → đổi → hủy), ca sử dụng, đoán lỗi (chồng giờ một phần, múi giờ, HTML/script).

## 5. Môi trường, công cụ và dữ liệu

| Thành phần | Giá trị |
| --- | --- |
| Phiên bản | Easy!Appointments 1.6.1 (bản phát hành), `DEBUG_MODE = false` |
| Nền tảng | PHP 8.3 + Apache, MySQL 8.0 (`env/docker-compose.yml`) |
| Email | Mailpit http://localhost:8025 |
| CSDL | phpMyAdmin http://localhost:8080 |
| Trình duyệt | Chrome (chính), Edge, Firefox; DevTools giả lập di động 390 px |
| Múi giờ | Asia/Ho_Chi_Minh |

| Mục đích | Công cụ | Có trong bài giảng |
| --- | --- | --- |
| Test case, dashboard | Excel / Google Sheets | Có |
| Quản lý lỗi | GitHub Issues (cùng loại Bugzilla / Mantis / Jira) | Cùng loại |
| Tự động | Selenium IDE | Có |
| Hiệu năng | JMeter, Lighthouse | Không; giảng viên đã đồng ý (03/12) |
| API | Postman / Swagger UI | Không; giảng viên đã đồng ý (03/12) |
| Phân tích tĩnh | PHPStan | Không; giảng viên đã đồng ý (03/12) |

Dữ liệu mẫu (nhập sau khi cài):

| Loại | Dữ liệu |
| --- | --- |
| Chuyên khoa | Nội tổng quát; Nhi khoa |
| Loại khám | Khám tổng quát 30 phút, 200.000 VND · Tái khám 15 phút, 100.000 VND · Khám nhi 20 phút, 150.000 VND · Tư vấn dinh dưỡng nhóm 60 phút, 100.000 VND, tối đa 5 người |
| Bác sĩ | BS. Nguyễn Văn An (`bs.an`): Khám tổng quát, Tái khám; T2–T6 08:00–17:00, nghỉ 12:00–13:00 · BS. Lê Thị Bình (`bs.binh`): Khám nhi, Tư vấn dinh dưỡng nhóm; T2–T7 08:00–12:00 |
| Lễ tân | Lễ tân Hà (`letan.ha`): quản lý lịch BS. An |
| Bệnh nhân | `bn1@test.local` (Bệnh nhân Một, 0900000001), `bn2@test.local`, `bn3@test.local` |
| Cài đặt | Mặc định: đặt trước 30 phút, đặt xa nhất 90 ngày, bắt buộc SĐT, không CAPTCHA |

Bộ dữ liệu trên được nhập tự động bằng `env/seed.bat` (script `env/seed/seed-data.php`, gọi REST API). Trước vòng chạy chính thức: `env/reset.bat`, cài lại, chạy `env/seed.bat`.

## 6. Phân công và lịch trình

| Thành viên | Module | TC | Việc thêm |
| --- | --- | --- | --- |
| Khiếu Hoàng Nam Anh (trưởng nhóm) | M1 (7), M2 (4), M9 (4), M7 đăng nhập (14: TC-M7-07 đến 20) | 29 | Thử nghiệm khả dụng 5 người; bảng đánh giá chất lượng; tổng hợp báo cáo |
| Phan Tấn Nhật Hoàn | M3 (5), M4 (5), M5 (5) | 15 | Selenium IDE; dashboard |
| Trần Yến Phượng | M6 (4), M7 (6), M8 (5) | 15 | JMeter, Lighthouse; slide |

| Giai đoạn | Ngày |
| --- | --- |
| Cài môi trường, dữ liệu mẫu | 2–3/12 |
| Rà soát chéo test case | 3/12 |
| Chạy test chức năng, ghi lỗi | 4–5/12 |
| Hiệu năng, bảo mật, Selenium | 6/12 |
| Kiểm thử lại, đánh giá | 7/12 |
| Báo cáo, giải pháp cải tiến | 7–8/12 |
| Slide, rà soát tổng | 9/12 |
| **Nộp bài** | **10/12** |

## 7. Tiêu chí và quy trình quản lý lỗi

Bắt đầu khi: hệ thống chạy ở http://localhost:8888; dữ liệu mẫu đủ; test case đã rà soát chéo; smoke test đạt (đăng nhập admin, đặt 1 lịch, email hiện trong Mailpit).

Kết thúc khi: 100% test case đã chạy, có ảnh minh chứng; mọi TC không đạt có bug report; mỗi lỗi kiểm thử lại ít nhất 1 lần; đủ số đo cho 4 đặc tính.

Quy trình lỗi: phát hiện, chạy lại → tạo bug (New) kèm ảnh và mã TC → trưởng nhóm xác nhận (Confirmed / Rejected) → phân tích nguyên nhân gốc trong mã nguồn (file : dòng) → kiểm thử lại trên môi trường sạch (Retested) → đóng (Closed, "đã xác nhận, chưa sửa", đưa vào đề xuất cải tiến).

| Mức | Định nghĩa | Ví dụ |
| --- | --- | --- |
| Critical | Mất / lộ dữ liệu bệnh nhân, hoặc không đặt được lịch | Người chưa đăng nhập xem được danh sách bệnh nhân |
| Major | Nghiệp vụ sai nhưng có cách đi vòng | Hai bệnh nhân đặt được cùng khung giờ của một bác sĩ |
| Minor | Sai hiển thị / thông báo, không ảnh hưởng kết quả | Thông báo lỗi không nói rõ trường nào sai |
| Trivial | Thẩm mỹ, chính tả | Lệch căn lề nút trên di động |

Trường bắt buộc của bug report: mã bug, tiêu đề, mã TC, module, môi trường, điều kiện tiên quyết, các bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ, ưu tiên, đặc tính bị ảnh hưởng, minh chứng, nguyên nhân gốc, người báo, ngày.

## 8. Rủi ro và sản phẩm bàn giao

| Rủi ro | Ảnh hưởng | Biện pháp |
| --- | --- | --- |
| Docker không chạy trên máy một thành viên | Không test được | Chạy trên máy trưởng nhóm, truy cập qua IP LAN hoặc test chung theo lịch |
| Tìm được ít lỗi thật | Phần phân tích lỗi mỏng | Tập trung test biên, đồng thời, múi giờ, khả dụng |
| Giảng viên không chấp nhận JMeter / Postman | Thiếu số đo hiệu năng, API | Đã xử lý: giảng viên đồng ý ngày 03/12 |
| Thay đổi cài đặt làm sai test người khác | Kết quả không tin cậy | Test M9 chạy cuối, trả mặc định ngay |
| Trễ hạn | Mất điểm | Bản nháp báo cáo 8/12, sửa 9/12 |

| Sản phẩm (hạn 10/12/2026) | Phụ trách |
| --- | --- |
| Báo cáo 30–80 trang, mẫu UEH, 5 chương | Anh tổng hợp, cả nhóm viết |
| Slide 15–25 trang | Phượng |
| Bộ test case (≥ 30) | Cả nhóm |
| Bug report | Cả nhóm |
| Bảng đánh giá chất lượng | Anh |
| Dashboard | Hoàn |
| Kịch bản Selenium IDE (.side) | Hoàn |
| ≥ 5 giải pháp cải tiến | Cả nhóm |
