# Chương 4: KIỂM SOÁT CHẤT LƯỢNG VÀ QUẢN LÝ LỖI

Chương này trình bày bước 3 của quy trình: thiết kế và thực hiện kiểm thử, quản lý lỗi bằng GitHub Issues, tình huống kiểm soát chất lượng chức năng đăng nhập bằng 6 công cụ SQA, và kiểm thử tự động. Phần kết quả từng module do thành viên phụ trách module viết.

## 4.1 Quy trình kiểm soát chất lượng đã áp dụng

Nhóm áp dụng quy trình 6 bước cho mỗi module: (1) thiết kế test case theo kỹ thuật ở mục 2.4.1; (2) rà soát chéo test case (mỗi người đọc 15 case của một người khác: đủ bước, dữ liệu, kết quả mong đợi, đúng đặc tính); (3) chuẩn bị môi trường sạch và dữ liệu mẫu bằng script; (4) thực thi, ghi kết quả thực tế nguyên văn kèm ảnh `TC-Mx-yy_n.png`, mã HTTP và body với các thao tác gửi dữ liệu; (5) case không đạt thì tạo bug report trên GitHub Issues; (6) trưởng nhóm phân loại mức độ, đặc tính, rồi phân tích nguyên nhân gốc.

Thực tế triển khai: test case M7 chạy ngày 04/12, 43 case còn lại chạy ngày 05/12, tất cả trên Docker của máy trưởng nhóm. Phần lớn thao tác ngày 05/12 được tự động hóa bằng script Python + Playwright (Chromium, mỗi case một phiên trình duyệt mới, tương đương cửa sổ ẩn danh) để ghi được mã HTTP, body phản hồi và dữ liệu CSDL ở từng bước; các bước cần người thật (đọc CAPTCHA) làm thủ công. Kết quả các module M3–M6, M8 chạy trên máy trưởng nhóm được chủ module kiểm lại (đầu việc 6, 7).

Những sai khác so với bước viết sẵn đều được ghi lại trong file kết quả (ví dụ ô Timezone mặc định UTC phải chọn lại; TC-M9-01 và TC-M2-04 chạy tối Thứ 7 bằng cách thêm ngoại lệ giờ làm cho BS. An vì hạn chạy test trước ngày làm việc kế tiếp).

## 4.2 Bộ test case

Bộ test case gồm 59 case: 45 case thiết kế ngày 02/12 (15 case mỗi người) và 14 case đăng nhập TC-M7-07 đến TC-M7-20 bổ sung ngày 03/12 sau khi rà soát mã đăng nhập. Mỗi case có: mã, tiêu đề, module, người phụ trách, đặc tính chất lượng, kỹ thuật thiết kế, điều kiện tiên quyết, các bước, dữ liệu, kết quả mong đợi, kết quả thực tế, trạng thái, mã lỗi, minh chứng. Bản đầy đủ ở Phụ lục và Sheet "Test case".

Bảng 4.1. Phân bố test case

| Theo đặc tính | Số TC | Theo kỹ thuật thiết kế | Số TC |
| --- | --- | --- | --- |
| Chức năng – phù hợp | 11 | Phân vùng tương đương (EP) | 21 |
| Chức năng – chính xác | 20 | Giá trị biên (BVA) | 12 |
| Chức năng – bảo mật | 19 | Đoán lỗi (EG) | 13 |
| Tin cậy – hoàn thiện | 3 | Chuyển trạng thái (ST) | 6 |
| Tin cậy – chịu lỗi | 2 | Ca sử dụng (UC) | 5 |
| Khả dụng – dễ hiểu | 1 | Bảng quyết định (DT) | 2 |
| Khả dụng – dễ vận hành | 3 | | |
| **Tổng** | **59** | **Tổng** | **59** |

## 4.3 Kết quả thực thi tổng hợp

