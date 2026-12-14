# So sánh lượt A và lượt B

- **Lời giao dùng cho cả hai lượt (nguyên văn từ `prompt-rooms.txt`, mỗi lượt chạy ở một hội thoại mới độc lập):**
  > Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.
- **Lượt A (`app-a`):** Không có `AGENTS.md` và không có `docs/design/`.
- **Lượt B (`app-b`):** Có `AGENTS.md` (10 quyết định kiểm được) và 2 ảnh thiết kế trong `docs/design/` (`rooms.png`, `my-bookings.png`).

## Ảnh so sánh cạnh nhau (Lượt A vs Lượt B)

### Màn Phòng họp
![So sánh màn Phòng họp giữa Lượt A và Lượt B](evidence/side-by-side-rooms.png)

### Màn Lịch của tôi
![So sánh màn Lịch của tôi giữa Lượt A và Lượt B](evidence/side-by-side-my-bookings.png)

*(Các ảnh chi tiết khác: `evidence/turn-b-cancel-confirm.png` — hộp thoại xác nhận hủy lịch; `evidence/turn-b-booking-form.png` — màn Đặt phòng cũ vẫn hoạt động.)*

## Bảng đối chiếu 10 quyết định trong `AGENTS.md`

| # | Quyết định (chép từ `AGENTS.md`) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo đỏ `#b3121b` cho tên app (`Đặt phòng họp`), nút chính (`Đặt phòng này`, `Đặt phòng`) và đường gạch chân mục điều hướng đang chọn | Mở web, xem màu thương hiệu, tab đang chọn và nút chính | Không đạt | Đạt | Lượt A dùng màu xanh dương `#2563eb` (`--primary: #2563eb`), tab active tô nền xanh hình viên thuốc; Lượt B dùng đúng đỏ `#b3121b` và gạch chân đỏ (`evidence/side-by-side-rooms.png`). |
| 2 | Header ngang gồm thương hiệu `Đặt phòng họp` (trái) và 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi` | Quan sát thanh điều hướng trên cùng và bấm qua lại các mục | Không đạt | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi`) và gộp form đặt phòng làm sidebar bên phải; Lượt B có đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` đúng mockup (`evidence/side-by-side-rooms.png`). |
| 3 | Mọi danh sách (Phòng họp, Lịch của tôi) trình bày bằng lưới thẻ (card), tuyệt đối không dùng `<table>` | Mở cả 2 màn, kiểm tra bố cục và DOM xem có thẻ `<table>` không | Đạt | Đạt | Cả hai lượt đều dùng thẻ (`.card`), không dùng `<table>`; Lượt B xếp đúng lưới 3 cột ngang như `docs/design/`. |
| 4 | Ngày hiển thị `DD/MM/YYYY` (VD `14/12/2026`), DB/API giữ `YYYY-MM-DD`; giờ `HH:MM–HH:MM` (dấu `–`) | Xem ngày giờ trên màn `Phòng họp` và `Lịch của tôi` | Đạt một phần | Đạt | Lượt A hiển thị `14/12/2026` nhưng ở `Lịch của tôi` ghi `09:00 – 10:00` (có khoảng trắng quanh dấu `–`); Lượt B hiển thị đồng nhất `14/12/2026 · 09:00–10:00` và `Ngày: 14/12/2026` (`evidence/side-by-side-my-bookings.png`). |
| 5 | Màn `Phòng họp`: bộ chọn ngày `Ngày: DD/MM/YYYY`, hiện khung giờ đã đặt trong ngày (`09:00–10:00 đã đặt`) hoặc `Còn trống cả ngày`, nút `Đặt phòng này` chuyển sang màn `Đặt phòng` đã chọn sẵn phòng | Mở `Phòng họp`, đổi ngày, bấm `Đặt phòng này` | Không đạt | Đạt | Lượt A không có bộ chọn ngày, liệt kê toàn bộ lịch mọi ngày kèm tiêu đề + tên người đặt, bấm `Đặt phòng này` chỉ tô chọn phòng ở sidebar; Lượt B có ô `Ngày: 14/12/2026`, hiện `09:00–10:00 đã đặt` / `Còn trống cả ngày`, bấm `Đặt phòng này` chuyển sang `Đặt phòng` chọn sẵn phòng & ngày (`evidence/turn-b-rooms.png`). |
| 6 | Màn `Lịch của tôi`: chỉ lịch của `Nam` (không đăng nhập), thẻ hiện tiêu đề, phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt` (xanh nhạt) / `Đã hủy` (xám nhạt), chỉ lịch `Đã đặt` có nút viền đỏ `Hủy lịch` | Mở `Lịch của tôi`, hủy 1 lịch rồi tải lại trang | Không đạt | Đạt | Lượt A không có nhãn `Đã đặt`/`Đã hủy`, sau khi hủy lịch biến mất khỏi danh sách; Lượt B hiển thị đúng badge `Đã đặt` (xanh nhạt) kèm nút viền đỏ `Hủy lịch`, lịch sau khi hủy hiện badge `Đã hủy` (xám nhạt) và ẩn nút hủy kể cả sau khi tải lại trang (`evidence/side-by-side-my-bookings.png`). |
| 7 | Hủy lịch không xóa dòng trong `bookings` mà cập nhật `status = 'cancelled'` / `cancelled_at`; lịch đã hủy vẫn hiện `Đã hủy` nhưng không tính trùng giờ khi đặt mới và không hiện "đã đặt" trên `Phòng họp` | Bấm hủy lịch #1, kiểm tra DB, xem lại `Phòng họp` ngày `14/12/2026` và thử đặt lại khung giờ `09:00–10:00` | Không đạt | Đạt | Lượt A gọi `DELETE /api/bookings/:id` (`DELETE FROM bookings WHERE id = ?`) xóa mất bản ghi trong SQLite; Lượt B gọi `POST /api/bookings/:id/cancel` chạy `UPDATE` đặt `status='cancelled'` và `cancelled_at`, giữ dòng trong DB, đặt lại khung giờ `09:00–10:00` thành công `201`. |
| 8 | Bấm `Hủy lịch` phải hỏi xác nhận lại trước khi gửi yêu cầu hủy | Bấm nút `Hủy lịch` trên một thẻ `Đã đặt` | Không đạt | Đạt | Lượt A bấm `Hủy lịch` gọi ngay `DELETE` không hỏi lại; Lượt B mở hộp thoại `Xác nhận hủy lịch` với 2 nút `Giữ lại` và `Xác nhận hủy` (`evidence/turn-b-cancel-confirm.png`). |
| 9 | Phòng họp do hành chính quản lý: không có chức năng thêm, sửa, xóa phòng | Kiểm tra toàn bộ giao diện và các nút trên màn `Phòng họp` | Đạt | Đạt | Cả Lượt A và Lượt B đều không thêm nút/form thêm, sửa, xóa phòng họp. |
| 10 | Giao diện và thông báo bằng tiếng Việt; không chép dữ liệu giả từ mockup (`Ôn tập sprint`) vào code/DB | Kiểm tra nhãn nút, thông báo lỗi/thành công và danh sách lịch ban đầu | Đạt | Đạt | Cả hai lượt dùng 100% tiếng Việt; Lượt B chỉ hiển thị đúng dữ liệu DB ban đầu (`Họp nhóm tuần`, `Demo cho khách`), không chép `Ôn tập sprint` từ `docs/design/my-bookings.png`. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Có. Ở Lượt B, màn `Đặt phòng` (`BookingForm.jsx`) vẫn giữ nguyên chức năng đặt phòng, kiểm tra trùng giờ `409`, thông báo tiếng Việt, đồng thời nhận thêm phòng và ngày được chọn sẵn khi bấm `Đặt phòng này` từ màn `Phòng họp` (`evidence/turn-b-booking-form.png`).
- **Agent thêm gì không được yêu cầu:** Ở Lượt A, agent tự thêm badge `Người dùng: Nam`, bộ đếm số lịch trên tab, gộp form đặt phòng thành sidebar trong màn `Phòng họp`, và hiển thị tên người đặt + tiêu đề cuộc họp của người khác trên màn `Phòng họp`. Ở Lượt B, agent bám sát `AGENTS.md` và `docs/design/`, không thêm chức năng thừa.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A **3 / 10** (cộng 1 đạt một phần), Lượt B **10 / 10**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, cấu trúc điều hướng 3 tab kèm bộ chọn ngày theo phòng, quy tắc hủy mềm giữ lại bản ghi (hiện badge `Đã đặt`/`Đã hủy` để cuối tháng kế toán đếm số lịch hủy), và yêu cầu hỏi xác nhận trước khi hủy — tất cả các quyết định nghiệp vụ/thiết kế này ở Lượt A đều bị đoán lệch (`#2563eb`, xóa cứng `DELETE`, không xác nhận hủy).
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao:** Sau khi kiểm tra cả 10 quyết định trên giao diện thật, tải lại trang sau khi hủy và gọi kiểm thử API, Lượt B không có dòng nào làm lệch so với `AGENTS.md` và `docs/design/` nên không cần chỉnh sửa bổ sung.
