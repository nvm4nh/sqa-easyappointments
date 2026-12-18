# Chương 4: THỰC THI KIỂM SOÁT CHẤT LƯỢNG, QUẢN LÝ LỖI VÀ KIỂM THỬ TỰ ĐỘNG

Chương 4 trình bày toàn bộ quá trình kiểm soát chất lượng đã triển khai trên hệ thống: quy trình thực thi 6 bước có hậu kiểm độc lập, kết quả chi tiết của 59 test case trên 9 module, quản lý vòng đời 16 lỗi bằng GitHub Issues, tình huống vận dụng trọn vẹn 6 công cụ SQA cho chức năng đăng nhập (đồng bộ trạng thái xác nhận thực nghiệm **`11/12`** phát hiện phân tích tĩnh), tự động hóa hồi quy bằng Selenium IDE (làm rõ sự khác biệt phạm vi assertion giữa `SMK-M1-05` và `TC-M1-05-Full`) và hệ thống ma trận truy vết hai chiều.

## 4.1 Quy trình kiểm soát chất lượng và hậu kiểm đã áp dụng

Trên mỗi module, nhóm vận hành quy trình 6 bước chuẩn hóa: *(1) Thiết kế test case* theo 6 kỹ thuật hộp đen (mục 1.2.5); *(2) Rà soát ngang hàng (Peer Review)* ngày `03/12` (mỗi thành viên kiểm tra chéo 15 case của thành viên khác về độ phủ biên, dữ liệu vào và tính khả kiểm của kết quả mong đợi); *(3) Khởi tạo môi trường sạch* và nạp dữ liệu mẫu bằng `env/seed/seed-data.php`; *(4) Thực thi và ghi bằng chứng nguyên văn* (`TC-Mx-yy_n.png`, mã HTTP, payload phản hồi và trạng thái bản ghi MySQL); *(5) Lập phiếu báo lỗi chuẩn `BM-02`* trên GitHub Issues cho mọi kết quả lệch đặc tả; *(6) Hậu kiểm chéo, phân loại mức độ và tái hiện độc lập* trên bản cài mới hoàn toàn.

Trong đợt chạy chính thức trên `Baseline 1` (`04–05/12/2026`), để khắc phục rủi ro Docker dev lỗi trên máy thành viên và thu thập chính xác mã HTTP/log từng bước, các thao tác trình duyệt được thực thi tập trung trên Docker máy trưởng nhóm (kết hợp thao tác thủ công cho CAPTCHA và phiên Chromium ẩn danh tách rời cho từng test case). Tuân thủ cơ chế kiểm toán quy trình `NC-03` (mục 3.8), Nhật Hoàn trực tiếp hậu kiểm toàn bộ log/ảnh của `M3–M5` và tự động hóa lại bằng `quan-tri.side` (`12/12`), còn Yến Phượng hậu kiểm `M6, M8` và chạy lại độc lập các kịch bản API lỗi ngày `09/12`.

## 4.2 Bộ test case

Bộ kiểm thử chính thức (`Baseline BL-0.1`) gồm **59 test case**: 45 test case thiết kế đợt đầu (`02/12`, 15 case/thành viên) và 14 test case bảo mật đăng nhập (`TC-M7-07..20`) bổ sung ngày `03/12` từ kết quả phân tích tĩnh mã nguồn (`CR-02`). Phân bố chi tiết theo đặc tính chất lượng và kỹ thuật thiết kế được tổng hợp tại Bảng 4.1 (danh mục đầy đủ 59 case tại Phụ lục A).

Bảng 4.1. Phân bố 59 test case theo đặc tính ISO 9126 và kỹ thuật thiết kế

| Phân nhóm theo đặc tính chất lượng | Số TC | Phân nhóm theo kỹ thuật thiết kế | Số TC |
| --- | --- | --- | --- |
| Tính chức năng – Phù hợp (*Suitability*) | 11 | Phân vùng tương đương (`EP`) | 21 |
| Tính chức năng – Chính xác (*Accuracy*) | 20 | Phân tích giá trị biên (`BVA`) | 12 |
| Tính chức năng – Bảo mật (*Security*) | 19 | Đoán lỗi từ kinh nghiệm & đọc mã (`EG`) | 13 |
| *(Cộng nhóm Tính chức năng – mẫu số của `F1`)* | *(50)* | Chuyển trạng thái (`ST`) | 6 |
| Tính tin cậy – Hoàn thiện (`3`) & Chịu lỗi (`2`) | 5 | Ca sử dụng đầu – cuối (`UC`) | 5 |
| Tính khả dụng – Dễ hiểu (`1`) & Dễ vận hành (`3`) | 4 | Bảng quyết định (`DT`) | 2 |
| **Tổng cộng** | **59** | **Tổng cộng** | **59** |

## 4.3 Kết quả thực thi tổng hợp trên Baseline 1

Trên `Baseline 1`, cả **59/59 test case** đã được thực thi với kết quả chung **44 Đạt, 15 Không đạt, 0 Bị chặn (`74,6%`)**; trong đó riêng nhóm 50 test case Tính chức năng đạt **`39/50 = 78,0%`** (`F1`). Dashboard trực quan hóa phân bố kết quả theo 9 module và cơ cấu 16 lỗi theo mức độ nghiêm trọng được xuất tự động từ dữ liệu gốc tại Hình 4.1.

![](../../testing/evidence/dashboard/dashboard-ket-qua.png){width=13.5cm}

Hình 4.1. Dashboard kết quả kiểm thử Baseline 1: phân bố test case theo module và 16 lỗi theo mức độ (testing/evidence/dashboard/dashboard-ket-qua.png)

## 4.4 Kết quả M1 Đặt lịch online, M2 Đổi/hủy lịch, M9 Cài đặt đặt lịch

**Phụ trách:** Khiếu Hoàng Nam Anh · **Kết quả Baseline 1:** `15` case (`11` Đạt, `4` Không đạt), phát hiện `4` lỗi (`BUG-05, BUG-06, BUG-07, BUG-14`) như Bảng 4.2.

Bảng 4.2. Kết quả thực thi kiểm thử các module M1, M2 và M9 trên Baseline 1