59/59 case đã chạy: 44 đạt, 15 không đạt, 0 bị chặn (tỉ lệ đạt 74,6%). Kết quả theo module ở Bảng 3.2; dashboard kết quả ở Phụ lục.

**[CẦN BỔ SUNG: Hoàn chèn ảnh dashboard (Hình 4.x): số case đạt/không đạt theo module, lỗi theo mức độ.]**

## 4.4 Kết quả M1 Đặt lịch online, M2 Đổi/hủy lịch, M9 Cài đặt đặt lịch

Người phụ trách: Khiếu Hoàng Nam Anh. 15 case, đạt 11, không đạt 4, phát hiện 4 lỗi (BUG-05, BUG-06, BUG-07, BUG-14).

Bảng 4.2. Kết quả M1, M2, M9

| Mã | Nội dung | Kết quả thực tế tóm tắt | Trạng thái | Lỗi |
| --- | --- | --- | --- | --- |
| TC-M1-01 | Đặt lịch hợp lệ, đi hết luồng | Đặt Khám tổng quát BS. An 07/12 09:00; trang "Appointment Registered"; 4 email trong Mailpit; Calendar admin hiện đúng lịch | Đạt | |
| TC-M1-02 | Khung giờ loại trừ nghỉ trưa và giờ tan ca | Khám tổng quát 30 phút: 30 khung 08:00–11:30 và 13:00–16:30; không có 11:45, 12:00–12:45, 16:45 | Đạt | |
| TC-M1-03 | Ngày bác sĩ không làm việc | Thứ 7, Chủ nhật làm mờ với BS. An; BS. Bình chỉ làm mờ Chủ nhật | Đạt | |
| TC-M1-04 | Khung đã có người đặt bị ẩn | Lịch 09:00–09:30 làm mất khung 8:45, 9:00, 9:15 | Đạt | |
| TC-M1-05 | Bỏ trống trường bắt buộc | Không sang bước sau, ô SĐT viền đỏ nhưng không có dòng thông báo nào; 0 phần tử `#form-message` | Không đạt | BUG-05 |
| TC-M1-06 | Hai người cùng giữ một khung | Người đầu HTTP 200; người sau HTTP 500 "The requested appointment is unfortunately not available"; CSDL chỉ 1 lịch | Đạt (ghi chú HTTP 500) | |
| TC-M1-07 | Cùng bệnh nhân đặt 2 lịch chồng giờ một phần | Lịch nằm trọn bị chặn; lịch 10:45–11:05 chồng 15 phút với lịch 10:30–11:00 vẫn đặt được (HTTP 200) | Không đạt | BUG-06 |
| TC-M2-01 | Đổi lịch qua link email | Đổi 09:00 → 14:00, giữ nguyên id lịch; khung cũ mở lại; 4 email "Appointment details have changed" | Đạt | |
| TC-M2-02 | Hủy lịch có lý do | Trang "Appointment Cancelled"; lịch bị xóa; email có lý do | Đạt | |
| TC-M2-03 | Hủy lịch bỏ trống lý do | Lý do trống: chỉ tô đỏ, không thông báo; lý do 3 dấu cách: hủy thành công | Không đạt | BUG-07 |
| TC-M2-04 | Không cho đổi/hủy khi còn dưới 30 phút | Mở link khi còn 25 phút: bị chặn đúng. Mở trang khi còn 35 phút, đợi tới còn 24 phút rồi hủy: hủy thành công | Không đạt | BUG-14 |
| TC-M9-01 | Khung sớm nhất cách giờ hiện tại ≥ 30 phút | Bấm ngày đúng 21:30:00: không có 22:00, khung đầu 22:15; các lần khác khớp quy tắc | Đạt | |
| TC-M9-02 | Giới hạn ngày đặt xa nhất | Giới hạn 7 ngày: chọn được tới 12/12, không chọn được 14/12; giới hạn 6 và 0 cũng đúng | Đạt (bước 3 kiểm một phần) | |
| TC-M9-03 | Tắt đặt lịch | Trang đặt lịch và link đổi lịch chỉ hiện "Booking Is Disabled!"; tab cũ bấm Confirm nhận HTTP 403, không tạo lịch | Đạt | |
| TC-M9-04 | Tổ hợp trường hiển thị / bắt buộc | Ô Ghi chú bắt buộc chặn đúng, SĐT không còn bắt buộc, ô Địa chỉ ẩn | Đạt | |

