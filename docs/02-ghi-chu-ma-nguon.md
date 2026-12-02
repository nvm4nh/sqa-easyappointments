# Ghi chú đọc mã nguồn Easy!Appointments 1.6.1

Đường dẫn tính từ `src/easyappointments` (tag `1.6.1`). Mục "Điểm nghi lỗi" là **dự đoán từ code**, chỉ thành lỗi khi test case chạy thật cho kết quả sai.

## Quy tắc nghiệp vụ dùng làm giá trị biên

| Quy tắc | Giá trị | Nơi định nghĩa | Test case |
| --- | --- | --- | --- |
| Thời lượng tối thiểu của lịch hẹn / loại khám | 5 phút | `application/config/constants.php:93` (`EVENT_MINIMUM_DURATION`) | TC-M3-04, TC-M4-02 |
| Độ dài mật khẩu tối thiểu | 7 ký tự | `application/config/constants.php:83` (`MIN_PASSWORD_LENGTH`) | TC-M5-02 |
| Khóa đăng nhập tạm | 5 lần sai / 5 phút, tính theo IP | `application/controllers/Login.php:71-78`, `:218` | TC-M7-03 |
| Thời gian đặt trước tối thiểu | mặc định 30 phút (setting `book_advance_timeout`) | `application/controllers/Booking.php:184`, `:242`; `application/libraries/Availability.php:82` | TC-M9-01, TC-M2-04 |
| Giới hạn đặt xa nhất | mặc định 90 ngày (setting `future_booking_limit`) | migrations, `Availability` | TC-M9-02 |
| Khoảng cách khung giờ | mặc định 15 phút (`slot_interval` của service) | `application/models/Services_model.php` | TC-M1-02, TC-M1-04 |
| Bắt buộc số điện thoại | mặc định bật (`require_phone_number`) | `application/models/Customers_model.php:121` | TC-M1-05, TC-M9-04 |
| Email bệnh nhân không trùng | kiểm tra khi lưu | `application/models/Customers_model.php` (`validate`) | TC-M6-02 |

## Vai trò và quyền mặc định

- Admin: toàn quyền.
- Provider (bác sĩ): không vào Services, Users, Settings hệ thống; chỉ thấy lịch hẹn của mình (TC-M7-05).
- Secretary (lễ tân): chỉ thấy lịch của các bác sĩ được giao (TC-M7-06).
- Customer: chỉ dùng trang đặt lịch công khai, không có tài khoản đăng nhập.

## REST API

- Gốc: `/index.php/api/v1/` (appointments, customers, providers, services, availabilities, …); tài liệu `openapi.yml`.
- Xác thực: Basic Auth bằng tài khoản admin, hoặc Bearer token tạo trong Settings > API.
- Tên trường API khác tên cột DB, ví dụ customer: `firstName`, `lastName`, `email`, `phone` (→ `phone_number`); appointment: `start`, `end`, `serviceId`, `providerId`, `customerId`.

## Điểm nghi lỗi (dự đoán, cần chạy để xác nhận)

1. **Bệnh nhân đặt 2 lịch chồng giờ một phần không bị chặn.** Kiểm tra trùng lịch của khách chỉ bắt trường hợp lịch cũ *bao trọn* lịch mới (`start_datetime <= start` và `end_datetime >= end`), `application/controllers/Booking.php:504-505`. Lịch 10:30–11:00 với BS. An và 10:45–11:05 với BS. Bình có thể cùng được đặt. → TC-M1-07.
2. **Đặt lịch bằng email đã có ghi đè hồ sơ bệnh nhân đó.** Booking tìm khách theo email (`find_record_id`, `Booking.php:499`) rồi `save` dữ liệu vừa nhập vào hồ sơ cũ (`Booking.php:553`). Ai biết email của bệnh nhân có thể đổi tên, số điện thoại của họ. → TC-M6-03.
3. **Số điện thoại chỉ được kiểm tra ở trình duyệt.** `assets/js/pages/booking.js:713-716` kiểm tra định dạng; phía server (`Customers_model`) chỉ kiểm tra có nhập hay không. API có thể nhận `"phone":"abc"`. → TC-M8-04.
4. **Admin / API tạo lịch trùng giờ của cùng bác sĩ không bị cảnh báo.** Kiểm tra giờ trống nằm ở luồng đặt lịch công khai; backend và API không gọi lại. → TC-M3-02, TC-M8-05.
5. **Tên bác sĩ hiển thị ngược thứ tự tiếng Việt.** Trang đặt lịch ghép `first_name + ' ' + last_name` (`assets/js/pages/booking.js:391`), nên BS. Nguyễn Văn An hiện là "An Nguyễn Văn". → quan sát khả dụng khi chạy TC-M1-01.
6. **Không có tiếng Việt.** `application/language/` có 43 ngôn ngữ, không có `vietnamese`. → chỉ số khả dụng trong sheet Đánh giá chất lượng.

## Gợi ý giải pháp cải tiến (để chương 5)

Mỗi giải pháp nên gắn với một lỗi hoặc số đo thật sau khi chạy test:

- Kiểm tra chồng giờ theo khoảng giao nhau (`start < end_moi AND end > start_moi`) cho cả bệnh nhân lẫn bác sĩ, ở mọi đường tạo lịch (web, backend, API).
- Không ghi đè hồ sơ bệnh nhân khi đặt lịch công khai; gửi mã xác minh qua email trước khi cập nhật.
- Đưa toàn bộ validation (SĐT, email) xuống server, dùng chung cho form và API.
- Bổ sung bản dịch tiếng Việt cho trang đặt lịch và email thông báo.
- Bổ sung quy trình QA: checklist rà soát, kiểm thử hồi quy tự động bằng Selenium cho luồng đặt lịch.