| Mã TC | Nội dung kiểm thử | Kết quả thực tế tóm tắt trên Baseline 1 | Trạng thái | Mã lỗi |
| --- | --- | --- | --- | --- |
| `TC-M1-01` | Đặt lịch hợp lệ đi hết 4 bước | Đặt Khám tổng quát BS. An `07/12 09:00` thành công; Mailpit nhận 4 email; Calendar hiện đúng | Đạt | — |
| `TC-M1-02` | Khung giờ loại trừ nghỉ trưa & tan ca | Hiện đúng 30 khung (`08:00–11:30`, `13:00–16:30`), ẩn `11:45`, `12:00–12:45` và `16:45` | Đạt | — |
| `TC-M1-03` | Ngày bác sĩ không làm việc | Thứ 7, CN bị khóa với BS. An; BS. Bình chỉ khóa CN đúng cấu hình | Đạt | — |
| `TC-M1-04` | Khung giờ đã đặt bị ẩn với người sau | Lịch `09:00–09:30` làm ẩn chính xác 3 khung giao nhau `08:45, 09:00, 09:15` | Đạt | — |
| `TC-M1-05` | Bỏ trống SĐT bắt buộc ở bước 3 | Chặn sang bước 4 và tô viền đỏ `#phone-number`, nhưng **`0` phần tử `#form-message`**, không có dòng báo lỗi | **Không đạt** | `BUG-05` |
| `TC-M1-06` | Hai người giữ cùng khung, bấm tuần tự | Người đầu `HTTP 200`; người bấm sau bị từ chối (`HTTP 500`), CSDL chỉ lưu 1 lịch | Đạt *(lưu ý mã 500)* | — |
| `TC-M1-07` | Cùng BN đặt 2 lịch chồng giờ 1 phần | Chặn lịch bao trọn, nhưng lịch `10:45–11:05` chồng 15 phút với `10:30–11:00` vẫn lọt (`HTTP 200`) | **Không đạt** | `BUG-06` |
| `TC-M2-01` | Đổi lịch khám qua liên kết email | Đổi `09:00 → 14:00` giữ nguyên `id`, mở lại khung cũ, gửi email cập nhật | Đạt | — |
| `TC-M2-02` | Hủy lịch khám có nhập lý do | Báo hủy thành công, xóa bản ghi lịch trong CSDL, gửi email kèm lý do hủy | Đạt | — |
| `TC-M2-03` | Hủy lịch bỏ trống / chỉ nhập dấu cách | Để trống: chỉ tô đỏ không báo chữ; nhập 3 dấu cách `'   '`: **vẫn xóa thành công lịch hẹn** | **Không đạt** | `BUG-07` |
| `TC-M2-04` | Chặn đổi/hủy khi còn `< 30 phút` | Mở link lúc còn 25 phút thì chặn đúng; nhưng mở sẵn lúc 35 phút, đợi còn 24 phút bấm hủy vẫn xóa lịch | **Không đạt** | `BUG-14` |
| `TC-M9-01` | Khung sớm nhất cách hiện tại `≥ 30 phút` | Mở lúc `21:30:00`: ẩn khung `22:00`, khung đầu tiên là `22:15` đúng biên | Đạt | — |
| `TC-M9-02` | Giới hạn số ngày đặt lịch xa nhất | Đặt giới hạn `7, 6, 0` ngày: khóa chính xác các ngày vượt biên trên lịch chọn | Đạt | — |
| `TC-M9-03` | Tắt cổng đặt lịch công khai | Cổng đặt/đổi lịch khóa hoàn toàn; tab mở sẵn gửi POST nhận `HTTP 403` | Đạt | — |
| `TC-M9-04` | Tổ hợp trường hiển thị và bắt buộc | Bật bắt buộc Ghi chú, tắt bắt buộc SĐT, ẩn Địa chỉ: form áp dụng đúng bảng quyết định | Đạt | — |

**Nhận xét:** Các thuật toán tính khung giờ trống và tham số cấu hình M9 hoạt động chính xác ngay tại điểm biên. Cả 4 lỗi phát hiện ở M1, M2 đều xuất phát từ việc kiểm tra thiếu chiều sâu ở phía máy chủ: chỉ kiểm bao trọn mà quên giao nhau một phần (`BUG-06`), chỉ kiểm lúc tải trang mà quên kiểm lúc gửi POST hủy (`BUG-14`), không `trim()` chuỗi khoảng trắng (`BUG-07`) và gọi vùng `#form-message` bị thiếu trong file View (`BUG-05`).

## 4.5 Kết quả M3 Quản lý lịch hẹn, M4 Loại khám, M5 Bác sĩ và giờ làm việc

**Phụ trách:** Phan Tấn Nhật Hoàn (chạy tập trung `05/12`, Hoàn hậu kiểm độc lập và tự động hóa hồi quy `12/12`) · **Kết quả Baseline 1:** `15/15` case Đạt (`100%`), `0` lỗi như Bảng 4.3.

Bảng 4.3. Kết quả thực thi kiểm thử các module quản trị M3, M4 và M5 trên Baseline 1

| Mã TC | Nội dung kiểm thử | Kết quả thực tế tóm tắt trên Baseline 1 | Trạng thái |
| --- | --- | --- | --- |
| `TC-M3-01` | Admin tạo lịch hẹn từ Calendar | Tạo lịch `07/12 15:00–15:30` cho `bn2` (`id=8`), cổng công khai ẩn khung tương ứng, gửi đủ email | Đạt |
| `TC-M3-02` | Admin tạo lịch trùng giờ cùng bác sĩ | Cảnh báo hộp thoại `"Scheduling Conflict"` trước khi lưu; bấm Cancel không ghi CSDL | Đạt |
| `TC-M3-03` | Sửa khung giờ lịch hẹn trên Calendar | Dời lịch `id=8` sang `16:00–16:30`, giải phóng khung `15:00` trên trang công khai, gửi email | Đạt |
| `TC-M3-04` | Biên thời lượng lịch hẹn `4 / 5 phút` | `0` và `4 phút` bị chặn `HTTP 400` (`< 5 minutes`); đúng `5 phút` lưu thành công | Đạt |
| `TC-M3-05` | Khóa giờ bận (*Unavailability*) bác sĩ | Giờ bận `14:00–15:00` làm ẩn toàn bộ các khung giao nhau trên cổng đặt lịch công khai | Đạt |
| `TC-M4-01` | Thêm loại khám mới & gán bác sĩ | Tạo `"Khám da liễu"` `20 phút`, `180.000đ`, hiển thị đúng 30 khung giờ cho BS. An | Đạt |
| `TC-M4-02` | Biên thời lượng loại khám `4 / 5 phút` | `0` và `4 phút` báo `"Invalid duration."`; `5 phút` lưu thành công | Đạt |
| `TC-M4-03` | Biên đơn giá loại khám `-1 / 0` | Giá `-1` bị chặn `"Invalid price."`; giá `0` lưu hợp lệ và ẩn nhãn giá trên cổng đặt lịch | Đạt |
| `TC-M4-04` | Sĩ số khám nhóm tối đa `5 người` | Đặt đủ 5 bệnh nhân (`id=12..16`) khung `09:00` tự động đóng với người thứ 6 | Đạt |
| `TC-M4-05` | Chống Stored XSS ở tên/mô tả loại khám | Chuỗi `<img src=x onerror=alert(1)>` và `<script>` bị escape hiển thị dạng văn bản thuần ở mọi trang | Đạt |
| `TC-M5-01` | Kiểm tra định dạng email bác sĩ | Email rỗng hoặc `bs.chau@` bị từ chối rõ ràng; email chuẩn lưu thành công | Đạt |
| `TC-M5-02` | Biên độ dài mật khẩu bác sĩ `6 / 7` ký tự | `6` ký tự bị chặn (`at least 7 characters`); `7` ký tự lưu được; lệch xác nhận mật khẩu bị chặn | Đạt |
| `TC-M5-03` | Từ chối trùng username / email bác sĩ | Trùng `bs.an` hoặc `bs.an@test.local` đều bị máy chủ chặn với `HTTP 400` | Đạt |
| `TC-M5-04` | Ngày ngoại lệ nghỉ / làm thêm Thứ 7 | Ngoại lệ nghỉ khóa trọn ngày `09/12`; ngoại lệ làm Thứ 7 `08:00–10:00` mở đúng 7 khung | Đạt |
| `TC-M5-05` | Kỳ nghỉ lễ chung (*Blocked Period*) | Khóa ngày `11/12` chặn đặt lịch với cả BS. An, BS. Bình và chế độ `"Any Provider"` | Đạt |

