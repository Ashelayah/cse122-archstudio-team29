/* ==========================================================================
   ArchStudio — Seed Dataset (matches data/db.json for JSON Server compatibility)
   ========================================================================== */

window.ARCH_SEED = {
  users: [
    {
      id: 'u1',
      name: 'Nguyễn Minh An',
      email: 'sv@archstudio.edu.vn',
      password: '123',
      role: 'student',
      studentCode: '2251010012',
      className: 'KT-K67A',
      status: 'active',
      bio: 'Sinh viên năm 3 chuyên ngành Kiến trúc công trình, yêu thích kiến trúc nhiệt đới bền vững.',
      joinedAt: '2026-09-01'
    },
    {
      id: 'u2',
      name: 'Trần Hoàng Bảo',
      email: 'bao.th@archstudio.edu.vn',
      password: '123',
      role: 'student',
      studentCode: '2251010045',
      className: 'KT-K67A',
      status: 'active',
      bio: 'Tập trung nghiên cứu kết cấu thép nhẹ và nhà ở xã hội.',
      joinedAt: '2026-09-01'
    },
    {
      id: 'u3',
      name: 'Lê Thu Hà',
      email: 'ha.lt@archstudio.edu.vn',
      password: '123',
      role: 'student',
      studentCode: '2251010078',
      className: 'KT-K67B',
      status: 'inactive',
      bio: 'Quan tâm đến thiết kế nội thất tối giản.',
      joinedAt: '2026-09-03'
    },
    {
      id: 'u4',
      name: 'ThS. KTS Phạm Đức Thịnh',
      email: 'gv@archstudio.edu.vn',
      password: '123',
      role: 'teacher',
      department: 'Bộ môn Nguyên lý Kiến trúc',
      status: 'active',
      bio: 'Giảng viên hướng dẫn đồ án K1–K3, 12 năm kinh nghiệm thiết kế công trình công cộng.',
      joinedAt: '2024-02-15'
    },
    {
      id: 'u5',
      name: 'Quản trị viên Hệ thống',
      email: 'admin@archstudio.edu.vn',
      password: '123',
      role: 'admin',
      department: 'Phòng Đào tạo & Học liệu số',
      status: 'active',
      bio: 'Quản lý tài khoản, duyệt thư viện vật liệu và công trình mẫu.',
      joinedAt: '2024-01-10'
    }
  ],

  lessons: [
    {
      id: 'ls1',
      code: 'NL-01',
      title: 'Tỷ lệ vàng & Nhịp điệu mặt đứng',
      category: 'Nguyên lý thiết kế',
      duration: '45 phút',
      level: 'Cơ bản',
      status: 'published',
      updatedAt: '2026-12-10',
      summary: 'Tìm hiểu cách ứng dụng dãy Fibonacci và tỷ lệ 1:1.618 trong phân chia mảng đặc – rỗng, cột và cửa sổ.',
      diagramType: 'golden',
      keyPoints: [
        'Tỷ lệ 1:1.618 giúp khối nhà tạo cảm giác cân đối tự nhiên.',
        'Nhịp điệu lặp lại của lam chắn nắng tạo chiều sâu bóng đổ theo giờ.',
        'Kết hợp mảng đặc lớn với khe sáng hẹp tăng tương phản thị giác.'
      ],
      caseStudyId: 'p1'
    },
    {
      id: 'ls2',
      code: 'NL-02',
      title: 'Thông gió xuyên phòng & Vi khí hậu nhiệt đới',
      category: 'Vi khí hậu',
      duration: '60 phút',
      level: 'Trung cấp',
      status: 'published',
      updatedAt: '2026-12-14',
      summary: 'Nguyên lý áp suất gió, hiệu ứng ống khói và vai trò của khoảng thông tầng – sân trong tại Việt Nam.',
      diagramType: 'ventilation',
      keyPoints: [
        'Đặt cửa gió vào ở hướng gió mát (Đông Nam) với tiết diện nhỏ hơn cửa thoát.',
        'Sân trong kết hợp mặt nước giúp giảm nhiệt độ không khí 2–3°C.',
        'Mái dốc vươn rộng che bức xạ mặt trời trực tiếp hướng Tây.'
      ],
      caseStudyId: 'p2'
    },
    {
      id: 'ls3',
      code: 'NL-03',
      title: 'Tổ chức mặt bằng theo trục & Lưới kết cấu',
      category: 'Không gian & Kết cấu',
      duration: '50 phút',
      level: 'Cơ bản',
      status: 'published',
      updatedAt: '2026-12-18',
      summary: 'Cách thiết lập lưới cột hợp lý (3.6m – 7.2m) để tối ưu không gian sử dụng và chi phí kết cấu.',
      diagramType: 'grid',
      keyPoints: [
        'Mọi không gian chính nên neo theo một trục dẫn thị giác rõ ràng.',
        'Nhịp cột phổ thông cho nhà ở bê tông cốt thép: 4.5m – 6.0m.',
        'Phân tách vùng động (khách, bếp) và vùng tĩnh (ngủ, làm việc).'
      ],
      caseStudyId: 'p4'
    },
    {
      id: 'ls4',
      code: 'NL-04',
      title: 'Ánh sáng tự nhiên trong bảo tàng & không gian lớn',
      category: 'Ánh sáng kiến trúc',
      duration: '55 phút',
      level: 'Nâng cao',
      status: 'draft',
      updatedAt: '2026-12-20',
      summary: 'Khai thác giếng trời răng cưa (sawtooth) và ánh sáng khuếch tán tránh chói lóa cho tác phẩm trưng bày.',
      diagramType: 'grid',
      keyPoints: [
        'Ưu tiên lấy sáng từ hướng Bắc ở Bắc bán cầu để ánh sáng ổn định.',
        'Dùng tấm chắn khuếch tán giảm tia UV gây hại hiện vật.'
      ],
      caseStudyId: 'p5'
    }
  ],

  projects: [
    {
      id: 'p1',
      code: 'CT-001',
      title: 'Fallingwater (Nhà trên thác)',
      architect: 'Frank Lloyd Wright',
      year: 1939,
      location: 'Pennsylvania, Hoa Kỳ',
      type: 'Nhà ở',
      area: '495 m²',
      climate: 'Ôn đới rừng núi',
      budget: 'Cao',
      artType: 'cantilever',
      palette: 'terracotta',
      status: 'approved',
      description: 'Kiệt tác kiến trúc hữu cơ nổi tiếng với các khối bê tông vươn console ngoạn mục trực tiếp qua thác nước Bear Run.',
      materials: ['Bê tông trần kiến trúc', 'Đá tự nhiên địa phương', 'Kính hộp Low-E 2 lớp'],
      hotspots: [
        { x: 46, y: 40, title: 'Khối Console vươn trên thác', note: 'Tạo cảm giác công trình hòa vào thiên nhiên và thác nước bên dưới.' },
        { x: 58, y: 66, title: 'Thác nước Bear Run', note: 'Âm thanh và hơi nước mang lại trải nghiệm vi khí hậu độc đáo.' },
        { x: 26, y: 50, title: 'Tháp đá địa phương', note: 'Đóng vai trò neo giữ và cân bằng trọng lực cho các ban công vươn dài.' }
      ]
    },
    {
      id: 'p2',
      code: 'CT-002',
      title: 'Quần thể Cung điện Alhambra',
      architect: 'Triều đại Nasrid',
      year: 1354,
      location: 'Granada, Tây Ban Nha',
      type: 'Công cộng',
      area: '142,000 m²',
      climate: 'Địa Trung Hải khô nóng',
      budget: 'Cao',
      artType: 'courtyard',
      palette: 'terracotta',
      status: 'approved',
      description: 'Biểu tượng kiến trúc đất nung – sân trong nổi bật với hệ thống dẫn nước làm mát tự nhiên và nghệ thuật lọc ánh sáng tinh xảo.',
      materials: ['Gạch bông gió đất nung', 'Đá cẩm thạch', 'Gỗ tuyết tùng'],
      hotspots: [
        { x: 48, y: 48, title: 'Khối tường đất nung đỏ', note: 'Vật liệu địa phương giữ nhiệt ổn định giữa ngày nắng và đêm lạnh.' },
        { x: 28, y: 58, title: 'Bố cục sân trong & hành lang', note: 'Tạo bóng râm liên tục và dẫn gió mát khắp quần thể.' },
        { x: 65, y: 36, title: 'Vị trí cao nguyên đón gió', note: 'Tối ưu tầm nhìn cảnh quan dãy Sierra Nevada.' }
      ]
    },
    {
      id: 'p3',
      code: 'CT-003',
      title: 'Nhà hát Opera Sydney',
      architect: 'Jørn Utzon',
      year: 1973,
      location: 'Sydney, Úc',
      type: 'Công cộng',
      area: '18,000 m²',
      climate: 'Cận nhiệt đới ven biển',
      budget: 'Cao',
      artType: 'pavilion',
      palette: 'bamboo',
      status: 'approved',
      description: 'Công trình biểu tượng toàn cầu với hệ mái vỏ sò bê tông tiền chế phủ hơn 1 triệu viên gạch men bóng phản chiếu ánh sáng vịnh cảng.',
      materials: ['Bê tông trần kiến trúc', 'Gạch men trắng tự làm sạch', 'Kính hộp Low-E 2 lớp'],
      hotspots: [
        { x: 52, y: 36, title: 'Hệ mái vỏ sò tiền chế', note: 'Tất cả vỏ cong được trích xuất từ cùng một mặt cầu để chuẩn hóa thi công.' },
        { x: 30, y: 66, title: 'Khối đế đá granite', note: 'Chịu tác động trực tiếp của hơi mặn biển và nâng cao không gian sảnh đón.' }
      ]
    },
    {
      id: 'p4',
      code: 'CT-004',
      title: 'Tháp Rừng Đứng Bosco Verticale',
      architect: 'Boeri Studio',
      year: 2014,
      location: 'Milan, Ý',
      type: 'Thương mại',
      area: '40,000 m²',
      climate: 'Ôn đới ẩm đô thị',
      budget: 'Cao',
      artType: 'tower',
      palette: 'blueprint',
      status: 'approved',
      description: 'Hai tòa tháp chung cư – văn phòng tích hợp hơn 900 cây xanh lớn trên ban công giúp lọc bụi mịn, giảm tiếng ồn và hạ nhiệt mùa hè.',
      materials: ['Bê tông trần kiến trúc', 'Kính hộp Low-E 2 lớp', 'Hệ bồn cây thép chịu lực'],
      hotspots: [
        { x: 45, y: 38, title: 'Mặt đứng sinh học', note: 'Cây xanh thay đổi sắc độ theo 4 mùa, che nắng tự nhiên cho từng căn hộ.' },
        { x: 60, y: 58, title: 'Ban công bê tông gia cường', note: 'Chịu tải trọng đất, cây lớn và lực gió ở độ cao trên 100m.' }
      ]
    },
    {
      id: 'p5',
      code: 'CT-005',
      title: 'Bảo tàng Guggenheim Bilbao',
      architect: 'Frank Gehry',
      year: 1997,
      location: 'Bilbao, Tây Ban Nha',
      type: 'Công cộng',
      area: '24,000 m²',
      climate: 'Ôn đới hải dương',
      budget: 'Cao',
      artType: 'museum',
      palette: 'concrete',
      status: 'pending',
      description: 'Tuyệt tác kiến trúc giải cấu trúc với lớp vỏ titan uốn lượn như cánh buồm, phản chiếu sắc trời và dòng sông Nervión.',
      materials: ['Tấm titan mỏng 0.38mm', 'Đá vôi Tây Ban Nha', 'Kính hộp Low-E 2 lớp'],
      hotspots: [
        { x: 40, y: 42, title: 'Lớp vỏ titan uốn lượn', note: 'Mỏng nhưng bền vững hàng trăm năm trước khí hậu ẩm vùng ven biển.' },
        { x: 62, y: 64, title: 'Vách kính sảnh thông tầng', note: 'Dẫn ánh sáng khuếch tán mềm mại vào không gian triển lãm.' }
      ]
    }
  ],

  materials: [
    {
      id: 'm1',
      code: 'VL-01',
      name: 'Gạch bông gió đất nung',
      category: 'Gạch & Đá',
      climate: 'Nhiệt đới',
      costPerM2: '320.000 đ/m²',
      budgetTier: 'Trung bình',
      sustainability: 88,
      durability: 85,
      thermal: 82,
      pattern: 'grid',
      color: '#C45D3E',
      status: 'approved',
      notes: 'Phù hợp mặt tiền hướng Tây/Đông, thông gió tự nhiên tốt và tạo bóng đổ nghệ thuật.'
    },
    {
      id: 'm2',
      code: 'VL-02',
      name: 'Bê tông trần kiến trúc',
      category: 'Kết cấu & Mặt đứng',
      climate: 'Đa khí hậu',
      costPerM2: '950.000 đ/m²',
      budgetTier: 'Cao',
      sustainability: 64,
      durability: 96,
      thermal: 72,
      pattern: 'concrete',
      color: '#8E9498',
      status: 'approved',
      notes: 'Ít bảo trì, bề mặt trung tính hiện đại; cần tính kỹ lớp cách nhiệt bên trong.'
    },
    {
      id: 'm3',
      code: 'VL-03',
      name: 'Tre tầm vông xử lý sinh học',
      category: 'Gỗ & Tre',
      climate: 'Nhiệt đới ẩm',
      costPerM2: '480.000 đ/m²',
      budgetTier: 'Thấp',
      sustainability: 96,
      durability: 70,
      thermal: 86,
      pattern: 'wood',
      color: '#B28A4E',
      status: 'approved',
      notes: 'Vật liệu tái tạo nhanh, nhẹ, chịu kéo tốt. Nên thiết kế mái vươn tránh mưa trực tiếp.'
    },
    {
      id: 'm4',
      code: 'VL-04',
      name: 'Kính hộp Low-E 2 lớp',
      category: 'Kính & Kim loại',
      climate: 'Nắng nóng',
      costPerM2: '1.650.000 đ/m²',
      budgetTier: 'Cao',
      sustainability: 78,
      durability: 90,
      thermal: 91,
      pattern: 'glass',
      color: '#467B8E',
      status: 'approved',
      notes: 'Giảm 60% bức xạ nhiệt so với kính thường, phù hợp văn phòng và nhà phố kính.'
    },
    {
      id: 'm5',
      code: 'VL-05',
      name: 'Gỗ tếch biến tính ngoài trời',
      category: 'Gỗ & Tre',
      climate: 'Ven biển',
      costPerM2: '1.280.000 đ/m²',
      budgetTier: 'Cao',
      sustainability: 74,
      durability: 88,
      thermal: 84,
      pattern: 'wood',
      color: '#7C5338',
      status: 'pending',
      notes: 'Chống ẩm mặn tốt, thích hợp làm lam chắn nắng và sàn hiên resort.'
    },
    {
      id: 'm6',
      code: 'VL-06',
      name: 'Gạch xây không nung bê tông nhẹ',
      category: 'Gạch & Đá',
      climate: 'Đa khí hậu',
      costPerM2: '260.000 đ/m²',
      budgetTier: 'Thấp',
      sustainability: 90,
      durability: 80,
      thermal: 89,
      pattern: 'brick',
      color: '#A59E92',
      status: 'rejected',
      notes: 'Cần bổ sung chứng chỉ chống thấm tường ngoài trước khi duyệt đưa vào thư viện chính.'
    }
  ],

  assignments: [
    {
      id: 'a1',
      code: 'BT-01',
      title: 'Phác thảo Concept Nhà ở nhiệt đới 120m²',
      lessonId: 'ls2',
      deadline: '2026-12-30',
      maxScore: 10,
      status: 'open',
      description: 'Thiết kế ý tưởng mặt bằng sơ bộ và phối cảnh mặt đứng chính cho lô đất 6x20m hướng Tây Nam, ưu tiên thông gió tự nhiên và 3 vật liệu địa phương.',
      rubric: [
        { name: 'Ý tưởng & concept rõ ràng', weight: 30 },
        { name: 'Giải pháp thông gió & vi khí hậu', weight: 30 },
        { name: 'Lựa chọn vật liệu phù hợp ngân sách', weight: 20 },
        { name: 'Trình bày phác thảo & thuyết minh', weight: 20 }
      ]
    },
    {
      id: 'a2',
      code: 'BT-02',
      title: 'Phân tích tỷ lệ mặt đứng 1 công trình tiêu biểu',
      lessonId: 'ls1',
      deadline: '2026-12-22',
      maxScore: 10,
      status: 'closed',
      description: 'Chọn 1 công trình trong Thư viện ArchStudio, kẻ trục tỷ lệ vàng và chỉ ra nhịp điệu mảng đặc – rỗng cùng giải pháp chắn nắng.',
      rubric: [
        { name: 'Độ chính xác phân tích tỷ lệ', weight: 40 },
        { name: 'Nhận xét vật liệu & ánh sáng', weight: 35 },
        { name: 'Ghi chú trực quan rõ ràng', weight: 25 }
      ]
    }
  ],

  submissions: [
    {
      id: 's1',
      assignmentId: 'a1',
      studentId: 'u1',
      studentName: 'Nguyễn Minh An',
      conceptTitle: 'Nhà Vườn Gió Xuyên',
      materials: ['Gạch bông gió đất nung', 'Tre tầm vông xử lý sinh học'],
      summary: 'Bố trí giếng trời giữa nhà kết hợp tường gạch thông gió hướng Tây Nam giúp hạ nhiệt 3°C vào buổi chiều.',
      submittedAt: '2026-12-21',
      status: 'pending',
      score: null,
      feedback: ''
    },
    {
      id: 's2',
      assignmentId: 'a2',
      studentId: 'u1',
      studentName: 'Nguyễn Minh An',
      conceptTitle: 'Phân tích Biệt thự Vươn Nhịp Sông Hàn',
      materials: ['Bê tông trần kiến trúc', 'Kính hộp Low-E 2 lớp'],
      summary: 'Áp dụng lưới tỷ lệ 1:1.6 cho khối console tầng hai và tỷ lệ 1:2.4 cho mảng kính chính.',
      submittedAt: '2026-12-19',
      status: 'completed',
      score: 8.8,
      feedback: 'Phân tích trục tỷ lệ tốt, hình minh họa sạch. Nên bổ sung thêm đánh giá hướng nắng buổi chiều ở mặt bên.'
    },
    {
      id: 's3',
      assignmentId: 'a1',
      studentId: 'u2',
      studentName: 'Trần Hoàng Bảo',
      conceptTitle: 'Nhà Ống Hai Mái Lệch',
      materials: ['Gạch xây không nung bê tông nhẹ', 'Kính hộp Low-E 2 lớp'],
      summary: 'Tách mái thành hai cao độ để tạo khe thoát khí nóng ở đỉnh mái.',
      submittedAt: '2026-12-22',
      status: 'rejected',
      score: 5.5,
      feedback: 'Ý tưởng khe mái tốt nhưng chưa thể hiện hướng gió và mặt cắt chi tiết. Vui lòng bổ sung và nộp lại.'
    }
  ],

  concepts: [
    {
      id: 'c1',
      studentId: 'u1',
      title: 'Trạm dừng xe đạp công viên tre',
      step: 4,
      siteContext: 'Công viên ven sông, đất bằng, nhiều nắng buổi chiều',
      selectedMaterials: ['Tre tầm vông xử lý sinh học', 'Gạch bông gió đất nung'],
      budget: 'Thấp',
      status: 'draft',
      updatedAt: '2026-12-23',
      notes: 'Mái vòm 2 cánh mở đón gió sông, tích hợp ghế nghỉ dài 6m.'
    }
  ],

  studentNotes: [
    {
      id: 'n1',
      studentId: 'u1',
      projectId: 'p1',
      text: 'Ghi nhớ: độ vươn console 4.8m cần tính kỹ độ võng và đối trọng phía sau.',
      createdAt: '2026-12-20'
    }
  ],

  notifications: [
    { id: 'nt1', role: 'student', title: 'Đã chấm bài BT-02', body: 'ThS. Phạm Đức Thịnh đã trả điểm 8.8/10 cho bài phân tích tỷ lệ mặt đứng.', time: '2 giờ trước', read: false },
    { id: 'nt2', role: 'student', title: 'Bài tập mới mở nộp', body: 'BT-01: Phác thảo Concept Nhà ở nhiệt đới 120m² — hạn 30/12/2026.', time: '1 ngày trước', read: false },
    { id: 'nt3', role: 'teacher', title: 'Có 1 đồ án mới cần chấm', body: 'Nguyễn Minh An vừa nộp bài cho BT-01: Nhà Vườn Gió Xuyên.', time: '3 giờ trước', read: false },
    { id: 'nt4', role: 'admin', title: 'Vật liệu chờ duyệt', body: 'Gỗ tếch biến tính ngoài trời (VL-05) đang chờ xét duyệt.', time: '5 giờ trước', read: false },
    { id: 'nt5', role: 'all', title: 'Cập nhật thư viện học kỳ mới', body: 'ArchStudio đã bổ sung 5 công trình tiêu biểu kèm điểm nhấn phân tích.', time: '3 ngày trước', read: true }
  ]
};
