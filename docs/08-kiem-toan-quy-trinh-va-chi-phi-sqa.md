# Hồ sơ Kiểm toán Quy trình, Tiêu chuẩn, Đo lường Quy trình và Chi phí Chất lượng (SQA Governance Record)

**Mã tài liệu:** `SQA-GOV-02` · **Phiên bản:** `2.0` · **Ngày lập:** `16/12/2026`  
**Áp dụng cho:** Đồ án SQA/QC – Hệ thống đặt lịch khám bệnh trực tuyến Easy!Appointments 1.6.1  
**Cơ sở lý thuyết:** Galin (2004) Chương 2, 21, 22, 23, 24, 25; ISO 9000-3 (ISO/IEC 90003); CMMI for Development; ISO/IEC 9126-1.

---

## 1. Vận dụng ISO 9000-3 và CMMI cho Dự án Quy mô Nhỏ & Phân định Vai trò (RACI)

### 1.1 Ánh xạ vận dụng ISO 9000-3 cho dự án kiểm định chất lượng quy mô 3 thành viên

| Nhóm yêu cầu ISO 9000-3 | Nội dung cốt lõi cho dự án nhỏ | Hiện thực hóa và minh chứng trong đồ án |
| --- | --- | --- |
| **Trách nhiệm quản lý & Tổ chức** (Mục 4.1) | Xác định rõ chính sách chất lượng, độc lập tương đối giữa người thực thi và người kiểm duyệt | Tách vai trò người thiết kế/chạy module với người rà soát chéo (`Bảng RACI`); Trưởng nhóm QA phê duyệt phân loại mức độ lỗi độc lập (`03-nhat-ky-quyet-dinh.md`). |
| **Hệ thống chất lượng & Lập kế hoạch** (Mục 4.2) | Lập kế hoạch chất lượng ngay từ đầu dự án với ngưỡng đo và tiêu chí cổng (Entry/Exit) | `docs/01-ke-hoach-qaqc.md` (lập `02/12/2026`), 13 chỉ số chất lượng sản phẩm + 10 chỉ số quy trình có ngưỡng định lượng. |
| **Xem xét yêu cầu / hợp đồng** (Mục 4.3) | Đối chiếu yêu cầu nghiệp vụ của bên sử dụng với khả năng đáp ứng của hệ thống | Ánh xạ 6 thực thể phòng khám (Bảng 2.1) và 26 yêu cầu chức năng `YC-01..YC-26` từ đề bài + mã nguồn `1.6.1` trước khi viết test case. |
| **Kiểm soát tài liệu & dữ liệu** (Mục 4.5) | Quy định soạn thảo, xét duyệt, định danh phiên bản tài liệu và biểu mẫu | `docs/07-quan-ly-cau-hinh-scm.md` Mục 4; bộ quy trình `QT-DN`, hướng dẫn `HD-01..05`, biểu mẫu `BM-01..04`. |
| **Định danh, truy vết & Quản lý cấu hình** (Mục 4.8, 6.1) | Định danh hạng mục cấu hình, thiết lập baseline, kiểm soát thay đổi | 12 nhóm `SCI-*`, 4 mốc baseline `BL-0.1` đến `BL-2.0`, 6 phiếu thay đổi `CR-01..CR-06`, ma trận truy vết hai chiều `YC ↔ TC ↔ BUG ↔ GP`. |
| **Xác minh, Thẩm định & Kiểm thử** (Mục 4.10, 5.7) | Kết hợp review/phân tích tĩnh (Verification) với kiểm thử thực nghiệm và người dùng (Validation) | Peer review 59 TC (`03/12`), rà soát tĩnh 12 phát hiện `SA-01..12` + PHPStan, chạy 59 TC, đo R1–R3, JMeter, Lighthouse và thử khả dụng 5 người dùng thật. |
| **Kiểm soát sản phẩm không phù hợp & Hành động khắc phục – phòng ngừa (CAPA)** (Mục 4.13, 4.14) | Ghi nhận lỗi, truy nguyên nhân gốc, thực hiện khắc phục và xác minh lại hiệu quả | 16 phiếu `BUG-01..16`, 5 nhóm nguyên nhân gốc dẫn `file:dòng`, xây dựng gói bản vá `Baseline 2` (`GP1–GP6`) và chạy bộ xác minh tự động `GP7` (`19/19` đạt). |

### 1.2 Vận dụng mô hình trưởng thành năng lực CMMI (Cấp độ 2 – Managed & một phần Cấp độ 3 – Defined)

