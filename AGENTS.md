# Quy ước dự án (AGENTS.md)

1. **Màu chủ đạo:** Dùng đỏ `#b3121b` cho tên app trên thanh điều hướng (`Đặt phòng họp`), nút chính (`Đặt phòng này`, `Đặt phòng`) và đường gạch chân mục điều hướng đang chọn.
2. **Điều hướng trên cùng:** Header ngang gồm thương hiệu `Đặt phòng họp` (bên trái) và 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
3. **Hiển thị bằng thẻ:** Mọi danh sách (Phòng họp, Lịch của tôi) trình bày bằng lưới thẻ (card), tuyệt đối không dùng `<table>`.
4. **Định dạng ngày giờ:** Ngày hiển thị cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu lưu DB và gửi API vẫn giữ `YYYY-MM-DD`. Giờ hiển thị dạng `HH:MM–HH:MM` (dùng dấu `–`).
5. **Màn Phòng họp (tham chiếu `docs/design/rooms.png`):** Có ô chọn ngày hiển thị dạng `Ngày: DD/MM/YYYY`. Mỗi thẻ phòng hiện tên phòng, `Sức chứa: <n> người`, các khung giờ đã đặt trong ngày đó (`09:00–10:00 đã đặt`) hoặc `Còn trống cả ngày`, và nút chính `Đặt phòng này` chuyển sang màn `Đặt phòng` đã chọn sẵn phòng đó.
6. **Màn Lịch của tôi (tham chiếu `docs/design/my-bookings.png`):** Chỉ hiển thị lịch của người dùng `Nam` (không làm đăng nhập). Mỗi thẻ hiện tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái `Đã đặt` (nền xanh nhạt) hoặc `Đã hủy` (nền xám nhạt); chỉ lịch `Đã đặt` mới hiện nút viền đỏ `Hủy lịch`.
7. **Hủy lịch không xóa dữ liệu:** Hủy lịch chỉ đổi trạng thái dòng trong bảng `bookings` thành đã hủy (cột `status = 'cancelled'` hoặc `cancelled_at` khác `NULL`), không dùng `DELETE FROM bookings`. Lịch đã hủy vẫn hiện trong `Lịch của tôi` với nhãn `Đã hủy`, nhưng không tính trùng giờ khi đặt mới và không hiện là "đã đặt" trên màn `Phòng họp`.
8. **Xác nhận trước khi hủy:** Khi bấm `Hủy lịch` phải hỏi xác nhận lại trước khi gửi yêu cầu hủy để tránh bấm nhầm.
9. **Không quản lý phòng:** Phòng họp do hành chính quản lý; không thêm nút hay chức năng thêm, sửa, xóa phòng.
10. **Ngôn ngữ và dữ liệu:** Mọi nhãn và thông báo người dùng viết bằng tiếng Việt; không chép dữ liệu mẫu từ ảnh mockup (như `Ôn tập sprint`) vào code hoặc DB.
