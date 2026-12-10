# Chương 1: TỔNG QUAN VỀ HỆ THỐNG VÀ CHẤT LƯỢNG PHẦN MỀM

Chương này giới thiệu hệ thống được kiểm thử (Easy!Appointments 1.6.1: chức năng, kiến trúc, 9 module trong phạm vi và môi trường Docker của nhóm) và tóm tắt cơ sở lý thuyết dùng trong toàn bộ đồ án: khái niệm chất lượng phần mềm, phân biệt đảm bảo chất lượng (SQA) và kiểm soát chất lượng (SQC), mô hình chất lượng ISO 9126, các kỹ thuật và công cụ kiểm thử theo bài giảng của học phần.

## 1.1 Giới thiệu hệ thống Easy!Appointments 1.6.1

### 1.1.1 Tổng quan

Easy!Appointments là phần mềm đặt lịch hẹn trực tuyến mã nguồn mở do Alex Tselegidis phát triển, phát hành theo giấy phép GPL-3.0 trên GitHub (Tselegidis, n.d.). Phần mềm cho phép khách hàng tự đặt, đổi, hủy lịch qua một trang web công khai mà không cần tài khoản, còn nhân viên quản lý lịch hẹn, dịch vụ, người cung cấp dịch vụ và giờ làm việc ở trang quản trị. Hệ thống dùng chung cho nhiều ngành (phòng khám, salon, tư vấn), vì vậy nhóm cấu hình nó thành hệ thống đặt lịch của một phòng khám giả định và ánh xạ khái niệm phòng khám vào thực thể của hệ thống ở mục 2.1 (Bảng 2.1: bệnh nhân là Customer, bác sĩ là Provider, lễ tân là Secretary, loại khám là Service).

Nhóm chọn phiên bản 1.6.1, bản phát hành chính thức mới nhất khi bắt đầu đồ án (02/12/2026). Lý do chọn hệ thống này được trình bày ở Lời mở đầu: có mã nguồn để truy nguyên nhân gốc của lỗi, có đủ quy tắc nghiệp vụ để thiết kế test case theo giá trị biên, và cài được trọn vẹn trên máy cá nhân.

Các chức năng chính của bản 1.6.1:

- **Trang đặt lịch công khai** (4 bước): chọn loại khám và bác sĩ → chọn ngày, giờ trống → nhập thông tin bệnh nhân → xác nhận. Sau khi đặt, hệ thống gửi email kèm link để bệnh nhân tự đổi hoặc hủy lịch.
- **Trang quản trị**: Calendar (xem, tạo, sửa lịch hẹn và giờ bận), Customers (bệnh nhân), Services và Categories (loại khám, chuyên khoa), Users (Admin, Provider, Secretary), Settings (cài đặt chung, cài đặt đặt lịch, giờ làm việc, API, bảo mật).
- **REST API v1** cho các hệ thống khác đọc và ghi dữ liệu.
- **Tích hợp** Google Calendar, CalDAV, LDAP, Webhooks, Matomo/Google Analytics (ngoài phạm vi kiểm thử của nhóm).

### 1.1.2 Kiến trúc

Easy!Appointments là ứng dụng web viết bằng PHP theo mô hình MVC của framework CodeIgniter (thư mục `system/` là CodeIgniter 3.2.0-dev, `system/core/CodeIgniter.php:58`), yêu cầu PHP ≥ 8.2 (`composer.json:31`) và cơ sở dữ liệu MySQL. Các thông tin dưới đây đọc từ mã nguồn tag 1.6.1 (dự đoán từ code về cấu trúc, không phải kết quả chạy thử).

Bảng 1.1. Các thành phần kiến trúc của Easy!Appointments 1.6.1

