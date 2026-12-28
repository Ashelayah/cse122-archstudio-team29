# ArchStudio — CSE122

Nguyên mẫu web hỗ trợ giảng dạy và học tập môn Kiến trúc. Dự án hiện nằm trực tiếp trong repository, không còn lồng trong `archstudio-demo/`.

## Chạy dự án

- Mở `pages/index.html` bằng Live Server.
- Dữ liệu demo được nạp vào LocalStorage từ `js/data-seed.js`.
- Tuỳ chọn chạy JSON Server ở thư mục gốc:

  ```bash
  npx json-server --watch db.json --port 3000
  ```

Tài khoản demo dùng mật khẩu `123`:

| Vai trò | Email | Trang |
|---|---|---|
| Sinh viên | `sv@archstudio.edu.vn` | `pages/student-dashboard.html` |
| Giảng viên | `gv@archstudio.edu.vn` | `pages/teacher-dashboard.html` |
| Quản trị viên | `admin@archstudio.edu.vn` | `pages/admin-dashboard.html` |

## Cấu trúc

- `docs/` — đề xuất, danh sách màn hình, phân công nhóm và báo cáo sử dụng AI
- `design/` — liên kết Figma và mockups
- `pages/` — các trang HTML của ứng dụng
- `assets/` — hình ảnh, media và các tài nguyên giao diện
- `css/` — stylesheet
- `js/` — seed dữ liệu, store, giao diện, i18n và artwork
- `db.json` — dữ liệu mẫu tương thích JSON Server

Danh sách màn hình và các tài liệu dự án nằm trong `docs/`.
