# Chương 3: PHÂN TÍCH, ĐO LƯỜNG CHẤT LƯỢNG VÀ CHI PHÍ CHẤT LƯỢNG PHẦN MỀM

Chương 3 trình bày kết quả đánh giá chất lượng toàn diện trên hệ thống gốc (`Baseline 1`) và trên chính quy trình làm việc của nhóm, bao gồm: (1) đo lường **13 chỉ số chất lượng sản phẩm (Product Metrics)** theo 4 đặc tính ISO 9126 kèm phân tích thực nghiệm chuyên sâu làm rõ nguyên nhân `HTTP 429` của JMeter; (2) truy vết **nguyên nhân gốc (RCA)** của toàn bộ 16 lỗi tới từng `file:dòng`; (3) đo lường **10 chỉ số chất lượng quy trình (Process Metrics)** gắn với 3 đợt kiểm toán tuân thủ SQA (PPQA Audit); và (4) phân tích định lượng mô hình **Chi phí chất lượng phần mềm (Cost of Quality – CoQ)** gắn trực tiếp với các lỗi nghiêm trọng đã phát hiện.

## 3.1 Phương pháp thu thập và kiểm chứng số đo

Mọi số liệu trong chương đều được thu thập từ các đợt thực nghiệm thật trên môi trường Docker cục bộ (`04–05/12`, `09–12/12` và đợt thực nghiệm kiểm chứng bổ sung `16/12/2026`), có tệp log, file `.jtl`/`.json` hoặc ảnh chụp đối chứng lưu trong `testing/evidence/` (Bảng 3.1). Nhóm tuân thủ nghiêm quy ước phân biệt rõ điều gì là *"giả thuyết đọc từ mã nguồn"* và điều gì *"đã xác nhận bằng thực nghiệm"*.

Bảng 3.1. Nguồn dữ liệu thực nghiệm của hệ thống chỉ số sản phẩm và quy trình

| Nhóm chỉ số | Nguồn dữ liệu và tệp minh chứng gốc | Phụ trách chính |
| --- | --- | --- |
| Tính chức năng (`F1, F2, F3`) | Nhật ký thực thi 59 TC (`ket-qua-chay-2026-12-04.md`, `05.md`); GitHub Issues `#28–#50` | Cả nhóm |
| Tính tin cậy (`R1, R2, R3`) | Log `testing/evidence/tin-cay/tin-cay-20261209-185010.txt`, script `r12.sh`, `r3.py` và tái kiểm `16/12` | Nam Anh |
| Tính khả dụng (`U1..U4`) | Thử nghiệm 5 người mới (`ket-qua-kha-dung-2026-12-09.md`, hậu kiểm `12/12`); 6 báo cáo Lighthouse `09/12` | Nam Anh, Phượng |
| Tính hiệu quả (`E1, E2, E3`) | Báo cáo Lighthouse `09/12`; JMeter `09/12` và 6 tệp `.jtl` tách mã HTTP ngày `16/12`; `docker-stats-jmeter.png` | Phượng |
| Quy trình (`PM-01..10`) & `CoQ` | 72 đầu việc trên 2 bảng Google Sheets, lịch sử commit/PR/Issues, biên bản audit `docs/08-kiem-toan-*.md` | Nam Anh (tổng hợp) |

## 3.2 Đánh giá Tính chức năng (Functionality)

### 3.2.1 Tỉ lệ test case đạt và sự phân tách chính xác chỉ số `F1`

Toàn bộ 59 test case đã được thực thi đầy đủ trên `Baseline 1` (16 case M7 ngày `04/12`, 43 case còn lại ngày `05/12`), ghi nhận kết quả tổng thể là **44 test case Đạt, 15 test case Không đạt, 0 bị chặn (tỉ lệ đạt chung của toàn bộ 59 test case là `44/59 = 74,6%`)** như phân bố theo module ở Bảng 3.2.

Bảng 3.2. Kết quả thực thi toàn bộ 59 test case theo 9 module trên Baseline 1

| Module | Số TC | Đạt | Không đạt | Tỉ lệ đạt | Các test case không đạt |
| --- | --- | --- | --- | --- | --- |
| M1 Đặt lịch khám online | 7 | 5 | 2 | 71,4% | `TC-M1-05` (Khả dụng), `TC-M1-07` (Chức năng) |
| M2 Đổi / hủy lịch và email | 4 | 2 | 2 | 50,0% | `TC-M2-03` (Khả dụng), `TC-M2-04` (Chức năng) |
| M3 Quản lý lịch hẹn | 5 | 5 | 0 | 100,0% | — |
| M4 Loại khám và chuyên khoa | 5 | 5 | 0 | 100,0% | — |
| M5 Bác sĩ và giờ làm việc | 5 | 5 | 0 | 100,0% | — |
| M6 Bệnh nhân | 4 | 2 | 2 | 50,0% | `TC-M6-02`, `TC-M6-03` (Chức năng) |
| M7 Tài khoản và phân quyền | 20 | 13 | 7 | 65,0% | `TC-M7-09` (Khả dụng); `TC-M7-10, -13, -14, -16, -17, -18` (Chức năng) |
| M8 REST API | 5 | 3 | 2 | 60,0% | `TC-M8-04` (Chức năng), `TC-M8-05` (Tin cậy) |
| M9 Cài đặt đặt lịch | 4 | 4 | 0 | 100,0% | — |
| **Tổng bộ 59 Test Case** | **59** | **44** | **15** | **74,6%** | **11 TC Chức năng, 1 TC Tin cậy, 3 TC Khả dụng** |

Tuy nhiên, do bộ 59 test case được gắn nhãn bao phủ cả ba đặc tính (*50 TC Tính chức năng, 5 TC Tính tin cậy và 4 TC Tính khả dụng*, Bảng 3.3), việc tính chỉ số **`F1`** của riêng đặc tính **Tính chức năng** phải dựa đúng trên mẫu số **50 test case thuộc đặc tính Chức năng** (thay vì lấy tỉ lệ gộp `74,6%` của cả 59 case). Cụ thể, trong 50 test case Chức năng có **39 case Đạt** và **11 case Không đạt** (`TC-M1-07, TC-M2-04, TC-M6-02, TC-M6-03, TC-M7-10, -13, -14, -16, -17, -18, TC-M8-04`), do đó **`F1 = 39/50 = 78,0%`** (so với ngưỡng `≥ 90%` → **Không đạt**).