| Tầng | Thư mục / thành phần | Vai trò | Ví dụ liên quan tới kiểm thử |
| --- | --- | --- | --- |
| Giao diện (View + JavaScript) | `application/views/`, `assets/js/` (jQuery 3.7, Bootstrap 5.3, FullCalendar 6.1, Moment) | Trang đặt lịch, trang quản trị, kiểm tra dữ liệu phía trình duyệt | `assets/js/pages/booking.js` (trang đặt lịch), `assets/js/pages/services.js:294-304` (kiểm tra thời lượng, giá loại khám) |
| Điều khiển (Controller) | `application/controllers/` (44 controller giao diện web) | Nhận request, kiểm tra quyền, gọi model | `Booking.php` (đặt lịch công khai), `Calendar.php` (Calendar quản trị), `Login.php` (đăng nhập) |
| REST API | `application/controllers/api/v1/` (13 controller), đặc tả `openapi.yml` | API cho lịch hẹn, bệnh nhân, bác sĩ, loại khám, giờ trống, cài đặt | `Appointments_api_v1.php`, `Customers_api_v1.php`, `Availabilities_api_v1.php` |
| Nghiệp vụ (Model) | `application/models/` (15 model) | Kiểm tra và lưu dữ liệu từng thực thể (`validate()`, `save()`) | `Appointments_model.php:133` (thời lượng tối thiểu), `Providers_model.php:137-183` (tên đăng nhập, email trùng) |
| Thư viện | `application/libraries/` | Tính giờ trống, gửi email, phân quyền, xác thực API | `Availability.php` (giờ trống, lịch nhóm, khoảng thời gian bị khóa), `Api.php` (Basic Auth), `Notifications.php` (email) |
| Dữ liệu | MySQL, 13 bảng tiền tố `ea_` tạo bởi 70 migration trong `application/migrations/` | `appointments`, `users`, `user_settings`, `roles`, `services`, `service_categories`, `services_providers`, `secretaries_providers`, `settings`, `blocked_periods`, `working_plan_exceptions`, `consents`, `webhooks` | Giờ làm việc và giờ nghỉ của bác sĩ lưu dạng JSON trong `user_settings`; cài đặt đặt lịch lưu trong `settings` |
| Ngôn ngữ | `application/language/` (43 ngôn ngữ) | Bản dịch giao diện và email | Không có tiếng Việt (chỉ số U4, mục 3.4) |

Luồng xử lý một lần đặt lịch công khai: trình duyệt gọi `get_available_hours` để lấy khung giờ trống (thư viện `Availability` tính từ giờ làm việc, giờ nghỉ, ngày ngoại lệ, khoảng thời gian bị khóa và lịch đã có), người dùng điền form, `booking.js` kiểm tra dữ liệu phía trình duyệt, rồi gửi `POST /index.php/booking/register`; controller `Booking` kiểm tra lại khung giờ, tìm hoặc tạo bệnh nhân theo email, lưu lịch và gửi email. Chính sự phân tán kiểm tra dữ liệu giữa JavaScript, controller, model và API này là nguồn gốc của nhiều lỗi nhóm phát hiện (mục 3.7).

### 1.1.3 Phạm vi 9 module được kiểm thử

Nhóm chia hệ thống thành 9 module theo nghiệp vụ phòng khám, mỗi thành viên phụ trách 3 module. Bảng 1.2 nêu thành phần mã nguồn chính của từng module; yêu cầu chức năng chi tiết và số test case ở Bảng 2.2.

Bảng 1.2. Chín module trong phạm vi và thành phần mã nguồn chính

