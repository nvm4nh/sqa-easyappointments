# Chương 1: TỔNG QUAN VỀ HỆ THỐNG VÀ CHẤT LƯỢNG PHẦN MỀM

Chương 1 giới thiệu đối tượng thực nghiệm (hệ thống Easy!Appointments 1.6.1, kiến trúc MVC, 9 module nghiệp vụ và kiến trúc môi trường Docker hai baseline) đồng thời hệ thống hóa nền tảng lý thuyết cốt lõi của học phần: sự cân bằng giữa Đảm bảo chất lượng (SQA) và Kiểm soát chất lượng (SQC) xuyên suốt vòng đời phần mềm, sự phối hợp giữa tiêu chuẩn sản phẩm (ISO/IEC 9126) với tiêu chuẩn quy trình (ISO 9000-3, CMMI), Quản lý cấu hình phần mềm (SCM), Đo lường chất lượng quy trình – sản phẩm và mô hình Chi phí chất lượng (CoQ).

## 1.1 Giới thiệu hệ thống Easy!Appointments 1.6.1

### 1.1.1 Tổng quan

Easy!Appointments là hệ thống đặt lịch hẹn trực tuyến mã nguồn mở do Alex Tselegidis phát triển và phát hành theo giấy phép GPL-3.0 trên GitHub (Tselegidis, n.d.). Hệ thống cung cấp cổng web công khai cho phép khách hàng tự đặt, đổi hoặc hủy lịch hẹn qua 4 bước mà không cần tạo tài khoản, kết hợp phân hệ quản trị nội bộ cho nhân sự vận hành và giao diện lập trình REST API v1. Do phần mềm được thiết kế tổng quát cho nhiều ngành dịch vụ, nhóm chuẩn hóa cấu hình thành hệ thống đặt lịch của một phòng khám đa khoa và ánh xạ đầy đủ các thực thể y tế tại mục 2.1 (bệnh nhân là `Customer`, bác sĩ là `Provider`, lễ tân là `Secretary`, loại khám là `Service`).

Phiên bản `1.6.1` là bản phát hành chính thức mới nhất tại thời điểm khởi tạo đồ án (`02/12/2026`), bao gồm bốn nhóm chức năng chính: (1) **Trang đặt lịch công khai 4 bước** (chọn chuyên khoa/loại khám và bác sĩ → chọn ngày, khung giờ theo múi giờ → nhập thông tin bệnh nhân → xác nhận và nhận email kèm liên kết đổi/hủy lịch); (2) **Phân hệ quản trị** (`Calendar`, `Customers`, `Services/Categories`, `Users`, `Settings`); (3) **REST API v1** đọc/ghi dữ liệu; và (4) các mô-đun tích hợp ngoài phạm vi kiểm thử (Google Calendar, CalDAV, LDAP, Webhooks, Analytics).

### 1.1.2 Kiến trúc

Easy!Appointments được xây dựng trên PHP (yêu cầu `PHP ≥ 8.2`, `composer.json:31`) theo kiến trúc MVC của CodeIgniter (`system/core/CodeIgniter.php:58`) kết hợp cơ sở dữ liệu quan hệ MySQL. Bảng 1.1 tổng hợp 7 tầng kiến trúc đọc từ mã nguồn tag `1.6.1`.

Bảng 1.1. Các thành phần kiến trúc của Easy!Appointments 1.6.1

