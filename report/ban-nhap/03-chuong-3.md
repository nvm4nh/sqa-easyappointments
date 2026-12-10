# Chương 3: PHÂN TÍCH VÀ ĐÁNH GIÁ CHẤT LƯỢNG PHẦN MỀM

Chương này trình bày bước 4 của quy trình: đo các chỉ số đã đặt ở Bảng 2.3, so với ngưỡng, kết luận từng đặc tính chất lượng theo ISO 9126, sau đó phân tích nguyên nhân gốc của các lỗi trong mã nguồn. Mọi số đo trong chương lấy từ các lần chạy thật trên môi trường Docker của nhóm ngày 04/12, 05/12 và 09/12/2026 (`testing/evidence/ket-qua-chay-2026-12-04.md`, `ket-qua-chay-2026-12-05.md`, `testing/evidence/tin-cay/`, `testing/kha-dung/`). Nhóm không ước lượng số đo nào.

Quy ước khi nêu nguyên nhân: "dự đoán từ code" là kết luận đọc từ mã nguồn 1.6.1; "đã xác nhận bằng chạy thử" là hành vi đã quan sát khi chạy test case. Phần lớn nguyên nhân dưới đây là dự đoán từ code **và** khớp với kết quả chạy thử; nhóm không chạy trình gỡ lỗi (debugger) để theo dõi từng dòng.

## 3.1 Phương pháp đo

Bảng 3.1. Nguồn số liệu của từng chỉ số

| Chỉ số | Nguồn số liệu | Người đo | Trạng thái |
| --- | --- | --- | --- |
| F1, F2, F3 | 59 test case đã chạy; GitHub Issues BUG-01 đến BUG-16 | Cả nhóm | Đã có |
| R1 | `testing/tin-cay/do-tin-cay.bat` (khởi động lại container, đếm bản ghi), 09/12 | Nam Anh | Đã có |
| R2 | Quan sát khi chạy test case; 12 request sai qua API trong script đo tin cậy, 09/12 | Nam Anh | Đã có |
| R3 | TC-M1-06, TC-M8-05; đặt đồng thời 3 trình duyệt × 3 lần, 09/12 | Nam Anh | Đã có |
| U1 | Thử nghiệm 5 người dùng mới ngày 09/12 (`testing/kha-dung/ket-qua-kha-dung-2026-12-09.md`) | Nam Anh | Đã có |
| U2 | Lighthouse 13.5.0 trang đặt lịch `http://localhost:8888/`, 3 lần Mobile và 3 lần Desktop, 09/12 (`testing/evidence/lighthouse-*.html`) | Phượng | Đã có |
| E1 | Lighthouse 13.5.0 trang đặt lịch, 3 lần Mobile và 3 lần Desktop, 09/12 (`testing/evidence/lighthouse-*.html`) | Phượng | Đã có |
| U3 | Test case khả dụng TC-M1-05, TC-M2-03, TC-M7-09, TC-M9-04 và các quan sát khi chạy | Nam Anh | Đã có |
| U4 | Giao diện khi chạy test; thư mục `application/language` | Nam Anh | Đã có |
| E2 | JMeter 5.6.3 `testing/jmeter/availabilities-load.jmx`, 3 lần chạy không giao diện, 09/12 (`testing/jmeter/ket-qua-jmeter.md`) | Phượng | Đã có |
| E3 | `docker stats --no-stream`, 3 lần trong lúc JMeter chạy, 09/12 (`testing/evidence/docker-stats-jmeter.png`) | Phượng | Đã có |

## 3.2 Tính chức năng (Functionality)

### 3.2.1 Tỉ lệ test case đạt

Cả 59 test case đã được chạy (16 case M7 ngày 04/12, 43 case ngày 05/12). Kết quả: 44 đạt, 15 không đạt, 0 bị chặn.

Bảng 3.2. Kết quả test case theo module