Bảng 3.3. Phân tách kết quả test case theo đúng đặc tính chất lượng ISO 9126 được gán

| Đặc tính ISO 9126 của test case | Số TC | Số TC Đạt | Số TC Không đạt | Tỉ lệ đạt riêng | Vai trò trong đánh giá chỉ số |
| --- | --- | --- | --- | --- | --- |
| **Tính chức năng** (phù hợp, chính xác, bảo mật) | **50** | **39** | **11** | **78,0%** | **Giá trị chính thức của chỉ số `F1`** (ngưỡng `≥ 90%` → Không đạt) |
| Tính tin cậy (hoàn thiện, chịu lỗi) | 5 | 4 | 1 (`TC-M8-05`) | 80,0% | Kết hợp cùng thực nghiệm `R1, R2, R3` ở mục 3.3 |
| Tính khả dụng (dễ hiểu, dễ vận hành) | 4 | 1 | 3 (`M1-05, M2-03, M7-09`) | 25,0% | Kết hợp đánh giá chỉ số `U3` ở mục 3.4 |
| **Tổng hợp toàn bộ bộ kiểm thử** | **59** | **44** | **15** | **74,6%** | Tỉ lệ thực thi đạt chung của toàn bộ 59 test case |

Nhận xét chuyên môn: Các phân hệ quản trị nội bộ (`M3, M4, M5`) và cài đặt (`M9`) đạt tuyệt đối `100%`, chứng tỏ logic kiểm tra dữ liệu ở giao diện quản trị được xây dựng chặt chẽ. Ngược lại, toàn bộ 11 test case chức năng thất bại đều tập trung ở các bề mặt tiếp xúc với người dùng bên ngoài và tích hợp hệ thống (`M1, M2, M6, M7, M8`).

### 3.2.2 Lỗi theo mức độ nghiêm trọng và module (`F2`)

Từ 15 test case không đạt (sinh ra 14 lỗi `BUG-01..BUG-14`, do `TC-M7-09` và `TC-M7-10` cùng chung lỗi `BUG-01`) cộng với 2 lỗi phát hiện qua phép đo tin cậy ngày `09/12` (`BUG-15`, `BUG-16`), hệ thống gốc `Baseline 1` tồn tại **16 lỗi phần mềm** (Bảng 3.4). Chỉ số **`F2 = 1` lỗi Critical còn mở (`BUG-11`)**, vi phạm ngưỡng bắt buộc `F2 = 0` (**Không đạt**).

Bảng 3.4. Phân bố 16 lỗi phát hiện trên Baseline 1 theo mức độ nghiêm trọng

| Mức độ nghiêm trọng | Số lượng | Tỉ trọng | Danh sách mã lỗi cụ thể |
| --- | --- | --- | --- |
| **Critical** | 1 | 6,25% | `BUG-11` (ghi đè trái phép hồ sơ bệnh nhân qua trang đặt lịch công khai) |
| **Major** | 9 | 56,25% | `BUG-03, BUG-04, BUG-06, BUG-08, BUG-09, BUG-10, BUG-13, BUG-14, BUG-15` |
| **Minor** | 6 | 37,50% | `BUG-01, BUG-02, BUG-05, BUG-07, BUG-12, BUG-16` |
| **Trivial** | 0 | 0,00% | — |

### 3.2.3 Tỉ lệ test case bảo mật đạt (`F3`)

Trong 19 test case mang nhãn *Chức năng – bảo mật* (`TC-M4-05, TC-M5-02, TC-M6-03, TC-M7-02..06, -08, -10, -11, -13, -14, -16, -18..20, TC-M8-01, TC-M9-03`), có **13 case Đạt** và **6 case Không đạt** (`TC-M6-03, TC-M7-10, -13, -14, -16, -18`), cho kết quả **`F3 = 13/19 = 68,4%`** (ngưỡng `100%` → **Không đạt**). Dù các lớp phòng vệ nền tảng (băm mật khẩu `bcrypt cost=12`, Query Builder chống SQLi, escape XSS, phân quyền URL `HTTP 403`, đổi session ID, CAPTCHA dùng một lần) hoạt động tốt, hệ thống thất bại ở bảo vệ toàn vẹn hồ sơ bệnh nhân (`BUG-11`) và chống dò mật khẩu đa IP / qua REST API (`BUG-08, BUG-09`).

## 3.3 Đánh giá Tính tin cậy (Reliability)

Ba phép đo thực nghiệm Tính tin cậy thực hiện ngày `09/12/2026` (`testing/evidence/tin-cay/`) và đối chứng lại ngày `16/12/2026` trên `Baseline 1` cho kết quả:

- **`R1` – Khả năng phục hồi dữ liệu sau khởi động lại (`Đạt – 100%`):** Trước và sau hai thao tác `docker compose restart` cùng `docker compose down && up -d`, toàn bộ số lượng bản ghi trong volume MySQL (`13` lịch hẹn, `23` người dùng, `5` loại khám, `80` cài đặt, `max(id)=25`) được bảo toàn `100%`, trang đặt lịch phản hồi `HTTP 200` sau `0,086–0,160 giây`.
- **`R2` – Khả năng chịu lỗi đầu vào không trả `HTTP 5xx` (`Không đạt – 3/12 request API trả 500`):** Khi gửi 12 request biên/sai định dạng vào REST API (`R2-01..R2-12`), có 9 request trả đúng `400/404`, nhưng **3 request làm máy chủ sập lỗi `HTTP 500` (`BUG-16`)**: `R2-03` (body JSON sai cú pháp), `R2-11` (`GET /availabilities` thiếu tham số) và `R2-12` (`date=abc`, phản hồi còn **lộ nguyên văn thông báo lỗi SQL** `Incorrect DATETIME value: 'abc'`). Ngoài ra trên giao diện web còn ghi nhận 3 tình huống lỗi nghiệp vụ trả nhầm mã `HTTP 500` thay vì `4xx` (`TC-M1-06`, `TC-M1-07` bước 2, `CL-27`).
- **`R3` – Chống tạo lịch trùng khi đặt đồng thời (`Không đạt – phát sinh race condition`):** Khi 3 phiên trình duyệt độc lập nhấn xác nhận cùng một khung giờ của BS. An cách nhau `< 60 ms`, đợt đo ngày `09/12` ghi nhận `2/3` lượt xảy ra tranh chấp tạo ra **2 cặp lịch trùng giờ** trong CSDL (`BUG-15`); ở đợt chạy kiểm chứng tải đồng thời khít hoàn toàn bằng `ThreadPoolExecutor` ngày `16/12` (`capa_verification_baseline1.json`), cả 3/3 khung giờ thử nghiệm đều lọt cả 3 luồng đồng thời (tạo **6 cặp lịch trùng**), bên cạnh việc REST API cho phép tạo trực tiếp lịch trùng với `HTTP 201` (`TC-M8-05`, `BUG-13`).

