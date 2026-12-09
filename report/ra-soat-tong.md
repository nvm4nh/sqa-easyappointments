# Checklist rà soát tổng trước khi nộp (đầu việc 43)

Lập 09/12/2026 theo yêu cầu và tiêu chí chấm trong `docs/00-de-bai.md`. Cột "Hiện trạng" ghi theo repo, bảng đầu việc và bản nháp báo cáo lúc lập; người phụ trách tích ✓ khi đã kiểm lại.

## A. Yêu cầu tối thiểu của đề bài

| Yêu cầu | Hiện trạng | Còn thiếu | Phụ trách | ✓ |
| --- | --- | --- | --- | --- |
| ≥ 30 test case | 59 case, đã chạy 59/59 (04–05/12) | Hoàn, Phượng kiểm lại kết quả M3–M6, M8 chạy hộ (đầu việc 6, 7) | Hoàn, Phượng | |
| Đánh giá ≥ 4 đặc tính | Bảng 3.5: Chức năng, Tin cậy, Khả dụng có số đo thật | Tính hiệu quả chưa có số đo (E1–E3); U2 Lighthouse chưa đo | Phượng; Nam Anh | |
| Báo cáo lỗi (bug report) | 16 lỗi BUG-01..16 trên GitHub Issues, đủ trường | Trưởng nhóm xác nhận mức độ BUG-15, 16; kiểm thử lại 16 lỗi, ghi ngày (đầu việc 9); xuất Excel/PDF (đầu việc 39) | Cả nhóm; Phượng | |
| ≥ 5 giải pháp cải tiến, gắn lỗi/số đo | 7 giải pháp GP1–GP7, mỗi giải pháp có BUG/chỉ số và cách đo hiệu quả | Nam Anh duyệt | Nam Anh | |
| Báo cáo 30–80 trang, mẫu UEH, 5 chương + TLTK + phụ lục | Bản nháp 47 trang theo mẫu | Chương 1; Ch4 mục 4.5, 4.6, 4.9; TLTK; phụ lục; MSSV, số nhóm, % hoàn thành; cập nhật mục lục, danh mục hình/bảng | Hoàn, Phượng, cả nhóm | |
| Slide 15–25 trang | Chưa có | Dàn ý và slide (đầu việc 35, 36) | Phượng | |
| Bộ test case | Sheet "Test case" | Xuất Excel có kết quả thực tế (đầu việc 38) | Hoàn | |
| Bảng đánh giá chất lượng | Bảng 3.5 trong Chương 3 | Điền E1–E3, U2; xuất ảnh/PDF (đầu việc 40) | Nam Anh, Phượng, Hoàn | |
| Dashboard kết quả | Khung trên Sheet | Cập nhật số liệu cuối, chèn ảnh vào Ch4 (đầu việc 18) | Hoàn | |
| Hình ảnh minh chứng | `testing/evidence/` (ảnh TC, log, kết quả khả dụng) | Chọn ảnh tiêu biểu, đánh số hình, đưa vào phụ lục (đầu việc 32, 41) | Hoàn, cả nhóm | |
| Kiểm thử tự động (điểm cộng) | `testing/selenium/smoke.side` | Chạy trên máy nhóm, chụp log; viết 4.9 (đầu việc 10, 42) | Hoàn | |
| Nộp trước hạn | Hạn 10/12/2026 | | Nam Anh | |

## B. Tiêu chí chấm

| Tiêu chí | Câu hỏi kiểm tra | Chỗ trả lời trong báo cáo | Hiện trạng | ✓ |
| --- | --- | --- | --- | --- |
| Mức độ đầy đủ và logic của quy trình QA/QC | Đủ 5 bước: xác định yêu cầu → kế hoạch → thiết kế và thực hiện kiểm thử → đánh giá → cải tiến? Mỗi bước có đầu ra dùng cho bước sau? | Ch2 (yêu cầu, kế hoạch), Ch4 (thực hiện), Ch3 (đánh giá), Ch5 (cải tiến) | Đủ 5 bước. Mỗi chỉ số ở Bảng 2.3 có số đo ở Bảng 3.5 và giải pháp ở Ch5 | |
| Chất lượng test case và minh chứng | Mỗi case có kỹ thuật thiết kế, đặc tính, bước, dữ liệu, kết quả mong đợi, kết quả thực tế, minh chứng? Kết quả thực tế ghi nguyên văn? | Ch4 mục 4.2–4.6; phụ lục | M1/M2/M9 xong; chờ M3–M8 trong Ch4 và phụ lục | |
| Khả năng phân tích lỗi | Lỗi có mức độ, đặc tính, nguyên nhân gốc dẫn file:dòng, phân biệt "dự đoán từ code" và "đã xác nhận bằng chạy thử"? | Ch3 mục 3.7; Ch4 mục 4.7 | Xong, 5 nhóm nguyên nhân | |
| Đánh giá chất lượng | Có số đo thật cho từng chỉ số, so ngưỡng, kết luận từng đặc tính? Không có số ước lượng? | Ch3 Bảng 3.5 | Còn trống E1–E3, U2 | |
| Tính khả thi của giải pháp | Mỗi giải pháp có biện pháp tạm thời, nơi sửa trong mã, kế hoạch, cách nghiệm thu bằng test case? | Ch5 | Xong | |
| Chất lượng báo cáo | Đúng mẫu UEH; đánh số hình/bảng; chính tả; số liệu khớp Sheet và GitHub; không còn chữ "CẦN BỔ SUNG"; không ghi công công cụ AI | Toàn báo cáo | Còn 12 chỗ "CẦN BỔ SUNG" trong bản nháp | |
| Sản phẩm minh họa | Test case Excel, bug report, bảng đánh giá, dashboard, ảnh minh chứng, script Selenium/Postman/JMeter đều có trong bài nộp? | Phụ lục, thư mục nộp | Chưa xuất | |
| Thuyết trình | Slide 15–25 trang; chia phần trình bày; tập dượt | Slide | Chưa làm (đầu việc 35–37) | |

## C. Kiểm tra nhất quán số liệu trước khi nộp

- [ ] Tổng test case 59; đạt 44, không đạt 15 (74,6%) giống nhau ở Ch3, Ch4, dashboard, slide, Sheet.
- [ ] 16 lỗi: Critical 1, Major 9, Minor 6; giống nhau ở Ch3, Ch4, Sheet Bug report, GitHub Issues.
- [ ] Kết quả khả dụng: trung vị 135 giây; 1/5 đặt đúng không trợ giúp; SUS 68,5; giống nhau ở Ch3, Ch5, Kết luận, slide.
- [ ] Mọi số đo hiệu quả và R1 lấy từ log/ảnh có trong `testing/evidence/`.
- [ ] Công cụ ngoài bài giảng (Postman, JMeter, Lighthouse, PHPStan) có ghi chú "giảng viên đồng ý 03/12".
- [ ] Không còn chữ "CẦN BỔ SUNG", "Chưa đo" chỉ còn ở chỉ số thực sự không đo được (có giải thích ở phần Hạn chế).
- [ ] Mục lục, danh mục hình, danh mục bảng đã cập nhật (Word: chọn toàn bộ, F9).
- [ ] Xuất PDF, kiểm tra số trang 30–80 và font tiếng Việt.
