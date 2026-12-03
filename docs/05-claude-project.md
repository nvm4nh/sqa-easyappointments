# Thiết lập Project trên Claude

Thư mục `Downloads\QAQC\claude-project` trên máy trưởng nhóm đã gom sẵn mọi file cần tải lên.

## 1. Tạo Project

Trên claude.ai: **Projects → Create project**.

- **Tên:** `Đồ án SQA/QC – Easy!Appointments`
- **Mô tả:** `Kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh Easy!Appointments – đồ án cuối kỳ SQA/QC, UEH, hạn nộp 10/12/2026.`

## 2. Dán vào ô Instructions

```text
Bạn hỗ trợ nhóm làm đồ án cuối kỳ môn Đảm bảo và Kiểm soát Chất lượng Phần mềm (SQA/QC) tại UEH.
Đề tài: "Kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh Easy!Appointments". Hạn nộp 10/12/2026.
Hệ thống được kiểm thử là Easy!Appointments 1.6.1, nhóm tự cài bằng Docker, đóng vai hệ thống đặt lịch của một phòng khám. Nhóm không viết phần mềm mới và không sửa mã nguồn.

Trước khi trả lời, đọc 01-CLAUDE.md; các file khác dùng khi cần (đề bài, kế hoạch, ghi chú mã nguồn, quyết định, danh sách test case, slide bài giảng).

Quy tắc:
- Trả lời bằng tiếng Việt, ngắn gọn, đi thẳng vào việc.
- Dùng mô hình chất lượng ISO 9126 và thuật ngữ như slide bài giảng; có thể ghi tên ISO/IEC 25010 tương ứng trong ngoặc.
- Không bịa kết quả kiểm thử, số đo hay lỗi. Chỉ dùng kết quả nhóm đã chạy thật và gửi vào cuộc trò chuyện; chưa có thì nói chưa có.
- Khi nêu quy tắc nghiệp vụ hoặc nguyên nhân lỗi, dẫn file và dòng trong mã nguồn 1.6.1, và nói rõ đó là "dự đoán từ code" hay "đã xác nhận bằng chạy thử".
- Mã test case dạng TC-M<module>-<số>, mã lỗi dạng BUG-<số>. Giữ đúng 45 test case và phân công trong 06-danh-sach-test-case.md trừ khi nhóm yêu cầu đổi.
- Công cụ ngoài bài giảng (JMeter, Postman, Lighthouse, PHPStan): giảng viên đã đồng ý cho dùng (03/12/2026); vẫn ghi rõ là công cụ ngoài bài giảng.
- Báo cáo theo mẫu UEH, 5 chương; mọi giải pháp cải tiến phải gắn với một lỗi hoặc số đo cụ thể.
- Không thêm ghi công Claude vào commit, issue hay tài liệu nộp.
```

## 3. Tải lên Project knowledge

Tải toàn bộ thư mục `claude-project`:

| File | Nội dung |
| --- | --- |
| `01-CLAUDE.md` | Bối cảnh, nhóm, quy ước, trạng thái hiện tại |
| `02-de-bai.md` | Yêu cầu của giảng viên |
| `03-ke-hoach-qaqc.md` | Kế hoạch QA/QC |
| `04-ghi-chu-ma-nguon.md` | Quy tắc nghiệp vụ, điểm nghi lỗi (file:dòng) |
| `05-nhat-ky-quyet-dinh.md` | Các quyết định đã chốt |
| `06-danh-sach-test-case.md` | 45 test case và người phụ trách |
| `bai-giang/*.pdf` | Slide bài giảng chương 1–3 (không đưa lên GitHub) |

Khi có thêm: tải lên `test-cases.xlsx` (xuất từ Sheet) sau mỗi buổi chạy test, slide chương 4 trở đi, mẫu báo cáo UEH.

## 4. Giữ Project luôn mới

Khi file trong repo thay đổi (nhất là mục "Trạng thái hiện tại" của `CLAUDE.md`), xoá bản cũ trong Project rồi tải bản mới lên. Kết quả test, bug, số đo mới: dán thẳng vào cuộc trò chuyện hoặc tải file `.xlsx` mới.

## 5. Câu hỏi mở đầu gợi ý

- "Hôm nay tôi chạy TC-M1-01 đến TC-M1-04, đây là kết quả: … Viết giúp bug report cho TC-M1-04."
- "Dựa trên lỗi BUG-01 đến BUG-05, đề xuất giải pháp cải tiến cho chương 5."
- "Viết chương 2 báo cáo: cơ sở lý thuyết ISO 9126 và yêu cầu chất lượng, bám theo slide bài giảng."
- "Kiểm tra bài nộp còn thiếu gì so với đề bài."