| Module | Số TC | Đạt | Không đạt | Tỉ lệ đạt | Case không đạt |
| --- | --- | --- | --- | --- | --- |
| M1 Đặt lịch online | 7 | 5 | 2 | 71,4% | TC-M1-05, TC-M1-07 |
| M2 Đổi / hủy lịch | 4 | 2 | 2 | 50,0% | TC-M2-03, TC-M2-04 |
| M3 Quản lý lịch hẹn | 5 | 5 | 0 | 100% | |
| M4 Loại khám | 5 | 5 | 0 | 100% | |
| M5 Bác sĩ, giờ làm việc | 5 | 5 | 0 | 100% | |
| M6 Bệnh nhân | 4 | 2 | 2 | 50,0% | TC-M6-02, TC-M6-03 |
| M7 Tài khoản, phân quyền | 20 | 13 | 7 | 65,0% | TC-M7-09, -10, -13, -14, -16, -17, -18 |
| M8 REST API | 5 | 3 | 2 | 60,0% | TC-M8-04, TC-M8-05 |
| M9 Cài đặt đặt lịch | 4 | 4 | 0 | 100% | |
| **Tổng** | **59** | **44** | **15** | **74,6%** | |

Bảng 3.3. Kết quả theo đặc tính được gán cho test case

| Đặc tính của test case | Số TC | Đạt | Tỉ lệ đạt |
| --- | --- | --- | --- |
| Chức năng (phù hợp, chính xác, bảo mật) | 50 | 39 | 78,0% |
| Tin cậy | 5 | 4 | 80,0% |
| Khả dụng | 4 | 1 | 25,0% |

Ba module quản trị M3, M4, M5 đạt 100%: các kiểm tra dữ liệu nhập ở trang quản trị (thời lượng, giá, email, mật khẩu, tên đăng nhập trùng, mã HTML) hoạt động đúng. Lỗi tập trung ở các đường vào mà bệnh nhân hoặc bên ngoài dùng trực tiếp: trang đặt lịch công khai (M1, M2), đăng nhập (M7), REST API (M8), và dữ liệu bệnh nhân (M6).

### 3.2.2 Lỗi theo mức độ và module

Bảng 3.4. 16 lỗi theo mức độ

| Mức độ | Số lỗi | Mã lỗi |
| --- | --- | --- |
| Critical | 1 | BUG-11 |
| Major | 9 | BUG-03, BUG-04, BUG-06, BUG-08, BUG-09, BUG-10, BUG-13, BUG-14, BUG-15 |
| Minor | 6 | BUG-01, BUG-02, BUG-05, BUG-07, BUG-12, BUG-16 |
| Trivial | 0 | |

Theo module: M7 có 6 lỗi (BUG-01, 02, 03, 04, 08, 09), M1 có 3 (BUG-05, 06, 15), M2 có 2 (BUG-07, 14), M6 có 2 (BUG-10, 11), M8 có 3 (BUG-12, 13, 16); M3, M4, M5, M9 không có lỗi. Theo đặc tính bị ảnh hưởng: Tính chức năng 9 lỗi, Tính khả dụng 4 lỗi, Tính tin cậy 3 lỗi. BUG-01 đến BUG-14 phát hiện từ 15 test case không đạt; BUG-15, BUG-16 phát hiện khi đo Tính tin cậy ngày 09/12 (mức độ trưởng nhóm xác nhận 09/12).

### 3.2.3 Tỉ lệ test case bảo mật đạt

Test case bảo mật là 19 case có đặc tính "Chức năng – bảo mật" trong danh sách test case: TC-M4-05, TC-M5-02, TC-M6-03, TC-M7-02, -03, -04, -05, -06, -08, -10, -11, -13, -14, -16, -18, -19, -20, TC-M8-01, TC-M9-03. Không đạt 6 case: TC-M6-03 (BUG-11), TC-M7-10 (BUG-01), TC-M7-13 (BUG-02), TC-M7-14 (BUG-08), TC-M7-16 (BUG-03), TC-M7-18 (BUG-09). Tỉ lệ đạt 13/19 = 68,4%.

Các cơ chế bảo mật cơ bản hoạt động đúng khi chạy thử: phân quyền theo vai trò (TC-M7-05, -06), không lộ tài khoản có tồn tại hay không qua thông báo (TC-M7-02), chống SQL injection ở ô mật khẩu (TC-M7-11), escape mã HTML/script (TC-M4-05), đổi mã phiên sau đăng nhập và hủy phiên khi đăng xuất (TC-M7-19), CAPTCHA dùng một lần (TC-M7-20), API từ chối request không xác thực (TC-M8-01). Điểm yếu nằm ở cơ chế chống dò mật khẩu và bảo vệ hồ sơ bệnh nhân (mục 3.6).

