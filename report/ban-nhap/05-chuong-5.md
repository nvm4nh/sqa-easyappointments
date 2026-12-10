# Chương 5: GIẢI PHÁP CẢI TIẾN VÀ KẾ HOẠCH TRIỂN KHAI

Chương này trình bày bước 5 của quy trình: các giải pháp cải tiến rút ra từ lỗi và số đo ở Chương 3, 4, và kế hoạch triển khai. Nhóm không sửa mã nguồn Easy!Appointments; các giải pháp là đề xuất cho đơn vị phát triển hoặc cho phòng khám khi đưa hệ thống vào sử dụng. Mỗi giải pháp gắn với lỗi (BUG-xx) hoặc quan sát/số đo cụ thể, và có cách đo hiệu quả bằng chính test case đã không đạt.

## 5.1 Nguyên tắc chọn và xếp ưu tiên giải pháp

1. Mỗi giải pháp phải xử lý ít nhất một lỗi đã xác nhận bằng chạy thử hoặc một chỉ số không đạt ngưỡng ở Bảng 3.5.
2. Ưu tiên theo mức độ lỗi (Critical → Major → Minor) và số người dùng bị ảnh hưởng (bệnh nhân trước, nhân viên sau).
3. Giải pháp xử lý nguyên nhân gốc chung (mục 3.7) được ưu tiên hơn sửa từng lỗi riêng lẻ.
4. Mỗi giải pháp có biện pháp tạm thời mà phòng khám làm được ngay bằng cấu hình hoặc quy trình, trong khi chờ sửa mã.

## 5.2 Các giải pháp cải tiến

### GP1. Bảo vệ hồ sơ bệnh nhân khi trùng email (BUG-11 Critical, BUG-10 Major)

- **Vấn đề:** đặt lịch công khai bằng email của bệnh nhân khác ghi đè họ tên, SĐT của người đó (TC-M6-03); admin thêm bệnh nhân mới bằng email đã có cũng ghi đè hồ sơ cũ mà không báo (TC-M6-02).
- **Nguyên nhân:** tìm bệnh nhân theo email rồi lưu đè (`Customers_model.php:67-69`; `Booking.php:498-499`, `:553`).
- **Giải pháp:** (a) trang đặt lịch công khai không cập nhật hồ sơ đã có; nếu thông tin khác hồ sơ, tạo lịch kèm ghi chú "thông tin bệnh nhân nhập khác hồ sơ" để lễ tân xác minh, hoặc gửi mã xác minh qua email trước khi cập nhật; (b) trang quản trị khi thêm mới phải kiểm tra email trùng và báo "Email đã thuộc bệnh nhân X", không tự chuyển thành cập nhật; (c) lưu lịch sử thay đổi hồ sơ bệnh nhân.
- **Biện pháp tạm thời:** lễ tân đối chiếu họ tên, SĐT của bệnh nhân khi tiếp đón; tắt trường Địa chỉ, Ghi chú không cần thiết để giảm dữ liệu có thể bị sửa.
- **Đo hiệu quả:** chạy lại TC-M6-02, TC-M6-03 đạt; F2 (lỗi Critical) = 0.

### GP2. Kiểm tra trùng lịch thống nhất và nguyên tử ở mọi đường tạo lịch (BUG-06, BUG-13, BUG-15; chỉ số R3)

- **Vấn đề:** bệnh nhân đặt được 2 lịch chồng giờ một phần (TC-M1-07); API tạo được lịch trùng giờ của cùng bác sĩ (TC-M8-05); 3 bệnh nhân bấm xác nhận cùng lúc thì 2/3 lần có 2 người được hẹn cùng khung giờ (đo R3 ngày 09/12). Calendar quản trị thì có cảnh báo (TC-M3-02).
- **Nguyên nhân:** điều kiện "bao trọn" ở `Booking.php:504-505`; API `Appointments_api_v1.php:208-223` không kiểm tra; trang công khai kiểm tra (`Booking.php:449`) và lưu (`:567`) không nằm trong một transaction.
- **Giải pháp:** viết một hàm kiểm tra trùng dùng chung ở tầng model, theo điều kiện giao nhau `start_cũ < end_mới AND end_cũ > start_mới`, cho cả bác sĩ (theo số người tối đa của loại khám) và bệnh nhân; gọi hàm này ở trang đặt lịch, Calendar và API. API trả HTTP 409 Conflict khi trùng. Đặt bước kiểm tra và bước lưu trong một transaction có khóa (`SELECT … FOR UPDATE` trên lịch của bác sĩ trong khoảng giờ đó) hoặc thêm ràng buộc duy nhất theo (bác sĩ, giờ bắt đầu) cho loại khám 1 người, để hai request đồng thời không cùng qua được bước kiểm tra.
- **Biện pháp tạm thời:** không cấp quyền API cho hệ thống ngoài; lễ tân xem Calendar dạng ngày trước giờ khám.
- **Đo hiệu quả:** TC-M1-07, TC-M8-05 đạt; chạy lại kịch bản đặt đồng thời 3 trình duyệt (`testing/tin-cay/script/r3.py`) ít nhất 10 lần, truy vấn R3 trả 0 cặp.

