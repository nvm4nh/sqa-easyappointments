# Chương 4: KIỂM SOÁT CHẤT LƯỢNG VÀ QUẢN LÝ LỖI

Chương này trình bày bước 3 của quy trình: thiết kế và thực hiện kiểm thử, quản lý lỗi bằng GitHub Issues, tình huống kiểm soát chất lượng chức năng đăng nhập bằng 6 công cụ SQA, và kiểm thử tự động. Phần kết quả từng module do thành viên phụ trách module viết.

## 4.1 Quy trình kiểm soát chất lượng đã áp dụng

Nhóm áp dụng quy trình 6 bước cho mỗi module: (1) thiết kế test case theo kỹ thuật ở mục 2.4.1; (2) rà soát chéo test case (mỗi người đọc 15 case của một người khác: đủ bước, dữ liệu, kết quả mong đợi, đúng đặc tính); (3) chuẩn bị môi trường sạch và dữ liệu mẫu bằng script; (4) thực thi, ghi kết quả thực tế nguyên văn kèm ảnh `TC-Mx-yy_n.png`, mã HTTP và body với các thao tác gửi dữ liệu; (5) case không đạt thì tạo bug report trên GitHub Issues; (6) trưởng nhóm phân loại mức độ, đặc tính, rồi phân tích nguyên nhân gốc.

Thực tế triển khai: test case M7 chạy ngày 04/12, 43 case còn lại chạy ngày 05/12, tất cả trên Docker của máy trưởng nhóm. Phần lớn thao tác ngày 05/12 được tự động hóa bằng script Python + Playwright (Chromium, mỗi case một phiên trình duyệt mới, tương đương cửa sổ ẩn danh) để ghi được mã HTTP, body phản hồi và dữ liệu CSDL ở từng bước; các bước cần người thật (đọc CAPTCHA) làm thủ công. Kết quả các module M3–M6, M8 chạy trên máy trưởng nhóm được chủ module kiểm lại (đầu việc 6, 7).

Những sai khác so với bước viết sẵn đều được ghi lại trong file kết quả (ví dụ ô Timezone mặc định UTC phải chọn lại; TC-M9-01 và TC-M2-04 chạy tối Thứ 7 bằng cách thêm ngoại lệ giờ làm cho BS. An vì hạn chạy test trước ngày làm việc kế tiếp).

## 4.2 Bộ test case

Bộ test case gồm 59 case: 45 case thiết kế ngày 02/12 (15 case mỗi người) và 14 case đăng nhập TC-M7-07 đến TC-M7-20 bổ sung ngày 03/12 sau khi rà soát mã đăng nhập. Mỗi case có: mã, tiêu đề, module, người phụ trách, đặc tính chất lượng, kỹ thuật thiết kế, điều kiện tiên quyết, các bước, dữ liệu, kết quả mong đợi, kết quả thực tế, trạng thái, mã lỗi, minh chứng. Bảng tra cứu đủ 59 case kèm trạng thái ở Phụ lục A; bản đầy đủ các trường ở Sheet "Test case".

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

59/59 case đã chạy: 44 đạt, 15 không đạt, 0 bị chặn (tỉ lệ đạt 74,6%). Kết quả theo module ở Bảng 3.2; dashboard ở Hình 4.1.

Hình 4.1 là dashboard kết quả kiểm thử, vẽ từ số liệu thật của hai lần chạy 04/12 và 05/12 (Bảng 3.2) và 16 lỗi trên GitHub Issues (Bảng 3.4). Bên trái là số case đạt / không đạt theo module; bên phải là số lỗi theo mức độ. Script vẽ và số liệu đầu vào lưu ở `testing/evidence/dashboard/` để vẽ lại khi số liệu thay đổi.

![](../../testing/evidence/dashboard/dashboard-ket-qua.png){width=16cm}

Hình 4.1. Dashboard kết quả kiểm thử: test case theo module và lỗi theo mức độ (`testing/evidence/dashboard/dashboard-ket-qua.png`)