## 3.3 Tính tin cậy (Reliability)

| Chỉ số | Kết quả | Nguồn |
| --- | --- | --- |
| R1 Dữ liệu còn sau khởi động lại | Trước, sau `docker compose restart` và sau `down` + `up -d`: 13 lịch, 23 người dùng, 5 loại khám, 80 cài đặt, id lịch lớn nhất 25, không đổi; trang đặt lịch HTTP 200 (0,086 / 0,160 / 0,092 giây). Dữ liệu còn 100% | `testing/evidence/tin-cay/tin-cay-20261209-185010.txt`, ảnh R1_1, R1_2 |
| R2 Phản hồi HTTP 5xx khi dữ liệu không hợp lệ | 12 request sai qua API (09/12): 9 trả đúng 400/404, **3 trả HTTP 500**: body không phải JSON (R2-03), API giờ trống thiếu tham số (R2-11), ngày `abc` (R2-12, body lộ lỗi SQL `Incorrect DATETIME value`) → BUG-16. Thêm 3 lần HTTP 500 quan sát khi chạy test case: khung giờ đã có người đặt (TC-M1-06), bệnh nhân đặt lịch nằm trong lịch đã có (TC-M1-07 bước 2), dùng lại link đặt lại mật khẩu (CL-27) | Log 09/12; kết quả chạy 05/12 |
| R3 Lịch trùng khi đặt đồng thời | 3 trình duyệt bấm Confirm cùng lúc (lệch dưới 0,06 giây), 3 lần, BS. An 16/12: lần 1 (11:00) và lần 2 (11:30) mỗi lần tạo được **2 lịch cùng khung giờ**, lần 3 (13:00) chỉ 1 lịch. Truy vấn CSDL: **2 cặp lịch trùng** → BUG-15. Với 2 trình duyệt (TC-M1-06, 05/12): 0 lịch trùng. Qua API: tạo được lịch trùng, HTTP 201 (TC-M8-05, BUG-13) | Log và ảnh R3_1_1 … R3_3_3, 09/12 |

Khả năng phục hồi tốt: dữ liệu nằm trong volume MySQL nên còn nguyên sau cả hai kiểu khởi động lại (riêng hộp thư Mailpit không có volume nên mất email cũ, không ảnh hưởng dữ liệu của hệ thống). Khi gặp dữ liệu sai, hệ thống không tạo bản ghi sai nào, nhưng 6 trường hợp trả HTTP 500 (lỗi máy chủ) thay cho 4xx, trong đó R2-12 còn lộ câu lỗi SQL. Theo ngưỡng R2 = 0, chỉ số này không đạt.

Kết quả R3 là phát hiện quan trọng nhất của phần đo tin cậy: khi 3 bệnh nhân xác nhận cùng một khung giờ gần như cùng lúc, 2/3 lần hệ thống tạo 2 lịch trùng cho cùng bác sĩ. Đây là lỗi tranh chấp (race condition): `application/controllers/Booking.php` kiểm tra khung giờ còn trống ở dòng 449 (`check_datetime_availability`) rồi mới lưu ở dòng 567, giữa hai bước không có transaction hay khóa (dự đoán từ code, khớp kết quả chạy). Thử với 2 trình duyệt ngày 05/12 không tái hiện được, cho thấy lỗi phụ thuộc thời điểm và cần kiểm thử đồng thời có chủ đích mới phát hiện.

Cơ chế chống đặt trùng của trang công khai hoạt động đúng với hai người cùng đặt một khung (TC-M1-06), và Calendar quản trị có hộp thoại cảnh báo trùng lịch (TC-M3-02). Tuy nhiên REST API bỏ qua toàn bộ kiểm tra này (BUG-13), và kiểm tra trùng lịch của bệnh nhân chỉ bắt trường hợp bao trọn (BUG-06).

## 3.4 Tính khả dụng (Usability)