| Mã | Module | Người dùng | Thành phần chính trong mã 1.6.1 | Phụ trách |
| --- | --- | --- | --- | --- |
| M1 | Đặt lịch khám online | Bệnh nhân | `controllers/Booking.php`, `assets/js/pages/booking.js`, `libraries/Availability.php` | Nam Anh |
| M2 | Đổi / hủy lịch và email | Bệnh nhân | `controllers/Booking.php`, `controllers/Booking_cancellation.php`, `libraries/Notifications.php` | Nam Anh |
| M3 | Quản lý lịch hẹn | Admin, lễ tân, bác sĩ | `controllers/Calendar.php`, `assets/js/components/appointments_modal.js`, `models/Appointments_model.php` | Hoàn |
| M4 | Loại khám và chuyên khoa | Admin | `controllers/Services.php`, `controllers/Service_categories.php`, `models/Services_model.php` | Hoàn |
| M5 | Bác sĩ và giờ làm việc | Admin | `controllers/Providers.php`, `controllers/Working_plan_exceptions.php`, `controllers/Blocked_periods.php` | Hoàn |
| M6 | Bệnh nhân | Admin, lễ tân | `controllers/Customers.php`, `models/Customers_model.php` | Phượng |
| M7 | Tài khoản và phân quyền | Mọi nhân viên | `controllers/Login.php`, `controllers/Recovery.php`, `libraries/Accounts.php`, `libraries/Permissions.php` | Phượng, Nam Anh |
| M8 | REST API | Hệ thống bên ngoài | `controllers/api/v1/*`, `libraries/Api.php` | Phượng |
| M9 | Cài đặt đặt lịch | Admin | `controllers/Booking_settings.php`, `models/Settings_model.php` | Nam Anh |

### 1.1.4 Môi trường cài đặt bằng Docker

Theo yêu cầu của đề bài và quy ước của nhóm, mọi kiểm thử chạy trên bản cài cục bộ, không chạy trên trang demo công khai của nhà phát triển. Nhóm đóng gói môi trường bằng Docker Compose trong thư mục `env/` của repo để mọi máy có cùng cấu hình:

- `env/Dockerfile`: dựng từ image `php:8.3-apache`, cài thư viện `gd`, `mysqli`, `pdo_mysql`, đặt múi giờ PHP `Asia/Ho_Chi_Minh`, tải gói phát hành chính thức `easyappointments-1.6.1.zip` từ GitHub và chép hai file cấu hình riêng của nhóm (`config.php`: địa chỉ cổng 8888 và CSDL trong Docker; `email.php`: gửi thư vào Mailpit). Nhóm không sửa bất kỳ file mã nguồn nào khác.
- `env/docker-compose.yml`: 4 dịch vụ `app` (cổng 8888), `mysql` (MySQL 8.0, dữ liệu lưu ở volume `ea-db`), `phpmyadmin` (cổng 8080, đọc CSDL khi đối chiếu kết quả) và `mailpit` (cổng 8025, hộp thư giả nhận mọi email thông báo, để kiểm thử email mà không gửi ra ngoài).
- Script tiện ích: `start.bat`, `stop.bat`, `reset.bat` (xóa sạch CSDL để kiểm thử lại trên môi trường sạch), `seed.bat` (nhập dữ liệu mẫu qua REST API, script `env/seed/seed-data.php`: 2 bác sĩ BS. An và BS. Bình, 1 lễ tân, 4 loại khám thuộc 2 chuyên khoa, 3 bệnh nhân mẫu bn1–bn3), `kiem-tra.bat` (kiểm tra Docker và trạng thái container).

Bảng 1.3 tóm tắt các dịch vụ của môi trường; cấu hình chi tiết (trình duyệt, máy chạy, múi giờ) ở Bảng 2.5.

Bảng 1.3. Các dịch vụ trong môi trường kiểm thử `env/`

| Dịch vụ | Image | Cổng | Dùng để |
| --- | --- | --- | --- |
| app | Dựng từ `env/Dockerfile` (PHP 8.3 + Apache + Easy!Appointments 1.6.1) | 8888 | Hệ thống được kiểm thử |
| mysql | `mysql:8.0` | 33060 | Cơ sở dữ liệu; đọc kết quả bằng lệnh `mysql` trong container |
| phpmyadmin | `phpmyadmin:5.2.1` | 8080 | Xem dữ liệu khi đối chiếu kết quả thực tế |
| mailpit | `axllent/mailpit:v1.7` | 8025 | Nhận email thông báo đặt, đổi, hủy lịch và khôi phục mật khẩu |

