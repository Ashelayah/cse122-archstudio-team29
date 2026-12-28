# Danh sách màn hình ArchStudio

Các trang được đặt trong `pages/`. Dự án có 25 màn hình:

### Dùng chung (9 trang)
- `index.html` — Trang chủ giới thiệu sản phẩm
- `login.html` — Đăng nhập + nút điền nhanh tài khoản demo
- `register.html` — Đăng ký tài khoản mới
- `forgot-password.html` — Quên mật khẩu (mô phỏng)
- `profile.html` — Hồ sơ cá nhân (xem & cập nhật)
- `settings.html` — Cài đặt studio & khôi phục dữ liệu mẫu
- `notifications.html` — Trung tâm thông báo theo vai trò
- `403.html` — Báo lỗi không có quyền truy cập
- `404.html` — Báo lỗi không tìm thấy trang

### Khách (3 trang)
1. `visitor-course-overview.html` — Tổng quan môn học & lộ trình (R)
2. `visitor-project-gallery.html` — Gallery công trình mẫu & điểm nhấn (R)
3. `visitor-material-library.html` — Thư viện vật liệu công khai (R)

### Sinh viên — SV1 (5 trang)
4. `student-dashboard.html` — Tiến độ, điểm trung bình, đồ án (R)
5. `student-lesson-view.html` — Bài giảng nguyên lý + sơ đồ tương tác (R)
6. `student-project-gallery.html` — Công trình, phối cảnh, điểm nhấn & ghi chú cá nhân (C/R/D notes)
7. `student-concept-studio.html` — Concept Studio từng bước + HTML5 Canvas + gợi ý AI mô phỏng (C/R/U)
8. `student-assignment-do.html` — Làm bài tập, nộp/cập nhật đồ án, xem điểm & phản hồi (C/R/U)

### Giảng viên — SV2 (5 trang)
9. `teacher-dashboard.html` — Tổng quan lớp, học liệu & bài chờ chấm (R)
10. `teacher-lesson-manage.html` — CRUD bài giảng nguyên lý (C/R/U/D)
11. `teacher-project-manage.html` — CRUD hồ sơ công trình mẫu (C/R/U/D)
12. `teacher-assignment-build.html` — Tạo/sửa bài tập & Rubric (C/R/U)
13. `teacher-review.html` — Chấm đồ án, phản hồi & trả điểm (C/R/U)

### Quản trị viên — SV3 (3 trang)
14. `admin-dashboard.html` — Thống kê tổng quan & duyệt công trình (R/U)
15. `admin-user-management.html` — CRUD tài khoản & khóa/mở khóa (C/R/U/D)
16. `admin-material-management.html` — CRUD & duyệt/từ chối vật liệu (C/R/U/D)

## 3 cách truyền đạt kiến thức trực quan (Mục tiêu O6)
1. **Sơ đồ nguyên lý tương tác** trong `student-lesson-view.html` (Tỷ lệ vàng φ, Thông gió xuyên phòng, Lưới kết cấu — bật/tắt lớp trục phân tích).
2. **Phối cảnh & Điểm nhấn (Hotspot Pins)** trong gallery công trình (nhấn nút số trên bản vẽ để xem chú thích kết cấu, hướng nắng, vật liệu).
3. **Concept Studio (HTML5 Canvas)** với lưới kiến trúc, công cụ bút/đường/khối/tẩy, chọn vật liệu theo ngân sách và gợi ý AI mô phỏng.