| Chỉ số | Kết quả | Nguồn |
| --- | --- | --- |
| U1 Thời gian người mới đặt xong 1 lịch | Trung vị 135 giây, lâu nhất 200 giây (5 người, 09/12). Chỉ 1/5 người đặt đúng thẻ nhiệm vụ mà không cần trợ giúp; 2/5 đặt nhầm bác sĩ và loại khám; điểm SUS trung bình 68,5 | `testing/kha-dung/ket-qua-kha-dung-2026-12-09.md` |
| U2 Lighthouse Accessibility | 81/100 ở cả 6 lần đo (3 Mobile, 3 Desktop), 09/12 | `testing/evidence/lighthouse-mobile-run1..3.html`, `lighthouse-desktop-run1..3.html` |
| U3 Thông báo lỗi rõ ràng | Không có ở nhiều chỗ: form đặt lịch chỉ tô đỏ ô sai, không có dòng chữ nào (TC-M1-05, BUG-05; TC-M9-04); hủy lịch bỏ trống lý do chỉ tô đỏ (TC-M2-03, BUG-07); dữ liệu đăng nhập sai định dạng hiện hộp thoại lỗi chung (TC-M7-09, -10, BUG-01); thông báo khóa đăng nhập không nêu thời gian chờ (TC-M7-13, BUG-02); đặt lịch khi đã tắt đặt lịch chỉ báo "An Error Was Encountered" (TC-M9-03) | Kết quả chạy 04–05/12 |
| U4 Giao diện tiếng Việt | Không có. Khi chạy, toàn bộ trang đặt lịch, email và trang quản trị hiển thị tiếng Anh. Thư mục `application/language/` có 43 ngôn ngữ, không có tiếng Việt (dự đoán từ code) | TC-M1-01 và các case khác |

Điểm U2 lấy từ 6 báo cáo Lighthouse 13.5.0 do Phượng chạy ngày 09/12/2026 (21:21–21:25) trên trang đặt lịch `http://localhost:8888/` của môi trường Docker (Lighthouse là công cụ ngoài bài giảng, giảng viên đồng ý 03/12). Cả 6 lần đều cho 81/100, chỉ vừa qua ngưỡng 80. Lighthouse báo 3 mục không đạt, giống nhau ở cả 6 lần: (1) màu chữ và màu nền không đủ độ tương phản (`color-contrast`); (2) thẻ `<meta name="viewport">` dùng `user-scalable="no"` hoặc `maximum-scale` nhỏ hơn 5, nên người nhìn kém không phóng to được trang trên điện thoại (`meta-viewport`); (3) trang không có vùng nội dung chính `<main>` cho trình đọc màn hình (`landmark-one-main`). Lighthouse chỉ kiểm tra tự động một phần tiêu chí tiếp cận, nên điểm này không thay cho kiểm tra thủ công với trình đọc màn hình.

Thử nghiệm khả dụng ngày 09/12 với 5 người chưa từng dùng hệ thống (20–36 tuổi, 3 người ít dùng tiếng Anh), nhiệm vụ đặt Khám tổng quát với BS. An vào 15/12 theo giờ ghi trên thẻ:

- Thời gian từ khi mở trang đến khi đặt xong: 107, 200, 135, 122, 187 giây (trung vị 135 giây). Đạt ngưỡng 3 phút.
- Đối chiếu CSDL: ND1, ND2 đặt đúng; ND3 đặt rồi hủy ở nhiệm vụ N3; ND4 đặt nhầm "Tư vấn dinh dưỡng nhóm" với BS. Bình; ND5 đặt nhầm "Khám nhi" với BS. Bình, lệch 30 phút. Ba người cần trợ giúp (ND1, ND3, ND5). Nhóm chốt cách tính "hoàn thành" là đặt đúng thẻ nhiệm vụ và không cần trợ giúp: chỉ 1/5 người (ND2) hoàn thành, dưới ngưỡng 5/5.
- Điểm SUS: 67,5; 72,5; 72,5; 72,5; 57,5 (trung bình 68,5, sát mức 68).
- Điểm vướng lặp lại: ô Timezone khó tìm hoặc khó hiểu (4/5 người, ví dụ "Lúc đầu tôi nghĩ đó là chọn quốc gia"); muốn có tiếng Việt (3/5 cần, 2/5 thấy có thì tốt; ND5 cần trợ giúp khi điền thông tin bằng tiếng Anh); chọn nhầm bác sĩ hoặc loại khám mà không nhận ra (2/5).
- Hạn chế: một số ô của bảng ghi chưa nhất quán (thời gian ND1, ND2 lệch vài giây so với giờ bắt đầu/kết thúc; ND1, ND5 ghi "để UTC" nhưng lịch lưu đúng giờ Việt Nam), nhóm ghi rõ trong `testing/kha-dung/ket-qua-kha-dung-2026-12-09.md`.