## 3.4 Đánh giá Tính khả dụng (Usability)

- **`U1, U1b, U1c` – Thử nghiệm khả dụng với 5 người dùng thật (`09/12/2026`, hậu kiểm `12/12`):** Năm người dùng mới (20–36 tuổi, 3 người ít dùng tiếng Anh) thực hiện thẻ nhiệm vụ đặt Khám tổng quát với BS. Nguyễn Văn An ngày `15/12`. Thời gian hoàn thành (`U1`) đạt `107, 200, 135, 122, 187 giây` → **trung vị `135 giây` (`≤ 180 giây` → `U1` Đạt)**; điểm **SUS trung bình (`U1c`) đạt `68,5` (`≥ 68` → Đạt sát ngưỡng)**. Tuy nhiên, khi đối chiếu bản ghi thực trong CSDL (Phụ lục E.3, E.7), chỉ **`1/5` người (`ND2`) tự đặt đúng hoàn toàn chuyên khoa – bác sĩ – khung giờ mà không cần trợ giúp (`U1b = 1/5`, ngưỡng `5/5` → Không đạt)**: `ND4` và `ND5` đặt nhầm sang BS. Bình / loại khám khác mà không hề nhận ra; `4/5` người lúng túng ở ô `Timezone` (dù biên bản hậu kiểm ngày `12/12` tại Phụ lục E.6 xác nhận cả `5/5` người cuối cùng đã đổi sang `Asia/Ho_Chi_Minh`, `KD-5 = 0/5`).
- **`U2` – Khả năng tiếp cận Lighthouse Accessibility (`81/100` – Đạt sát ngưỡng):** Cả 6 lần đo ngày `09/12` (3 Mobile, 3 Desktop) và lần đo đối chứng `Baseline 1` ngày `16/12` đều cho đúng **`81/100`**, tồn tại cố định 3 vi phạm WCAG: thiếu độ tương phản màu chữ/nền (`color-contrast`), thẻ `<meta name="viewport">` khóa phóng to `user-scalable=no` (`meta-viewport`) và thiếu vùng ngữ nghĩa `<main>` (`landmark-one-main`).
- **`U3` – Thông báo lỗi rõ ràng (`Không đạt`) và `U4` – Giao diện tiếng Việt (`Không đạt`):** Biểu mẫu đặt lịch chỉ tô viền đỏ mà không hiển thị dòng giải thích nào do thiếu thẻ `#form-message` (`BUG-05`), thông báo đăng nhập/khóa tài khoản mơ hồ (`BUG-01, BUG-02`), hủy lịch không báo lỗi lý do rỗng (`BUG-07`); đồng thời bản gốc `1.6.1` hoàn toàn chưa có gói ngôn ngữ tiếng Việt (`U4 = Không có`), mặc định múi giờ hiển thị là `UTC` và đảo ngược tên bác sĩ thành `"An Nguyễn Văn"`.

## 3.5 Đánh giá Tính hiệu quả (Efficiency) và giải trình thực nghiệm `HTTP 429`

Bảng 3.5 tổng hợp ba chỉ số Tính hiệu quả (`E1, E2, E3`). Trong đó `E3` đạt biên an toàn rất rộng (`41,98 MiB` RAM trên ngưỡng `512 MB`) và `E1` đạt tốt trên Desktop (`LCP = 0,4 giây`) nhưng chưa đạt trên giả lập Mobile băng thông hẹp (`LCP = 4,5 giây > 3 giây`).

Bảng 3.5. Kết quả đo các chỉ số Tính hiệu quả trên Baseline 1

| Chỉ số | Ngưỡng nghiệm thu | Kết quả thực nghiệm trên Baseline 1 | Đánh giá |
| --- | --- | --- | --- |
| `E1` Thời gian tải trang đặt lịch (LCP) | `≤ 3,0 giây` | Desktop: `0,4 s` (`0,4 / 0,4 / 0,5 s`); Mobile giả lập: `4,5 s` (`4,5 / 4,6 / 4,5 s`) | Desktop Đạt; Mobile Không đạt |
| `E2` API giờ trống (20 người dùng đồng thời) | `p90(HTTP 200) ≤ 1000 ms` **và** tỉ lệ `HTTP 200 ≥ 99%` | Trong ngưỡng rate-limit (`80 req/120s/IP`): **`100%` HTTP 200**, `p90 = 880,7–936,1 ms`; Vượt ngưỡng (`200 req/IP`): phát sinh `20,5%–100%` **`HTTP 429`** | **Đạt có điều kiện** (trong ngưỡng 100 req/120s/IP); Không đạt khi dồn >100 req/IP |
| `E3` Mức tiêu thụ RAM container `app` | `< 512 MB` | `41,98 MiB` (`8,2%` ngưỡng; tổng cả 4 container `520,8 MiB`) | Đạt |

