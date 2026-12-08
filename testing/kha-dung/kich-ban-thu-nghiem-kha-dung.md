# Kịch bản thử nghiệm khả dụng với 5 người dùng mới (Tính khả dụng)

Đầu việc 15 trong bảng đầu việc, Issue #9. Người phụ trách: Khiếu Hoàng Nam Anh. Hạn 09/12/2026.

Tài liệu này chỉ là **kịch bản và biểu mẫu**. Mọi cột kết quả để trống, chỉ điền sau khi làm thật với người thật. Không điền ước lượng.

## 1. Mục tiêu và chỉ số

Đo Tính khả dụng (ISO 9126: Usability; ISO/IEC 25010: Usability) của luồng đặt lịch khám trên trang công khai, theo ngưỡng trong kế hoạch QA/QC mục 3.

| Mã | Đặc tính con (ISO 9126) | Chỉ số | Cách đo | Ngưỡng đạt |
| --- | --- | --- | --- | --- |
| KD-1 | Dễ vận hành | Thời gian người mới đặt xong 1 lịch (nhiệm vụ N1) | Bấm giờ từ lúc người thử nhìn thấy trang đến khi hiện "Your appointment has been successfully registered!" | ≤ 3 phút (180 giây), tính trung vị của 5 người, và không người nào quá 6 phút |
| KD-2 | Dễ hiểu | Tỉ lệ hoàn thành N1 không cần trợ giúp | Đếm người tự làm xong | 5/5 (100%) |
| KD-3 | Dễ học | Số lần thao tác sai / quay lại trong N1 | Người quan sát đếm theo bảng ở mục 5 | Ghi nhận, không đặt ngưỡng |
| KD-4 | Dễ hiểu, hấp dẫn | Điểm SUS (System Usability Scale, 10 câu, thang 0–100) | Phiếu mục 6 | ≥ 68 (mức trung bình thường dùng của SUS) |
| KD-5 | Dễ hiểu | Người thử có nhận ra giờ đang hiện theo múi giờ UTC hay không | Quan sát ở bước chọn giờ, hỏi lại sau buổi | Ghi nhận (gắn với quan sát ngày 05/12) |

Ngưỡng KD-4 là đề xuất của tài liệu này, chưa có trong kế hoạch QA/QC. Nếu nhóm không dùng SUS thì bỏ dòng này, chỉ giữ KD-1, KD-2.

## 2. Người tham gia

- 5 người **chưa từng dùng** Easy!Appointments và không thuộc nhóm (bạn cùng lớp khác nhóm, người thân...).
- Chỉ ghi mã ND1…ND5, nhóm tuổi và mức quen dùng web. Không ghi họ tên, số điện thoại, email thật.
- Nên có ít nhất 1 người ít dùng tiếng Anh, vì giao diện 1.6.1 không có tiếng Việt.

## 3. Chuẩn bị (người điều phối làm trước, khoảng 15 phút)

1. Bật môi trường: `env\start.bat`; kiểm tra http://localhost:8888 và Mailpit http://localhost:8025.
2. Kiểm tra cài đặt mặc định (Settings > Booking): đặt trước 30 phút, đặt xa nhất 90 ngày, bắt buộc SĐT, không CAPTCHA, không tắt đặt lịch.
3. Chọn **ngày thử D**: một ngày Thứ 2 – Thứ 6 của tuần sau, BS. An còn trống buổi sáng (ví dụ 14/12/2026 hoặc 15/12/2026). Mỗi người thử đặt một giờ khác nhau để không mất khung giờ của người sau: ND1 08:00, ND2 08:30, ND3 09:00, ND4 09:30, ND5 10:00.
4. Chuẩn bị **thẻ nhiệm vụ** (in hoặc gửi ảnh, mục 4) và **thẻ thông tin giả** cho từng người: Họ `Thử`, Tên `Nghiệm ND<n>`, email `nd<n>@test.local`, SĐT `091000000<n>` (ND1 `0910000001` … ND5 `0910000005`).
5. Mở Chrome **cửa sổ ẩn danh** mới cho mỗi người, để sẵn ở http://localhost:8888. Không đăng nhập admin trên cửa sổ đó.
6. Công cụ ghi: đồng hồ bấm giờ điện thoại, hoặc ghi màn hình (Win + Alt + R với Xbox Game Bar). Ghi màn hình thì không cần bấm tay, lấy giờ từ video.
7. In / mở sẵn bảng ghi kết quả (mục 5) và phiếu SUS (mục 6).

## 4. Thẻ nhiệm vụ (đọc cho người thử đúng nguyên văn)

> "Bạn là bệnh nhân. Bạn muốn khám tổng quát với bác sĩ Nguyễn Văn An vào ngày D lúc <giờ của người thử>, theo giờ Việt Nam. Hãy dùng trang web này để đặt lịch, dùng thông tin trên thẻ. Hãy vừa làm vừa nói ra điều mình đang nghĩ. Tôi không thể hướng dẫn trong lúc bạn làm. Khi nào bạn cho là đã xong thì nói 'xong'."

Nhiệm vụ phụ (làm sau N1, không tính vào KD-1, chỉ ghi nhận):

