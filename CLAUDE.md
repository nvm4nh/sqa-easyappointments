# Bối cảnh dự án cho Claude

## Dự án là gì

Đồ án cuối kỳ môn Đảm bảo và Kiểm soát Chất lượng Phần mềm (SQA/QC) tại UEH, nhóm 3 sinh viên, hạn nộp 10/12/2026 (giảng viên dời sang 11:30 ngày 15/12/2026; thuyết trình 17/12).
Đề tài 12: kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh trực tuyến.
Hệ thống được kiểm thử là Easy!Appointments 1.6.1 (PHP/CodeIgniter, MySQL), tự cài bằng Docker, đóng vai hệ thống đặt lịch của một phòng khám.
Nhóm KHÔNG viết phần mềm mới và KHÔNG sửa mã nguồn Easy!Appointments: chỉ kiểm thử, phân tích lỗi, đánh giá chất lượng và đề xuất cải tiến.

Yêu cầu đầy đủ của giảng viên: `docs/00-de-bai.md`. Kế hoạch: `docs/01-ke-hoach-qaqc.md`.

## Nhóm

- Khiếu Hoàng Nam Anh (trưởng nhóm, người dùng chính): M1 Đặt lịch online, M2 Đổi/hủy lịch, M9 Cài đặt đặt lịch; thử nghiệm khả dụng; bảng đánh giá chất lượng; tổng hợp báo cáo.
- Phan Tấn Nhật Hoàn: M3 Quản lý lịch hẹn, M4 Loại khám, M5 Bác sĩ và giờ làm việc; Selenium IDE; dashboard.
- Trần Yến Phượng: M6 Bệnh nhân, M7 Tài khoản và phân quyền, M8 REST API; JMeter, Lighthouse; slide.

## Quy ước bắt buộc

- Trả lời và viết tài liệu bằng tiếng Việt.
- Mô hình chất lượng: ISO 9126 như bài giảng (Tính chức năng, Tính tin cậy, Tính khả dụng, Tính hiệu quả); có thể ghi tên ISO/IEC 25010 tương ứng trong ngoặc.
- Không bịa kết quả kiểm thử. Cột "Kết quả thực tế", "Trạng thái", bug report và số đo chỉ lấy từ việc chạy thật trên hệ thống; nếu chưa có thì để trống hoặc ghi "Chưa chạy".
- Khi nêu quy tắc nghiệp vụ, dẫn file và dòng trong `src/easyappointments` (tag 1.6.1). Đánh dấu rõ điều gì là "dự đoán từ code" và điều gì đã xác nhận bằng chạy thử.
- Công cụ có trong bài giảng: Excel/Word (test case), Bugzilla/Mantis/Jira (quản lý lỗi; nhóm dùng GitHub Issues cùng loại), Selenium (tự động). JMeter, Postman, Lighthouse, PHPStan KHÔNG có trong bài giảng: phải ghi chú "cần giảng viên đồng ý".
- Mã test case: `TC-M<module>-<số>` (ví dụ TC-M1-07). Mã lỗi: `BUG-<số>`.
- Chỉ kiểm thử trên môi trường Docker cục bộ (`env/`), không trên demo công khai của nhà phát triển.
- Commit trong repo: tác giả là thành viên nhóm; KHÔNG thêm dòng `Co-Authored-By` hay bất kỳ ghi công Claude nào vào commit, PR hoặc issue.

## Sản phẩm phải nộp

Báo cáo 30–80 trang theo mẫu UEH (5 chương + tài liệu tham khảo + phụ lục); slide 15–25 trang; bộ test case (≥ 30, đang có 59); bug report; bảng đánh giá chất lượng (≥ 4 đặc tính); dashboard kết quả; hình ảnh minh chứng; ≥ 5 giải pháp cải tiến. Kiểm thử tự động là điểm cộng.

## Nguồn sự thật

| Nội dung | Ở đâu |
| --- | --- |
| Kế hoạch QA/QC (bản sống) | https://claude.ai/artifact/Kympg2yFpGUUNSSEXrbMUX |
| Test case, bug report, dashboard, đánh giá chất lượng (bản sống) | https://claude.ai/artifact/PXTDJ41iEjA6k6mPuCvhHs |
| Danh sách 59 test case (bản tóm tắt) | `docs/04-danh-sach-test-case.md` |
| QC chức năng đăng nhập (6 công cụ SQA) | `docs/06-qc-dang-nhap-xac-thuc.md` |
| Quy tắc nghiệp vụ và điểm nghi lỗi đọc từ code | `docs/02-ghi-chu-ma-nguon.md` |
| Các quyết định đã chốt và lý do | `docs/03-nhat-ky-quyet-dinh.md` |
| Môi trường Docker | `env/` (cổng 8888; Mailpit 8025; phpMyAdmin 8080); dữ liệu mẫu `env/seed.bat` |
| Selenium / Postman / JMeter | `testing/selenium/smoke.side`, `testing/postman/`, `testing/jmeter/` |
| Giao diện mới (đề xuất cải tiến, theme CSS + trang mẫu) | `giao-dien-moi/` ; mockup https://claude.ai/artifact/TurMZJRHtiQaSUnsKmrpce |
| Repo GitHub (riêng tư) | https://github.com/nvm4nh/sqa-easyappointments ; việc của nhóm và lỗi (BUG-xx) theo dõi bằng Issues |