| Tầng | Thư mục / thành phần | Vai trò | Ví dụ liên quan trực tiếp tới SQA/QC |
| --- | --- | --- | --- |
| Giao diện (View + JS) | `application/views/`, `assets/js/` (jQuery 3.7, Bootstrap 5.3, FullCalendar 6.1) | Trang đặt lịch công khai, giao diện quản trị, kiểm tra sơ bộ phía client | `assets/js/pages/booking.js` (luồng đặt lịch), `services.js:294-304` (kiểm tra thời lượng, giá) |
| Điều khiển (Controller) | `application/controllers/` (44 controller web), `core/EA_Controller.php` | Tiếp nhận request, giới hạn tốc độ (`rate_limit`), kiểm tra quyền, gọi model | `Booking.php`, `Booking_cancellation.php`, `Calendar.php`, `Login.php`, `Logout.php` |
| REST API | `application/controllers/api/v1/` (13 controller), đặc tả `openapi.yml` | Cung cấp endpoint CRUD lịch hẹn, bệnh nhân, bác sĩ, loại khám, giờ trống | `Appointments_api_v1.php`, `Customers_api_v1.php`, `Availabilities_api_v1.php` |
| Nghiệp vụ (Model) | `application/models/` (15 model) | Kiểm tra hợp lệ (`validate()`) và ghi CSDL (`save()`) cho từng thực thể | `Appointments_model.php:133`, `Customers_model.php:67-69`, `Secretaries_model.php:140` |
| Thư viện & Helper | `application/libraries/`, `application/helpers/` | Tính giờ trống, xác thực tài khoản/API, gửi email, chuẩn hóa phản hồi HTTP | `Availability.php`, `Accounts.php`, `Api.php`, `rate_limit_helper.php`, `http_helper.php` |
| Dữ liệu | MySQL, 13 bảng tiền tố `ea_` tạo bởi 70 migration (`application/migrations/`) | Lưu trữ lịch hẹn, người dùng, vai trò, loại khám, cấu hình, khóa lịch | `ea_appointments`, `ea_users`, `ea_user_settings`, `ea_services`, `ea_settings` |
| Ngôn ngữ | `application/language/` (43 gói ngôn ngữ) | Bản dịch chuỗi giao diện và mẫu email thông báo | Bản gốc `1.6.1` chưa có gói `vietnamese` (chỉ số `U4`, mục 3.4) |

Trong luồng đặt lịch công khai, trình duyệt gọi `get_available_hours` (thư viện `Availability`), kiểm tra sơ bộ bằng `booking.js` rồi gửi `POST /index.php/booking/register`; `Booking.php` kiểm tra lại khung giờ, tra cứu hoặc tạo hồ sơ bệnh nhân theo email, ghi bản ghi lịch hẹn và kích hoạt gửi email. Sự phân mảnh logic kiểm tra dữ liệu giữa JavaScript, Web Controller, Model và API Controller chính là điểm rủi ro kiến trúc trọng yếu được nhóm nhận diện sớm qua hoạt động đọc mã SQA (mục 3.7).

### 1.1.3 Phạm vi 9 module được kiểm thử

Hệ thống được phân rã thành 9 module theo luồng nghiệp vụ phòng khám, phân bổ đều trách nhiệm chính và trách nhiệm rà soát chéo cho 3 thành viên (Bảng 1.2).

Bảng 1.2. Chín module trong phạm vi và thành phần mã nguồn chính

| Mã | Module | Người dùng | Thành phần chính trong mã 1.6.1 | Phụ trách chính |
| --- | --- | --- | --- | --- |
| M1 | Đặt lịch khám online | Bệnh nhân | `controllers/Booking.php`, `assets/js/pages/booking.js`, `libraries/Availability.php` | Nam Anh |
| M2 | Đổi / hủy lịch và email | Bệnh nhân | `controllers/Booking.php`, `controllers/Booking_cancellation.php`, `libraries/Notifications.php` | Nam Anh |
| M3 | Quản lý lịch hẹn | Admin, lễ tân, bác sĩ | `controllers/Calendar.php`, `assets/js/components/appointments_modal.js`, `models/Appointments_model.php` | Hoàn |
| M4 | Loại khám và chuyên khoa | Admin | `controllers/Services.php`, `controllers/Service_categories.php`, `models/Services_model.php` | Hoàn |
| M5 | Bác sĩ và giờ làm việc | Admin | `controllers/Providers.php`, `controllers/Working_plan_exceptions.php`, `controllers/Blocked_periods.php` | Hoàn |
| M6 | Bệnh nhân | Admin, lễ tân | `controllers/Customers.php`, `models/Customers_model.php` | Phượng |
| M7 | Tài khoản và phân quyền | Mọi nhân viên | `controllers/Login.php`, `Recovery.php`, `Logout.php`, `libraries/Accounts.php`, `Permissions.php` | Phượng, Nam Anh |
| M8 | REST API | Hệ thống bên ngoài | `controllers/api/v1/*`, `libraries/Api.php`, `core/EA_Input.php` | Phượng |
| M9 | Cài đặt đặt lịch | Admin | `controllers/Booking_settings.php`, `models/Settings_model.php` | Nam Anh |

