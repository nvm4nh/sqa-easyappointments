# Chương 2: YÊU CẦU CHẤT LƯỢNG VÀ KẾ HOẠCH QA/QC

Chương này trình bày bước 1 và bước 2 của quy trình QA/QC: xác định yêu cầu chức năng và yêu cầu chất lượng của hệ thống đặt lịch khám, sau đó lập kế hoạch QA/QC gồm phạm vi, chiến lược, kỹ thuật, môi trường, công cụ, dữ liệu, phân công, lịch trình, tiêu chí và quy trình quản lý lỗi.

## 2.1 Ánh xạ nghiệp vụ phòng khám vào hệ thống

Easy!Appointments là phần mềm đặt lịch hẹn dùng chung cho nhiều ngành. Để kiểm thử như một hệ thống đặt lịch khám bệnh, nhóm ánh xạ các khái niệm của phòng khám vào thực thể của hệ thống như Bảng 2.1.

Bảng 2.1. Ánh xạ khái niệm phòng khám vào Easy!Appointments

| Khái niệm phòng khám | Thực thể trong hệ thống | Vai trò người dùng |
| --- | --- | --- |
| Bệnh nhân | Customer | Đặt, đổi, hủy lịch qua trang công khai, không cần tài khoản |
| Bác sĩ | Provider | Xem và quản lý lịch hẹn của mình |
| Lễ tân | Secretary | Quản lý lịch hẹn của các bác sĩ được giao |
| Quản trị phòng khám | Admin | Cấu hình loại khám, bác sĩ, giờ làm việc, cài đặt |
| Loại khám (tổng quát, nhi, tái khám) | Service | Có thời lượng, giá, số người tối đa mỗi khung giờ |
| Chuyên khoa | Service category | Nhóm các loại khám |

## 2.2 Yêu cầu chức năng theo module

Bảng 2.2. Phạm vi chức năng được kiểm thử

| Mã | Module | Yêu cầu chức năng chính | Số test case |
| --- | --- | --- | --- |
| M1 | Đặt lịch khám online | Chọn loại khám, bác sĩ, ngày giờ trống; nhập thông tin bệnh nhân; xác nhận; không cho đặt trùng | 7 |
| M2 | Đổi / hủy lịch và email | Đổi lịch qua link trong email; hủy lịch kèm lý do; không cho đổi/hủy khi còn dưới 30 phút; email thông báo | 4 |
| M3 | Quản lý lịch hẹn | Tạo, sửa, xóa lịch hẹn ở trang quản trị; cảnh báo trùng; giờ bận | 5 |
| M4 | Loại khám và chuyên khoa | Thời lượng, giá, số người tối đa; dữ liệu nhập không thực thi mã | 5 |
| M5 | Bác sĩ và giờ làm việc | Thêm bác sĩ, giờ làm theo ngày, giờ nghỉ, ngày ngoại lệ, khoảng thời gian bị khóa | 5 |
| M6 | Bệnh nhân | Thêm, sửa, tìm, xóa; không trùng email; không bị ghi đè hồ sơ | 4 |
| M7 | Tài khoản và phân quyền | Đăng nhập, khóa tạm, khôi phục mật khẩu, phiên, CAPTCHA, quyền Admin / Bác sĩ / Lễ tân | 20 |
| M8 | REST API | Xác thực, CRUD lịch hẹn và bệnh nhân, API giờ trống | 5 |
| M9 | Cài đặt đặt lịch | Đặt trước tối thiểu, đặt xa nhất, trường bắt buộc, tắt đặt lịch | 4 |
| | **Tổng** | | **59** |