Đọc dashboard: các module quản trị (M3, M4, M5) và cài đặt (M9) đạt 100%; case không đạt tập trung ở M7 (7/20, chủ yếu là các case đăng nhập bổ sung sau rà soát mã) và ở các đường vào dành cho bệnh nhân và hệ thống bên ngoài (M1, M2, M6, M8). Về mức độ, 10/16 lỗi ở mức Critical hoặc Major, trong đó lỗi Critical duy nhất (BUG-11) thuộc M6.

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

## 4.5 Kết quả M3 Quản lý lịch hẹn, M4 Loại khám, M5 Bác sĩ và giờ làm việc

Người phụ trách: Phan Tấn Nhật Hoàn. 15 case, đạt 15, không đạt 0, không phát hiện lỗi. Cả 15 case chạy ngày 05/12/2026 từ 20:24:58 đến 20:39:42 trên Docker máy trưởng nhóm (chạy hộ, thao tác bằng script Playwright trên Calendar và các trang quản trị như mô tả ở mục 4.1), sau đó Hoàn đã xem và kiểm lại kết quả, đánh dấu hoàn thành trên Sheet "Test case"; kết quả và ảnh minh chứng ở `testing/evidence/ket-qua-chay-2026-12-05.md` (phần "TC-M3-01 … TC-M5-05") và các ảnh `TC-M3-*.png`, `TC-M4-*.png`, `TC-M5-*.png`.

Bảng 4.3. Kết quả M3, M4, M5

| Mã | Nội dung | Kết quả thực tế tóm tắt | Trạng thái | Lỗi |
| --- | --- | --- | --- | --- |
| TC-M3-01 | Admin tạo lịch hẹn từ Calendar | Lịch 07/12 15:00–15:30, BS. An, bn2 (id 8); trang đặt lịch 07/12 mất khung 2:45, 3:00, 3:15; bn2 nhận email "Your appointment has been successfully booked" | Đạt | |
| TC-M3-02 | Admin tạo lịch trùng giờ với lịch đã có của cùng bác sĩ | bn3 lúc 15:15: hộp thoại "Scheduling Conflict … Would you like to proceed anyway?" (Cancel / Proceed) trước khi lưu; Cancel thì không lưu. bn3 lúc 15:30 (không trùng): không cảnh báo, lưu được (id 9) | Đạt | |
| TC-M3-03 | Sửa giờ lịch hẹn | Sửa id 8 thành 16:00–16:30: khung 2:45 và 3:00 mở lại trên trang đặt lịch; bn2 nhận email "Appointment details have changed" | Đạt | |
| TC-M3-04 | Thời lượng lịch hẹn tối thiểu 5 phút | 10/12 08:00, kết thúc 08:00 và 08:04: HTTP 400, hộp thoại "The appointment duration cannot be less than 5 minutes."; kết thúc 08:05 lưu được (id 10, đã xóa sau khi chạy) | Đạt (ghi chú khả dụng) | |
| TC-M3-05 | Giờ bận của bác sĩ chặn đặt lịch online | Giờ bận BS. An 08/12 14:00–15:00 (id 11); trang đặt lịch 08/12 buổi chiều có 1:00, 1:15, 1:30 rồi 3:00 … 4:30, không có khung nào giao với giờ bận | Đạt | |
| TC-M4-01 | Thêm loại khám mới và hiển thị ở trang đặt lịch | "Khám da liễu" 20 phút, 180000, chuyên khoa Nội tổng quát, gán BS. An (id 6); trang đặt lịch 10/12: 30 khung, sáng cuối 11:30, chiều cuối 4:30 | Đạt | |
| TC-M4-02 | Thời lượng loại khám 4 / 5 phút | 0 và 4 phút: "Invalid duration.", không lưu; 5 phút lưu được | Đạt | |
| TC-M4-03 | Giá loại khám âm / bằng 0 | Giá -1: "Invalid price."; giá 0 lưu được; trang đặt lịch không hiện dòng giá | Đạt | |
| TC-M4-04 | Lịch nhóm: đủ 5 người thì khung giờ đóng | Tư vấn dinh dưỡng nhóm, BS. Bình, 09/12 9:00: nhom1…nhom5 đều HTTP 200 (id 12–16); sau người thứ 4 vẫn còn 9:00; sau người thứ 5 chỉ còn 8:00; người thứ 6 không thấy 9:00 | Đạt | |
| TC-M4-05 | Mã HTML/script trong tên và mô tả loại khám không được thực thi | Tên `Khám <img src=x onerror=alert(1)>`, mô tả `<script>alert('xss')</script>`: Services, Calendar, trang đặt lịch và bước xác nhận đều hiện dạng chữ, không có hộp alert | Đạt | |
| TC-M5-01 | Thêm bác sĩ thiếu hoặc sai email | Email trống: "Fields with * are required."; `bs.chau@`: "Invalid email address."; email đúng lưu được (id 18) | Đạt | |
| TC-M5-02 | Mật khẩu bác sĩ 6 / 7 ký tự | `abc123`: "Password must be at least 7 characters long."; `abc1234` lưu được (id 19); `abc1234` / `abc1235`: "Passwords mismatch." | Đạt | |
| TC-M5-03 | Tên đăng nhập trùng | Username `bs.an`: HTTP 400 "The provided username is already in use…"; `bs.moi` với email `bs.an@test.local`: HTTP 400 "The provided email address is already in use…" | Đạt | |
| TC-M5-04 | Ngày ngoại lệ: bác sĩ nghỉ cả ngày | Ngoại lệ nghỉ 09/12: không chọn được 09/12, ngày 10/12 đủ 30 khung. Thêm ngoại lệ làm Thứ 7 12/12 08:00–10:00: 7 khung 8:00 … 9:30 | Đạt | |
| TC-M5-05 | Khoảng thời gian bị khóa (ngày lễ) áp dụng cho mọi bác sĩ | Blocked period cả ngày 11/12: BS. An, BS. Bình và "Any Provider" đều không chọn được 11/12 | Đạt | |

