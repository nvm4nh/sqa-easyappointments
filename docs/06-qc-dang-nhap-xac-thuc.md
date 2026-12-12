# Kiểm soát chất lượng chức năng đăng nhập và xác thực

Bài thực hành 6 công cụ hỗ trợ SQA/QC (Chương 4 bài giảng: quy trình, biểu mẫu, checklist, công cụ CASE, thiết kế test case, phân tích tĩnh) áp dụng cho một chức năng của Easy!Appointments 1.6.1.

Tình huống giảng viên giao: chức năng đăng nhập chưa được kiểm tra đầy đủ các trường hợp sai mật khẩu, tài khoản bị khóa và dữ liệu đầu vào không hợp lệ.

Quy ước trong tài liệu này:

- Đường dẫn mã nguồn tính từ `src/easyappointments` (tag `1.6.1`). Lấy mã: `git clone --depth 1 --branch 1.6.1 https://github.com/alextselegidis/easyappointments.git src/easyappointments`.
- **Dự đoán từ code**: rút ra khi đọc mã, chưa chạy. Chỉ thành lỗi (BUG-xx) khi test case chạy thật cho kết quả sai.
- Cột "Kết quả thực tế" và "Trạng thái" để trống cho nhóm điền sau khi chạy trên môi trường `env/`.
- 14 test case mới TC-M7-07 đến TC-M7-20 đã được nhóm duyệt ngày 03/12/2026, Khiếu Hoàng Nam Anh phụ trách; đã thêm vào `docs/04-danh-sach-test-case.md` (tổng 59 case).

## 0. Phạm vi và phát hiện chính về "tài khoản bị khóa"

### 0.1 Phạm vi chức năng

| Thành phần | Đường dẫn / mã nguồn | Ghi chú |
| --- | --- | --- |
| Trang đăng nhập | `GET /index.php/login` → `application/controllers/Login.php:42-61`, view `application/views/pages/login.php` | Dùng cho Admin, Bác sĩ (Provider), Lễ tân (Secretary). Bệnh nhân không có tài khoản. |
| Xử lý đăng nhập | `POST /index.php/login/validate` → `Login.php:66-190` | Gửi bằng AJAX từ `assets/js/pages/login.js:41-121` |
| Kiểm tra mật khẩu | `application/libraries/Accounts.php:50-94`, `application/helpers/password_helper.php:28-93` | bcrypt cost 12, tự nâng cấp hash cũ |
| Giới hạn số lần thử | `Login.php:197-265`, hằng số `application/config/constants.php:95-96` | 5 lần / 300 giây, theo IP |
| Đăng xuất | `GET /index.php/logout` → `application/controllers/Logout.php:26-40` | |
| Quên / đặt lại mật khẩu | `application/controllers/Recovery.php:56-169` (gửi link), `:174-221` (form), `:226-…` (hoàn tất); `Accounts.php:208-307` | Token 64 ký tự hex, hạn 1 giờ |
| Xác thực REST API | `application/libraries/Api.php:65-93` | Bearer token hoặc Basic Auth (chỉ admin) |
| Phiên và cookie | `application/config/config.php:393-437`, CSRF `:451-455` | |

Test case hiện có liên quan (trong 45 case): TC-M7-01, TC-M7-02, TC-M7-03, TC-M7-04 (M7, Phượng) và TC-M8-01, TC-M8-02 (API).

### 0.2 Phát hiện: Easy!Appointments 1.6.1 không có cơ chế khóa tài khoản (dự đoán từ code)

Thứ mà đề bài gọi là "tài khoản bị khóa" **không tồn tại** trong 1.6.1 theo nghĩa khóa một tài khoản cụ thể. Hệ thống chỉ có **giới hạn tần suất đăng nhập theo địa chỉ IP**:

1. Không có cột trạng thái khóa trong cơ sở dữ liệu. Bảng `user_settings` tạo ở `application/migrations/001_specific_calendar_sync.php:323-382` chỉ có `id_users, username, password, salt, working_plan, notifications, google_*, sync_*`; các migration sau chỉ thêm `calendar_view`, `working_plan_exceptions`, `caldav_*`, `password_reset_token`, `password_reset_expires`. Bảng `users` chỉ được thêm `is_private`, `timezone`, `language`, `ldap_dn`. Không có `locked`, `is_active`, `failed_attempts`, `locked_until`.
2. `Accounts::check_login` (`Accounts.php:50-94`) chỉ so tên đăng nhập và mật khẩu, không đọc trạng thái nào khác.
3. Bộ đếm lần thử lưu trong file cache với khóa `login_attempts_<IP>` (`Login.php:207`), không gắn với tài khoản.
4. Quản trị viên không có thao tác "khóa / vô hiệu hóa" nhân viên; cách duy nhất để chặn một người đăng nhập là xóa tài khoản hoặc đổi mật khẩu.

Hành vi giới hạn theo IP đọc từ code (`Login.php:218-248`, `constants.php:95-96`):

| Lần gửi từ cùng IP (chưa có lần đúng nào) | Giá trị đọc từ cache | Kết quả dự đoán |
| --- | --- | --- |
| 1 | chưa có → lưu 1 | Được kiểm tra mật khẩu |
| 2 đến 5 | 1 đến 4 (< 5) | Được kiểm tra mật khẩu |
| 6 trở đi | ≥ 5 | HTTP 429, "Too many login attempts. Please try again in a few minutes.", **kể cả khi mật khẩu đúng** |

Hệ quả cần kiểm chứng bằng chạy thử:

- Kẻ tấn công đổi IP (hoặc dùng nhiều máy) thì không bị chặn; ngược lại mọi người dùng chung một IP (cùng mạng NAT của phòng khám) bị khóa chung.
- Bộ đếm tăng **trước** khi kiểm tra dữ liệu (`Login.php:72` chạy trước `:86`), nên cả request sai CAPTCHA hoặc sai định dạng cũng bị tính.
- Mỗi lần thử khi đang bị chặn lại ghi đè hạn 300 giây (`Login.php:235`), nên người cứ thử tiếp sẽ bị chặn kéo dài (cửa sổ trượt).
- Nếu cache lỗi, hệ thống cho qua không giới hạn (`Login.php:223-225`, `:242-245`).
- Đăng nhập đúng xóa bộ đếm (`Login.php:176`, `:253-265`).
- Basic Auth của API dùng thẳng `check_login` (`Api.php:86`), không qua bộ đếm này; chỉ có giới hạn chung 100 request / 120 giây / IP (`application/core/EA_Controller.php:93`, `application/helpers/rate_limit_helper.php:28`).