Nhận xét:

- Quy tắc giờ làm việc, nghỉ trưa, ngày nghỉ, đặt trước 30 phút, đặt xa nhất và tắt đặt lịch đều chính xác, kể cả tại giá trị biên (TC-M1-02, TC-M9-01, TC-M9-02).
- Các lỗi M1, M2 có chung đặc điểm: quy tắc đúng ở bước chính nhưng thiếu ở bước phụ. Kiểm tra trùng lịch bệnh nhân bắt trường hợp bao trọn nhưng bỏ sót giao nhau một phần (BUG-06); giới hạn 30 phút kiểm khi mở trang nhưng không kiểm khi bấm hủy (BUG-14); lý do hủy kiểm chuỗi rỗng nhưng không cắt dấu cách (BUG-07).
- Khả dụng của luồng đặt lịch bị ảnh hưởng bởi thiếu thông báo lỗi (BUG-05), múi giờ mặc định UTC, tên bác sĩ đảo thứ tự và giao diện tiếng Anh (mục 3.4).

## 4.5 Kết quả M3, M4, M5

**[CẦN BỔ SUNG: Hoàn viết: bảng kết quả 15 case theo mẫu Bảng 4.2 (nguồn `testing/evidence/ket-qua-chay-2026-12-05.md`, phần "TC-M3-01 … TC-M5-05") và nhận xét. Lưu ý TC-M3-02: Calendar có hộp thoại cảnh báo trùng lịch, khác với API (BUG-13).]**

## 4.6 Kết quả M6 Bệnh nhân, M7 Tài khoản và phân quyền (TC-M7-01 đến 06), M8 REST API

Người phụ trách: Trần Yến Phượng. 15 case, đạt 11, không đạt 4, phát hiện 4 lỗi (BUG-10, BUG-11, BUG-12, BUG-13). Sáu case M7 (TC-M7-01 đến 06) chạy ngày 04/12; M6 và M8 chạy ngày 05/12.

Bảng 4.4. Kết quả M6, M7 (TC-M7-01 đến 06), M8