Các điểm lệch so với bước viết sẵn, đã ghi trong file kết quả:

- TC-M5-04: ngày Z dự kiến là ngày trống lịch, nhưng 09/12 BS. An đã có lịch 10:30 từ TC-M1-07; nhóm vẫn chạy vì quy tắc ngày ngoại lệ không phụ thuộc lịch đã có. Nhóm làm thêm trường hợp ngoại lệ ngày làm việc vào Thứ 7. Nút xóa ngoại lệ không hỏi xác nhận.
- TC-M5-05: không loại khám nào có 2 bác sĩ nên trang đặt lịch không hiện "Any Provider" (`assets/js/pages/booking.js:409`, dự đoán từ code); nhóm gán tạm BS. Bình vào "Khám da liễu" để có lựa chọn này, rồi bỏ gán sau khi chạy.
- Các bản ghi thử (loại khám "Test thời lượng", "Test giá", loại khám chứa mã HTML, lịch 5 phút, ngoại lệ giờ làm, blocked period) được xóa ngay sau khi chụp minh chứng để không ảnh hưởng case sau.

Nhận xét:

- Ba module quản trị đạt 15/15 (100%), cao nhất trong 9 module (Bảng 3.2). Mọi quy tắc biên đều đúng tại biên: thời lượng lịch hẹn 4 / 5 phút (khớp `EVENT_MINIMUM_DURATION = 5`, `application/config/constants.php:93`, kiểm ở server `application/models/Appointments_model.php:133`), thời lượng loại khám 4 / 5 phút, giá -1 / 0, mật khẩu 6 / 7 ký tự (`MIN_PASSWORD_LENGTH = 7`, `constants.php:83`; kiểm ở server `application/models/Providers_model.php:146`), lịch nhóm 5 / 6 người (`application/libraries/Availability.php:74`). Các quy tắc này là "dự đoán từ code" trước khi chạy và đã được xác nhận bằng chạy thử.
- **TC-M3-02 khác với API.** Calendar quản trị có hộp thoại "Scheduling Conflict" trước khi lưu lịch trùng (`assets/js/components/appointments_modal.js:220-248` gọi `Calendar::check_provider_conflict`, `application/controllers/Calendar.php:289-319`). Điểm nghi lỗi số 4 trong ghi chú mã nguồn ("admin không được cảnh báo trùng lịch") vì vậy không đúng với Calendar. Tuy nhiên kiểm tra này chỉ nằm ở luồng giao diện quản trị và người dùng vẫn chọn được Proceed để lưu; REST API không gọi kiểm tra này nên tạo được lịch trùng giờ (TC-M8-05, BUG-13). Đây là ví dụ cụ thể cho nhóm nguyên nhân "cùng một quy tắc cài đặt khác nhau ở các đường vào" (mục 3.7).
- Dữ liệu nhập ở trang quản trị được kiểm tra ở cả trình duyệt và máy chủ: thời lượng, giá loại khám có kiểm tra trong `assets/js/pages/services.js:294-304` và trong `application/models/Services_model.php:117`, `:125`; tên đăng nhập, email trùng kiểm ở `Providers_model.php:137-183`. Mã HTML trong tên loại khám được hiển thị dạng chữ ở mọi trang nhóm kiểm (TC-M4-05), nên không có lỗ hổng XSS ở các vị trí này.
- Ghi chú khả dụng từ TC-M3-04: hệ thống hỏi "Would you like to send out a notification about this change?" trước khi báo lỗi thời lượng, nên người dùng trả lời xong mới biết lịch không lưu được; khi lỗi, form hiện cùng lúc hộp thoại đúng lý do và dòng "A server communication error occurred, please try again." Hai quan sát này không làm case không đạt; chúng được ghi là quan sát khả dụng ở mục 3.4 và cùng hướng với giải pháp GP5 (thông báo lỗi rõ ràng).
- Ghi chú khả dụng từ TC-M5-04: xóa ngày ngoại lệ không có bước xác nhận, dễ xóa nhầm lịch làm việc của bác sĩ.
- Hạn chế: 15 case này do trưởng nhóm chạy hộ trên máy của mình bằng script, chủ module kiểm lại kết quả sau (mục 4.1); vì không có lỗi nên không có gì để kiểm thử lại ngày 10/12. Bộ 3 kịch bản Selenium (mục 4.9) chưa phủ M3–M5; đây là việc nên làm tiếp nếu dùng bộ hồi quy lâu dài.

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