Các quy tắc nghiệp vụ dùng làm giá trị biên được đọc từ mã nguồn 1.6.1 (dự đoán từ code, sau đó kiểm chứng bằng test case): thời lượng lịch hẹn tối thiểu 5 phút (`application/config/constants.php:93`), mật khẩu tối thiểu 7 ký tự (`constants.php:83`), khóa đăng nhập 5 lần sai trong 5 phút tính theo IP (`application/controllers/Login.php:71-78`, `:218`), đặt trước tối thiểu 30 phút (`application/controllers/Booking.php:184`, `:242`; `application/libraries/Availability.php:82`), đặt xa nhất 90 ngày, bước khung giờ 15 phút, bắt buộc số điện thoại (`application/models/Customers_model.php:121`).

## 2.3 Yêu cầu chất lượng theo ISO 9126

Nhóm dùng mô hình ISO 9126 như bài giảng, chọn 4 đặc tính phù hợp nhất với một hệ thống đặt lịch khám. Tên tương ứng trong ISO/IEC 25010 ghi trong ngoặc. Ngưỡng đạt do nhóm đặt cho một phòng khám quy mô nhỏ (2–5 bác sĩ, vài chục lịch mỗi ngày).

Bảng 2.3. Yêu cầu chất lượng, chỉ số và ngưỡng đạt

| Đặc tính | Đặc tính con | Chỉ số đo | Ngưỡng đạt | Cách đo |
| --- | --- | --- | --- | --- |
| Tính chức năng (Functional suitability + Security) | Phù hợp, Chính xác, An toàn bảo mật | (F1) Tỉ lệ test case đạt; (F2) số lỗi Critical còn mở; (F3) tỉ lệ test case bảo mật đạt | F1 ≥ 90%; F2 = 0; F3 = 100% | Chạy 59 test case, thống kê trên dashboard và GitHub Issues |
| Tính tin cậy (Reliability) | Độ hoàn thiện, Khả năng chịu lỗi, Khả năng phục hồi | (R1) Dữ liệu còn sau khởi động lại; (R2) số phản hồi HTTP 5xx khi nhập dữ liệu sai; (R3) số lịch trùng khi đặt đồng thời | R1 = 100%; R2 = 0; R3 = 0 | `docker compose restart`; gửi dữ liệu biên/sai; đặt đồng thời từ nhiều trình duyệt |
| Tính khả dụng (Usability) | Dễ hiểu, Dễ học, Dễ vận hành | (U1) Thời gian người mới đặt xong 1 lịch; (U2) điểm Lighthouse Accessibility; (U3) có thông báo lỗi rõ ràng khi nhập sai; (U4) có giao diện tiếng Việt | U1 ≤ 3 phút; U2 ≥ 80; U3 có; U4 có | Thử nghiệm 5 người dùng mới; Lighthouse; test case khả dụng |
| Tính hiệu quả (Performance efficiency) | Hành vi theo thời gian, Sử dụng tài nguyên | (E1) Thời gian tải trang đặt lịch; (E2) p90 thời gian phản hồi API giờ trống với 20 người dùng đồng thời; (E3) RAM container | E1 ≤ 3 giây; E2 ≤ 1 giây; E3 < 512 MB | Lighthouse; JMeter; `docker stats` |

## 2.4 Kế hoạch QA/QC

### 2.4.1 Mục tiêu và chiến lược

Mục tiêu của kế hoạch: chạy toàn bộ 59 test case phủ 9 module, đo đủ chỉ số của 4 đặc tính, ghi nhận mọi lỗi bằng bug report có minh chứng và nguyên nhân gốc, làm cơ sở cho tối thiểu 5 giải pháp cải tiến.

Chiến lược kết hợp hai nhóm hoạt động như bài giảng:

- **QA (phòng ngừa, hướng quy trình):** rà soát tài liệu `docs/` và đặc tả API `openapi.yml` của hệ thống; rà soát chéo test case giữa các thành viên; rà soát mã nguồn các hàm kiểm tra dữ liệu (`validate()` trong `application/models`, thư viện `Availability`) và mã xử lý đăng nhập theo checklist; phân tích tĩnh bằng PHPStan.
- **QC (phát hiện, hướng sản phẩm):** các loại kiểm thử trong Bảng 2.4.

Bảng 2.4. Các loại kiểm thử