**Giải trình chuyên sâu về hiện tượng `HTTP 429` và đánh giá đồng thời độ trễ – tỉ lệ thành công ở chỉ số `E2`:**
Trong đợt đo JMeter đầu tiên ngày `09/12/2026` (kịch bản `availabilities-load.jmx`: 20 luồng × 10 vòng = `200 request/lần` gửi từ cùng 1 máy cục bộ tới `GET /api/v1/availabilities` kèm HTTP Basic Auth), nhóm ghi nhận Lần 1 có `0%` lỗi (`p90 = 592,6 ms`), nhưng Lần 2 xuất hiện **`20,5%` (`41/200` request) trả `HTTP 429`** với `p90` gộp chung giảm còn `400,0 ms`, và Lần 3 có `0,5%` (`1/200`) `HTTP 429` (`p90 = 543,6 ms`). Ở bản báo cáo trước, việc đánh giá `E2` Đạt mà chưa truy vết nguyên nhân mã `429` và chưa tách độ trễ của request thành công khỏi request bị từ chối là chưa chặt chẽ.

Ngày `16/12/2026`, nhóm thực hiện truy vết mã nguồn kết hợp chạy lại hai loạt thực nghiệm đối chứng bằng Apache JMeter `5.6.3`, lưu toàn bộ dữ liệu thô từng request vào 6 tệp `.jtl` (`testing/evidence/xac-minh-cai-tien/jmeter_seriesA_*.jtl` và `jmeter_seriesB_*.jtl`):

1. **Nguyên nhân gốc trong mã nguồn (`EA_Controller.php:93` & `rate_limit_helper.php:28-76`):** Hàm khởi tạo `EA_Controller::__construct()` áp dụng bộ giới hạn tốc độ cứng **`rate_limit($this->input->ip_address(), 100, 120)` — tối đa `100 request / 120 giây / 1 địa chỉ IP`** cho mọi controller (bao gồm cả REST API). Đáng chú ý, `rate_limit_helper.php:51-71` đọc và ghi biến đếm trên file cache mà **không có khóa nguyên tử (non-atomic read-modify-write)**: khi 20 tiến trình Apache xử lý đồng thời trên Docker Windows (đợt `09/12`), nhiều luồng cùng đọc một giá trị đếm cũ (lost update) khiến Lần 1 (`200` request) lọt qua mà bộ đếm cache mới ghi nhận `< 100`; sang Lần 2 chạy nối tiếp ngay trong cùng cửa sổ `120 giây`, bộ đếm chạm mốc `100` ở nửa cuối đợt chạy và lập tức ngắt request bằng `exit()` tại dòng `75` với mã `HTTP 429 Too Many Requests`; tới Lần 3 cửa sổ 120 giây vừa hết hạn và đặt lại bộ đếm nên chỉ dính `1` request giao thời!
2. **Sai số thống kê nếu gộp chung `HTTP 429` vào `p90` (Bảng 3.6 – Loạt A):** Khi chạy 3 đợt × `200` request liên tiếp trên môi trường Linux I/O nhanh ngày `16/12`, Đợt A1 có đúng `100` request đầu trả `HTTP 200` (`mean = 1192,5 ms`, `p90 = 1747,5 ms` do mỗi request Basic Auth đều phải giải băm mật khẩu `bcrypt cost=12` tốn CPU khi 20 luồng tranh chấp) và `100` request sau bị chặn `HTTP 429` chỉ mất **`mean = 22,0 ms`, `p90 = 37,2 ms`**. Các phản hồi từ chối sớm `429` nhanh gấp ~50 lần phản hồi xử lý thật, nên nếu gộp chung như Lần 2 ngày `09/12` (`p90 = 400,0 ms`), chỉ số `p90` bị kéo thấp giả tạo trong khi tới `20,5%–50%` giao dịch thất bại!
3. **Đánh giá chuẩn hóa trong ngưỡng thiết kế (Bảng 3.6 – Loạt B):** Khi tách cửa sổ 120 giây và đo 20 người dùng đồng thời × 4 vòng lặp = **`80 request`** (nằm trong ngân sách `100 req/120s` của 1 IP), cả **3/3 lần chạy độc lập đều đạt tỉ lệ thành công tuyệt đối `100% HTTP 200` (`0,0%` lỗi)** với **`p90(HTTP 200) = 936,1 ms`, `880,7 ms` và `917,1 ms`** (đều `≤ 1000 ms`). Như vậy, với 20 người dùng thực từ các IP khác nhau (hoặc dưới 100 req/2 phút/IP), API **Đạt** cả hai tiêu chí; nhưng nếu phòng khám tích hợp một cổng trung gian gọi dồn >100 request/2 phút từ một IP duy nhất kèm Basic Auth, hệ thống **Không đạt** do nghẽn `rate_limit` và chi phí `bcrypt`.

Bảng 3.6. Đối chiếu kết quả JMeter đợt 09/12 và thực nghiệm bóc tách mã HTTP ngày 16/12/2026

| Loạt thực nghiệm & Cấu hình tải | Tổng mẫu | Tỉ lệ `HTTP 200` | Tỉ lệ `HTTP 429` | `p90` riêng `HTTP 200` | `p90` riêng `HTTP 429` | Kết luận song hành (Độ trễ + Tỉ lệ thành công) |
| --- | --- | --- | --- | --- | --- | --- |
| Đợt `09/12` – Lần 1 (`20×10 = 200` req, Windows) | 200 | 100,0% (200) | 0,0% (0) | 592,6 ms | — | Đạt (lost-update cache chưa chạm ngưỡng 100) |
| Đợt `09/12` – Lần 2 (`20×10 = 200` req, nối tiếp) | 200 | **79,5%** (159) | **20,5%** (41) | *(gộp: 400,0 ms)* | *(kéo lệch p90)* | **Không đạt** tỉ lệ xử lý thành công (`< 99%`) |
| Đợt `09/12` – Lần 3 (`20×10 = 200` req, cuối cửa sổ) | 200 | 99,5% (199) | 0,5% (1) | *(gộp: 543,6 ms)* | — | Sát ngưỡng (cửa sổ 120s vừa reset giữa đợt) |
| **Loạt A `16/12`** – Đợt A1 (`20×10 = 200` req, Linux) | 200 | **50,0%** (100) | **50,0%** (100) | **1747,5 ms** | **37,2 ms** | **Không đạt** (vượt quota 100 req/120s/IP + nghẽn bcrypt) |
| **Loạt A `16/12`** – Đợt A2, A3 (trong cùng 120s) | 200/đợt | **0,0%** (0) | **100,0%** (200) | — | **12,0 ms** | **Không đạt** (`100%` bị chặn bởi `rate_limit`) |
| **Loạt B `16/12`** – 3 đợt độc lập (`20×4 = 80` req, sạch cache) | 80 × 3 | **100,0% (80/80)** | **0,0% (0/80)** | **936,1 / 880,7 / 917,1 ms** | — | **Đạt cả 2 tiêu chí** (`100% ≥ 99%` và `p90 ≤ 1000 ms`) |

