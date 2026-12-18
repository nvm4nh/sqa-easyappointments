# Chương 2: YÊU CẦU CHẤT LƯỢNG, VẬN DỤNG TIÊU CHUẨN VÀ KẾ HOẠCH QA/QC – SCM

Chương 2 cụ thể hóa giai đoạn hoạch định chất lượng của đồ án: ánh xạ nghiệp vụ phòng khám và hệ thống yêu cầu sản phẩm theo ISO/IEC 9126; vận dụng tiêu chuẩn quản lý quy trình **ISO 9000-3** và **CMMI** được cắt giảm hợp lý cho dự án nhỏ kèm ma trận phân định trách nhiệm **RACI**; thiết lập kế hoạch phối hợp SQA – SQC và hệ thống **Quản lý cấu hình phần mềm (SCM)** đầy đủ (định danh `SCI`, xác lập 4 mốc Baseline, kiểm soát thay đổi và kiểm soát tài liệu).

## 2.1 Ánh xạ nghiệp vụ phòng khám vào hệ thống

Để đánh giá Easy!Appointments 1.6.1 đúng trong bối cảnh cơ sở y tế quy mô nhỏ (2–5 bác sĩ, tiếp nhận vài chục lượt khám/ngày), nhóm ánh xạ các khái niệm vận hành phòng khám vào thực thể dữ liệu và vai trò phân quyền của hệ thống như Bảng 2.1.

Bảng 2.1. Ánh xạ khái niệm phòng khám vào Easy!Appointments 1.6.1

| Khái niệm phòng khám | Thực thể hệ thống | Vai trò và quyền hạn nghiệp vụ |
| --- | --- | --- |
| Bệnh nhân | `Customer` | Đặt, đổi, hủy lịch khám qua cổng công khai 4 bước (không dùng tài khoản đăng nhập) |
| Bác sĩ | `Provider` | Đăng nhập trang quản trị để xem và quản lý lịch khám cá nhân |
| Lễ tân / Điều phối | `Secretary` | Quản lý lịch hẹn của các bác sĩ được phân công và tra cứu danh sách bệnh nhân |
| Quản trị phòng khám | `Admin` | Cấu hình chuyên khoa, loại khám, bác sĩ, giờ làm việc, chính sách đặt lịch và API |
| Loại khám | `Service` | Dịch vụ khám cụ thể có thời lượng (phút), đơn giá và số bệnh nhân tối đa/khung giờ |
| Chuyên khoa | `Service category` | Nhóm phân loại các dịch vụ khám (Nội tổng quát, Nhi khoa) |

## 2.2 Yêu cầu chức năng theo module

Từ đề bài và rà soát tài liệu/mã nguồn `1.6.1`, nhóm xác lập 26 yêu cầu chức năng (`YC-01..YC-26`, truy vết chi tiết tại Bảng 4.11) phân bổ trên 9 module và được kiểm chứng bởi 59 test case (Bảng 2.2).

Bảng 2.2. Phạm vi yêu cầu chức năng theo 9 module và phân bổ test case

| Mã | Module | Yêu cầu chức năng trọng tâm | Số TC |
| --- | --- | --- | --- |
| M1 | Đặt lịch khám online | Chọn loại khám, bác sĩ, ngày giờ trống hợp lệ; nhập hồ sơ bệnh nhân; xác nhận; chặn đặt trùng | 7 |
| M2 | Đổi / hủy lịch và email | Đổi lịch qua liên kết email; hủy lịch bắt buộc nêu lý do; chặn đổi/hủy dưới 30 phút trước giờ khám | 4 |
| M3 | Quản lý lịch hẹn | Tạo, sửa, xóa lịch hẹn trên Calendar quản trị; cảnh báo trùng giờ bác sĩ; khóa giờ bận | 5 |
| M4 | Loại khám & chuyên khoa | Ràng buộc thời lượng, giá, sĩ số khám nhóm; chống thực thi mã HTML/JavaScript (XSS) | 5 |
| M5 | Bác sĩ & giờ làm việc | Tạo hồ sơ bác sĩ, lịch làm việc theo thứ, giờ nghỉ trưa, ngày ngoại lệ, kỳ nghỉ lễ toàn phòng khám | 5 |
| M6 | Bệnh nhân | Thêm, sửa, tìm kiếm theo SĐT, xóa bệnh nhân; không trùng email và không bị ghi đè hồ sơ | 4 |
| M7 | Tài khoản & phân quyền | Đăng nhập, khóa tạm khi sai mật khẩu, quên mật khẩu, quản lý phiên, CAPTCHA, phân quyền 3 vai trò | 20 |
| M8 | REST API | Xác thực API, truy vấn giờ trống khớp giao diện web, CRUD bệnh nhân và lịch hẹn tuân thủ quy tắc | 5 |
| M9 | Cài đặt đặt lịch | Thời gian đặt trước tối thiểu, giới hạn ngày đặt xa nhất, cấu hình trường bắt buộc, tắt cổng đặt lịch | 4 |
| | **Tổng cộng** | **26 yêu cầu chức năng (`YC-01` đến `YC-26`)** | **59** |