Các quan sát khả dụng khác khi chạy test (nhóm quyết định ngày 05/12 không ghi thành lỗi, đưa vào giải pháp cải tiến):

- Ô Timezone ở bước chọn giờ của trang đặt lịch mặc định là `UTC`, không phải giờ Việt Nam. Bệnh nhân không đổi sẽ thấy khung giờ lệch 7 tiếng so với giờ phòng khám (quan sát mọi case M1 ngày 05/12).
- Tên bác sĩ hiển thị đảo thứ tự: "An Nguyễn Văn" thay vì "Nguyễn Văn An" (TC-M1-01). Nguyên nhân dự đoán từ code: `assets/js/pages/booking.js:391` ghép `first_name + ' ' + last_name`.
- Mỗi lịch mới, đổi hoặc hủy gửi 4 email (bệnh nhân, bác sĩ, admin, lễ tân), nhiều hơn mong đợi 2 email (TC-M1-01, TC-M2-01, TC-M2-02).
- Calendar quản trị hiện cùng lúc hộp thoại đúng lý do và dòng "A server communication error occurred", và hỏi "gửi thông báo?" trước khi kiểm tra thời lượng (TC-M3-04).
- Xóa ngày ngoại lệ giờ làm không hỏi xác nhận; xóa bệnh nhân đang có lịch chỉ hỏi chung "This action cannot be undone." rồi xóa luôn lịch (TC-M5-04, TC-M6-04).

## 3.5 Tính hiệu quả (Efficiency)

| Chỉ số | Ngưỡng | Kết quả | Đạt? | Nguồn |
| --- | --- | --- | --- | --- |
| E1 Thời gian tải trang đặt lịch (LCP) | ≤ 3 s | Desktop 0,4 s (3 lần: 0,4 / 0,4 / 0,5 s). Mobile 4,5 s (3 lần: 4,5 / 4,6 / 4,5 s) | Desktop đạt, Mobile không đạt | `testing/evidence/lighthouse-desktop-run1..3.html`, `lighthouse-mobile-run1..3.html` |
| E2 p90 API giờ trống, 20 người dùng | ≤ 1 s | 592,6 / 400,0 / 543,6 ms (3 lần) | Đạt | `testing/jmeter/ket-qua-jmeter.md`, `report1..3/index.html` |
| E3 RAM container ứng dụng | < 512 MB | 41,98 MiB (3 lần đo) | Đạt | `testing/evidence/docker-stats-jmeter.png` |

Cấu hình đo (09/12/2026, môi trường Docker cục bộ trên máy cá nhân): CPU Intel Core i5-13420H, RAM 16 GB, Docker cấp tối đa 7,6 GiB cho các container.

- **JMeter 5.6.3**, chạy không giao diện (`jmeter -n`), kịch bản `availabilities-load.jmx`: 20 luồng, ramp-up 5 giây, 10 vòng (200 request mỗi lần), gọi `GET /api/v1/availabilities` của BS. An, dịch vụ Khám tổng quát, xác thực Basic Auth, kiểm tra mã 200; chạy 3 lần.
- **Lighthouse 13.5.0**, trang đặt lịch `http://localhost:8888/`, cửa sổ ẩn danh, Mobile và Desktop mỗi chế độ 3 lần, lấy trung vị.
- **`docker stats --no-stream`** chạy 3 lần trong lúc JMeter đang chạy.

Bảng 3.5a. Kết quả JMeter 3 lần chạy

| Lần | p90 (ms) | Trung bình (ms) | Tỉ lệ lỗi | Loại lỗi |
| --- | --- | --- | --- | --- |
| 1 | 592,6 | 441,5 | 0,0% | không có |
| 2 | 400,0 | 294,6 | 20,5% (41/200 request) | HTTP 429 |
| 3 | 543,6 | 418,1 | 0,5% (1/200 request) | HTTP 429 |