| Loại kiểm thử | Mục đích | Module | Đặc tính |
| --- | --- | --- | --- |
| Chức năng (thủ công) | Nghiệp vụ đúng yêu cầu | M1–M9 | Chức năng |
| Bảo mật | Phân quyền, xác thực, XSS, giới hạn đăng nhập, bảo vệ hồ sơ | M4, M6, M7, M8, M9 | Chức năng (an toàn bảo mật) |
| Chịu lỗi và phục hồi | Nhập sai, đặt đồng thời, khởi động lại | M1, M3, M8 | Tin cậy |
| Khả dụng | Độ dễ dùng của luồng đặt lịch, thông báo lỗi | M1, M2, M7, M9 | Khả dụng |
| Hiệu năng | Thời gian phản hồi, tải đồng thời, tài nguyên | M1, M8 | Hiệu quả |
| Tự động (Selenium IDE) | Chạy lại luồng chính (hồi quy) | M1, M7 | Chức năng |
| Kiểm thử lại | Xác nhận lỗi tái hiện được | Tất cả | |

Kỹ thuật thiết kế test case: phân vùng tương đương (EP), giá trị biên (BVA: 5 phút, 7 ký tự, 5 lần sai, 30 phút, 90 ngày, 100/101 ký tự), bảng quyết định (DT: tổ hợp trường hiển thị/bắt buộc), chuyển trạng thái (ST: đặt → đổi → hủy; đăng nhập → khóa → mở), ca sử dụng (UC), đoán lỗi (EG: chồng giờ một phần, đặt đồng thời, múi giờ, mã HTML/script, SQL injection).

### 2.4.2 Môi trường kiểm thử

Bảng 2.5. Môi trường kiểm thử

| Thành phần | Giá trị |
| --- | --- |
| Phiên bản | Easy!Appointments 1.6.1, bản phát hành chính thức, `DEBUG_MODE = false` |
| Nền tảng | Docker Compose (`env/docker-compose.yml`): PHP 8.3 + Apache, MySQL 8.0 |
| Địa chỉ | Ứng dụng http://localhost:8888; Mailpit (nhận email) http://localhost:8025; phpMyAdmin http://localhost:8080 |
| Máy chạy chính | Windows 11, Docker Desktop (máy trưởng nhóm) |
| Trình duyệt | Chrome (chính), Edge, Firefox; giả lập di động 390 px bằng DevTools |
| Múi giờ | Asia/Ho_Chi_Minh (UTC+7) |

### 2.4.3 Công cụ

Mỗi công cụ được gắn với một đặc tính chất lượng và một chỉ số trong Bảng 2.3 để việc dùng công cụ có mục đích đo cụ thể.

Bảng 2.6. Công cụ, mục đích và chỉ số