### 1.1.4 Môi trường kiểm thử và đối chứng bằng Docker

Tuân thủ nguyên tắc cô lập môi trường kiểm thử, nhóm đóng gói toàn bộ hạ tầng bằng Docker Compose trong thư mục `env/` theo hai cấu hình Baseline tách biệt:

- **Môi trường `Baseline 1` (`env/Dockerfile`, `env/docker-compose.yml`):** Dựng từ `php:8.3-apache` (`gd`, `mysqli`, `pdo_mysql`, múi giờ PHP `Asia/Ho_Chi_Minh`), nạp nguyên bản gói `easyappointments-1.6.1.zip` cùng cấu hình kết nối Docker (`config.php`, `email.php` trỏ về Mailpit) mà không sửa bất kỳ dòng mã nguồn nghiệp vụ nào.
- **Môi trường `Baseline 2` (`env/docker-compose.cai-tien.yml`, `env/cai-tien/overlay/`):** Kế thừa trực tiếp image `Baseline 1` và gắn chồng (bind-mount chỉ đọc `:ro`) gói bản vá khắc phục của các giải pháp `GP1–GP6`, cho phép chuyển đổi tức thời giữa hai baseline trên cùng bộ dữ liệu chuẩn `env/seed/seed-data.php` để kiểm chứng Trước – Sau (Chương 5).

Bảng 1.3. Các dịch vụ container trong môi trường kiểm thử `env/`

| Dịch vụ | Image / Nguồn dựng | Cổng | Vai trò trong kiểm thử và xác minh |
| --- | --- | --- | --- |
| `app` | `env/Dockerfile` (PHP 8.3 + Apache + Easy!Appointments 1.6.1; kèm overlay ở `Baseline 2`) | `8888` | Ứng dụng web và REST API được kiểm thử |
| `mysql` | `mysql:8.0` (volume `ea-db`) | `33060` | Cơ sở dữ liệu; truy vấn đối chiếu trạng thái bản ghi trực tiếp qua CLI |
| `phpmyadmin` | `phpmyadmin:5.2.1` | `8080` | Giao diện trực quan kiểm chứng dữ liệu trước và sau từng test case |
| `mailpit` | `axllent/mailpit:v1.7` | `8025` | Máy chủ SMTP cục bộ bắt toàn bộ email xác nhận, đổi/hủy lịch, đặt lại mật khẩu |

## 1.2 Cơ sở lý thuyết về đảm bảo và kiểm soát chất lượng phần mềm

### 1.2.1 Chất lượng phần mềm và phân loại lỗi

Theo bài giảng học phần (Nguyễn Quốc Hùng, 2026) và Galin (2004), chất lượng phần mềm là mức độ sản phẩm đồng thời thỏa mãn **đặc tả yêu cầu kỹ thuật** (conformance to requirements), đáp ứng **nhu cầu sử dụng thực tế của người dùng cuối** (fitness for use) và tuân thủ các ràng buộc quản trị dự án (tiến độ, ngân sách, khả năng duy trì). Báo cáo sử dụng nhất quán bốn khái niệm chuẩn của ISTQB (International Software Testing Qualifications Board, n.d.): **Lỗi con người (*Error/Mistake*)** sinh ra **Khiếm khuyết trong mã nguồn/tài liệu (*Fault/Defect/Bug*, ví dụ điều kiện so sánh thiếu trường hợp giao nhau một phần tại `Booking.php:504-505`)**; khi đoạn mã đó thực thi sẽ gây ra **Hỏng hóc quan sát được (*Failure*, ví dụ bệnh nhân đặt thành công 2 lịch chồng giờ ở `TC-M1-07`)**; còn mọi hiện tượng bất thường cần điều tra (như phản hồi `HTTP 429` khi chạy tải) được ghi nhận là **Sự cố (*Incident*)**.