Các tham số biên cốt lõi được trích xuất trước từ mã nguồn `1.6.1` (hoạt động đọc mã SQA ngày `02–03/12`) để phục vụ thiết kế BVA: thời lượng lịch hẹn tối thiểu `5 phút` (`application/config/constants.php:93`), mật khẩu tối thiểu `7 ký tự` (`constants.php:83`), khóa tạm sau `5 lần` đăng nhập sai trong `300 giây` theo IP (`controllers/Login.php:71-78, :218`), đặt/đổi/hủy trước tối thiểu `30 phút` (`controllers/Booking.php:184, :242`; `libraries/Availability.php:82`), đặt xa nhất `90 ngày`, bước khung giờ `15 phút`, bắt buộc số điện thoại (`models/Customers_model.php:121`) và giới hạn lưu lượng chung `100 request / 120 giây / IP` (`core/EA_Controller.php:93`).

## 2.3 Yêu cầu chất lượng sản phẩm theo ISO 9126

Bảng 2.3 định nghĩa **13 chỉ số đo chất lượng sản phẩm (Product Metrics)** thuộc 4 đặc tính ISO/IEC 9126 kèm ngưỡng đạt cho phòng khám nhỏ. Đặc biệt, để đảm bảo tính chính xác phương pháp luận, chỉ số **`F1`** chỉ tính trên tập con **50 test case thuộc đặc tính Tính chức năng** (tách biệt với tỉ lệ đạt chung của toàn bộ 59 test case), và chỉ số **`E2`** yêu cầu thỏa mãn **đồng thời** cả ngưỡng độ trễ phân vị thứ 90 của các request thành công lẫn ngưỡng tỉ lệ xử lý request thành công.

Bảng 2.3. Yêu cầu chất lượng sản phẩm, chỉ số đo và ngưỡng nghiệm thu theo ISO 9126

| Đặc tính (ISO/IEC 25010) | Đặc tính con | Mã & Tên chỉ số đo | Ngưỡng đạt | Phương pháp đo kiểm |
| --- | --- | --- | --- | --- |
| **Tính chức năng** (*Functional suitability + Security*) | Phù hợp, Chính xác, Bảo mật | `F1` Tỉ lệ đạt của các TC thuộc đặc tính Chức năng (50 TC); `F2` Số lỗi Critical còn mở; `F3` Tỉ lệ đạt của 19 TC bảo mật | `F1 ≥ 90%`; `F2 = 0`; `F3 = 100%` | Thực thi 50 TC chức năng (và 19 TC bảo mật), đối chiếu CSDL, thống kê trên GitHub Issues |
| **Tính tin cậy** (*Reliability*) | Hoàn thiện, Chịu lỗi, Phục hồi | `R1` Bảo toàn dữ liệu sau khởi động lại; `R2` Số phản hồi HTTP `5xx` khi gửi dữ liệu sai; `R3` Số cặp lịch trùng khi đặt đồng thời | `R1 = 100%`; `R2 = 0`; `R3 = 0` | `docker compose restart` & `down/up`; gửi 12 request API biên/sai; đặt đồng thời 3 trình duyệt |
| **Tính khả dụng** (*Usability*) | Dễ hiểu, Dễ học, Dễ vận hành | `U1` Trung vị thời gian người mới đặt 1 lịch (`U1b` tỉ lệ đặt đúng không trợ giúp, `U1c` điểm SUS); `U2` Điểm Lighthouse Accessibility; `U3` Thông báo lỗi rõ ràng; `U4` Giao diện tiếng Việt | `U1 ≤ 180s` (`U1b = 5/5`, `U1c ≥ 68`); `U2 ≥ 80`; `U3 = Có`; `U4 = Có` | Thử nghiệm khả dụng 5 người dùng thật + phiếu SUS 10 câu; 6 lần đo Lighthouse; thực thi TC khả dụng |
| **Tính hiệu quả** (*Performance efficiency*) | Hành vi thời gian, Tài nguyên | `E1` Thời gian tải trang đặt lịch (LCP); `E2` Hiệu năng API giờ trống với 20 người dùng đồng thời; `E3` Mức RAM container ứng dụng | `E1 ≤ 3s`; `E2`: `p90(HTTP 200) ≤ 1s` **và** tỉ lệ `HTTP 200 ≥ 99%`; `E3 < 512 MB` | Lighthouse Mobile/Desktop (trung vị 3 lần); JMeter non-GUI phân tích file `.jtl` tách mã HTTP; `docker stats` |

## 2.4 Vận dụng tiêu chuẩn ISO 9000-3, CMMI cho dự án nhỏ và Kế hoạch QA/QC

### 2.4.1 Vận dụng ISO 9000-3 và cắt giảm quy trình CMMI (Process Tailoring)

Với quy mô nhóm 3 sinh viên thực hiện trong 2 tuần, việc bê nguyên bộ thủ tục của doanh nghiệp lớn sẽ gây quá tải hình thức. Bám sát hướng dẫn của Galin (2004, Chương 23–24) về đảm bảo chất lượng cho dự án nhỏ, nhóm ánh xạ trực tiếp các điều khoản cốt lõi của **ISO 9000-3** vào **07 vùng quy trình trọng tâm của CMMI** (5 vùng Cấp độ 2 – *Managed* và 2 vùng Cấp độ 3 – *Defined*) với sản phẩm đầu ra kiểm chứng được (Bảng 2.4).

Bảng 2.4. Vận dụng tích hợp ISO 9000-3 và CMMI được cắt giảm hợp lý cho dự án nhóm 3 người

