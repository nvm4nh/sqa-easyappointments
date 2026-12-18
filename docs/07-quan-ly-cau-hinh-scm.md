# Kế hoạch và Sổ đăng ký Quản lý Cấu hình Phần mềm (Software Configuration Management – SCM)

**Mã tài liệu:** `SQA-SCM-01` · **Phiên bản:** `2.0` · **Ngày hiệu lực:** `16/12/2026`  
**Người lập:** Khiếu Hoàng Nam Anh (Trưởng nhóm QA / Quản trị cấu hình) · **Người rà soát:** Phan Tấn Nhật Hoàn, Trần Yến Phượng  
**Tham chiếu tiêu chuẩn:** Galin (2004) Chương 18–19; ISO 9000-3 (Mục 4.5 Kiểm soát tài liệu & 4.8 Định danh/Truy vết); CMMI Cấp độ 2 – Vùng quy trình `CM` (Configuration Management).

---

## 1. Danh mục Hạng mục Cấu hình Phần mềm (Software Configuration Items – SCI)

Mọi thành phần tạo nên môi trường kiểm thử, dữ liệu chuẩn, kịch bản đo lường, bằng chứng thực nghiệm, bản vá khắc phục và tài liệu báo cáo đều được định danh duy nhất theo quy tắc `SCI-<Nhóm>-<Số>`:

| Mã SCI | Tên hạng mục cấu hình | Đường dẫn / Nơi lưu trữ | Chủ sở hữu | Quy tắc đặt phiên bản / định danh |
| --- | --- | --- | --- | --- |
| `SCI-ENV-01` | Môi trường Docker Baseline 1 (bản gốc 1.6.1) | `env/Dockerfile`, `env/docker-compose.yml`, `env/config/*` | Nam Anh | Ghim cứng `EA_VERSION=1.6.1`, `php:8.3-apache`, `mysql:8.0` |
| `SCI-ENV-02` | Bộ dữ liệu kiểm thử chuẩn hóa (Seed Data) | `env/seed/seed-data.php`, `env/seed.bat`, `env/reset.bat` | Nam Anh | Bất biến theo kịch bản phòng khám (2 bác sĩ, 1 lễ tân, 4 loại khám, 3 BN) |
| `SCI-PATCH-01` | Gói bản vá cải tiến CAPA (Baseline 2) | `env/docker-compose.cai-tien.yml`, `env/cai-tien/overlay/*` | Nam Anh | Ánh xạ 1-1 với `GP1–GP6` và `BUG-01..BUG-16`, gắn chỉ đọc (`:ro`) |
| `SCI-UI-01` | Giao diện đề xuất phòng khám (`phongkham`) | `giao-dien-moi/theme/phongkham.css`, `env/docker-compose.giao-dien.yml` | Nam Anh | Tách riêng file cấu hình nạp chồng, không sửa theme `default` |
| `SCI-DOC-01` | Đề bài, Kế hoạch QA/QC & Nhật ký quyết định | `docs/00-de-bai.md` đến `docs/03-nhat-ky-quyet-dinh.md` | Nam Anh | Theo dõi lịch sử sửa đổi qua Git Pull Request |
| `SCI-DOC-02` | Hồ sơ quy trình, biểu mẫu, checklist QC đăng nhập | `docs/06-qc-dang-nhap-xac-thuc.md` (`QT-DN`, `HD-01..05`, `BM-01..04`, `CL-01..28`) | Nam Anh, Hoàn | Duyệt chéo trước khi thực thi (Issue `#3`, PR `#14`) |
| `SCI-TC-01` | Bộ 59 Test Case & Ma trận truy vết | `docs/04-danh-sach-test-case.md`, Sheet `Test case` | Cả nhóm | Mã `TC-M<1..9>-<01..20>` |
| `SCI-AUT-01` | Kịch bản kiểm thử tự động Selenium, Postman, JMeter, Tin cậy | `testing/selenium/*.side`, `testing/postman/*`, `testing/jmeter/*.jmx`, `testing/tin-cay/*` | Hoàn, Phượng, Nam Anh | Phiên bản hóa theo baseline kiểm thử |
| `SCI-AUT-02` | Bộ kiểm thử xác minh đối chứng CAPA (GP7) | `testing/xac-minh-cai-tien/chay-kiem-chung.py` | Cả nhóm | Chạy đồng nhất trên `baseline1` và `baseline2` |
| `SCI-BUG-01` | Hồ sơ 16 phiếu báo lỗi & 12 phiếu phân tích tĩnh | GitHub Issues `#15–#26` (`SA-01..12`), `#28–#50` (`BUG-01..16`), `testing/evidence/BugReport.xlsx` | Cả nhóm | Mẫu `.github/ISSUE_TEMPLATE/bug_report.yml` |
| `SCI-EVI-01` | Kho bằng chứng thực nghiệm gốc (ảnh, log, `.jtl`, `.json`) | `testing/evidence/**` (hơn 280 tệp) | Cả nhóm | Quy ước `TC-Mx-yy_<bước>.png`, không ghi đè minh chứng gốc |
| `SCI-RPT-01` | Báo cáo tổng kết đồ án & Bản giải trình phản biện | `report/ban-nhap/*`, File Word chính thức `v1.0` → `v2.0` | Nam Anh | Kiểm soát phiên bản tài liệu ở Mục 4 |