Đối với nhóm dự án nhỏ (3 sinh viên, chu kỳ 2 tuần), việc áp dụng toàn bộ 22 vùng quy trình CMMI là quá tải; nhóm thực hiện **cắt giảm hợp lý (Process Tailoring)** tập trung vào **07 vùng quy trình (Process Areas – PA)** trọng yếu:

| Vùng quy trình CMMI | Cấp độ | Mục tiêu áp dụng (Tailored Goals) | Sản phẩm thực tế kiểm chứng |
| --- | --- | --- | --- |
| **PP** (*Project Planning*) | Level 2 | Ước lượng phạm vi 9 module, phân bổ 72 đầu việc, lập lịch và nhận diện 5 rủi ro chính | `01-ke-hoach-qaqc.md`, 2 bảng Google Sheets theo dõi đầu việc, Bảng 2.8–2.11 |
| **PMC** (*Project Monitoring & Control*) | Level 2 | Theo dõi tiến độ qua GitHub Milestones/Issues, họp chốt quyết định và xử lý sai lệch | Issues `#1–#13`, 2 Milestones, `03-nhat-ky-quyet-dinh.md` |
| **CM** (*Configuration Management*) | Level 2 | Định danh `SCI`, thiết lập 4 baselines (`BL-0.1..BL-2.0`), kiểm soát PR & thay đổi `CR` | `07-quan-ly-cau-hinh-scm.md`, 12 PRs, `docker-compose.cai-tien.yml` |
| **PPQA** (*Process & Product Quality Assurance*) | Level 2 | Kiểm toán khách quan sự tuân thủ quy trình, biểu mẫu, quy ước minh chứng và số liệu | Checklist cổng chất lượng `report/ra-soat-tong.md`, hậu kiểm bảng khả dụng `E.6` (`12/12`) |
| **MA** (*Measurement & Analysis*) | Level 2 | Thu thập đồng thời Product Metrics (13 chỉ số ISO 9126) và Process Metrics (10 chỉ số) | Bảng 3.5, Bảng Process Metrics (Mục 3 tài liệu này), Dashboard |
| **VER** (*Verification*) | Level 3 | Rà soát ngang hàng (Peer Review) và phân tích tĩnh mã nguồn trước khi chạy kiểm thử | Issue `#3` (review chéo 59 TC), 12 phiếu `SA-01..SA-12`, log PHPStan mức 5 |
| **VAL** (*Validation*) | Level 3 | Thẩm định hệ thống trong kịch bản vận hành phòng khám thật với người dùng cuối | 59 TC nghiệp vụ, đo đồng thời `R3`, thử nghiệm khả dụng 5 người mới + thang SUS |

### 1.3 Ma trận phân định vai trò và trách nhiệm các bên liên quan (RACI)

*(R = Responsible – Trực tiếp thực hiện; A = Accountable – Chịu trách nhiệm giải trình/phê duyệt; C = Consulted – Tham vấn chuyên môn; I = Informed – Được thông báo)*

| Hoạt động trong vòng đời SQA/QC | Giảng viên HD / Phản biện (Sponsor & Auditor) | Đại diện Phòng khám & 5 Người dùng thử (Stakeholder) | Nam Anh (QA Lead & SCM Manager) | Nhật Hoàn (SQA Reviewer & Automation) | Yến Phượng (QC Performance & API Analyst) |
| --- | --- | --- | --- | --- | --- |
| Phê duyệt phạm vi đề tài & công cụ ngoài bài giảng | **A / C** | I | **R** | I | I |
| Lập kế hoạch QA/QC, ngưỡng chất lượng & cấu hình SCM | C | C (bối cảnh nghiệp vụ) | **A / R** | C | C |
| Xây dựng quy trình `QT-DN`, biểu mẫu, checklist & phân tích tĩnh | I | I | **A / R** | **R** (rà soát chéo) | C |
| Thiết kế và rà soát ngang hàng (Peer Review) 59 test case | I | I | **A / R** (29 TC) | **R** (15 TC, review M6–8) | **R** (15 TC, review M1–2) |
| Thực thi kiểm thử, đo hiệu năng, tin cậy & thử khả dụng | I | **R / C** (5 người thử N1–N3) | **A / R** (M1,2,9,7, R1–3, KD) | **R** (hậu kiểm M3–5, Selenium) | **R** (hậu kiểm M6–8, JMeter, LH) |
| Phân loại lỗi, phân tích nguyên nhân gốc (RCA) | I | I | **A / R** | C | **R** (lỗi M6, M8) |
| Hành động khắc phục (`BL-2.0`) & Xác minh cải tiến (`GP1–GP7`) | **C** (yêu cầu phản biện) | I | **A / R** | **R** (hồi quy `.side`) | **R** (đánh giá lại `E2`, `U2`) |
| Kiểm toán tuân thủ quy trình (PPQA Audit) & Nghiệm thu báo cáo | **A** (đánh giá cuối) | I | **R** | **R** | **R** |

