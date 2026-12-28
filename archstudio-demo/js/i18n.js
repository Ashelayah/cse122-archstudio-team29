/* ==========================================================================
   ArchStudio — Complete Bilingual VI / EN Engine (Zero-dependency)
   Covers static HTML, dynamic JS renders, seed data, titles, placeholders,
   tooltips, toasts, and confirm dialogs. Persists in 'archstudio_lang_v1'.
   ========================================================================== */

window.ArchI18n = (function () {
  const KEY = 'archstudio_lang_v1';

  const VI_TO_EN = {
    // --- Navigation, Layout & Roles ---
    'Trang chủ': 'Home',
    'Giới thiệu môn học': 'Course Overview',
    'Công trình mẫu': 'Projects',
    'Thư viện vật liệu': 'Materials',
    'Thư viện Vật liệu Kiến trúc': 'Architectural Material Library',
    'Đăng nhập': 'Sign In',
    'Đăng ký': 'Sign Up',
    'Đăng xuất': 'Sign Out',
    'Xem trang công khai': 'Public Site',
    'Bảng điều khiển': 'Dashboard',
    'Bài giảng nguyên lý': 'Principle Lessons',
    'Gallery công trình': 'Project Gallery',
    'Bài tập & Đồ án': 'Assignments',
    'Tổng quan lớp': 'Class Overview',
    'Tổng quan lớp học': 'Class Overview',
    'Quản lý bài giảng': 'Manage Lessons',
    'Quản lý Bài giảng': 'Manage Lessons',
    'Quản lý công trình': 'Manage Projects',
    'Quản lý Công trình mẫu': 'Manage Projects',
    'Tạo bài tập thiết kế': 'Build Assignments',
    'Chấm & phản hồi': 'Review & Grade',
    'Thống kê tổng quan': 'Overview Stats',
    'Quản lý người dùng': 'User Management',
    'Quản lý Người dùng': 'User Management',
    'Duyệt thư viện vật liệu': 'Material Approval',
    'Gallery công khai': 'Public Gallery',
    'Thông báo': 'Notifications',
    'Hồ sơ cá nhân': 'Profile',
    'Cài đặt': 'Settings',
    'Học tập & Thiết kế': 'Learning & Design',
    'Tham khảo': 'Reference',
    'Giảng dạy': 'Teaching',
    'Quản trị hệ thống': 'Administration',
    'Quản trị Hệ thống': 'Administration',
    'Quản trị viên Hệ thống': 'System Administrator',
    'Xem nhanh': 'Quick View',
    'Tài khoản': 'Account',
    'Mở menu': 'Open menu',
    'Khách': 'Visitor',
    'Sinh viên': 'Student',
    'Giảng viên': 'Teacher',
    'Quản trị viên': 'Admin',
    'Sinh viên (SV1)': 'Student (SV1)',
    'Giảng viên (SV2)': 'Teacher (SV2)',
    'Quản trị (SV3)': 'Admin (SV3)',
    'Sinh viên · SV1': 'Student · SV1',
    'Giảng viên · SV2': 'Teacher · SV2',
    'Quản trị viên · SV3': 'Admin · SV3',
    'Khách · Gallery công khai': 'Visitor · Public Gallery',
    'Khách · Giới thiệu môn học': 'Visitor · Course Overview',
    'Khách · Tra cứu công khai': 'Visitor · Public Library',
    'Sinh viên · Học liệu trực quan': 'Student · Visual Lessons',
    'Sinh viên · Nộp đồ án': 'Student · Submissions',
    'Sinh viên · Studio phác thảo': 'Student · Sketch Studio',
    'Sinh viên · Tham khảo & Ghi chú': 'Student · Reference & Notes',
    'Giảng viên · CRUD Bài giảng': 'Teacher · Lessons CRUD',
    'Giảng viên · CRUD Công trình mẫu': 'Teacher · Projects CRUD',
    'Giảng viên · Đánh giá & Phản hồi': 'Teacher · Review & Feedback',
    'Giảng viên · Thiết kế đề bài': 'Teacher · Assignment Builder',
    'Quản trị viên · CRUD & Duyệt vật liệu': 'Admin · Materials CRUD & Approval',
    'Quản trị viên · CRUD Người dùng': 'Admin · Users CRUD',

    // --- Statuses & Badges ---
    'Hoạt động': 'Active',
    'Vô hiệu hóa': 'Disabled',
    'Đã duyệt': 'Approved',
    'Đã xuất bản': 'Published',
    'Hoàn thành': 'Completed',
    'Hoàn thành (Đạt)': 'Completed (Pass)',
    'Yêu cầu sửa / Nộp lại': 'Revision Requested',
    'Đang mở': 'Open',
    'Đang chờ': 'Pending',
    'Bản nháp': 'Draft',
    'Bị từ chối': 'Rejected',
    'Đã đóng': 'Closed',
    'Lưu trữ': 'Archived',
    'Đã hủy': 'Cancelled',
    'Đã đọc': 'Read',
    'Chưa đọc': 'Unread',
    'Không rõ': 'Unknown',

    // --- Document Titles ---
    'ArchStudio — Hệ thống hỗ trợ giảng dạy & học tập môn Kiến trúc': 'ArchStudio — Architecture Teaching & Learning Platform',
    '403 — Không có quyền truy cập · ArchStudio': '403 — Access Denied · ArchStudio',
    '404 — Không tìm thấy trang · ArchStudio': '404 — Page Not Found · ArchStudio',
    'Bài giảng Nguyên lý Kiến trúc — ArchStudio': 'Design Principle Lessons — ArchStudio',
    'Bảng điều khiển Sinh viên — ArchStudio': 'Student Dashboard — ArchStudio',
    'Cài đặt — ArchStudio': 'Settings — ArchStudio',
    'Chấm đồ án & Phản hồi — ArchStudio': 'Review & Feedback — ArchStudio',
    'Đăng ký — ArchStudio': 'Sign Up — ArchStudio',
    'Đăng nhập — ArchStudio': 'Sign In — ArchStudio',
    'Gallery Công trình & Ghi chú — ArchStudio': 'Project Gallery & Notes — ArchStudio',
    'Gallery Công trình mẫu — ArchStudio': 'World Architecture Gallery — ArchStudio',
    'Hồ sơ cá nhân — ArchStudio': 'Profile — ArchStudio',
    'Làm bài tập & Nộp đồ án — ArchStudio': 'Assignments & Submissions — ArchStudio',
    'Quản lý & Duyệt Vật liệu — ArchStudio': 'Material Management & Approval — ArchStudio',
    'Quản lý Bài giảng — ArchStudio': 'Lesson Management — ArchStudio',
    'Quản lý Công trình mẫu — ArchStudio': 'Project Management — ArchStudio',
    'Quản lý Người dùng — ArchStudio': 'User Management — ArchStudio',
    'Quên mật khẩu — ArchStudio': 'Forgot Password — ArchStudio',
    'Quản trị Hệ thống — ArchStudio': 'System Administration — ArchStudio',
    'Tạo bài tập thiết kế — ArchStudio': 'Build Design Assignments — ArchStudio',
    'Thông báo — ArchStudio': 'Notifications — ArchStudio',
    'Thư viện Vật liệu Kiến trúc — ArchStudio': 'Architectural Material Library — ArchStudio',
    'Tổng quan Giảng viên — ArchStudio': 'Teacher Dashboard — ArchStudio',
    'Tổng quan môn Kiến trúc — ArchStudio': 'Architecture Course Overview — ArchStudio',

    // --- Landing & Footer ---
    'CSE122 · Nguyên mẫu Web Frontend': 'CSE122 · Web Frontend Prototype',
    'Học Kiến trúc trực quan từ nguyên lý đến phối cảnh.': 'Learn Architecture visually, from principles to perspective.',
    'ArchStudio kết nối thư viện công trình mẫu, tra cứu vật liệu theo khí hậu – ngân sách, studio phác thảo concept theo từng bước và quy trình chấm phản hồi nhanh cho sinh viên & giảng viên.': 'ArchStudio connects real-world architectural case studies, climate- and budget-aware material libraries, a step-by-step concept studio, and fast feedback for students and instructors.',
    'Bắt đầu vào Studio': 'Enter Studio',
    'Khám phá công trình mẫu': 'Explore Projects',
    'màn hình vai trò': 'role screens',
    'màn hình dùng chung': 'shared screens',
    'vai trò đăng nhập': 'login roles',
    '3 cách truyền đạt kiến thức trực quan': '3 Visual Teaching Methods',
    'Giải quyết khoảng cách giữa sách vở và tư duy không gian': 'Bridging textbooks and spatial thinking',
    'Được thiết kế bám sát mục tiêu O6 của học phần, giúp sinh viên nhìn thấy tỷ lệ, ánh sáng, vật liệu và nhận phản hồi ngay trên trình duyệt.': 'Designed around course objective O6, helping students see proportion, daylight, materials, and feedback directly in the browser.',
    'Phối cảnh & Điểm nhấn': 'Perspectives & Hotspots',
    'Xem công trình tiêu biểu kèm các điểm ghim chú thích kết cấu, khoảng vươn, hướng nắng và giải pháp thông gió.': 'Explore iconic works with pinned annotations explaining structure, cantilevers, solar orientation, and ventilation.',
    'Concept Studio từng bước': 'Step-by-Step Concept Studio',
    'Bảng phác thảo HTML5 Canvas có lưới kiến trúc, phối vật liệu gợi ý theo khí hậu – ngân sách và lưu trữ tự động.': 'HTML5 Canvas sketchpad with architectural grid, climate/budget-based material pairing, and automatic saving.',
    'Thư viện vật liệu trực quan': 'Visual Material Library',
    'So sánh nhanh độ bền, cách nhiệt, tính bền vững và đơn giá tham khảo để chọn vật liệu phù hợp cho từng đồ án.': 'Quickly compare durability, thermal comfort, sustainability, and estimated cost to pick the right material.',
    'Công trình tiêu biểu': 'Featured Works',
    'Thư viện cảm hứng mới cập nhật': 'Curated World Architecture',
    'Xem toàn bộ gallery →': 'View full gallery →',
    'Chi tiết →': 'Details →',
    'Hành trình theo vai trò': 'Role-Based Journeys',
    'Một nền tảng, 4 trải nghiệm rõ ràng': 'One platform, 4 clear experiences',
    'Khám phá công khai': 'Public Exploration',
    'Xem tổng quan môn học, gallery công trình mẫu và tra cứu vật liệu.': 'Browse the course roadmap, project gallery, and material library.',
    'Xem lộ trình →': 'View roadmap →',
    'Học & Phác thảo': 'Learn & Sketch',
    'Học bài nguyên lý, ghim ghi chú công trình, phác thảo concept và nộp đồ án.': 'Study design principles, pin case-study notes, sketch concepts, and submit projects.',
    'Dùng thử SV →': 'Try Student →',
    'Dựng học liệu & Chấm bài': 'Teach & Review',
    'CRUD bài giảng, hồ sơ công trình, tạo bài tập theo rubric và trả điểm sớm.': 'Manage lessons & projects, build rubric-based assignments, and return grades fast.',
    'Dùng thử GV →': 'Try Teacher →',
    'Quản trị & Duyệt mẫu': 'Admin & Approve',
    'Quản lý tài khoản, duyệt vật liệu mới, theo dõi thống kê toàn hệ thống.': 'Manage accounts, approve new materials, and monitor system stats.',
    'Dùng thử Admin →': 'Try Admin →',
    'Hệ thống hỗ trợ giảng dạy và học tập môn Kiến trúc — nguyên mẫu Web Frontend cho học phần CSE122.': 'Architecture teaching & learning support system — Web Frontend prototype for course CSE122.',
    'Khám phá': 'Explore',
    'Tổng quan môn học': 'Course Overview',
    'Quên mật khẩu': 'Forgot Password',
    'Học phần CSE122': 'Course CSE122',
    'Phát triển ứng dụng Web cơ bản': 'Basic Web Application Development',
    'Nhóm 3 sinh viên (SV1 · SV2 · SV3)': 'Team of 3 students (SV1 · SV2 · SV3)',
    'Dữ liệu mẫu: LocalStorage / JSON Server': 'Mock Data: LocalStorage / JSON Server',
    '© 2026 ArchStudio — Nguyên mẫu học phần CSE122': '© 2026 ArchStudio — CSE122 Prototype',
    'Trang 404': '404 Page',
    'Trang 403': '403 Page',

    // --- Auth & Error Pages ---
    'Không gian học tập & sáng tác kiến trúc số.': 'Digital studio for architectural learning & creation.',
    'Đăng nhập bằng tài khoản Sinh viên, Giảng viên hoặc Quản trị viên để trải nghiệm đầy đủ luồng CRUD và tương tác JS.': 'Sign in as a Student, Teacher, or Admin to experience all CRUD flows and interactive JS features.',
    'Dữ liệu mô phỏng qua LocalStorage · Sẵn sàng tích hợp JSON Server': 'Mocked via LocalStorage · Ready for JSON Server',
    '← Về trang chủ': '← Back to home',
    'Về trang chủ': 'Back to home',
    '← Quay lại đăng nhập': '← Back to sign in',
    'Đăng nhập ArchStudio': 'Sign in to ArchStudio',
    'Nhập email và mật khẩu để truy cập bảng điều khiển theo vai trò.': 'Enter your email and password to access your role dashboard.',
    'Mật khẩu': 'Password',
    'Quên mật khẩu?': 'Forgot password?',
    'Đăng nhập nhanh (Demo — mật khẩu: 123)': 'Quick Demo Login (password: 123)',
    'Chưa có tài khoản?': "Don't have an account?",
    'Đã có tài khoản?': 'Already have an account?',
    'Đăng ký ngay': 'Sign up now',
    'Vui lòng nhập email hợp lệ.': 'Please enter a valid email address.',
    'Vui lòng nhập mật khẩu.': 'Please enter your password.',
    'Tham gia học phần': 'Join the Course',
    'Tạo tài khoản để lưu phác thảo & nộp đồ án.': 'Create an account to save sketches & submit projects.',
    'Mọi tài khoản mới được lưu trong mock API LocalStorage và xuất hiện ngay trong trang Quản trị người dùng.': 'New accounts are saved to the LocalStorage mock API and appear immediately in User Management.',
    'Đăng ký tài khoản': 'Create Account',
    'Điền thông tin cơ bản để bắt đầu sử dụng ArchStudio.': 'Fill in your basic details to get started with ArchStudio.',
    'Họ và tên': 'Full Name',
    'Vai trò': 'Role',
    'Lớp / Bộ môn': 'Class / Department',
    'Tối thiểu 3 ký tự': 'Minimum 3 characters',
    'Xác nhận mật khẩu': 'Confirm Password',
    'Nhập lại mật khẩu': 'Re-enter password',
    'Tạo tài khoản': 'Create Account',
    'Khôi phục tài khoản': 'Account Recovery',
    'Nhập email đã đăng ký. Hệ thống mô phỏng gửi liên kết đặt lại mật khẩu (hoặc hiển thị hướng dẫn dùng tài khoản demo).': 'Enter your registered email to simulate sending a password reset link.',
    'Email tài khoản': 'Account Email',
    'Gửi yêu cầu khôi phục': 'Send Reset Link',
    'Email không hợp lệ. Vui lòng kiểm tra lại.': 'Invalid email address. Please check again.',
    'Đã gửi mô phỏng liên kết đặt lại mật khẩu tới': 'Simulated password reset link sent to',
    '. Với tài khoản demo, mật khẩu mặc định là': '. For demo accounts, the default password is',
    'Bạn không có quyền truy cập trang này': 'You do not have permission to access this page',
    'Trang bạn vừa mở thuộc vai trò khác trong hệ thống ArchStudio. Hãy quay lại bảng điều khiển của bạn hoặc đăng nhập bằng đúng tài khoản.': 'This page belongs to another role in ArchStudio. Return to your dashboard or switch to the proper account.',
    'Đổi tài khoản': 'Switch Account',
    'Không tìm thấy bản vẽ bạn yêu cầu': 'Blueprint not found',
    'Đường dẫn có thể đã bị di chuyển hoặc chưa tồn tại. Bạn có thể quay về trang chủ hoặc mở gallery công trình mẫu.': 'This path may have moved or does not exist. Return home or browse the project gallery.',
    'Xem công trình mẫu': 'Browse Projects',

    // --- Profile, Settings, Notifications ---
    'Cập nhật thông tin hiển thị và xem vai trò của bạn trong hệ thống.': 'Update your display details and view your role.',
    'Thông tin chi tiết': 'Profile Details',
    'Email (chỉ đọc)': 'Email (read-only)',
    'Mã định danh': 'ID Code',
    'Giới thiệu ngắn': 'Short Bio',
    'Lưu trực tiếp vào Mock API (LocalStorage)': 'Saved directly to Mock API (LocalStorage)',
    'Lưu thay đổi': 'Save Changes',
    'Cấu hình hệ thống': 'System Configuration',
    'Tùy chỉnh đơn vị đo, lưới phác thảo, thông báo và đặt lại dữ liệu mẫu khi demo.': 'Customize measurement units, sketch grid, alerts, and reset seed data for demos.',
    'Tùy chọn học tập & Studio': 'Learning & Studio Preferences',
    'Đơn vị kích thước mặc định': 'Default Measurement Unit',
    'Mét (m)': 'Meters (m)',
    'Xentimét (cm)': 'Centimeters (cm)',
    'Milimét (mm)': 'Millimeters (mm)',
    'Hiển thị lưới bản vẽ mặc định trong Concept Studio': 'Show drafting grid by default in Concept Studio',
    'Nhận thông báo khi có bài tập mới': 'Receive alerts for new assignments',
    'Nhận thông báo khi giảng viên trả điểm/phản hồi': 'Receive alerts when grades/feedback arrive',
    'Lưu cài đặt': 'Save Settings',
    'Dữ liệu mẫu & Mock API': 'Seed Data & Mock API',
    'Đang sử dụng chế độ': 'Currently using',
    '(đồng bộ cấu trúc với tệp': '(schema synced with',
    'Nếu bạn đã thêm/sửa/xóa nhiều dữ liệu khi thuyết trình hoặc quay video OBS, có thể khôi phục dữ liệu mẫu ban đầu tại đây.': 'If you modified lots of data during your presentation or OBS recording, reset to the original seed dataset here.',
    '↺ Khôi phục dữ liệu mẫu gốc': '↺ Reset to Seed Data',
    'Cập nhật hoạt động': 'Activity Updates',
    'Theo dõi bài tập mới, kết quả chấm điểm và trạng thái duyệt thư viện.': 'Track new assignments, grades, and library approvals.',
    'Đánh dấu tất cả đã đọc': 'Mark all as read',
    'Tất cả': 'All',
    'Không có thông báo nào': 'No notifications',
    'Bạn đã cập nhật toàn bộ thông báo mới nhất.': 'You are all caught up.',

    // --- Visitor Pages ---
    'Tổng quan Học phần Kiến trúc': 'Architecture Course Overview',
    'Lộ trình học kết hợp giữa nguyên lý thẩm mỹ – không gian và kỹ thuật khí hậu – vật liệu, được số hóa để sinh viên dễ tra cứu và thực hành từng bước.': 'A learning path blending aesthetics, space, climate, and materials—digitized for step-by-step practice.',
    'Bài giảng nguyên lý': 'Principle Lessons',
    'Kèm sơ đồ minh họa': 'With interactive diagrams',
    'Công trình mẫu đã duyệt': 'Approved Projects',
    'Có điểm nhấn phân tích': 'With annotated hotspots',
    'Vật liệu tiêu chuẩn': 'Standard Materials',
    'Phân theo khí hậu & ngân sách': 'Sorted by climate & budget',
    'Lộ trình học tập 4 giai đoạn': '4-Stage Learning Roadmap',
    'Học bài này →': 'Open lesson →',
    'Sẵn sàng bắt đầu phác thảo concept đầu tiên?': 'Ready to sketch your first concept?',
    'Đăng nhập bằng tài khoản sinh viên demo để mở Concept Studio và làm bài tập thiết kế.': 'Sign in with the student demo account to open Concept Studio and start assignments.',
    'Vào Studio ngay': 'Enter Studio Now',
    'Thư viện Công trình mẫu': 'World Architecture Gallery',
    'Khám phá các công trình tiêu biểu, nhấn vào từng dự án để xem điểm nhấn kiến trúc & vật liệu sử dụng.': 'Explore iconic buildings around the world; click any project to inspect architectural hotspots and materials.',
    'Đăng nhập để ghi chú & phác thảo': 'Sign in to take notes & sketch',
    'Tất cả ngân sách': 'All budgets',
    'Tất cả loại hình': 'All types',
    'Nhà ở': 'Residential',
    'Công cộng': 'Public',
    'Thương mại': 'Commercial',
    'Thấp': 'Low',
    'Trung bình': 'Medium',
    'Cao': 'High',
    'Xem điểm nhấn →': 'View hotspots →',
    'Chi tiết công trình': 'Project Details',
    'Nhấn vào các nút số': 'Click the numbered pins',
    'trên bản vẽ để xem giải thích kỹ thuật của giảng viên.': 'on the image to read technical annotations.',
    'trên bản vẽ để xem ghi chú chuyên môn của giảng viên.': 'on the image to read instructor notes.',
    'Kiến trúc sư': 'Architect',
    'Khí hậu': 'Climate',
    'Ngân sách / DT': 'Budget / Area',
    'Vật liệu sử dụng': 'Materials Used',
    'Vật liệu chính': 'Primary Materials',
    'Tra cứu nhanh vật liệu đã được Admin kiểm duyệt kèm chỉ số bền vững, độ bền, cách nhiệt và đơn giá tham khảo.': 'Browse admin-approved materials with sustainability, durability, thermal comfort, and cost metrics.',
    'Tất cả nhóm vật liệu': 'All categories',
    'Gạch & Đá': 'Brick & Stone',
    'Gỗ & Tre': 'Wood & Bamboo',
    'Kết cấu & Mặt đứng': 'Structure & Facade',
    'Kính & Kim loại': 'Glass & Metal',
    'Bền vững': 'Sustainability',
    'Độ bền kết cấu': 'Durability',
    'Cách nhiệt': 'Thermal Comfort',
    'Không tìm thấy công trình phù hợp': 'No matching projects found',
    'Không tìm thấy vật liệu': 'No matching materials found',
    'Không tìm thấy vật liệu nào.': 'No materials found.',
    'Thử thay đổi từ khóa hoặc bộ lọc loại hình / ngân sách.': 'Try changing your search query or filters.',
    'Thử chọn lại nhóm vật liệu hoặc mức ngân sách khác.': 'Try selecting another category or budget tier.',
    '· BẤM ĐIỂM ĐỎ ĐỂ XEM CHÚ THÍCH': '· CLICK RED PINS FOR NOTES',
    '· BẤM ĐIỂM NHẤN ĐỂ XEM PHÂN TÍCH': '· CLICK PINS FOR ANALYSIS',

    // --- Student Pages ---
    'Xin chào': 'Welcome',
    'Theo dõi tiến độ học bài nguyên lý, ý tưởng concept và kết quả chấm đồ án.': 'Track your lessons, saved concepts, and graded submissions.',
    '+ Phác thảo Concept mới': '+ New Concept',
    'Làm bài tập': 'Assignments',
    'Bài giảng đang mở': 'Published Lessons',
    'Nguyên lý & vi khí hậu': 'Principles & climate',
    'Concept đã lưu': 'Saved Concepts',
    'Trong Concept Studio': 'In Concept Studio',
    'Đồ án đã nộp': 'Submitted Projects',
    'Điểm trung bình': 'Average Score',
    'Thang điểm 10': 'Out of 10',
    'Bài tập & Đồ án gần đây': 'Recent Assignments',
    'Xem tất cả →': 'View all →',
    'Mã': 'Code',
    'Tên đồ án': 'Project Title',
    'Trạng thái': 'Status',
    'Điểm': 'Score',
    'Tiến độ học phần': 'Course Progress',
    'Ghi chú công trình mẫu': 'Case-Study Notes',
    'Bài tập thiết kế': 'Design Assignments',
    'Khám phá gallery & ghi chú': 'Explore gallery & notes',
    'Bạn chưa nộp đồ án nào.': 'You have not submitted any project yet.',
    'Bài giảng Nguyên lý Thiết kế': 'Design Principles Lessons',
    'Chọn bài học ở cột trái và bật/tắt các lớp sơ đồ để hiểu nguyên lý trực quan.': 'Pick a lesson on the left and toggle diagram layers to explore the concept visually.',
    'Áp dụng vào Concept Studio →': 'Apply in Concept Studio →',
    'Danh sách bài giảng': 'Lesson List',
    'Chưa có bài giảng': 'No lessons yet',
    'Giảng viên chưa xuất bản bài giảng nào.': 'No lessons have been published yet.',
    'Ẩn lớp trục phân tích': 'Hide analysis overlay',
    'Hiện lớp trục phân tích': 'Show analysis overlay',
    'Điểm cốt lõi cần nhớ': 'Key Takeaways',
    'CÔNG TRÌNH MINH HỌA': 'CASE STUDY',
    'Mở phân tích công trình →': 'Open case study →',
    'Gió mát vào': 'Cool air in',
    'Khí nóng thoát ↑': 'Hot air out ↑',
    'Cửa thoát': 'Exhaust',
    'Gallery Công trình & Điểm nhấn': 'Project Gallery & Hotspots',
    'Gallery Công trình & Ghi chú': 'Project Gallery & Notes',
    'Phân tích phối cảnh, bấm các điểm ghim kỹ thuật và lưu ghi chú cá nhân cho đồ án.': 'Inspect world architecture, click technical hotspots, and save personal notes.',
    'Không có công trình phù hợp': 'No matching projects',
    'Hãy thử từ khóa khác.': 'Try another keyword.',
    'Phân tích & Ghi chú →': 'Inspect & Notes →',
    'Chưa có ghi chú nào cho công trình này.': 'No notes saved for this project yet.',
    'Lưu ghi chú': 'Save Note',
    'Concept Studio theo từng bước': 'Step-by-Step Concept Studio',
    'Phác thảo ý tưởng trên lưới kiến trúc, chọn vật liệu phù hợp khí hậu – ngân sách và lưu bản nháp.': 'Sketch ideas on a drafting grid, pick climate/budget materials, and save drafts.',
    '+ Concept mới': '+ New Concept',
    '✦ Gợi ý AI nhanh': '✦ Quick AI Tip',
    'Lưu Concept': 'Save Concept',
    'Bước 1': 'Step 1',
    'Bước 2': 'Step 2',
    'Bước 3': 'Step 3',
    'Bước 4': 'Step 4',
    'Bối cảnh & Đề bài': 'Site & Brief',
    'Phác thảo khối': 'Massing Sketch',
    'Chọn vật liệu': 'Select Materials',
    'Thuyết minh & Lưu': 'Notes & Save',
    '✎ Bút phác': '✎ Pen',
    '╱ Đường thẳng': '╱ Line',
    '▭ Hình khối': '▭ Rect',
    '⌫ Tẩy': '⌫ Eraser',
    'Xóa nét vẽ': 'Clear Canvas',
    'Blueprint': 'Blueprint',
    'Terracotta': 'Terracotta',
    'Mực đen': 'Black Ink',
    'Gỗ/Tre': 'Wood/Bamboo',
    'Concept đã lưu của tôi': 'My Saved Concepts',
    'Tên Concept': 'Concept Title',
    'Ngân sách': 'Budget',
    'Bước': 'Step',
    'Cập nhật': 'Updated',
    'Thao tác': 'Actions',
    'Chưa có concept nào được lưu.': 'No concepts saved yet.',
    'Mở': 'Open',
    'Thông tin Concept': 'Concept Details',
    'Tên ý tưởng thiết kế': 'Concept Name',
    'Bối cảnh khu đất & khí hậu': 'Site Context & Climate',
    'Mức ngân sách dự kiến': 'Estimated Budget Tier',
    'Thấp (ưu tiên vật liệu địa phương)': 'Low (local materials preferred)',
    'Vật liệu đề xuất': 'Proposed Materials',
    'Thuyết minh ý tưởng': 'Concept Narrative',
    'Bài tập Thiết kế & Phản hồi': 'Design Assignments & Feedback',
    'Xem đề bài, tiêu chí chấm (rubric), nộp hoặc cập nhật đồ án và theo dõi điểm từ giảng viên.': 'Review briefs, rubrics, submit or update projects, and view instructor feedback.',
    'Tiêu chí đánh giá': 'Grading Rubric',
    'Đang chờ giảng viên đánh giá.': 'Waiting for instructor review.',
    'Bạn chưa nộp bài tập này.': 'You have not submitted this assignment yet.',
    'Chưa có bài nộp': 'Not submitted',
    'Nộp đồ án': 'Submit Project',
    'Cập nhật bài nộp': 'Update Submission',
    'Tên phương án / đồ án': 'Proposal / Project Title',
    'Vật liệu sử dụng (cách nhau bằng dấu phẩy)': 'Materials used (comma-separated)',
    'Thuyết minh phương án': 'Proposal Summary',
    'Hủy': 'Cancel',
    'Gửi đồ án': 'Submit Project',
    'Không có nhận xét thêm.': 'No additional comments.',

    // --- Teacher Pages ---
    'Quản lý bài giảng nguyên lý, hồ sơ công trình mẫu, bài tập thiết kế và phản hồi sinh viên.': 'Manage principle lessons, project case studies, assignments, and student feedback.',
    '+ Dựng bài giảng': '+ New Lesson',
    'Chấm đồ án ngay': 'Grade Now',
    'Bài giảng': 'Lessons',
    'Trong hồ sơ giảng dạy': 'In teaching library',
    'Bài tập đang mở': 'Open Assignments',
    'Có tiêu chí rubric': 'With grading rubrics',
    'Đồ án chờ chấm': 'Pending Reviews',
    'Cần phản hồi sớm': 'Need timely feedback',
    'Đồ án mới nộp cần đánh giá': 'Submissions Awaiting Review',
    'Mở trang chấm bài →': 'Open review page →',
    'Phương án': 'Proposal',
    'Ngày nộp': 'Submitted',
    'Chấm ngay': 'Grade',
    'Xem lại': 'Review',
    'Quản lý Bài giảng Nguyên lý': 'Manage Principle Lessons',
    'Tạo, chỉnh sửa, xuất bản hoặc xóa các bài giảng lý thuyết và liên kết công trình minh họa.': 'Create, edit, publish, or delete theory lessons and linked case studies.',
    '+ Thêm bài giảng': '+ Add Lesson',
    'Tất cả trạng thái': 'All statuses',
    'Tiêu đề bài giảng': 'Lesson Title',
    'Chủ đề': 'Topic',
    'Thời lượng': 'Duration',
    'Sửa': 'Edit',
    'Xóa': 'Delete',
    'Không tìm thấy bài giảng phù hợp.': 'No matching lessons found.',
    'Thêm bài giảng mới': 'Add New Lesson',
    'Chỉnh sửa bài giảng': 'Edit Lesson',
    'Mã bài giảng': 'Lesson Code',
    'Tiêu đề': 'Title',
    'Mức độ': 'Level',
    'Cơ bản': 'Beginner',
    'Trung cấp': 'Intermediate',
    'Nâng cao': 'Advanced',
    'Sơ đồ minh họa': 'Diagram Type',
    'Tỷ lệ vàng (φ)': 'Golden Ratio (φ)',
    'Thông gió xuyên phòng': 'Cross Ventilation',
    'Lưới kết cấu': 'Structural Grid',
    'Tóm tắt nội dung': 'Summary',
    'Ý chính (mỗi dòng 1 ý)': 'Key Points (one per line)',
    'Lưu bài giảng': 'Save Lesson',
    'Quản lý Hồ sơ Công trình mẫu': 'Manage Project Case Studies',
    'Bổ sung và chỉnh sửa hồ sơ công trình, phối cảnh minh họa và thông số khí hậu – ngân sách.': 'Add and edit project profiles, photos, and climate/budget specs.',
    '+ Thêm công trình mẫu': '+ Add Project',
    'Hình': 'Photo',
    'Mã & Tên công trình': 'Code & Project Name',
    'Loại hình': 'Type',
    'Khí hậu / Ngân sách': 'Climate / Budget',
    'Chưa có công trình nào.': 'No projects yet.',
    'Thêm công trình mẫu': 'Add Project',
    'Chỉnh sửa công trình': 'Edit Project',
    'Mã công trình': 'Project Code',
    'Năm hoàn thành': 'Year Completed',
    'Tên công trình': 'Project Name',
    'Kiến trúc sư / Studio': 'Architect / Studio',
    'Địa điểm': 'Location',
    'Diện tích': 'Area',
    'Mẫu phối cảnh minh họa': 'Photo Template',
    'Khối Console vươn nhịp': 'Cantilever (Fallingwater)',
    'Nhà sân trong': 'Courtyard (Alhambra)',
    'Pavilion mái vòm tre': 'Shell Roof (Sydney Opera)',
    'Tháp văn phòng': 'Tower (Bosco Verticale)',
    'Bảo tàng giật cấp': 'Museum (Guggenheim Bilbao)',
    'Bảng màu': 'Color Tone',
    'Bê tông xám': 'Concrete Grey',
    'Tre ấm': 'Warm Bamboo',
    'Mô tả chuyên môn': 'Architectural Description',
    'Lưu công trình': 'Save Project',
    'Tạo bài tập thiết kế & Rubric': 'Build Assignments & Rubrics',
    'Xây dựng đề bài đồ án nhanh kèm tiêu chí chấm điểm minh bạch cho sinh viên.': 'Create assignment briefs with transparent grading rubrics.',
    '+ Tạo bài tập mới': '+ New Assignment',
    'Rubric đánh giá': 'Grading Rubric',
    'Chấm bài': 'Review',
    'Chỉnh sửa bài tập': 'Edit Assignment',
    'Mã bài tập': 'Assignment Code',
    'Hạn nộp': 'Deadline',
    'Tên bài tập': 'Assignment Title',
    'Thang điểm': 'Max Score',
    'Yêu cầu đề bài': 'Assignment Brief',
    'Tiêu chí Rubric (mỗi dòng:': 'Rubric criteria (one per line:',
    'Tên tiêu chí | %': 'Criterion Name | %',
    'Lưu bài tập': 'Save Assignment',
    'Chấm đồ án Sinh viên': 'Review & Grade Submissions',
    'Xem thuyết minh, đối chiếu rubric, nhập điểm và trả phản hồi sớm cho từng đồ án.': 'Read summaries, check rubrics, assign scores, and return feedback.',
    'Danh sách bài nộp': 'Submissions',
    'Chọn một bài nộp': 'Select a submission',
    'Chọn đồ án ở danh sách bên trái để xem chi tiết và chấm điểm.': 'Choose a submission on the left to review and grade.',
    'Đồ án': 'Assignment',
    'Sinh viên:': 'Student:',
    'Ngày nộp:': 'Submitted:',
    'Thuyết minh của sinh viên': 'Student Summary',
    'Không ghi chú vật liệu': 'No materials noted',
    'Điểm số (0–10)': 'Score (0–10)',
    'Kết quả đánh giá': 'Review Status',
    'Phản hồi chuyên môn': 'Professional Feedback',
    'Phản hồi sẽ gửi thông báo trực tiếp tới sinh viên.': 'Feedback notifies the student directly.',
    'Lưu điểm & Trả phản hồi': 'Save Grade & Feedback',

    // --- Admin Pages ---
    'Bảng điều khiển Quản trị': 'Admin Dashboard',
    'Theo dõi tổng thể người dùng, thư viện vật liệu, công trình mẫu và trạng thái duyệt.': 'Monitor users, materials, project case studies, and approval queues.',
    'Duyệt vật liệu': 'Approve Materials',
    'Tổng tài khoản': 'Total Accounts',
    'Vật liệu chờ duyệt': 'Pending Materials',
    'Cần kiểm định': 'Needs verification',
    'Trong học kỳ hiện tại': 'This semester',
    'Hàng đợi duyệt công trình mẫu': 'Project Approval Queue',
    'Duyệt': 'Approve',
    'Từ chối': 'Reject',
    'Phân bố vai trò': 'Role Distribution',
    'Quản lý Tài khoản Người dùng': 'User Account Management',
    'Thêm, sửa, khóa/mở khóa hoặc xóa tài khoản sinh viên, giảng viên và quản trị viên.': 'Add, edit, lock/unlock, or delete student, teacher, and admin accounts.',
    '+ Thêm tài khoản': '+ Add Account',
    'Tất cả vai trò': 'All roles',
    'Người dùng': 'User',
    'Không tìm thấy tài khoản nào.': 'No accounts found.',
    'Khóa': 'Lock',
    'Thêm tài khoản': 'Add Account',
    'Thêm tài khoản mới': 'Add New Account',
    'Chỉnh sửa tài khoản': 'Edit Account',
    'Mật khẩu (mặc định: 123)': 'Password (default: 123)',
    'Lưu tài khoản': 'Save Account',
    'Quản lý & Duyệt Vật liệu': 'Material Management & Approval',
    'Thêm, sửa, xóa, duyệt hoặc từ chối vật liệu trước khi hiển thị công khai trên hệ thống.': 'Add, edit, delete, approve, or reject materials before publishing.',
    '+ Thêm vật liệu': '+ Add Material',
    'Mẫu': 'Sample',
    'Mã & Tên vật liệu': 'Code & Material Name',
    'Đơn giá': 'Unit Cost',
    'Thêm vật liệu mới': 'Add New Material',
    'Chỉnh sửa vật liệu': 'Edit Material',
    'Mã vật liệu': 'Material Code',
    'Tên vật liệu': 'Material Name',
    'Nhóm vật liệu': 'Category',
    'Khí hậu phù hợp': 'Suitable Climate',
    'Mức ngân sách': 'Budget Tier',
    'Đơn giá tham khảo': 'Estimated Cost',
    'Họa tiết mẫu': 'Sample Texture',
    'Gạch xây': 'Masonry Block',
    'Bông gió': 'Terracotta Brick',
    'Gỗ / Tre': 'Wood / Bamboo',
    'Bê tông': 'Concrete',
    'Kính': 'Glass',
    'Màu đại diện': 'Accent Color',
    'Ghi chú kỹ thuật': 'Technical Notes',
    'Lưu vật liệu': 'Save Material',

    // --- Seed Data (Users, Lessons, Projects, Materials, Assignments, Notifications) ---
    'Bộ môn Nguyên lý Kiến trúc': 'Dept. of Architectural Principles',
    'Phòng Đào tạo & Học liệu số': 'Academic Affairs & Digital Library',
    'Sinh viên năm 3 chuyên ngành Kiến trúc công trình, yêu thích kiến trúc nhiệt đới bền vững.': '3rd-year architecture student passionate about sustainable tropical design.',
    'Tập trung nghiên cứu kết cấu thép nhẹ và nhà ở xã hội.': 'Focused on lightweight steel structures and social housing.',
    'Quan tâm đến thiết kế nội thất tối giản.': 'Interested in minimalist interior design.',
    'Giảng viên hướng dẫn đồ án K1–K3, 12 năm kinh nghiệm thiết kế công trình công cộng.': 'Studio instructor with 12 years of experience in public architecture.',
    'Quản lý tài khoản, duyệt thư viện vật liệu và công trình mẫu.': 'Manages accounts, materials, and project library approvals.',
    'Thành viên mới của ArchStudio.': 'New member of ArchStudio.',

    'Tỷ lệ vàng & Nhịp điệu mặt đứng': 'Golden Ratio & Facade Rhythm',
    'Nguyên lý thiết kế': 'Design Principles',
    'Tìm hiểu cách ứng dụng dãy Fibonacci và tỷ lệ 1:1.618 trong phân chia mảng đặc – rỗng, cột và cửa sổ.': 'Learn how Fibonacci and the 1:1.618 ratio shape solid-to-void facade compositions.',
    'Tỷ lệ 1:1.618 giúp khối nhà tạo cảm giác cân đối tự nhiên.': 'The 1:1.618 ratio gives building volumes natural visual balance.',
    'Nhịp điệu lặp lại của lam chắn nắng tạo chiều sâu bóng đổ theo giờ.': 'Repeating louvers create dynamic shadow depth throughout the day.',
    'Kết hợp mảng đặc lớn với khe sáng hẹp tăng tương phản thị giác.': 'Pairing large solid masses with narrow light slits boosts visual contrast.',
    'Thông gió xuyên phòng & Vi khí hậu nhiệt đới': 'Cross Ventilation & Tropical Microclimate',
    'Vi khí hậu': 'Microclimate',
    'Nguyên lý áp suất gió, hiệu ứng ống khói và vai trò của khoảng thông tầng – sân trong tại Việt Nam.': 'Wind pressure, stack effect, and the role of atriums and courtyards in tropical climates.',
    'Đặt cửa gió vào ở hướng gió mát (Đông Nam) với tiết diện nhỏ hơn cửa thoát.': 'Place inlets toward prevailing cool breezes, smaller than exhaust openings.',
    'Sân trong kết hợp mặt nước giúp giảm nhiệt độ không khí 2–3°C.': 'Courtyards with water features lower ambient air temperature by 2–3°C.',
    'Mái dốc vươn rộng che bức xạ mặt trời trực tiếp hướng Tây.': 'Deep overhanging pitched roofs shield walls from harsh western sun.',
    'Tổ chức mặt bằng theo trục & Lưới kết cấu': 'Axial Floor Planning & Structural Grid',
    'Không gian & Kết cấu': 'Space & Structure',
    'Cách thiết lập lưới cột hợp lý (3.6m – 7.2m) để tối ưu không gian sử dụng và chi phí kết cấu.': 'How to lay out column grids (3.6m–7.2m) to optimize usable space and structural cost.',
    'Mọi không gian chính nên neo theo một trục dẫn thị giác rõ ràng.': 'Anchor primary spaces along a clear visual axis.',
    'Nhịp cột phổ thông cho nhà ở bê tông cốt thép: 4.5m – 6.0m.': 'Typical RC residential column span: 4.5m–6.0m.',
    'Phân tách vùng động (khách, bếp) và vùng tĩnh (ngủ, làm việc).': 'Separate active zones (living, kitchen) from quiet zones (bedrooms, study).',
    'Ánh sáng kiến trúc': 'Architectural Lighting',
    'Ánh sáng tự nhiên trong bảo tàng & không gian lớn': 'Natural Daylight in Museums & Large Halls',
    'Khai thác giếng trời răng cưa (sawtooth) và ánh sáng khuếch tán tránh chói lóa cho tác phẩm trưng bày.': 'Use sawtooth skylights and diffused northern light to prevent glare on artworks.',
    'Ưu tiên lấy sáng từ hướng Bắc ở Bắc bán cầu để ánh sáng ổn định.': 'Prioritize north-facing daylight in the northern hemisphere for consistent illumination.',
    'Dùng tấm chắn khuếch tán giảm tia UV gây hại hiện vật.': 'Use diffusers to cut harmful UV radiation on exhibits.',

    'Fallingwater (Nhà trên thác)': 'Fallingwater',
    'Pennsylvania, Hoa Kỳ': 'Pennsylvania, USA',
    'Ôn đới rừng núi': 'Temperate Forest',
    'Kiệt tác kiến trúc hữu cơ nổi tiếng với các khối bê tông vươn console ngoạn mục trực tiếp qua thác nước Bear Run.': 'Organic architecture masterpiece with dramatic concrete terraces cantilevered over Bear Run waterfall.',
    'Khối Console vươn trên thác': 'Cantilevered Terraces',
    'Tạo cảm giác công trình hòa vào thiên nhiên và thác nước bên dưới.': 'Merges the dwelling seamlessly into the forest and waterfall below.',
    'Thác nước Bear Run': 'Bear Run Waterfall',
    'Âm thanh và hơi nước mang lại trải nghiệm vi khí hậu độc đáo.': 'Moving water creates a unique cooling microclimate and acoustic atmosphere.',
    'Tháp đá địa phương': 'Local Sandstone Core',
    'Đóng vai trò neo giữ và cân bằng trọng lực cho các ban công vươn dài.': 'Anchors and counterbalances the sweeping cantilevered concrete trays.',

    'Quần thể Cung điện Alhambra': 'Alhambra Palace Complex',
    'Triều đại Nasrid': 'Nasrid Dynasty',
    'Granada, Tây Ban Nha': 'Granada, Spain',
    'Địa Trung Hải khô nóng': 'Mediterranean',
    'Biểu tượng kiến trúc đất nung – sân trong nổi bật với hệ thống dẫn nước làm mát tự nhiên và nghệ thuật lọc ánh sáng tinh xảo.': 'Iconic terracotta and courtyard architecture featuring passive water cooling and intricate light filtering.',
    'Khối tường đất nung đỏ': 'Red Terracotta Walls',
    'Vật liệu địa phương giữ nhiệt ổn định giữa ngày nắng và đêm lạnh.': 'Local rammed earth stabilizes indoor temperatures between hot days and cool nights.',
    'Bố cục sân trong & hành lang': 'Courtyard & Arcade Layout',
    'Tạo bóng râm liên tục và dẫn gió mát khắp quần thể.': 'Provides continuous shade and channels cool breezes throughout.',
    'Vị trí cao nguyên đón gió': 'Elevated Ridge Site',
    'Tối ưu tầm nhìn cảnh quan dãy Sierra Nevada.': 'Maximizes panoramic views of the Sierra Nevada mountains.',

    'Nhà hát Opera Sydney': 'Sydney Opera House',
    'Sydney, Úc': 'Sydney, Australia',
    'Cận nhiệt đới ven biển': 'Coastal Subtropical',
    'Công trình biểu tượng toàn cầu với hệ mái vỏ sò bê tông tiền chế phủ hơn 1 triệu viên gạch men bóng phản chiếu ánh sáng vịnh cảng.': 'Global icon with precast concrete sail shells clad in over 1 million glazed tiles reflecting harbor light.',
    'Hệ mái vỏ sò tiền chế': 'Precast Shell Roofs',
    'Tất cả vỏ cong được trích xuất từ cùng một mặt cầu để chuẩn hóa thi công.': 'All curved sails derive from a single sphere geometry for standardized precasting.',
    'Khối đế đá granite': 'Granite Podium',
    'Chịu tác động trực tiếp của hơi mặn biển và nâng cao không gian sảnh đón.': 'Resists coastal salt spray and elevates the grand foyer.',

    'Tháp Rừng Đứng Bosco Verticale': 'Bosco Verticale Towers',
    'Milan, Ý': 'Milan, Italy',
    'Ôn đới ẩm đô thị': 'Urban Temperate',
    'Hai tòa tháp chung cư – văn phòng tích hợp hơn 900 cây xanh lớn trên ban công giúp lọc bụi mịn, giảm tiếng ồn và hạ nhiệt mùa hè.': 'Twin residential towers housing 900+ trees on balconies to filter air, buffer noise, and cool summer heat.',
    'Mặt đứng sinh học': 'Living Green Facade',
    'Cây xanh thay đổi sắc độ theo 4 mùa, che nắng tự nhiên cho từng căn hộ.': 'Foliage shifts color across four seasons, naturally shading apartments.',
    'Ban công bê tông gia cường': 'Reinforced Concrete Balconies',
    'Chịu tải trọng đất, cây lớn và lực gió ở độ cao trên 100m.': 'Engineered to carry soil, mature trees, and wind loads above 100m.',

    'Bảo tàng Guggenheim Bilbao': 'Guggenheim Museum Bilbao',
    'Bilbao, Tây Ban Nha': 'Bilbao, Spain',
    'Ôn đới hải dương': 'Oceanic Temperate',
    'Tuyệt tác kiến trúc giải cấu trúc với lớp vỏ titan uốn lượn như cánh buồm, phản chiếu sắc trời và dòng sông Nervión.': 'Deconstructivist landmark clad in shimmering titanium curves reflecting the sky and Nervión River.',
    'Lớp vỏ titan uốn lượn': 'Curved Titanium Skin',
    'Mỏng nhưng bền vững hàng trăm năm trước khí hậu ẩm vùng ven biển.': 'Ultra-thin yet resilient for centuries against humid coastal air.',
    'Vách kính sảnh thông tầng': 'Atrium Glass Curtain Wall',
    'Dẫn ánh sáng khuếch tán mềm mại vào không gian triển lãm.': 'Draws soft diffused daylight deep into the exhibition atrium.',

    'Gạch bông gió đất nung': 'Terracotta Breeze Brick',
    'Nhiệt đới': 'Tropical',
    'Phù hợp mặt tiền hướng Tây/Đông, thông gió tự nhiên tốt và tạo bóng đổ nghệ thuật.': 'Ideal for east/west facades, offering natural airflow and poetic shadow patterns.',
    'Bê tông trần kiến trúc': 'Exposed Architectural Concrete',
    'Bê tông trần': 'Exposed Concrete',
    'Đa khí hậu': 'Multi-climate',
    'Ít bảo trì, bề mặt trung tính hiện đại; cần tính kỹ lớp cách nhiệt bên trong.': 'Low maintenance, neutral modern finish; requires proper internal insulation.',
    'Tre tầm vông xử lý sinh học': 'Treated Structural Bamboo',
    'Nhiệt đới ẩm': 'Humid Tropical',
    'Vật liệu tái tạo nhanh, nhẹ, chịu kéo tốt. Nên thiết kế mái vươn tránh mưa trực tiếp.': 'Fast-renewing, lightweight, high tensile strength. Pair with deep roof overhangs.',
    'Kính hộp Low-E 2 lớp': 'Double-Glazed Low-E Glass',
    'Kính Low-E': 'Low-E Glass',
    'Nắng nóng': 'Hot & Sunny',
    'Giảm 60% bức xạ nhiệt so với kính thường, phù hợp văn phòng và nhà phố kính.': 'Cuts solar heat gain by 60% compared to standard glass.',
    'Gỗ tếch biến tính ngoài trời': 'Thermally Modified Teak',
    'Ven biển': 'Coastal',
    'Chống ẩm mặn tốt, thích hợp làm lam chắn nắng và sàn hiên resort.': 'Salt- and moisture-resistant; ideal for exterior louvers and decks.',
    'Gạch xây không nung bê tông nhẹ': 'Lightweight Concrete Block',
    'Cần bổ sung chứng chỉ chống thấm tường ngoài trước khi duyệt đưa vào thư viện chính.': 'Needs exterior waterproofing certificate before approval.',
    'Đá tự nhiên địa phương': 'Local Natural Stone',
    'Đá cẩm thạch': 'Marble',
    'Gỗ tuyết tùng': 'Cedar Wood',
    'Gạch men trắng tự làm sạch': 'Self-Cleaning White Tiles',
    'Hệ bồn cây thép chịu lực': 'Steel Planter System',
    'Tấm titan mỏng 0.38mm': '0.38mm Titanium Panels',
    'Đá vôi Tây Ban Nha': 'Spanish Limestone',

    'Phác thảo Concept Nhà ở nhiệt đới 120m²': 'Tropical House Concept Sketch (120m²)',
    'Thiết kế ý tưởng mặt bằng sơ bộ và phối cảnh mặt đứng chính cho lô đất 6x20m hướng Tây Nam, ưu tiên thông gió tự nhiên và 3 vật liệu địa phương.': 'Draft a schematic plan and front elevation for a 6×20m southwest lot prioritizing natural ventilation and 3 local materials.',
    'Ý tưởng & concept rõ ràng': 'Clear concept & idea',
    'Giải pháp thông gió & vi khí hậu': 'Ventilation & microclimate',
    'Lựa chọn vật liệu phù hợp ngân sách': 'Budget-aligned materials',
    'Trình bày phác thảo & thuyết minh': 'Sketch & narrative clarity',
    'Phân tích tỷ lệ mặt đứng 1 công trình tiêu biểu': 'Facade Proportion Analysis of an Iconic Work',
    'Chọn 1 công trình trong Thư viện ArchStudio, kẻ trục tỷ lệ vàng và chỉ ra nhịp điệu mảng đặc – rỗng cùng giải pháp chắn nắng.': 'Pick one project from ArchStudio, overlay Golden Ratio axes, and explain solid-void rhythm and shading.',
    'Độ chính xác phân tích tỷ lệ': 'Proportion analysis accuracy',
    'Nhận xét vật liệu & ánh sáng': 'Material & lighting critique',
    'Ghi chú trực quan rõ ràng': 'Clear visual annotations',
    'Nhà Vườn Gió Xuyên': 'Cross-Breeze Courtyard House',
    'Bố trí giếng trời giữa nhà kết hợp tường gạch thông gió hướng Tây Nam giúp hạ nhiệt 3°C vào buổi chiều.': 'Central atrium paired with southwest breeze-block wall reduces afternoon heat by 3°C.',
    'Phân tích Biệt thự Vươn Nhịp Sông Hàn': 'Fallingwater Proportion Study',
    'Áp dụng lưới tỷ lệ 1:1.6 cho khối console tầng hai và tỷ lệ 1:2.4 cho mảng kính chính.': 'Applied a 1:1.6 ratio grid to the cantilevered volume and 1:2.4 to main glazing.',
    'Phân tích trục tỷ lệ tốt, hình minh họa sạch. Nên bổ sung thêm đánh giá hướng nắng buổi chiều ở mặt bên.': 'Strong axis analysis and clean visuals. Add afternoon solar study for the side elevation.',
    'Nhà Ống Hai Mái Lệch': 'Split-Roof Townhouse',
    'Tách mái thành hai cao độ để tạo khe thoát khí nóng ở đỉnh mái.': 'Split the roof into two heights to release hot air at the ridge.',
    'Ý tưởng khe mái tốt nhưng chưa thể hiện hướng gió và mặt cắt chi tiết. Vui lòng bổ sung và nộp lại.': 'Good clerestory idea, but missing wind arrows and detailed section. Please revise and resubmit.',
    'Trạm dừng xe đạp công viên tre': 'Bamboo Park Bike Pavilion',
    'Công viên ven sông, đất bằng, nhiều nắng buổi chiều': 'Riverside park, flat terrain, strong afternoon sun',
    'Mái vòm 2 cánh mở đón gió sông, tích hợp ghế nghỉ dài 6m.': 'Twin curved roofs capture river breeze with an integrated 6m bench.',
    'Ghi nhớ: độ vươn console 4.8m cần tính kỹ độ võng và đối trọng phía sau.': 'Note: 4.8m cantilever requires deflection check and rear counterweight.',

    'Đã chấm bài BT-02': 'BT-02 Graded',
    'ThS. Phạm Đức Thịnh đã trả điểm 8.8/10 cho bài phân tích tỷ lệ mặt đứng.': 'Mr. Pham Duc Thinh graded your facade proportion analysis: 8.8/10.',
    'Bài tập mới mở nộp': 'New Assignment Open',
    'BT-01: Phác thảo Concept Nhà ở nhiệt đới 120m² — hạn 30/12/2026.': 'BT-01: Tropical House Concept Sketch (120m²) — due Dec 30, 2026.',
    'Có 1 đồ án mới cần chấm': '1 new submission to grade',
    'Nguyễn Minh An vừa nộp bài cho BT-01: Nhà Vườn Gió Xuyên.': 'Nguyen Minh An submitted BT-01: Cross-Breeze Courtyard House.',
    'Vật liệu chờ duyệt': 'Material Pending Approval',
    'Gỗ tếch biến tính ngoài trời (VL-05) đang chờ xét duyệt.': 'Thermally Modified Teak (VL-05) is awaiting review.',
    'Cập nhật thư viện học kỳ mới': 'New Semester Library Update',
    'ArchStudio đã bổ sung 5 công trình tiêu biểu kèm điểm nhấn phân tích.': 'ArchStudio added 5 world-famous buildings with annotated hotspots.',
    'Vừa xong': 'Just now',
    'Đang tải dữ liệu...': 'Loading data...',
    'Vui lòng chờ trong giây lát.': 'Please wait a moment.',

    // --- Placeholders & Hints ---
    'Tìm theo tên công trình, địa điểm, kiến trúc sư...': 'Search by project, location, architect...',
    'Tìm theo tên vật liệu, khí hậu, ghi chú...': 'Search by material, climate, notes...',
    'Tìm công trình, khí hậu, vật liệu...': 'Search projects, climate, materials...',
    'Tìm theo mã, tiêu đề, chủ đề...': 'Search by code, title, topic...',
    'Tìm tên công trình, địa điểm, KTS...': 'Search project, location, architect...',
    'Tìm theo tên, email, lớp/bộ môn...': 'Search by name, email, class...',
    'Tìm mã, tên vật liệu, khí hậu...': 'Search code, material, climate...',
    'Ghi lại ý tưởng tỷ lệ, vật liệu hoặc kết cấu...': 'Write notes on proportion, materials or structure...',
    'Ví dụ: Nhà Vườn Gió Xuyên': 'e.g. Cross-Breeze Courtyard House',
    'Ví dụ: Lê Gia Huy': 'e.g. Jordan Nguyen',
    'VD: Đất 6x20m hướng Tây Nam, nắng gắt...': 'e.g. 6x20m southwest lot, strong sun...',
    'VD: Nhà Vườn Gió Xuyên': 'e.g. Cross-Breeze Courtyard House',
    'Gạch bông gió, Tre tầm vông': 'Terracotta brick, Bamboo',
    'Trình bày giải pháp thông gió, ánh sáng và tổ chức không gian...': 'Describe ventilation, daylighting, and spatial layout...',
    'Mô tả ý tưởng không gian, hướng gió, ánh sáng và lý do chọn vật liệu...': 'Describe concept, wind direction, daylight, and material choices...',
    'Nhập các điểm cốt lõi...': 'Enter key takeaways...',
    'Nhận xét điểm mạnh, điểm cần cải thiện về tỷ lệ, hướng nắng, vật liệu...': 'Comment on strengths and areas to improve...',
    'Nhiệt đới ẩm': 'Humid Tropical',

    // --- Toasts & Confirms ---
    'Không tìm thấy tài khoản với email này.': 'No account found with this email.',
    'Tài khoản đã bị vô hiệu hóa. Liên hệ Quản trị viên.': 'Account is disabled. Please contact an Admin.',
    'Mật khẩu không chính xác.': 'Incorrect password.',
    'Email này đã được đăng ký.': 'This email is already registered.',
    'Vui lòng nhập họ tên và email hợp lệ.': 'Please enter a valid name and email.',
    'Mật khẩu tối thiểu 3 ký tự và phải trùng khớp.': 'Password must be at least 3 characters and match.',
    'Vui lòng nhập tên ý tưởng thiết kế trước khi lưu.': 'Please enter a concept title before saving.',
    'Đã lưu Concept vào Studio!': 'Concept saved to Studio!',
    'Đã tạo gợi ý phối cảnh & vật liệu!': 'AI tip generated!',
    'Đã cập nhật hồ sơ cá nhân!': 'Profile updated!',
    'Đã lưu cài đặt thành công!': 'Settings saved!',
    'Đã khôi phục dữ liệu mẫu gốc.': 'Seed data restored.',
    'Đã đánh dấu tất cả là đã đọc.': 'All notifications marked as read.',
    'Đã lưu ghi chú công trình!': 'Project note saved!',
    'Đã xóa ghi chú.': 'Note deleted.',
    'Đã cập nhật bài nộp thành công!': 'Submission updated!',
    'Đã nộp đồ án thành công!': 'Project submitted!',
    'Đã cập nhật bài giảng!': 'Lesson updated!',
    'Đã tạo bài giảng mới!': 'New lesson created!',
    'Đã xóa bài giảng.': 'Lesson deleted.',
    'Đã cập nhật hồ sơ công trình!': 'Project updated!',
    'Đã thêm công trình mẫu!': 'Project added!',
    'Đã xóa công trình.': 'Project deleted.',
    'Đã cập nhật bài tập!': 'Assignment updated!',
    'Đã tạo bài tập thiết kế mới!': 'Assignment created!',
    'Đã lưu điểm và gửi phản hồi cho sinh viên!': 'Grade and feedback saved!',
    'Đã duyệt công trình mẫu!': 'Project approved!',
    'Đã từ chối công trình.': 'Project rejected.',
    'Đã kích hoạt tài khoản.': 'Account activated.',
    'Đã vô hiệu hóa tài khoản.': 'Account disabled.',
    'Đã cập nhật tài khoản!': 'Account updated!',
    'Đã thêm tài khoản mới!': 'New account created!',
    'Đã xóa tài khoản.': 'Account deleted.',
    'Đã duyệt vật liệu hiển thị công khai!': 'Material approved for public library!',
    'Đã từ chối vật liệu.': 'Material rejected.',
    'Đã cập nhật vật liệu!': 'Material updated!',
    'Đã thêm vật liệu (trạng thái Đang chờ duyệt).': 'Material added (Pending approval).',
    'Đã xóa vật liệu.': 'Material deleted.',
    'Bạn có chắc muốn xóa bài giảng này?': 'Are you sure you want to delete this lesson?',
    'Xóa hồ sơ công trình này khỏi thư viện?': 'Delete this project from the library?',
    'Xóa tài khoản này?': 'Delete this account?',
    'Xóa vật liệu này khỏi thư viện?': 'Delete this material from the library?',
    'Khôi phục toàn bộ dữ liệu mẫu ban đầu (giữ nguyên phiên đăng nhập)?': 'Restore original seed data (keeping your current session)?',
    'Gợi ý AI (mô phỏng): Ưu tiên Tre tầm vông + Gạch bông gió đất nung, thiết kế sân trong nhỏ 3x3m để tiết kiệm điện làm mát.': 'AI Tip (simulated): Prioritize treated bamboo & terracotta breeze brick with a 3×3m courtyard to lower cooling energy.',
    'Gợi ý AI (mô phỏng): Kết hợp Gạch bông gió ở mặt hướng Tây và mái dốc thoát nước nhanh; bố trí hành lang thông gió chéo.': 'AI Tip (simulated): Pair terracotta breeze blocks on the west facade with a pitched roof and cross-ventilated corridor.',
    'Gợi ý AI (mô phỏng): Dùng khối Console vươn che nắng kết hợp Kính hộp Low-E và Bê tông trần để tạo thẩm mỹ hiện đại bền vững.': 'AI Tip (simulated): Use cantilevered overhangs with double-glazed Low-E glass and exposed concrete for a timeless, efficient form.',

    // --- Short table labels & helpers ---
    '320.000 đ/m²': '320,000 VND/m²',
    '950.000 đ/m²': '950,000 VND/m²',
    '480.000 đ/m²': '480,000 VND/m²',
    '1.650.000 đ/m²': '1,650,000 VND/m²',
    '1.280.000 đ/m²': '1,280,000 VND/m²',
    '260.000 đ/m²': '260,000 VND/m²',
    '450.000 đ/m²': '450,000 VND/m²',
    '500.000 đ/m²': '500,000 VND/m²',
    '45 phút': '45 min',
    '50 phút': '50 min',
    '55 phút': '55 min',
    '60 phút': '60 min',
    'Bật': 'On',
    'Tắt': 'Off',
    'Bảng điều khiển Sinh viên': 'Student Dashboard',
    'Chấm đồ án & Phản hồi': 'Review & Feedback',
    'Tổng quan Giảng viên': 'Teacher Dashboard',
    'Điểm nhấn mặt đứng': 'Facade Highlight',
    'Phân chia mảng đặc – rỗng theo nhịp điệu.': 'Rhythmic solid-to-void facade composition.',
    'Có bài nộp mới': 'New submission',
    'Lưới: Bật': 'Grid: On',
    'Lưới: Tắt': 'Grid: Off',
    'Nộp ngày': 'Submitted',
    'Chọn nút số': 'Click pin'
  };

  function getLang() {
    try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'vi'; }
    catch (e) { return 'vi'; }
  }

  function setLang(lang) {
    localStorage.setItem(KEY, lang === 'en' ? 'en' : 'vi');
    location.reload();
  }

  function toggleLang() {
    setLang(getLang() === 'en' ? 'vi' : 'en');
  }

  function norm(s) {
    return String(s).replace(/\s+/g, ' ').trim();
  }

  function translateText(raw) {
    if (!raw || getLang() !== 'en') return raw;
    const key = norm(raw);
    if (!key) return raw;

    if (VI_TO_EN[key]) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      return lead + VI_TO_EN[key] + trail;
    }

    // Dynamic regex rules
    let s = key;
    if (/^Vào Studio \((.+)\)$/.test(s)) {
      return raw.replace(key, s
        .replace('Vào Studio (', 'Open Studio (')
        .replace('Sinh viên', 'Student')
        .replace('Giảng viên', 'Teacher')
        .replace('Quản trị viên', 'Admin'));
    }
    s = s
      .replace(/^Xin chào,\s*/, 'Welcome, ')
      .replace(/^Cập nhật:\s*/, 'Updated: ')
      .replace(/^Tham gia:\s*/, 'Joined: ')
      .replace(/^Hạn nộp:\s*/, 'Due: ')
      .replace(/^Hạn:\s*/, 'Due: ')
      .replace(/^Nộp ngày\s+/, 'Submitted ')
      .replace(/^Lưới:\s*Bật$/, 'Grid: On')
      .replace(/^Lưới:\s*Tắt$/, 'Grid: Off')
      .replace(/^CHƯƠNG\s*(\d+)/, 'MODULE $1')
      .replace(/^(\d+)\s+đang chờ chấm$/, '$1 awaiting review')
      .replace(/^(\d+)\s+đã xuất bản$/, '$1 published')
      .replace(/^(\d+)\s+đang hoạt động$/, '$1 active')
      .replace(/^(\d+)\s+đang chờ$/, '$1 pending')
      .replace(/^(\d+)\s+chờ duyệt$/, '$1 pending')
      .replace(/^(\d+)\s+mục$/, '$1 items')
      .replace(/^(\d+)\s+bài đã nộp$/, '$1 submitted')
      .replace(/^(\d+)\s+phút$/, '$1 min')
      .replace(/^(\d+)\s+giờ trước$/, '$1h ago')
      .replace(/^(\d+)\s+ngày trước$/, '$1d ago')
      .replace(/^Ghi chú học tập cá nhân \((\d+)\)$/, 'Personal Study Notes ($1)')
      .replace(/^Đã mở concept "(.+)"\.$/, 'Opened concept "$1".')
      .replace(/^Đã trả điểm:\s*/, 'Graded: ')
      .replace(/^Có bài nộp mới$/, 'New submission')
      .replace(/vừa nộp đồ án/g, 'just submitted')
      .replace(/·\s*(\d+)\s*ghi chú/, '· $1 note(s)')
      .replace(/Chọn nút số\s*$/, 'Click pin')
      .replace(/^1–(\d+)$/, '1–$1');

    if (s !== key) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      return lead + s + trail;
    }

    // Handle trailing colon/pipe labels
    const stripped = key.replace(/\s*\*\s*$/, '').trim();
    if (VI_TO_EN[stripped]) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      return lead + key.replace(stripped, VI_TO_EN[stripped]) + trail;
    }

    return raw;
  }

  function applyToNode(root) {
    if (getLang() !== 'en' || !root) return;
    document.documentElement.lang = 'en';

    if (document.title) {
      const dt = translateText(document.title);
      if (dt !== document.title) document.title = dt;
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const tag = node.parentElement && node.parentElement.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const next = translateText(n.nodeValue);
      if (next !== n.nodeValue) n.nodeValue = next;
    });

    if (root.querySelectorAll) {
      root.querySelectorAll('[placeholder], [title], [aria-label]').forEach(el => {
        ['placeholder', 'title', 'aria-label'].forEach(attr => {
          const val = el.getAttribute(attr);
          if (val) {
            const next = translateText(val);
            if (next !== val) el.setAttribute(attr, next);
          }
        });
      });
    }
  }

  function apply() {
    applyToNode(document.body);
  }

  // Wrap confirm() so dialogs are translated in EN mode
  if (!window._archConfirmWrapped && typeof window.confirm === 'function') {
    window._archConfirmWrapped = true;
    const origConfirm = window.confirm.bind(window);
    window.confirm = function (msg) {
      return origConfirm(translateText(msg));
    };
  }

  let observerStarted = false;
  function startObserver() {
    if (observerStarted || getLang() !== 'en' || !window.MutationObserver) return;
    observerStarted = true;
    const obs = new MutationObserver(muts => {
      obs.disconnect();
      muts.forEach(m => {
        if (m.type === 'characterData') {
          const next = translateText(m.target.nodeValue);
          if (next !== m.target.nodeValue) m.target.nodeValue = next;
        }
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1) applyToNode(node);
          else if (node.nodeType === 3) {
            const next = translateText(node.nodeValue);
            if (next !== node.nodeValue) node.nodeValue = next;
          }
        });
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  return { getLang, setLang, toggleLang, translateText, apply, startObserver };
})();
