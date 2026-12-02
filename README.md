# Đảm bảo và kiểm soát chất lượng hệ thống đặt lịch khám bệnh trực tuyến

Đồ án cuối kỳ học phần **Đảm bảo và Kiểm soát Chất lượng Phần mềm (SQA/QC)**, UEH.
Đề tài 12: *Kiểm thử và đánh giá chất lượng hệ thống đặt lịch khám bệnh trực tuyến*.

Hệ thống được kiểm thử: [Easy!Appointments](https://github.com/alextselegidis/easyappointments) **1.6.1** (mã nguồn mở, GPL-3.0), tự cài bằng Docker và cấu hình thành hệ thống đặt lịch của một phòng khám. Nhóm không kiểm thử trên hệ thống thật của bất kỳ ai.

## Nhóm

| Thành viên | MSSV | Vai trò | Module phụ trách |
| --- | --- | --- | --- |
| Khiếu Hoàng Nam Anh | 31241022203 | Trưởng nhóm, QA lead | M1, M2, M9 |
| Phan Tấn Nhật Hoàn | 31231022028 | Tester | M3, M4, M5 |
| Trần Yến Phượng | 31241022663 | Tester | M6, M7, M8 |

Hạn nộp: **10/12/2026**.

## Chạy môi trường kiểm thử

Yêu cầu: Docker Desktop đang chạy; còn trống các cổng 8888, 8080, 8025, 33060.

```bash
cd env
docker compose up -d --build      # Windows: nháy đúp env/start.bat
```

Sau khoảng 30 giây, mở http://localhost:8888 và chạy trình cài đặt (tạo tài khoản admin). Sau đó nhập bộ dữ liệu kiểm thử chung:

```bash
cd env
docker compose exec -T app php /seed/seed-data.php <admin_username> <admin_password>   # Windows: env/seed.bat
```

Script tạo 2 chuyên khoa, 4 loại khám, BS. An (`bs.an`), BS. Bình (`bs.binh`), lễ tân Hà (`letan.ha`), 3 bệnh nhân `bn1..bn3@test.local`, đặt múi giờ Asia/Ho_Chi_Minh và xoá dữ liệu demo của trình cài đặt. Mật khẩu: bác sĩ `Bacsi@123`, lễ tân `Letan@123` (chỉ dùng trong môi trường test). Chạy lại nhiều lần không tạo trùng.

| Dịch vụ | Địa chỉ |
| --- | --- |
| Trang đặt lịch | http://localhost:8888 |
| Trang quản trị | http://localhost:8888/index.php/login |
| REST API | http://localhost:8888/index.php/api/v1/ |
| Mailpit (email hệ thống gửi) | http://localhost:8025 |
| phpMyAdmin (`root` / `secret`) | http://localhost:8080 |

- `env/seed.bat`: nhập dữ liệu kiểm thử. `env/stop.bat`: dừng. `env/reset.bat`: xoá sạch dữ liệu và cài lại. `env/kiem-tra.bat`: xem trạng thái và log khi có lỗi.
- Mật khẩu trong `env/` chỉ dùng cho môi trường Docker cục bộ.

## Cấu trúc thư mục

```
docs/        Đề bài, kế hoạch QA/QC, ghi chú mã nguồn, nhật ký quyết định, danh sách test case, hướng dẫn Project Claude
env/         Docker: Dockerfile, docker-compose.yml, cấu hình riêng cho môi trường QA
testing/     Kết quả kiểm thử: file test case xuất từ Sheet, minh chứng, Selenium, JMeter, Postman
report/      Báo cáo (mẫu UEH) và slide thuyết trình
src/         Mã nguồn Easy!Appointments 1.6.1 để đọc và phân tích tĩnh (không đưa lên git)
CLAUDE.md    Bối cảnh dự án cho Claude
```

## Công cụ kiểm thử có sẵn

| Công cụ | File | Test case |
| --- | --- | --- |
| Selenium IDE | `testing/selenium/smoke.side` | TC-M1-01, TC-M1-05, TC-M7-01 (sửa tài khoản admin trong TC-M7-01 trước khi chạy) |
| Postman | `testing/postman/*.json` | TC-M8-01 → TC-M8-05 |
| JMeter | `testing/jmeter/availabilities-load.jmx` | Chỉ số p90 API giờ trống (Tính hiệu quả) |

## Quy trình làm việc của nhóm

1. Mỗi người nhận issue của mình trên tab **Issues** (đã tạo sẵn theo lịch trình và module).
2. Chạy test case trên Sheet, cập nhật cột Trạng thái, Kết quả thực tế, Minh chứng.
3. Gặp lỗi: tạo issue bằng mẫu **Bug report** (nhãn `bug`), ghi mã `BUG-xx` vào Sheet.
4. Ảnh minh chứng: `testing/evidence/TC-M1-01_01.png`, commit kèm mã TC trong message, ví dụ `TC-M1-01: thêm minh chứng`.

## Tài liệu sống (nguồn chính)

- Kế hoạch QA/QC: https://claude.ai/artifact/Kympg2yFpGUUNSSEXrbMUX
- Bộ test case, bug report, dashboard, bảng đánh giá chất lượng: https://claude.ai/artifact/PXTDJ41iEjA6k6mPuCvhHs

Bản trong `docs/` và `testing/` là ảnh chụp tại thời điểm commit. Khi cập nhật Sheet, xuất lại file `.xlsx` vào `testing/`.

## Lấy mã nguồn để đọc (src/)

```bash
git clone --depth 1 --branch 1.6.1 https://github.com/alextselegidis/easyappointments.git src/easyappointments
```