| Điều khoản ISO 9000-3 | Vùng quy trình CMMI tương ứng | Cách thức cắt giảm hợp lý cho dự án nhỏ | Hồ sơ / Minh chứng thực tế trong đồ án |
| --- | --- | --- | --- |
| **4.1** Trách nhiệm quản lý & độc lập đánh giá | **PPQA** (*Process & Product QA* – L2) | Không lập phòng QA riêng; áp dụng **độc lập chéo**: người thiết kế/chạy module này được thành viên khác rà soát và Trưởng nhóm kiểm toán qua 3 cổng | Ma trận RACI (Bảng 2.9), checklist `report/ra-soat-tong.md`, 3 biên bản kiểm toán đóng `NC-01..05` (Mục 3.8) |
| **4.2, 5.4** Hệ thống chất lượng & Lập kế hoạch | **PP** (*Project Planning* – L2) | Lập 1 tài liệu kế hoạch sống gọn nhẹ kèm ngưỡng đo sản phẩm/quy trình và 2 bảng phân rã 72 đầu việc | `docs/01-ke-hoach-qaqc.md`, 2 bảng Google Sheets theo dõi công việc (`143,5` giờ công) |
| **4.3, 5.3** Xem xét hợp đồng / yêu cầu đầu vào | **PP & VER** (*Verification* – L3) | Rà soát đề bài, xin giảng viên phê duyệt công cụ ngoài bài giảng trước khi đo; ánh xạ 26 yêu cầu `YC-01..26` | Issue `#2` (phê duyệt công cụ `03/12`), Bảng 2.1, Bảng 2.2 |
| **4.5** Kiểm soát tài liệu & dữ liệu chất lượng | **CM** (*Configuration Management* – L2) | Chuẩn hóa mã hiệu quy trình `QT-DN`, hướng dẫn `HD-01..05`, biểu mẫu `BM-01..04` và bảng phiên bản báo cáo | `docs/06-qc-dang-nhap-xac-thuc.md`, `docs/07-quan-ly-cau-hinh-scm.md` (Bảng 2.15) |
| **4.8, 6.1** Định danh, truy vết & Quản lý cấu hình | **CM & PMC** (*Monitoring & Control* – L2) | Định danh 12 nhóm `SCI`, gắn tag 4 mốc Baseline trên Git, quản lý thay đổi qua 6 phiếu `CR` và Pull Request | Sổ đăng ký `SQA-SCM-01` (Bảng 2.13–2.15), 12 PRs, ma trận truy vết 2 chiều Bảng 4.11–4.12 |
| **4.10, 5.7** Xác minh, Thẩm định và Kiểm thử | **VER & VAL** (*Verification & Validation* – L3) | Thực hiện Peer Review 59 TC + phân tích tĩnh `SA-01..12` trước khi chạy test động và thử khả dụng với 5 người mới | Issue `#3`, Issues `#15–#26`, 59 TC, thử nghiệm khả dụng `09/12`, JMeter/Lighthouse |
| **4.13, 4.14, 4.20** Kiểm soát lỗi, CAPA & Thống kê | **MA** (*Measurement & Analysis* – L2) | Quản lý 16 lỗi bằng mẫu chuẩn `bug_report.yml`, truy RCA `file:dòng`, đo 13 Product + 10 Process Metrics + CoQ, vá trên `Baseline 2` | Issues `#28–#50`, Bảng 3.7–3.10, gói bản vá `env/cai-tien/` & kết quả `19/19` check CAPA đạt (Chương 5) |

### 2.4.2 Chiến lược phối hợp SQA – SQC và các loại kiểm thử

Chiến lược chất lượng của nhóm phân bổ nỗ lực xuyên suốt hai cánh tay đòn:
- **Hoạt động SQA (phòng ngừa & kiểm soát quy trình – chiếm 25,1% tổng giờ công phòng ngừa cộng kiểm toán xuyên suốt):** Chuẩn hóa môi trường và dữ liệu mẫu bất biến; thiết kế quy trình 10 bước `QT-DN`, biểu mẫu `BM-01..04`, checklist 28 mục; rà soát ngang hàng 100% test case trước ngày chạy (`03/12`); phân tích tĩnh mã nguồn để đặt giả thuyết lỗi từ thiết kế; kiểm toán tuân thủ tại 3 cổng chất lượng.
- **Hoạt động SQC (phát hiện & xác minh trên sản phẩm):** Triển khai 7 loại kiểm thử bổ trợ nhau như Bảng 2.5.

Bảng 2.5. Các loại kiểm thử triển khai trong đồ án

| Loại kiểm thử | Mục đích kiểm soát chất lượng | Module áp dụng | Đặc tính ISO 9126 |
| --- | --- | --- | --- |
| Chức năng hộp đen | Kiểm chứng quy tắc nghiệp vụ hợp lệ, biên và ngoại lệ | `M1–M9` | Tính chức năng (`F1`) |
| Bảo mật ứng dụng | Kiểm tra xác thực, khóa tài khoản, phân quyền, CSRF, XSS, SQLi, bảo vệ hồ sơ | `M4, M6, M7, M8, M9` | Tính chức năng – Bảo mật (`F2, F3`) |
| Chịu lỗi & đồng thời | Khởi động lại container, gửi payload API hỏng, đặt lịch đồng thời đa luồng | `M1, M3, M8` | Tính tin cậy (`R1, R2, R3`) |
| Khả dụng & tiếp cận | Đo tốc độ thao tác người mới, tỉ lệ đặt đúng, điểm SUS, WCAG và thông báo lỗi | `M1, M2, M7, M9` | Tính khả dụng (`U1–U4`) |
| Hiệu năng & tài nguyên | Đo LCP trang đặt lịch, độ trễ & tỉ lệ thành công API dưới tải 20 luồng, mức RAM | `M1, M8` | Tính hiệu quả (`E1–E3`) |
| Tự động hóa hồi quy | Phát lại tự động kịch bản giao diện (`.side`) và bộ kiểm chứng đối chứng CAPA | `M1–M8` | Tính chức năng, Tin cậy, Khả dụng |
| Kiểm thử tái hiện & xác minh | Tái hiện độc lập 16/16 lỗi trên bản sạch (`10/12`) và xác minh sau vá trên `Baseline 2` (`16/12`) | Toàn bộ 16 lỗi | Đóng vòng lặp CAPA |