Phân tích:

- **E2 đạt với biên an toàn:** p90 cao nhất là 592,6 ms so với ngưỡng 1000 ms, thời gian trung bình 294–441 ms. Lần 1 không có lỗi. Lần 2 và 3 có request trả HTTP 429; vì p90 tính trên cả các request này nên nhóm kết luận E2 dựa trên cả 3 lần chứ không riêng lần 2, và lần 1 (không lỗi, p90 592,6 ms) là số đo sạch nhất. Nhóm không truy được nguyên nhân của mã 429 tới dòng mã nguồn (mục Hạn chế trong Kết luận).
- **E3 đạt rất rộng:** container ứng dụng `sqa-ea-app-1` dùng 41,98 MiB, bằng 8,2% ngưỡng 512 MB. Các container còn lại trong cùng lần đo: MySQL 439,1 MiB, Mailpit 28,11 MiB, phpMyAdmin 11,58 MiB; tổng bốn container khoảng 520,8 MiB trên giới hạn 7,6 GiB.
- **E1 không đạt trên Mobile:** LCP 4,5 s so với ngưỡng 3 s; điểm Performance Mobile 80–82. Trên Desktop LCP chỉ 0,4 s. Kết quả Mobile là giả lập điện thoại băng thông hạn chế của Lighthouse, chưa đo trên điện thoại thật, và nhóm chưa phân tích chi tiết tài nguyên nào làm chậm trang.
- Điểm Accessibility (chỉ số U2) đo cùng 6 lần Lighthouse, đã trình bày ở mục 3.4.

**Kết luận Tính hiệu quả: đạt một phần.** E2 và E3 đạt; E1 đạt trên Desktop nhưng không đạt trên Mobile. Với phòng khám có nhiều bệnh nhân đặt lịch bằng điện thoại, thời gian tải trên Mobile là điểm cần cải thiện.

## 3.6 Bảng đánh giá chất lượng tổng hợp

Bảng 3.5. Đánh giá 4 đặc tính chất lượng theo ISO 9126 (cập nhật 10/12/2026)

| Đặc tính (ISO 9126) | ISO/IEC 25010 | Chỉ số | Ngưỡng | Kết quả đo | Đạt? |
| --- | --- | --- | --- | --- | --- |
| Tính chức năng | Functional suitability, Security | F1 Tỉ lệ TC đạt | ≥ 90% | 44/59 = 74,6% | Không đạt |
| | | F2 Lỗi Critical còn mở | 0 | 1 (BUG-11) | Không đạt |
| | | F3 Tỉ lệ TC bảo mật đạt | 100% | 13/19 = 68,4% | Không đạt |
| Tính tin cậy | Reliability | R1 Dữ liệu còn sau khởi động lại | 100% | 100% (13/23/5/80 bản ghi không đổi qua 2 lần khởi động lại) | Đạt |
| | | R2 Số phản hồi 5xx khi nhập sai | 0 | 3/12 request sai qua API (BUG-16); thêm 3 lần khi chạy test case | Không đạt |
| | | R3 Lịch trùng khi đặt đồng thời | 0 | 2 cặp lịch trùng sau 3 lần đặt đồng thời 3 trình duyệt (BUG-15); API cho tạo lịch trùng (BUG-13) | Không đạt |
| Tính khả dụng | Usability | U1 Thời gian người mới đặt lịch | ≤ 3 phút | Trung vị 135 giây, lớn nhất 200 giây | Đạt |
| | | U1b Tỉ lệ đặt đúng, không trợ giúp (bổ sung) | 5/5 | 1/5 | Không đạt |
| | | U1c Điểm SUS trung bình (bổ sung) | ≥ 68 | 68,5 | Đạt sát ngưỡng |
| | | U2 Lighthouse Accessibility | ≥ 80 | 81 (6/6 lần đo) | Đạt sát ngưỡng |
| | | U3 Thông báo lỗi rõ ràng | Có | Thiếu ở 5 tình huống (BUG-01, 02, 05, 07; TC-M9-03) | Không đạt |
| | | U4 Giao diện tiếng Việt | Có | Không có | Không đạt |
| Tính hiệu quả | Performance efficiency | E1 Thời gian tải trang đặt lịch (LCP) | ≤ 3 s | Desktop 0,4 s; Mobile 4,5 s | Không đạt (Mobile) |
| | | E2 p90 API giờ trống, 20 người dùng | ≤ 1 s | 400,0 – 592,6 ms (3 lần) | Đạt |
| | | E3 RAM container ứng dụng | < 512 MB | 41,98 MiB | Đạt |