Cách dùng phát hiện này trong đồ án: test case về "tài khoản bị khóa" được viết theo **yêu cầu** (tài khoản bị khóa thì không đăng nhập được từ bất kỳ đâu, admin khóa được tài khoản), còn cột "Dự đoán từ code" ghi rằng hệ thống chỉ khóa theo IP. Nếu chạy thật cho kết quả đúng như dự đoán thì ghi BUG (thiếu chức năng, ảnh hưởng Tính chức năng – bảo mật) và đưa vào giải pháp cải tiến ở chương 5.

Lưu ý khi chạy: trong Docker, request từ trình duyệt trên máy thật có thể đều hiện cùng một IP (gateway của mạng Docker), nên bộ đếm dùng chung cho mọi tab/trình duyệt trên máy đó (dự đoán). Xóa bộ đếm giữa các test theo HD-04 ở mục 1.3.

## 1. Quy trình và hướng dẫn công việc (Procedures and Work Instructions)

### 1.1 Vai trò

| Vai trò | Người | Trách nhiệm |
| --- | --- | --- |
| Chủ chức năng M7 | Trần Yến Phượng (TC-M7-01 đến 06) | Chạy test M7 gốc, ghi lỗi |
| Phụ trách QC đăng nhập | Khiếu Hoàng Nam Anh (TC-M7-07 đến 20) | Thiết kế, chạy 14 case đăng nhập, ghi lỗi |
| Người rà soát | Phan Tấn Nhật Hoàn | Rà soát chéo test case, checklist và phiếu phân tích tĩnh |
| Trưởng nhóm QA | Khiếu Hoàng Nam Anh | Duyệt test case mới, phân loại lỗi, chốt kết quả vào báo cáo |

### 1.2 Quy trình kiểm soát chất lượng chức năng đăng nhập (QT-DN)

| Bước | Hoạt động | Đầu vào | Đầu ra | Người thực hiện | Điều kiện chuyển bước |
| --- | --- | --- | --- | --- | --- |
| B1 | Xác định yêu cầu chất lượng đăng nhập | Đề bài, mục 0 tài liệu này, mã nguồn | Danh sách yêu cầu (đúng mật khẩu, sai mật khẩu, khóa, dữ liệu vào, phiên, khôi phục) | Phụ trách QC đăng nhập | Trưởng nhóm đồng ý danh sách |
| B2 | Phân tích tĩnh mã xử lý đăng nhập | Mã 1.6.1, checklist mục 3, BM-03 | Phiếu phân tích tĩnh (mục 6) | Phụ trách QC đăng nhập + người rà soát | Mỗi phát hiện có file:dòng và test case kiểm chứng |
| B3 | Thiết kế test case hợp lệ / không hợp lệ | Yêu cầu B1, phát hiện B2 | Test case (mục 5) trên Sheet | Phụ trách QC đăng nhập | |
| B4 | Rà soát chéo test case và checklist | Test case, checklist | Ghi chú rà soát; danh sách case được duyệt | Người rà soát, trưởng nhóm | Không còn góp ý mở |
| B5 | Chuẩn bị môi trường và dữ liệu | `env/`, `env/seed.bat` | Hệ thống chạy ở http://localhost:8888, có tài khoản test | Người chạy test | Smoke test đăng nhập admin đạt (TC-M7-01) |
| B6 | Thực thi test case | Test case đã duyệt | BM-01 (nhật ký thực thi), ảnh minh chứng trong `testing/evidence/` | Chủ M7 và phụ trách QC đăng nhập | Mọi case có trạng thái |
| B7 | Ghi nhận và quản lý lỗi | Case Fail | Issue `BUG-xx` trên CASE tool (mục 4) theo BM-02 | Người chạy test | Issue đủ trường bắt buộc |
| B8 | Phân loại lỗi | Issue mới | Mức độ, ưu tiên, đặc tính ISO 9126 đã chốt | Trưởng nhóm | |
| B9 | Kiểm thử lại / hồi quy | Lỗi đã phân loại; sau mỗi lần đổi cấu hình (bật CAPTCHA, reset môi trường) | Kết quả chạy lại | Người chạy test | |
| B10 | Tổng hợp và đánh giá | BM-01, issue, checklist | BM-04; số liệu cho dashboard và bảng đánh giá chất lượng | Trưởng nhóm | |

Vì nhóm không sửa mã nguồn, vòng đời lỗi kết thúc ở "Đã xác nhận → Đề xuất cải tiến → Đóng", không có bước "Đã sửa".

### 1.3 Hướng dẫn công việc

**HD-01. Chuẩn bị môi trường cho test đăng nhập**

1. Mở thư mục `env/`, chạy `start.bat` (hoặc `docker compose up -d --build`), đợi khoảng 30 giây.
2. Mở http://localhost:8888, nếu là lần đầu thì chạy trình cài đặt và tạo admin. Ghi tên đăng nhập admin vào BM-01 (không ghi mật khẩu thật vào tài liệu nộp).
3. Chạy `env/seed.bat` để có tài khoản `bs.an`, `bs.binh` (mật khẩu `Bacsi@123`) và `letan.ha` (mật khẩu `Letan@123`).
4. Chụp màn hình trang đăng nhập làm minh chứng môi trường.

**HD-02. Chạy một test case đăng nhập**

1. Mở cửa sổ ẩn danh (Chrome Incognito) để không dùng lại phiên cũ.
2. Mở DevTools (F12) → tab Network, tích "Preserve log".
3. Làm đúng các bước trong test case.
4. Bấm vào request `validate`, ghi lại mã HTTP (200 / 400 / 429) và nội dung tab Response.
5. Chụp màn hình gồm cả thông báo trên trang và tab Network. Lưu vào `testing/evidence/` tên `TC-M7-xx_<lan-chay>.png`.
6. Ghi kết quả thực tế vào BM-01 đúng như quan sát (nguyên văn thông báo, mã HTTP). Không suy diễn.
7. Nếu kết quả khác kết quả mong đợi: trạng thái Fail và làm HD-03.

**HD-03. Ghi lỗi trên CASE tool**

