# Kết quả thử nghiệm khả dụng ngày 09/12/2026

Nguồn: bảng ghi do Nam Anh điền khi chạy thật với 5 người dùng mới trên Docker máy Nam Anh (`testing/evidence/kha-dung/ket-qua-kha-dung-2026-12-09.csv`). Đối chiếu lịch trong CSDL bằng truy vấn ngày 09/12. Kịch bản: `kich-ban-thu-nghiem-kha-dung.md`. Ngày thử D = 15/12/2026.

## Bảng ghi

| Mã | Tuổi | Quen web (1–5) | Ít tiếng Anh | Thời gian N1 (giây, theo cột ghi) | Hoàn thành N1 (người quan sát ghi) | Lịch trong CSDL | Số lần sai | Để UTC? | N2 | N3 | SUS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ND1 | 36 | 2 | Có | 107 | Có trợ giúp | 15/12 08:00, BS. An, Khám tổng quát (đúng) | 7 | Không | Không | Không | 67,5 |
| ND2 | 20 | 5 | Không | 200 | Có | 15/12 08:30, BS. An, Khám tổng quát (đúng) | 0 | Không | Không | Không | 72,5 |
| ND3 | 24 | 4 | Không | 135 | Có trợ giúp | Không còn (đã hủy ở N3) | 2 | Không | Không | Có | 72,5 |
| ND4 | 27 | 3 | Có | 122 | Có | 15/12 09:30, **BS. Bình, Tư vấn dinh dưỡng nhóm** (sai bác sĩ và loại khám) | 0 | Không | Không | Không | 72,5 |
| ND5 | 30 | 3 | Có | 187 | Có trợ giúp | 15/12 **10:30**, **BS. Bình, Khám nhi** (sai giờ, bác sĩ, loại khám) | 2 | Không | Không | Không | 57,5 |

Điểm SUS đã tính lại từ 10 câu của từng người, khớp cột ghi.

## Tổng hợp

Cách tính KD-2 (Nam Anh chốt 09/12): "hoàn thành" = đặt đúng ngày, giờ, bác sĩ, loại khám như thẻ nhiệm vụ và không cần trợ giúp.

| Chỉ số | Kết quả | Ngưỡng | Đạt / Không đạt |
| --- | --- | --- | --- |
| KD-1 Trung vị thời gian N1 | 135 giây | ≤ 180 giây | Đạt |
| KD-1 Thời gian lớn nhất | 200 giây (ND2) | ≤ 360 giây | Đạt |
| KD-2 Hoàn thành đúng, không trợ giúp | 1/5 (ND2) | 5/5 | Không đạt |
| KD-3 Số lần sai / quay lại | ND1 7, ND3 2, ND5 2, ND2 0, ND4 0 | Ghi nhận | |
| KD-4 Điểm SUS trung bình | 68,5 (thấp nhất 57,5, cao nhất 72,5) | ≥ 68 | Đạt sát ngưỡng |
| KD-5 Để nguyên UTC | 0/5 (cả 5 người đã đổi múi giờ; soát lại 12/12) | Ghi nhận | |
| Đặt nhầm bác sĩ / loại khám (từ CSDL) | 2/5 (ND4, ND5) | Ghi nhận | |
| N2 đổi lịch / N3 hủy lịch | 0/5 / 1/5 | Ghi nhận | |

## Điểm vướng lặp lại (từ 2 người trở lên)

- Ô múi giờ (Timezone) khó tìm hoặc khó hiểu: ND1, ND2, ND3, ND4 (ND1: "Lúc đầu tôi nghĩ đó là chọn quốc gia"; ND3: "ô đấy hơi thừa"; ND4: "nên để chọn quốc gia dễ tìm hơn").
- Muốn có tiếng Việt: ND1, ND4, ND5 cần; ND2, ND3 thấy có thì tốt. ND5 cần trợ giúp khi điền thông tin bằng tiếng Anh.
- Chọn nhầm bác sĩ hoặc loại khám: ND4, ND5 (từ CSDL; người thử không nhận ra).
- Ghi nhận khác (1 người): tên bác sĩ hiện ngược "An Nguyễn Văn" (ND1); chữ nhỏ khó nhìn (ND5).

## Điểm cần soát lại trong bảng ghi

Kết quả soát lại ngày 12/12/2026 (trưởng nhóm xác nhận):

- Thời gian N1: dùng số ở cột ghi (ND1 107 giây, ND2 200 giây). Hiệu hai mốc giờ là 112 và 201 giây; trung vị không đổi (135 giây).
- Cột "Để UTC?": "Có" ở ND1, ND5 là do người ghi chép hiểu nhầm; thực tế hai người đã chỉnh múi giờ, khớp CSDL. Đã sửa thành "Không"; KD-5 = 0/5.
- Cột N2: "Không" nghĩa là người thử không thực hiện nhiệm vụ đổi lịch.
- Số lần sai ND2, ND4: không có thao tác sai, ghi 0.
- Minh chứng: ảnh Calendar ngày 12/12 (`testing/evidence/kha-dung/KD-lich-le-tan.png`: lễ tân thấy ND1, ND2 của BS. An; `KD-lich-admin.png`: admin thấy ND1, ND2, ND4, ND5). ND3 đã hủy lịch ở N3 theo kịch bản. CSDL: lịch id 21, 22 (BS. An), 24, 25 (BS. Bình).