### 1.2.2 Hệ thống Đảm bảo chất lượng (SQA) và Kiểm soát chất lượng (SQC) trong vòng đời phần mềm

Một hệ thống quản trị chất lượng hoàn chỉnh đòi hỏi sự cân bằng chặt chẽ giữa **SQA** và **SQC**, tránh đồng nhất hoạt động đảm bảo chất lượng với riêng kiểm thử phần mềm (Bảng 1.4).

Bảng 1.4. Phân biệt và phối hợp giữa SQA và SQC trong vòng đời đồ án

| Tiêu chí | Đảm bảo chất lượng phần mềm (SQA) | Kiểm soát chất lượng phần mềm (SQC) |
| --- | --- | --- |
| Trọng tâm & bản chất | **Hướng quy trình (Process-oriented)** – Phòng ngừa lỗi từ sớm và đảm bảo tuân thủ quy trình xuyên suốt vòng đời | **Hướng sản phẩm (Product-oriented)** – Phát hiện khiếm khuyết trên sản phẩm và xác minh kết quả sửa lỗi |
| Câu hỏi cốt lõi | Quy trình làm việc đã được định nghĩa chuẩn, được tuân thủ khách quan và đủ khả năng ngăn ngừa sai sót hệ thống chưa? | Phiên bản phần mềm hiện tại có thỏa mãn đặc tả và ngưỡng chất lượng không; các bản vá đã triệt tiêu lỗi mà không gây hồi quy chưa? |
| Cơ chế phòng ngừa & kiểm soát | Hoạch định chất lượng, áp dụng tiêu chuẩn CMMI/ISO 9000-3, xây dựng quy trình – hướng dẫn – biểu mẫu – checklist, rà soát ngang hàng (Peer Review), kiểm toán quy trình (PPQA Audit), quản lý cấu hình (SCM), đo Process Metrics và CoQ | Phân tích tĩnh & động, thiết kế và chạy test case, đo lường Product Metrics (ISO 9126), thử nghiệm khả dụng, đo tải/tin cậy, lập Bug Report, truy nguyên nhân gốc (RCA) và kiểm thử xác minh/hồi quy |
| Minh chứng thực tế trong đồ án | Kế hoạch QA/QC & RACI (Chương 2); Sổ đăng ký SCM `SQA-SCM-01` (12 `SCI`, 4 Baselines, 6 `CR`); quy trình `QT-DN`, `BM-01..04`, checklist 28 mục; Peer Review `03/12` (Issue `#3`); 3 cổng PPQA Audit đóng 5 `NC`; 10 Process Metrics & mô hình CoQ (Chương 3) | 12 phiếu `SA-01..12` & PHPStan; thực thi 59 TC (44 đạt, 15 không đạt); 16 phiếu lỗi `BUG-01..16` tái hiện độc lập 100%; đo R1–R3, SUS, Lighthouse, JMeter; xác minh 19/19 mục kiểm chứng trên `Baseline 2` (Chương 3, 4, 5) |