### GP3. Tăng cường xác thực và quản lý tài khoản nhân viên (BUG-03, BUG-04, BUG-08, BUG-09; chỉ số F3)

- **Vấn đề:** không khóa được tài khoản (TC-M7-16); khóa chỉ theo IP nên đăng nhập được từ IP khác (TC-M7-14); API Basic Auth không giới hạn lần sai (TC-M7-18); tạo được tên đăng nhập không bao giờ đăng nhập được (TC-M7-17).
- **Nguyên nhân:** `Login.php:207`, `:218-248`; `Api.php:77-90`; quy tắc tên ở `Login.php:137` khác ở model (`Secretaries_model.php:140`).
- **Giải pháp:** (a) thêm trạng thái tài khoản (`is_active`, `failed_attempts`, `locked_until`) và nút khóa/mở khóa trong trang Users; (b) đếm lần sai theo cả tài khoản lẫn IP; (c) dùng chung bộ đếm cho đăng nhập web và API, khuyến nghị API chỉ dùng Bearer token; (d) một hàm kiểm tra định dạng tên đăng nhập dùng chung cho tạo tài khoản, đăng nhập và khôi phục mật khẩu.
- **Biện pháp tạm thời:** bật "Require CAPTCHA" ở trang đăng nhập (TC-M7-20 xác nhận hoạt động); đổi mật khẩu admin mạnh; tắt API nếu không dùng; khi nhân viên nghỉ việc thì đổi mật khẩu ngay.
- **Đo hiệu quả:** TC-M7-14, -16, -17, -18 đạt; F3 tăng từ 68,4% lên 84,2% (16/19); cùng với GP1 (TC-M6-03) và GP5 (TC-M7-10, TC-M7-13), F3 đạt 100%.

### GP4. Đưa toàn bộ kiểm tra dữ liệu và quy tắc nghiệp vụ xuống máy chủ (BUG-07, BUG-12, BUG-14)

- **Vấn đề:** hủy lịch được với lý do chỉ có dấu cách (TC-M2-03); API nhận SĐT "abc" (TC-M8-04); hủy được lịch khi còn dưới 30 phút nếu trang đã mở trước (TC-M2-04).
- **Nguyên nhân:** quy tắc chỉ kiểm ở JavaScript (`booking.js:585`, `:713-716`) hoặc chỉ ở bước mở trang (`Booking.php:184`, `:242-250`), không kiểm ở `Booking_cancellation.php:49-148` và `Customers_model.php:105-128`.
- **Giải pháp:** server luôn `trim` rồi kiểm tra dữ liệu bắt buộc; kiểm tra định dạng SĐT, email trong `validate()` của model để form và API dùng chung; kiểm tra `book_advance_timeout` ở cả lúc lưu đổi lịch và lúc hủy, không chỉ lúc mở trang.
- **Biện pháp tạm thời:** dặn lễ tân gọi xác nhận với lịch bị hủy sát giờ (email "Appointment Cancelled" gửi cả lễ tân).
- **Đo hiệu quả:** TC-M2-03, TC-M2-04, TC-M8-04 đạt.

### GP5. Thông báo lỗi rõ ràng và mã lỗi HTTP đúng (BUG-01, BUG-02, BUG-05, BUG-16; chỉ số U3, R2)