| Mã | Nội dung | Kết quả thực tế tóm tắt | Trạng thái | Lỗi |
| --- | --- | --- | --- | --- |
| TC-M6-01 | Thêm bệnh nhân và tìm theo số điện thoại | Thêm "Phạm Thu" 0912345678 (id 20); tìm theo SĐT ra đúng 1 kết quả | Đạt | |
| TC-M6-02 | Không cho thêm bệnh nhân trùng email | Thêm "Hoàng Nam" với `bn1@test.local`: HTTP 200 `{"success":true}`, không báo trùng; hồ sơ bn1 bị đổi thành Nam Hoàng / 0933333333 | Không đạt | BUG-10 |
| TC-M6-03 | Đặt lịch bằng email của bệnh nhân khác không được ghi đè hồ sơ | Đặt lịch công khai bằng `bn1@test.local` với tên "Kẻ Mạo Danh" / 0999999999: HTTP 200; hồ sơ bn1 bị đổi thành Kẻ Mạo Danh / 0999999999 | Không đạt | BUG-11 |
| TC-M6-04 | Xóa bệnh nhân đang có lịch hẹn | Hộp xác nhận chung "This action cannot be undone."; sau khi xóa, lịch của bn2 bị xóa theo, không còn lịch mồ côi, Calendar không lỗi | Đạt | |
| TC-M7-01 | Đăng nhập đúng tài khoản admin | `POST /login/validate` HTTP 200 `{"success":true}`, vào Calendar, menu quản trị đầy đủ | Đạt | |
| TC-M7-02 | Thông báo đăng nhập sai không tiết lộ tài khoản có tồn tại | Tài khoản có thật và không có thật cùng nhận HTTP 200, cùng thông báo "Invalid credentials provided" | Đạt | |
| TC-M7-03 | Khóa tạm sau 5 lần đăng nhập sai | 5 lần sai nhận HTTP 200; lần thứ 6 (dù mật khẩu đúng) HTTP 429 "Too many login attempts"; sau hơn 5 phút đăng nhập lại được | Đạt | |
| TC-M7-04 | Quên mật khẩu: link đặt lại chỉ dùng được một lần | Link mở lần 1 đặt được mật khẩu mới; mở lần 2 báo "invalid or has expired"; đăng nhập bằng mật khẩu mới thành công | Đạt | |
| TC-M7-05 | Bác sĩ không vào được trang quản trị bằng URL | `/services`, `/providers`, `/general_settings` đều HTTP 403 "Forbidden", không lộ dữ liệu | Đạt | |
| TC-M7-06 | Lễ tân chỉ thấy lịch của bác sĩ được giao | Lễ tân chỉ chọn được BS. An, không thấy lịch của BS. Bình; vẫn thấy toàn bộ danh sách bệnh nhân | Đạt | |
| TC-M8-01 | API từ chối khi không xác thực | `GET /appointments` và `GET /customers` không xác thực: HTTP 401 | Đạt | |
| TC-M8-02 | API chấp nhận Basic Auth đúng | `GET /appointments`, `/providers`, `/services`, `/customers`: HTTP 200, đủ các trường cần thiết | Đạt | |
| TC-M8-03 | API giờ trống khớp với trang đặt lịch | Trang đặt lịch 25 khung giờ, API 25 giờ, trùng 100% | Đạt | |
| TC-M8-04 | API tạo bệnh nhân với số điện thoại không hợp lệ | `POST /customers` với `"phone":"abc"`: HTTP 201, tạo được bệnh nhân | Không đạt | BUG-12 |
| TC-M8-05 | API tạo lịch hẹn chồng giờ với lịch đã có | `POST /appointments` trùng giờ của BS. An: HTTP 201; Calendar có 2 lịch cùng khung giờ; trường `status` trả về rỗng | Không đạt | BUG-13 |

Nhận xét:

- Nhóm đăng nhập và phân quyền (TC-M7-01 đến 06) đều đạt: thông báo sai không tiết lộ tài khoản, khóa tạm sau 5 lần sai, link đặt lại mật khẩu dùng một lần, trang quản trị trả 403 cho bác sĩ. Điểm yếu của M7 nằm ở các case sau (khóa chỉ theo IP, API không giới hạn số lần sai, tên đăng nhập có dấu cách), thuộc BUG-01 đến BUG-04, BUG-08, BUG-09 và được trình bày ở mục 4.8.
- Lỗi nặng nhất của M6 là **BUG-11 (Critical)**: chỉ cần biết email của một bệnh nhân là có thể đặt lịch công khai và ghi đè họ tên, số điện thoại trong hồ sơ của người đó. BUG-10 (Major) cùng nguyên nhân: thêm bệnh nhân bằng email đã có cũng ghi đè hồ sơ cũ mà không báo trùng. Cả hai lỗi khớp với dự đoán từ mã nguồn (mục 3.7, nhóm B) và đã được xác nhận bằng chạy thử.
- REST API (M8) kiểm tra dữ liệu vào yếu hơn giao diện web: nhận số điện thoại "abc" (BUG-12, Minor) và tạo được lịch trùng giờ (BUG-13, Major), trong khi Calendar quản trị có hộp thoại cảnh báo trùng lịch (TC-M3-02 đạt). Cùng một quy tắc nghiệp vụ được cài đặt khác nhau ở các đường vào (mục 3.7, nhóm A và C).
- TC-M6-04 đạt về dữ liệu (không có lịch mồ côi) nhưng hộp xác nhận không cho người dùng biết đang xóa kèm lịch hẹn; nhóm ghi nhận là quan sát khả dụng ở mục 3.4, không tạo lỗi.
- Kiểm thử lại để xác nhận tái hiện: Phượng chạy lại TC-M8-04 và TC-M8-05 ngày 09/12, cả hai vẫn trả HTTP 201. Ngày 10/12, trên một bản cài mới hoàn toàn, cả 4 lỗi BUG-10, BUG-11, BUG-12, BUG-13 đều tái hiện (mục 4.7.2 và `testing/evidence/kiem-thu-lai/ket-qua-kiem-thu-lai-2026-12-10.md`).