### 2.4.3 Môi trường, công cụ và dữ liệu kiểm thử chuẩn hóa

Mọi phép đo đều thực thi trên môi trường Docker cục bộ đồng nhất (Bảng 2.6), sử dụng bộ công cụ gắn chặt với từng chỉ số đo (Bảng 2.7) và bộ dữ liệu mẫu phòng khám tái tạo tự động bằng `env/seed/seed-data.php` (Bảng 2.8).

Bảng 2.6. Cấu hình môi trường kiểm thử chuẩn hóa

| Thành phần | Cấu hình chuẩn hóa |
| --- | --- |
| Phiên bản đối tượng | Easy!Appointments `1.6.1` (`DEBUG_MODE = false`); `Baseline 1` (bản gốc) và `Baseline 2` (nạp overlay `GP1–GP6`) |
| Nền tảng container | Docker Compose: `php:8.3-apache`, `mysql:8.0`, `phpmyadmin:5.2.1`, `axllent/mailpit:v1.7` |
| Điểm truy cập cục bộ | Web & API: `http://localhost:8888`; Mailpit: `http://localhost:8025`; phpMyAdmin: `http://localhost:8080` |
| Cấu hình phần cứng đo | Đợt đo `04–12/12`: Intel Core i5-13420H, RAM 16 GB (Windows 11 Docker); Đợt xác minh `16/12`: Ubuntu 24.04 Docker |
| Trình duyệt & Múi giờ | Chrome/Chromium headless 1280×900, Edge, Firefox, giả lập Mobile 390 px; Múi giờ máy chủ `Asia/Ho_Chi_Minh` |

Bảng 2.7. Danh mục công cụ SQA/QC, trạng thái phê duyệt và chỉ số gắn kết

| Công cụ | Thuộc bài giảng | Mục đích vận dụng | Chỉ số liên quan |
| --- | --- | --- | --- |
| Google Sheets / Excel | Có | Quản lý 72 đầu việc, 59 test case, `BugReport.xlsx`, Dashboard, tính CoQ | `F1, F3`, `PM-01..10`, `CoQ` |
| GitHub & GitHub Issues | Tương đương Bugzilla/Jira | Quản lý cấu hình SCM (tag, PR), quản lý 16 lỗi `BUG` & 12 phiếu `SA` theo mẫu YAML | `F2`, `PM-05, PM-06`, `SCM` |
| Bộ tài liệu `QT-DN`, `BM`, `CL` | Có (6 công cụ SQA) | Quy trình 10 bước, 4 biểu mẫu chuẩn và checklist bảo mật đăng nhập 28 mục | `F3`, `PM-03, PM-04, PM-08` |
| Selenium IDE (`side-runner`) | Có | Tự động hóa hồi quy 8 kịch bản trong `smoke.side`, `quan-tri.side`, `kiem-chung-cai-tien.side` | `F1, U3`, `PM-10` |
| Postman / curl / Python | Ngoài bài giảng (duyệt `03/12`) | Kiểm thử REST API, đo chịu lỗi `R2`, đồng thời `R3` và kiểm chứng 19 mục CAPA (`GP7`) | `F1, F3, R2, R3`, `PM-09` |
| Apache JMeter `5.6.3` | Ngoài bài giảng (duyệt `03/12`) | Kiểm thử tải 20 người dùng đồng thời trên API giờ trống, xuất log `.jtl` tách mã HTTP | `E2` |
| Google Lighthouse | Ngoài bài giảng (duyệt `03/12`) | Đo tốc độ tải LCP Mobile/Desktop và kiểm toán tiếp cận WCAG tự động | `E1, U2` |
| PHPStan (mức 5) & `docker stats` | Ngoài bài giảng (duyệt `03/12`) | Phân tích tĩnh kiểu dữ liệu PHP cho 9 tệp đăng nhập; đo RAM container dưới tải | Phòng ngừa SQA; `E3` |

Bảng 2.8. Bộ dữ liệu mẫu phòng khám tự động hóa (`env/seed/seed-data.php`)