- **Vấn đề:** form đặt lịch chỉ tô đỏ, không nói lỗi gì (TC-M1-05, TC-M9-04); đăng nhập sai định dạng hiện hộp thoại lỗi chung (TC-M7-09, -10); thông báo khóa không nêu thời gian chờ (TC-M7-13); tắt đặt lịch chỉ báo "An Error Was Encountered" (TC-M9-03); lỗi nghiệp vụ trả HTTP 500 (TC-M1-06, TC-M1-07, CL-27); API trả HTTP 500 và lộ lỗi SQL với dữ liệu sai (BUG-16).
- **Nguyên nhân:** `booking.js:702`, `:718` ghi vào `#form-message` không có trên trang; `Login.php:137`, `:148-150` ném HTTP 400 vào hộp thoại chung `app.js:17-45`.
- **Giải pháp:** thêm vùng thông báo vào view trang đặt lịch và hiện lỗi ngay dưới từng ô ("Vui lòng nhập số điện thoại", "Số điện thoại phải gồm 10 chữ số"); thống nhất phản hồi đăng nhập về một định dạng; thông báo khóa ghi rõ "thử lại sau N phút" và không gia hạn khi đang bị khóa; lỗi nghiệp vụ trả 409 hoặc 422 kèm thông báo, chỉ dùng 500 cho lỗi máy chủ thật; API kiểm tra body JSON và định dạng tham số trước khi truy vấn, không trả nguyên văn lỗi CSDL.
- **Đo hiệu quả:** TC-M1-05, TC-M2-03, TC-M7-09, -10, -13 đạt; R2 (phần R2-01 đến R2-12 và 3 quan sát) = 0 phản hồi 5xx.

### GP6. Bản địa hóa cho phòng khám Việt Nam (chỉ số U4; quan sát múi giờ UTC, tên bác sĩ đảo thứ tự)

- **Vấn đề:** không có tiếng Việt; ô Timezone mặc định UTC làm giờ hiển thị lệch 7 tiếng nếu bệnh nhân không đổi; tên "An Nguyễn Văn"; 4 email cho mỗi thay đổi lịch.
- **Nguyên nhân:** `application/language/` không có tiếng Việt (dự đoán từ code); `booking.js:391` ghép tên theo thứ tự phương Tây.
- **Giải pháp:** (a) bổ sung bản dịch tiếng Việt cho trang đặt lịch và email (file ngôn ngữ theo cấu trúc sẵn có của `application/language/`); (b) đặt múi giờ mặc định của trang đặt lịch theo múi giờ phòng khám, chỉ cho đổi khi cần; (c) thêm tùy chọn thứ tự "Họ Tên"; (d) cho cấu hình người nhận email thông báo. Nhóm đã làm mẫu giao diện mới cho phòng khám (theme CSS và trang mẫu trong thư mục `giao-dien-moi/`) để minh họa hướng (a), (c).
- **Biện pháp tạm thời:** nhập tên bác sĩ theo dạng hiển thị đúng (ví dụ First name "BS. Nguyễn Văn An", Last name để trống) và ghi hướng dẫn "chọn múi giờ Asia/Ho_Chi_Minh" ở mô tả loại khám.
- **Bằng chứng từ thử nghiệm khả dụng 09/12:** 4/5 người vướng ở ô Timezone, 3/5 người cần tiếng Việt, 2/5 người đặt nhầm bác sĩ và loại khám mà không nhận ra; chỉ 1/5 đặt đúng không cần trợ giúp; SUS trung bình 68,5.
- **Giải pháp bổ sung (e):** ở bước xác nhận, tóm tắt lựa chọn nổi bật bằng tiếng Việt ("Bạn đang đặt: Khám tổng quát – BS. Nguyễn Văn An – 09:00 15/12") để người dùng phát hiện chọn nhầm.
- **Đo hiệu quả:** U4 = có; thử nghiệm khả dụng lặp lại với 5 người mới: tỉ lệ đặt đúng không trợ giúp từ 1/5 lên 5/5, số người vướng ô Timezone từ 4/5 xuống 0/5, SUS trung bình ≥ 68; U1 giữ ≤ 3 phút. U2 trước cải tiến là 81/100 (Lighthouse 09/12, 6/6 lần đo) với 3 mục không đạt: độ tương phản màu, thẻ viewport chặn phóng to, thiếu vùng `<main>`; khi làm giao diện tiếng Việt, sửa luôn 3 mục này và đo lại, yêu cầu U2 ≥ 80 và không còn 3 mục trên.

### GP7. Cải tiến quy trình QA: hồi quy tự động theo từng đường vào (nguyên nhân chung mục 3.7)

- **Vấn đề:** nhiều lỗi do một quy tắc nghiệp vụ được cài đặt ở nhiều nơi mà chỉ nơi chính được kiểm tra (BUG-06, 07, 12, 13, 14). Phân tích tĩnh tự động (PHPStan) không phát hiện các lỗi logic này; rà soát mã theo checklist thì phát hiện được (mục 3.7, 4.8).
- **Giải pháp:** (a) với mỗi quy tắc nghiệp vụ, viết test cho đủ các đường vào: trang công khai, Calendar, API (ma trận quy tắc × đường vào); (b) đưa các test case đã không đạt vào bộ hồi quy tự động: Selenium IDE cho trang web, bộ request Postman/Newman cho API, chạy trước mỗi lần phát hành; (c) đưa checklist rà soát bảo mật đăng nhập (28 mục) và câu hỏi "quy tắc này đã kiểm ở server và ở API chưa?" vào quy trình review mã.
- **Đo hiệu quả:** số lỗi tái phát sau mỗi lần sửa = 0; thời gian chạy bộ hồi quy so với chạy tay.

