/* ==========================================================================
   DỮ LIỆU 6 CÔNG TRÌNH CẦU DÂN SINH — KNOWLEDGEBRIDGE
   Nạp qua <script defer> (window.NVC) để chạy mượt trên cả file:// và server
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});

  NVC.STORAGE_KEYS = {
    USER: "kb_auth_session",
    DONATIONS: "nvc_donations"
  };

  /* 6 công trình cầu dân sinh kèm donorsCount & đúng 6 đuôi ảnh cầu thực tế trong assets/images/ */
  NVC.projects = [
    {
      id: "lung-cu-ha-giang",
      code: "KB-2026-01",
      title: "Cầu Bản Lô Lô Chải",
      province: "Hà Giang",
      district: "Xã Lũng Cú, Huyện Đồng Văn",
      shortLocation: "Lũng Cú, Hà Giang",
      region: "dong-bac",
      regionLabel: "Đông Bắc",
      status: "dang-gay-quy",
      statusLabel: "Đang gây quỹ",
      urgentLabel: "Cần hoàn tất sớm",
      featured: true,
      urgent: true,
      image: "assets/images/project-lung-cu.webp",
      imageAlt: "Cầu Bản Lô Lô Chải bắc qua suối đá phục vụ học sinh xã Lũng Cú, Hà Giang",
      raised: 285000000,
      target: 350000000,
      donorsCount: 142,
      students: 64,
      households: 115,
      bridgeSpecs: "Nhịp 18m × rộng 2,2m • Dầm thép & mố BTCT • Tải trọng 2,5 tấn",
      deadline: "Khảo sát địa chất thủy văn xong • Khởi công 30/06/2026",
      summary:
        "Xây mới cầu dân sinh dầm thép – mố bê tông cốt thép dài 18m, lan can bảo vệ an toàn cho 64 học sinh và 115 hộ dân nơi cực Bắc.",
      story: [
        "Suối đá chia cắt bản Lô Lô Chải với trục đường tới trường hiện chỉ có cầu gỗ tạm ghép ván trơn trượt, thường xuyên bị nước lũ cuốn trôi sau những trận mưa lớn trên cao nguyên đá.",
        "Cầu Bản Lô Lô Chải mới dài 18m, mặt cầu bê tông rộng 2,2m, kết cấu mố trụ bê tông cốt thép kết hợp dầm thép chịu lực và lan can thép mạ kẽm cao 1,1m giúp 64 em nhỏ và 115 hộ dân qua suối an toàn quanh năm."
      ],
      items: [
        { name: "Khảo sát địa chất thủy văn, đổ mố trụ BTCT & lắp dầm thép 18m", cost: 240000000 },
        { name: "Đổ mặt cầu bê tông chống trượt & đường dẫn hai đầu cầu chống sạt lở", cost: 70000000 },
        { name: "Lan can thép mạ kẽm cao 1,1m, sơn phản quang & biển tải trọng", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Nguyễn Việt Khôi", amount: 2000000, date: "20/12/2026", note: "Góp nhịp cầu an toàn cho các em Lũng Cú" },
        { name: "Công ty TNHH Giải pháp Số Việt", amount: 15000000, date: "18/12/2026", note: "Đồng hành hạng mục lan can bảo vệ & đường dẫn" },
        { name: "Nhà hảo tâm ẩn danh", amount: 500000, date: "17/12/2026", note: "Chúc cầu sớm đổ mố khởi công trước mùa mưa" }
      ]
    },
    {
      id: "mu-cang-chai-yen-bai",
      code: "KB-2026-02",
      title: "Cầu Dế Xu Phình",
      province: "Yên Bái",
      district: "Xã Dế Xu Phình, Huyện Mù Cang Chải",
      shortLocation: "Mù Cang Chải, Yên Bái",
      region: "tay-bac",
      regionLabel: "Tây Bắc",
      status: "dang-gay-quy",
      statusLabel: "Đang gây quỹ",
      urgentLabel: "",
      featured: true,
      urgent: false,
      image: "assets/images/project-mu-cang-chai.jpg",
      imageAlt: "Cầu Dế Xu Phình vượt suối dốc tại huyện Mù Cang Chải, Yên Bái",
      raised: 198000000,
      target: 320000000,
      donorsCount: 96,
      students: 78,
      households: 140,
      bridgeSpecs: "Nhịp 16m × rộng 2,2m • Dầm thép tổ hợp & kè đá mố • Tải trọng 2,5 tấn",
      deadline: "Hoàn tất khảo sát thủy văn • Dự kiến đổ mố 15/07/2026",
      summary:
        "Thay thế cầu tre tạm bắc qua khe suối dốc bằng cầu kiên cố dài 16m kèm kè đá chống xói lở cho 78 học sinh và 140 hộ dân.",
      story: [
        "Mỗi sáng, 78 học sinh bản Dế Xu Phình phải men theo cây cầu tre buộc dây rừng bắc qua dòng suối dốc chảy xiết, phải nghỉ học mỗi khi nước lũ đầu nguồn dâng cao.",
        "Công trình Cầu Dế Xu Phình thiết kế nhịp 16m, bề rộng 2,2m, gia cố rọ đá hai bên mố cầu nhằm chống xói lở sườn đồi và bảo đảm đường đến trường thông suốt trước mùa mưa lũ."
      ],
      items: [
        { name: "Kè đá chống sạt lở hai bờ, đổ mố BTCT & gia công dầm thép 16m", cost: 235000000 },
        { name: "Đổ mặt cầu bê tông cốt thép & rãnh thoát nước mặt cầu", cost: 45000000 },
        { name: "Hệ lan can thép mạ kẽm, cọc tiêu dẫn hướng & đường dẫn hai đầu", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Trần Quốc Bảo", amount: 1000000, date: "19/12/2026", note: "Ủng hộ cây cầu mới cho các em Mù Cang Chải" },
        { name: "Nhóm Cựu sinh viên Bưu chính", amount: 10000000, date: "16/12/2026", note: "Góp quỹ xây cầu dân sinh vùng cao" },
        { name: "Lê Thu Hà", amount: 300000, date: "15/12/2026", note: "Chúc các em qua suối đến trường an toàn" }
      ]
    },
    {
      id: "nam-po-dien-bien",
      code: "KB-2026-03",
      title: "Cầu Bản Huổi Thanh",
      province: "Điện Biên",
      district: "Xã Nậm Khăn, Huyện Nậm Pồ",
      shortLocation: "Nậm Pồ, Điện Biên",
      region: "tay-bac",
      regionLabel: "Tây Bắc",
      status: "dang-gay-quy",
      statusLabel: "Đang gây quỹ",
      urgentLabel: "Sắp cán đích",
      featured: true,
      urgent: true,
      image: "assets/images/project-nam-po.jpg",
      imageAlt: "Cầu Bản Huổi Thanh vượt suối Nậm Khăn tại huyện Nậm Pồ, Điện Biên",
      raised: 342000000,
      target: 400000000,
      donorsCount: 184,
      students: 92,
      households: 165,
      bridgeSpecs: "Nhịp 24m × rộng 2,5m • Cầu dầm thép liên hợp BTCT • Tải trọng 3 tấn",
      deadline: "Chặng nước rút • Khởi công đổ mố 05/06/2026",
      summary:
        "Xây mới cầu dân sinh nhịp dài 24m, mặt cầu rộng 2,5m thay thế ngầm tràn ngập sâu mỗi mùa lũ cho 92 học sinh và 165 hộ dân.",
      story: [
        "Bản Huổi Thanh nằm cách trung tâm xã hơn 18km đường rừng. Ngầm tràn cũ thường ngập sâu hơn 1,5m suốt các tháng mưa Tây Bắc, cô lập 92 học sinh và thầy cô giáo trên đường đến trường.",
        "Công trình đang ở chặng nước rút cuối cùng để sẵn sàng đổ mố trụ cầu trước mùa mưa, tạo tuyến qua suối kiên cố với tải trọng dân sinh 3 tấn phục vụ học sinh và nông sản của 165 hộ dân."
      ],
      items: [
        { name: "Khoan khảo sát, đổ 2 mố & 1 trụ giữa BTCT + lắp dầm thép 24m", cost: 290000000 },
        { name: "Đổ bản mặt cầu bê tông cốt thép rộng 2,5m & khe co giãn", cost: 65000000 },
        { name: "Đường dẫn bê tông hai đầu cầu, kè bảo vệ & lan can an toàn", cost: 45000000 }
      ],
      recentDonors: [
        { name: "Phạm Hoàng Nam", amount: 5000000, date: "21/12/2026", note: "Mong cây cầu sớm đủ kinh phí đổ mố khởi công" },
        { name: "Nguyễn Việt Khôi", amount: 1500000, date: "14/12/2026", note: "Tiếp sức thầy trò và bà con Nậm Pồ" },
        { name: "Vũ Thanh Tùng", amount: 500000, date: "12/12/2026", note: "Góp nhịp cầu vượt suối cho các em" }
      ]
    },
    {
      id: "moc-chau-son-la",
      code: "KB-2026-04",
      title: "Cầu Bản Pha Luông",
      province: "Sơn La",
      district: "Xã Chiềng Sơn, Thị xã Mộc Châu",
      shortLocation: "Mộc Châu, Sơn La",
      region: "tay-bac",
      regionLabel: "Tây Bắc",
      status: "dang-thi-cong",
      statusLabel: "Đang thi công",
      urgentLabel: "",
      featured: false,
      urgent: false,
      image: "assets/images/project-moc-chau.jpg",
      imageAlt: "Cầu Bản Pha Luông đang thi công lắp dầm và lan can tại Mộc Châu, Sơn La",
      raised: 380000000,
      target: 380000000,
      donorsCount: 215,
      students: 70,
      households: 130,
      bridgeSpecs: "Nhịp 20m × rộng 2,4m • Dầm thép chữ I & mặt BTCT • Tải trọng 3 tấn",
      deadline: "Đang lắp dầm & đổ mặt cầu (Tiến độ 70%)",
      summary:
        "Đã hoàn tất 100% nguồn vốn; đội thi công đã đổ xong mố trụ cầu, đang lắp dầm thép và đổ mặt cầu cho 70 học sinh vùng biên.",
      story: [
        "Công trình khởi công từ đầu tháng 11 với sự chung tay vận chuyển thép dầm và xi măng của bà con bản Pha Luông cùng lực lượng biên phòng địa phương.",
        "Hạng mục mố trụ BTCT đã nghiệm thu đạt chuẩn; đội kỹ thuật đang lắp dầm, đổ mặt cầu và dự kiến lắp lan can thông cầu ngay trong tháng tới."
      ],
      items: [
        { name: "Đổ mố trụ BTCT, gia công và cẩu lắp hệ dầm thép chịu lực 20m", cost: 270000000 },
        { name: "Đổ mặt cầu bê tông chống trượt & gia cố taluy đường dẫn", cost: 65000000 },
        { name: "Lắp đặt lan can thép mạ kẽm cao 1,1m & thử tải thông cầu", cost: 45000000 }
      ],
      recentDonors: [
        { name: "Quỹ Đồng Hành Doanh Nghiệp Trẻ", amount: 50000000, date: "28/10/2026", note: "Tài trợ hoàn tất kinh phí xây cầu Pha Luông" }
      ]
    },
    {
      id: "sin-ho-lai-chau",
      code: "KB-2026-05",
      title: "Cầu Phăng Sô Lin",
      province: "Lai Châu",
      district: "Xã Phăng Sô Lin, Huyện Sìn Hồ",
      shortLocation: "Sìn Hồ, Lai Châu",
      region: "tay-bac",
      regionLabel: "Tây Bắc",
      status: "dang-thi-cong",
      statusLabel: "Đang thi công",
      urgentLabel: "",
      featured: false,
      urgent: false,
      image: "assets/images/project-sin-ho.webp",
      imageAlt: "Cầu Phăng Sô Lin đang thi công mố trụ bê tông tại huyện Sìn Hồ, Lai Châu",
      raised: 310000000,
      target: 310000000,
      donorsCount: 163,
      students: 55,
      households: 105,
      bridgeSpecs: "Nhịp 15m × rộng 2,2m • Mố trụ BTCT chống lũ quét • Tải trọng 2,5 tấn",
      deadline: "Đang đổ mố trụ cầu (Tiến độ 45%)",
      summary:
        "Cầu dân sinh dài 15m vượt khe suối sâu trên cao nguyên Sìn Hồ đang được thi công mố trụ bê tông cốt thép và kè rọ đá.",
      story: [
        "Địa hình dốc đứng tại Sìn Hồ khiến nước suối chảy rất xiết vào mùa mưa. Cây cầu mới thiết kế mố trụ bê tông cốt thép cắm sâu vào nền đá gốc để chịu lực lũ quét.",
        "Mọi chứng từ mua thép dầm, xi măng và biên bản nghiệm thu đổ mố từng đợt đều được cập nhật đầy đủ tại mục Tài chính."
      ],
      items: [
        { name: "Thi công mố trụ BTCT cắm nền đá & lắp dầm thép nhịp 15m", cost: 230000000 },
        { name: "Đổ mặt cầu, kè rọ đá bảo vệ bờ & lắp lan can an toàn", cost: 80000000 }
      ],
      recentDonors: [
        { name: "Đặng Phương Thảo", amount: 3000000, date: "05/11/2026", note: "Chúc các em nhỏ Sìn Hồ sớm có cầu mới qua suối" }
      ]
    },
    {
      id: "bao-lac-cao-bang",
      code: "KB-2026-06",
      title: "Cầu Bản Khuổi Khon",
      province: "Cao Bằng",
      district: "Xã Kim Cúc, Huyện Bảo Lạc",
      shortLocation: "Bảo Lạc, Cao Bằng",
      region: "dong-bac",
      regionLabel: "Đông Bắc",
      status: "hoan-thanh",
      statusLabel: "Đã hoàn thành",
      urgentLabel: "",
      featured: false,
      urgent: false,
      image: "assets/images/project-bao-lac.jpeg",
      imageAlt: "Cầu Bản Khuổi Khon đã hoàn thành thông cầu tại huyện Bảo Lạc, Cao Bằng",
      raised: 295000000,
      target: 295000000,
      donorsCount: 178,
      students: 60,
      households: 110,
      bridgeSpecs: "Nhịp 16m × rộng 2,2m • Dầm thép & lan can mạ kẽm • Tải trọng 2,5 tấn",
      deadline: "Đã lắp lan can & thông cầu 05/09/2026",
      summary:
        "Cây cầu thứ 18 đã nghiệm thu thử tải và thông cầu đúng dịp khai giảng, bảo vệ đường đến trường cho 60 học sinh dân tộc Lô Lô Đen.",
      story: [
        "Sau 75 ngày thi công vượt địa hình đèo dốc, Cầu Bản Khuổi Khon đã chính thức thông cầu với kết cấu dầm thép, mặt bê tông chống trượt và lan can thép an toàn cho trẻ nhỏ.",
        "Báo cáo quyết toán kiểm toán độc lập của công trình đã được công bố đầy đủ trong mục Tài chính minh bạch."
      ],
      items: [
        { name: "Hoàn thiện mố trụ BTCT, dầm thép 16m & bản mặt cầu", cost: 255000000 },
        { name: "Lan can thép mạ kẽm, đường dẫn bê tông & kiểm định thông cầu", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Tập thể Cán bộ Nhân viên Minh Tâm", amount: 25000000, date: "10/08/2026", note: "Mừng lễ thông cầu mới cho học sinh Bảo Lạc" }
      ]
    }
  ];

  NVC.formatCurrency = function (amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + " đ";
  };

  NVC.getStoredDonations = function () {
    try {
      const raw = localStorage.getItem(NVC.STORAGE_KEYS.DONATIONS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  };

  /* Tính tổng tiền, % tiến độ, số lượt ủng hộ & nhãn trạng thái động (không bị vênh khi có quyên góp mới) */
  NVC.getProjectProgress = function (project) {
    const projectDonations = NVC.getStoredDonations().filter(function (d) {
      return d && d.projectId === project.id;
    });
    const extraAmount = projectDonations.reduce(function (sum, d) {
      return sum + (Number(d.amount) || 0);
    }, 0);

    const raised = project.raised + extraAmount;
    const donorsCount = (Number(project.donorsCount) || 0) + projectDonations.length;
    const rawPercent = project.target > 0 ? Math.round((raised / project.target) * 100) : 100;
    const isReached = raised >= project.target;

    let badgeLabel = project.statusLabel;
    let isUrgentBadge = false;
    if (project.status === "dang-gay-quy") {
      if (isReached) {
        badgeLabel = "Đã đủ kinh phí";
      } else if (project.urgent) {
        badgeLabel = project.urgentLabel || "Sắp cán đích";
        isUrgentBadge = true;
      }
    }

    return {
      raised: raised,
      target: project.target,
      remaining: Math.max(0, project.target - raised),
      donorsCount: donorsCount,
      percent: Math.min(100, rawPercent),
      rawPercent: rawPercent,
      badgeLabel: badgeLabel,
      isUrgentBadge: isUrgentBadge
    };
  };

  /* Lọc danh sách công trình cầu chưa đạt 100% mục tiêu (dùng chung cho pages/donate.html) */
  NVC.getOpenFundraisingProjects = function () {
    return NVC.projects.filter(function (project) {
      const progress = NVC.getProjectProgress(project);
      return progress.raised < progress.target;
    });
  };
})();