1. Tìm xem lỗi đã có issue chưa (tìm theo mã test case).
2. Tạo issue mới theo mẫu "Bug report" (BM-02). Tiêu đề `BUG-xx: <mô tả ngắn>`, số xx lấy số tiếp theo trên Sheet Bug report.
3. Gắn nhãn module `M7`, mức độ, đặc tính ISO 9126; đính kèm ảnh từ HD-02.
4. Ghi số issue vào cột "Mã lỗi" của test case trên Sheet.

**HD-04. Xóa bộ đếm khóa đăng nhập giữa các test**

Bộ đếm còn 5 phút sau lần thử cuối. Chọn một trong hai cách:

- Chờ đủ 5 phút **không thử thêm** lần nào (thử thêm sẽ kéo dài thời gian chặn, xem mục 0.2).
- Hoặc xóa file cache trong container: `docker compose exec app sh -c "rm -f /var/www/html/storage/cache/login_attempts_*"` (chạy trong thư mục `env/`).

Ghi vào BM-01 là đã xóa bộ đếm trước khi chạy case. Riêng các case về khóa (TC-M7-03, TC-M7-13 đến TC-M7-15) phải bắt đầu từ bộ đếm sạch.

**HD-05. Gửi request đăng nhập bằng dòng lệnh (cho case cần IP khác hoặc cần lặp nhiều lần)**

Trang đăng nhập có CSRF nên phải lấy cookie trước. Ví dụ với `curl` (Git Bash / WSL):

```bash
BASE=http://localhost:8888/index.php
curl -s -c jar.txt "$BASE/login" > /dev/null
TOKEN=$(grep csrf_cookie jar.txt | awk '{print $7}')
curl -s -b jar.txt -c jar.txt -w "\nHTTP %{http_code}\n" \
  --data-urlencode "csrf_token=$TOKEN" \
  --data-urlencode "username=bs.an" \
  --data-urlencode "password=SaiMatKhau1" \
  "$BASE/login/validate"
```

Để có "IP khác": chạy cùng lệnh từ một container khác trong mạng Docker (thay `localhost:8888` bằng `app`), ví dụ `docker run --rm -it --network sqa-ea_default curlimages/curl sh`, hoặc từ máy thứ hai trong cùng mạng LAN truy cập `http://<IP máy chạy Docker>:8888`.

## 2. Biểu mẫu (Templates)

### BM-01. Nhật ký thực thi test case đăng nhập

Dùng trên Sheet (tab Test case) hoặc Excel. Mỗi lần chạy là một dòng.

| Mã TC | Lần chạy | Ngày giờ chạy | Người chạy | Môi trường (trình duyệt, máy) | Tài khoản dùng | Bộ đếm đã xóa? | Dữ liệu nhập | Kết quả mong đợi | Kết quả thực tế | Mã HTTP | Trạng thái (Pass / Fail / Blocked / Chưa chạy) | Mã lỗi | Minh chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-M7-xx | 1 | | | | | | | | | | Chưa chạy | | |

### BM-02. Phiếu báo lỗi (Bug report)

Dùng mẫu issue có sẵn `.github/ISSUE_TEMPLATE/bug_report.yml`, cùng cột với sheet Bug report. Với lỗi đăng nhập, ghi thêm vào phần "Điều kiện tiên quyết" và "Kết quả thực tế":

| Trường | Nội dung | Bắt buộc |
| --- | --- | --- |
| Mã lỗi | BUG-xx | Có |
| Mã test case | TC-M7-xx | Có |
| Tiêu đề | Ngắn, nêu hành vi sai | Có |
| Module | M7 Tài khoản và phân quyền | Có |
| Mức độ | Critical / Major / Minor / Trivial (định nghĩa ở kế hoạch QA/QC mục tiêu chí) | Có |
| Ưu tiên | Cao / Trung bình / Thấp | Có |
| Đặc tính ISO 9126 | Tính chức năng (bảo mật, chính xác, phù hợp) / Tính tin cậy / Tính khả dụng / Tính hiệu quả | Có |
| Môi trường | EA 1.6.1 (`env/`), trình duyệt + phiên bản, hệ điều hành | Có |
| Tài khoản và vai trò | Ví dụ `bs.an` (Provider) | Có |
| Trạng thái bộ đếm trước khi chạy | Đã xóa / số lần đã thử | Có với lỗi về khóa |
| Các bước tái hiện | Đánh số, đủ để người khác làm lại | Có |
| Kết quả mong đợi | Theo test case | Có |
| Kết quả thực tế | Nguyên văn thông báo, mã HTTP, nội dung Response | Có |
| Nguyên nhân dự đoán | file:dòng trong mã 1.6.1, ghi "dự đoán từ code" | Không |
| Đề xuất cải tiến | Gắn với lỗi này | Không |
| Minh chứng | Ảnh / video trong `testing/evidence/` | Có |
| Trạng thái lỗi | Mới / Đã xác nhận / Đề xuất cải tiến / Đóng / Không phải lỗi | Có |

### BM-03. Phiếu phát hiện phân tích tĩnh

| Mã | File:dòng | Loại (bảo mật / logic / khả năng bảo trì / thông báo) | Mô tả | Ảnh hưởng | Đặc tính ISO 9126 | Mức độ | Cách xác nhận (TC) | Đề xuất cải tiến | Trạng thái (Dự đoán / Đã xác nhận / Bác bỏ) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

### BM-04. Báo cáo tổng hợp QC chức năng đăng nhập

| Mục | Nội dung |
| --- | --- |
| Phạm vi | Đăng nhập, đăng xuất, khóa, khôi phục mật khẩu, xác thực API |
| Số test case: thiết kế / đã chạy / Pass / Fail / Blocked | |
| Số mục checklist: Đạt / Không đạt / Chưa kiểm | |
| Số lỗi theo mức độ: Critical / Major / Minor / Trivial | |
| Số phát hiện phân tích tĩnh: đã xác nhận / bác bỏ / còn dự đoán | |
| Đánh giá theo ISO 9126 | Tính chức năng (bảo mật) ...; Tính khả dụng (thông báo lỗi) ... |
| Giải pháp cải tiến đề xuất | Mỗi giải pháp gắn với BUG-xx hoặc SA-xx |
| Người lập / người duyệt / ngày | |

## 3. Checklist bảo mật đăng nhập (Checklists)

Cột "Dự đoán từ code" là kết quả đọc mã, **không phải** kết quả kiểm tra. Cột "Kết quả" (Đạt / Không đạt / Không áp dụng) để trống, điền sau khi kiểm tra thật bằng test case hoặc quan sát.