## 1.2 Cơ sở lý thuyết về đảm bảo và kiểm soát chất lượng phần mềm

### 1.2.1 Chất lượng phần mềm

Nhóm hiểu chất lượng phần mềm theo hai góc nhìn được nêu trong học phần (Nguyễn Quốc Hùng, 2026; Galin, 2004). Góc nhìn thứ nhất xuất phát từ đặc tả: một hệ thống đặt lịch khám có chất lượng khi hành vi của nó khớp với các quy tắc đã ghi ra, và mỗi chỗ lệch khỏi quy tắc được coi là một lỗi. Góc nhìn thứ hai xuất phát từ người dùng: bệnh nhân và lễ tân phải dùng được hệ thống một cách thuận tiện, kể cả khi đặc tả không nói gì về điều đó. Trong đồ án, góc nhìn thứ nhất được đo bằng test case và bug report; góc nhìn thứ hai được đo bằng thử nghiệm khả dụng với người dùng mới. Ngoài hai góc nhìn này, chất lượng còn gắn với các ràng buộc của dự án như số lỗi ở mức chấp nhận được, thời hạn, chi phí và khả năng duy trì về sau.

Báo cáo dùng thống nhất bốn thuật ngữ về lỗi theo bài giảng và bảng thuật ngữ ISTQB (International Software Testing Qualifications Board, n.d.):

- **Lỗi của con người (error, mistake)**: một quyết định sai của người làm ra phần mềm, chẳng hạn hiểu nhầm yêu cầu.
- **Khiếm khuyết (fault, bug)**: dấu vết của quyết định sai đó trong sản phẩm, có thể là một dòng mã, một mục cấu hình hay một đoạn tài liệu bị thiếu hoặc thừa. Ví dụ trong đồ án: điều kiện kiểm tra trùng lịch chỉ bắt trường hợp bao trọn (`application/controllers/Booking.php:504-505`, nguyên nhân của BUG-06).
- **Hỏng hóc (failure)**: hành vi sai mà người dùng hoặc tester quan sát được khi đoạn mã có khiếm khuyết chạy. Ví dụ: cùng một bệnh nhân đặt được 2 lịch chồng giờ (TC-M1-07 không đạt).
- **Sự cố (incident)**: sự việc ngoài mong đợi được ghi nhận lại để điều tra, chưa chắc đã do khiếm khuyết của phần mềm.

Kiểm thử phát hiện hỏng hóc; phân tích nguyên nhân gốc (mục 3.7) lần ngược từ hỏng hóc về khiếm khuyết trong mã.

### 1.2.2 Đảm bảo chất lượng (SQA) và kiểm soát chất lượng (SQC)

Bảng 1.4. Phân biệt SQA và SQC theo bài giảng

| Tiêu chí | Đảm bảo chất lượng (QA / SQA) | Kiểm soát chất lượng (QC / SQC) |
| --- | --- | --- |
| Đối tượng | Quy trình (process) | Sản phẩm (product) |
| Tính chất | Phòng ngừa lỗi | Phát hiện lỗi |
| Câu hỏi trả lời | Nhóm có đang làm đúng cách không: quy trình đã được viết ra chưa, có được làm theo không, yêu cầu có được mọi người hiểu như nhau không | Sản phẩm có đúng không: hệ thống chạy thật có cho kết quả như yêu cầu không, lỗi nào còn tồn tại và đã được sửa chưa |
| Hoạt động điển hình | Lập kế hoạch chất lượng, rà soát (review), checklist, quy trình và biểu mẫu, phân tích tĩnh, đo lường | Lập kế hoạch kiểm thử, viết test case, chuẩn bị môi trường và dữ liệu, thực thi, mô tả lỗi, kiểm thử lại |
| Áp dụng trong đồ án | Kế hoạch QA/QC (Chương 2), rà soát chéo test case, rà soát mã nguồn và PHPStan, quy trình QT-DN và biểu mẫu BM-01 đến BM-04 (mục 4.8) | Chạy 59 test case, đo 4 đặc tính, ghi 16 lỗi trên GitHub Issues, kiểm thử lại, Selenium (Chương 3, 4) |