- **N2 – Đổi lịch:** người điều phối mở email xác nhận của người thử trong Mailpit, đưa link "Reschedule / Cancel Appointment". "Hãy đổi lịch vừa đặt sang 1 tiếng sau."
- **N3 – Hủy lịch:** "Hãy hủy lịch này, lý do: bận việc."

Quy tắc khi quan sát:

- Không gợi ý, không chỉ chỗ bấm. Nếu người thử hỏi, trả lời "Bạn cứ làm như bạn nghĩ".
- Nếu người thử bế tắc quá 6 phút ở N1 thì dừng, ghi **Không hoàn thành**, rồi mới giải thích.
- Ghi đúng lời người thử khi họ phân vân (ví dụ "Timezone là gì?", "Bác sĩ An Nguyễn Văn là ai?").
- Sau N1, kiểm tra lịch thật trong Calendar admin (sau khi người thử rời máy): đúng ngày, đúng giờ Việt Nam hay bị lệch 7 tiếng do để múi giờ UTC.

## 5. Bảng ghi kết quả (điền khi chạy thật)

Ngày chạy: ………… Người điều phối: ………… Người ghi chép: ………… Máy / trình duyệt: …………

| Mã | Nhóm tuổi | Quen dùng web (1–5) | Giờ bắt đầu N1 | Giờ xong N1 | Thời gian N1 (giây) | Hoàn thành N1 (Có / Không / Có trợ giúp) | Số lần sai / quay lại | Để múi giờ UTC? (Có / Không) | Lịch lưu đúng giờ VN? | N2 xong? | N3 xong? | Điểm SUS | Điểm vướng chính (nguyên văn) | Minh chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ND1 | | | | | | | | | | | | | | |
| ND2 | | | | | | | | | | | | | | |
| ND3 | | | | | | | | | | | | | | |
| ND4 | | | | | | | | | | | | | | |
| ND5 | | | | | | | | | | | | | | |

Tổng hợp (tính sau khi điền đủ):

| Chỉ số | Kết quả | Ngưỡng | Đạt / Không đạt |
| --- | --- | --- | --- |
| KD-1 Trung vị thời gian N1 | | ≤ 180 giây | |
| KD-1 Thời gian lớn nhất | | ≤ 360 giây | |
| KD-2 Tỉ lệ hoàn thành không trợ giúp | /5 | 5/5 | |
| KD-3 Trung bình số lần sai | | Ghi nhận | |
| KD-4 Điểm SUS trung bình | | ≥ 68 | |
| KD-5 Số người để nguyên UTC | /5 | Ghi nhận | |

Cách đếm "lần sai / quay lại": bấm Back, chọn sai loại khám / bác sĩ / ngày, bấm Next bị chặn vì thiếu trường, hỏi người điều phối.

Ảnh / video minh chứng đặt tên `KD-ND<n>_<số>.png` hoặc `KD-ND<n>.mp4`, để trong `testing/evidence/kha-dung/`.

## 6. Phiếu nhận xét sau buổi (SUS, tiếng Việt)

Người thử chấm mỗi câu từ 1 (Hoàn toàn không đồng ý) đến 5 (Hoàn toàn đồng ý).

| STT | Câu hỏi | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Tôi nghĩ mình sẽ muốn dùng trang này thường xuyên để đặt lịch khám. | | | | | |
| 2 | Tôi thấy trang này phức tạp không cần thiết. | | | | | |
| 3 | Tôi thấy trang này dễ dùng. | | | | | |
| 4 | Tôi nghĩ mình cần người hướng dẫn mới dùng được trang này. | | | | | |
| 5 | Các chức năng của trang được sắp xếp hợp lý. | | | | | |
| 6 | Trang có nhiều chỗ không nhất quán. | | | | | |
| 7 | Tôi nghĩ hầu hết mọi người sẽ học cách dùng trang này rất nhanh. | | | | | |
| 8 | Tôi thấy trang này rất khó thao tác. | | | | | |
| 9 | Tôi cảm thấy tự tin khi dùng trang này. | | | | | |
| 10 | Tôi phải tìm hiểu nhiều thứ trước khi dùng được trang này. | | | | | |

Cách tính điểm SUS của một người: câu lẻ (1, 3, 5, 7, 9) lấy điểm trừ 1; câu chẵn (2, 4, 6, 8, 10) lấy 5 trừ điểm; cộng 10 câu rồi nhân 2,5. Kết quả từ 0 đến 100.

Câu hỏi mở:

1. Bước nào làm bạn phân vân nhất? Vì sao?
2. Bạn có để ý ô "Timezone" không? Bạn hiểu ô đó là gì?
3. Bạn muốn trang có tiếng Việt không? Chỗ nào khó hiểu nhất vì tiếng Anh?
4. Nếu được sửa một điều, bạn sẽ sửa gì?

## 7. Sau buổi thử

1. Xóa 5 lịch thử trong Calendar admin (hoặc để lại nếu cần minh chứng, ghi rõ id).
2. Điền bảng mục 5, tính tổng hợp, chép vào bảng đánh giá chất lượng (Chương 3, dòng Tính khả dụng) và Sheet "Đánh giá chất lượng".
3. Điểm vướng lặp lại ở từ 2 người trở lên đưa vào giải pháp GP5, GP6 (Chương 5). Không tạo BUG mới cho quan sát khả dụng, theo quyết định 05/12 trong `docs/03-nhat-ky-quyet-dinh.md`.