| Mã | Mục kiểm tra | Cách kiểm tra | Cơ sở trong mã 1.6.1 | Dự đoán từ code | TC liên quan | Kết quả |
| --- | --- | --- | --- | --- | --- | --- |
| **A. Mật khẩu** | | | | | | |
| CL-01 | Mật khẩu lưu dạng băm mạnh (bcrypt/argon2), không lưu rõ | Xem cột `password` bảng `ea_user_settings` qua phpMyAdmin | `password_helper.php:35` | Đạt: bcrypt cost 12 | | |
| CL-02 | Có độ dài tối thiểu | Tạo user mật khẩu 6 và 7 ký tự | `constants.php:83`, `Admins_model.php:121-129` | Đạt: tối thiểu 7 | TC-M5-02 | |
| CL-03 | Có yêu cầu độ phức tạp (chữ hoa, số, ký tự đặc biệt) | Tạo user mật khẩu `aaaaaaa` | `Admins_model.php:121-129` chỉ kiểm độ dài | Không đạt | | |
| CL-04 | Mật khẩu phân biệt hoa thường | TC-M7-08 | `password_verify` | Đạt | TC-M7-08 | |
| CL-05 | Độ dài tối đa hợp lý, xử lý biên rõ ràng | TC-M7-12 | `constants.php:84` (100); bcrypt chỉ dùng 72 byte đầu | Cần kiểm | TC-M7-12 | |
| **B. Chống dò mật khẩu, khóa tài khoản** | | | | | | |
| CL-06 | Giới hạn số lần đăng nhập sai | TC-M7-03 | `Login.php:218-248` | Đạt một phần: 5 lần / 5 phút theo IP | TC-M7-03 | |
| CL-07 | Khóa theo **tài khoản**, không chỉ theo IP | TC-M7-14 | `Login.php:207` | Không đạt | TC-M7-14 | |
| CL-08 | Admin khóa / vô hiệu hóa được tài khoản nhân viên | TC-M7-16 | Không có cột trạng thái (mục 0.2) | Không đạt | TC-M7-16 | |
| CL-09 | Thông báo rõ khi bị khóa, có thời gian mở khóa | TC-M7-03, TC-M7-13 | `Login.php:73-81` (chuỗi tiếng Anh, không nói thời gian cụ thể) | Đạt một phần | TC-M7-03 | |
| CL-10 | Giới hạn áp dụng cho mọi đường xác thực (form, API) | TC-M7-18 | `Api.php:78-90` không có bộ đếm | Không đạt | TC-M7-18 | |
| CL-11 | Có CAPTCHA có thể bật, CAPTCHA dùng một lần | TC-M7-20 | `Login.php:90-128`, `:113-114` | Đạt (khi bật) | TC-M7-20 | |
| CL-12 | Lỗi hạ tầng (cache) không làm tắt cơ chế giới hạn | Đọc mã | `Login.php:223-225`, `:242-245` | Không đạt (cho qua khi lỗi) | Không đạt (chạy 12/12/2026: thư mục cache chỉ đọc thì 7/7 lần sai không bị chặn; `testing/evidence/CL-12/`) | |
| **C. Thông báo lỗi và dữ liệu vào** | | | | | | |
| CL-13 | Sai tên đăng nhập và sai mật khẩu cho cùng thông báo | TC-M7-02 | `Login.php:168-171` | Đạt | TC-M7-02 | |
| CL-14 | Thời gian phản hồi không lộ tên đăng nhập có tồn tại | Đo cột Time trong DevTools, 10 lần mỗi loại | `Accounts.php:58-60` trả về trước bcrypt; `Login.php:166` thêm trễ ngẫu nhiên | Cần kiểm (nghi lộ qua thời gian) | | |
| CL-15 | Kiểm tra dữ liệu vào ở server, không chỉ ở trình duyệt | TC-M7-10, TC-M7-11 | `Login.php:130-150` | Đạt | TC-M7-10 | |
| CL-16 | Chống SQL injection | TC-M7-11 | Query Builder `Accounts.php:52-56` | Đạt | TC-M7-11 | |
| CL-17 | Lỗi dữ liệu vào hiển thị thân thiện, cùng kiểu với sai mật khẩu | TC-M7-09, TC-M7-10 | 400 → hộp thoại "unexpected issues" (`assets/js/app.js:17-45`) | Không đạt | TC-M7-10 | |
| CL-18 | Quy tắc tên đăng nhập lúc tạo khớp với lúc đăng nhập | TC-M7-17 | Tạo: chỉ kiểm trùng (`Admins_model.php:110-118`); đăng nhập: regex `Login.php:137` | Không đạt | TC-M7-17 | |
| **D. Phiên làm việc** | | | | | | |
| CL-19 | Đổi mã phiên sau khi đăng nhập (chống session fixation) | TC-M7-19 | `Login.php:178` | Đạt | TC-M7-19 | |
| CL-20 | Đăng xuất hủy phiên phía server | TC-M7-19 | `Logout.php:30` | Đạt | TC-M7-19 | |
| CL-21 | Cookie phiên có HttpOnly, SameSite, Secure | DevTools → Application → Cookies | `config.php:415`, `:424`, `:432-433` | Đạt một phần: Secure chỉ khi base URL là https | | |
| CL-22 | Phiên hết hạn khi không hoạt động trong thời gian hợp lý | Để trang không dùng, kiểm tra sau N giờ | `config.php:395` (1 tuần) | Không đạt (quá dài cho dữ liệu y tế) | | |
| CL-23 | Có chống CSRF ở form đăng nhập | Gửi POST không có `csrf_token` | `config.php:451` | Đạt | | |
| **E. Khôi phục mật khẩu** | | | | | | |
| CL-24 | Link đặt lại dùng một lần, có hạn | TC-M7-04 | `Accounts.php:231`, `:298-306` | Đạt (1 giờ) | TC-M7-04 | |
| CL-25 | Trang quên mật khẩu không lộ tài khoản tồn tại | Nhập username/email không có | `Recovery.php:127-165` | Đạt | | |
| CL-26 | Giới hạn số lần gửi yêu cầu quên mật khẩu | Gửi 10 lần liên tiếp | `Recovery.php` không có giới hạn riêng | Không đạt (chỉ giới hạn chung) | | |
| CL-27 | Đặt lại mật khẩu làm mất hiệu lực các phiên cũ | Đăng nhập ở trình duyệt A, đặt lại mật khẩu ở B, tải lại A | `Accounts.php:285-307` chỉ cập nhật mật khẩu | Không đạt | | |
| **F. Ghi log** | | | | | | |
| CL-28 | Ghi log đăng nhập sai / đúng kèm IP, không ghi mật khẩu | Xem `storage/logs/` trong container | `Login.php:160-163`, `:182` | Đạt (nếu log level cho phép `info`) | | |

