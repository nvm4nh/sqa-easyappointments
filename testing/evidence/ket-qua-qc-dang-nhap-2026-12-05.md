# Kết quả QC đăng nhập ngày 05/12/2026 (T3.1, T3.2, T4.1, T4.2, T5.2)

Kết quả dưới đây là kết quả chạy thật trên môi trường Docker `env/` (localhost:8888) ở máy Nam Anh, tối 05/12/2026. Mã nguồn được phân tích là bản 1.6.1 trong `src/easyappointments`: SHA-1 của Login.php, Api.php và Accounts.php trùng với bản tag 1.6.1. Nhóm không sửa mã nguồn.

Minh chứng nằm ở `testing/evidence/`:
- `CL-checklist_log.txt`: nhật ký có giờ của mọi bước;
- `CL-03_1.png`, `CL-21_1.png`, `CL-25_1.png`, `CL-27_1.png`;
- `phpstan-dang-nhap.txt`, `phpstan-dang-nhap-cauhinh.txt`;
- `phpstan/`: cấu hình dùng cho lần chạy PHPStan thứ hai.

## 1. Phân tích tĩnh tự động bằng PHPStan (T3.1, T3.2)

Công cụ là PHPStan 2.4.0 (ảnh Docker `ghcr.io/phpstan/phpstan`), chạy ở mức 5. Công cụ này ngoài bài giảng; giảng viên đã đồng ý cho dùng ngày 03/12.

Phân tích 6 file: Login.php, Recovery.php, Logout.php, Accounts.php, Api.php và password_helper.php.

| Lần chạy | Cấu hình | Tổng cảnh báo | Lỗi thật | Cảnh báo giả |
| --- | --- | --- | --- | --- |
| 1. Đúng lệnh ở mục 5.1 của báo cáo | Không nạp CodeIgniter | 228 | 0 | 228 |
| 2. Có nạp ký hiệu CodeIgniter | `phpstan/phpstan-ci.neon` và `bootstrap.php` (nằm ngoài mã nguồn) | 5 | 2 (nhẹ) | 3 |

**Lần 1.** Cả 228 cảnh báo đều do PHPStan không thấy framework:
- `function.notFound`: 116 (các hàm như `lang()`, `session()`, `json_response()`…);
- `class.notFound`: 59;
- `property.notFound`: 39 (`$this->load`, `$this->session`…, CodeIgniter gán động);
- `constant.notFound`: 9;
- `class.noParent`: 2;
- 3 cảnh báo còn lại trùng với lần 2.

**Lần 2.** Cấu hình thêm 3 thứ:
- quét thư mục `system/` và `application/{core,helpers,libraries,models}`;
- khai báo hằng số bằng `application/config/constants.php`;
- coi `CI_Controller`, `CI_Model`, `EA_Controller`, `EA_Model` là lớp có thuộc tính động.

Phân loại 5 cảnh báo của lần 2 (đọc mã để phân loại):

| # | File:dòng | Cảnh báo | Phân loại | Lý do | Liên quan |
| --- | --- | --- | --- | --- | --- |
| 1 | Login.php:201 | `!isset($this->cache) \|\| !is_object($this->cache)` luôn sai | Cảnh báo giả | PHPStan dựa vào docblock `@property EA_Cache $cache` (EA_Controller.php:18) nên cho rằng `cache` luôn có. Khi chạy, driver được nạp động ở :199. Nhánh kiểm tra này là phòng vệ. | SA-03 (cùng chỗ fail-open). Không xác nhận hay bác bỏ SA-03. |
| 2 | Recovery.php:292 | `str_replace()` nhận số nguyên `MIN_PASSWORD_LENGTH` ở tham số 2 | Lỗi thật, nhẹ | Sai kiểu. File không bật `strict_types` nên PHP tự đổi sang chuỗi và không gây lỗi khi chạy. | Không có SA |
| 3 | password_helper.php:107 | `uniqid(rand(), true)` truyền số nguyên cho tham số chuỗi | Lỗi thật, nhẹ | Sai kiểu, không gây lỗi khi chạy. Ngoài ra `rand()` không phải bộ sinh ngẫu nhiên an toàn cho salt, nhưng salt này không dùng cho bcrypt (dự đoán từ code). | SA-08 (chính sách mật khẩu, liên quan gián tiếp) |
| 4 | Accounts.php:91 | Lớp `Config` không tồn tại | Cảnh báo giả | `Config` nằm ở `config.php` gốc (mẫu: `config-sample.php:27`), nằm ngoài thư mục được quét. | Không có |
| 5 | Api.php:153 | Thuộc tính `#[NoReturn]` của JetBrains không tồn tại | Cảnh báo giả | Attribute chỉ dùng cho IDE, không ảnh hưởng khi chạy. | Không có |

