# Lời mở đầu

## Lý do chọn đề tài

Đặt lịch khám bệnh trực tuyến đã trở thành kênh tiếp nhận bệnh nhân phổ biến của các phòng khám tư nhân và bệnh viện. Một hệ thống đặt lịch có lỗi gây hậu quả trực tiếp cho người bệnh: hai người cùng được hẹn một khung giờ, hồ sơ bệnh nhân bị người khác sửa, lịch bị hủy sát giờ khám mà phòng khám không kịp sắp xếp, hoặc người lớn tuổi không tự đặt được lịch vì giao diện khó hiểu. Vì vậy, chất lượng của loại phần mềm này cần được kiểm soát bằng một quy trình có kế hoạch, có số đo và có minh chứng, thay vì chỉ "dùng thử thấy chạy được".

Nhóm chọn Đề tài 12 "Kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh trực tuyến" và dùng Easy!Appointments 1.6.1, một phần mềm đặt lịch hẹn mã nguồn mở viết bằng PHP (CodeIgniter) và MySQL, làm hệ thống được kiểm thử. Easy!Appointments được nhóm cài đặt bằng Docker trên máy cá nhân và cấu hình thành hệ thống đặt lịch của một phòng khám giả định có hai bác sĩ, một lễ tân và bốn loại khám. Cách làm này có ba lợi thế: nhóm có toàn quyền quản trị để kiểm thử mọi chức năng mà không ảnh hưởng tới hệ thống thật nào; có mã nguồn để truy nguyên nhân gốc của lỗi tới từng dòng lệnh; và hệ thống có đủ quy tắc nghiệp vụ (giờ làm việc, thời gian đặt trước, giới hạn đăng nhập, REST API) để thiết kế test case theo giá trị biên và đoán lỗi.

## Mục tiêu

1. Xác định yêu cầu chất lượng của hệ thống đặt lịch khám theo mô hình ISO 9126 với bốn đặc tính: Tính chức năng, Tính tin cậy, Tính khả dụng, Tính hiệu quả, mỗi đặc tính có chỉ số đo và ngưỡng đạt.
2. Lập kế hoạch QA/QC: phạm vi, chiến lược, môi trường, công cụ, dữ liệu, phân công, lịch trình, tiêu chí bắt đầu/kết thúc và quy trình quản lý lỗi.
3. Thiết kế và thực hiện kiểm thử: tối thiểu 30 test case (nhóm thiết kế và chạy 59 case), ghi kết quả thực tế kèm ảnh minh chứng, lập bug report cho mọi case không đạt.
4. Đánh giá chất lượng dựa trên số đo thật, so với ngưỡng, kết luận từng đặc tính; phân tích nguyên nhân gốc của lỗi trong mã nguồn.
5. Đề xuất tối thiểu 5 giải pháp cải tiến, mỗi giải pháp gắn với lỗi hoặc số đo cụ thể, kèm kế hoạch triển khai.

## Đối tượng và phạm vi

Đối tượng: Easy!Appointments phiên bản 1.6.1 (bản phát hành chính thức), chạy trên PHP 8.3 + Apache và MySQL 8.0 trong Docker, múi giờ Asia/Ho_Chi_Minh.

Phạm vi gồm 9 module: M1 Đặt lịch khám online; M2 Đổi/hủy lịch và email; M3 Quản lý lịch hẹn; M4 Loại khám và chuyên khoa; M5 Bác sĩ và giờ làm việc; M6 Bệnh nhân; M7 Tài khoản và phân quyền; M8 REST API; M9 Cài đặt đặt lịch. Ngoài phạm vi: đồng bộ Google Calendar, CalDAV, LDAP, Webhooks, công cụ thống kê truy cập, quy trình cài đặt và nâng cấp phiên bản, mã nguồn framework CodeIgniter.

Nhóm không viết phần mềm mới và không sửa mã nguồn Easy!Appointments. Mọi kiểm thử chạy trên môi trường Docker cục bộ của nhóm, không chạy trên trang demo công khai của nhà phát triển.

## Phương pháp thực hiện

- Phương pháp đảm bảo chất lượng (QA, phòng ngừa): rà soát tài liệu và mã nguồn, rà soát chéo test case theo checklist, phân tích tĩnh mã xử lý đăng nhập (thủ công theo checklist và bằng công cụ PHPStan).
- Phương pháp kiểm soát chất lượng (QC, phát hiện): kiểm thử chức năng thủ công theo test case; kiểm thử bảo mật, chịu lỗi, khả dụng, hiệu năng; kiểm thử tự động bằng Selenium IDE; kiểm thử lại các lỗi.
- Kỹ thuật thiết kế test case: phân vùng tương đương, phân tích giá trị biên, bảng quyết định, chuyển trạng thái, ca sử dụng, đoán lỗi.
- Công cụ: Google Sheets/Excel (test case, dashboard), GitHub Issues (quản lý lỗi, cùng loại với Bugzilla/Mantis/Jira trong bài giảng), Selenium IDE (tự động). Các công cụ ngoài bài giảng gồm Postman/curl (API), JMeter và Lighthouse (hiệu năng, khả năng tiếp cận), PHPStan (phân tích tĩnh) được giảng viên đồng ý cho dùng ngày 03/12/2026.

## Bố cục báo cáo

Ngoài lời mở đầu, kết luận, tài liệu tham khảo và phụ lục, báo cáo gồm 5 chương:

- Chương 1: Tổng quan về hệ thống và chất lượng phần mềm.
- Chương 2: Yêu cầu chất lượng và kế hoạch QA/QC.
- Chương 3: Phân tích và đánh giá chất lượng phần mềm.
- Chương 4: Kiểm soát chất lượng và quản lý lỗi.
- Chương 5: Giải pháp cải tiến và kế hoạch triển khai.

# Bảng phân công các thành viên

Cột "% hoàn thành" do cả nhóm thống nhất trước khi nộp (đầu việc 23), không điền sẵn.

| STT | Họ và tên | MSSV | Công việc | % hoàn thành |
| --- | --- | --- | --- | --- |
| 1 | Khiếu Hoàng Nam Anh (trưởng nhóm) | | Lập kế hoạch QA/QC và yêu cầu chất lượng; thiết kế và chạy test case M1, M2, M9 và 14 case đăng nhập M7 (TC-M7-07 đến TC-M7-20); tình huống QC chức năng đăng nhập (quy trình, biểu mẫu, checklist, phân tích tĩnh, PHPStan); thử nghiệm khả dụng 5 người; đo tính tin cậy; bảng đánh giá chất lượng; giải pháp cải tiến; viết Lời mở đầu, Chương 2, 3, 5, phần M1/M2/M9 Chương 4, Kết luận; tổng hợp báo cáo | |
| 2 | Phan Tấn Nhật Hoàn | | Thiết kế test case M3, M4, M5 và kiểm lại kết quả chạy; kiểm thử tự động Selenium IDE; dashboard kết quả kiểm thử; viết Chương 1, phần M3–M5 và Selenium Chương 4; phụ lục; xuất bộ test case Excel | |
| 3 | Trần Yến Phượng | | Thiết kế test case M6, M7 (TC-M7-01 đến 06), M8 và kiểm lại kết quả chạy; đo hiệu năng bằng JMeter, Lighthouse, `docker stats`; viết phần số đo hiệu quả Chương 3, phần M6–M8 Chương 4; tài liệu tham khảo; xuất bug report; slide thuyết trình | |