| Công cụ | Trong bài giảng | Mục đích | Đặc tính / chỉ số | Cách áp dụng |
| --- | --- | --- | --- | --- |
| Google Sheets / Excel | Có | Quản lý 59 test case, bug report, dashboard, bảng đánh giá | Chức năng F1, F3 | Mỗi case có mã, đặc tính, kỹ thuật, bước, dữ liệu, kết quả mong đợi, kết quả thực tế, trạng thái, minh chứng |
| GitHub Issues | Cùng loại Bugzilla / Mantis / Jira | Quản lý lỗi, giao việc | Chức năng F2; theo dõi lỗi theo đặc tính | Mẫu issue "Bug report" có đủ trường bắt buộc; nhãn mức độ `sev:*`, đặc tính `iso:*`, người phụ trách, module |
| Selenium IDE | Có | Kiểm thử tự động hồi quy luồng chính | Chức năng F1 | 3 kịch bản trong `testing/selenium/smoke.side` |
| Postman / curl | Ngoài bài giảng (giảng viên đồng ý 03/12) | Kiểm thử REST API M8 và đăng nhập qua API | Chức năng F1, F3; Tin cậy R2 | Bộ request trong `testing/postman/`; script đo tin cậy `testing/tin-cay/` |
| JMeter | Ngoài bài giảng (giảng viên đồng ý 03/12) | Đo thời gian phản hồi API giờ trống khi tải | Hiệu quả E2 | Chế độ non-GUI, 20 luồng, có ramp-up, lặp ≥ 3 lần, lấy p90 từ Aggregate Report (`testing/jmeter/availabilities-load.jmx`) |
| Lighthouse | Ngoài bài giảng (giảng viên đồng ý 03/12) | Đo tốc độ tải và khả năng tiếp cận trang đặt lịch | Hiệu quả E1; Khả dụng U2 | Cửa sổ ẩn danh, Mobile và Desktop, 3 lần lấy trung vị, lưu báo cáo HTML |
| `docker stats` | Ngoài bài giảng | Đo RAM container khi chạy tải | Hiệu quả E3 | Chạy cùng lúc với JMeter |
| PHPStan | Ngoài bài giảng (giảng viên đồng ý 03/12) | Phân tích tĩnh mã đăng nhập | QA phòng ngừa (bổ trợ rà soát thủ công) | Mức 5, chạy bằng Docker trên các file đăng nhập |
| Mailpit, phpMyAdmin | Ngoài bài giảng (thành phần môi trường) | Đọc email thông báo, kiểm tra dữ liệu trong CSDL | Minh chứng cho Chức năng | Chỉ đọc, không sửa dữ liệu trực tiếp trừ khi khôi phục sau test |

### 2.4.4 Dữ liệu kiểm thử

Dữ liệu mẫu được nhập tự động bằng `env/seed.bat` (script `env/seed/seed-data.php`, gọi REST API) để mọi máy có dữ liệu giống hệt nhau.

Bảng 2.7. Dữ liệu mẫu

| Loại | Dữ liệu |
| --- | --- |
| Chuyên khoa | Nội tổng quát; Nhi khoa |
| Loại khám | Khám tổng quát 30 phút, 200.000 VND; Tái khám 15 phút, 100.000 VND; Khám nhi 20 phút, 150.000 VND; Tư vấn dinh dưỡng nhóm 60 phút, 100.000 VND, tối đa 5 người |
| Bác sĩ | BS. Nguyễn Văn An: Khám tổng quát, Tái khám; Thứ 2 – Thứ 6, 08:00–17:00, nghỉ 12:00–13:00. BS. Lê Thị Bình: Khám nhi, Tư vấn dinh dưỡng nhóm; Thứ 2 – Thứ 7, 08:00–12:00 |
| Lễ tân | Lễ tân Hà, quản lý lịch BS. An |
| Bệnh nhân | bn1, bn2, bn3 (`@test.local`) |
| Cài đặt mặc định | Đặt trước 30 phút, đặt xa nhất 90 ngày, bắt buộc số điện thoại, không CAPTCHA |

### 2.4.5 Phân công và lịch trình

Bảng 2.8. Phân công

| Thành viên | Module (số TC) | Việc thêm |
| --- | --- | --- |
| Khiếu Hoàng Nam Anh (trưởng nhóm) | M1 (7), M2 (4), M9 (4), M7 đăng nhập (14) | Thử nghiệm khả dụng; đo tin cậy; bảng đánh giá chất lượng; tổng hợp báo cáo |
| Phan Tấn Nhật Hoàn | M3 (5), M4 (5), M5 (5) | Selenium IDE; dashboard |
| Trần Yến Phượng | M6 (4), M7 (6), M8 (5) | JMeter, Lighthouse; slide |

Bảng 2.9. Lịch trình

| Giai đoạn | Thời gian |
| --- | --- |
| Chọn đề tài, kế hoạch QA/QC, thiết kế test case | 02/12/2026 |
| Cài môi trường, dữ liệu mẫu; rà soát chéo test case; bổ sung 14 case đăng nhập | 02–03/12 |
| Chạy test chức năng, ghi lỗi | 04–05/12 |
| Hiệu năng, bảo mật, Selenium | 06/12 |
| Kiểm thử lại, đánh giá chất lượng | 07–09/12 |
| Báo cáo, giải pháp cải tiến, slide, rà soát tổng | 07–09/12 |
| Nộp bài | 10/12/2026 |