## 4. Công cụ CASE quản lý lỗi (CASE Tools)

### 4.1 Công cụ sử dụng

| Mục đích | Công cụ | Trong bài giảng? | Ghi chú |
| --- | --- | --- | --- |
| Quản lý lỗi | GitHub Issues trên repo `nvm4nh/sqa-easyappointments` (đã có mẫu `bug_report.yml`) | Không trực tiếp; cùng loại với Bugzilla / Mantis / Jira | Nhóm chốt 03/12 (xem 4.4) |
| Quản lý cấu hình, thay đổi | Git + GitHub (tài liệu, script, test) | Có (quản lý cấu hình) | |
| Viết và quản lý test case | Google Sheets / Excel | Có | |
| Kiểm thử tự động | Selenium IDE (`testing/selenium/smoke.side` đã có TC-M7-01) | Có | Đề xuất thêm TC-M7-08, TC-M7-10 vào bộ Selenium |
| Gửi request API | Postman / curl | Không | Cần giảng viên đồng ý |
| Phân tích tĩnh tự động | PHPStan | Không | Cần giảng viên đồng ý |

### 4.2 Cấu hình GitHub Issues cho lỗi đăng nhập

Nhãn (labels):

| Nhóm | Nhãn |
| --- | --- |
| Loại | `bug`, `task`, `static-analysis` |
| Module | `M7` (và `M8` cho lỗi API) |
| Mức độ | `sev:critical`, `sev:major`, `sev:minor`, `sev:trivial` |
| Đặc tính ISO 9126 | `iso:chuc-nang`, `iso:tin-cay`, `iso:kha-dung`, `iso:hieu-qua` |
| Trạng thái | `da-xac-nhan`, `de-xuat-cai-tien`, `khong-phai-loi` |

Milestone: `QC đăng nhập` (hạn 07/12/2026, theo lịch kiểm thử lại).

Bảng dự án (GitHub Projects, dạng Board) với các cột: Mới → Đã xác nhận → Đề xuất cải tiến → Đóng. Lỗi bị bác bỏ chuyển thẳng sang Đóng với nhãn `khong-phai-loi`.