Theo cách phân loại của Galin (2004) được dùng trong bài giảng chương 2, một hệ thống SQA đầy đủ có sáu nhóm thành phần, đi từ trước khi dự án bắt đầu (xem xét hợp đồng, lập kế hoạch) tới trong suốt vòng đời (rà soát, kiểm thử, bảo trì), qua hạ tầng phòng ngừa lỗi (quy trình, biểu mẫu, checklist, quản lý cấu hình), phần quản lý (tiến độ, chỉ số, chi phí chất lượng), tiêu chuẩn và chứng nhận, cho tới con người và tổ chức. Với một nhóm sinh viên kiểm thử một phần mềm có sẵn, phần có ý nghĩa nhất là bản kế hoạch chất lượng: nó phải nói rõ nhóm muốn đạt mức chất lượng nào, khi nào một giai đoạn được coi là bắt đầu và kết thúc, và lịch các lần rà soát, kiểm thử. Đồ án áp dụng các thành phần (1)–(4) ở quy mô nhóm 3 người: kế hoạch chất lượng ở mục 2.4, quy trình và biểu mẫu ở mục 4.8, chỉ số chất lượng ở Bảng 2.3, quản lý cấu hình bằng Git và kiểm soát tài liệu bằng repo GitHub.

Bài giảng chương 3 tách việc đánh giá sản phẩm thành ba câu hỏi. **Xác minh** (verification) hỏi đầu ra của từng giai đoạn có khớp với điều kiện đã đặt ra cho giai đoạn đó không. **Thẩm định** (validation) hỏi hệ thống hoàn chỉnh có đáp ứng yêu cầu đã đặc tả không. **Đánh giá mức phù hợp** (qualification) hỏi hệ thống có dùng được trong bối cảnh thật không. Trong đồ án, rà soát mã và rà soát chéo test case là hoạt động xác minh; chạy test case và thử nghiệm khả dụng với người dùng thật là hoạt động thẩm định. Rà soát (review) là cách tìm lỗi mà không cần chạy chương trình, bằng cách để người khác đọc sản phẩm; nhóm áp dụng rà soát ngang hàng (peer review) khi các thành viên đọc chéo test case của nhau ngày 03/12.

### 1.2.3 Mô hình chất lượng ISO 9126

Mô hình ISO/IEC 9126-1:2001 mô tả chất lượng sản phẩm phần mềm bằng 6 đặc tính, mỗi đặc tính lại chia thành các đặc tính con. Bảng 1.5 diễn giải từng đặc tính theo cách nhóm áp dụng cho hệ thống đặt lịch khám, kèm tên tương ứng trong ISO/IEC 25010:2011, tiêu chuẩn kế thừa ISO 9126.

Bảng 1.5. Sáu đặc tính chất lượng của ISO 9126