Theo kiến trúc hệ thống SQA của Galin (2004, Chương 2), đồ án triển khai đồng bộ cả **6 nhóm thành phần** ở quy mô nhóm 3 người: *(1) Giai đoạn tiền dự án:* rà soát yêu cầu đề bài, đối chiếu bối cảnh phòng khám và thống nhất phạm vi công cụ với giảng viên (`02–03/12`); *(2) Hoạt động vòng đời dự án:* kết hợp **Xác minh (*Verification* – Peer Review, phân tích tĩnh)**, **Thẩm định (*Validation* – kiểm thử hệ thống, thử khả dụng)**, đóng vòng lặp hành động khắc phục – phòng ngừa (**CAPA**: Phát hiện → RCA → Đề xuất → Khắc phục trên `Baseline 2` → Xác minh thực nghiệm); *(3) Hạ tầng phòng ngừa và cải tiến:* quy trình `QT-DN`, hướng dẫn công việc `HD-01..05`, biểu mẫu `BM-01..04`, checklist `CL-01..28`, bộ hồi quy tự động và SCM; *(4) Quản lý chất lượng bằng số đo:* kiểm soát tiến độ, đo lường sản phẩm – quy trình và phân tích chi phí chất lượng CoQ; *(5) Tiêu chuẩn chất lượng:* vận dụng ISO/IEC 9126, ISO 9000-3 và CMMI; *(6) Tổ chức và con người:* phân tách độc lập tương đối giữa người thực thi và người hậu kiểm/phê duyệt theo ma trận RACI.

### 1.2.3 Mô hình chất lượng sản phẩm ISO 9126 và tiêu chuẩn quy trình ISO 9000-3, CMMI

Để khắc phục hạn chế nếu chỉ đánh giá sản phẩm cuối mà bỏ qua chất lượng quy trình tạo ra kết quả đánh giá, đồ án phối hợp hai nhóm tiêu chuẩn bổ trợ nhau: **tiêu chuẩn chất lượng sản phẩm (ISO/IEC 9126-1:2001, kế thừa bởi ISO/IEC 25010:2011)** và **tiêu chuẩn quản lý chất lượng quy trình (ISO 9000-3 và CMMI)** (Galin, 2004, Chương 23–24).

Bảng 1.5. Sáu đặc tính chất lượng sản phẩm của ISO/IEC 9126 và phạm vi áp dụng

| Đặc tính (ISO 9126) | Câu hỏi đánh giá cho hệ thống phòng khám | Đặc tính con | Tương ứng ISO/IEC 25010 | Áp dụng trong đồ án |
| --- | --- | --- | --- | --- |
| Tính chức năng (*Functionality*) | Hệ thống xử lý đúng quy tắc đặt/hủy lịch và bảo vệ an toàn hồ sơ bệnh nhân, tài khoản nhân viên không? | Phù hợp, Chính xác, Tương tác, Bảo mật | Functional suitability; Security | Có (`F1, F2, F3`) |
| Tính tin cậy (*Reliability*) | Hệ thống có bảo toàn dữ liệu, không trả lỗi máy chủ `5xx` và không tạo lịch trùng khi đặt đồng thời không? | Hoàn thiện, Chịu lỗi, Phục hồi | Reliability (Maturity, Fault tolerance, Recoverability) | Có (`R1, R2, R3`) |
| Tính khả dụng (*Usability*) | Bệnh nhân mới (ít dùng tiếng Anh) có tự hiểu, đặt đúng chuyên khoa/giờ khám nhanh chóng không? | Dễ hiểu, Dễ học, Dễ vận hành, Hấp dẫn | Usability / Interaction capability | Có (`U1, U1b, U1c, U2–U4`) |
| Tính hiệu quả (*Efficiency*) | Tốc độ tải trang, độ trễ & tỉ lệ thành công của API dưới tải đồng thời và mức tiêu thụ RAM có đạt ngưỡng? | Hành vi theo thời gian, Sử dụng tài nguyên | Performance efficiency | Có (`E1, E2, E3`) |
| Khả năng bảo trì (*Maintainability*) | Mã nguồn có dễ phân tích nguyên nhân gốc, áp bản vá cục bộ và kiểm thử hồi quy không? | Phân tích được, Thay đổi được, Ổn định, Kiểm thử được | Maintainability | Nhận diện qua `SA-12` & quá trình vá `Baseline 2` |
| Tính khả chuyển (*Portability*) | Hệ thống có dễ đóng gói và tái tạo đồng nhất trên máy khác bằng container không? | Thích nghi, Cài đặt được, Cùng tồn tại, Thay thế được | Portability | Kiểm chứng thực tế qua Docker `env/` |