Kết luận từng đặc tính:

- **Tính chức năng: Không đạt.** Cả ba chỉ số dưới ngưỡng. Nghiệp vụ quản trị (M3–M5, M9) chính xác; lỗi nằm ở bảo vệ hồ sơ bệnh nhân, kiểm tra trùng lịch và cơ chế đăng nhập.
- **Tính tin cậy: Không đạt.** Phục hồi đạt (R1 100%), nhưng R2 và R3 không đạt: dữ liệu sai làm máy chủ trả lỗi 500, và đặt đồng thời tạo được lịch trùng cho cùng bác sĩ (race condition), ngoài ra REST API bỏ qua kiểm tra trùng lịch.
- **Tính khả dụng: Không đạt.** Người mới đặt lịch đủ nhanh (trung vị 135 giây) và chấm SUS 68,5, nhưng chỉ 1/5 người đặt đúng lịch mà không cần trợ giúp, 2/5 đặt nhầm bác sĩ và loại khám mà không nhận ra; U2 đạt sát ngưỡng (81/100) nhưng còn 3 lỗi tiếp cận; U3, U4 không đạt. Với phòng khám Việt Nam, thiếu tiếng Việt và ô múi giờ khó hiểu (4/5 người vướng) là hai rào cản lớn nhất.
- **Tính hiệu quả: Đạt một phần.** p90 API giờ trống 400–593 ms (ngưỡng 1 s) và container ứng dụng dùng 41,98 MiB RAM (ngưỡng 512 MB) đều đạt; thời gian tải trang đặt lịch đạt trên Desktop (0,4 s) nhưng không đạt trên Mobile (4,5 s, ngưỡng 3 s).

## 3.7 Phân tích nguyên nhân gốc

Nhóm gom 16 lỗi thành 5 nhóm nguyên nhân. Đường dẫn tính từ thư mục mã nguồn Easy!Appointments 1.6.1.

Bảng 3.6. Nhóm nguyên nhân gốc