**Nhận xét.** PHPStan chỉ tìm được lỗi kiểu dữ liệu. Không cảnh báo nào trùng với các lỗi logic bảo mật mà rà soát thủ công đã tìm ra, như khóa theo IP, API không giới hạn hay quy tắc tên đăng nhập (SA-01, SA-04, SA-06). Vì vậy rà soát thủ công theo checklist vẫn là cách chính cho chức năng đăng nhập.

## 2. Checklist bảo mật đăng nhập (T4.1, T4.2)

Các mục gắn test case lấy kết quả của test case đó (chạy ngày 04–05/12, xem sheet Test case). Các mục không gắn test case được kiểm tra riêng tối 05/12, xem `CL-checklist_log.txt`.

| Mã | Mục kiểm tra | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| CL-01 | Mật khẩu lưu dạng băm mạnh | Đạt | Cả 7 tài khoản trong `ea_user_settings` đều có hash bắt đầu bằng `$2y$12$`, dài 60 ký tự (bcrypt cost 12). Log không in hash. |
| CL-02 | Có độ dài tối thiểu | Đạt | Tạo thư ký với mật khẩu 6 ký tự bị từ chối: HTTP 400 "must be at least 7 characters long". Thêm TC-M5-02 Đạt. |
| CL-03 | Có yêu cầu độ phức tạp | Không đạt | Tạo thư ký `cl03.7` với mật khẩu `1234567` (7 chữ số): HTTP 201; đăng nhập vào được Calendar (`CL-03_1.png`). Tài khoản đã xóa ngay sau đó (HTTP 204). |
| CL-04 | Mật khẩu phân biệt hoa thường | Đạt | TC-M7-08 Đạt |
| CL-05 | Độ dài tối đa xử lý rõ ràng | Đạt | TC-M7-12 Đạt: 100 ký tự đăng nhập được, 101 ký tự bị từ chối. Thông báo hiện ở hộp thoại lỗi chung, đã ghi ở BUG-01. |
| CL-06 | Giới hạn số lần đăng nhập sai | Đạt | TC-M7-03 Đạt: lần thứ 6 bị HTTP 429. Giới hạn tính theo IP, xem CL-07. |
| CL-07 | Khóa theo tài khoản, không chỉ theo IP | Không đạt | TC-M7-14, BUG-08 |
| CL-08 | Admin khóa / vô hiệu hóa được tài khoản | Không đạt | TC-M7-16, BUG-03 |
| CL-09 | Thông báo rõ khi bị khóa, có thời gian mở | Không đạt | TC-M7-13, BUG-02 |
| CL-10 | Giới hạn áp dụng cho cả form và API | Không đạt | TC-M7-18, BUG-09 |
| CL-11 | CAPTCHA bật được, dùng một lần | Đạt | TC-M7-20 Đạt |
| CL-12 | Cache lỗi không làm tắt giới hạn | Chưa kiểm | Muốn kiểm phải làm hỏng thư mục cache trong container, tức là thay đổi môi trường, nên không làm. Vẫn là dự đoán từ code (SA-03). |
| CL-13 | Sai tên và sai mật khẩu cùng thông báo | Đạt | TC-M7-02 Đạt. CL-14 cũng cho thấy cùng thông báo "Invalid credentials provided, please try again." |
| CL-14 | Thời gian phản hồi không lộ tên đăng nhập | Không đạt | 10 cặp lần thử (xóa bộ đếm trước mỗi cặp). Tên không tồn tại: trung vị 239 ms (129–325 ms). Tên có tồn tại, sai mật khẩu: trung vị 354 ms (271–463 ms). Chênh khoảng 115 ms. Hai khoảng có chồng lên nhau nên một lần đo đơn lẻ chưa đủ phân biệt, nhưng đo lặp nhiều lần thì phân biệt được. |
| CL-15 | Kiểm tra dữ liệu vào ở server | Đạt | TC-M7-10: server từ chối dữ liệu sai định dạng (HTTP 400). Case Không đạt vì cách hiển thị, xem CL-17. |
| CL-16 | Chống SQL injection | Đạt | TC-M7-11 Đạt |
| CL-17 | Lỗi dữ liệu vào hiển thị cùng kiểu với sai mật khẩu | Không đạt | TC-M7-10, BUG-01 |
| CL-18 | Quy tắc tên đăng nhập lúc tạo khớp lúc đăng nhập | Không đạt | TC-M7-17, BUG-04 |
| CL-19 | Đổi mã phiên sau đăng nhập | Đạt | TC-M7-19 Đạt |
| CL-20 | Đăng xuất hủy phiên | Đạt | TC-M7-19 Đạt |
| CL-21 | Cookie có HttpOnly, SameSite, Secure | Đạt một phần | Sau khi đăng nhập: cookie `ea_session` và `csrf_cookie` đều có HttpOnly và SameSite=Lax, nhưng Secure=False (`CL-21_1.png`, log). Môi trường thử chạy HTTP; theo code, Secure chỉ bật khi base_url là https (config.php:432-433). |
| CL-22 | Phiên hết hạn khi không hoạt động | Không đạt | Cookie `ea_session` hết hạn sau 168 giờ (7 ngày). Container có `sess_expiration = 604800` (config.php:395). Không có cơ chế hết hạn khi không hoạt động riêng. |
| CL-23 | Chống CSRF ở form đăng nhập | Đạt | Gửi POST `login/validate` không có `csrf_token` (mật khẩu đúng): HTTP 403, không đăng nhập được (mở /calendar bị chuyển về /login). Đối chứng có token: HTTP 200. |
| CL-24 | Link đặt lại mật khẩu dùng một lần, có hạn | Đạt | TC-M7-04 Đạt. Lần kiểm CL-27 cũng dùng lại cùng link lần 2: bị từ chối (HTTP 500, thông báo lỗi chung). |
| CL-25 | Quên mật khẩu không lộ tài khoản tồn tại | Đạt | Ba trường hợp (tồn tại và đúng email / không tồn tại / tồn tại nhưng sai email) đều trả HTTP 200 `{"success":true}`. Chỉ trường hợp đầu có thư gửi đi (Mailpit: +1, +0, +0). |
| CL-26 | Giới hạn yêu cầu quên mật khẩu | Không đạt | 10 yêu cầu liên tiếp cho bs.binh đều HTTP 200; Mailpit nhận thêm 10 thư. Chỉ gặp giới hạn chung 100 request / 120 giây / IP: lúc 22:59:25, sau nhiều lần nạp trang và gửi yêu cầu liên tiếp trong 2 phút, trang /recovery trả HTTP 429 (EA_Controller.php:93). |
| CL-27 | Đặt lại mật khẩu hủy phiên cũ | Không đạt | Phiên A đăng nhập bs.binh. Dùng link trong thư để đặt mật khẩu mới (HTTP 200). Sau đó phiên A mở lại /calendar vẫn vào được (`CL-27_1.png`). Mật khẩu bs.binh đã đặt lại về như cũ và đã thử đăng nhập lại thành công. |
| CL-28 | Ghi log đăng nhập kèm IP, không ghi mật khẩu | Đạt một phần | `log_threshold = 1`, tức chỉ ghi lỗi. Log có 8 dòng "Login rate limit exceeded for IP: 172.19.0.1", không có dòng nào cho đăng nhập thành công hay thất bại thường. Không tìm thấy các mật khẩu thử (saimatkhau, Bacsi@123, Tamthoi@123, 1234567) trong log. |

