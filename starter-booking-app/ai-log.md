# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | "Thêm hiển thị số lịch trong ngày lên màn `Phòng họp` (`src/Rooms.jsx` và `src/styles.css`). Phạm vi: chỉ thêm 1 ô chọn ngày mặc định `14/12/2026` (`2026-12-14`) và hiển thị số lịch chưa hủy của ngày đang chọn trên mỗi thẻ phòng, kể cả `0`. Nguồn dữ liệu: lấy từ dữ liệu thật qua `GET /api/rooms` và `GET /api/bookings` (không truyền `owner`, giữ điều kiện `cancelled_at IS NULL`). Phần không được đụng: không thêm ảnh, bộ lọc hay tính năng khác; không sửa `server/*`, `src/main.jsx`, `src/BookingForm.jsx`, `src/MyBookings.jsx`. Hãy lập bảng số lịch đúng từ `npm run show:bookings` và nêu cách làm trước khi sửa." | Lập bảng đối chiếu ngày 14/12 (Phòng Sen: 1, Phòng Trúc: 1, Phòng Mai: 0) và 15/12 (Phòng Sen: 0, Phòng Trúc: 0, Phòng Mai: 1); chỉ ra lưu ý không lọc theo `owner=Nam` vì lịch Phòng Trúc ngày 14/12 là của `Hà`; đề xuất Phương án A (chỉ sửa Frontend) và Phương án B (sửa thêm Backend). | So khớp với kết quả chạy thực tế `npm run show:bookings` và kiểm tra logic `GET /api/bookings` trong `server/index.js`, `server/db.js`, `src/MyBookings.jsx`. |
| 2 | "làm 100% đi" (chọn Phương án A: triển khai hoàn chỉnh trong `K24_AIDD_Session05_Ex08`, kiểm thử đối chiếu bảng, hủy 1 lịch và đặt thêm 1 lịch để kiểm lại, lưu ảnh vào `evidence/` và viết `ai-log.md`). | Sửa `src/Rooms.jsx` và `src/styles.css`, chạy `npm run build` thành công; kiểm thử trên trình duyệt cho ngày `14/12/2026`, `15/12/2026`, hủy lịch `Họp nhóm tuần` và đặt mới lịch `Họp kiểm thử` ngày `14/12/2026`, kiểm tra lại số lịch và đối chiếu `npm run show:bookings`. | Kiểm tra build pass; xem trực tiếp 4 ảnh chụp màn hình trong `evidence/` (14/12 khớp `1-1-0`, 15/12 khớp `0-0-1`, sau hủy+đặt khớp `0-1-1`) và đối chiếu output `npm run show:bookings` (`id=1` có `cancelled_at`, `id=4` mới thêm cho `room_id=3`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không thấy chỗ lệch về phạm vi hay nghiệp vụ sau khi kiểm tra đầy đủ; agent chỉ sửa `src/Rooms.jsx` và `src/styles.css`, giữ nguyên toàn bộ `server/*`, `src/main.jsx`, `src/BookingForm.jsx`, `src/MyBookings.jsx`, không thêm ảnh hay bộ lọc ngoài yêu cầu và đếm đúng cả lịch của người khác (`Hà`).
- Phát hiện bằng cách nào: Đã kiểm tra:
  1. `npm run build` biên dịch không lỗi.
  2. Màn hình `Phòng họp` mặc định ngày `14/12/2026` hiển thị `Phòng Sen: 1`, `Phòng Trúc: 1`, `Phòng Mai: 0` (`evidence/01-phong-hop-2026-12-14.png`), khớp bảng lập từ `npm run show:bookings`.
  3. Đổi ngày sang `15/12/2026` hiển thị `Phòng Sen: 0`, `Phòng Trúc: 0`, `Phòng Mai: 1` (`evidence/02-phong-hop-2026-12-15.png`), khớp bảng.
  4. Hủy lịch `Họp nhóm tuần` (Phòng Sen, 14/12) tại `Lịch của tôi` và đặt thêm lịch `Họp kiểm thử` (Phòng Mai, 14/12, 10:00–11:00) tại `Đặt phòng` (`evidence/03-dat-phong-moi-2026-12-14.png`).
  5. Quay lại `Phòng họp` ngày `14/12/2026` hiển thị `Phòng Sen: 0`, `Phòng Trúc: 1`, `Phòng Mai: 1` (`evidence/04-phong-hop-sau-huy-va-dat-2026-12-14.png`), khớp bảng `npm run show:bookings` sau thao tác (`id=1` đã có `cancelled_at`, `id=4` thêm mới cho Phòng Mai).
  *(Ghi chú môi trường kiểm thử: khi kiểm thử trên máy, cổng `5190` đã bị một tiến trình khác chiếm sẵn nên Vite chạy tạm trên cổng `5192` kết nối API cổng `5191` mà không sửa `package.json` hay `vite.config.js`.)*
- Đã xử lý và kiểm lại ra sao: Giữ nguyên cấu hình cổng chuẩn (`5190` / `5191`) trong mã nguồn sản phẩm; kiểm tra lại toàn bộ file thay đổi chỉ gồm `src/Rooms.jsx` và `src/styles.css`.