## 3.6 Bảng đánh giá tổng hợp chất lượng sản phẩm (Product Metrics – Baseline 1)

Bảng 3.7 tổng hợp kết quả đánh giá khách quan 13 chỉ số chất lượng sản phẩm trên bản gốc `Baseline 1`.

Bảng 3.7. Tổng hợp đánh giá 4 đặc tính chất lượng sản phẩm theo ISO 9126 trên Baseline 1

| Đặc tính (ISO 9126 / 25010) | Mã & Chỉ số đo | Ngưỡng đạt | Kết quả thực nghiệm trên Baseline 1 | Kết luận |
| --- | --- | --- | --- | --- |
| **Tính chức năng** (*Functional suitability, Security*) | `F1` Tỉ lệ đạt của 50 TC Chức năng | `≥ 90%` | **`39/50 = 78,0%`** *(tổng 59 TC chung là `44/59 = 74,6%`)* | **Không đạt** |
| | `F2` Số lỗi Critical còn mở | `0` | **`1`** (`BUG-11`) | **Không đạt** |
| | `F3` Tỉ lệ đạt của 19 TC Bảo mật | `100%` | **`13/19 = 68,4%`** (6 TC thất bại) | **Không đạt** |
| **Tính tin cậy** (*Reliability*) | `R1` Dữ liệu còn sau khởi động lại | `100%` | **`100%`** (`13/23/5/80` bản ghi bảo toàn qua 2 kiểu restart) | **Đạt** |
| | `R2` Số phản hồi `5xx` khi dữ liệu sai | `0` | **`3/12`** request API trả `HTTP 500` + lộ SQL (`BUG-16`); 3 lần ở UI | **Không đạt** |
| | `R3` Số cặp lịch trùng khi đặt đồng thời | `0` | **`2` cặp** (`09/12`) / **`6` cặp** (`16/12`) (`BUG-15`); API tạo trùng (`BUG-13`) | **Không đạt** |
| **Tính khả dụng** (*Usability*) | `U1` Thời gian người mới đặt 1 lịch | `≤ 180 s` | Trung vị **`135 giây`** (lớn nhất `200 giây`) | **Đạt** |
| | `U1b` Đặt đúng thẻ nhiệm vụ, không trợ giúp | `5/5` | **`1/5`** (`2/5` đặt nhầm bác sĩ/loại khám; `3/5` cần hỗ trợ) | **Không đạt** |
| | `U1c` Điểm SUS trung bình | `≥ 68` | **`68,5`** (`57,5 – 72,5`) | **Đạt sát ngưỡng** |
| | `U2` Điểm Lighthouse Accessibility | `≥ 80` | **`81/100`** (còn 3 lỗi `color-contrast`, `meta-viewport`, `main`) | **Đạt sát ngưỡng** |
| | `U3` Thông báo lỗi rõ ràng, dễ hiểu | `Có` | Thiếu/mơ hồ ở **5 tình huống** (`BUG-01, 02, 05, 07`; `TC-M9-03`) | **Không đạt** |
| | `U4` Có giao diện tiếng Việt | `Có` | **Không có** (chỉ có 43 ngôn ngữ khác, mặc định `UTC`, ngược họ tên) | **Không đạt** |
| **Tính hiệu quả** (*Performance efficiency*) | `E1` Thời gian tải trang đặt lịch (LCP) | `≤ 3,0 s` | Desktop **`0,4 s`** (Đạt); Mobile giả lập **`4,5 s`** (Không đạt) | **Không đạt (Mobile)** |
| | `E2` API giờ trống, 20 người dùng đồng thời | `p90 ≤ 1s` & `200 ≥ 99%` | Trong ngưỡng 100 req/120s/IP: **`100%` HTTP 200, `p90 = 880,7–936,1 ms`**; vượt ngưỡng bị chặn `HTTP 429` | **Đạt có điều kiện** |
| | `E3` Mức RAM container ứng dụng | `< 512 MB` | **`41,98 MiB`** (`8,2%` ngưỡng) | **Đạt** |

## 3.7 Phân tích nguyên nhân gốc trong mã nguồn (Root Cause Analysis)

Toàn bộ 16 lỗi đã phát hiện được nhóm truy vết ngược về mã nguồn `Easy!Appointments 1.6.1` tới chính xác từng `file:dòng` (kể cả `BUG-16` đã được truy vết hoàn chỉnh ngày `16/12`) và quy tụ về **5 nhóm nguyên nhân gốc kiến trúc** tại Bảng 3.8.

Bảng 3.8. Năm nhóm nguyên nhân gốc của 16 lỗi trong mã nguồn Easy!Appointments 1.6.1