| Nhóm nguyên nhân | Lỗi | Vị trí trong mã nguồn | Mức chắc chắn |
| --- | --- | --- | --- |
| A. Kiểm tra trùng lịch không thống nhất giữa các đường tạo lịch và không nguyên tử | BUG-06, BUG-13, BUG-15 | `application/controllers/Booking.php:504-505` chỉ chặn khi lịch cũ bao trọn lịch mới (`start_datetime <= start_mới` và `end_datetime >= end_mới`); `application/controllers/api/v1/Appointments_api_v1.php:208-223` gọi thẳng `appointments_model->save()`, không kiểm tra giờ trống; Calendar quản trị thì có kiểm tra `check_provider_conflict` (TC-M3-02 đạt); trang công khai kiểm tra ở `Booking.php:449` rồi lưu ở `:567` không có transaction hay khóa (BUG-15) | Dự đoán từ code, khớp kết quả chạy |
| B. Tìm bệnh nhân theo email rồi ghi đè | BUG-10, BUG-11 | `application/models/Customers_model.php:67-69` (`save()` tìm id theo email trước khi kiểm tra, nên bản ghi mới thành bản cập nhật); `application/controllers/Booking.php:498-499` tìm theo email rồi `:553` lưu họ tên, SĐT người đặt nhập vào hồ sơ cũ; trang quản trị gọi ở `application/controllers/Customers.php:276` | Dự đoán từ code, khớp kết quả chạy |
| C. Quy tắc nghiệp vụ chỉ kiểm ở trình duyệt hoặc chỉ ở một bước | BUG-07, BUG-12, BUG-14 | SĐT chỉ kiểm định dạng ở `assets/js/pages/booking.js:713-716`, server `Customers_model.php:105-128` chỉ kiểm có nhập; lý do hủy so `=== ''` ở `booking.js:585`, server `Booking_cancellation.php:75` kiểm `empty()` trước khi `trim` ở `:83`; giới hạn 30 phút chỉ kiểm khi mở trang đổi lịch (`Booking.php:184`, `:242-250`), hàm hủy `Booking_cancellation.php:49-148` không kiểm | Dự đoán từ code, khớp kết quả chạy |
| D. Cơ chế xác thực chỉ dựa trên IP, thiếu trạng thái tài khoản | BUG-03, BUG-04, BUG-08, BUG-09 | Giới hạn đăng nhập theo khóa cache `login_attempts_<ip>` (`application/controllers/Login.php:207`, `:218-248`); CSDL không có cột trạng thái khóa tài khoản (migration 001, dòng 323-382); Basic Auth API kiểm tra ở `application/libraries/Api.php:77-90` không qua bộ đếm; tạo tài khoản không kiểm định dạng tên (`Secretaries_model.php:140`) trong khi đăng nhập chỉ nhận `[a-zA-Z0-9_@.-]` (`Login.php:137`) | Dự đoán từ code, khớp kết quả chạy |
| E. Xử lý và hiển thị thông báo lỗi | BUG-01, BUG-02, BUG-05, BUG-16 | `booking.js:702`, `:718` ghi thông báo vào phần tử `#form-message` không có trên trang đặt lịch (đã xác nhận bằng chạy thử: 0 phần tử); dữ liệu đăng nhập sai định dạng ném lỗi ở `Login.php:137`, `:148-150` → HTTP 400 → hộp thoại chung `assets/js/app.js:17-45`; thông báo khóa cố định và `:235` gia hạn khóa mỗi lần thử; API không kiểm định dạng body JSON và tham số `date` trước khi truy vấn nên lỗi CSDL trả nguyên dạng HTTP 500 (BUG-16, chưa truy tới dòng lệnh) | Dự đoán từ code, khớp kết quả chạy (BUG-16: dự đoán) |

Nhận xét chung về nguyên nhân:

1. **Một quy tắc nghiệp vụ được cài đặt nhiều lần ở nhiều đường vào** (trang công khai, Calendar quản trị, REST API, JavaScript) và mỗi nơi kiểm tra khác nhau. Nhóm A và C đều xuất phát từ đây: Calendar kiểm tra trùng lịch, API thì không; JavaScript kiểm tra SĐT, server thì không; trang đổi lịch kiểm tra 30 phút, hàm hủy thì không. Đây là điểm yếu về quy trình phát triển (thiếu một lớp nghiệp vụ dùng chung và thiếu test hồi quy cho từng đường vào), không chỉ là lỗi lập trình riêng lẻ.
2. **Định danh bệnh nhân chỉ bằng email, không có xác minh.** Vì bệnh nhân không có tài khoản, hệ thống coi "ai biết email" là chủ hồ sơ (nhóm B). Đây là lỗi duy nhất mức Critical vì làm sai lệch dữ liệu y tế của người khác.
3. **Thiết kế chống dò mật khẩu ở mức tối thiểu** (nhóm D): đủ chặn một máy dò liên tục, nhưng không chặn dò từ nhiều IP hay qua API, và không cho quản trị viên khóa tài khoản.
4. Ở chiều ngược lại, các phần kiểm tra dữ liệu của trang quản trị (M3–M5) và cơ chế bảo mật cơ bản (escape HTML, Query Builder, bcrypt, CSRF, đổi mã phiên) được cài đặt tốt và đã đạt khi chạy thử.

Phân tích tĩnh bằng PHPStan mức 5 trên mã đăng nhập cho 5 cảnh báo khi có cấu hình (2 lỗi kiểu dữ liệu nhẹ, 3 cảnh báo giả) và không phát hiện lỗi logic nào ở nhóm D; các lỗi nhóm D đều do rà soát thủ công theo checklist tìm ra rồi được test case xác nhận (`testing/evidence/ket-qua-qc-dang-nhap-2026-12-05.md`). Điều này cho thấy với lỗi nghiệp vụ và bảo mật, rà soát mã theo checklist hiệu quả hơn công cụ phân tích tĩnh tự động.