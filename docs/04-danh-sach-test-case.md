# Danh sách 59 test case (bản tóm tắt)

Bản đầy đủ (điều kiện, các bước, dữ liệu, kết quả mong đợi, kết quả thực tế) ở Sheet: https://claude.ai/artifact/PXTDJ41iEjA6k6mPuCvhHs. Bảng này chỉ để tra cứu nhanh; trạng thái chạy xem trên Sheet.

Kỹ thuật: EP = phân vùng tương đương, BVA = giá trị biên, DT = bảng quyết định, ST = chuyển trạng thái, UC = ca sử dụng, EG = đoán lỗi.

| Mã | Tiêu đề | Phụ trách | Đặc tính | KT |
| --- | --- | --- | --- | --- |
| TC-M1-01 | Đặt lịch khám hợp lệ, đi hết luồng | Anh | Chức năng – phù hợp | UC |
| TC-M1-02 | Khung giờ trống loại trừ giờ nghỉ trưa và giờ tan ca | Anh | Chức năng – chính xác | BVA |
| TC-M1-03 | Ngày bác sĩ không làm việc không cho đặt | Anh | Chức năng – chính xác | EP |
| TC-M1-04 | Khung giờ đã có người đặt bị ẩn với người khác | Anh | Tin cậy – hoàn thiện | EG |
| TC-M1-05 | Bỏ trống trường bắt buộc ở bước nhập thông tin | Anh | Khả dụng – dễ vận hành | EP |
| TC-M1-06 | Hai người cùng giữ một khung giờ, người xác nhận sau bị từ chối | Anh | Tin cậy – chịu lỗi | EG |
| TC-M1-07 | Cùng bệnh nhân đặt 2 lịch chồng giờ một phần với 2 bác sĩ | Anh | Chức năng – chính xác | EG |
| TC-M2-01 | Đổi lịch qua link trong email | Anh | Chức năng – phù hợp | ST |
| TC-M2-02 | Hủy lịch có nhập lý do | Anh | Chức năng – phù hợp | ST |
| TC-M2-03 | Hủy lịch nhưng bỏ trống lý do | Anh | Khả dụng – dễ hiểu | EP |
| TC-M2-04 | Không cho đổi lịch khi còn dưới 30 phút đến giờ khám | Anh | Chức năng – chính xác | BVA |
| TC-M9-01 | Khung sớm nhất trong ngày cách giờ hiện tại ít nhất 30 phút | Anh | Chức năng – chính xác | BVA |
| TC-M9-02 | Giới hạn ngày đặt xa nhất | Anh | Chức năng – chính xác | BVA |
| TC-M9-03 | Tắt đặt lịch chặn cả trang đặt lịch lẫn link đổi lịch | Anh | Chức năng – bảo mật | EP |
| TC-M9-04 | Tổ hợp trường hiển thị / bắt buộc ở form bệnh nhân | Anh | Khả dụng – dễ vận hành | DT |
| TC-M3-01 | Admin tạo lịch hẹn từ Calendar | Hoàn | Chức năng – phù hợp | UC |
| TC-M3-02 | Admin tạo lịch trùng giờ với lịch đã có của cùng bác sĩ | Hoàn | Tin cậy – hoàn thiện | EG |
| TC-M3-03 | Sửa giờ lịch hẹn | Hoàn | Chức năng – phù hợp | ST |
| TC-M3-04 | Thời lượng lịch hẹn tối thiểu 5 phút | Hoàn | Chức năng – chính xác | BVA |
| TC-M3-05 | Giờ bận của bác sĩ chặn đặt lịch online | Hoàn | Chức năng – chính xác | BVA |
| TC-M4-01 | Thêm loại khám mới và hiển thị ở trang đặt lịch | Hoàn | Chức năng – phù hợp | UC |
| TC-M4-02 | Thời lượng loại khám 4 / 5 phút | Hoàn | Chức năng – chính xác | BVA |
| TC-M4-03 | Giá loại khám âm / bằng 0 | Hoàn | Chức năng – chính xác | BVA |
| TC-M4-04 | Lịch nhóm: đủ 5 người thì khung giờ đóng | Hoàn | Chức năng – chính xác | BVA |
| TC-M4-05 | Mã HTML/script trong tên và mô tả loại khám không được thực thi | Hoàn | Chức năng – bảo mật | EG |
| TC-M5-01 | Thêm bác sĩ thiếu hoặc sai email | Hoàn | Chức năng – chính xác | EP |
| TC-M5-02 | Mật khẩu bác sĩ 6 / 7 ký tự | Hoàn | Chức năng – bảo mật | BVA |
| TC-M5-03 | Tên đăng nhập trùng | Hoàn | Chức năng – chính xác | EP |
| TC-M5-04 | Ngày ngoại lệ: bác sĩ nghỉ cả ngày | Hoàn | Chức năng – chính xác | EP |
| TC-M5-05 | Khoảng thời gian bị khóa (ngày lễ) áp dụng cho mọi bác sĩ | Hoàn | Chức năng – chính xác | EP |
| TC-M6-01 | Thêm bệnh nhân và tìm theo số điện thoại | Phượng | Chức năng – phù hợp | UC |
| TC-M6-02 | Không cho thêm bệnh nhân trùng email | Phượng | Chức năng – chính xác | EP |
| TC-M6-03 | Đặt lịch bằng email của bệnh nhân khác không được ghi đè hồ sơ | Phượng | Chức năng – bảo mật | EG |
| TC-M6-04 | Xóa bệnh nhân đang có lịch hẹn | Phượng | Tin cậy – chịu lỗi | EG |
| TC-M7-01 | Đăng nhập đúng tài khoản admin | Phượng | Chức năng – phù hợp | EP |
| TC-M7-02 | Thông báo đăng nhập sai không tiết lộ tài khoản có tồn tại | Phượng | Chức năng – bảo mật | EP |
| TC-M7-03 | Khóa tạm sau 5 lần đăng nhập sai | Phượng | Chức năng – bảo mật | BVA |
| TC-M7-04 | Quên mật khẩu: link đặt lại chỉ dùng được một lần | Phượng | Chức năng – bảo mật | ST |
| TC-M7-05 | Bác sĩ không vào được trang quản trị hệ thống bằng URL | Phượng | Chức năng – bảo mật | EP |
| TC-M7-06 | Lễ tân chỉ thấy lịch của bác sĩ được giao | Phượng | Chức năng – bảo mật | EP |
| TC-M7-07 | Đăng nhập đúng bằng tài khoản bác sĩ và lễ tân | Anh | Chức năng – phù hợp | EP |
| TC-M7-08 | Mật khẩu đúng nhưng sai chữ hoa / thường | Anh | Chức năng – bảo mật | EP |
| TC-M7-09 | Bỏ trống tên đăng nhập hoặc mật khẩu | Anh | Khả dụng – dễ vận hành | EP |
| TC-M7-10 | Tên đăng nhập chứa ký tự không cho phép | Anh | Chức năng – bảo mật | EP |
| TC-M7-11 | Chuỗi SQL injection ở ô mật khẩu | Anh | Chức năng – bảo mật | EG |
| TC-M7-12 | Mật khẩu dài 100 và 101 ký tự | Anh | Chức năng – chính xác | BVA |
| TC-M7-13 | Thời gian khóa và cửa sổ trượt | Anh | Chức năng – bảo mật | ST |
| TC-M7-14 | Tài khoản bị khóa thì không đăng nhập được từ IP khác | Anh | Chức năng – bảo mật | EG |
| TC-M7-15 | Đăng nhập đúng xóa bộ đếm lần sai | Anh | Chức năng – chính xác | DT |
| TC-M7-16 | Admin khóa / vô hiệu hóa tài khoản nhân viên | Anh | Chức năng – bảo mật | UC |
| TC-M7-17 | Tạo tài khoản có tên đăng nhập chứa dấu cách / tiếng Việt rồi đăng nhập | Anh | Chức năng – phù hợp | EG |
| TC-M7-18 | Thử sai mật khẩu nhiều lần qua API Basic Auth | Anh | Chức năng – bảo mật | EG |
| TC-M7-19 | Mã phiên đổi sau đăng nhập và hết hiệu lực sau đăng xuất | Anh | Chức năng – bảo mật | ST |
| TC-M7-20 | CAPTCHA sai và CAPTCHA dùng lại | Anh | Chức năng – bảo mật | EP |
| TC-M8-01 | Gọi API không xác thực bị từ chối | Phượng | Chức năng – bảo mật | EP |
| TC-M8-02 | Gọi API với Basic Auth đúng | Phượng | Chức năng – phù hợp | EP |
| TC-M8-03 | API giờ trống khớp với trang đặt lịch | Phượng | Chức năng – chính xác | EP |
| TC-M8-04 | API tạo bệnh nhân với số điện thoại không hợp lệ | Phượng | Chức năng – chính xác | EG |
| TC-M8-05 | API tạo lịch hẹn chồng giờ với lịch đã có | Phượng | Tin cậy – hoàn thiện | EG |

Tổng: 59 case (45 ban đầu + 14 case đăng nhập TC-M7-07 đến TC-M7-20, duyệt 03/12, chi tiết ở `docs/06-qc-dang-nhap-xac-thuc.md`). Chức năng 50, Tin cậy 5, Khả dụng 4. Tính hiệu quả đo riêng bằng Lighthouse, JMeter, `docker stats` (sheet "Đánh giá chất lượng").
