# Thiết lập Project trên Claude

## Tải lên phần Project knowledge

1. `CLAUDE.md`
2. `docs/00-de-bai.md`
3. `docs/01-ke-hoach-qaqc.md`
4. `docs/02-ghi-chu-ma-nguon.md`
5. `docs/03-nhat-ky-quyet-dinh.md`
6. `docs/04-danh-sach-test-case.md`
7. Slide bài giảng (PDF) của môn học: tải trực tiếp từ máy, không đưa lên GitHub
8. Sau khi chạy test: `testing/test-cases.xlsx` bản mới nhất

Khi một file thay đổi, xóa bản cũ trong Project rồi tải bản mới lên.

## Dán vào ô Project instructions

```text
Đây là đồ án SQA/QC (UEH) của nhóm 3 người, đề tài 12, kiểm thử Easy!Appointments 1.6.1 đóng vai hệ thống đặt lịch khám bệnh. Hạn nộp 10/12/2026.
Đọc CLAUDE.md trước, rồi các file docs/ khi cần.
Trả lời bằng tiếng Việt. Dùng mô hình ISO 9126 như bài giảng.
Không bịa kết quả kiểm thử, số đo hay lỗi: chỉ dùng kết quả nhóm đã chạy thật; chưa có thì nói chưa có.
Khi nêu quy tắc nghiệp vụ hoặc nguyên nhân lỗi, dẫn file và dòng trong mã nguồn 1.6.1, và phân biệt "dự đoán từ code" với "đã xác nhận".
Công cụ ngoài bài giảng (JMeter, Postman, Lighthouse, PHPStan) phải ghi chú cần giảng viên đồng ý.
```