**Nhận xét:** Phân hệ quản trị M3–M5 kiểm tra dữ liệu đồng bộ ở cả JavaScript (`services.js:294-304`) lẫn Model máy chủ (`Appointments_model.php:133`, `Services_model.php:117`, `Providers_model.php:137-183`). Đặc biệt, việc `TC-M3-02` Đạt (có `Calendar::check_provider_conflict`) trong khi `TC-M8-05` Không đạt (REST API không gọi hàm kiểm tra này) đã bác bỏ một giả thuyết nghi lỗi ban đầu đối với Calendar nhưng lại phơi bày rõ nguyên nhân gốc Nhóm A (thiếu tầng kiểm tra nghiệp vụ dùng chung). Mọi bản ghi thử nghiệm tạm thời đều được dọn sạch ngay sau khi chụp bằng chứng (`CR-03`).

## 4.6 Kết quả M6 Bệnh nhân, M7 Tài khoản & phân quyền (01..06), M8 REST API

**Phụ trách:** Trần Yến Phượng (chạy `04–05/12`, Phượng hậu kiểm và chạy lại độc lập `TC-M8-02, 04, 05` ngày `09/12`) · **Kết quả Baseline 1:** `15` case (`11` Đạt, `4` Không đạt), phát hiện `4` lỗi (`BUG-10..BUG-13`) như Bảng 4.4.

Bảng 4.4. Kết quả thực thi kiểm thử các module M6, M7 (01–06) và M8 trên Baseline 1

| Mã TC | Nội dung kiểm thử | Kết quả thực tế tóm tắt trên Baseline 1 | Trạng thái | Mã lỗi |
| --- | --- | --- | --- | --- |
| `TC-M6-01` | Thêm bệnh nhân mới & tìm theo SĐT | Tạo `"Phạm Thu"` `0912345678`, tìm theo SĐT trả về đúng 1 hồ sơ | Đạt | — |
| `TC-M6-02` | Chặn thêm mới bệnh nhân trùng email | Nhập `bn1@test.local` trả `HTTP 200`, **không báo trùng mà ghi đè tên/SĐT mới lên hồ sơ `bn1`** | **Không đạt** | `BUG-10` |
| `TC-M6-03` | Đặt lịch công khai trùng email BN cũ | Người lạ nhập `bn1@test.local` kèm tên `"Kẻ Mạo Danh"` → **ghi đè toàn bộ họ tên, SĐT hồ sơ `bn1`** | **Không đạt** | `BUG-11` |
| `TC-M6-04` | Xóa bệnh nhân đang có lịch hẹn | Hỏi xác nhận rồi xóa sạch cả lịch liên kết (cascade), không để lại lịch mồ côi trên Calendar | Đạt | — |
| `TC-M7-01` | Đăng nhập hợp lệ tài khoản `admin` | `POST /login/validate` trả `200`, chuyển vào Calendar với đầy đủ menu quản trị | Đạt | — |
| `TC-M7-02` | Chống dò tài khoản qua thông báo lỗi | Username tồn tại và không tồn tại đều trả cùng thông báo `"Invalid credentials provided"` | Đạt | — |
| `TC-M7-03` | Khóa tạm sau 5 lần sai mật khẩu (1 IP) | Lần thử thứ 6 từ cùng IP nhận `HTTP 429 Too many login attempts`; mở lại sau 5 phút | Đạt | — |
| `TC-M7-04` | Liên kết đặt lại mật khẩu dùng một lần | Đặt lại mật khẩu lần 1 thành công; mở lại liên kết lần 2 bị từ chối `"invalid or has expired"` | Đạt | — |
| `TC-M7-05` | Chặn bác sĩ truy cập URL quản trị | Bác sĩ mở `/services`, `/providers`, `/general_settings` đều bị chặn `HTTP 403 Forbidden` | Đạt | — |
| `TC-M7-06` | Giới hạn phạm vi xem lịch của lễ tân | `letan.ha` chỉ thấy lịch BS. An được giao, không xem được lịch khám của BS. Bình | Đạt | — |
| `TC-M8-01` | Từ chối gọi REST API không xác thực | `GET /api/v1/appointments` và `/customers` không gửi header Auth đều trả `HTTP 401` | Đạt | — |
| `TC-M8-02` | Chấp nhận xác thực Basic Auth hợp lệ | Các endpoint đọc danh sách trả `HTTP 200` với đầy đủ cấu trúc JSON theo đặc tả | Đạt | — |
| `TC-M8-03` | Đồng bộ API giờ trống với giao diện web | Cả trang đặt lịch và `GET /availabilities` cùng trả khớp 100% danh sách 25 khung giờ | Đạt | — |
| `TC-M8-04` | Từ chối SĐT sai định dạng qua API | `POST /api/v1/customers` với `"phone":"abc"` **vẫn trả `HTTP 201 Created`** và lưu vào CSDL | **Không đạt** | `BUG-12` |
| `TC-M8-05` | Chặn tạo lịch hẹn trùng giờ qua API | `POST /api/v1/appointments` trùng khít khung giờ BS. An **trả `HTTP 201`**, tạo 2 lịch chồng nhau | **Không đạt** | `BUG-13` |

**Nhận xét:** Kết quả của M6 và M8 minh chứng rõ nét rủi ro nghiêm trọng nhất của hệ thống gốc: lỗ hổng `BUG-11` (`Critical`) cho phép bất kỳ ai biết email bệnh nhân sửa đổi trái phép hồ sơ y tế của họ từ trang không cần đăng nhập, còn REST API (`BUG-12, BUG-13`) thiếu hẳn các chốt chặn nghiệp vụ đã có trên giao diện web.