| Nhóm dữ liệu | Chi tiết bản ghi chuẩn hóa |
| --- | --- |
| Chuyên khoa & Loại khám | **Nội tổng quát:** Khám tổng quát (`30 phút`, `200.000đ`), Tái khám (`15 phút`, `100.000đ`); **Nhi khoa:** Khám nhi (`20 phút`, `150.000đ`), Tư vấn dinh dưỡng nhóm (`60 phút`, `100.000đ`, tối đa `5 người/khung`) |
| Nhân sự phòng khám | `admin` (Quản trị viên); `bs.an` – BS. Nguyễn Văn An (Thứ 2–Thứ 6, `08:00–17:00`, nghỉ `12:00–13:00`); `bs.binh` – BS. Lê Thị Bình (Thứ 2–Thứ 7, `08:00–12:00`); `letan.ha` – Lễ tân Hà (phụ trách lịch BS. An) |
| Bệnh nhân & Cài đặt gốc | 3 hồ sơ bệnh nhân mẫu `bn1`, `bn2`, `bn3` (`@test.local`, SĐT `0900000001..3`); đặt trước `30 phút`, đặt xa nhất `90 ngày`, bắt buộc SĐT, tắt CAPTCHA mặc định |

### 2.4.4 Ma trận vai trò – trách nhiệm các bên liên quan (RACI) và lịch trình

Theo yêu cầu của ISO 9000-3 và Galin (2004, Chương 25–27) về xác định rõ trách nhiệm của mọi bên liên quan trong hệ thống chất lượng, nhóm thiết lập ma trận **RACI** (*R: Responsible – Thực thi; A: Accountable – Phê duyệt/Chịu trách nhiệm giải trình; C: Consulted – Tham vấn; I: Informed – Được thông báo*) tại Bảng 2.9, kết hợp lịch trình thực tế 4 giai đoạn tại Bảng 2.10.

Bảng 2.9. Ma trận phân định vai trò và trách nhiệm các bên liên quan (RACI)

| Hoạt động SQA/QC trong vòng đời đồ án | Giảng viên HD & Phản biện (Sponsor / Auditor) | Đại diện Phòng khám & 5 Người thử (User Stakeholder) | Nam Anh (QA Lead & SCM Manager) | Nhật Hoàn (SQA Reviewer & Automation) | Yến Phượng (QC Performance & API) |
| --- | --- | --- | --- | --- | --- |
| Phê duyệt đề tài, phạm vi & công cụ mở rộng | **A / C** | I | **R** | I | I |
| Lập kế hoạch QA/QC, ngưỡng đo & sổ đăng ký SCM | C | C (bối cảnh y tế) | **A / R** | C | C |
| Xây dựng `QT-DN`, biểu mẫu, checklist & phân tích tĩnh | I | I | **A / R** | **R** (review chéo) | C |
| Thiết kế và Peer Review chéo 59 test case | I | I | **A / R** (29 TC) | **R** (15 TC, review M6–8) | **R** (15 TC, review M1–2) |
| Thực thi kiểm thử, đo tải, tin cậy & thử khả dụng | I | **R / C** (5 người thử N1–N3) | **A / R** (M1,2,9,7, R1–3, KD) | **R** (hậu kiểm M3–5, `.side`) | **R** (hậu kiểm M6–8, JMeter, LH) |
| Phân loại mức độ lỗi & truy nguyên nhân gốc (RCA) | I | I | **A / R** | C | **R** (nhóm lỗi M6, M8) |
| Thực thi khắc phục (`BL-2.0`) & xác minh cải tiến (`GP7`) | **C** (yêu cầu phản biện) | I | **A / R** | **R** (`kiem-chung.side`) | **R** (phân tích `.jtl`, `U2`) |
| Kiểm toán quy trình (PPQA Audit) & nghiệm thu báo cáo | **A** (đánh giá cuối) | I | **R** | **R** | **R** |

Bảng 2.10. Lịch trình triển khai thực tế gắn với các cổng Baseline

| Giai đoạn | Thời gian thực tế | Nội dung công việc và cổng kiểm soát hoàn thành |
| --- | --- | --- |
| 1. Khởi tạo & Phòng ngừa SQA | `02–03/12/2026` | Lập kế hoạch QA/QC, dựng Docker `env/`, dữ liệu mẫu; xây dựng `QT-DN`, phân tích tĩnh `SA-01..12`; thiết kế & Peer Review 59 TC; chốt công cụ với giảng viên → Đóng băng **`BL-0.1`** |
| 2. Thực thi SQC & Tái hiện độc lập | `04–10/12/2026` | Chạy 59/59 TC (`04–05/12`), ghi 16 lỗi `BUG-01..16`; đo `R1–R3`, thử khả dụng 5 người, JMeter, Lighthouse (`09/12`); chạy `smoke.side` và tái hiện 16/16 lỗi trên bản sạch (`10/12`) → Đóng băng **`BL-1.0`** |
| 3. Kiểm toán nội bộ & Nộp v1.0 | `11–14/12/2026` | Bổ sung `quan-tri.side` (M3–M5), kiểm `CL-12` xác nhận `SA-03`, hậu kiểm bảng khả dụng `E.6` (`12/12`); kiểm tra Turnitin `8%` (`14/12`) → Đóng băng **`BL-1.1`** |
| 4. CAPA, Xác minh & Giải trình v2.0 | `15–16/12/2026` | Tái kiểm thực nghiệm `SA-10`, `TC-M1-05`, JMeter `.jtl` trên `Baseline 1`; triển khai gói bản vá `GP1–GP6` trên `Baseline 2`, xác minh tự động `19/19` mục đạt; hoàn thiện SCM, CoQ, Process Metrics và Bản giải trình → Đóng băng **`BL-2.0`** |

### 2.4.5 Cổng chất lượng (Entry/Exit Criteria), quy trình quản lý lỗi và quản trị rủi ro