Đã tạo ngày 03/12/2026: 14 nhãn mới, milestone "QC đăng nhập" (#2) và 12 issue phân tích tĩnh #15 đến #26 (SA-01 đến SA-12, nhãn `static-analysis`, trạng thái dự đoán từ code). Bảng Board chưa tạo.

Lệnh tạo nhãn đã dùng (ví dụ):

```bash
gh label create M7 --color 1d76db -R nvm4nh/sqa-easyappointments
gh label create static-analysis --color 5319e7 -R nvm4nh/sqa-easyappointments
gh label create sev:major --color d93f0b -R nvm4nh/sqa-easyappointments
# ... tương tự cho các nhãn còn lại
```

### 4.3 Vòng đời một lỗi đăng nhập

1. Người chạy test thấy case Fail → tạo issue theo BM-02, nhãn `bug`, `M7`, cột Mới.
2. Trưởng nhóm tái hiện, gắn mức độ và đặc tính ISO 9126 → cột Đã xác nhận (hoặc Đóng + `khong-phai-loi`).
3. Ghi nguyên nhân dự đoán (file:dòng) và giải pháp cải tiến → cột Đề xuất cải tiến.
4. Chốt vào báo cáo chương 4–5 → Đóng.

Phát hiện phân tích tĩnh (SA-xx) được tạo issue nhãn `static-analysis`; nếu test case xác nhận thì liên kết sang BUG-xx tương ứng.

Minh chứng cho báo cáo: ảnh chụp danh sách issue lọc theo `M7`, ảnh một issue đầy đủ trường, ảnh bảng Board.

### 4.4 Quyết định

Ngày 03/12/2026 nhóm chốt dùng GitHub Issues thay cho Jira (đã ghi trong nhật ký quyết định): mẫu Bug report có sẵn, minh chứng liên kết thẳng tới repo. Trong báo cáo ghi là công cụ cùng loại Bugzilla / Mantis / Jira của bài giảng.

## 5. Test case (Test Cases)

### 5.1 Test case đã có trong danh sách 45

| Mã | Tiêu đề | Loại | Nội dung chính |
| --- | --- | --- | --- |
| TC-M7-01 | Đăng nhập đúng tài khoản admin | Hợp lệ | Vào được Calendar |
| TC-M7-02 | Thông báo đăng nhập sai không tiết lộ tài khoản có tồn tại | Không hợp lệ | Sai mật khẩu và sai tên cho cùng thông báo |
| TC-M7-03 | Khóa tạm sau 5 lần đăng nhập sai | Không hợp lệ (khóa) | Lần thứ 6 bị từ chối kể cả mật khẩu đúng |
| TC-M7-04 | Quên mật khẩu: link đặt lại chỉ dùng được một lần | Hợp lệ / không hợp lệ | |

Bản đầy đủ của 4 case này ở Sheet. Phần dưới **không thay đổi** chúng.

### 5.2 Test case bổ sung (đã duyệt 03/12/2026)

Phụ trách: Khiếu Hoàng Nam Anh. Dữ liệu dùng tài khoản của `env/seed.bat`. Trước mỗi case: cửa sổ ẩn danh mới, bộ đếm sạch (HD-04).

| Mã | Tiêu đề | Loại | KT | Tiền điều kiện | Bước và dữ liệu | Kết quả mong đợi | Dự đoán từ code | Kết quả thực tế | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-M7-07 | Đăng nhập đúng bằng tài khoản bác sĩ và lễ tân | Hợp lệ | EP | Đã seed | 1. Đăng nhập `bs.an` / `Bacsi@123`. 2. Đăng xuất. 3. Đăng nhập `letan.ha` / `Letan@123` | Cả hai vào được Calendar, menu đúng vai trò | Như mong đợi | | Chưa chạy |
| TC-M7-08 | Mật khẩu đúng nhưng sai chữ hoa / thường | Không hợp lệ | EP | | Đăng nhập `bs.an` / `bacsi@123` | Từ chối, hiện "Login failed, please enter the correct credentials and try again.", không vào hệ thống | Như mong đợi (`password_verify`) | | Chưa chạy |
| TC-M7-09 | Bỏ trống tên đăng nhập hoặc mật khẩu | Không hợp lệ | EP | | a) Trống tên, mật khẩu bất kỳ. b) Tên `bs.an`, trống mật khẩu. c) Cả hai chỉ có dấu cách | Không đăng nhập; báo rõ trường nào thiếu | a, b: trình duyệt chặn do `required` (`login.php:24`, `:37`). c: gửi lên server, nghi trả 400 "Invalid credentials..." trong hộp thoại lỗi (`Login.php:137`) | | Chưa chạy |
| TC-M7-10 | Tên đăng nhập chứa ký tự không cho phép | Không hợp lệ | EP, EG | | Mật khẩu bất kỳ, lần lượt tên: `bs an`, `nguyễn`, `<script>alert(1)</script>`, chuỗi 256 ký tự `a` | Từ chối, cùng kiểu thông báo với sai mật khẩu, không chạy script, không lỗi hệ thống | Bị chặn bởi regex `Login.php:137` nhưng trả HTTP 400 và hiện hộp thoại "unexpected issues" thay cho thông báo đăng nhập sai (`app.js:17-45`) → nghi lỗi Tính khả dụng | | Chưa chạy |
| TC-M7-11 | Chuỗi SQL injection ở ô mật khẩu | Không hợp lệ | EG | | Tên `admin` (tên admin thật), mật khẩu `' OR '1'='1' -- ` | Từ chối như sai mật khẩu, không lỗi SQL | Như mong đợi (Query Builder, mật khẩu chỉ so bằng `password_verify`) | | Chưa chạy |
| TC-M7-12 | Mật khẩu dài 100 và 101 ký tự | Biên | BVA | Admin tạo user test `test.dai` có mật khẩu đúng 100 ký tự | a) Đăng nhập mật khẩu 100 ký tự đúng. b) Nhập 101 ký tự (thêm 1 ký tự) | a) Vào được. b) Từ chối, thông báo đăng nhập sai | b) trả 400 trong hộp thoại lỗi (`Login.php:148-150`) | | Chưa chạy |
| TC-M7-13 | Thời gian khóa và cửa sổ trượt | Không hợp lệ (khóa) | ST, BVA | Bộ đếm sạch | 1. Sai mật khẩu 5 lần (`bs.an`). 2. Lần 6 mật khẩu đúng → ghi kết quả. 3. Chờ 4 phút, thử đúng mật khẩu. 4. Chờ tiếp 5 phút không thử, thử đúng mật khẩu | Bước 2: bị chặn, thông báo có thời gian chờ. Bước 3: còn chặn. Bước 4: đăng nhập được | Bước 3 làm hạn chặn tính lại 5 phút từ lúc đó (`Login.php:235`); thông báo tiếng Anh, không nêu thời gian, hiện trong hộp thoại lỗi (429) | | Chưa chạy |
| TC-M7-14 | Tài khoản bị khóa thì không đăng nhập được từ máy / IP khác | Không hợp lệ (khóa) | EG | Bộ đếm sạch; có IP thứ hai (HD-05) | 1. Từ máy A sai mật khẩu `bs.an` 5 lần. 2. Từ IP B đăng nhập `bs.an` mật khẩu đúng | Bước 2 bị từ chối vì tài khoản đang khóa | Bước 2 đăng nhập được vì khóa theo IP (`Login.php:207`) → nghi BUG thiếu khóa theo tài khoản | | Chưa chạy |
| TC-M7-15 | Đăng nhập đúng xóa bộ đếm lần sai | Hợp lệ | DT | Bộ đếm sạch | 1. Sai 4 lần, đúng lần 5. 2. Đăng xuất. 3. Sai 4 lần, đúng lần 5 | Cả hai lần đúng đều vào được | Như mong đợi (`Login.php:176`) | | Chưa chạy |
| TC-M7-16 | Admin khóa / vô hiệu hóa tài khoản nhân viên | Không hợp lệ (khóa) | UC | Đăng nhập admin | 1. Vào Users → Providers, mở `bs.binh`. 2. Tìm tùy chọn khóa / vô hiệu hóa. 3. Nếu có: khóa rồi đăng nhập `bs.binh` | Có tùy chọn khóa; tài khoản bị khóa không đăng nhập được và nhận thông báo "tài khoản bị khóa" | Không có tùy chọn nào (mục 0.2) → nghi BUG thiếu chức năng | | Chưa chạy |
| TC-M7-17 | Tạo tài khoản có tên đăng nhập chứa dấu cách / tiếng Việt rồi đăng nhập | Không hợp lệ | EG | Đăng nhập admin | 1. Tạo Secretary tên đăng nhập `le tan`, mật khẩu `Letan@123`. 2. Đăng xuất, đăng nhập bằng tài khoản đó | Hoặc bước 1 bị từ chối với thông báo rõ, hoặc bước 2 đăng nhập được | Bước 1 lưu được (`Secretaries_model.php:140`, chỉ kiểm trùng), bước 2 bị chặn (`Login.php:137`) → nghi BUG | | Chưa chạy |
| TC-M7-18 | Thử sai mật khẩu nhiều lần qua API Basic Auth | Không hợp lệ (khóa) | EG | Bộ đếm sạch | 1. Gọi `GET /index.php/api/v1/services` Basic Auth admin với mật khẩu sai 10 lần. 2. Lần 11 mật khẩu đúng. 3. Thử đăng nhập web bằng mật khẩu đúng | Lần 6 trở đi qua API bị chặn như form web | Lần 1–10 trả 401, lần 11 trả 200; không bị chặn (`Api.php:78-90`) → nghi BUG. Gọi API bằng Postman cần giảng viên đồng ý; có thể dùng curl | | Chưa chạy |
| TC-M7-19 | Mã phiên đổi sau đăng nhập và hết hiệu lực sau đăng xuất | Hợp lệ | ST | | 1. Mở trang login, ghi giá trị cookie `ea_session` (DevTools → Application). 2. Đăng nhập, ghi lại giá trị. 3. Đăng xuất. 4. Đặt lại cookie bằng giá trị ở bước 2, mở `/index.php/calendar` | Bước 2 giá trị khác bước 1. Bước 4 bị chuyển về trang đăng nhập | Như mong đợi (`Login.php:178`, `Logout.php:30`) | | Chưa chạy |
| TC-M7-20 | CAPTCHA sai và CAPTCHA dùng lại | Không hợp lệ | EP | Admin bật "Require CAPTCHA" ở Settings → Booking (cài đặt này áp dụng cả trang đặt lịch và trang đăng nhập; tắt lại sau khi test) | 1. Đăng nhập đúng tài khoản, CAPTCHA sai. 2. Nhập đúng CAPTCHA, gửi; dùng DevTools gửi lại đúng request đó lần nữa | Bước 1 từ chối, báo CAPTCHA sai. Bước 2 lần gửi lại bị từ chối | Như mong đợi (`Login.php:113-126`); lưu ý mỗi lần gửi đều tăng bộ đếm khóa | | Chưa chạy |