---

## 2. Minh chứng Kiểm toán Tuân thủ Quy trình SQA (PPQA Process Audit)

Nhóm thực hiện **03 đợt kiểm toán quy trình nội bộ** trong suốt vòng đời đồ án và phát hiện/khắc phục các điểm không tuân thủ (Process Non-conformances – `NC`):

1. **Kiểm toán Cổng 1 (Ngày `03/12/2026` – Trước thực thi kiểm thử, Issue `#3`, `T0.4`, `T5.1`):**
   - *Phát hiện `NC-01`:* PR `#14` và 12 Issues `#15–#26` vi phạm quy ước soạn thảo tài liệu của nhóm (còn dòng chữ tự động ở cuối mô tả). → *Khắc phục:* Nam Anh rà soát và chuẩn hóa toàn bộ 13 mục trước khi merge `PR #14`.
   - *Phát hiện `NC-02`:* Bộ 45 test case ban đầu mới có 6 case cho M7, chưa bao phủ cơ chế khóa tài khoản và tấn công xác thực qua API sau khi đọc mã nguồn. → *Khắc phục:* Thiết kế bổ sung 14 test case (`TC-M7-07..20`), Hoàn rà soát chéo quy trình `QT-DN` và checklist 28 mục trước khi đóng băng `Baseline BL-0.1`.
2. **Kiểm toán Cổng 2 (Ngày `09–12/12/2026` – Trước nộp báo cáo v1.0, `report/ra-soat-tong.md` & commit `b80773d`):**
   - *Phát hiện `NC-03`:* 25 test case thuộc M3–M6, M8 được chạy tập trung trên máy trưởng nhóm để kịp tiến độ `05/12`, tiềm ẩn rủi ro thiếu độc lập. → *Khắc phục:* Chủ module (Hoàn cho M3–M5, Phượng cho M6, M8) trực tiếp hậu kiểm log/ảnh, Phượng chạy lại độc lập `TC-M8-02, 04, 05` ngày `09/12`, Nam Anh chạy tái hiện 16/16 lỗi trên bản cài sạch ngày `10/12`, Hoàn tự động hóa 3 kịch bản `quan-tri.side` ngày `12/12`.
   - *Phát hiện `NC-04`:* Hậu kiểm bảng ghi thô thử nghiệm khả dụng ngày `12/12` phát hiện người quan sát ghi nhầm cột "Để UTC?" = Có cho `ND1, ND5` (đối chiếu CSDL thấy cả hai đã chuyển sang `Asia/Ho_Chi_Minh`) và bỏ trống cột số lần sai của `ND2, ND4`. → *Khắc phục:* Lập biên bản đính chính công khai tại Phụ lục E.6 kèm ảnh Calendar đối chứng (Hình E.1, E.2), không sửa âm thầm dữ liệu gốc.
3. **Kiểm toán Cổng 3 (Ngày `16/12/2026` – Sau phản biện kín):**
   - *Phát hiện `NC-05`:* Bất nhất số liệu tổng hợp giữa các chương (`F1` dùng `74,6%` thay vì `78,0%`; Bảng 4.6 sót chưa cập nhật `SA-03` lên `11/12`; `E2` gộp cả `HTTP 429` vào `p90`; tên kịch bản Selenium `TC-M1-05` trùng mã test case thủ công dù phạm vi assertion hẹp hơn). → *Khắc phục:* Chuẩn hóa toàn bộ theo `CR-05` và `CR-06`, chạy thực nghiệm bổ sung và kiểm chứng chéo 100% bảng số liệu.

---

## 3. Bộ Chỉ số Đo lường Chất lượng Quy trình (Process Metrics – Galin Chương 21)