### 2.4.6 Tiêu chí bắt đầu và kết thúc

Bắt đầu khi: hệ thống chạy ở http://localhost:8888; dữ liệu mẫu đủ; test case đã rà soát chéo; smoke test đạt (đăng nhập admin, đặt 1 lịch, email hiện trong Mailpit).

Kết thúc khi: 100% test case đã chạy và có ảnh minh chứng; mọi case không đạt có bug report; mỗi lỗi được kiểm thử lại ít nhất 1 lần; có đủ số đo cho 4 đặc tính.

### 2.4.7 Quy trình quản lý lỗi và phân loại mức độ

Vòng đời lỗi: phát hiện và chạy lại để chắc chắn → tạo issue Bug report (New) kèm ảnh và mã test case → trưởng nhóm xác nhận (Confirmed / Rejected), chốt mức độ và đặc tính bị ảnh hưởng → phân tích nguyên nhân gốc trong mã nguồn (file:dòng) → kiểm thử lại trên môi trường sạch (Retested) → đưa vào giải pháp cải tiến. Vì nhóm không sửa mã nguồn, lỗi không có trạng thái "Đã sửa"; issue giữ mở với ghi chú "đã xác nhận, chưa sửa".

Bảng 2.10. Mức độ nghiêm trọng

| Mức | Định nghĩa | Ví dụ |
| --- | --- | --- |
| Critical | Mất hoặc lộ dữ liệu bệnh nhân, hoặc không đặt được lịch | Người ngoài sửa được hồ sơ bệnh nhân khác |
| Major | Nghiệp vụ sai nhưng có cách đi vòng | Bệnh nhân đặt được hai lịch chồng giờ |
| Minor | Sai hiển thị hoặc thông báo, không ảnh hưởng kết quả | Thông báo lỗi không nói rõ trường nào sai |
| Trivial | Thẩm mỹ, chính tả | Lệch căn lề nút trên di động |

Trường bắt buộc của bug report: mã lỗi, tiêu đề, mã test case, module, môi trường, điều kiện tiên quyết, các bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ, ưu tiên, đặc tính bị ảnh hưởng, minh chứng, nguyên nhân gốc, người báo, ngày.

### 2.4.8 Rủi ro

Bảng 2.11. Rủi ro và biện pháp

| Rủi ro | Ảnh hưởng | Biện pháp | Diễn biến thực tế |
| --- | --- | --- | --- |
| Docker không chạy trên máy một thành viên | Không chạy được test | Chạy tập trung trên máy trưởng nhóm, chủ module kiểm lại kết quả | Bản `docker-compose.yml` dev của repo gốc báo `ERR_CONNECTION_REFUSED` trên Windows; nhóm chuyển sang bản phát hành trong `env/`. Phần lớn test chạy trên máy trưởng nhóm |
| Tìm được ít lỗi thật | Phần phân tích lỗi mỏng | Tập trung test biên, đồng thời, bảo mật, đoán lỗi từ mã nguồn | Tìm được 14 lỗi, trong đó 1 Critical |
| Giảng viên không chấp nhận công cụ ngoài bài giảng | Thiếu số đo hiệu năng, API | Hỏi sớm; phương án dự phòng Chrome DevTools, Swagger UI | Giảng viên đồng ý ngày 03/12 |
| Đổi cài đặt làm sai test của người khác | Kết quả không tin cậy | Chạy M9 sau cùng, trả cài đặt mặc định ngay sau khi chạy | Đã trả mặc định sau mỗi case M9, kiểm tra lại trong CSDL |
| Trễ hạn | Mất điểm | Bảng đầu việc có hạn từng ngày; bản nháp báo cáo trước 09/12 | |
