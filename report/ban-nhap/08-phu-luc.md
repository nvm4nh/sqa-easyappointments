# PHỤ LỤC

Các phụ lục dưới đây trích xuất trực tiếp từ hồ sơ cấu hình và bằng chứng thực nghiệm gốc trong [Kho lưu trữ GitHub (nvm4nh/sqa-easyappointments)](https://github.com/nvm4nh/sqa-easyappointments) (bản nén dữ liệu đầy đủ tại [Thư mục Google Drive dữ liệu đồ án Nhóm 1](https://drive.google.com/drive/folders/1nvb1W78yPEKBtDJo_dozFwkWvpsp4TF5)).

## Phụ lục A. Bộ 59 test case và trạng thái thực thi (Baseline 1 & Baseline 2)

Bảng A.1 tra cứu toàn bộ 59 test case cùng đặc tính ISO 9126 được gán (50 TC Chức năng, 5 TC Tin cậy, 4 TC Khả dụng), kỹ thuật thiết kế, kết quả trên bản gốc `Baseline 1` (`04–05/12/2026`) và trạng thái sau khắc phục trên `Baseline 2` (`16/12/2026`). Chi tiết từng bước và log nguyên văn lưu tại `testing/evidence/ket-qua-chay-2026-12-04.md`, `ket-qua-chay-2026-12-05.md` và `xac-minh-cai-tien/ket-qua-xac-minh-2026-12-16.md`.

Bảng A.1. Danh sách 59 test case và đối chiếu trạng thái Baseline 1 – Baseline 2

| Mã TC | Tiêu đề test case | Phụ trách | Đặc tính ISO | Kỹ thuật | `BL-1` | Mã lỗi | `BL-2` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TC-M1-01` | Đặt lịch khám hợp lệ, đi hết 4 bước | Nam Anh | Chức năng – phù hợp | UC | Đạt | — | Đạt |
| `TC-M1-02` | Khung giờ trống loại trừ nghỉ trưa và tan ca | Nam Anh | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M1-03` | Ngày bác sĩ không làm việc bị khóa | Nam Anh | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M1-04` | Khung giờ đã đặt bị ẩn với người khác | Nam Anh | Tin cậy – hoàn thiện | EG | Đạt | — | Đạt |
| `TC-M1-05` | Bỏ trống SĐT bắt buộc ở bước nhập hồ sơ | Nam Anh | Khả dụng – dễ vận hành | EP | Không đạt | `BUG-05` | Đạt |
| `TC-M1-06` | Hai người giữ cùng khung giờ, người bấm sau bị chặn | Nam Anh | Tin cậy – chịu lỗi | EG | Đạt | — | Đạt |
| `TC-M1-07` | Cùng BN đặt 2 lịch chồng giờ một phần | Nam Anh | Chức năng – chính xác | EG | Không đạt | `BUG-06` | Đạt |
| `TC-M2-01` | Đổi lịch khám qua liên kết trong email | Nam Anh | Chức năng – phù hợp | ST | Đạt | — | Đạt |
| `TC-M2-02` | Hủy lịch khám có nhập lý do hợp lệ | Nam Anh | Chức năng – phù hợp | ST | Đạt | — | Đạt |
| `TC-M2-03` | Hủy lịch bỏ trống / chỉ nhập khoảng trắng lý do | Nam Anh | Khả dụng – dễ hiểu | EP | Không đạt | `BUG-07` | Đạt |
| `TC-M2-04` | Chặn đổi/hủy lịch khi còn dưới 30 phút | Nam Anh | Chức năng – chính xác | BVA | Không đạt | `BUG-14` | Đạt |
| `TC-M9-01` | Khung sớm nhất cách hiện tại ít nhất 30 phút | Nam Anh | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M9-02` | Giới hạn số ngày đặt lịch xa nhất | Nam Anh | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M9-03` | Tắt đặt lịch chặn cả giao diện lẫn link đổi | Nam Anh | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M9-04` | Tổ hợp trường hiển thị / bắt buộc form BN | Nam Anh | Khả dụng – dễ vận hành | DT | Đạt | — | Đạt |
| `TC-M3-01` | Admin tạo lịch hẹn mới từ Calendar | Hoàn | Chức năng – phù hợp | UC | Đạt | — | Đạt |
| `TC-M3-02` | Admin tạo lịch trùng giờ cùng bác sĩ (cảnh báo) | Hoàn | Tin cậy – hoàn thiện | EG | Đạt | — | Đạt |
| `TC-M3-03` | Sửa khung giờ lịch hẹn trên Calendar | Hoàn | Chức năng – phù hợp | ST | Đạt | — | Đạt |
| `TC-M3-04` | Biên thời lượng lịch hẹn tối thiểu 5 phút | Hoàn | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M3-05` | Giờ bận của bác sĩ chặn đặt lịch online | Hoàn | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M4-01` | Thêm loại khám mới hiển thị ở cổng đặt lịch | Hoàn | Chức năng – phù hợp | UC | Đạt | — | Đạt |
| `TC-M4-02` | Biên thời lượng loại khám 4 / 5 phút | Hoàn | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M4-03` | Biên đơn giá loại khám âm / bằng 0 | Hoàn | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M4-04` | Lịch khám nhóm đủ 5 người tự đóng khung | Hoàn | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M4-05` | Chống thực thi HTML/script ở tên & mô tả khám | Hoàn | Chức năng – bảo mật | EG | Đạt | — | Đạt |
| `TC-M5-01` | Thêm bác sĩ thiếu hoặc sai định dạng email | Hoàn | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M5-02` | Biên độ dài mật khẩu bác sĩ 6 / 7 ký tự | Hoàn | Chức năng – bảo mật | BVA | Đạt | — | Đạt |
| `TC-M5-03` | Từ chối trùng username / email bác sĩ | Hoàn | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M5-04` | Ngày ngoại lệ bác sĩ nghỉ / làm thêm Thứ 7 | Hoàn | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M5-05` | Kỳ nghỉ lễ chung áp dụng cho mọi bác sĩ | Hoàn | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M6-01` | Thêm bệnh nhân mới và tìm kiếm theo SĐT | Phượng | Chức năng – phù hợp | UC | Đạt | — | Đạt |
| `TC-M6-02` | Chặn thêm bệnh nhân mới trùng email đã có | Phượng | Chức năng – chính xác | EP | Không đạt | `BUG-10` | Đạt |
| `TC-M6-03` | Đặt lịch công khai trùng email không ghi đè hồ sơ | Phượng | Chức năng – bảo mật | EG | Không đạt | `BUG-11` | Đạt |
| `TC-M6-04` | Xóa bệnh nhân đang có lịch hẹn (cascade sạch) | Phượng | Tin cậy – chịu lỗi | EG | Đạt | — | Đạt |
| `TC-M7-01` | Đăng nhập hợp lệ bằng tài khoản `admin` | Phượng | Chức năng – phù hợp | EP | Đạt | — | Đạt |
| `TC-M7-02` | Thông báo sai không tiết lộ tài khoản tồn tại | Phượng | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M7-03` | Khóa tạm sau 5 lần đăng nhập sai trên cùng IP | Phượng | Chức năng – bảo mật | BVA | Đạt | — | Đạt |
| `TC-M7-04` | Liên kết đặt lại mật khẩu chỉ dùng một lần | Phượng | Chức năng – bảo mật | ST | Đạt | — | Đạt |
| `TC-M7-05` | Bác sĩ không truy cập được URL quản trị hệ thống | Phượng | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M7-06` | Lễ tân chỉ thấy lịch của bác sĩ được phân công | Phượng | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M7-07` | Đăng nhập đúng bằng tài khoản bác sĩ và lễ tân | Nam Anh | Chức năng – phù hợp | EP | Đạt | — | Đạt |
| `TC-M7-08` | Mật khẩu phân biệt chữ hoa / chữ thường | Nam Anh | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M7-09` | Bỏ trống tên đăng nhập hoặc mật khẩu | Nam Anh | Khả dụng – dễ vận hành | EP | Không đạt | `BUG-01` | Đạt |
| `TC-M7-10` | Tên đăng nhập chứa ký tự đặc biệt bị cấm | Nam Anh | Chức năng – bảo mật | EP | Không đạt | `BUG-01` | Đạt |
| `TC-M7-11` | Chống chuỗi SQL injection ở ô mật khẩu | Nam Anh | Chức năng – bảo mật | EG | Đạt | — | Đạt |
| `TC-M7-12` | Biên mật khẩu dài 100 và 101 ký tự | Nam Anh | Chức năng – chính xác | BVA | Đạt | — | Đạt |
| `TC-M7-13` | Thông báo thời gian khóa và cửa sổ đếm | Nam Anh | Chức năng – bảo mật | ST | Không đạt | `BUG-02` | Đạt |
| `TC-M7-14` | Tài khoản bị khóa không đăng nhập được từ IP khác | Nam Anh | Chức năng – bảo mật | EG | Không đạt | `BUG-08` | Đạt |
| `TC-M7-15` | Đăng nhập đúng đặt lại bộ đếm lần sai | Nam Anh | Chức năng – chính xác | DT | Đạt | — | Đạt |
| `TC-M7-16` | Quản trị khóa / vô hiệu hóa tài khoản nhân viên | Nam Anh | Chức năng – bảo mật | UC | Không đạt | `BUG-03` | Đạt |
| `TC-M7-17` | Chặn tạo username chứa khoảng trắng / dấu | Nam Anh | Chức năng – phù hợp | EG | Không đạt | `BUG-04` | Đạt |
| `TC-M7-18` | Giới hạn thử sai mật khẩu qua API Basic Auth | Nam Anh | Chức năng – bảo mật | EG | Không đạt | `BUG-09` | Đạt |
| `TC-M7-19` | Đổi mã phiên sau đăng nhập & hủy sau đăng xuất | Nam Anh | Chức năng – bảo mật | ST | Đạt | — | Đạt |
| `TC-M7-20` | Từ chối CAPTCHA sai và CAPTCHA dùng lại | Nam Anh | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M8-01` | Từ chối gọi REST API không gửi xác thực | Phượng | Chức năng – bảo mật | EP | Đạt | — | Đạt |
| `TC-M8-02` | Gọi REST API thành công với Basic Auth đúng | Phượng | Chức năng – phù hợp | EP | Đạt | — | Đạt |
| `TC-M8-03` | API giờ trống khớp 100% với trang đặt lịch | Phượng | Chức năng – chính xác | EP | Đạt | — | Đạt |
| `TC-M8-04` | API từ chối tạo bệnh nhân có SĐT phi số (`abc`) | Phượng | Chức năng – chính xác | EG | Không đạt | `BUG-12` | Đạt |
| `TC-M8-05` | API từ chối tạo lịch hẹn trùng giờ bác sĩ | Phượng | Tin cậy – hoàn thiện | EG | Không đạt | `BUG-13` | Đạt |

*Tổng hợp:* `Baseline 1` đạt `44/59` (`74,6%`, riêng 50 TC Chức năng `F1 = 39/50 = 78,0%`); `Baseline 2` đạt `59/59` (`100%`, `F1 = 50/50 = 100%`).

## Phụ lục B. Hồ sơ Bug Report 16 lỗi và phiếu mẫu chuẩn `BM-02`

Toàn bộ 16 lỗi được lưu trữ đầy đủ trên GitHub Issues (`#28–#50`) và xuất sang tệp `testing/evidence/BugReport.xlsx`. Bảng B.1 tóm tắt phân loại và trạng thái vòng đời sau khi xác minh trên `Baseline 2`; mục B.2 trích nguyên văn phiếu mẫu `BUG-11`.

Bảng B.1. Phân loại và trạng thái vòng đời 16 lỗi phần mềm (Baseline 1 → Baseline 2)

| Mã lỗi | Issue | Nguồn phát hiện | Module | Mức độ | Ưu tiên | Đặc tính ISO | Trạng thái `BL-2.0` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `BUG-01` | `#28` | `TC-M7-09, -10` | M7 Tài khoản | Minor | Trung bình | Tính khả dụng | Đã vá (`GP5`) & Xác minh |
| `BUG-02` | `#29` | `TC-M7-13` | M7 Tài khoản | Minor | Trung bình | Tính khả dụng | Đã vá (`GP5`) & Xác minh |
| `BUG-03` | `#30` | `TC-M7-16` | M7 Tài khoản | Major | Cao | Tính chức năng | Đã vá (`GP3`) & Xác minh |
| `BUG-04` | `#31` | `TC-M7-17` | M7 Tài khoản | Major | Trung bình | Tính chức năng | Đã vá (`GP3`) & Xác minh |
| `BUG-05` | `#33` | `TC-M1-05` | M1 Đặt lịch | Minor | Trung bình | Tính khả dụng | Đã vá (`GP5`) & Xác minh |
| `BUG-06` | `#34` | `TC-M1-07` | M1 Đặt lịch | Major | Cao | Tính chức năng | Đã vá (`GP2`) & Xác minh |
| `BUG-07` | `#35` | `TC-M2-03` | M2 Đổi / hủy | Minor | Trung bình | Tính khả dụng | Đã vá (`GP4`) & Xác minh |
| `BUG-08` | `#36` | `TC-M7-14` | M7 Tài khoản | Major | Cao | Tính chức năng | Đã vá (`GP3`) & Xác minh |
| `BUG-09` | `#38` | `TC-M7-18` | M7 Tài khoản | Major | Cao | Tính chức năng | Đã vá (`GP3`) & Xác minh |
| `BUG-10` | `#39` | `TC-M6-02` | M6 Bệnh nhân | Major | Cao | Tính chức năng | Đã vá (`GP1`) & Xác minh |
| `BUG-11` | `#40` | `TC-M6-03` | M6 Bệnh nhân | **Critical** | Cao | Tính chức năng | Đã vá (`GP1`) & Xác minh |
| `BUG-12` | `#41` | `TC-M8-04` | M8 REST API | Minor | Trung bình | Tính chức năng | Đã vá (`GP4`) & Xác minh |
| `BUG-13` | `#42` | `TC-M8-05` | M8 REST API | Major | Cao | Tính tin cậy | Đã vá (`GP2`) & Xác minh |
| `BUG-14` | `#43` | `TC-M2-04` | M2 Đổi / hủy | Major | Cao | Tính chức năng | Đã vá (`GP4`) & Xác minh |
| `BUG-15` | `#49` | Đo tin cậy `R3` | M1 Đặt lịch | Major | Cao | Tính tin cậy | Đã vá (`GP2`) & Xác minh |
| `BUG-16` | `#50` | Đo tin cậy `R2` | M8 REST API | Minor | Trung bình | Tính tin cậy | Đã vá (`GP5`) & Xác minh |

### B.2 Phiếu báo lỗi mẫu: `BUG-11` – Trang đặt lịch công khai cho phép ghi đè họ tên, SĐT của bệnh nhân khác chỉ bằng email (Issue `#40`)

- **Mã test case:** `TC-M6-03` · **Module:** M6 Bệnh nhân · **Mức độ:** `Critical` · **Ưu tiên:** `Cao`
- **Đặc tính bị ảnh hưởng:** Tính chức năng – Bảo mật (*ISO/IEC 25010: Security – Integrity*).
- **Môi trường & Điều kiện tiên quyết:** Easy!Appointments `1.6.1` (`Baseline 1`, `http://localhost:8888`), trình duyệt ẩn danh không đăng nhập; hồ sơ `bn1@test.local` đang lưu `"Một Bệnh nhân"`, SĐT `0900000001`.
- **Các bước tái hiện:** (1) Mở trang đặt lịch công khai, chọn Khám tổng quát – BS. An – khung giờ trống; (2) Nhập họ tên `"Kẻ Mạo Danh"`, SĐT `0999999999`, email `bn1@test.local` và bấm Xác nhận; (3) Mở trang Customers quản trị kiểm tra hồ sơ `bn1`.
- **Kết quả mong đợi vs. Thực tế (`Baseline 1`):** Mong đợi giữ nguyên thông tin hồ sơ `bn1` gốc; thực tế `POST /booking/register` trả `HTTP 200`, hồ sơ `bn1` (`id=7`) bị đổi thành `"Kẻ Mạo Danh"`, SĐT `0999999999` (`TC-M6-03_0.png`, `TC-M6-03_2.png`).
- **Nguyên nhân gốc & Xác minh khắc phục (`Baseline 2`):** `Booking.php:498-499, :553` và `Customers_model.php:67-69` tìm `id` theo email rồi gọi `save()` ghi đè. Sau khi áp bản vá `GP1` trên `Baseline 2` (`16/12/2026`), phép kiểm `TC-M6-03_BUG-11` xác nhận hồ sơ `bn1` được giữ nguyên vẹn `Một|Bệnh nhân|0900000001`.

## Phụ lục C. Thống kê kho minh chứng và ảnh thực nghiệm tiêu biểu

Kho bằng chứng gốc `testing/evidence/` lưu trữ hơn **280 tệp ảnh, log HTTP/CSDL, báo cáo HTML và tệp `.jtl`/`.json`** không ghi đè (Bảng C.1), tiêu biểu tại Hình C.1 đến Hình C.9.

Bảng C.1. Thống kê danh mục tệp bằng chứng thực nghiệm trong `testing/evidence/`

| Phân nhóm minh chứng | Số ảnh `.png` | Log / Dữ liệu thô | Thư mục lưu trữ đối chứng |
| --- | --- | --- | --- |
| Kết quả 59 TC (`M1` đến `M9`) | 228 ảnh | 8 tệp log + 2 biên bản `.md` | `testing/evidence/TC-M1..M9-*.png` |
| Tái hiện độc lập 16 lỗi (`10/12`) | 16 ảnh | `ket-qua-kiem-thu-lai-2026-12-10.md` | `testing/evidence/kiem-thu-lai/` |
| Đo tin cậy `R1–R3` & Khả dụng 5 người | 15 ảnh | Log `R1–R3`, bảng thô 5 người | `testing/evidence/tin-cay/`, `kha-dung/` |
| Hiệu năng Lighthouse, JMeter, RAM | 1 ảnh | 6 HTML Lighthouse, 3 HTML JMeter | `testing/evidence/`, `testing/jmeter/` |
| Selenium IDE & Dashboard tổng hợp | 7 ảnh | 6 tệp `.log` `side-runner`, `coq-chart.png` | `testing/evidence/selenium/`, `dashboard/` |
| **Tái kiểm `BL-1` & Xác minh `BL-2` (`16/12`)** | **16 ảnh** | **9 tệp `.jtl`, 5 tệp `.json`, 1 biên bản `.md`** | **`testing/evidence/xac-minh-cai-tien/`** |

![](../../testing/evidence/TC-M1-05_2.png){width=9.8cm}

Hình C.1. TC-M1-05 trên Baseline 1 (BUG-05): bỏ trống SĐT chỉ tô viền đỏ, không có vùng thông báo chữ #form-message (testing/evidence/TC-M1-05_2.png)

![](../../testing/evidence/TC-M2-04_4.png){width=9.8cm}

Hình C.2. TC-M2-04 trên Baseline 1 (BUG-14): mở sẵn trang lúc 35 phút, bấm hủy lúc còn 24 phút vẫn xóa thành công lịch hẹn (testing/evidence/TC-M2-04_4.png)

![](../../testing/evidence/TC-M6-03_0.png){width=9.8cm}

Hình C.3. TC-M6-03 trên Baseline 1 (BUG-11): hồ sơ gốc của bệnh nhân bn1 trước khi bị đặt lịch trùng email (testing/evidence/TC-M6-03_0.png)

![](../../testing/evidence/TC-M6-03_2.png){width=9.8cm}

Hình C.4. TC-M6-03 trên Baseline 1 (BUG-11): hồ sơ bn1 bị ghi đè họ tên và số điện thoại sau khi người lạ đặt lịch công khai (testing/evidence/TC-M6-03_2.png)

![](../../testing/evidence/TC-M8-05_1.png){width=10.2cm}

Hình C.5. TC-M8-05 trên Baseline 1 (BUG-13): Calendar xuất hiện 2 lịch hẹn chồng khít khung 09:00 của BS. An do tạo qua REST API (testing/evidence/TC-M8-05_1.png)

![](../../testing/evidence/TC-M3-02_1.png){width=10.2cm}

Hình C.6. TC-M3-02: Giao diện Calendar quản trị hiển thị đúng hộp thoại cảnh báo xung đột lịch Scheduling Conflict (testing/evidence/TC-M3-02_1.png)

![](../../testing/evidence/TC-M3-04_1b.png){width=10.2cm}

Hình C.7. TC-M3-04: Ràng buộc biên thời lượng lịch hẹn 4 phút bị từ chối chính xác dưới ngưỡng tối thiểu 5 phút (testing/evidence/TC-M3-04_1b.png)

![](../../testing/evidence/TC-M4-05_4.png){width=10.0cm}

Hình C.8. TC-M4-05: Chuỗi HTML/JavaScript độc hại trong tên loại khám bị escape an toàn ở bước xác nhận (testing/evidence/TC-M4-05_4.png)

![](../../testing/evidence/TC-M5-03_1.png){width=10.0cm}

Hình C.9. TC-M5-03: Máy chủ từ chối tạo mới bác sĩ trùng tên đăng nhập bs.an đã tồn tại (testing/evidence/TC-M5-03_1.png)

## Phụ lục D. Cấu hình kịch bản kiểm thử tự động và công cụ đo

### D.1 Ba dự án Selenium IDE (`smoke.side`, `quan-tri.side`, `kiem-chung-cai-tien.side`)
Bảng D.1 minh họa chuỗi 23 lệnh chuẩn của kịch bản luồng chính `TC-M1-01` trong `testing/selenium/smoke.side`. Dự án `quan-tri.side` (3 kịch bản biên M3–M5) và `kiem-chung-cai-tien.side` (tách `SMK-M1-05` 19 lệnh và `TC-M1-05-Full` 21 lệnh bổ sung kiểm chứng `waitForElementVisible css=#form-message`) tuân thủ cùng chuẩn phát lại qua `selenium-side-runner`.

Bảng D.1. Chuỗi lệnh Selenium IDE tiêu biểu của kịch bản `TC-M1-01 Dat lich hop le`

| Bước | Nhóm thao tác | Lệnh Selenium & Đích (`target`) chính | Giá trị / Điểm kiểm chứng (`assert`) |
| --- | --- | --- | --- |
| `1–7` | Mở trang & Bước 1 | `open /index.php`, `setWindowSize 1280x900`, `select id=select-service`, `select id=select-provider`, `click id=button-next-1` | Chọn `Khám tổng quát` và bác sĩ `BS. An` |
| `8–12` | Chọn ngày & giờ | `click css=.flatpickr-day:not(.flatpickr-disabled)`, `click css=#available-hours .available-hour`, `click id=button-next-2` | Tự động lấy ngày và khung giờ trống đầu tiên |
| `13–19` | Điền hồ sơ BN | `executeScript` sinh `selenium<Date.now()>@test.local`, `type` họ tên, email, `phone-number=0909000000`, `click id=button-next-3` | Sinh email động để chạy lặp không chạm `BUG-11` |
| `20–23` | Xác nhận & Kiểm tra | `waitForElementVisible` & `click id=book-appointment-submit`, `assertText css=h3.text-success` | Khớp thông báo đăng ký lịch hẹn thành công |

### D.2 Bộ sưu tập Postman REST API, JMeter và Script xác minh tự động
- **Postman (`testing/postman/`):** Gồm 9 request kiểm chứng `M8` (`GET` không xác thực cho `TC-M8-01`; 4 request `GET` Basic Auth cho `TC-M8-02`; `GET /availabilities` cho `TC-M8-03`; `POST /customers` `phone=abc` cho `TC-M8-04`; `POST /appointments` trùng giờ cho `TC-M8-05`), biến `baseUrl = http://localhost:8888/index.php/api/v1`.
- **Apache JMeter `5.6.3` (`testing/jmeter/availabilities-load.jmx`):** Thread Group `20` luồng, `ramp-up = 5s`, gọi `GET /api/v1/availabilities` kèm Basic Auth `admin`; đợt `09/12` chạy `10` vòng (`200` req/lần); đợt đối chứng `16/12` xuất 6 tệp `.jtl` gốc cho Loạt A (`3×200` req) và Loạt B (`3×80` req tách cửa sổ 120s).
- **Script đo tin cậy & xác minh CAPA:** `testing/tin-cay/do-tin-cay.bat` (`r12.sh`, `r3.py`, `r3q.sql`) và `testing/xac-minh-cai-tien/chay-kiem-chung.py` (tự động kiểm chứng trọn gói 19 mục Trước – Sau giữa `Baseline 1` và `Baseline 2`).

## Phụ lục E. Hồ sơ thử nghiệm khả dụng với 5 người dùng mới

### E.1 Thẻ nhiệm vụ và quy tắc quan sát khách quan (`09/12/2026`)
- **Thẻ nhiệm vụ chính `N1`:** *"Bạn là bệnh nhân muốn đặt Khám tổng quát với BS. Nguyễn Văn An vào ngày 15/12/2026 theo giờ Việt Nam ghi trên thẻ. Hãy tự thao tác và nói ra suy nghĩ của bạn; người quan sát không hướng dẫn trong lúc làm (dừng nếu quá 6 phút)."* Nhiệm vụ phụ sau `N1`: `N2` (đổi lịch qua link Mailpit) và `N3` (hủy lịch với lý do bận việc).

### E.2 Bảng dữ liệu thực nghiệm 5 người dùng và biên bản hậu kiểm (`12/12/2026`)
Bảng E.1 trình bày dữ liệu của 5 người tham gia sau đợt kiểm toán hậu kiểm đối chiếu CSDL ngày `12/12/2026` (`NC-04`): xác nhận giữ thời gian theo cột bấm giờ (trung vị `135 giây`), đính chính cột `"Để UTC?"` của `ND1, ND5` thành `"Không"` do hồ sơ CSDL lưu đúng `Asia/Ho_Chi_Minh` (`KD-5 = 0/5`, dù `4/5` người phản ánh ô Timezone gây bối rối), điền rõ `0` thao tác sai cho `ND2, ND4`, và xác nhận chỉ **`1/5` người (`ND2`)** hoàn thành đúng thẻ nhiệm vụ không cần trợ giúp (`U1b = 1/5`, điểm `SUS` trung bình `68,5`). Hình E.1 và Hình E.2 là ảnh chụp Calendar đối chứng các lịch hẹn thực tế do người thử tạo ra.

Bảng E.1. Kết quả thực nghiệm khả dụng của 5 người dùng mới (đã hậu kiểm đối chiếu CSDL ngày 12/12/2026)

| Mã ND | Tuổi | Quen web | Ít tiếng Anh | Thời gian `N1` | Tự hoàn thành? | Bản ghi lịch thực tế trong CSDL (`15/12`) | Lần sai | Để UTC? | `N2 / N3` | Điểm SUS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ND1` | 36 | 2/5 | Có | `107 s` | Có trợ giúp | `08:00`, BS. An, Khám tổng quát (đúng) | 7 | Không | Không / Không | `67,5` |
| `ND2` | 20 | 5/5 | Không | `200 s` | **Có (đúng)** | `08:30`, BS. An, Khám tổng quát (đúng) | 0 | Không | Không / Không | `72,5` |
| `ND3` | 24 | 4/5 | Không | `135 s` | Có trợ giúp | Đã xóa sau khi hoàn tất hủy ở nhiệm vụ `N3` | 2 | Không | Không / Có | `72,5` |
| `ND4` | 27 | 3/5 | Có | `122 s` | Tự làm (nhầm) | `09:30`, **BS. Bình, Tư vấn dinh dưỡng** (nhầm) | 0 | Không | Không / Không | `72,5` |
| `ND5` | 30 | 3/5 | Có | `187 s` | Có trợ giúp | `10:30`, **BS. Bình, Khám nhi** (nhầm giờ, BS, khám) | 2 | Không | Không / Không | `57,5` |

![](../../testing/evidence/kha-dung/KD-lich-le-tan.png){width=12.0cm}

Hình E.1. Calendar của tài khoản lễ tân letan.ha: hiển thị đúng 2 lịch hẹn của ND1 (08:00) và ND2 (08:30) với BS. An ngày 15/12 theo đúng phân quyền (testing/evidence/kha-dung/KD-lich-le-tan.png)

![](../../testing/evidence/kha-dung/KD-lich-admin.png){width=12.0cm}

Hình E.2. Calendar của tài khoản admin: đối chứng đầy đủ 4 lịch hẹn còn lại của ND1, ND2 (BS. An) và ND4, ND5 đặt nhầm sang BS. Bình ngày 15/12 (testing/evidence/kha-dung/KD-lich-admin.png)

## Phụ lục F. Hồ sơ tình huống 6 công cụ SQA cho chức năng đăng nhập

Hồ sơ đầy đủ lưu tại `docs/06-qc-dang-nhap-xac-thuc.md`. Dưới đây là quy trình 10 bước `QT-DN` (Bảng F.1), kết quả kiểm tra 28 mục checklist bảo mật đăng nhập (Bảng F.2) và bảng trạng thái xác nhận thực nghiệm **`11/12`** phát hiện phân tích tĩnh (Bảng F.3).

Bảng F.1. Quy trình kiểm soát chất lượng chức năng đăng nhập 10 bước (`QT-DN`)

| Bước | Hoạt động chính | Đầu vào | Đầu ra chuẩn hóa | Phụ trách | Điều kiện cổng chuyển bước |
| --- | --- | --- | --- | --- | --- |
| `B1` | Xác định yêu cầu đăng nhập | Đề bài, mã `1.6.1` | Danh mục yêu cầu xác thực, khóa, phiên | Nam Anh | Trưởng nhóm duyệt danh mục |
| `B2` | Phân tích tĩnh mã nguồn | 9 tệp đăng nhập, `BM-03` | 12 phiếu `SA-01..SA-12` + log PHPStan | Nam Anh, Hoàn | Mỗi phiếu có `file:dòng` & TC |
| `B3` | Thiết kế test case mở rộng | Yêu cầu `B1`, phiếu `B2` | 20 TC M7 (`6` gốc + `14` bổ sung) | Phượng, Nam Anh | Phủ đủ lớp hợp lệ & tấn công |
| `B4` | Rà soát ngang hàng (Review) | 20 TC M7, `CL-01..28` | Biên bản duyệt Issue `#3`, PR `#14` | Hoàn, Nam Anh | Đóng `100%` góp ý mở (`BL-0.1`) |
| `B5` | Khởi tạo môi trường chuẩn | `env/`, `seed-data.php` | Container cổng `8888`, 7 tài khoản mẫu | Nam Anh | Smoke test `TC-M7-01` đạt |
| `B6` | Thực thi TC & Checklist | TC & Checklist đã duyệt | Nhật ký `BM-01`, 83 ảnh + log `CL` | Phượng, Nam Anh | `100%` mục có bằng chứng gốc |
| `B7` | Lập phiếu báo lỗi `BM-02` | Các TC Không đạt | 6 Issues lỗi đăng nhập (`BUG-01..04, 08, 09`) | Người chạy test | Đủ 15 trường YAML bắt buộc |
| `B8` | Phân loại & Truy vết RCA | Issues mới, mã nguồn | Mức độ `Severity`, nhãn ISO, `file:dòng` | Nam Anh | Xác nhận khớp hành vi chạy |
| `B9` | Khắc phục & Kiểm thử lại | Bản cài sạch & `BL-2.0` | Tái hiện `10/12`; vá `GP3, GP5` & xác minh `16/12` | Cả nhóm | `100%` TC M7 chuyển sang Đạt |
| `B10` | Tổng hợp báo cáo `BM-04` | `BM-01..03`, log xác minh | Số đo `F3`, `PM-03`, Dashboard & Báo cáo | Nam Anh | Đồng bộ `100%` giữa các bảng |

Bảng F.2. Kết quả kiểm tra 28 mục Checklist bảo mật đăng nhập (`CL-01` đến `CL-28`) trên Baseline 1

| Mã CL | Nội dung mục kiểm tra bảo mật | Kết quả `BL-1` | Bằng chứng thực nghiệm gốc |
| --- | --- | --- | --- |
| `CL-01` | Mật khẩu lưu dạng băm mạnh | Đạt | Cả 7 tài khoản trong `ea_user_settings` dùng `bcrypt cost=12` (`$2y$12$`, 60 ký tự) |
| `CL-02` | Kiểm tra độ dài mật khẩu tối thiểu | Đạt | Mật khẩu `6` ký tự bị chặn `HTTP 400` (`< 7` ký tự); `TC-M5-02` Đạt |
| `CL-03` | Yêu cầu độ phức tạp mật khẩu | Không đạt | Tạo được tài khoản với mật khẩu thuần số `1234567` (`HTTP 201`, `CL-03_1.png`) |
| `CL-04` | Phân biệt chữ hoa / thường ở mật khẩu | Đạt | `TC-M7-08` Đạt |
| `CL-05` | Xử lý rõ ràng biên độ dài tối đa | Đạt | `TC-M7-12`: `100` ký tự đăng nhập được, `101` ký tự bị từ chối |
| `CL-06` | Có giới hạn số lần đăng nhập sai | Đạt | `TC-M7-03`: lần sai thứ 6 từ cùng 1 IP bị chặn `HTTP 429` |
| `CL-07` | Khóa theo tài khoản, không chỉ theo IP | Không đạt | `TC-M7-14` Fail (`BUG-08` – đã khắc phục ở `Baseline 2`) |
| `CL-08` | Quản trị khóa / vô hiệu hóa được TK | Không đạt | `TC-M7-16` Fail (`BUG-03` – đã khắc phục ở `Baseline 2`) |
| `CL-09` | Thông báo khóa nêu rõ thời gian mở | Không đạt | `TC-M7-13` Fail (`BUG-02` – đã khắc phục ở `Baseline 2`) |
| `CL-10` | Giới hạn lần sai áp dụng cho cả API | Không đạt | `TC-M7-18` Fail (`BUG-09` – đã khắc phục ở `Baseline 2`) |
| `CL-11` | CAPTCHA bật được và chỉ dùng một lần | Đạt | `TC-M7-20` Đạt |
| `CL-12` | Lỗi ghi cache không làm tắt cơ chế khóa | Không đạt | Kiểm `12/12` (`CL-12_log.txt`): `chmod 555 storage/cache` → 7 lần sai liên tiếp không bị chặn (`SA-03`) |
| `CL-13` | Sai username và sai mật khẩu đồng nhất câu báo | Đạt | `TC-M7-02` Đạt (`"Invalid credentials provided"`) |
| `CL-14` | Thời gian phản hồi không lộ username tồn tại | Không đạt | 10 cặp đo: tên không tồn tại trung vị `239 ms` vs. tên tồn tại `354 ms` (lệch `~115 ms` do băm bcrypt) |
| `CL-15` | Kiểm tra dữ liệu đăng nhập ở phía server | Đạt | `TC-M7-10`: máy chủ chặn ký tự cấm (dù cách hiển thị sinh `BUG-01`) |
| `CL-16` | Chống tấn công SQL Injection đăng nhập | Đạt | `TC-M7-11` Đạt |
| `CL-17` | Lỗi định dạng hiển thị đồng nhất sai mật khẩu | Không đạt | `TC-M7-10` Fail (`BUG-01` – đã khắc phục ở `Baseline 2`) |
| `CL-18` | Quy tắc username lúc tạo khớp lúc đăng nhập | Không đạt | `TC-M7-17` Fail (`BUG-04` – đã khắc phục ở `Baseline 2`) |
| `CL-19` | Đổi mã định danh phiên sau khi đăng nhập | Đạt | `TC-M7-19` bước 1–2 Đạt |
| `CL-20` | Hủy phiên phía máy chủ khi đăng xuất | Đạt | `TC-M7-19` bước 3 Đạt |
| `CL-21` | Cookie có đủ cờ `HttpOnly, SameSite, Secure` | Đạt một phần | Có `HttpOnly` và `SameSite=Lax`; `Secure=False` trên HTTP nội bộ (`config.php:432`) |
| `CL-22` | Hết hạn phiên khi không hoạt động ngắn hạn | Không đạt | `sess_expiration = 604800` (7 ngày), thiếu cơ chế idle timeout riêng |
| `CL-23` | Chống CSRF ở biểu mẫu `POST /login/validate` | Đạt | Bỏ `csrf_token` bị chặn ngay với `HTTP 403` |
| `CL-24` | Liên kết quên mật khẩu chỉ dùng được một lần | Đạt | `TC-M7-04` Đạt |
| `CL-25` | Quên mật khẩu không tiết lộ tài khoản tồn tại | Đạt | Cả 3 trường hợp đều trả `HTTP 200 {"success":true}`, chỉ gửi thư khi khớp thật |
| `CL-26` | Giới hạn riêng tần suất yêu cầu quên mật khẩu | Không đạt | Gửi lọt 10 thư liên tiếp, chỉ dừng khi chạm ngưỡng chung `100 req/120s/IP` |
| `CL-27` | Đặt lại mật khẩu tự động thu hồi phiên cũ | Không đạt | Sau khi đổi mật khẩu qua email, phiên trình duyệt cũ của `bs.binh` vẫn mở được `/calendar` |
| `CL-28` | Ghi log sự kiện đăng nhập và không lộ mật khẩu | Đạt một phần | Không lộ mật khẩu trong log, nhưng `log_threshold=1` chỉ ghi khi vượt ngưỡng khóa IP |

*Tổng hợp 28 mục trên `Baseline 1`:* **14 Đạt, 2 Đạt một phần, 12 Không đạt**.

Bảng F.3. Trạng thái xác nhận thực nghiệm đồng bộ của 12 phát hiện phân tích tĩnh (`SA-01` đến `SA-12`)

| Mã SA | Trạng thái cuối cùng | Căn cứ xác nhận thực nghiệm gốc (Baseline 1) & Xử lý ở Baseline 2 |
| --- | --- | --- |
| `SA-01` | **Đã xác nhận** | Xác nhận bởi `TC-M7-14` (`BUG-08`), `TC-M7-16` (`BUG-03`), `CL-07, CL-08` (đã vá bởi `GP3`) |
| `SA-02` | **Đã xác nhận** | Xác nhận bởi `TC-M7-13` (`BUG-02`: tự gia hạn 5 phút khi thử lại) & `BUG-01` (đã vá bởi `GP5`) |
| `SA-03` | **Đã xác nhận** | Xác nhận ngày `12/12/2026` qua `CL-12` (`chmod 555 storage/cache` làm tắt giới hạn khóa đăng nhập) |
| `SA-04` | **Đã xác nhận** | Xác nhận bởi `TC-M7-18` (`BUG-09`: Basic Auth API không giới hạn lần sai) & `CL-10` (đã vá bởi `GP3`) |
| `SA-05` | **Đã xác nhận** | Xác nhận bởi `CL-14`: chênh lệch trung vị `~115 ms` giữa tài khoản tồn tại và không tồn tại |
| `SA-06` | **Đã xác nhận** | Xác nhận bởi `TC-M7-17` (`BUG-04`: lệch regex username lúc tạo và lúc đăng nhập) (đã vá bởi `GP3`) |
| `SA-07` | **Đã xác nhận** | Xác nhận bởi `TC-M7-09, -10` (`BUG-01`) và `TC-M7-13` (`BUG-02`) (đã vá bởi `GP5`) |
| `SA-08` | **Đã xác nhận** | Xác nhận bởi `CL-03`: hệ thống chấp nhận mật khẩu yếu `1234567` |
| `SA-09` | **Đã xác nhận** | Xác nhận bởi `CL-21` (`Secure=False` trên HTTP) và `CL-22` (thời hạn phiên 168 giờ) |
| `SA-10` | **Đã xác nhận** | Xác nhận hoàn toàn ngày `16/12/2026`: điều hướng cross-site top-level GET tới `/index.php/logout` gửi kèm cookie `SameSite=Lax` và hủy phiên `admin` (Hình 4.5); `Baseline 2` đã chặn với `HTTP 403` |
| `SA-11` | **Đã xác nhận** | Xác nhận bởi `CL-26` (không giới hạn riêng quên mật khẩu) và `CL-27` (không hủy phiên cũ) |
| `SA-12` | **Giữ nguyên (đọc mã)** | Nhận xét tĩnh về trùng lặp mã giữa 3 model người dùng (thuộc đặc tính Bảo trì, không chạy test động) |

*Tổng hợp nhất quán:* **`11/12` (`91,7%`) phát hiện phân tích tĩnh đã được xác nhận hoàn toàn bằng thực nghiệm, `0` bị bác bỏ, `1/12` (`SA-12`) giữ ở mức nhận xét đọc mã về tính bảo trì**.

## Phụ lục G. Kết quả kiểm tra đạo văn (Turnitin)

Báo cáo phiên bản chỉnh sửa `v2.0` đã được kiểm tra mức độ tương đồng qua cổng Turnitin trên LMS của giảng viên tại [Báo cáo kiểm tra đạo văn Turnitin – Mã bài nộp 3118469502](https://ev.turnitin.com/app/carta/en_us/?student_user=1&o=3118469502&u=1188248217&lang=en_us&ro=103).

Kết quả kiểm tra ngày `18/12/2026` (mã bài nộp `3118469502`, `99 trang`, `34.491 từ`): **tổng tỉ lệ tương đồng đạt `7%`** (đạt tốt dưới ngưỡng `< 20%`); nguồn đơn lẻ cao nhất là `tailieu.vn` chiếm `3%` (`< 5%`), tất cả các nguồn còn lại (`Phenikaa University`, `www.timtailieu.vn`, `123docz.net`, `dulieu.tailieuhoctap.vn`, `www.slideshare.net`, `github.com`, `docplayer.net`) đều `< 1%` (Hình G.1).

![](../../testing/evidence/turnitin-2026-12-18.png){width=12.5cm}

Hình G.1. Kết quả kiểm tra đạo văn bản chỉnh sửa v2.0 trên cổng Turnitin của giảng viên ngày 18/12/2026: tổng tỉ lệ tương đồng Match Overview đạt 7% (testing/evidence/turnitin-2026-12-18.png)
