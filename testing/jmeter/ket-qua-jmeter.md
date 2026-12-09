\# Kết quả chạy JMeter (Task 12 – B4. Đánh giá chất lượng: Hiệu quả)



\*\*Người chạy:\*\* Phượng  

\*\*Ngày chạy:\*\* 09/12/2026  

\*\*Máy test:\*\* Intel Core i5-13420H, RAM 16 GB  

\*\*Kịch bản:\*\* `testing/jmeter/availabilities-load.jmx`  

\*\*Cấu hình:\*\* 20 thread, ramp-up 5s, 10 vòng (200 request/lần), chế độ non-GUI, chạy 3 lần  



\## Kết quả



| Lần | p90 (ms) | Trung bình (ms) | Tỉ lệ lỗi | Loại lỗi |

|-----|----------|-----------------|-----------|----------|

| Run 1 | 592.60 | 441.46 | 0.00% | — |

| Run 2 | 400.00 | 294.59 | 20.50% | `429 Too Many Requests` |

| Run 3 | 543.60 | 418.11 | 0.50% | `429 Too Many Requests` |



\*\*Ngưỡng đạt:\*\* p90 ≤ 1000 ms → \*\*CẢ 3 LẦN ĐỀU ĐẠT\*\* (400–592 ms).



\## Nhận xét



Run 2 có 20.5% lỗi `429` do cơ chế rate limiting của server khi 20 user đồng thời. Đây không phải lỗi code mà là cơ chế bảo vệ tài nguyên. Đề xuất: tăng ramp-up hoặc giảm số user nếu cần đo hiệu năng thuần.



\## Minh chứng



\- `testing/jmeter/report1/index.html`

\- `testing/jmeter/report2/index.html`

\- `testing/jmeter/report3/index.html`