Trong khi ISO 9126 cung cấp thước đo cho đối tượng Easy!Appointments, **ISO 9000-3** (hướng dẫn áp dụng ISO 9001 cho phát triển, cung ứng và bảo trì phần mềm, nâng cấp thành ISO/IEC 90003) và **CMMI (*Capability Maturity Model Integration*)** của Viện Kỹ nghệ Phần mềm SEI (Software Engineering Institute, n.d.) định hình khung kiểm soát chính quy trình làm việc của nhóm (Bảng 1.6). Đối với dự án nhỏ (3 thành viên, chu kỳ 2 tuần), theo khuyến nghị của Galin (2004), nhóm thực hiện **cắt giảm quy trình hợp lý (*Process Tailoring*)**: giữ trọn vẹn các điều khoản cốt lõi của ISO 9000-3 và các vùng quy trình CMMI Cấp độ 2 (*Managed*: `PP, PMC, CM, PPQA, MA`) kết hợp hai vùng kỹ thuật Cấp độ 3 (*Defined*: `VER, VAL`), đồng thời tinh giản thủ tục hành chính thành các biểu mẫu gọn nhẹ tích hợp ngay trên GitHub.

Bảng 1.6. Phối hợp bộ ba tiêu chuẩn ISO/IEC 9126, ISO 9000-3 và CMMI trong đồ án

| Tiêu chuẩn / Mô hình | Cấp độ tiếp cận | Mục đích cốt lõi | Nội dung vận dụng cụ thể ở Chương 2–5 |
| --- | --- | --- | --- |
| **ISO/IEC 9126** (kèm ISO/IEC 25010) | Chất lượng **Sản phẩm** (*Product Quality*) | Định nghĩa cây đặc tính, chỉ số đo (Product Metrics) và ngưỡng nghiệm thu hệ thống | 4 đặc tính chính với 13 chỉ số định lượng (`F1–F3, R1–R3, U1–U4, E1–E3`) đánh giá trên `Baseline 1` và đo kiểm chứng lại trên `Baseline 2` |
| **ISO 9000-3** (ISO/IEC 90003) | Hệ thống **Quản lý chất lượng** (*QMS Guidelines*) | Đảm bảo trách nhiệm quản lý, kiểm soát tài liệu, định danh/truy vết, xác minh – thẩm định và hành động khắc phục – phòng ngừa (CAPA) | Phân định trách nhiệm độc lập RACI (Mục 2.4.5); kiểm soát tài liệu & cấu hình (Mục 2.5); truy vết hai chiều `YC ↔ TC ↔ BUG ↔ GP` (Mục 4.10); đóng vòng lặp CAPA (Chương 5) |
| **CMMI for Development** (Level 2 & Level 3) | Năng lực & độ trưởng thành **Quy trình** (*Process Maturity*) | Quản trị dự án bằng kế hoạch, giám sát mốc, quản lý cấu hình, kiểm toán tuân thủ khách quan và phân tích đo lường | Cắt giảm phù hợp quy mô 3 người với 7 vùng quy trình trọng tâm: `PP`, `PMC`, `CM`, `PPQA`, `MA` (Cấp 2) và `VER`, `VAL` (Cấp 3) chi tiết tại Bảng 2.4 |

### 1.2.4 Quản lý cấu hình phần mềm (SCM), Đo lường quy trình và Mô hình Chi phí chất lượng (CoQ)

Ba trụ cột quản trị SQA theo Galin (2004, Chương 18, 19, 21, 22) được tích hợp trực tiếp vào đồ án gồm:

1. **Quản lý cấu hình phần mềm (*Software Configuration Management – SCM*) và Kiểm soát tài liệu:** Công cụ lưu trữ như GitHub hay công cụ ảo hóa như Docker chỉ là phương tiện kỹ thuật; một quy trình SCM đúng chuẩn phải thực hiện đủ 5 nhiệm vụ: *(i) Định danh hạng mục cấu hình (SCI)* cho mọi mã nguồn, cấu hình môi trường, dữ liệu mẫu, kịch bản test, minh chứng và báo cáo; *(ii) Kiểm soát phiên bản và thay đổi (Change Control)* thông qua phiếu yêu cầu thay đổi (`CR`), phân tích tác động và xét duyệt Pull Request; *(iii) Xác lập Baseline* đóng băng trạng thái tại từng cổng chất lượng; *(iv) Quản lý bản phát hành (Release Management)* tách biệt rõ bản gốc `Baseline 1` và bản vá `Baseline 2`; *(v) Kiểm soát tài liệu (Documentation Control)* quản lý lịch sử phê duyệt các phiên bản quy trình, biểu mẫu và báo cáo (`v0.5 → v2.0`).
2. **Đo lường chất lượng quy trình (*Process Metrics*) song hành với chất lượng sản phẩm (*Product Metrics*):** Nếu Product Metrics đo trạng thái của Easy!Appointments (tỉ lệ lỗi, thời gian phản hồi, điểm SUS), thì Process Metrics đo hiệu lực, mức độ tuân thủ và năng lực cải tiến của chính quy trình SQA/QC mà nhóm vận hành (độ phủ yêu cầu, hiệu suất phát hiện sớm của phân tích tĩnh/rà soát mã, tỉ lệ tái hiện lỗi độc lập, độ lệch tiến độ, tỉ lệ đóng điểm không phù hợp quy trình `NC` và tốc độ tự động hóa hồi quy).
3. **Mô hình Chi phí chất lượng phần mềm (*Cost of Software Quality – CoQ*):** Theo mô hình cổ điển Feigenbaum – Galin (2004, Chương 22), tổng chi phí chất lượng chia làm hai nhóm lớn gồm bốn thành phần:

$$CoQ = \underbrace{(C_P + C_A)}_{\text{Chi phí kiểm soát (Cost of Control)}} + \underbrace{(C_{IF} + C_{EF})}_{\text{Chi phí sai hỏng (Cost of Failure of Control)}}$$

Trong đó: **Chi phí phòng ngừa ($C_P$ – *Prevention Cost*)** là đầu tư xây dựng kế hoạch, quy trình, biểu mẫu, checklist, SCM và tổ chức Peer Review; **Chi phí thẩm định ($C_A$ – *Appraisal Cost*)** là nỗ lực phân tích tĩnh, thiết kế và thực thi kiểm thử, đo phi chức năng; **Chi phí sai hỏng nội bộ ($C_{IF}$ – *Internal Failure Cost*)** là chi phí truy vết nguyên nhân gốc, tái hiện lỗi, làm lại (*rework*) nội bộ và khắc phục/kiểm thử lại trước khi bàn giao; còn **Chi phí sai hỏng bên ngoài ($C_{EF}$ – *External Failure Cost*)** là tổn thất vận hành, khôi phục dữ liệu, ứng cứu bảo mật và mất uy tín nếu các lỗi nghiêm trọng lọt ra môi trường phòng khám thật. Đầu tư hợp lý vào $C_P + C_A$ và xử lý dứt điểm ở $C_{IF}$ giúp triệt tiêu $C_{EF}$ lớn hơn gấp nhiều lần (mục 3.9).

### 1.2.5 Quy trình, kỹ thuật thiết kế test case và công cụ hỗ trợ SQA/SQC

Quy trình kiểm thử của nhóm tuân thủ chặt chẽ chuỗi *Hoạch định → Thiết kế & Rà soát chéo → Chuẩn bị môi trường/dữ liệu chuẩn → Thực thi & Thu thập bằng chứng → Quản lý lỗi & RCA → Khắc phục & Kiểm thử xác minh/hồi quy*. Bộ 59 test case được thiết kế bằng 6 kỹ thuật hộp đen bổ trợ nhau (Bảng 1.7), kết hợp thông tin đọc từ mã nguồn để nhận diện chính xác ranh giới giá trị biên và kịch bản đoán lỗi.

