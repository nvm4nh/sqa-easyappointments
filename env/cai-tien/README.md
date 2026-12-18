# Gói cấu hình bản vá cải tiến chất lượng – Baseline 2 (`BL-2.0`)

Thư mục này chứa các hạng mục cấu hình bản vá (Configuration Items `SCI-PATCH-GP1..GP6`) được nạp chồng ở chế độ chỉ đọc (`:ro`) lên bản gốc Easy!Appointments `1.6.1` (`Baseline 1`) thông qua `env/docker-compose.cai-tien.yml`, đảm bảo tách bạch hoàn toàn hai baseline để đối chứng Trước – Sau cải tiến.

| Giải pháp | Lỗi / Chỉ số khắc phục | Tệp cấu hình trong `overlay/` |
| --- | --- | --- |
| GP1 | `BUG-10`, `BUG-11` (Critical), `F2 = 0` | `application/models/Customers_model.php`, `application/controllers/Booking.php` |
| GP2 | `BUG-06`, `BUG-13`, `BUG-15`, `R3 = 0` | `application/models/Appointments_model.php`, `application/controllers/Booking.php`, `application/controllers/Calendar.php` |
| GP3 | `BUG-03`, `BUG-04`, `BUG-08`, `BUG-09`, `SA-10`, `F3 = 100%` | `application/libraries/Accounts.php`, `application/libraries/Api.php`, `application/controllers/Login.php`, `Logout.php`, `Providers.php`, `Admins_model.php`, `Providers_model.php`, `Secretaries_model.php`, `views/pages/providers.php`, `assets/js/pages/providers.js` |
| GP4 | `BUG-07`, `BUG-12`, `BUG-14` | `application/models/Customers_model.php`, `application/controllers/Booking_cancellation.php`, `assets/js/pages/booking.js` |
| GP5 | `BUG-01`, `BUG-02`, `BUG-05`, `BUG-16`, `R2 = 0`, `U3` | `application/core/EA_Input.php`, `application/helpers/http_helper.php`, `application/controllers/api/v1/Availabilities_api_v1.php`, `views/components/booking_info_step.php`, `assets/js/pages/booking.js`, `assets/js/pages/login.js` |
| GP6 | `U4 = Có`, `U2` (Lighthouse Accessibility), Timezone `Asia/Ho_Chi_Minh`, thứ tự `Họ Tên` | `config.php`, `application/config/config.php`, `application/language/vietnamese/*`, `application/libraries/Timezones.php`, `views/layouts/booking_layout.php`, `assets/js/pages/booking.js` |
