/* ==========================================================================
   DỮ LIỆU TÀI CHÍNH & SAO KÊ MINH BẠCH — KNOWLEDGEBRIDGE
   Nạp qua <script defer> (window.NVC) để tương thích mở trực tiếp qua file://
   Tự động gộp các giao dịch quyên góp mới từ localStorage vào bảng sao kê
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});

  /* 22 giao dịch thu/chi mẫu gắn mã công trình chuẩn */
  NVC.baseTransactions = [
    {
      code: "NVC260122",
      date: "22/12/2026",
      projectId: "nam-po-dien-bien",
      projectCode: "NVC-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "thu",
      actor: "Phạm Hoàng Nam",
      note: "Ủng hộ chặng nước rút đổ móng điểm trường Nậm Pồ",
      amount: 5000000
    },
    {
      code: "NVC260121",
      date: "20/12/2026",
      projectId: "lung-cu-ha-giang",
      projectCode: "NVC-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "thu",
      actor: "Nguyễn Minh Anh",
      note: "Góp gạch cho các bé Lũng Cú",
      amount: 2000000
    },
    {
      code: "NVC260120",
      date: "19/12/2026",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "NVC-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "thu",
      actor: "Trần Quốc Bảo",
      note: "Ủng hộ các em Mù Cang Chải",
      amount: 1000000
    },
    {
      code: "NVC260119",
      date: "18/12/2026",
      projectId: "lung-cu-ha-giang",
      projectCode: "NVC-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "thu",
      actor: "Công ty TNHH Giải pháp Số Việt",
      note: "Đồng hành xây dựng bếp ăn bán trú",
      amount: 15000000
    },
    {
      code: "NVC260118",
      date: "17/12/2026",
      projectId: "lung-cu-ha-giang",
      projectCode: "NVC-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "thu",
      actor: "Nhà hảo tâm ẩn danh",
      note: "Chúc điểm trường sớm khởi công trước mùa mưa",
      amount: 500000
    },
    {
      code: "NVC260117",
      date: "16/12/2026",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "NVC-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "thu",
      actor: "Nhóm Cựu sinh viên Bưu chính",
      note: "Góp quỹ xây trường vùng cao khóa D22",
      amount: 10000000
    },
    {
      code: "NVC260116",
      date: "15/12/2026",
      projectId: "moc-chau-son-la",
      projectCode: "NVC-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "chi",
      actor: "Đơn vị thi công Xây dựng Sơn La",
      note: "Giải ngân đợt 2: hoàn thiện mái tôn xốp cách nhiệt và hệ cửa kính",
      amount: 115000000
    },
    {
      code: "NVC260115",
      date: "15/12/2026",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "NVC-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "thu",
      actor: "Lê Thu Hà",
      note: "Gửi chút nắng ấm lên bản",
      amount: 300000
    },
    {
      code: "NVC260114",
      date: "14/12/2026",
      projectId: "nam-po-dien-bien",
      projectCode: "NVC-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "thu",
      actor: "Nguyễn Minh Anh",
      note: "Tiếp sức thầy trò Nậm Pồ",
      amount: 1500000
    },
    {
      code: "NVC260113",
      date: "12/12/2026",
      projectId: "nam-po-dien-bien",
      projectCode: "NVC-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "thu",
      actor: "Vũ Thanh Tùng",
      note: "Góp gạch xây trường Huổi Thanh",
      amount: 500000
    },
    {
      code: "NVC260112",
      date: "10/12/2026",
      projectId: "sin-ho-lai-chau",
      projectCode: "NVC-2026-05",
      projectName: "Điểm trường Mầm non Phăng Sô Lin",
      type: "chi",
      actor: "HTX Vật liệu Xây dựng Lai Châu",
      note: "Giải ngân đợt 1: gạch không nung, xi măng và thép xây phần thô",
      amount: 120000000
    },
    {
      code: "NVC260111",
      date: "08/12/2026",
      projectId: "quy-chung",
      projectCode: "NVC-QUY-CHUNG",
      projectName: "Quỹ chung KnowledgeBridge",
      type: "thu",
      actor: "CLB Sách & Hành Động Hà Nội",
      note: "Doanh thu gian hàng thiện nguyện cuối tuần",
      amount: 8500000
    },
    {
      code: "NVC260110",
      date: "04/12/2026",
      projectId: "lung-cu-ha-giang",
      projectCode: "NVC-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "thu",
      actor: "Bùi Quang Huy",
      note: "Góp bàn ghế gỗ cho lớp mầm non",
      amount: 3000000
    },
    {
      code: "NVC260109",
      date: "01/12/2026",
      projectId: "moc-chau-son-la",
      projectCode: "NVC-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "chi",
      actor: "Xưởng Mộc Trường Học Hòa Bình",
      note: "Thanh toán 20 bộ bàn ghế học sinh tiểu học và tủ sách lớp học",
      amount: 45000000
    },
    {
      code: "NVC260108",
      date: "26/11/2026",
      projectId: "nam-po-dien-bien",
      projectCode: "NVC-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "thu",
      actor: "Tập thể Phòng Kỹ thuật VietTech",
      note: "Ủng hộ phòng nghỉ công vụ cho giáo viên cắm bản",
      amount: 22000000
    },
    {
      code: "NVC260107",
      date: "20/11/2026",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "NVC-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "thu",
      actor: "Đỗ Lan Phương",
      note: "Mừng ngày Nhà giáo Việt Nam 20/11 gửi thầy cô vùng cao",
      amount: 2500000
    },
    {
      code: "NVC260106",
      date: "14/11/2026",
      projectId: "moc-chau-son-la",
      projectCode: "NVC-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "chi",
      actor: "Đơn vị thi công Xây dựng Sơn La",
      note: "Giải ngân đợt 1: san nền, đổ móng và xây tường 2 phòng học",
      amount: 155000000
    },
    {
      code: "NVC260105",
      date: "05/11/2026",
      projectId: "sin-ho-lai-chau",
      projectCode: "NVC-2026-05",
      projectName: "Điểm trường Mầm non Phăng Sô Lin",
      type: "thu",
      actor: "Đặng Phương Thảo",
      note: "Chúc các con Sìn Hồ mùa đông ấm áp",
      amount: 3000000
    },
    {
      code: "NVC260104",
      date: "28/10/2026",
      projectId: "moc-chau-son-la",
      projectCode: "NVC-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "thu",
      actor: "Quỹ Đồng Hành Doanh Nghiệp Trẻ",
      note: "Tài trợ hoàn tất kinh phí xây dựng điểm trường Pha Luông",
      amount: 50000000
    },
    {
      code: "NVC260103",
      date: "15/09/2026",
      projectId: "bao-lac-cao-bang",
      projectCode: "NVC-2025-18",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "chi",
      actor: "UBND Xã Kim Cúc & Đơn vị thi công",
      note: "Quyết toán đợt cuối sau nghiệm thu bàn giao 2 phòng học mới",
      amount: 95000000
    },
    {
      code: "NVC260102",
      date: "10/08/2026",
      projectId: "bao-lac-cao-bang",
      projectCode: "NVC-2025-18",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "thu",
      actor: "Tập thể Cán bộ Nhân viên Minh Tâm",
      note: "Mừng khai giảng điểm trường thứ 18 tại Bảo Lạc",
      amount: 25000000
    },
    {
      code: "NVC260101",
      date: "22/07/2026",
      projectId: "bao-lac-cao-bang",
      projectCode: "NVC-2025-18",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "chi",
      actor: "Công ty TNHH Xây lắp Cao Bằng",
      note: "Giải ngân đợt 1 & 2 xây dựng hoàn thiện và thiết bị lớp học",
      amount: 200000000
    }
  ];

  /* Danh mục Báo cáo tài chính PDF tải offline từ assets/docs/ */
  NVC.financialReports = [
    {
      id: "bctc-2025",
      title: "Báo cáo tài chính & quyết toán năm 2025",
      period: "Năm tài chính 2025 (01/01/2025 – 31/12/2025)",
      publishedDate: "15/01/2026",
      fileSize: "PDF • ~2 KB (bản mẫu kiểm thử offline)",
      filePath: "assets/docs/bao-cao-tai-chinh-nam-2025.pdf",
      fileName: "bao-cao-tai-chinh-nam-2025.pdf",
      summary:
        "Tổng hợp toàn bộ nguồn thu 2,48 tỷ đồng, danh mục giải ngân 100% trực tiếp vào xây dựng điểm trường và biên bản nghiệm thu 3 công trình bàn giao năm 2025."
    },
    {
      id: "bckt-q1-2026",
      title: "Báo cáo kiểm toán độc lập Quý I / 2026",
      period: "Quý I / 2026 (01/01/2026 – 31/03/2026)",
      publishedDate: "10/04/2026",
      fileSize: "PDF • ~2 KB (bản mẫu kiểm thử offline)",
      filePath: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      fileName: "bao-cao-kiem-toan-quy-1-2026.pdf",
      summary:
        "Đối soát 422 lượt đóng góp, chứng từ giải ngân đợt 1 cho 2 công trình đang thi công (Pha Luông, Phăng Sô Lin) và số dư gây quỹ 3 điểm trường cấp thiết."
    }
  ];

  /* Gộp các giao dịch quyên góp mới lưu trong localStorage lên đầu danh sách sao kê */
  NVC.getAllTransactions = function () {
    const stored = typeof NVC.getStoredDonations === "function" ? NVC.getStoredDonations() : [];
    const projects = Array.isArray(NVC.projects) ? NVC.projects : [];

    const mappedStored = stored.map(function (item) {
      const matched = projects.find(function (p) {
        return p.id === item.projectId;
      });
      return {
        code: item.txCode || "NVC-NEW",
        date: item.createdAt || new Date().toLocaleDateString("vi-VN"),
        projectId: item.projectId || "quy-chung",
        projectCode: matched ? matched.code : "NVC-QUY-CHUNG",
        projectName: matched ? matched.title : item.projectTitle || "Quỹ chung KnowledgeBridge",
        type: "thu",
        actor: item.anonymous ? "Nhà hảo tâm ẩn danh" : item.donorName || "Nhà hảo tâm",
        note: item.message || "Quyên góp trực tuyến qua website KnowledgeBridge",
        amount: Number(item.amount) || 0,
        isLocal: true
      };
    });

    return mappedStored.concat(NVC.baseTransactions);
  };
})();