| Nhóm nguyên nhân gốc | Các lỗi thuộc nhóm | Vị trí khiếm khuyết chính xác trong mã nguồn `1.6.1` | Mức độ xác minh |
| --- | --- | --- | --- |
| **A.** Kiểm tra trùng lịch phân mảnh giữa các đường vào và không khóa nguyên tử | `BUG-06, BUG-13, BUG-15` | `Booking.php:504-505` chỉ bắt điều kiện bao trọn (`<=` và `>=`), bỏ sót giao nhau 1 phần; `Appointments_api_v1.php:208-223` gọi thẳng `save()` bỏ qua kiểm tra giờ trống; `Booking.php:449` kiểm tra rồi `:567` mới lưu không có `SELECT ... FOR UPDATE` trong transaction | Đọc mã & xác nhận thực nghiệm (`Baseline 2` vá triệt để) |
| **B.** Định danh bệnh nhân chỉ theo email rồi tự động ghi đè hồ sơ | `BUG-10, BUG-11` | `Customers_model.php:67-69` tự gán `id` hồ sơ cũ nếu trùng email làm thao tác thêm mới biến thành ghi đè; `Booking.php:498-499, :553` lấy `id` theo email công khai rồi lưu đè họ tên, SĐT mới lên hồ sơ bệnh nhân cũ | Đọc mã & xác nhận thực nghiệm (`Baseline 2` vá triệt để) |
| **C.** Quy tắc nghiệp vụ chỉ chặn ở client (JS) hoặc chỉ ở bước mở trang | `BUG-07, BUG-12, BUG-14` | SĐT chỉ kiểm regex ở `booking.js:713-716`, `Customers_model.php:105-128` chỉ kiểm khác rỗng; `Booking_cancellation.php:75` kiểm `empty()` trước khi `trim()` ở `:83` và hàm `cancel()` (`:49-148`) không kiểm lại ngưỡng `book_advance_timeout` 30 phút | Đọc mã & xác nhận thực nghiệm (`Baseline 2` vá triệt để) |
| **D.** Khóa đăng nhập chỉ theo IP, bỏ ngỏ Basic Auth API và thiếu trạng thái khóa TK | `BUG-03, BUG-04, BUG-08, BUG-09` | `Login.php:207, :218-248` chỉ đếm cache `login_attempts_<ip>`; bảng `ea_user_settings` không có cột `is_active`; `Api.php:77-90` xác thực Basic Auth không gọi bộ đếm khóa; `Secretaries_model.php:140` không kiểm regex username như `Login.php:137` | Đọc mã (checklist) & xác nhận thực nghiệm (`Baseline 2` vá triệt để) |
| **E.** Thiếu phần tử hiển thị lỗi trên View và xử lý ngoại lệ API/HTTP chưa chuẩn | `BUG-01, BUG-02, BUG-05, BUG-16` | `booking.js:702, :718` ghi lỗi vào `#form-message` không tồn tại trong `booking_info_step.php`; `Login.php:137, :235` ném `400` chung và tự gia hạn khóa; `EA_Input.php:71-73` trả `null` khi JSON hỏng gây `TypeError` `500` ở `Customers_api_v1.php:123`; `Availabilities_api_v1.php:60-74` truyền `null`/`date=abc` xuống MySQL và `http_helper.php:140-154` không lọc chuỗi `Incorrect DATETIME value` làm lộ SQL | Đọc mã & xác nhận thực nghiệm (`Baseline 2` vá triệt để) |

So sánh phương pháp: Công cụ tự động **PHPStan mức 5** trên 9 tệp đăng nhập chỉ chỉ ra 2 lỗi kiểu dữ liệu nhẹ và không phát hiện được bất kỳ lỗi logic nào thuộc Nhóm D, trong khi hoạt động **rà soát mã nguồn thủ công theo checklist 28 mục** của nhóm đã dự đoán chính xác toàn bộ 6/6 lỗi bảo mật đăng nhập trước khi chạy test case.

## 3.8 Đo lường chất lượng quy trình (Process Metrics) và Kiểm toán tuân thủ SQA (PPQA Audit)

Để đánh giá khách quan hiệu lực, sự tuân thủ và khả năng tự cải tiến của chính quy trình SQA/QC mà nhóm xây dựng (Galin, 2004, Chương 21), nhóm vận hành **03 đợt kiểm toán quy trình nội bộ (PPQA Process Audits)** và đo lường **10 chỉ số quy trình (`PM-01` đến `PM-10`)** tại Bảng 3.9:

- **Kiểm toán Cổng 1 (`03/12/2026` – Trước thực thi kiểm thử):** Phát hiện `NC-01` (PR `#14` và 12 Issues `#15–#26` còn dòng chữ tự động vi phạm quy ước tài liệu của nhóm → chuẩn hóa 13/13 mục trước khi merge) và `NC-02` (bộ 45 TC đầu mới có 6 TC cho M7, chưa phủ tấn công đa IP và API → thiết kế bổ sung 14 TC đăng nhập và rà soát chéo trước khi chốt `BL-0.1`).
- **Kiểm toán Cổng 2 (`09–12/12/2026` – Trước phát hành báo cáo `v1.0`):** Phát hiện `NC-03` (25 TC thuộc M3–M6, M8 chạy tập trung trên máy trưởng nhóm ngày `05/12` → khắc phục bằng hậu kiểm chéo của chủ module, chạy lại độc lập `TC-M8-02, 04, 05` ngày `09/12`, tái hiện 16/16 lỗi trên bản sạch ngày `10/12` và tự động hóa `quan-tri.side` ngày `12/12`) cùng `NC-04` (sổ ghi thô thử khả dụng ghi nhầm cột `"Để UTC?"` của `ND1, ND5` → đối chiếu CSDL và lập biên bản đính chính minh bạch tại Phụ lục E.6 kèm ảnh Calendar E.7, không sửa ngầm dữ liệu).
- **Kiểm toán Cổng 3 (`16/12/2026` – Sau phản biện kín):** Phát hiện và đóng dứt điểm `NC-05` (đồng bộ `F1 = 78,0%`, cập nhật `11/12` SA xác nhận ở Bảng 4.6, bóc tách mã `HTTP 429` từ `.jtl` ở `E2`, tách mã kịch bản `SMK-M1-05` vs. `TC-M1-05-Full` và đóng vòng lặp xác minh `Baseline 2`).

Bảng 3.9. Kết quả đo lường 10 Chỉ số Chất lượng Quy trình (Process Metrics) của nhóm