Bảng 1.7. Sáu kỹ thuật thiết kế test case áp dụng trong đồ án

| Kỹ thuật | Nguyên lý cốt lõi | Ví dụ điển hình trong đồ án |
| --- | --- | --- |
| Phân vùng tương đương (EP) | Chia miền đầu vào thành các lớp tương đương hợp lệ/không hợp lệ để chọn đại diện | Email trống / sai định dạng / hợp lệ khi thêm bác sĩ (`TC-M5-01`) |
| Phân tích giá trị biên (BVA) | Kiểm tra ngay tại biên và sát hai bên biên của quy tắc nghiệp vụ | Thời lượng `4 / 5` phút (`TC-M4-02`), mật khẩu `6 / 7` ký tự (`TC-M5-02`), đặt trước `30` phút (`TC-M9-01`) |
| Bảng quyết định (DT) | Tổ hợp các điều kiện logic để kiểm chứng đầy đủ các nhánh xử lý | Tổ hợp trường hiển thị và bắt buộc ở biểu mẫu bệnh nhân (`TC-M9-04`) |
| Chuyển trạng thái (ST) | Kiểm chứng các trạng thái và điều kiện chuyển tiếp hợp lệ / bất hợp lệ | Luồng Đặt → Đổi → Hủy lịch (`TC-M2-01, -02`); Đăng nhập → Khóa → Mở (`TC-M7-13`) |
| Ca sử dụng (UC) | Đi trọn một kịch bản nghiệp vụ đầu – cuối theo góc nhìn người dùng thực | Quản trị viên tạo lịch hẹn mới từ giao diện Calendar (`TC-M3-01`) |
| Đoán lỗi (EG) | Đặt giả thuyết từ kinh nghiệm và phân tích tĩnh để bẫy các điểm dễ sót | Đặt chồng giờ một phần (`TC-M1-07`), XSS (`TC-M4-05`), API tạo lịch trùng (`TC-M8-05`), đa IP (`TC-M7-14`) |

Về hệ thống công cụ, nhóm vận dụng trọn vẹn **6 công cụ SQA nền tảng của bài giảng** (quy trình kèm hướng dẫn công việc, biểu mẫu, checklist, công cụ CASE quản lý lỗi GitHub Issues, bộ test case trên Sheets/Excel và phân tích tĩnh), kết hợp **Selenium IDE** (`selenium-side-runner` chạy file `.side` tự động không giao diện) và bộ công cụ mở rộng đã được giảng viên chấp thuận ngày `03/12/2026` (Postman/curl, Apache JMeter, Google Lighthouse, PHPStan) cùng script kiểm chứng đối chứng Python/Playwright.

## 1.3 Kết luận chương

Chương 1 đã làm rõ kiến trúc MVC 7 tầng của Easy!Appointments 1.6.1, phạm vi 9 module phòng khám và mô hình Docker hai baseline (`Baseline 1` đánh giá hiện trạng gốc, `Baseline 2` kiểm chứng bản vá cải tiến). Về mặt học thuật, đồ án được đặt trên nền tảng cân bằng giữa **SQA (phòng ngừa, quản trị và kiểm toán quy trình)** với **SQC (phát hiện, đo lường sản phẩm và xác minh khắc phục)**, tích hợp bộ ba tiêu chuẩn **ISO/IEC 9126 – ISO 9000-3 – CMMI**, khung **Quản lý cấu hình SCM**, hệ chỉ số **Product & Process Metrics** và mô hình **Chi phí chất lượng CoQ**. Đây là cơ sở phương pháp luận xuyên suốt để Chương 2 thiết lập kế hoạch QA/QC và hệ thống quản lý cấu hình chi tiết.