Chức năng đăng nhập được chọn làm tình huống áp dụng đủ 6 công cụ SQA trong bài giảng, vì đây là cửa ngõ bảo vệ dữ liệu bệnh nhân. Quy trình, kết quả checklist và trạng thái phân tích tĩnh ở Phụ lục F; bản đầy đủ ở `docs/06-qc-dang-nhap-xac-thuc.md` và báo cáo Word riêng.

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

## 4.9 Kiểm thử tự động bằng Selenium IDE

### 4.9.1 Bộ kịch bản

Bộ kiểm thử tự động là dự án Selenium IDE `testing/selenium/smoke.side` (định dạng `.side` phiên bản 2.0, địa chỉ gốc http://localhost:8888), gồm 3 kịch bản smoke test cho các luồng chính, tự động hóa lại 3 test case thủ công. Nhóm khởi tạo bộ kịch bản ngày 02/12 và giữ nguyên nội dung khi chạy chính thức ngày 10/12.

Bảng 4.7. Ba kịch bản Selenium IDE trong `smoke.side`

| Kịch bản | Test case gốc | Số lệnh | Nội dung | Lệnh chính và điểm kiểm tra |
| --- | --- | --- | --- | --- |
| TC-M1-01 Dat lich hop le | TC-M1-01 | 23 | Đặt lịch đi hết 4 bước: Khám tổng quát, BS. An, ngày còn trống đầu tiên, khung giờ đầu tiên, nhập thông tin bệnh nhân, xác nhận | `select id=select-service`, `select id=select-provider`; `click css=.flatpickr-day:not(.flatpickr-disabled)…`; `click css=#available-hours .available-hour`; `executeScript` sinh email mới mỗi lần chạy (`selenium<thời điểm>@test.local`) để không ghi đè hồ sơ cũ (tránh BUG-11); `click id=book-appointment-submit`; kiểm tra `assertText css=h3.text-success` = "Your appointment has been successfully registered!" |
| TC-M1-05 Bo trong SDT | TC-M1-05 | 19 | Đi tới bước 3, nhập họ tên, email nhưng bỏ trống số điện thoại, bấm Next | `type id=last-name`, `id=first-name`, `id=email`; `click id=button-next-3`; kiểm tra `waitForElementNotVisible id=book-appointment-submit` (không sang bước xác nhận) và `assertElementPresent css=#phone-number.is-invalid` (ô SĐT bị đánh dấu sai) |
| TC-M7-01 Dang nhap admin | TC-M7-01 | 8 | Đăng nhập trang quản trị bằng tài khoản admin | `type id=username`, `type id=password`, `click id=login`; kiểm tra `waitForElementVisible id=calendar` và `assertElementPresent id=calendar` |

Mật khẩu admin không lưu trong file `.side` (giá trị giữ chỗ `MAT_KHAU_ADMIN`). Script chạy `testing/selenium/chay-smoke.ps1` đọc mật khẩu từ file riêng trên máy chạy, thay vào một bản sao tạm, che mật khẩu thành `***` trong log và xóa bản sao sau khi chạy.

Lưu ý về phạm vi: kịch bản TC-M1-05 kiểm tra hành vi chặn (không sang bước sau, ô SĐT bị đánh dấu), không kiểm tra dòng thông báo lỗi. Vì vậy kịch bản này đạt dù BUG-05 (không có dòng thông báo) vẫn còn; nó bảo vệ quy tắc "bắt buộc SĐT" khỏi bị hỏng khi đổi cấu hình, còn BUG-05 được theo dõi bằng test case thủ công.

### 4.9.2 Cách chạy và môi trường

Bộ kịch bản được chạy bằng `selenium-side-runner` 4.1.0-beta.3, công cụ dòng lệnh chính thức của Selenium IDE để phát lại file `.side` không cần mở giao diện (Selenium Project, n.d.), trên Google Chrome 158.0.8127.108 chế độ headless, cửa sổ 1280×900, chạy tuần tự (`-w 1`), trên Docker `env/` của máy trưởng nhóm (Windows 11). Hệ thống dùng dữ liệu còn lại sau lần kiểm thử lại sáng 10/12 (dữ liệu mẫu nhập bằng `seed.bat`).

Lệnh chạy (trong `testing/selenium/chay-smoke.ps1`):

`npx selenium-side-runner -w 1 --base-url http://localhost:8888 --timeout 60000 -c "browserName=chrome goog:chromeOptions.args=[headless=new,window-size=1280x900]" smoke.tmp.side`

### 4.9.3 Kết quả chạy ngày 10/12/2026

Nhóm chạy cả bộ 3 lần liên tiếp. Log đầy đủ ở `testing/evidence/selenium/selenium-run-lan1..3.log`.

Bảng 4.8. Kết quả 3 lần chạy Selenium (thời gian theo log của `selenium-side-runner`, đơn vị ms)

| Lần chạy | Thời điểm (UTC+7) | TC-M1-01 | TC-M1-05 | TC-M7-01 | Kết quả | Tổng thời gian cả lệnh |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 20:20:57 – 20:21:23 | 13369 | 5160 | 2059 | 3/3 đạt | 26 giây |
| 2 | 20:21:31 – 20:21:48 | 5363 | 4085 | 1866 | 3/3 đạt | 17 giây |
| 3 | 20:21:48 – 20:22:03 | 4353 | 4028 | 1686 | 3/3 đạt | 14,6 giây |

"Tổng thời gian cả lệnh" tính từ lúc script bắt đầu tới lúc kết thúc, gồm cả thời gian khởi động Node/Jest và trình duyệt. Lần 1 chậm hơn hai lần sau, nhiều khả năng do khởi động lần đầu (tải trình điều khiển Chrome, nạp trang lần đầu); nhóm không đo riêng nguyên nhân này.

Đối chiếu với CSDL sau khi chạy: mỗi lần chạy kịch bản TC-M1-01 tạo đúng 1 lịch hẹn mới, tổng 3 lịch (id 34, 35, 36) ngày 11/12 lúc 08:00, 08:30, 09:00 với BS. An, Khám tổng quát, mỗi lịch một bệnh nhân `selenium…@test.local` riêng. Kịch bản thứ hai không tạo lịch, đúng như mong đợi. Hình 4.6 là Calendar quản trị chụp ngay sau 3 lần chạy, thấy 3 lịch "Tự Động Selenium" xếp liền nhau (lần chạy sau lấy khung trống đầu tiên còn lại, nên không trùng lịch lần trước).

![](../../testing/evidence/selenium/SEL-log-lan1.png){width=15cm}

Hình 4.5. Log lần chạy 1 của `selenium-side-runner`: 3/3 kịch bản đạt (`testing/evidence/selenium/SEL-log-lan1.png`)

![](../../testing/evidence/selenium/SEL-calendar.png){width=15.5cm}

Hình 4.6. Calendar quản trị sau 3 lần chạy: 3 lịch do kịch bản TC-M1-01 tạo ngày 11/12 (`testing/evidence/selenium/SEL-calendar.png`)

### 4.9.4 So sánh với chạy tay và dùng làm kiểm thử hồi quy

Ở lần chạy ổn định (lần 2 và 3), cả bộ 3 kịch bản chạy hết khoảng 10–11 giây trong trình chạy, 15–17 giây tính cả khởi động; riêng luồng đặt lịch TC-M1-01 mất 4,4–5,4 giây. Nhóm **chưa đo riêng** thời gian một tester chạy tay đúng 3 case này, nên không đưa ra con số so sánh trực tiếp. Số đo chạy tay gần nhất có thật là thời gian người dùng mới đặt xong 1 lịch trong thử nghiệm khả dụng ngày 09/12: trung vị 135 giây, nhanh nhất 107 giây (mục 3.4). Con số này đo người dùng lần đầu, không phải tester quen hệ thống, nên chỉ dùng để thấy bậc độ lớn: chạy tự động một lần đặt lịch nhanh hơn hàng chục lần, và quan trọng hơn là chạy lại được bất kỳ lúc nào với cùng các bước, không phụ thuộc người chạy.

Cách dùng làm kiểm thử hồi quy:

- Chạy `chay-smoke.ps1` sau mỗi lần dựng lại môi trường (`reset.bat`, `seed.bat`), đổi cấu hình đặt lịch (M9), hoặc nâng phiên bản Easy!Appointments; cả bộ dưới 30 giây nên chạy được trước mỗi buổi kiểm thử thủ công như một smoke test.
- Kịch bản được thiết kế để chạy lặp: email bệnh nhân sinh mới mỗi lần, chọn ngày và khung giờ trống đầu tiên thay vì ngày cố định, nên không phụ thuộc ngày chạy và không ghi đè dữ liệu cũ. Đổi lại, mỗi lần chạy để lại 1 lịch hẹn thử; cần xóa các lịch của bệnh nhân `selenium…@test.local` sau buổi chạy hoặc chạy trên môi trường đã `reset.bat`.
- Hạn chế: bộ hiện chỉ phủ M1 và M7. Nên bổ sung kịch bản cho các lỗi đã xác nhận (đặt chồng giờ một phần BUG-06, ghi đè hồ sơ BUG-11) để khi phòng khám áp dụng giải pháp ở Chương 5, các kịch bản này chuyển từ "không đạt" sang "đạt" và giữ cho lỗi không quay lại (gắn với GP7).
