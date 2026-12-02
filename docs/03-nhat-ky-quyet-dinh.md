# Nhật ký quyết định

Mới nhất ở trên cùng.

| Ngày | Quyết định | Lý do |
| --- | --- | --- |
| 02/12/2026 | Repo GitHub riêng tư `nvm4nh/sqa-easyappointments`; dữ liệu mẫu nhập bằng script qua REST API | Riêng tư vì có họ tên, MSSV; script giúp 3 máy có dữ liệu giống hệt nhau |
| 02/12/2026 | Tạo repo `sqa-easyappointments`; mã nguồn EA để trong `src/` và không commit | Repo nhẹ, không phân phối lại mã nguồn của người khác; vẫn đọc được code để phân tích tĩnh |
| 02/12/2026 | Môi trường Docker chuyển sang `env/` dùng bản phát hành 1.6.1 + PHP 8.3 Apache | Bản `docker-compose.yml` dev của repo gốc (PHP 8.5, nhiều extension, build Composer/npm trong container) chạy trên Windows báo `ERR_CONNECTION_REFUSED`; bản phát hành đã có sẵn thư viện, ít bước hơn |
| 02/12/2026 | Email hệ thống gửi qua SMTP vào Mailpit (`env/config/email.php`) | Thấy và chụp được email xác nhận, đổi/hủy lịch làm minh chứng |
| 02/12/2026 | 45 test case, 15 mỗi người, chia theo module | Vượt mức tối thiểu 30; mỗi người tự chủ phần của mình, chạy song song |
| 02/12/2026 | Mô hình chất lượng ISO 9126, 4 đặc tính: Chức năng, Tin cậy, Khả dụng, Hiệu quả | Bài giảng dạy ISO 9126 và McCall; ISO 25010 chỉ ở tài liệu tham khảo |
| 02/12/2026 | Công cụ: Excel/Sheets, Jira, Selenium IDE (có trong bài giảng); JMeter, Postman, Lighthouse, PHPStan chờ giảng viên đồng ý | Tài liệu bài giảng (chương 1–3) chỉ nêu tên các công cụ này |
| 02/12/2026 | Chọn đề tài 12 với Easy!Appointments 1.6.1 | Cần mã nguồn và toàn quyền admin; nhẹ, cài trong 1 buổi; nhiều quy tắc nghiệp vụ dễ thiết kế test biên; có REST API; ít trùng nhóm khác. Phương án đã cân nhắc: QloApps (#11, nặng), OrangeHRM (#9, dễ trùng) |