| Mã | Chỉ số đo chất lượng quy trình | Công thức xác định | Ngưỡng | Kết quả thực tế | Đánh giá hiệu lực quy trình |
| --- | --- | --- | --- | --- | --- |
| `PM-01` | Độ phủ kiểm thử yêu cầu (*Req. Coverage*) | Số YC có TC / Tổng số YC chức năng | `100%` | **`26/26 = 100%`** | Đạt tuyệt đối (Bảng 4.11) |
| `PM-02` | Tỉ lệ thực thi kèm minh chứng gốc | Số TC có ảnh/log gốc / Tổng số TC | `100%` | **`59/59 = 100%`** (>280 tệp) | Đạt; 0% kết quả suy diễn |
| `PM-03` | Hiệu suất xác nhận của phân tích tĩnh | Số phiếu SA xác nhận thực nghiệm / Tổng SA | `≥ 75%` | **`11/12 = 91,7%`** (0 bác bỏ) | Rất cao (`SA-01..SA-11` đều đúng) |
| `PM-04` | Tỉ trọng lỗi dự đoán sớm nhờ phòng ngừa SQA | Số lỗi đã có giả thuyết từ đọc mã / Tổng lỗi | `≥ 30%` | **`10/16 = 62,5%`** | Chứng minh giá trị vượt trội của SQA |
| `PM-05` | Tỉ lệ tái hiện lỗi độc lập (*Reproducibility*) | Số lỗi tái hiện được trên bản sạch / Tổng lỗi | `≥ 95%` | **`16/16 = 100%`** (`10/12`) | Phiếu lỗi mô tả chính xác, rõ ràng |
| `PM-06` | Mức độ tuân thủ chuẩn phiếu lỗi `BM-02` | Số Issue đủ 15 trường & nhãn chuẩn / Tổng lỗi | `100%` | **`16/16 = 100%`** | Kiểm soát cứng bằng YAML template |
| `PM-07` | Độ lệch tiến độ các mốc chính (*Schedule Var.*) | `(Ngày thực tế - Ngày KH) / Tổng thời gian KH` | `≤ +20%` | `0%` (chạy test); `+22%` (ghép phụ lục `10→12/12`) | Nhận diện nút thắt ghép báo cáo để kiểm soát sớm |
| `PM-08` | Tỉ lệ khắc phục điểm không phù hợp quy trình | Số `NC` đã đóng / Tổng số `NC` qua 3 cổng audit | `100%` | **`5/5 = 100%`** (`NC-01..05`) | Cơ chế tự kiểm toán PPQA thực chất |
| `PM-09` | Hiệu quả khắc phục lỗi đã xác minh (CAPA) | Số lỗi chuyển sang `PASS` trên `BL-2.0` / Tổng lỗi | `100%` | **`16/16 = 100%`** (0 hồi quy) | Đóng trọn vòng lặp cải tiến chất lượng |
| `PM-10` | Độ phủ & tốc độ tự động hóa hồi quy | Số kịch bản tự động & thời gian chạy toàn bộ | `≥ 15%` TC | **`27` kịch bản** (8 `.side` + 19 check CAPA) `< 90s` | Rút ngắn `>90%` công sức kiểm thử lại |

## 3.9 Phân tích Chi phí Chất lượng Phần mềm (Cost of Quality – CoQ)

Vận dụng mô hình CoQ của Galin (2004, Chương 22), nhóm thống kê toàn bộ **72 đầu việc thực tế** trên hai bảng phân công công việc của 3 thành viên (tổng cộng **`143,5 giờ công`**: Nam Anh `79,5 giờ`, Yến Phượng `33,5 giờ`, Nhật Hoàn `30,5 giờ`). Áp dụng mức chi phí nhân sự kỹ thuật Junior QA/Dev tham chiếu tại TP.HCM là **`120.000 VNĐ/giờ`**, tổng chi phí chất lượng nội bộ đã đầu tư là **`17.220.000 VNĐ`**, được đặt đối sánh trực tiếp với **Chi phí sai hỏng bên ngoài ($C_{EF}$) ước tính trong 3 tháng đầu vận hành** nếu một phòng khám (quy mô ~3.000 lượt đặt/quý) đưa thẳng bản gốc `1.6.1` vào sử dụng mà không qua kiểm định và khắc phục (Bảng 3.10 và Hình 3.1).

Bảng 3.10. Phân tích định lượng Mô hình Chi phí Chất lượng (CoQ) và mối quan hệ với các lỗi nghiêm trọng