Tổng hợp: 14 case bổ sung, 3 hợp lệ (TC-M7-07, -15, -19), 11 không hợp lệ hoặc biên, trong đó 4 case về khóa (TC-M7-13, -14, -16, -18) và 5 case dữ liệu vào không hợp lệ (TC-M7-09, -10, -11, -12, -17). Tổng số test case của đồ án thành 59; Nam Anh 29, Hoàn 15, Phượng 15.

## 6. Phân tích tĩnh mã xử lý đăng nhập (Static Analysis)

### 6.1 Phạm vi và phương pháp

Phạm vi: `Login.php`, `Recovery.php`, `Logout.php`, `Accounts.php`, `Api.php` (hàm `auth`), `password_helper.php`, `Ldap_client.php` (hàm `check_login`), `config.php` (phiên, cookie, CSRF), `assets/js/pages/login.js`.

Phương pháp:

1. **Rà soát mã thủ công** theo checklist mục 3 (kiểm tra, đánh giá ngang hàng như bài giảng Chương 2–3). Đây là phần chính, đã làm ở mục 6.3.
2. **Công cụ tự động** (tùy chọn, PHPStan cần giảng viên đồng ý). Lệnh chạy bằng Docker, không cần cài PHP:

```bat
cd sqa-easyappointments
docker run --rm -v "%cd%\src\easyappointments:/app" -w /app ghcr.io/phpstan/phpstan analyse --level 5 --no-progress --error-format=table application/controllers/Login.php application/controllers/Recovery.php application/controllers/Logout.php application/libraries/Accounts.php application/libraries/Api.php application/helpers/password_helper.php > testing/evidence/phpstan-dang-nhap.txt
```

   CodeIgniter 3 gán thuộc tính động (`$this->load`, `$this->session`), nên PHPStan sẽ báo nhiều lỗi "undefined property" không phải lỗi thật; khi đưa vào báo cáo, phân loại từng dòng thành lỗi thật / cảnh báo giả. Chưa chạy.

### 6.2 Số đo mã (đếm thủ công từ mã nguồn)

| Hàm | Dòng | Số dòng | Độ phức tạp chu trình (ước lượng đếm tay) | Ghi chú |
| --- | --- | --- | --- | --- |
| `Login::validate` | `Login.php:66-190` | 125 | khoảng 16 | Gộp kiểm tra giới hạn, CAPTCHA, ALTCHA, kiểm tra dữ liệu, xác thực, tạo phiên trong một hàm |
| `Login::apply_login_rate_limit` | `Login.php:218-248` | 31 | khoảng 5 | |
| `Accounts::check_login` | `Accounts.php:50-94` | 45 | khoảng 5 | |
| `Recovery::perform` | `Recovery.php:56-169` | 114 | khoảng 14 | Khối CAPTCHA/ALTCHA giống `Login.php:90-128` |

Độ phức tạp tính bằng 1 + số điểm rẽ nhánh (`if`, `||`, `catch`). Đây là ước lượng đếm tay, nếu dùng công cụ đo (ví dụ phpmetrics, cần giảng viên đồng ý) thì ghi số đo của công cụ.

### 6.3 Các phát hiện (dự đoán từ code, theo BM-03)