| Đặc tính (ISO 9126) | Câu hỏi đánh giá (nhóm diễn giải) | Đặc tính con | Tương ứng ISO/IEC 25010 | Dùng trong đồ án |
| --- | --- | --- | --- | --- |
| Tính chức năng (Functionality) | Hệ thống có làm đúng và đủ những việc người dùng cần, và chỉ cho đúng người truy cập dữ liệu | Phù hợp, Chính xác, Khả năng tương tác, Bảo mật / an toàn | Functional suitability; Security; Compatibility (tương tác) | Có (F1–F3) |
| Tính tin cậy (Reliability) | Hệ thống có giữ được hoạt động đúng khi gặp dữ liệu sai, tải đồng thời hay khởi động lại | Hoàn thiện, Chịu lỗi, Phục hồi | Reliability (Maturity, Fault tolerance, Recoverability) | Có (R1–R3) |
| Tính khả dụng (Usability) | Người dùng mới có tự hiểu và thao tác được không, có thấy dễ chịu khi dùng không | Dễ hiểu, Dễ học, Dễ vận hành, Hấp dẫn | Usability / Interaction capability | Có (U1–U4) |
| Tính hiệu quả (Efficiency) | Thời gian phản hồi và lượng tài nguyên dùng có hợp lý so với công việc không | Đáp ứng thời gian, Sử dụng tài nguyên | Performance efficiency | Có (E1–E3) |
| Khả năng bảo trì (Maintainability) | Đội phát triển có dễ tìm nguyên nhân lỗi, sửa và kiểm lại không | Phân tích được, Thay đổi được, Ổn định, Kiểm thử được | Maintainability | Không đo; chỉ ghi nhận SA-12 (mục 4.8) |
| Tính khả chuyển (Portability) | Có dễ cài và chạy trên môi trường khác không | Thích nghi, Cài đặt được, Cùng tồn tại, Thay thế được | Portability / Flexibility | Không đo |

Nhóm chọn 4 đặc tính đầu vì đây là những đặc tính người dùng của một hệ thống đặt lịch khám cảm nhận trực tiếp: đặt đúng lịch và bảo vệ được dữ liệu bệnh nhân (chức năng), không tạo lịch trùng hay lỗi máy chủ (tin cậy), bệnh nhân lớn tuổi tự đặt được (khả dụng), trang mở nhanh (hiệu quả). Khả năng bảo trì và tính khả chuyển chủ yếu liên quan tới đội phát triển; nhóm không sửa mã nguồn nên không có dữ liệu thật để đo hai đặc tính này. Chỉ số và ngưỡng đạt của 4 đặc tính được xác định ở Bảng 2.3.

Ngoài ISO 9126, học phần còn giới thiệu mô hình McCall, vốn gom các yếu tố chất lượng theo ba giai đoạn sử dụng sản phẩm (vận hành, sửa đổi, chuyển giao). Nhóm chọn ISO 9126 vì đề bài yêu cầu đánh giá theo các đặc tính của mô hình này.

### 1.2.4 Quy trình và kỹ thuật kiểm thử

Quy trình kiểm thử nhóm áp dụng đi theo trình tự trong bài giảng: có kế hoạch trước, rồi mới thiết kế test case và dữ liệu, chạy trên hệ thống, đối chiếu kết quả thực tế với kết quả mong đợi và cuối cùng tổng hợp thành báo cáo. Mỗi case không đạt sinh ra một bug report có đủ bước tái hiện để người khác lặp lại được. Cách nhóm cụ thể hóa trình tự này ở mục 2.4 và 4.1.

Các kỹ thuật thiết kế test case nhóm dùng đều là kỹ thuật hộp đen, dựa trên đặc tả và hành vi quan sát được; mã nguồn chỉ dùng để đặt giả thuyết và tìm giá trị biên:

Bảng 1.6. Kỹ thuật thiết kế test case