| Mã | Chỉ số quy trình (Process Metric) | Công thức đo | Ngưỡng mục tiêu | Kết quả thực tế | Đánh giá & Ý nghĩa cải tiến quy trình |
| --- | --- | --- | --- | --- | --- |
| `PM-01` | **Độ phủ kiểm thử yêu cầu** (*Requirements Test Coverage*) | Số YC có TC / Tổng số YC chức năng | `100%` | `26/26 = 100%` | Đạt. Mọi yêu cầu `YC-01..26` đều được kiểm chứng tối thiểu bởi 1 TC. |
| `PM-02` | **Tỉ lệ hoàn thành thực thi có minh chứng** (*Test Execution & Evidence Compliance*) | Số TC đã chạy có ảnh/log gốc / Tổng số TC | `100%` | `59/59 = 100%` (>280 tệp) | Đạt. Tuân thủ nghiêm quy tắc không suy diễn kết quả chưa chạy. |
| `PM-03` | **Hiệu suất phát hiện sớm của phân tích tĩnh** (*Static Analysis Confirmation Yield*) | Số phát hiện SA được thực nghiệm xác nhận / Tổng phiếu SA | `≥ 75%` | `11/12 = 91,7%` (0 bác bỏ) | Rất cao. Khâu đọc mã theo checklist ở M7 giúp phát hiện trước toàn bộ 6/6 lỗi bảo mật/xác thực của M7. |
| `PM-04` | **Tỉ trọng lỗi phát hiện nhờ hoạt động phòng ngừa SQA** (*Early SQA Defect Contribution*) | Số lỗi bắt nguồn từ giả thuyết đọc mã/checklist trước khi test / Tổng lỗi | `≥ 30%` | `10/16 = 62,5%` | Đạt cao (`BUG-01..04, 06, 08..12` đều được dự đoán trước trong `02-ghi-chu-ma-nguon.md` & `SA-01..11`). |
| `PM-05` | **Tỉ lệ tái hiện lỗi độc lập** (*Defect Reproducibility Rate*) | Số lỗi tái hiện thành công trên bản cài sạch / Tổng lỗi báo cáo | `≥ 95%` | `16/16 = 100%` | Đạt tuyệt đối (kiểm thử lại ngày `10/12` trên CSDL sạch, chứng tỏ chất lượng mô tả Bug Report tốt). |
| `PM-06` | **Mức độ tuân thủ chuẩn phiếu lỗi** (*Bug Report Template Compliance*) | Số Issue lỗi điền đủ 15 trường bắt buộc `BM-02` & nhãn `sev:*`, `iso:*` / Tổng lỗi | `100%` | `16/16 = 100%` | Đạt. Kiểm soát bằng `.github/ISSUE_TEMPLATE/bug_report.yml`. |
| `PM-07` | **Độ lệch tiến độ mốc chính** (*Schedule Variance – SV*) | `(Ngày hoàn thành thực tế − Ngày kế hoạch) / Tổng thời gian kế hoạch` | `≤ +20%` | `0%` ở khâu chạy test (`04–05/12`); `+22%` ở khâu ghép báo cáo (`10/12 → 12/12`, giảng viên gia hạn `15/12`) | Chấp nhận được; nguyên nhân trễ 2 ngày ở phần ghép phụ lục & Selenium quản trị đã được nhận diện để tăng kiểm soát sớm. |
| `PM-08` | **Tỉ lệ không phù hợp quy trình được khắc phục** (*Process Audit NC Closure Rate*) | Số điểm không tuân thủ (`NC`) đã đóng / Tổng số `NC` phát hiện qua 3 cổng audit | `100%` | `5/5 = 100%` (`NC-01..05`) | Đạt. Chứng minh cơ chế tự kiểm toán (PPQA) hoạt động thực chất, có sửa sai minh bạch. |
| `PM-09` | **Hiệu quả khắc phục lỗi đã xác minh** (*Verified Defect Fix Effectiveness*) | Số lỗi chuyển sang `PASS` trên Baseline 2 mà không gây lỗi hồi quy / Tổng lỗi | `100%` | `16/16 = 100%` (0 hồi quy) | Đạt tuyệt đối sau khi đóng vòng lặp CAPA bằng bộ kiểm thử `chay-kiem-chung.py`. |
| `PM-10` | **Độ phủ tự động hóa hồi quy cốt lõi** (*Regression Automation Coverage & Speedup*) | Số kịch bản tự động hóa (`.side` + script CAPA) và tỉ lệ rút ngắn thời gian chạy | `≥ 15%` TC | `27` kịch bản kiểm tra tự động (8 `.side` + 19 check CAPA); chạy toàn bộ `< 90 giây` | Đạt. Giảm hơn 90% thời gian kiểm thử hồi quy sau mỗi lần thay đổi cấu hình/bản vá. |