| Thành phần Chi phí Chất lượng (Galin) | Hạng mục công việc thực tế / Kịch bản thiệt hại gắn với lỗi cụ thể | Giờ công (NA / NH / YP) | Chi phí quy đổi (VNĐ) | Tỉ trọng |
| --- | --- | --- | --- | --- |
| **1. Prevention Cost ($C_P$ – Phòng ngừa)** | Lập kế hoạch QA/QC, ánh xạ CMMI/ISO (`6,0h`); phân tích rủi ro & chốt công cụ (`7,0h`); xây dựng hạ tầng `QT-DN`, `HD`, `BM-01..04`, checklist 28 mục (`9,0h`); dựng SCM & Docker/seed chuẩn (`6,5h`); Peer Review chéo 59 TC (`7,5h`) | **`36,0 giờ`** (`22,0 / 7,5 / 6,5`) | **4.320.000** | **25,1%** *(nội bộ)* |
| **2. Appraisal Cost ($C_A$ – Thẩm định)** | Phân tích tĩnh `SA-01..12` & PHPStan (`7,0h`); thiết kế 59 TC (`16,0h`); thực thi 59 TC, checklist & hậu kiểm (`18,0h`); đo `R1–R3`, SUS 5 người, JMeter, Lighthouse (`13,5h`); Selenium IDE & Postman (`9,0h`); tổng hợp số đo & kiểm toán cổng (`10,5h`) | **`74,0 giờ`** (`36,5 / 18,0 / 19,5`) | **8.880.000** | **51,6%** *(nội bộ)* |
| **3. Internal Failure ($C_{IF}$ – Sai hỏng nội bộ)** | Lập 16 phiếu lỗi & truy RCA `file:dòng` (`9,0h`); dựng môi trường sạch tái hiện 16/16 lỗi (`5,5h`); **Rework nội bộ** sửa lỗi Docker dev, selector `TC-M5-03`, bảng `KD-5`, tách `.jtl` `429` (`9,5h`); xây dựng gói bản vá `Baseline 2` (`GP1–GP6`) & xác minh `GP7` (`9,5h`) | **`33,5 giờ`** (`21,0 / 5,0 / 7,5`) | **4.020.000** | **23,3%** *(nội bộ)* |
| **Tổng đầu tư nội bộ** | **Chi phí kiểm soát ($C_P + C_A = 13,20$ tr; `76,7%`) + Sai hỏng nội bộ ($C_{IF} = 4,02$ tr; `23,3%`)** | **`143,5 giờ`** | **17.220.000** | **100%** |
| **4. External Failure ($C_{EF}$ – Sai hỏng bên ngoài phòng tránh trong 1 quý đầu)** | • **`BUG-11` (Critical), `BUG-10` (Major) – Ghi đè hồ sơ bệnh nhân:** Giả định `1,5%` lượt đặt trùng/nhập nhầm email (~45 ca/quý) làm sai lệch thông tin liên lạc & lịch sử khám; tốn 30 phút/ca khôi phục CSDL + 10 ca khiếu nại/bỏ khám + xử lý sự cố dữ liệu cá nhân y tế → **`7.200.000đ` (`30,4%`)**<br>• **`BUG-15, BUG-13, BUG-06` (Major) – Trùng lịch khám bác sĩ:** ~8 ca trùng/tháng (24 ca/quý) vào khung cao điểm sáng gây ùn tắc phòng khám, hoàn/dời lịch, mất bệnh nhân (`200.000đ/ca` + điều phối) → **`6.240.000đ` (`26,3%`)**<br>• **`BUG-08, 09, 03, 04` (Major) – Lỗ hổng khóa & xác thực tài khoản:** Chi phí kỹ thuật ứng cứu, kiểm toán log, thu hồi quyền nhân sự nghỉ việc và thông báo khách hàng cho tối thiểu 1 sự cố xâm nhập dò mật khẩu đa IP / API trong quý → **`6.000.000đ` (`25,3%`)**<br>• **`BUG-14` (Major), `BUG-05, 07, 16` & `U1b=1/5, U4`:** Tổn thất trống ca bác sĩ do hủy sát giờ `<30 phút` (~15 ca/quý × `150.000đ`) + lễ tân tốn 5 phút/ca gọi đổi lại cho ~200 ca đặt nhầm chuyên khoa/giờ do giao diện tiếng Anh & UTC (`16,7h`) → **`4.250.000đ` (`18,0%`)** | *Thiệt hại vận hành bên ngoài nếu không có SQA/QC* | **23.690.000** *(chỉ tính riêng 3 tháng đầu)* | **137,6%** *(so với tổng nội bộ)* |

![](../../testing/evidence/dashboard/coq-chart.png){width=13.8cm}

Hình 3.1. Mô hình Chi phí Chất lượng Phần mềm (CoQ) thực tế của nhóm đối sánh với thiệt hại External Failure phòng tránh được (testing/evidence/dashboard/coq-chart.png)

**Nhận định kinh tế chất lượng từ mô hình CoQ:**
1. **Tác động đòn bẩy của Chi phí Phòng ngừa ($C_P = 25,1\%$):** Khoản đầu tư `36,0 giờ` (`4,32 triệu VNĐ`) ở đầu vòng đời để chuẩn hóa quy trình `QT-DN`, checklist 28 mục và rà soát mã nguồn đã giúp dự đoán trúng `10/16` lỗi (`PM-04 = 62,5%`), bao gồm toàn bộ các lỗi bảo mật `Major` của M7 (`BUG-03, 04, 08, 09`) và lỗi `Critical` `BUG-11` mà các công cụ quét tự động bỏ sót.
2. **Mối quan hệ trực tiếp giữa CoQ và các lỗi nghiêm trọng:** Chỉ riêng 3 cụm lỗi mức `Critical/Major` (`BUG-11/10`, `BUG-15/13/06` và `BUG-08/09/03/04`) đã chiếm tới **`19,44 / 23,69 triệu VNĐ` (`82,0%`)** tổng thiệt hại sai hỏng bên ngoài dự kiến. Đầu tư **`13,20 triệu VNĐ`** cho kiểm soát chất lượng ($C_P + C_A$) và **`4,02 triệu VNĐ`** khắc phục dứt điểm nội bộ ($C_{IF}$) mang lại **lợi ích phòng tránh ròng `6,47 triệu VNĐ` ngay trong quý đầu tiên** (tỉ suất lợi ích phòng tránh trên chi phí kiểm soát đạt **`+79,5%`**, và tiếp tục sinh lợi ròng `~23,7 triệu VNĐ` mỗi quý vận hành tiếp theo), chưa kể giá trị vô hình về bảo mật dữ liệu y tế và uy tín phòng khám.

## 3.10 Kết luận chương

Trên `Baseline 1`, đánh giá theo 13 chỉ số sản phẩm ISO 9126 cho thấy hệ thống gốc Easy!Appointments 1.6.1 **chưa đủ điều kiện đưa thẳng vào vận hành phòng khám**: Tính chức năng không đạt (`F1 = 39/50 = 78,0%`, `F2 = 1` lỗi Critical, `F3 = 68,4%`), Tính tin cậy không đạt (`R1 = 100%` nhưng `R2 = 3/12` lỗi `500` lộ SQL và `R3` bị đặt trùng đồng thời), Tính khả dụng không đạt (`U1 = 135s`, `SUS = 68,5`, `U2 = 81` nhưng `U1b = 1/5`, thiếu thông báo lỗi `U3` và tiếng Việt `U4`), còn Tính hiệu quả đạt có điều kiện (`E3 = 41,98 MiB`; `E2` đạt `100% HTTP 200` với `p90 = 880,7–936,1 ms` trong ngưỡng `100 req/120s/IP` nhưng bị chặn `HTTP 429` khi vượt ngưỡng; `E1` chậm trên Mobile `4,5s`). Ở chiều quy trình, **10 chỉ số Process Metrics (`PM-01..10`)**, **3 đợt kiểm toán PPQA** và mô hình **Chi phí chất lượng CoQ** chứng minh quy trình SQA/QC của nhóm có khả năng phát hiện sớm `62,5%` lỗi từ khâu phòng ngừa, tự sửa sai minh bạch (`5/5` `NC` đã đóng) và tạo hiệu quả kinh tế rõ rệt.