| Kỹ thuật | Ý tưởng | Ví dụ trong đồ án |
| --- | --- | --- |
| Phân vùng tương đương (EP) | Chia dữ liệu vào thành các lớp mà hệ thống xử lý như nhau, mỗi lớp chọn một đại diện | Email trống / sai định dạng / hợp lệ khi thêm bác sĩ (TC-M5-01) |
| Phân tích giá trị biên (BVA) | Lỗi hay xảy ra ở biên của miền giá trị, nên thử ngay tại và sát hai bên biên | Thời lượng 4 / 5 phút (TC-M4-02), mật khẩu 6 / 7 ký tự (TC-M5-02), đặt trước 30 phút (TC-M9-01) |
| Bảng quyết định (DT) | Liệt kê tổ hợp điều kiện và hành động tương ứng | Tổ hợp trường hiển thị / bắt buộc ở form bệnh nhân (TC-M9-04) |
| Chuyển trạng thái (ST) | Kiểm thử các trạng thái và chuyển tiếp hợp lệ, không hợp lệ | Đặt → đổi → hủy lịch (TC-M2-01, -02); đăng nhập → khóa → mở (TC-M7-13) |
| Ca sử dụng (UC) | Đi hết một luồng nghiệp vụ từ đầu tới cuối như người dùng thật | Admin tạo lịch từ Calendar (TC-M3-01) |
| Đoán lỗi (EG) | Dựa trên kinh nghiệm và đọc mã để thử các tình huống dễ sai | Chồng giờ một phần (TC-M1-07), mã HTML/script (TC-M4-05), API tạo lịch trùng (TC-M8-05) |

Ngoài kiểm thử chức năng thủ công, nhóm thực hiện kiểm thử bảo mật, chịu lỗi, khả dụng, hiệu năng, kiểm thử lại và kiểm thử tự động (Bảng 2.4).

### 1.2.5 Công cụ hỗ trợ QA/QC

Chương 4 của học phần coi sáu thứ là công cụ hỗ trợ QA/QC: quy trình kèm hướng dẫn công việc, biểu mẫu, checklist, công cụ CASE, test case và phân tích tĩnh. Ở mức phần mềm cụ thể, bài giảng nêu ví dụ cho từng nhu cầu: quản lý lỗi (Bugzilla, Mantis), soạn test case (Excel, Word), đo tốc độ phản hồi và kiểm thử tự động (Selenium).

Tương ứng trong đồ án: test case và dashboard trên Google Sheets / Excel; GitHub Issues làm công cụ quản lý lỗi (cùng loại Bugzilla, Mantis, Jira); Selenium IDE cho kiểm thử tự động hồi quy (mục 4.9); đủ 6 công cụ SQA được áp dụng cho tình huống chức năng đăng nhập (mục 4.8). Các công cụ ngoài bài giảng là Postman/curl, JMeter, Lighthouse và PHPStan; nhóm đã hỏi và được giảng viên đồng ý cho dùng ngày 03/12/2026 (Bảng 2.6).

**Selenium IDE** là tiện ích mở rộng trình duyệt của dự án Selenium (Selenium Project, n.d.), ghi và phát lại thao tác người dùng thành các lệnh (command) như `open`, `click`, `type`, `select`, `waitForElementVisible`, `assertText`; mỗi lệnh có một đích (target) chỉ định phần tử bằng `id=`, `css=`… và một giá trị (value). Một dự án Selenium IDE lưu dưới dạng file `.side` (JSON) và có thể chạy lại không cần giao diện bằng công cụ dòng lệnh chính thức `selenium-side-runner`, nhờ đó dùng làm bộ kiểm thử hồi quy sau mỗi lần thay đổi cấu hình hay phiên bản.

## 1.3 Kết luận chương

Easy!Appointments 1.6.1 là ứng dụng PHP/CodeIgniter theo mô hình MVC, có trang đặt lịch công khai, trang quản trị và REST API; nhóm cài nó trong Docker (`env/`) với Mailpit và phpMyAdmin để quan sát đủ email và dữ liệu khi kiểm thử. Về lý thuyết, đồ án dựa trên phân biệt SQA (phòng ngừa, hướng quy trình) và SQC (phát hiện, hướng sản phẩm), mô hình ISO 9126 với 4 đặc tính được chọn, và các kỹ thuật thiết kế test case hộp đen. Chương 2 dùng các khái niệm này để xác định yêu cầu chất lượng cụ thể và lập kế hoạch QA/QC.