| Mã | File:dòng | Loại | Mô tả | Ảnh hưởng | ISO 9126 | Mức độ đề xuất | Xác nhận bằng | Đề xuất cải tiến |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SA-01 | `Login.php:197-208`, `:218-248`; `migrations/001_specific_calendar_sync.php:323-382` | Bảo mật | Không có khóa tài khoản; chỉ giới hạn theo IP; không có trạng thái khóa trong CSDL; admin không khóa được tài khoản | Dò mật khẩu phân tán qua nhiều IP không bị chặn; không vô hiệu hóa được nhân viên nghỉ việc mà không xóa | Tính chức năng (an toàn / bảo mật) | Major | TC-M7-14, TC-M7-16 | Thêm cột `failed_attempts`, `locked_until`, `is_active` vào `user_settings`; khóa theo cặp (tài khoản, IP); thêm nút khóa / mở khóa trong Users |
| SA-02 | `Login.php:72` trước `:86`; `:235` | Logic | Bộ đếm tăng trước khi kiểm tra dữ liệu, tính cả request lỗi CAPTCHA; mỗi lần thử khi bị chặn đặt lại hạn 300 giây | Người dùng thật bị chặn kéo dài nếu thử tiếp; dễ tự khóa | Tính khả dụng; Tính tin cậy | Minor | TC-M7-13 | Chỉ đếm lần sai mật khẩu; không gia hạn khi đang bị chặn; thông báo thời gian còn lại |
| SA-03 | `Login.php:223-225`, `:242-245` | Bảo mật | Cache lỗi hoặc không ghi được thì bỏ qua giới hạn (fail-open) | Mất cơ chế chống dò mật khẩu mà không ai biết | Tính tin cậy | Minor | Không tái hiện được bằng giao diện; ghi là rủi ro | Fail-closed hoặc cảnh báo admin khi cache lỗi |
| SA-04 | `Api.php:78-90`; `EA_Controller.php:93`; `rate_limit_helper.php:28` | Bảo mật | Basic Auth API không qua giới hạn đăng nhập; chỉ có giới hạn chung 100 request / 120 giây / IP, tức khoảng 3.000 lần thử / giờ so với khoảng 60 lần / giờ qua form | Dò mật khẩu admin qua API | Tính chức năng (bảo mật) | Major | TC-M7-18 | Dùng chung bộ đếm đăng nhập cho API; khuyến nghị chỉ dùng Bearer token |
| SA-05 | `Accounts.php:58-60`; `password_helper.php:35`; `Login.php:166` | Bảo mật | Tên không tồn tại trả về ngay, tên tồn tại phải chạy bcrypt cost 12; độ trễ ngẫu nhiên 100–300 ms cộng cho cả hai nên chênh lệch vẫn còn | Có thể dò tên đăng nhập bằng thời gian phản hồi dù thông báo giống nhau | Tính chức năng (bảo mật) | Minor | CL-14 (đo thời gian 10 lần mỗi loại) | Băm một mật khẩu giả khi tên không tồn tại để thời gian bằng nhau |
| SA-06 | Tạo: `Admins_model.php:110-118`, `Providers_model.php:137`, `Secretaries_model.php:140`; đăng nhập: `Login.php:137`; khôi phục: `Recovery.php:112` | Logic | Tạo tài khoản không kiểm định dạng tên, nhưng đăng nhập và khôi phục chỉ nhận `[a-zA-Z0-9_@.-]` | Tài khoản tạo được nhưng không bao giờ đăng nhập hay khôi phục được | Tính chức năng (phù hợp) | Major | TC-M7-17 | Dùng chung một hàm kiểm tra tên đăng nhập ở model và controller |
| SA-07 | `Login.php:78`, `:133`, `:144`, `:148-150`; `assets/js/pages/login.js:116-119`; `assets/js/app.js:17-45`; `http_helper.php:186-188` | Thông báo | Ba kiểu phản hồi khác nhau: sai mật khẩu → dòng báo đỏ trên form; dữ liệu sai định dạng → HTTP 400 → hộp thoại "unexpected issues"; bị chặn → HTTP 429 → cũng hộp thoại đó, chuỗi tiếng Anh cứng không dịch | Người dùng tưởng hệ thống lỗi; không thống nhất | Tính khả dụng (dễ hiểu) | Minor | TC-M7-09, TC-M7-10, TC-M7-13 | Trả về `success: false` cùng một định dạng; đưa chuỗi vào file ngôn ngữ |
| SA-08 | `constants.php:83-84`; `Admins_model.php:121-129`; `password_helper.php:35` | Bảo mật | Chính sách mật khẩu chỉ có độ dài ≥ 7, không yêu cầu độ phức tạp; cho tối đa 100 ký tự nhưng bcrypt chỉ dùng 72 byte đầu | Mật khẩu yếu được chấp nhận | Tính chức năng (bảo mật) | Minor | CL-03, TC-M5-02 | Tối thiểu 8–12 ký tự, kiểm tra mật khẩu phổ biến; giới hạn 72 byte hoặc băm trước |
| SA-09 | `config.php:395`, `:432-433` | Bảo mật | Phiên sống 1 tuần, không có thời gian chờ khi không hoạt động; cookie chỉ có Secure khi base URL là https | Máy dùng chung ở quầy lễ tân để lộ phiên | Tính chức năng (bảo mật) | Minor | CL-21, CL-22 | Thời gian chờ không hoạt động 30–60 phút cho nhân viên; bắt buộc HTTPS khi triển khai thật |
| SA-10 | `Logout.php:26-30` | Bảo mật | Đăng xuất bằng GET, không kiểm CSRF | Trang khác có thể ép đăng xuất (ảnh hưởng thấp) | Tính chức năng (bảo mật) | Trivial | Đọc mã | Đăng xuất bằng POST có CSRF token |
| SA-11 | `Accounts.php:285-307`; `Recovery.php:56-169` | Bảo mật | Đặt lại mật khẩu không hủy các phiên đang mở; trang quên mật khẩu không có giới hạn riêng | Kẻ đã chiếm phiên vẫn dùng được sau khi nạn nhân đổi mật khẩu; có thể gửi hàng loạt email đặt lại | Tính chức năng (bảo mật) | Minor | CL-26, CL-27 | Hủy phiên khi đổi mật khẩu; giới hạn yêu cầu khôi phục theo tài khoản và IP |
| SA-12 | `Login.php:66-190`; `Login.php:90-128` ≈ `Recovery.php:68-103` ≈ `Recovery.php:236-271` | Khả năng bảo trì | Hàm `validate` dài 125 dòng, độ phức tạp khoảng 16; khối CAPTCHA/ALTCHA lặp gần nguyên văn 3 lần | Sửa một chỗ dễ quên chỗ khác | Tính bảo trì (ngoài 4 đặc tính đánh giá chính) | Trivial | Đọc mã | Tách hàm `verify_captcha()` dùng chung |

### 6.4 Điểm tốt ghi nhận được (dự đoán từ code)

- Mật khẩu băm bcrypt cost 12, tự nâng cấp hash SHA-256 cũ khi đăng nhập (`password_helper.php:35`, `Accounts.php:71-78`).
- Truy vấn dùng Query Builder, không ghép chuỗi SQL (`Accounts.php:52-56`).
- Cùng một thông báo cho sai tên và sai mật khẩu (`Login.php:168-171`); trang quên mật khẩu luôn trả thành công (`Recovery.php:127-165`).
- Đổi mã phiên sau đăng nhập (`Login.php:178`); cookie HttpOnly, SameSite=Lax (`config.php:415`, `:424`); CSRF bật (`config.php:451`).
- CAPTCHA chỉ dùng được một lần (`Login.php:113-114`).
- Token đặt lại mật khẩu ngẫu nhiên 32 byte, lưu dạng SHA-256, hạn 1 giờ, xóa sau khi dùng; link dựng từ base URL cấu hình, không từ header Host (`Accounts.php:225-231`, `:298-306`; `Recovery.php:136`).
- So sánh API token bằng `hash_equals` (`Api.php:73`).

## 7. Gợi ý đưa vào báo cáo

- Chương 3 (thiết kế): mục 1 (quy trình), mục 2 (biểu mẫu), mục 3 (checklist), mục 5 (test case).
- Chương 4 (thực hiện, kết quả): kết quả chạy test case và checklist, issue trên CASE tool, kết quả phân tích tĩnh đã xác nhận / bác bỏ.
- Chương 5 (giải pháp cải tiến): chỉ đưa giải pháp của SA-xx nào đã được test case xác nhận thành BUG-xx, hoặc ghi rõ là rủi ro đọc từ code.
