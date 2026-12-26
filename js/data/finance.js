/* ==========================================================================
   DỮ LIỆU TÀI CHÍNH & SAO KÊ MINH BẠCH — KNOWLEDGEBRIDGE
   Namespace: window.NVC (nạp qua <script defer> tương thích file://)
   - type: "in" (Khoản thu) | "out" (Khoản chi giải ngân kèm voucherUrl PDF)
   - NVC.getAllTransactions(): tự động gộp giao dịch mới từ localStorage lên đầu
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});

  /* 24 giao dịch thu / chi gắn mã công trình KB-2026-01 đến KB-2026-06 */
  NVC.baseTransactions = [
    {
      date: "24/12/2026",
      code: "KB260124",
      projectId: "nam-po-dien-bien",
      projectCode: "KB-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "in",
      amount: 5000000,
      actor: "Phạm Hoàng Nam",
      note: "Ủng hộ chặng nước rút đổ móng điểm trường Nậm Pồ"
    },
    {
      date: "22/12/2026",
      code: "KB260123",
      projectId: "lung-cu-ha-giang",
      projectCode: "KB-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "in",
      amount: 120000000,
      actor: "Liên minh Doanh nghiệp Xây dựng Miền Bắc",
      note: "Tài trợ đợt 2 tường gạch giữ nhiệt điểm trường Lô Lô Chải"
    },
    {
      date: "20/12/2026",
      code: "KB260122",
      projectId: "lung-cu-ha-giang",
      projectCode: "KB-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "in",
      amount: 2000000,
      actor: "Nguyễn Minh Anh",
      note: "Góp gạch cho các bé Lũng Cú"
    },
    {
      date: "19/12/2026",
      code: "KB260121",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "KB-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "in",
      amount: 85000000,
      actor: "Quỹ Cộng Đồng Trẻ Hà Nội",
      note: "Đồng hành hạng mục san nền và kè đá chống sạt lở"
    },
    {
      date: "18/12/2026",
      code: "KB260120",
      projectId: "lung-cu-ha-giang",
      projectCode: "KB-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "in",
      amount: 15000000,
      actor: "Công ty TNHH Giải pháp Số Việt",
      note: "Đồng hành xây dựng bếp ăn bán trú"
    },
    {
      date: "17/12/2026",
      code: "KB260119",
      projectId: "moc-chau-son-la",
      projectCode: "KB-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "out",
      amount: 115000000,
      actor: "Đơn vị thi công Xây dựng Sơn La",
      note: "Giải ngân đợt 2: hoàn thiện mái tôn xốp cách nhiệt và hệ cửa kính",
      voucherUrl: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      voucherLabel: "Chứng từ PDF"
    },
    {
      date: "17/12/2026",
      code: "KB260118",
      projectId: "lung-cu-ha-giang",
      projectCode: "KB-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "in",
      amount: 500000,
      actor: "Nhà hảo tâm ẩn danh",
      note: "Chúc điểm trường sớm khởi công trước mùa mưa"
    },
    {
      date: "16/12/2026",
      code: "KB260117",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "KB-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "in",
      amount: 10000000,
      actor: "Nhóm Cựu sinh viên Bưu chính",
      note: "Góp quỹ xây trường vùng cao khóa D22"
    },
    {
      date: "15/12/2026",
      code: "KB260116",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "KB-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "in",
      amount: 1000000,
      actor: "Trần Quốc Bảo",
      note: "Ủng hộ các em Mù Cang Chải"
    },
    {
      date: "14/12/2026",
      code: "KB260115",
      projectId: "nam-po-dien-bien",
      projectCode: "KB-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "in",
      amount: 165000000,
      actor: "Tập đoàn Vật liệu Xanh Việt Nam",
      note: "Tài trợ phần móng và khung thép 3 phòng học Bản Huổi Thanh"
    },
    {
      date: "12/12/2026",
      code: "KB260114",
      projectId: "nam-po-dien-bien",
      projectCode: "KB-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "in",
      amount: 1500000,
      actor: "Nguyễn Minh Anh",
      note: "Tiếp sức thầy trò Nậm Pồ"
    },
    {
      date: "10/12/2026",
      code: "KB260113",
      projectId: "sin-ho-lai-chau",
      projectCode: "KB-2026-05",
      projectName: "Điểm trường Mầm non Phăng Sô Lin",
      type: "out",
      amount: 120000000,
      actor: "HTX Vật liệu Xây dựng Lai Châu",
      note: "Giải ngân đợt 1: gạch không nung, xi măng và thép xây phần thô",
      voucherUrl: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      voucherLabel: "Chứng từ PDF"
    },
    {
      date: "08/12/2026",
      code: "KB260112",
      projectId: "sin-ho-lai-chau",
      projectCode: "KB-2026-05",
      projectName: "Điểm trường Mầm non Phăng Sô Lin",
      type: "in",
      amount: 180000000,
      actor: "Hội Doanh nhân Trẻ Tây Bắc",
      note: "Góp hoàn tất kinh phí xây 2 phòng học giữ nhiệt Sìn Hồ"
    },
    {
      date: "04/12/2026",
      code: "KB260111",
      projectId: "lung-cu-ha-giang",
      projectCode: "KB-2026-01",
      projectName: "Điểm trường Mầm non Bản Lô Lô Chải",
      type: "in",
      amount: 3000000,
      actor: "Bùi Quang Huy",
      note: "Góp bàn ghế gỗ cho lớp mầm non"
    },
    {
      date: "01/12/2026",
      code: "KB260110",
      projectId: "moc-chau-son-la",
      projectCode: "KB-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "out",
      amount: 45000000,
      actor: "Xưởng Mộc Trường Học Hòa Bình",
      note: "Thanh toán 20 bộ bàn ghế học sinh tiểu học và tủ sách lớp học",
      voucherUrl: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      voucherLabel: "Chứng từ PDF"
    },
    {
      date: "26/11/2026",
      code: "KB260109",
      projectId: "nam-po-dien-bien",
      projectCode: "KB-2026-03",
      projectName: "Điểm trường Bản Huổi Thanh",
      type: "in",
      amount: 22000000,
      actor: "Tập thể Phòng Kỹ thuật VietTech",
      note: "Ủng hộ phòng nghỉ công vụ cho giáo viên cắm bản"
    },
    {
      date: "20/11/2026",
      code: "KB260108",
      projectId: "mu-cang-chai-yen-bai",
      projectCode: "KB-2026-02",
      projectName: "Điểm trường Tiểu học Dế Xu Phình",
      type: "in",
      amount: 2500000,
      actor: "Đỗ Lan Phương",
      note: "Mừng ngày Nhà giáo Việt Nam 20/11 gửi thầy cô vùng cao"
    },
    {
      date: "14/11/2026",
      code: "KB260107",
      projectId: "moc-chau-son-la",
      projectCode: "KB-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "out",
      amount: 155000000,
      actor: "Đơn vị thi công Xây dựng Sơn La",
      note: "Giải ngân đợt 1: san nền, đổ móng và xây tường 2 phòng học",
      voucherUrl: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      voucherLabel: "Chứng từ PDF"
    },
    {
      date: "05/11/2026",
      code: "KB260106",
      projectId: "sin-ho-lai-chau",
      projectCode: "KB-2026-05",
      projectName: "Điểm trường Mầm non Phăng Sô Lin",
      type: "in",
      amount: 3000000,
      actor: "Đặng Phương Thảo",
      note: "Chúc các con Sìn Hồ mùa đông ấm áp"
    },
    {
      date: "28/10/2026",
      code: "KB260105",
      projectId: "moc-chau-son-la",
      projectCode: "KB-2026-04",
      projectName: "Điểm trường Bản Pha Luông",
      type: "in",
      amount: 250000000,
      actor: "Quỹ Đồng Hành Doanh Nghiệp Trẻ",
      note: "Tài trợ hoàn tất kinh phí xây dựng điểm trường Pha Luông"
    },
    {
      date: "15/09/2026",
      code: "KB260104",
      projectId: "bao-lac-cao-bang",
      projectCode: "KB-2026-06",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "out",
      amount: 95000000,
      actor: "UBND Xã Kim Cúc & Đơn vị thi công",
      note: "Quyết toán đợt cuối sau nghiệm thu bàn giao 2 phòng học mới",
      voucherUrl: "assets/docs/bao-cao-tai-chinh-nam-2025.pdf",
      voucherLabel: "Chứng từ PDF"
    },
    {
      date: "10/08/2026",
      code: "KB260103",
      projectId: "bao-lac-cao-bang",
      projectCode: "KB-2026-06",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "in",
      amount: 270000000,
      actor: "Tập thể Cán bộ Nhân viên Minh Tâm",
      note: "Tài trợ chính xây dựng điểm trường Bản Khuổi Khon"
    },
    {
      date: "02/08/2026",
      code: "KB260102",
      projectId: "bao-lac-cao-bang",
      projectCode: "KB-2026-06",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "in",
      amount: 25000000,
      actor: "CLB Sách & Hành Động Hà Nội",
      note: "Góp bàn ghế và tủ sách thiếu nhi cho điểm trường Bảo Lạc"
    },
    {
      date: "22/07/2026",
      code: "KB260101",
      projectId: "bao-lac-cao-bang",
      projectCode: "KB-2026-06",
      projectName: "Điểm trường Bản Khuổi Khon",
      type: "out",
      amount: 200000000,
      actor: "Công ty TNHH Xây lắp Cao Bằng",
      note: "Giải ngân đợt 1 & 2 xây dựng hoàn thiện và thiết bị lớp học",
      voucherUrl: "assets/docs/bao-cao-tai-chinh-nam-2025.pdf",
      voucherLabel: "Chứng từ PDF"
    }
  ];

  /* Đúng 2 báo cáo định kỳ khớp 2 file PDF offline trong assets/docs/ */
  NVC.financialReports = [
    {
      id: "bctc-2025",
      title: "Báo cáo tài chính năm 2025",
      period: "Kỳ báo cáo: 01/01/2025 – 31/12/2025",
      totalIn: 2480000000,
      totalOut: 2195000000,
      endingBalance: 285000000,
      filePath: "assets/docs/bao-cao-tai-chinh-nam-2025.pdf",
      fileName: "bao-cao-tai-chinh-nam-2025.pdf"
    },
    {
      id: "bckt-q1-2026",
      title: "Báo cáo kiểm toán Quý 1 / 2026",
      period: "Kỳ báo cáo: 01/01/2026 – 31/03/2026",
      totalIn: 480000000,
      totalOut: 260000000,
      endingBalance: 505000000,
      balanceNote: "Đã gồm 285.000.000 đ số dư cuối năm 2025 chuyển sang",
      filePath: "assets/docs/bao-cao-kiem-toan-quy-1-2026.pdf",
      fileName: "bao-cao-kiem-toan-quy-1-2026.pdf"
    }
  ];

  /* Gộp các giao dịch quyên góp mới trong localStorage lên đầu danh sách sao kê */
  NVC.getAllTransactions = function () {
    const stored = typeof NVC.getStoredDonations === "function" ? NVC.getStoredDonations() : [];
    const projects = Array.isArray(NVC.projects) ? NVC.projects : [];

    const mappedStored = stored.map(function (item) {
      const matched = projects.find(function (p) {
        return p.id === item.projectId;
      });
      return {
        date: item.createdAt || new Date().toLocaleDateString("vi-VN"),
        code: item.txCode || "KB-NEW",
        projectId: item.projectId || "quy-chung",
        projectCode: matched ? matched.code : item.projectCode || "KB-QUY-CHUNG",
        projectName: matched ? matched.title : item.projectTitle || "Quỹ chung KnowledgeBridge",
        type: "in",
        amount: Number(item.amount) || 0,
        actor: item.anonymous ? "Nhà hảo tâm ẩn danh" : item.donorName || "Nhà hảo tâm",
        note: item.message || "Quyên góp trực tuyến qua website KnowledgeBridge",
        isLocal: true
      };
    });

    return mappedStored.concat(NVC.baseTransactions);
  };
})();