Tổng: **14 Đạt, 2 Đạt một phần, 11 Không đạt, 1 Chưa kiểm** (28 mục). Dự đoán từ code ban đầu là 12 Đạt, 3 Đạt một phần, 10 Không đạt, 3 Cần kiểm. Chỗ khác chính:
- CL-14 thành Không đạt sau khi đo;
- CL-09 thành Không đạt vì thông báo khóa không nêu thời gian chờ (BUG-02);
- CL-28 thành Đạt một phần.

## 3. BM-03. Phiếu phát hiện phân tích tĩnh: trạng thái sau khi chạy

| Mã | Trạng thái | Căn cứ |
| --- | --- | --- |
| SA-01 | Đã xác nhận | TC-M7-14 (BUG-08), TC-M7-16 (BUG-03), CL-07, CL-08 |
| SA-02 | Đã xác nhận | TC-M7-13 (BUG-02): thử lại khi đang bị khóa làm tính lại 5 phút; request HTTP 400 vẫn tăng bộ đếm (BUG-01) |
| SA-03 | Còn dự đoán | CL-12 chưa kiểm; PHPStan cảnh báo Login.php:201 là cảnh báo giả, không đủ để kết luận |
| SA-04 | Đã xác nhận | TC-M7-18 (BUG-09), CL-10 |
| SA-05 | Đã xác nhận | CL-14: chênh trung vị khoảng 115 ms giữa tên có và không tồn tại |
| SA-06 | Đã xác nhận | TC-M7-17 (BUG-04), CL-18 |
| SA-07 | Đã xác nhận | TC-M7-09, TC-M7-10 (BUG-01), TC-M7-13 (BUG-02) |
| SA-08 | Đã xác nhận | CL-03: mật khẩu `1234567` được chấp nhận và đăng nhập được |
| SA-09 | Đã xác nhận | CL-21 (Secure=False trên HTTP), CL-22 (phiên 168 giờ) |
| SA-10 | Đã xác nhận một phần | TC-M7-19 bước 3 đăng xuất bằng GET /index.php/logout. Chưa thử tấn công CSRF từ trang khác. |
| SA-11 | Đã xác nhận | CL-27 (phiên cũ còn hiệu lực sau khi đặt lại mật khẩu), CL-26 (không có giới hạn riêng) |
| SA-12 | Giữ nguyên (đọc mã) | Phát hiện về tính bảo trì, không kiểm bằng chạy thử được |