## 4.7 Quản lý lỗi khép kín bằng GitHub Issues

### 4.7.1 Cấu hình công cụ CASE và vòng đời quản lý lỗi

Nhóm cấu hình GitHub Issues trên kho lưu trữ `nvm4nh/sqa-easyappointments` làm công cụ CASE quản lý lỗi và công việc (tương đương Bugzilla/Mantis/Jira): bắt buộc nhập đủ 15 trường thông tin qua biểu mẫu `.github/ISSUE_TEMPLATE/bug_report.yml`, phân loại đa chiều bằng hệ nhãn mức độ (`sev:critical`, `sev:major`, `sev:minor`), đặc tính (`iso:chuc-nang`, `iso:tin-cay`, `iso:kha-dung`), nguồn phân tích tĩnh (`static-analysis`, `da-xac-nhan`) và quản lý tiến độ theo 2 Milestones (Hình 4.2, Hình 4.3 và Hình 4.4). Khác với giai đoạn nộp `v1.0` khi lỗi chỉ dừng ở trạng thái *"Đã tái hiện, chưa sửa"*, ở `Baseline 2` (`BL-2.0`), toàn bộ 16 lỗi đã đi trọn vòng đời đến bước **Đã áp bản vá khắc phục và Xác minh thực nghiệm thành công (`Verified on Baseline 2`)**.

![](../../testing/evidence/T2.4_1_bug-issues.png){width=13.2cm}

Hình 4.2. Danh sách 16 phiếu báo lỗi chuẩn hóa trên GitHub Issues với hệ nhãn mức độ và đặc tính ISO (testing/evidence/T2.4_1_bug-issues.png)

![](../../testing/evidence/T2.4_2_milestone.png){width=13.2cm}

Hình 4.3. Theo dõi tiến độ thực hiện quy trình SQA/QC qua hai Milestones trên GitHub (testing/evidence/T2.4_2_milestone.png)

![](../../testing/evidence/T2.4_3_issue-40.png){width=11.5cm}

