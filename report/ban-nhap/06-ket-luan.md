# KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

## Kết quả đạt được

Nhóm đã thực hiện đủ 5 bước của quy trình đảm bảo và kiểm soát chất lượng cho hệ thống đặt lịch khám bệnh xây dựng trên Easy!Appointments 1.6.1:

1. **Xác định yêu cầu:** ánh xạ nghiệp vụ phòng khám vào hệ thống; xác định yêu cầu chức năng của 9 module và yêu cầu chất lượng cho 4 đặc tính ISO 9126 với 13 chỉ số đo có ngưỡng.
2. **Lập kế hoạch QA/QC:** phạm vi, chiến lược QA và QC, kỹ thuật thiết kế test case, môi trường Docker tái tạo được bằng script, công cụ gắn với chỉ số, phân công, lịch trình, tiêu chí và quy trình quản lý lỗi.
3. **Thiết kế và thực hiện kiểm thử:** 59 test case (gần gấp đôi mức tối thiểu 30) đã chạy toàn bộ, có kết quả thực tế nguyên văn và ảnh minh chứng; 44 đạt, 15 không đạt. Phát hiện 16 lỗi (1 Critical, 9 Major, 6 Minor), trong đó 14 lỗi từ test case và 2 lỗi từ đo tính tin cậy, quản lý trên GitHub Issues với đủ trường bug report. Tình huống chức năng đăng nhập áp dụng đủ 6 công cụ SQA; 10/12 phát hiện từ rà soát mã được xác nhận bằng chạy thử.
4. **Đánh giá chất lượng:** Tính chức năng không đạt (tỉ lệ test case đạt 74,6%, còn 1 lỗi Critical, tỉ lệ test case bảo mật đạt 68,4%); Tính tin cậy không đạt: dữ liệu còn nguyên sau khởi động lại, nhưng 3/12 request sai qua API trả HTTP 500 và đặt đồng thời từ 3 trình duyệt tạo được lịch trùng cho cùng bác sĩ; Tính khả dụng không đạt: người mới đặt lịch đủ nhanh (trung vị 135 giây) nhưng chỉ 1/5 người đặt đúng mà không cần trợ giúp, thiếu thông báo lỗi và tiếng Việt; Tính hiệu quả đạt một phần: p90 API giờ trống với 20 người dùng đồng thời là 400–593 ms (ngưỡng 1 giây) và container ứng dụng dùng 41,98 MiB RAM (ngưỡng 512 MB), nhưng thời gian tải trang đặt lịch trên Mobile là 4,5 giây (ngưỡng 3 giây; Desktop 0,4 giây). Nguyên nhân gốc được truy tới từng file và dòng mã nguồn, gom thành 5 nhóm, trong đó nguyên nhân chung là cùng một quy tắc nghiệp vụ được cài đặt khác nhau ở các đường vào (trang công khai, trang quản trị, REST API).
5. **Đề xuất cải tiến:** 7 giải pháp, mỗi giải pháp gắn với lỗi hoặc chỉ số cụ thể, có biện pháp tạm thời cho phòng khám và kế hoạch triển khai 6 tuần với cách nghiệm thu bằng chính các test case đã không đạt.

Đối với một phòng khám muốn dùng Easy!Appointments 1.6.1, kết luận của nhóm là: hệ thống dùng được cho nghiệp vụ đặt lịch cơ bản (quy tắc giờ làm việc, đặt trước, giới hạn ngày, quản lý loại khám và bác sĩ đều chính xác), nhưng cần xử lý GP1 (bảo vệ hồ sơ bệnh nhân) và áp dụng các biện pháp tạm thời về đăng nhập trước khi mở trang đặt lịch cho bệnh nhân thật, và cần bản địa hóa để bệnh nhân Việt Nam dùng thuận tiện.

## Hạn chế

- Phần lớn test case chạy tập trung trên một máy (máy trưởng nhóm) do môi trường Docker lần đầu không chạy được trên máy thành viên; chủ module kiểm lại kết quả sau.
- Một số case phải điều chỉnh điều kiện để chạy kịp lịch, ví dụ TC-M9-01 và TC-M2-04 chạy tối Thứ 7 bằng ngoại lệ giờ làm việc; TC-M9-02 bước 3 chỉ kiểm được một phần. Các điều chỉnh đều ghi rõ trong file kết quả.
- Số đo hiệu năng chạy trên máy cá nhân, không phản ánh máy chủ thật. Trong 3 lần chạy JMeter, lần 2 có 20,5% và lần 3 có 0,5% request trả HTTP 429; nhóm chưa truy được nguyên nhân tới dòng mã nguồn nên không phân tích riêng. Số đo Mobile của Lighthouse là giả lập, chưa đo trên điện thoại thật.
- Thử nghiệm khả dụng chỉ với 5 người, độ tuổi 20–36, bảng ghi có vài ô chưa nhất quán.
- Nhóm không sửa mã nguồn nên chưa kiểm chứng được hiệu quả thực tế của các giải pháp.
- Chưa kiểm thử các tích hợp (Google Calendar, CalDAV, LDAP, Webhooks) và chưa kiểm thử trên thiết bị di động thật.

## Hướng phát triển

- Hiện thực GP1, GP2 trên một bản fork của Easy!Appointments, chạy lại toàn bộ 59 test case để đo hiệu quả trước và sau.
- Mở rộng bộ kiểm thử tự động (Selenium IDE, Postman/Newman) thành bộ hồi quy chạy tự động trên GitHub Actions.
- Kiểm thử hiệu năng với tải lớn hơn và trên máy chủ tương đương môi trường thật; kiểm thử bảo mật theo danh mục OWASP Top 10.
- Thử nghiệm khả dụng với nhóm người dùng đặc thù của phòng khám: người cao tuổi, người dùng điện thoại di động.
- Đánh giá thêm các đặc tính Tính bảo trì và Tính khả chuyển của ISO 9126.