## Lịch trình

2–3/12 cài môi trường, dữ liệu mẫu · 3/12 rà soát chéo test case · 4–5/12 chạy test chức năng, ghi lỗi · 6/12 hiệu năng, bảo mật, Selenium · 7/12 kiểm thử lại, đánh giá · 7–8/12 báo cáo, giải pháp cải tiến · 9/12 slide, rà soát tổng · 10/12 nộp.

## Trạng thái hiện tại (cập nhật khi thay đổi)

- [x] Chọn đề tài và hệ thống
- [x] Kế hoạch QA/QC
- [x] 59 test case (45 + 14 case đăng nhập duyệt 03/12), mẫu bug report, dashboard, bảng đánh giá chất lượng
- [x] Repo GitHub, mẫu issue, issue phân việc
- [x] Script dữ liệu mẫu, Selenium (3 kịch bản), Postman (M8): đã chạy thử trên bản cài tạm của Claude (chỉ để kiểm tra script, CHƯA phải kết quả chính thức). JMeter: chưa chạy thử
- [x] Môi trường Docker `env/` chạy được trên máy Nam Anh; nhập dữ liệu mẫu, smoke test (dùng cho toàn bộ lần chạy 04–05/12)
- [x] Hỏi giảng viên về công cụ ngoài bài giảng: đồng ý (03/12; 08/12 Nam Anh xác nhận không hạn chế). Issue phân việc #1–#6 đã đóng 08/12
- [x] Chạy test, ghi lỗi: 59/59 đã chạy (04/12: 16 case M7; 05/12: 43 case, gồm cả M3–M6, M8 do Claude chạy hộ trên máy Nam Anh, Hoàn và Phượng sẽ kiểm lại; `testing/evidence/ket-qua-chay-2026-12-05.md`). BUG-01..14 là issue #28–#31, #33–#36, #38–#43
- [ ] Báo cáo, slide. 08/12: bản nháp `report/ban-nhap/` (Lời mở đầu, phân công, Ch2, Ch3 có bảng đánh giá chất lượng, Ch4 phần M1/M2/M9 + QC đăng nhập + 14 lỗi, Ch5 7 giải pháp + kế hoạch, Kết luận) ghép thành `report/Bao-cao-ban-nhap-2026-12-09.docx`; còn chỗ "CẦN BỔ SUNG" cho Ch1, Ch4 phần Hoàn/Phượng, số đo hiệu quả, TLTK, phụ lục. 10/12: Ch1, 4.3 dashboard, 4.5 M3–M5, 4.9 Selenium (chạy thật 10/12, 3/3 đạt), Phụ lục A–F đã viết thay Hoàn; ghép lại `report/Bao-cao-ban-nhap-2026-12-10.docx/.pdf` (117 trang, Times New Roman 13, cách dòng 1.5; Chương 1 tr. 16, Kết luận tr. 81, TLTK tr. 84, phụ lục tr. 86–117; Phụ lục B rút gọn thành bảng; Chương 1 đã viết lại các đoạn bám sát slide, chưa chạy Turnitin). 12/12: bản chính là file Word trên máy Nam Anh `Downloads/Báo cáo đồ án cuối kì SQAQC - Nhóm 1.docx` (125 trang, có MSSV nên không đưa vào repo công khai); đã thêm kết luận chương 2.5, 3.8, 4.11, 5.4; 4.9.5 Selenium quản trị M3–M5 (`testing/selenium/quan-tri.side`, chạy 12/12 3 lần, mỗi lần 3/3 đạt); 4.10 ma trận truy vết (Bảng 4.10, 4.11); CL-12 kiểm bổ sung = Không đạt, SA-03 đã xác nhận. Thư mục `report/ban-nhap/` không còn đồng bộ đầy đủ với bản Word
- [x] Thử khả dụng 5 người: đã chạy 09/12 (`testing/kha-dung/ket-qua-kha-dung-2026-12-09.md`; KD-2 tính theo "đặt đúng thẻ nhiệm vụ, không trợ giúp" = 1/5; 12/12 soát lại bảng ghi: KD-5 = 0/5, số lần sai ND2/ND4 = 0, minh chứng `testing/evidence/kha-dung/`)
- [x] Đo tin cậy R1/R2/R3: chạy 09/12 (`testing/tin-cay/huong-dan-do-tin-cay.md` mục 3): R1 đạt, R2 3/12 trả 500 (BUG-16 #50), R3 2 cặp lịch trùng khi đặt đồng thời (BUG-15 #49); mức độ đã xác nhận 09/12: BUG-15 Major, BUG-16 Minor