## 4.7 Quản lý lỗi bằng GitHub Issues

### 4.7.1 Cấu hình công cụ

Nhóm dùng GitHub Issues của repo riêng tư `nvm4nh/sqa-easyappointments` làm công cụ quản lý lỗi, cùng loại với Bugzilla, Mantis, Jira trong bài giảng. Lý do chọn: minh chứng (ảnh, log, script) nằm cùng repo với lỗi, mỗi lỗi liên kết được tới commit và file kết quả.

- **Mẫu issue "Bug report"** có đủ trường bắt buộc ở mục 2.4.7: mã lỗi, test case, module, môi trường, điều kiện, các bước, kết quả mong đợi, kết quả thực tế, mức độ, ưu tiên, đặc tính, minh chứng, nguyên nhân gốc.
- **Nhãn:** `bug`, `task`, `static-analysis`; mức độ `sev:critical`, `sev:major`, `sev:minor`, `sev:trivial`; đặc tính `iso:chuc-nang`, `iso:tin-cay`, `iso:kha-dung`; người phụ trách; module; `da-xac-nhan` cho phát hiện phân tích tĩnh đã được test case xác nhận.
- **Milestone** theo giai đoạn, **issue task** giao việc cho từng người (#1–#13).
- Vòng đời: New → Confirmed (trưởng nhóm chốt mức độ, đặc tính) → phân tích nguyên nhân gốc → Retested → giữ mở với ghi chú "đã xác nhận, chưa sửa" vì nhóm không sửa mã nguồn.

Hình 4.2 là danh sách 16 issue lỗi lọc theo nhãn `bug`, mỗi issue có nhãn mức độ, đặc tính và người phụ trách. Hình 4.3 là hai milestone dùng để theo dõi tiến độ. Hình 4.4 là một bug report đầy đủ trường theo mẫu (BUG-11, mức Critical). Ba ảnh chụp ngày 10/12/2026.

![](../../testing/evidence/T2.4_1_bug-issues.png){width=15.5cm}

Hình 4.2. Danh sách 16 lỗi trên GitHub Issues, lọc nhãn `bug` (`testing/evidence/T2.4_1_bug-issues.png`)

![](../../testing/evidence/T2.4_2_milestone.png){width=15.5cm}

Hình 4.3. Milestone "QC đăng nhập" và "Nộp đồ án 10/12" (`testing/evidence/T2.4_2_milestone.png`)

![](../../testing/evidence/T2.4_3_issue-40.png){width=12cm}

Hình 4.4. Bug report BUG-11 (issue #40) đủ các trường của mẫu (`testing/evidence/T2.4_3_issue-40.png`)

### 4.7.2 Danh sách lỗi

Bảng 4.5. 16 lỗi phát hiện

| Mã | Issue | Test case | Tiêu đề | Mức độ | Đặc tính |
| --- | --- | --- | --- | --- | --- |
| BUG-01 | #28 | TC-M7-09, TC-M7-10 | Dữ liệu đăng nhập sai định dạng hiện hộp thoại lỗi chung (HTTP 400), khác với sai mật khẩu | Minor | Khả dụng |
| BUG-02 | #29 | TC-M7-13 | Thông báo khóa đăng nhập không nêu thời gian chờ, không dịch; thử lại khi đang khóa làm tính lại 5 phút | Minor | Khả dụng |
| BUG-03 | #30 | TC-M7-16 | Không có chức năng khóa / vô hiệu hóa tài khoản nhân viên | Major | Chức năng |
| BUG-04 | #31 | TC-M7-17 | Tạo được tài khoản có tên đăng nhập chứa dấu cách nhưng không bao giờ đăng nhập được | Major | Chức năng |
| BUG-05 | #33 | TC-M1-05 | Form đặt lịch chỉ tô đỏ ô lỗi, không có dòng thông báo | Minor | Khả dụng |
| BUG-06 | #34 | TC-M1-07 | Cùng một bệnh nhân đặt được 2 lịch chồng giờ một phần với 2 bác sĩ | Major | Chức năng |
| BUG-07 | #35 | TC-M2-03 | Hủy lịch được với lý do chỉ gồm dấu cách; lý do trống không có thông báo | Minor | Khả dụng |
| BUG-08 | #36 | TC-M7-14 | Tài khoản đang bị khóa ở IP này vẫn đăng nhập được từ IP khác | Major | Chức năng |
| BUG-09 | #38 | TC-M7-18 | API Basic Auth không giới hạn số lần sai mật khẩu | Major | Chức năng |
| BUG-10 | #39 | TC-M6-02 | Thêm bệnh nhân mới với email đã có thì ghi đè hồ sơ cũ, không báo trùng | Major | Chức năng |
| BUG-11 | #40 | TC-M6-03 | Trang đặt lịch công khai cho phép ghi đè họ tên, SĐT của bệnh nhân khác chỉ bằng email | Critical | Chức năng |
| BUG-12 | #41 | TC-M8-04 | API tạo bệnh nhân nhận số điện thoại "abc" | Minor | Chức năng |
| BUG-13 | #42 | TC-M8-05 | API tạo được lịch hẹn trùng giờ với lịch đã có của cùng bác sĩ | Major | Tin cậy |
| BUG-14 | #43 | TC-M2-04 | Hủy được lịch khi chỉ còn dưới 30 phút nếu trang đổi lịch đã mở từ trước | Major | Chức năng |
| BUG-15 | #49 | Đo tin cậy R3 | Đặt đồng thời từ 3 trình duyệt tạo được 2 lịch cùng khung giờ của một bác sĩ (race condition) | Major | Tin cậy |
| BUG-16 | #50 | Đo tin cậy R2 | API trả HTTP 500 với body không phải JSON và tham số API giờ trống sai; lộ lỗi SQL | Minor | Tin cậy |

Nguyên nhân gốc của từng lỗi được phân tích ở mục 3.7. Kiểm thử lại (tái hiện) 16 lỗi trên môi trường sạch ngày 10/12/2026 (10:17–10:30): nhóm dựng một bản cài Easy!Appointments 1.6.1 mới từ `env/` với CSDL rỗng, nhập lại dữ liệu mẫu bằng `seed-data.php`, rồi chạy lại các bước tái hiện của từng lỗi bằng script Playwright (`testing/evidence/kiem-thu-lai/`). Kết quả: **16/16 lỗi tái hiện được**. 15 lỗi tái hiện ngay ở lần chạy đầu. BUG-15 (tranh chấp khi đặt đồng thời) tái hiện 1/10 lần thử (lần 8: hai trình duyệt cùng nhận HTTP 200, tạo 2 lịch trùng giờ của BS. An), so với 2/3 lần ngày 09/12; điều này khớp với bản chất lỗi phụ thuộc thời điểm. Ba lỗi đổi cách tái hiện cho phù hợp thời gian: BUG-04 tạo tài khoản qua REST API thay cho form, BUG-02 kiểm tra việc gia hạn khóa qua file bộ đếm sau 65 giây thay cho chờ 4 phút, BUG-14 dùng lịch tạo qua API trong giờ làm thay cho ngoại lệ giờ làm buổi tối. Chi tiết từng lỗi ở `testing/evidence/kiem-thu-lai/ket-qua-kiem-thu-lai-2026-12-10.md`. Vì nhóm không sửa mã nguồn, các issue được giữ mở với trạng thái "đã kiểm thử lại 10/12, chưa sửa".

## 4.8 Tình huống kiểm soát chất lượng chức năng đăng nhập

Chức năng đăng nhập được chọn làm tình huống áp dụng đủ 6 công cụ SQA trong bài giảng, vì đây là cửa ngõ bảo vệ dữ liệu bệnh nhân. Bản đầy đủ ở Phụ lục (`docs/06-qc-dang-nhap-xac-thuc.md` và báo cáo Word riêng).

Bảng 4.6. 6 công cụ SQA áp dụng cho chức năng đăng nhập

| Công cụ SQA | Sản phẩm | Kết quả chính |
| --- | --- | --- |
| Quy trình và hướng dẫn công việc | Quy trình QT-DN 10 bước (B1 xác định yêu cầu → B10 tổng hợp), vai trò, hướng dẫn công việc cho từng bước | Mỗi bước có đầu vào, đầu ra, người thực hiện, điều kiện chuyển bước |
| Biểu mẫu | BM-01 nhật ký thực thi, BM-02 phiếu báo lỗi, BM-03 phiếu phân tích tĩnh, BM-04 báo cáo tổng hợp | Dùng thật khi chạy 04–05/12 |
| Checklist | 28 mục kiểm tra bảo mật đăng nhập (CL-01 đến CL-28) | Đạt 14, Đạt một phần 2, Không đạt 11, Chưa kiểm 1 |
| Công cụ CASE quản lý lỗi | GitHub Issues: nhãn, mẫu, milestone, vòng đời lỗi | 6 lỗi đăng nhập (BUG-01 đến 04, 08, 09) và 12 phiếu phân tích tĩnh SA-01 đến SA-12 |
| Test case | 20 case M7 (6 gốc + 14 bổ sung) | Đạt 13, Không đạt 7 |
| Phân tích tĩnh | Rà soát thủ công theo checklist 9 file mã đăng nhập; PHPStan mức 5 | 12 phát hiện: 10 đã xác nhận bằng chạy thử, 0 bác bỏ, 2 còn dự đoán. PHPStan: 228 cảnh báo thô đều giả; có cấu hình còn 5 (2 lỗi kiểu dữ liệu nhẹ, 3 giả) |

Phát hiện quan trọng nhất của tình huống: Easy!Appointments 1.6.1 **không có khóa tài khoản**, chỉ giới hạn đăng nhập theo IP (SA-01). Rà soát mã dự đoán điều này từ ngày 03/12; test case TC-M7-14 xác nhận ngày 05/12: sau 5 lần sai từ IP A, đăng nhập đúng từ IP B vẫn thành công (BUG-08). Tương tự, SA-04 dự đoán API Basic Auth không bị giới hạn và TC-M7-18 xác nhận: 10 lần sai liên tiếp vẫn không bị chặn (BUG-09). Quy trình "đọc mã → đặt giả thuyết → viết test case kiểm chứng" giúp nhóm tìm được lỗi mà kiểm thử hộp đen thông thường dễ bỏ qua.

## 4.9 Kiểm thử tự động

**[CẦN BỔ SUNG: Hoàn viết: 3 kịch bản Selenium IDE trong `testing/selenium/smoke.side` (nội dung từng kịch bản, lệnh chính), kết quả chạy trên máy nhóm (log, ảnh), thời gian chạy so với chạy tay, cách dùng làm kiểm thử hồi quy.]**