---

## 2. Xác lập Baseline và Quản lý Bản phát hành (Baselines & Release Management)

Nhóm thiết lập **04 mốc Baseline chính thức** gắn với vòng đời đảm bảo và kiểm soát chất lượng:

| Mã Baseline | Git Tag / Định danh phát hành | Ngày xác lập | Phạm vi hạng mục đóng băng | Điều kiện cổng chất lượng (Quality Gate) để xác lập |
| --- | --- | --- | --- | --- |
| **`BL-0.1`** | `v0.1-plan-approved` | `03/12/2026` | `SCI-ENV-01`, `SCI-ENV-02`, `SCI-DOC-01`, `SCI-DOC-02`, `SCI-TC-01` (59 TC) | Smoke test Docker đạt; giảng viên duyệt công cụ ngoài bài giảng (Issue `#2`); hoàn tất peer review 59 TC & checklist 28 mục (Issue `#3`, PR `#14`). |
| **`BL-1.0`** | `v1.0-qc-executed` | `10/12/2026` | Kết quả thực thi 59/59 TC, 16 lỗi `BUG-01..16`, số đo 4 đặc tính ISO 9126, tái hiện 16/16 lỗi trên bản cài sạch | 100% TC có minh chứng; 16/16 lỗi tái hiện độc lập thành công (`ket-qua-kiem-thu-lai-2026-12-10.md`, PR `#51`, `#52`). |
| **`BL-1.1`** | `v1.1-audit-pre-defense` | `12/12/2026` | Bổ sung `quan-tri.side` (M3–M5), kiểm tra `CL-12` xác nhận `SA-03`, biên bản soát lại bảng khả dụng `E.6` | 6 kịch bản Selenium chạy 3 lần đạt 100%; kiểm tra đạo văn Turnitin đạt 8% (< 20%) ngày `14/12/2026` (PR `#53`). |
| **`BL-2.0`** | `v2.0-capa-verified` | `16/12/2026` | Gói bản vá `SCI-PATCH-01` (`GP1–GP6`), bộ xác minh tự động `SCI-AUT-02` (`GP7`), thực nghiệm JMeter tách mã HTTP, báo cáo `v2.0` & Bản giải trình | 19/19 mục kiểm chứng CAPA chuyển sang `PASS` trên Baseline 2 (0 lỗi Critical/Major, `R2=0`, `R3=0`, `U2=100/100`), không phát sinh lỗi hồi quy. |

---

## 3. Quy trình và Nhật ký Kiểm soát Thay đổi (Change Control Log)

Mọi thay đổi đối với hạng mục cấu hình đã vào baseline đều phải đi qua quy trình 4 bước: **(1) Yêu cầu thay đổi (Change Request – CR) → (2) Đánh giá tác động (Impact Analysis bởi Trưởng nhóm QA) → (3) Thực hiện trên nhánh riêng & tạo Pull Request → (4) Kiểm chứng hồi quy và cập nhật Nhật ký cấu hình**.