Bảng 5.1. Tổng hợp giải pháp

| Mã | Giải pháp | Lỗi / chỉ số | Mức ưu tiên | Độ khó | Đặc tính cải thiện |
| --- | --- | --- | --- | --- | --- |
| GP1 | Bảo vệ hồ sơ bệnh nhân | BUG-11, BUG-10 | Rất cao | Trung bình | Chức năng (bảo mật) |
| GP2 | Kiểm tra trùng lịch thống nhất, nguyên tử | BUG-06, BUG-13, BUG-15; R3 | Cao | Trung bình | Chức năng, Tin cậy |
| GP3 | Xác thực và quản lý tài khoản | BUG-03, 04, 08, 09; F3 | Cao | Cao | Chức năng (bảo mật) |
| GP4 | Kiểm tra dữ liệu ở máy chủ | BUG-07, 12, 14 | Trung bình | Thấp | Chức năng |
| GP5 | Thông báo lỗi, mã HTTP | BUG-01, 02, 05, 16; U3, R2 | Trung bình | Thấp | Khả dụng, Tin cậy |
| GP6 | Bản địa hóa | U4; thử khả dụng (1/5 đặt đúng, 4/5 vướng Timezone); tên bác sĩ | Cao | Trung bình | Khả dụng |
| GP7 | Hồi quy tự động theo đường vào | Nguyên nhân chung | Cao (làm song song) | Trung bình | Tất cả |

## 5.3 Kế hoạch triển khai

Giả định nguồn lực: 1 lập trình viên PHP, 1 kiểm thử viên (QA), quản trị phòng khám tham gia nghiệm thu. Thời gian tính theo tuần làm việc kể từ khi phòng khám quyết định áp dụng.

Bảng 5.2. Kế hoạch triển khai

| Giai đoạn | Thời gian | Việc | Người thực hiện | Đầu ra / cách nghiệm thu |
| --- | --- | --- | --- | --- |
| 0. Biện pháp tạm thời | Ngày 1–2 | Bật CAPTCHA đăng nhập, đổi mật khẩu admin, tắt API nếu không dùng, hướng dẫn lễ tân đối chiếu thông tin bệnh nhân và lịch hủy sát giờ, nhập lại tên bác sĩ | Quản trị phòng khám | Danh sách cấu hình đã đổi; TC-M7-20 đạt |
| 1. Lỗi Critical và trùng lịch | Tuần 1–2 | GP1, GP2 | Lập trình viên; QA viết test hồi quy | TC-M6-02, TC-M6-03, TC-M1-07, TC-M8-05 đạt; F2 = 0; R3 = 0 |
| 2. Bảo mật đăng nhập | Tuần 2–3 | GP3 | Lập trình viên; QA | TC-M7-14, -16, -17, -18 đạt; F3 ≥ 84,2% |
| 3. Kiểm tra dữ liệu và thông báo | Tuần 3–4 | GP4, GP5 | Lập trình viên; QA | TC-M1-05, TC-M2-03, TC-M2-04, TC-M7-09, -10, -13, TC-M8-04 đạt; R2 = 0 |
| 4. Bản địa hóa | Tuần 4–6 | GP6 | Lập trình viên, người dịch; QA | U4 = có; thử nghiệm khả dụng 5 người lặp lại: 5/5 đặt đúng không trợ giúp, U1 ≤ 3 phút |
| Xuyên suốt | Tuần 1–6 | GP7: dựng bộ hồi quy Selenium + Postman, chạy sau mỗi giai đoạn | QA | Bộ hồi quy chạy xanh; số lỗi tái phát = 0 |
| Nghiệm thu | Tuần 6 | Chạy lại toàn bộ 59 test case và đo lại 4 đặc tính | QA, quản trị phòng khám | Bảng đánh giá chất lượng mới: F1 ≥ 90%, F2 = 0, các chỉ số tin cậy và khả dụng đạt ngưỡng |

Chỉ số theo dõi sau triển khai: tỉ lệ test case đạt (F1), số lỗi Critical/Major còn mở, số phản hồi 5xx trong log máy chủ mỗi tuần, số lịch trùng phát hiện trong CSDL mỗi tuần, số cuộc gọi bệnh nhân hỏi về giờ hẹn bị lệch.