- **Tiêu chí bắt đầu (Entry Criteria):** Container `Baseline 1` hoạt động ổn định ở cổng `8888`, nạp thành công dữ liệu mẫu chuẩn; 100% test case đã qua Peer Review không còn góp ý mở; smoke test (đăng nhập `admin`, đặt 1 lịch, nhận email trên Mailpit) đạt.
- **Tiêu chí kết thúc (Exit Criteria):** (1) Với đánh giá `Baseline 1`: 100% (59/59) test case có trạng thái và minh chứng gốc, 100% lỗi có Bug Report đủ 15 trường kèm RCA `file:dòng` và tái hiện độc lập thành công; (2) Với xác minh cải tiến `Baseline 2`: 100% lỗi Critical/Major được khắc phục, bộ kiểm chứng đối chứng `GP7` đạt `19/19` không phát sinh lỗi hồi quy, và 100% điểm không phù hợp quy trình (`NC`) được đóng.
- **Vòng đời quản lý lỗi khép kín:** *New (ghi nhận kèm ảnh/log) → Confirmed (Trưởng nhóm QA duyệt mức độ theo Bảng 2.11 và gắn nhãn ISO) → Root Cause Analyzed (`file:dòng`) → Retested on Baseline 1 (`10/12`) → Patched in Baseline 2 (`env/cai-tien/`) → Verified & Closed (`16/12`)*.

Bảng 2.11. Tiêu chí phân loại mức độ nghiêm trọng của lỗi (Severity)

| Mức độ | Định nghĩa nghiệp vụ phòng khám | Ví dụ thực tế trong đồ án |
| --- | --- | --- |
| **Critical** | Làm lộ, mất hoặc ghi đè trái phép hồ sơ bệnh nhân; hoặc làm tê liệt luồng đặt lịch chính | `BUG-11`: Người lạ đặt lịch công khai ghi đè họ tên, SĐT của bệnh nhân cũ qua email |
| **Major** | Sai lệch quy tắc nghiệp vụ cốt lõi hoặc lỗ hổng xác thực/đặt trùng lịch nghiêm trọng | `BUG-03, 04, 06, 08, 09, 10, 13, 14, 15` (trùng lịch đồng thời, dò mật khẩu đa IP/API...) |
| **Minor** | Thiếu/sai thông báo lỗi, mã phản hồi HTTP chưa chuẩn nhưng chưa làm hỏng dữ liệu | `BUG-01, 02, 05, 07, 12, 16` (thiếu `#form-message`, API trả `500` khi JSON hỏng) |
| **Trivial** | Khiếm khuyết thẩm mỹ nhỏ, lệch căn lề không cản trở thao tác | Không ghi nhận lỗi mức Trivial |

Bảng 2.12. Nhận diện rủi ro dự án, biện pháp phòng ngừa và diễn biến thực tế

| Rủi ro nhận diện | Mức ảnh hưởng | Biện pháp phòng ngừa SQA | Diễn biến xử lý thực tế |
| --- | --- | --- | --- |
| Lỗi môi trường Docker giữa các máy | Chặn thực thi kiểm thử | Đóng gói Dockerfile chuẩn hóa riêng từ bản phát hành `1.6.1` thay vì dùng compose dev | Bản dev gốc lỗi PHP 8.5 trên Windows → chuyển sang `env/` (`CR-01`); chủ module hậu kiểm chéo và chạy lại độc lập |
| Phát hiện ít lỗi nghiệp vụ sâu | Báo cáo thiếu chiều sâu | Đọc mã nguồn trước để lập phiếu `SA-01..12`, tập trung BVA, đồng thời và API | Phát hiện 16 lỗi thực tế (1 Critical, 9 Major, 6 Minor), trong đó 10/16 lỗi được dự đoán sớm từ khâu đọc mã |
| Công cụ đo không có trong bài giảng | Không được công nhận số đo | Xin phép giảng viên từ tuần đầu kèm phương án dự phòng | Giảng viên phê duyệt chính thức ngày `03/12/2026` (Issue `#2`) |
| Sửa cài đặt M9 làm nhiễu dữ liệu | Sai lệch kết quả module khác | Chạy M9 cuối đợt, dùng script `reset.bat` + `seed.bat` khôi phục ngay sau test | Tuân thủ nghiêm (`CR-03`), CSDL được đối chiếu sạch trước mỗi đợt đo tải/tin cậy |
| Bất nhất số liệu khi ghép báo cáo dài | Giảm độ tin cậy học thuật | Thiết lập cổng kiểm toán PPQA và script kiểm tra chéo số liệu | Phát hiện và khắc phục triệt để 5 điểm `NC-01..05` qua 3 đợt kiểm toán quy trình (Mục 3.8) |

## 2.5 Quản lý cấu hình phần mềm (SCM), Kiểm soát thay đổi, Baseline và Kiểm soát tài liệu

Nhận thức rõ việc chỉ lưu file trên GitHub và chạy container Docker chưa cấu thành hệ thống Quản lý cấu hình phần mềm hoàn chỉnh, nhóm thiết lập quy trình và sổ đăng ký SCM chính thức (`docs/07-quan-ly-cau-hinh-scm.md`, mã `SQA-SCM-01`) theo Galin (2004, Chương 18–19) và CMMI `CM`.

### 2.5.1 Định danh Hạng mục cấu hình phần mềm (SCI Identification)

Toàn bộ tài sản kỹ thuật và tài liệu của đồ án được phân thành **12 hạng mục cấu hình (`SCI`)** có mã định danh duy nhất, chủ sở hữu và quy tắc phiên bản hóa rõ ràng (Bảng 2.13).