Không phát hiện nào bị bác bỏ.

## 4. BM-04. Báo cáo tổng hợp QC đăng nhập

| Mục | Nội dung |
| --- | --- |
| Số test case: thiết kế / đã chạy / Đạt / Không đạt / Bị chặn | 20 / 20 / 13 / 7 / 0 |
| Số mục checklist: Đạt / Đạt một phần / Không đạt / Chưa kiểm | 14 / 2 / 11 / 1 |
| Số lỗi theo mức độ (BUG gắn với đăng nhập) | Major 4 (BUG-03, BUG-04, BUG-08, BUG-09); Minor 2 (BUG-01, BUG-02) |
| Phát hiện phân tích tĩnh: xác nhận / bác bỏ / còn dự đoán | 10 (tính cả SA-10 xác nhận một phần) / 0 / 2 (SA-03, SA-12) |
| PHPStan mức 5 | 228 cảnh báo khi chạy thô, đều giả; 5 cảnh báo khi có cấu hình: 2 lỗi thật nhẹ, 3 giả |
| Tỉ lệ đạt TC theo đặc tính (ISO 9126) | Chức năng – bảo mật 9/14; Chức năng – phù hợp 2/3; Chức năng – chính xác 2/2; Khả dụng 0/1 |
| Người lập / ngày | Nam Anh, 05/12/2026 |
