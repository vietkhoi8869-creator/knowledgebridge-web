/* ==========================================================================
   DỮ LIỆU CÔNG TRÌNH ĐIỂM TRƯỜNG — KNOWLEDGEBRIDGE
   Nạp qua <script defer> (window.NVC) để chạy mượt trên cả file:// và server
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});

  NVC.STORAGE_KEYS = {
    USER: "kb_auth_session",
    DONATIONS: "nvc_donations"
  };

  /* 6 dự án điểm trường kèm donorsCount & ảnh thực tế trong assets/images/ */
  NVC.projects = [
    {
      id: "lung-cu-ha-giang",
      code: "KB-2026-01",
      title: "Điểm trường Mầm non Bản Lô Lô Chải",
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
      imageAlt: "Điểm trường Mầm non Bản Lô Lô Chải, xã Lũng Cú, Hà Giang",
      raised: 285000000,
      target: 350000000,
      donorsCount: 142,
      students: 64,
      classrooms: 2,
      deadline: "30/06/2026",
      summary:
        "Xây mới 2 phòng học gạch kiên cố chống gió lùa và 1 bếp bán trú cho 64 trẻ mầm non nơi cực Bắc.",
      story: [
        "Điểm trường Lô Lô Chải hiện là hai gian nhà trình tường đã xuống cấp sau nhiều mùa mưa đá, mái tôn thủng khiến mùa đông sương muối tràn trực tiếp vào lớp học.",
        "Công trình mới gồm 2 phòng học 42m² tường gạch hai lớp giữ nhiệt, trần chống nóng, khu vệ sinh khép kín và bếp ăn bán trú an toàn cho 64 em nhỏ dân tộc Lô Lô và Mông."
      ],
      items: [
        { name: "Xây dựng 2 phòng học kiên cố & hiên chơi", cost: 240000000 },
        { name: "Bếp ăn bán trú & công trình vệ sinh nước sạch", cost: 70000000 },
        { name: "Bàn ghế gỗ, tủ sách và đồ dùng học tập", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Nguyễn Minh Anh", amount: 2000000, date: "20/12/2026", note: "Góp gạch cho các bé Lũng Cú" },
        { name: "Công ty TNHH Giải pháp Số Việt", amount: 15000000, date: "18/12/2026", note: "Đồng hành xây bếp bán trú" },
        { name: "Nhà hảo tâm ẩn danh", amount: 500000, date: "17/12/2026", note: "Chúc điểm trường sớm khởi công" }
      ]
    },
    {
      id: "mu-cang-chai-yen-bai",
      code: "KB-2026-02",
      title: "Điểm trường Tiểu học Dế Xu Phình",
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
      imageAlt: "Điểm trường Tiểu học Dế Xu Phình, huyện Mù Cang Chải, Yên Bái",
      raised: 198000000,
      target: 320000000,
      donorsCount: 96,
      students: 78,
      classrooms: 2,
      deadline: "15/07/2026",
      summary:
        "Thay thế phòng học vách gỗ tạm trên sườn đồi bằng 2 lớp học bê tông cốt thép và sân chơi cho 78 học sinh.",
      story: [
        "Học sinh bản Dế Xu Phình phải đi bộ hơn 4km đường dốc đất để tới điểm trường ghép bằng ván gỗ thông cũ, nền đất ẩm ướt vào mùa mưa.",
        "Dự án hướng tới hoàn thiện trước năm học mới để 78 học sinh lớp 1 và lớp 2 có phòng học đủ ánh sáng, ấm áp và an toàn trong mùa mưa lũ."
      ],
      items: [
        { name: "San nền kè đá chống sạt lở & xây 2 phòng học", cost: 235000000 },
        { name: "Hệ thống điện chiếu sáng & téc nước sinh hoạt", cost: 45000000 },
        { name: "Bàn ghế chuẩn kích thước tiểu học & bảng chống lóa", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Trần Quốc Bảo", amount: 1000000, date: "19/12/2026", note: "Ủng hộ các em Mù Cang Chải" },
        { name: "Nhóm Cựu sinh viên Bưu chính", amount: 10000000, date: "16/12/2026", note: "Góp quỹ xây trường vùng cao" },
        { name: "Lê Thu Hà", amount: 300000, date: "15/12/2026", note: "Gửi chút nắng ấm lên bản" }
      ]
    },
    {
      id: "nam-po-dien-bien",
      code: "KB-2026-03",
      title: "Điểm trường Bản Huổi Thanh",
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
      image: "assets/images/project-nam-po.jpeg",
      imageAlt: "Điểm trường Bản Huổi Thanh, huyện Nậm Pồ, Điện Biên",
      raised: 342000000,
      target: 400000000,
      donorsCount: 184,
      students: 92,
      classrooms: 3,
      deadline: "05/06/2026",
      summary:
        "Xây mới 3 phòng học mái cách nhiệt và phòng công vụ giáo viên cắm bản thay thế dãy lớp tre nứa dựng từ năm 2014.",
      story: [
        "Bản Huổi Thanh nằm cách trung tâm xã hơn 18km đường rừng. Ba lớp ghép hiện học chung trong dãy nhà tre nứa đã xuống cấp nặng sau hơn một thập kỷ.",
        "Dự án đang ở chặng nước rút cuối cùng để sẵn sàng đổ móng khởi công trước mùa mưa Tây Bắc cho 92 học sinh và thầy cô cắm bản."
      ],
      items: [
        { name: "Xây dựng 3 phòng học kiên cố mái tôn xốp cách nhiệt", cost: 290000000 },
        { name: "Phòng nghỉ công vụ cho 3 giáo viên cắm bản", cost: 65000000 },
        { name: "Sân bê tông & hàng rào an toàn quanh điểm trường", cost: 45000000 }
      ],
      recentDonors: [
        { name: "Phạm Hoàng Nam", amount: 5000000, date: "21/12/2026", note: "Mong dự án sớm đủ kinh phí khởi công" },
        { name: "Nguyễn Minh Anh", amount: 1500000, date: "14/12/2026", note: "Tiếp sức thầy trò Nậm Pồ" },
        { name: "Vũ Thanh Tùng", amount: 500000, date: "12/12/2026", note: "Góp gạch xây trường" }
      ]
    },
    {
      id: "moc-chau-son-la",
      code: "KB-2026-04",
      title: "Điểm trường Bản Pha Luông",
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
      imageAlt: "Điểm trường Bản Pha Luông, thị xã Mộc Châu, Sơn La",
      raised: 380000000,
      target: 380000000,
      donorsCount: 215,
      students: 70,
      classrooms: 2,
      deadline: "Đang lợp mái (Tiến độ 70%)",
      summary:
        "Đã hoàn tất gây quỹ, đội thi công đang lợp mái chống lạnh và lắp cửa sổ lấy sáng cho 70 học sinh vùng biên.",
      story: [
        "Công trình khởi công từ đầu tháng 11 với sự hỗ trợ vận chuyển vật liệu của bà con trong bản và đồn biên phòng Pha Luông.",
        "Dự kiến lễ bàn giao lớp học mới sẽ diễn ra vào tháng tới kèm thư viện sách thiếu nhi 500 đầu sách."
      ],
      items: [
        { name: "Xây dựng 2 phòng học & hiên có mái che", cost: 270000000 },
        { name: "Nhà vệ sinh tự hoại & bồn trữ nước mưa 3.000L", cost: 65000000 },
        { name: "Thư viện góc lớp & bàn ghế học sinh", cost: 45000000 }
      ],
      recentDonors: [
        { name: "Quỹ Đồng Hành Doanh Nghiệp Trẻ", amount: 50000000, date: "28/10/2026", note: "Tài trợ hoàn tất kinh phí xây dựng" }
      ]
    },
    {
      id: "sin-ho-lai-chau",
      code: "KB-2026-05",
      title: "Điểm trường Mầm non Phăng Sô Lin",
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
      image: "assets/images/project-sin-ho.jpg",
      imageAlt: "Điểm trường Mầm non Phăng Sô Lin, huyện Sìn Hồ, Lai Châu",
      raised: 310000000,
      target: 310000000,
      donorsCount: 163,
      students: 55,
      classrooms: 2,
      deadline: "Đang xây tường (Tiến độ 45%)",
      summary:
        "Hai phòng học mầm non giữ nhiệt và sân chơi an toàn trên cao nguyên Sìn Hồ đang được thi công phần thô.",
      story: [
        "Sìn Hồ là một trong những vùng có mùa đông lạnh nhất Tây Bắc. Điểm trường mới được thiết kế cửa kính hai lớp lấy sáng tự nhiên nhưng vẫn giữ ấm.",
        "Mọi hóa đơn mua vật liệu và biên bản nghiệm thu từng giai đoạn đều được cập nhật tại mục Tài chính."
      ],
      items: [
        { name: "Xây thô & hoàn thiện 2 phòng học giữ nhiệt", cost: 230000000 },
        { name: "Sân chơi xốp an toàn & cầu trượt ngoài trời", cost: 80000000 }
      ],
      recentDonors: [
        { name: "Đặng Phương Thảo", amount: 3000000, date: "05/11/2026", note: "Chúc các con mùa đông ấm áp" }
      ]
    },
    {
      id: "bao-lac-cao-bang",
      code: "KB-2026-06",
      title: "Điểm trường Bản Khuổi Khon",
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
      imageAlt: "Điểm trường Bản Khuổi Khon, huyện Bảo Lạc, Cao Bằng",
      raised: 295000000,
      target: 295000000,
      donorsCount: 178,
      students: 60,
      classrooms: 2,
      deadline: "Đã bàn giao 05/09/2026",
      summary:
        "Điểm trường thứ 18 đã khánh thành và bàn giao đúng dịp năm học mới, đón 60 học sinh dân tộc Lô Lô Đen.",
      story: [
        "Sau 75 ngày thi công vượt địa hình đèo dốc, điểm trường Khuổi Khon đã chính thức đi vào hoạt động với 2 phòng học khang trang.",
        "Báo cáo quyết toán kiểm toán độc lập của công trình đã được công bố đầy đủ trong mục Báo cáo tài chính."
      ],
      items: [
        { name: "Xây mới hoàn chỉnh 2 phòng học & khu vệ sinh", cost: 255000000 },
        { name: "Trang thiết bị dạy học & tủ sách thiếu nhi", cost: 40000000 }
      ],
      recentDonors: [
        { name: "Tập thể Cán bộ Nhân viên Minh Tâm", amount: 25000000, date: "10/08/2026", note: "Mừng khai giảng điểm trường mới" }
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

  /* Lọc danh sách công trình chưa đạt 100% mục tiêu (dùng chung cho pages/donate.html) */
  NVC.getOpenFundraisingProjects = function () {
    return NVC.projects.filter(function (project) {
      const progress = NVC.getProjectProgress(project);
      return progress.raised < progress.target;
    });
  };
})();