Bảng 2.13. Danh mục 12 Hạng mục Cấu hình Phần mềm (SCI) của đồ án

| Mã SCI | Tên hạng mục cấu hình | Vị trí lưu trữ | Chủ sở hữu | Quy tắc kiểm soát phiên bản |
| --- | --- | --- | --- | --- |
| `SCI-ENV-01` | Hạ tầng Docker `Baseline 1` (gốc `1.6.1`) | `env/Dockerfile`, `env/docker-compose.yml`, `env/config/*` | Nam Anh | Ghim cố định `EA_VERSION=1.6.1`, `php:8.3-apache`, `mysql:8.0` |
| `SCI-ENV-02` | Bộ dữ liệu mẫu phòng khám chuẩn | `env/seed/seed-data.php`, `seed.bat`, `reset.bat` | Nam Anh | Bất biến theo kịch bản 2 BS, 1 lễ tân, 4 loại khám, 3 BN |
| `SCI-PATCH-01` | Gói bản vá khắc phục `Baseline 2` | `env/docker-compose.cai-tien.yml`, `env/cai-tien/overlay/*` | Nam Anh | Gắn chồng chỉ đọc (`:ro`), ánh xạ 1–1 với `GP1–GP6` |
| `SCI-UI-01` | Giao diện mẫu đề xuất phòng khám | `giao-dien-moi/theme/phongkham.css`, `docker-compose.giao-dien.yml` | Nam Anh | Tách biệt hoàn toàn khỏi theme `default` gốc |
| `SCI-DOC-01` | Kế hoạch QA/QC, Ghi chú mã & Nhật ký quyết định | `docs/00-de-bai.md` đến `docs/03-nhat-ky-quyet-dinh.md` | Nam Anh | Duyệt qua Pull Request, lưu vết lịch sử quyết định |
| `SCI-DOC-02` | Hồ sơ quy trình, biểu mẫu, checklist đăng nhập | `docs/06-qc-dang-nhap-xac-thuc.md` (`QT-DN`, `BM-01..04`, `CL-01..28`) | Nam Anh, Hoàn | Phê duyệt chéo trước khi chạy kiểm thử (PR `#14`) |
| `SCI-TC-01` | Bộ 59 Test Case & Ma trận truy vết | `docs/04-danh-sach-test-case.md`, Sheet `Test case` | Cả nhóm | Định danh `TC-M<1..9>-<01..20>`, đóng băng từ `BL-0.1` |
| `SCI-AUT-01` | Bộ kịch bản tự động Selenium, Postman, JMeter | `testing/selenium/*.side`, `postman/`, `jmeter/`, `tin-cay/` | Hoàn, Phượng | Quản lý theo nhánh/PR, tách mật khẩu khỏi mã kịch bản |
| `SCI-AUT-02` | Bộ kiểm thử xác minh đối chứng CAPA (`GP7`) | `testing/xac-minh-cai-tien/chay-kiem-chung.py` | Cả nhóm | Chạy đồng nhất trên cả `baseline1` và `baseline2` |
| `SCI-BUG-01` | Hồ sơ 16 phiếu lỗi & 12 phiếu phân tích tĩnh | GitHub Issues `#15–#26`, `#28–#50`, `BugReport.xlsx` | Cả nhóm | Bắt buộc tuân thủ `.github/ISSUE_TEMPLATE/bug_report.yml` |
| `SCI-EVI-01` | Kho bằng chứng thực nghiệm gốc (>280 tệp) | `testing/evidence/**` (`.png`, `.txt`, `.jtl`, `.json`, `.html`) | Cả nhóm | Đặt tên chuẩn `TC-Mx-yy_n.png`; cấm ghi đè bằng chứng gốc |
| `SCI-RPT-01` | Báo cáo tổng kết đồ án & Bản giải trình | `report/ban-nhap/*`, bản Word `v1.0` → `v2.0` | Nam Anh | Kiểm soát phiên bản phát hành tài liệu (Mục 2.5.3) |

### 2.5.2 Xác lập Baseline và Quản lý bản phát hành (Baselines & Release Management)

Nhóm thiết lập **04 mốc Baseline chính thức** được đánh dấu bằng thẻ định danh (annotated Git tags) tương ứng với 4 cổng chất lượng của dự án (Bảng 2.14). Cơ chế quản lý bản phát hành tách biệt tuyệt đối giữa bản đánh giá gốc (`BL-1.0 / BL-1.1`) và bản đã áp dụng hành động khắc phục (`BL-2.0`), đảm bảo mọi phép đo Trước – Sau đều có thể tái lập kiểm chứng bằng một lệnh Docker duy nhất.

Bảng 2.14. Bốn mốc Baseline và điều kiện cổng chất lượng (Quality Gate) đã xác lập