Hình 4.4. Phiếu báo lỗi mẫu BUG-11 (Issue #40, mức Critical) tuân thủ đầy đủ 15 trường thông tin bắt buộc (testing/evidence/T2.4_3_issue-40.png)

### 4.7.2 Tổng hợp 16 lỗi phát hiện và kiểm thử tái hiện độc lập

Bảng 4.5 tổng hợp danh sách 16 lỗi (`BUG-01..BUG-16`). Ngày `10/12/2026`, nhóm đã dựng mới hoàn toàn một môi trường sạch từ `env/`, nạp dữ liệu mẫu và chạy bộ script tái hiện độc lập (`testing/evidence/kiem-thu-lai/ket-qua-kiem-thu-lai-2026-12-10.md`): **16/16 lỗi (`100%`) đều tái hiện chính xác** (15 lỗi tái hiện ngay lượt đầu; lỗi tranh chấp thời điểm `BUG-15` tái hiện ở lượt đồng thời trên `Baseline 1`).

Bảng 4.5. Tổng hợp 16 lỗi phần mềm phát hiện trên Baseline 1 và giải pháp khắc phục tương ứng

| Mã lỗi | Issue | Nguồn phát hiện | Mô tả tóm tắt hỏng hóc quan sát được | Mức độ | Đặc tính | Giải pháp |
| --- | --- | --- | --- | --- | --- | --- |
| `BUG-01` | `#28` | `TC-M7-09, -10` | Username sai ký tự trả hộp thoại `HTTP 400/500` kỹ thuật khác sai mật khẩu | Minor | Khả dụng | `GP5` |
| `BUG-02` | `#29` | `TC-M7-13` | Thông báo khóa đăng nhập không nêu thời gian chờ và tự gia hạn lại 5 phút | Minor | Khả dụng | `GP5` |
| `BUG-03` | `#30` | `TC-M7-16` | Không có trạng thái và chức năng khóa/vô hiệu hóa tài khoản nhân viên | Major | Chức năng | `GP3` |
| `BUG-04` | `#31` | `TC-M7-17` | Cho phép tạo username chứa khoảng trắng nhưng chặn không cho đăng nhập | Major | Chức năng | `GP3` |
| `BUG-05` | `#33` | `TC-M1-05` | Biểu mẫu đặt lịch thiếu `#form-message`, chỉ tô đỏ ô mà không hiện câu báo lỗi | Minor | Khả dụng | `GP5` |
| `BUG-06` | `#34` | `TC-M1-07` | Cùng một bệnh nhân đặt được 2 lịch khám chồng giờ một phần | Major | Chức năng | `GP2` |
| `BUG-07` | `#35` | `TC-M2-03` | Cho phép hủy lịch với lý do chỉ gồm khoảng trắng; để rỗng không có thông báo chữ | Minor | Khả dụng | `GP4, GP5` |
| `BUG-08` | `#36` | `TC-M7-14` | Khóa đăng nhập chỉ tính theo IP; đổi sang IP khác vẫn đăng nhập được ngay | Major | Chức năng | `GP3` |
| `BUG-09` | `#38` | `TC-M7-18` | Xác thực REST API Basic Auth không giới hạn số lần thử sai mật khẩu | Major | Chức năng | `GP3` |
| `BUG-10` | `#39` | `TC-M6-02` | Quản trị thêm mới bệnh nhân trùng email tự động ghi đè hồ sơ cũ không cảnh báo | Major | Chức năng | `GP1` |
| `BUG-11` | `#40` | `TC-M6-03` | Trang đặt lịch công khai cho phép người lạ ghi đè họ tên, SĐT bệnh nhân qua email | **Critical** | Chức năng | `GP1` |
| `BUG-12` | `#41` | `TC-M8-04` | REST API tạo bệnh nhân chấp nhận chuỗi số điện thoại phi số (`"abc"`) | Minor | Chức năng | `GP4` |
| `BUG-13` | `#42` | `TC-M8-05` | REST API cho phép tạo lịch hẹn trùng khít khung giờ đã đặt của cùng bác sĩ | Major | Tin cậy | `GP2` |
| `BUG-14` | `#43` | `TC-M2-04` | Vẫn gửi POST hủy được lịch khi còn `< 30 phút` nếu trang đã mở sẵn từ trước | Major | Chức năng | `GP4` |
| `BUG-15` | `#49` | Đo tin cậy `R3` | Đặt đồng thời từ 3 trình duyệt sinh bản ghi lịch hẹn trùng giờ (race condition) | Major | Tin cậy | `GP2` |
| `BUG-16` | `#50` | Đo tin cậy `R2` | `3/12` request API sai định dạng gây lỗi máy chủ `HTTP 500` và lộ câu lỗi SQL | Minor | Tin cậy | `GP5` |

## 4.8 Tình huống vận dụng đủ 6 công cụ SQA cho chức năng đăng nhập và đồng bộ kết quả phân tích tĩnh

Chức năng đăng nhập & xác thực (`M7`) được chọn làm mô hình mẫu triển khai đồng bộ cả **6 công cụ SQA** theo bài giảng (chi tiết quy trình `QT-DN`, checklist 28 mục và 12 phiếu `SA` tại Phụ lục F). Bảng 4.6 tổng hợp kết quả chính thức đã được **đồng bộ nhất quán 100%** trên toàn bộ báo cáo.

Bảng 4.6. Tổng hợp kết quả áp dụng 6 công cụ SQA cho chức năng đăng nhập và xác thực

| Công cụ SQA theo bài giảng | Sản phẩm đã xây dựng và lưu trữ | Kết quả kiểm chứng thực tế |
| --- | --- | --- |
| 1. Quy trình & Hướng dẫn | Quy trình 10 bước `QT-DN` (`B1→B10`) kèm 5 hướng dẫn công việc `HD-01..05` | Định nghĩa rõ đầu vào, đầu ra, vai trò RACI và tiêu chí cổng từng bước |
| 2. Biểu mẫu chuẩn | `BM-01` Nhật ký test, `BM-02` Phiếu lỗi, `BM-03` Phiếu phân tích tĩnh, `BM-04` Tổng hợp | Áp dụng xuyên suốt đợt chạy `04–05/12` và đợt hậu kiểm `12–16/12` |
| 3. Danh mục kiểm tra (Checklist) | 28 mục kiểm tra bảo mật đăng nhập `CL-01` đến `CL-28` | **14 Đạt, 2 Đạt một phần, 12 Không đạt** (`CL-12` kiểm bổ sung `12/12`) |
| 4. Công cụ CASE quản lý lỗi | GitHub Issues với YAML template, nhãn phân loại và Milestones | Quản lý 12 phiếu `SA-01..12` (`#15–#26`) và 6 lỗi đăng nhập (`BUG-01..04, 08, 09`) |
| 5. Bộ Test Case chuyên sâu | 20 test case M7 (`TC-M7-01..06` gốc + `TC-M7-07..20` mở rộng sau đọc mã) | `Baseline 1`: **13 Đạt, 7 Không đạt** (`Baseline 2`: **20/20 Đạt**) |
| 6. Phân tích tĩnh mã nguồn | Rà soát thủ công 9 tệp PHP/JS đăng nhập theo checklist + chạy PHPStan mức 5 | **12 phát hiện (`SA-01..12`):** **`11/12` (`91,7%`) đã xác nhận hoàn toàn bằng thực nghiệm**, **`0` bác bỏ**, **`1/12` (`SA-12`) giữ ở mức nhận xét đọc mã về tính bảo trì**. PHPStan: 2 cảnh báo kiểu dữ liệu nhẹ |

**Làm rõ lịch sử cập nhật và minh chứng thực nghiệm xác nhận `11/12` phát hiện phân tích tĩnh:**
Ở bản nộp trước, Bảng 4.6 còn giữ con số cũ `10/12` của ngày `05/12` (chưa kịp cộng `SA-03` được xác nhận qua mục `CL-12` ngày `12/12` bằng thực nghiệm `chmod 555 storage/cache` làm vô hiệu hóa bộ đếm khóa, trong khi `SA-10` ở Phụ lục F.3 mới dừng ở trạng thái *"xác nhận một phần"*). Ngày `16/12/2026`, nhóm thực hiện thực nghiệm PoC kiểm chứng dứt điểm `SA-10` (`Logout.php:27-39` hủy phiên qua `GET /index.php/logout` không có CSRF token): khi nhúng bằng thẻ tài nguyên phụ `<img>`, cookie `SameSite=Lax` không gửi kèm nên phiên không bị hủy; nhưng khi một trang khác nguồn (`http://127.0.0.1:<port>/poc`) thực hiện **điều hướng cấp cao nhất (`window.location = "http://localhost:8888/index.php/logout"`)**, trình duyệt đính kèm cookie `SameSite=Lax` và **hủy lập tức phiên đăng nhập của `admin`** trên `Baseline 1` (Hình 4.5; trên `Baseline 2` đã vá trả `HTTP 403`). Như vậy, **cả `11/11` phát hiện phân tích tĩnh có thể kiểm thử động (`SA-01` đến `SA-11`) đều đã được xác nhận 100% bằng thực nghiệm**, chỉ còn duy nhất `SA-12` (trùng lặp mã giữa các lớp người dùng, thuộc đặc tính Bảo trì) là nhận xét tĩnh không thuộc đối tượng chạy thử.

![](../../testing/evidence/xac-minh-cai-tien/SA-10_csrf_logout_confirmed.png){width=12.5cm}

Hình 4.5. Minh chứng thực nghiệm PoC điều hướng top-level GET xác nhận hoàn toàn lỗ hổng CSRF đăng xuất SA-10 trên Baseline 1 (testing/evidence/xac-minh-cai-tien/SA-10_csrf_logout_confirmed.png)

## 4.9 Kiểm thử tự động bằng Selenium IDE và làm rõ phạm vi assertion của `TC-M1-05`

### 4.9.1 Kiến trúc bộ 3 dự án kiểm thử tự động Selenium IDE

Nhóm xây dựng **03 dự án Selenium IDE** (`.side` v2.0, phát lại tự động không giao diện bằng `selenium-side-runner` trên Chrome headless `1280×900`, mật khẩu quản trị đọc từ biến ngoài và che `***` trong log) với tổng cộng **8 kịch bản tự động** (Bảng 4.7): (1) `testing/selenium/smoke.side` (3 kịch bản smoke luồng chính M1, M7); (2) `testing/selenium/quan-tri.side` (3 kịch bản kiểm tra biên quản trị M3–M5); và (3) `testing/selenium/kiem-chung-cai-tien.side` (2 kịch bản tách bạch kiểm tra từng phần và kiểm tra toàn phần của `TC-M1-05`).

Bảng 4.7. Tổng hợp 8 kịch bản trong 3 dự án Selenium IDE của nhóm

| Dự án `.side` | Tên kịch bản tự động | TC tham chiếu | Số lệnh | Mục tiêu kiểm tra và lệnh `assert` cốt lõi |
| --- | --- | --- | --- | --- |
| `smoke.side` | `TC-M1-01 Dat lich hop le` | `TC-M1-01` | 23 | Đặt lịch trọn 4 bước với email sinh động `selenium<ts>@test.local`; `assertText` tiêu đề đăng ký thành công |
| `smoke.side` | `SMK-M1-05` *(tên cũ `TC-M1-05 Bo trong SDT`)* | Một phần `TC-M1-05` | 19 | **Smoke chặn luồng:** Bỏ trống SĐT bấm Next → kiểm `book-appointment-submit` ẩn + `#phone-number.is-invalid` |
| `smoke.side` | `TC-M7-01 Dang nhap admin` | `TC-M7-01` | 8 | Đăng nhập `admin` → `waitForElementVisible` và `assertElementPresent` vùng `id=calendar` |
| `quan-tri.side` | `TC-M3-04 Thoi luong lich hen 4 phut` | `TC-M3-04` | 18 | Tạo lịch `08:00–08:04` trên Calendar → `assertText` cảnh báo `< 5 minutes` |
| `quan-tri.side` | `TC-M4-02 Thoi luong loai kham 4 phut` | `TC-M4-02` | 14 | Thêm loại khám thời lượng `4` → hiện dòng `"Invalid duration."` và viền đỏ |
| `quan-tri.side` | `TC-M5-03 Ten dang nhap trung` | `TC-M5-03` | 19 | Thêm bác sĩ trùng username `bs.an` → hiện hộp thoại báo trùng tên đăng nhập |
| `kiem-chung-cai-tien.side` | `SMK-M1-05_Smoke_Partial_Check` | Smoke `M1-05` | 19 | Giữ 2 điều kiện kỹ thuật chặn bước để đối chứng hồi quy cơ chế bắt buộc SĐT |
| `kiem-chung-cai-tien.side` | `TC-M1-05-Full_Specification_Check` | Đầy đủ `TC-M1-05` | 21 | Bổ sung `waitForElementVisible css=#form-message` & kiểm tra chuỗi thông báo lỗi hiển thị cho người dùng |

### 4.9.2 Làm rõ sự khác biệt kết quả giữa kiểm thử thủ công và tự động ở `TC-M1-05`

Trong báo cáo `v1.0`, `TC-M1-05` ghi nhận **Không đạt** khi kiểm thử thủ công (phát hiện `BUG-05`) nhưng kịch bản cùng tên trong `smoke.side` lại báo **Đạt**, dễ gây hiểu nhầm về độ tin cậy nếu không tách bạch mã kịch bản và tập điều kiện kiểm chứng (*test oracle*). Bảng 4.8 trình bày phép đối chiếu trực diện 3 điều kiện assertion và kết quả chạy thực nghiệm trên cả hai baseline (`baseline1_recheck_results.json` & `capa_verification_baseline2.json`):

Bảng 4.8. Đối chiếu phạm vi kiểm tra và tính đầy đủ của điều kiện assertion ở kịch bản TC-M1-05

| Điều kiện kiểm chứng (Assertion / Test Oracle) | Kiểm thử thủ công `TC-M1-05` & Kịch bản `TC-M1-05-Full` | Kịch bản Smoke `SMK-M1-05` (`smoke.side`) | Hành vi thực tế trên `Baseline 1` (`v1.6.1` gốc) | Hành vi thực tế trên `Baseline 2` (`BL-2.0` đã vá `GP5`) |
| --- | --- | --- | --- | --- |
| **ĐK 1 (Chặn chuyển bước):** Nút xác nhận bước 4 (`#book-appointment-submit`) không được hiển thị | Có kiểm tra | Có kiểm tra (`waitForElementNotVisible`) | Thỏa mãn (`True`) | Thỏa mãn (`True`) |
| **ĐK 2 (Đánh dấu ô lỗi):** Ô `#phone-number` được gắn lớp CSS `.is-invalid` (viền đỏ) | Có kiểm tra | Có kiểm tra (`assertElementPresent`) | Thỏa mãn (`True`) | Thỏa mãn (`True`) |
| **ĐK 3 (Thông báo khả dụng `U3`):** Vùng `#form-message` hiển thị câu thông báo chữ nêu rõ lỗi thiếu trường bắt buộc | **Bắt buộc kiểm tra** (`assertElementVisible` & `non-empty text`) | **Không kiểm tra** *(chỉ thiết kế làm smoke test bảo vệ quy tắc chặn)* | **Thất bại (`0` phần tử `#form-message` trong DOM → `BUG-05`)** | **Thỏa mãn** (`"Vui lòng nhập đầy đủ các trường bắt buộc có dấu *."`) |
| **Kết luận chung của kịch bản** | **Oracle đầy đủ (3/3 ĐK)** | **Oracle từng phần (2/3 ĐK)** | Thủ công / `Full`: **FAIL** · `SMK`: **PASS** | Cả Thủ công, `Full` và `SMK` đều **PASS** |

**Bài học phương pháp luận rút ra:** Một kịch bản kiểm thử tự động chỉ tin cậy tương đương kiểm thử thủ công khi tập lệnh `assert` của nó bao phủ **đầy đủ 100% điều kiện của Kết quả mong đợi** (cả trạng thái chặn kỹ thuật lẫn phản hồi khả dụng trên giao diện). Việc chuẩn hóa lại định danh thành `SMK-M1-05` (smoke test một phần) và bổ sung `TC-M1-05-Full` (kiểm thử toàn phần) giúp loại bỏ hoàn toàn sự nhập nhằng và tự động bắt trúng `BUG-05` trên `Baseline 1` cũng như xác nhận bản vá `GP5` trên `Baseline 2`.

### 4.9.3 Kết quả thực thi các bộ kịch bản Selenium IDE

Bộ `smoke.side` (chạy 3 lần liên tiếp ngày `10/12/2026`, Bảng 4.9, Hình 4.6, Hình 4.7) và bộ `quan-tri.side` (chạy 3 lần liên tiếp ngày `12/12/2026`, Bảng 4.10, Hình 4.8) đều đạt tỉ lệ ổn định `100%` ở các lần chạy chính thức, rút ngắn thời gian kiểm tra một luồng đặt lịch từ trung vị `135 giây` (thao tác người dùng) xuống chỉ còn `4,4–5,4 giây` (`11,8–17 giây` cho trọn một bộ 3 kịch bản tính cả khởi động trình duyệt). Quá trình phát triển `quan-tri.side` cũng ghi nhận một trường hợp rework nội bộ (`Cif-3`): ở lượt chạy thử `22:04`, kịch bản `TC-M5-03` báo lỗi giả do bộ chọn CSS chờ nhầm vùng ẩn thay vì hộp thoại thông báo trùng username; nhóm đã hiệu chỉnh chính xác selector trước khi chốt 3 lượt chạy chính thức.

Bảng 4.9. Thời gian thực thi 3 lần liên tiếp bộ `smoke.side` ngày 10/12/2026 (đơn vị: ms)

| Lần chạy | Khung giờ (UTC+7) | `TC-M1-01` | `SMK-M1-05` | `TC-M7-01` | Kết quả | Tổng thời gian lệnh |
| --- | --- | --- | --- | --- | --- | --- |
| Lần 1 | `20:20:57 – 20:21:23` | 13.369 | 5.160 | 2.059 | `3/3` đạt | `26,0 giây` |
| Lần 2 | `20:21:31 – 20:21:48` | 5.363 | 4.085 | 1.866 | `3/3` đạt | `17,0 giây` |
| Lần 3 | `20:21:48 – 20:22:03` | 4.353 | 4.028 | 1.686 | `3/3` đạt | `14,6 giây` |

![](../../testing/evidence/selenium/SEL-log-lan1.png){width=11.8cm}

Hình 4.6. Log thực thi lần 1 của selenium-side-runner trên bộ smoke.side (testing/evidence/selenium/SEL-log-lan1.png)

![](../../testing/evidence/selenium/SEL-calendar.png){width=11.8cm}

Hình 4.7. Đối chiếu Calendar quản trị sau 3 lần chạy smoke.side: tạo chính xác 3 lịch hẹn nối tiếp 08:00, 08:30, 09:00 ngày 11/12 (testing/evidence/selenium/SEL-calendar.png)

Bảng 4.10. Thời gian thực thi 3 lần liên tiếp bộ `quan-tri.side` (M3–M5) ngày 12/12/2026 (đơn vị: ms)

| Kịch bản tự động | Test case gốc | Lần 1 (`22:05:40`) | Lần 2 (`22:05:52`) | Lần 3 (`22:06:04`) | Kết quả & Hậu kiểm CSDL |
| --- | --- | --- | --- | --- | --- |
| `TC-M3-04 Thoi luong lich hen 4 phut` | `TC-M3-04` | 3.657 | 3.691 | 3.655 | Đạt 3/3 (`0` bản ghi rác trong CSDL) |
| `TC-M4-02 Thoi luong loai kham 4 phut` | `TC-M4-02` | 1.406 | 1.380 | 1.392 | Đạt 3/3 (`0` loại khám rác) |
| `TC-M5-03 Ten dang nhap trung` | `TC-M5-03` | 3.842 | 3.878 | 3.869 | Đạt 3/3 (tổng mỗi đợt `11,8 giây`) |

![](../../testing/evidence/selenium/SEL-quan-tri-log-lan1.png){width=11.8cm}

Hình 4.8. Log thực thi lần 1 của bộ kịch bản quản trị quan-tri.side: 3/3 kịch bản đạt (testing/evidence/selenium/SEL-quan-tri-log-lan1.png)

## 4.10 Ma trận truy vết hai chiều Yêu cầu – Test case – Lỗi – Giải pháp – Xác minh

Bảng 4.11 và Bảng 4.12 thiết lập liên kết truy vết hai chiều khép kín từ **26 yêu cầu chức năng (`YC-01..YC-26`)** và **13 chỉ số chất lượng ISO 9126** tới từng test case/phép đo, lỗi phát hiện trên `Baseline 1`, giải pháp cải tiến và kết quả xác minh thực tế trên `Baseline 2` (dấu `*` ký hiệu test case đã được tự động hóa).

Bảng 4.11. Ma trận truy vết 26 yêu cầu chức năng – test case – lỗi – giải pháp – kết quả Baseline 2

| Mã YC | Module | Yêu cầu chức năng | Test case kiểm chứng | Đạt `BL-1` | Lỗi phát hiện | Giải pháp | Đạt `BL-2` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `YC-01` | M1 | Chọn loại khám, bác sĩ, khung giờ trống đúng lịch làm | `TC-M1-01*, -02, -03` | `3/3` | — | — | `3/3` |
| `YC-02` | M1 | Nhập thông tin BN; thiếu trường bắt buộc có thông báo chữ | `TC-M1-05*` | `0/1` | `BUG-05` | `GP5` | `1/1` |
| `YC-03` | M1 | Chặn đặt trùng lịch bác sĩ và chồng giờ cùng bệnh nhân | `TC-M1-04, -06, -07*` | `2/3` | `BUG-06` | `GP2` | `3/3` |
| `YC-04` | M2 | Đổi lịch khám qua liên kết trong email | `TC-M2-01` | `1/1` | — | — | `1/1` |
| `YC-05` | M2 | Hủy lịch khám bắt buộc có lý do hợp lệ (khác khoảng trắng) | `TC-M2-02, -03*` | `1/2` | `BUG-07` | `GP4, GP5` | `2/2` |
| `YC-06` | M2 | Chặn đổi và hủy lịch khi còn dưới 30 phút | `TC-M2-04*` | `0/1` | `BUG-14` | `GP4` | `1/1` |
| `YC-07` | M3 | Tạo, sửa lịch hẹn trên Calendar quản trị | `TC-M3-01, -03` | `2/2` | — | — | `2/2` |
| `YC-08` | M3 | Cảnh báo trùng giờ bác sĩ trên Calendar | `TC-M3-02` | `1/1` | — | — | `1/1` |
| `YC-09` | M3 | Biên thời lượng tối thiểu 5 phút; khóa giờ bận bác sĩ | `TC-M3-04*, -05` | `2/2` | — | — | `2/2` |
| `YC-10` | M4 | Tạo loại khám mới hiển thị đúng trên cổng công khai | `TC-M4-01` | `1/1` | — | — | `1/1` |
| `YC-11` | M4 | Kiểm tra biên thời lượng, đơn giá, sĩ số khám nhóm | `TC-M4-02*, -03, -04` | `3/3` | — | — | `3/3` |
| `YC-12` | M4 | Chống thực thi mã HTML/script (Stored XSS) | `TC-M4-05` | `1/1` | — | — | `1/1` |
| `YC-13` | M5 | Ràng buộc email, mật khẩu, chống trùng username bác sĩ | `TC-M5-01, -02, -03*` | `3/3` | — | — | `3/3` |
| `YC-14` | M5 | Xử lý ngày ngoại lệ và kỳ nghỉ lễ toàn phòng khám | `TC-M5-04, -05` | `2/2` | — | — | `2/2` |
| `YC-15` | M6 | Thêm, tra cứu theo SĐT và xóa bệnh nhân an toàn | `TC-M6-01, -04` | `2/2` | — | — | `2/2` |
| `YC-16` | M6 | Chống trùng email và bảo vệ hồ sơ BN khỏi bị ghi đè | `TC-M6-02*, -03*` | `0/2` | `BUG-10, 11` | `GP1` | `2/2` |
| `YC-17` | M7 | Đăng nhập đúng vai trò và đồng nhất thông báo lỗi | `TC-M7-01*, -02, -07..12` | `6/8` | `BUG-01` | `GP5` | `8/8` |
| `YC-18` | M7 | Khóa tạm tài khoản/IP khi sai mật khẩu (cả Web & API) | `TC-M7-03, -13*, -14*, -15, -18*` | `2/5` | `BUG-02, 08, 09` | `GP3, GP5` | `5/5` |
| `YC-19` | M7 | Quên mật khẩu một lần, quản lý phiên & CAPTCHA | `TC-M7-04, -19, -20` | `3/3` | — | — | `3/3` |
| `YC-20` | M7 | Phân quyền 3 vai trò, khóa TK nhân sự & chuẩn username | `TC-M7-05, -06, -16*, -17*` | `2/4` | `BUG-03, 04` | `GP3` | `4/4` |
| `YC-21` | M8 | Kiểm soát xác thực truy cập REST API | `TC-M8-01, -02` | `2/2` | — | — | `2/2` |
| `YC-22` | M8 | Đồng bộ dữ liệu API giờ trống với cổng đặt lịch web | `TC-M8-03` | `1/1` | — | — | `1/1` |
| `YC-23` | M8 | Kiểm tra hợp lệ SĐT và chống trùng lịch qua REST API | `TC-M8-04*, -05*` | `0/2` | `BUG-12, 13` | `GP4, GP2` | `2/2` |
| `YC-24` | M9 | Tuân thủ thời gian đặt trước tối thiểu và ngày đặt xa nhất | `TC-M9-01, -02` | `2/2` | — | — | `2/2` |
| `YC-25` | M9 | Tắt cổng đặt lịch chặn cả giao diện lẫn request POST | `TC-M9-03` | `1/1` | — | — | `1/1` |
| `YC-26` | M9 | Cấu hình linh hoạt trường hiển thị / bắt buộc form BN | `TC-M9-04` | `1/1` | — | — | `1/1` |
| | **Tổng** | **26/26 yêu cầu được bao phủ 100%** | **59 test case** | **`44/59`** | **14 lỗi TC** | **`GP1–GP5`** | **`59/59`** |

Bảng 4.12. Ma trận truy vết 13 chỉ số chất lượng sản phẩm (ISO 9126) Trước và Sau cải tiến

| Chỉ số | Đặc tính | Nguồn đo kiểm | Kết quả `Baseline 1` (Bảng 3.7) | Lỗi liên quan | Giải pháp | Kết quả xác minh `Baseline 2` |
| --- | --- | --- | --- | --- | --- | --- |
| `F1` | Chức năng | **50 TC thuộc đặc tính Chức năng** | **`39/50 = 78,0%`** – Không đạt *(tổng 59 TC: `74,6%`)* | 11 TC Chức năng Fail | `GP1–GP5` | **`50/50 = 100,0%` – Đạt** *(tổng 59 TC: `100%`)* |
| `F2` | Chức năng | GitHub Issues (`sev:critical`) | **`1` lỗi Critical** – Không đạt | `BUG-11` | `GP1` | **`0` lỗi Critical – Đạt** |
| `F3` | Bảo mật | 19 TC Chức năng – Bảo mật | **`13/19 = 68,4%`** – Không đạt | `BUG-01..03, 08, 09, 11` | `GP1, 3, 5` | **`19/19 = 100,0%` – Đạt** |
| `R1` | Tin cậy | Khởi động lại Docker | **`100%`** – Đạt | — | — | **`100%` – Đạt** |
| `R2` | Tin cậy | 12 request API sai định dạng | **`3/12` trả `500` + lộ SQL** – Không đạt | `BUG-16` | `GP5` | **`0/12` phản hồi `5xx` – Đạt** |
| `R3` | Tin cậy | Đặt đồng thời 3 luồng & API | **`2–6` cặp lịch trùng** – Không đạt | `BUG-15, 13` | `GP2` | **`0` cặp lịch trùng – Đạt** |
| `U1` | Khả dụng | Thử khả dụng 5 người (`U1b, U1c`) | `U1=135s` (Đạt); **`U1b=1/5`** (Không đạt); `SUS=68,5` | Rào cản EN/UTC | `GP6` | Gói tiếng Việt + mặc định `UTC+7` + tóm tắt rõ |
| `U2` | Khả dụng | Lighthouse Accessibility | **`81/100`** (còn 3 lỗi WCAG) – Đạt sát ngưỡng | 3 lỗi WCAG | `GP6` | **`100/100` (`0` lỗi WCAG) – Đạt xuất sắc** |
| `U3` | Khả dụng | Các TC kiểm tra thông báo lỗi | **Thiếu ở 5 tình huống** – Không đạt | `BUG-01, 02, 05, 07` | `GP5, GP4` | **Có thông báo tiếng Việt rõ ràng – Đạt** |
| `U4` | Khả dụng | Kiểm tra gói ngôn ngữ & UI | **Không có tiếng Việt** – Không đạt | — | `GP6` | **Có giao diện tiếng Việt (`vi`) – Đạt** |
| `E1` | Hiệu quả | Lighthouse LCP Desktop/Mobile | Desktop `0,4s` (`BL-2`: `1,02s`, Đạt); Mobile `4,5s` | — | Hướng mở | Desktop **Đạt** (`Perf 99/100`); Mobile cần tối ưu JS |
| `E2` | Hiệu quả | JMeter 20 luồng tách mã HTTP | Trong ngưỡng 100 req/120s/IP: **`100%` 200, `p90=881–936ms`**; vượt ngưỡng bị chặn `429` | Nghẽn `rate_limit` & Basic Auth | Khuyến nghị Bearer Token | **Đạt có điều kiện** (trong ngưỡng 100 req/120s/IP) |
| `E3` | Hiệu quả | `docker stats` dưới tải JMeter | **`41,98 MiB`** – Đạt | — | — | **`< 50 MiB` – Đạt** |

## 4.11 Kết luận chương

Chương 4 đã chứng minh tính hệ thống và khả năng kiểm chứng của toàn bộ hoạt động kiểm soát chất lượng: 59/59 test case có bằng chứng gốc, 16/16 lỗi được quản lý chuẩn hóa và tái hiện độc lập `100%`, tình huống đăng nhập vận dụng trọn vẹn 6 công cụ SQA với **`11/12` phát hiện phân tích tĩnh được xác nhận hoàn toàn bằng thực nghiệm**, sự khác biệt phạm vi assertion ở `TC-M1-05` được phân định tường minh giữa `SMK-M1-05` và `TC-M1-05-Full`, và ma trận truy vết đảm bảo độ phủ hai chiều `100%`. Đây là đầu vào trực tiếp để Chương 5 triển khai và xác minh thực nghiệm hiệu quả của 07 giải pháp cải tiến.
