# Kiểm thử

| Thư mục / file | Nội dung |
| --- | --- |
| `test-cases.xlsx` | Xuất từ Sheet (nút tải xuống .xlsx trên trang Sheet) sau mỗi buổi chạy test |
| `evidence/` | Ảnh minh chứng, đặt tên `TC-M1-01_01.png`, `BUG-03_01.png` |
| `selenium/smoke.side` | Selenium IDE: TC-M1-01, TC-M1-05, TC-M7-01. Mở bằng tiện ích Selenium IDE trên Chrome/Edge, chọn suite Smoke, Run all |
| `jmeter/availabilities-load.jmx` | JMeter: 20 người dùng × 10 vòng gọi API giờ trống; sửa biến ADMIN_USER, ADMIN_PASS, PROVIDER_ID, SERVICE_ID, DATE. Kết quả thô (`results/`, `.jtl`) không commit |
| `postman/` | Postman: import collection + environment, điền `adminUser`/`adminPass`, chạy thư mục TC-M8-02 trước để lấy id |

Nguồn chính của test case, bug report, dashboard và bảng đánh giá: https://claude.ai/artifact/PXTDJ41iEjA6k6mPuCvhHs