| Mã CR | Ngày | Hạng mục bị ảnh hưởng | Lý do thay đổi & Phân tích tác động | Minh chứng phê duyệt / thực thi |
| --- | --- | --- | --- | --- |
| `CR-01` | `02/12/2026` | `SCI-ENV-01` | Bản `docker-compose.yml` dev gốc của Easy!Appointments (PHP 8.5) lỗi `ERR_CONNECTION_REFUSED` trên Windows → chuyển sang gói release chính thức `1.6.1` trên `php:8.3-apache`. | Nhật ký quyết định `02/12`, commit `ef3526d` |
| `CR-02` | `03/12/2026` | `SCI-TC-01`, `SCI-DOC-02` | Phân tích tĩnh mã nguồn đăng nhập phát hiện không có khóa tài khoản (`SA-01..12`) → mở rộng phạm vi M7 từ 6 lên 20 TC (+14 TC đăng nhập, tổng 59 TC). | PR `#14`, commit `bbe86c2`, Issue `#15–#26` |
| `CR-03` | `05/12/2026` | `SCI-TC-01`, `SCI-EVI-01` | Điều chỉnh điều kiện môi trường cho `TC-M9-01`, `TC-M2-04` (thêm ngoại lệ giờ làm tối Thứ 7 và xóa ngay sau khi chụp minh chứng để không làm bẩn baseline dữ liệu mẫu). | Commit `ff081c5`, `e5013f8` |
| `CR-04` | `10–12/12/2026` | `SCI-AUT-01`, `SCI-EVI-01` | Mở rộng tự động hóa hồi quy cho quản trị M3–M5 (`quan-tri.side`), kiểm chứng bổ sung `CL-12` (`SA-03`) và hậu kiểm bảng ghi khả dụng (`KD-5`). | PR `#53`, commit `9c84869`, `b80773d` |
| `CR-05` | `16/12/2026` | `SCI-PATCH-01`, `SCI-AUT-02` | Tiếp thu phản biện kín: giữ nguyên `Baseline 1` làm đối chứng, bổ sung `Baseline 2` (`docker-compose.cai-tien.yml`) thực thi khắc phục `GP1–GP6` và xác minh tự động `GP7`. | `env/cai-tien/`, `testing/xac-minh-cai-tien/` |
| `CR-06` | `16/12/2026` | `SCI-RPT-01` | Đồng bộ nhất quán số liệu thực nghiệm (`F1=78,0%` cho 50 TC chức năng vs `74,6%` tổng 59 TC; `11/12` SA xác nhận; tách `HTTP 200` và `HTTP 429` trong JMeter `E2`; tách `SMK-M1-05` và `TC-M1-05-Full`), bổ sung SCM, CoQ, Process Metrics, CMMI & ISO 9000-3. | Báo cáo `v2.0` & Bản giải trình phản biện kín |

---

## 4. Kiểm soát Tài liệu (Documentation Control – Galin Chương 19)

| Phiên bản báo cáo | Ngày phát hành | Tác giả / Người duyệt | Mô tả thay đổi chính | Trạng thái lưu trữ |
| --- | --- | --- | --- | --- |
| `v0.5` (Bản nháp 1) | `09/12/2026` | Nam Anh, Phượng | Khung 5 chương (47 trang), kết quả 59 TC, khả dụng, tin cậy R1–R3 | Lưu trữ lịch sử (`Bao-cao-ban-nhap-2026-12-09.docx`) |
| `v0.9` (Bản nháp 2) | `10/12/2026` | Cả nhóm | Ghép đủ Chương 1, M3–M8, Selenium `smoke.side`, JMeter, Lighthouse, Phụ lục A–F | Lưu trữ lịch sử (`Bao-cao-ban-nhap-2026-12-10.docx`) |
| `v1.0` (Nộp lần 1) | `14/12/2026` | Nam Anh duyệt | Bổ sung ma trận truy vết, `quan-tri.side`, `CL-12`, kiểm tra Turnitin 8% | Bản gửi phản biện kín |
| `v2.0` (Chỉnh sửa sau phản biện) | `16/12/2026` | Cả nhóm rà soát, Nam Anh ký duyệt | Giải trình và khắc phục toàn diện 07 nội dung phản biện kín; bổ sung thực nghiệm Baseline 2 (`GP1–GP7`); rút gọn súc tích dưới 100 trang | **Bản chính thức hiện hành** |