| Mã Baseline | Git Tag định danh | Ngày chốt | Các SCI đóng băng chính | Điều kiện cổng chất lượng đã thỏa mãn |
| --- | --- | --- | --- | --- |
| **`BL-0.1`** | `v0.1-plan-approved` | `03/12/2026` | `SCI-ENV-01..02`, `SCI-DOC-01..02`, `SCI-TC-01` | Smoke test Docker đạt; giảng viên duyệt công cụ (Issue `#2`); hoàn tất Peer Review 59 TC & 12 phiếu `SA-01..12` (commit `b689112`, PR `#14`) |
| **`BL-1.0`** | `v1.0-qc-executed` | `10/12/2026` | Kết quả 59 TC, `SCI-BUG-01` (16 lỗi), số đo ISO 9126 | 59/59 TC có minh chứng; tái hiện độc lập 16/16 lỗi trên CSDL sạch đạt 100%; `smoke.side` đạt 3/3 (commit `606918f`, PR `#52`) |
| **`BL-1.1`** | `v1.1-audit-pre-defense` | `12–14/12/2026` | `quan-tri.side`, biên bản `CL-12` & `E.6`, Báo cáo `v1.0` | 6 kịch bản Selenium đạt 100% qua 3 lần chạy; đính chính minh bạch bảng khả dụng; Turnitin đạt `8% < 20%` (commit `42159a3`, PR `#53`) |
| **`BL-2.0`** | `v2.0-capa-verified` | `16/12/2026` | `SCI-PATCH-01`, `SCI-AUT-02`, log `.jtl`, Báo cáo `v2.0` | `Baseline 2` vượt qua `19/19` (`100%`) phép kiểm chứng tự động CAPA (`0` lỗi mở, `R2=0`, `R3=0`, `U2=100/100`), đồng bộ 100% số liệu giải trình |

### 2.5.3 Kiểm soát thay đổi (Change Control) và Kiểm soát tài liệu (Documentation Control)

Mọi yêu cầu sửa đổi hạng mục đã vào baseline đều tuân thủ quy trình 4 bước: *Lập yêu cầu thay đổi (`CR`) → Phân tích tác động bởi QA Lead → Thực hiện trên nhánh riêng & xét duyệt Pull Request → Chạy kiểm thử hồi quy và ghi nhật ký*. Bảng 2.15 tóm tắt 6 phiếu kiểm soát thay đổi thực tế cùng lịch sử phiên bản tài liệu báo cáo theo Galin (2004, Chương 19).

Bảng 2.15. Nhật ký Kiểm soát thay đổi (Change Control Log) và Kiểm soát phiên bản báo cáo

| Mã CR / Phiên bản | Ngày | Hạng mục tác động | Nội dung thay đổi, phân tích tác động và minh chứng phê duyệt |
| --- | --- | --- | --- |
| `CR-01` | `02/12/2026` | `SCI-ENV-01` | Chuyển từ `docker-compose` dev lỗi trên Windows sang bản đóng gói release `1.6.1` chuẩn hóa trên `php:8.3-apache` (commit `ef3526d`) |
| `CR-02` | `03/12/2026` | `SCI-TC-01, DOC-02` | Phân tích tĩnh phát hiện lỗ hổng khóa tài khoản → mở rộng M7 từ 6 lên 20 TC (tổng 59 TC), lập Issues `#15–#26` (PR `#14`, `bbe86c2`) |
| `CR-03` | `05/12/2026` | `SCI-EVI-01` | Thêm tạm thời ngoại lệ giờ làm tối Thứ 7 để kiểm `TC-M9-01, TC-M2-04` và xóa sạch ngay sau khi chụp minh chứng (`ff081c5`, `e5013f8`) |
| `CR-04` | `12/12/2026` | `SCI-AUT-01, EVI-01` | Mở rộng tự động hóa `quan-tri.side` (M3–M5), chạy bổ sung `CL-12` xác nhận `SA-03` và lập biên bản hậu kiểm `E.6` (PR `#53`, `9c84869`, `b80773d`) |
| `CR-05` | `16/12/2026` | `SCI-PATCH-01, AUT-02` | Giữ nguyên `Baseline 1` làm mốc đối chứng; xây dựng gói bản vá `Baseline 2` (`GP1–GP6`) và bộ kiểm chứng tự động `GP7` (`19/19` đạt) |
| `CR-06` & **Báo cáo `v0.5 → v2.0`** | `09/12 → 16/12/2026` | `SCI-RPT-01` | Kiểm soát 4 phiên bản tài liệu: `v0.5` (`09/12`, khung 5 chương) → `v0.9` (`10/12`, ghép đủ 9 module & phụ lục) → `v1.0` (`14/12`, kèm Turnitin 8%) → **`v2.0` (`16/12`, chuẩn hóa số liệu `F1/SA/E2/TC-M1-05`, bổ sung SCM, CoQ, Process Metrics, CMMI/ISO 9000-3 và kết quả thực nghiệm `Baseline 2`, rút gọn `< 100` trang)** |

## 2.6 Kết luận chương

Chương 2 đã thiết lập khung quản trị chất lượng toàn diện cho đồ án: xác định 26 yêu cầu chức năng và 13 chỉ số chất lượng sản phẩm ISO 9126 có ngưỡng đo chặt chẽ; vận dụng tích hợp **ISO 9000-3** và **7 vùng quy trình CMMI** phù hợp dự án nhỏ cùng ma trận trách nhiệm **RACI**; đồng thời vận hành hệ thống **Quản lý cấu hình SCM** thực chất gồm 12 nhóm `SCI`, 4 mốc Baseline có tag định danh, 6 phiếu kiểm soát thay đổi `CR-01..06` và lịch sử kiểm soát phiên bản tài liệu. Toàn bộ chuẩn mực và ngưỡng đo này là căn cứ để Chương 3 thực hiện đo lường sản phẩm, đo lường quy trình và phân tích chi phí chất lượng.
