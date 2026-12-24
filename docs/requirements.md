# ĐẶC TẢ DỰ ÁN WEBSITE TĨNH — BÀI KẾT THÚC HỌC PHẦN THIẾT KẾ WEB CƠ BẢN

## 1. Thông tin chung & Bối cảnh
- **Chủ đề:** Website thiện nguyện gây quỹ xây điểm trường cho trẻ em vùng cao.
- **Tên tổ chức (tạm thời, dễ tìm & thay thế sau):** Nắng Vùng Cao.
- **Slogan (tạm thời):** "Góp gạch xây trường, ươm mầm tri thức vùng cao".
- **Phạm vi thực hiện:** Toàn bộ giao diện phía **Người dùng cuối** (khách vãng lai + thành viên/nhà hảo tâm đã đăng nhập). Chưa cần làm hoặc nối luồng giao diện Admin ở giai đoạn này.
- **Ngôn ngữ hiển thị:** 100% tiếng Việt (kể cả nhãn nút như "Quyên góp ngay", "Đăng nhập", "Tìm kiếm").
- **Mục tiêu bảo vệ cuối kỳ:** Mọi thành phần giao diện và tương tác đều phải tuân thủ chặt chẽ các nguyên lý trong *Bài giảng Thiết kế Web cơ bản (PTIT)* để giải thích khi thi vấn đáp.

## 2. Ràng buộc công nghệ bắt buộc
- **Stack duy nhất:** Thuần **HTML5, CSS3, JavaScript (ES6+)** tĩnh.
- **Cấm tuyệt đối:** Không dùng React, Vue, Tailwind CSS, Bootstrap, shadcn/ui, Radix UI hay công cụ build (Webpack/Vite). Không kích hoạt skill `ui-styling`. Không dùng Backend hay CSDL.
- **Chạy độc lập & Xuất Figma sạch:**
  - Dùng hoàn toàn **đường dẫn tương đối** giữa trang gốc (`index.html`) và thư mục `pages/`.
  - Viết trực tiếp mã HTML ngữ nghĩa cho `<header>` và `<footer>` trong từng trang (không dùng `fetch()` nạp template HTML) để trang mở được cả qua giao thức `file://`, máy chủ tĩnh và nhập trực tiếp vào plugin `open-htmltofigma` mà không vỡ cấu trúc.
  - Tránh các thuộc tính CSS không tương thích khi xuất sang Figma (`clip-path`, `skew`, biến dạng 3D, `mask` phức tạp).
- **Responsive (bắt buộc đủ 3 mốc, tuyệt đối không xuất hiện thanh cuộn ngang):**
  - Desktop: `>= 1024px` (thiết kế chuẩn `1440px`).
  - Tablet: `768px – 1023px` (kiểm thử ở `768px`, lưới co về 2 cột).
  - Mobile: `< 768px` (thiết kế chuẩn `390px`, xếp 1 cột dọc, menu chuyển thành nút đóng/mở gọn).
- **Thẻ ngữ nghĩa & Accessibility:** Dùng `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`; ưu tiên thẻ `<a>` cho mọi liên kết điều hướng thay vì `<button>`.

## 3. Nguyên tắc Thiết kế UI/UX bắt buộc (Chuẩn bài giảng PTIT)
- **Kiến trúc thông tin:** Phân cấp **cây rộng (Wide Hierarchy)**, bảo đảm **nguyên tắc 3-Click** (tối đa 3 lần nhấp chuột từ Trang chủ đến trang đích sâu nhất).
- **Nguyên tắc 7 ± 2:** Thanh điều hướng chính và mỗi menu xổ xuống chứa **tối đa 7 mục**.
- **Hệ thống điều hướng 4 lớp (nhất quán vị trí trên mọi trang):**
  1. *Điều hướng tiện ích (Utility Bar trên cùng):* Ô nhập tìm kiếm **luôn hiển thị sẵn** với độ rộng khoảng **27 ký tự** (hiển thị ~90% truy vấn theo chuẩn Jakob Nielsen; bấm Enter chuyển đến trang Công trình và lọc kết quả), nút **Liên hệ**, nút **Đăng nhập** (khi đã đăng nhập tự đổi thành tên tài khoản và trỏ về `pages/account.html`).
  2. *Điều hướng chính (Main Navbar):* Logo góc trái (liên kết về Trang chủ), **5 mục điều hướng chính** (Về chúng tôi, Công trình, Tham gia cùng chúng tôi, Tài chính, Tin tức), và nút CTA **Quyên góp ngay** nổi bật ở góc phải.
  3. *Điều hướng vị trí (phụ):* Kết hợp ngay dưới điều hướng chính dạng **Horizontal Dropdown Menu** khi di chuột hoặc bấm chọn.
  4. *Định vị & Footer:* Mọi trang con đều có **Breadcrumb** (`Trang chủ > ...`), tô sáng trạng thái mục đang chọn trên menu; có nút **Lên đầu trang (Back-to-top)** ở góc dưới màn hình; Footer chứa **Sitemap dạng cột liên kết gọn** kèm liên kết mở trang Sitemap riêng.
- **Trang chủ (Above the fold & Độ dài):**
  - Không làm trang quá dài (vì đa số người dùng ít cuộn ở lần đầu); cô đọng trong **4–5 khối** rõ ràng: Hero → Số liệu tác động → 3 công trình tiêu biểu → Kêu gọi đồng hành/quyên góp → Footer.
  - Màn hình đầu tiên phải truyền đạt ngay trong 8–10 giây: **Tên tổ chức**, **Giá trị cốt lõi**, **Danh mục chính** và **CTA Quyên góp ngay**.
  - Khu vực Hero áp dụng **bố cục tam giác** (3 đỉnh: Logo — Tiêu đề/Ảnh trẻ em — Nút Quyên góp ngay) kết hợp **cân bằng không đối xứng** giữa ảnh trẻ em và khối văn bản.
- **Màu sắc:**
  - Chủ đạo **Xanh lam** và **Trắng** (nền trắng/rất sáng để làm nổi bật nội dung chính).
  - Toàn bộ website dùng **tối đa 5 màu** (khai báo bằng biến CSS trong `css/variables.css` theo 3 lớp primitive → semantic → component).
  - Nút CTA **Quyên góp ngay** dùng màu nhấn tương phản cao (ví dụ cam ấm), rõ ràng nhưng không thiết kế giống banner quảng cáo nhấp nháy.
  - Giữ độ tương phản chữ/nền cao, phân biệt yếu tố bằng ít nhất 2 thuộc tính màu (Hue + Lightness).
- **Văn bản (Typography):**
  - Chỉ dùng **chữ không chân (Sans-serif)** hỗ trợ tiếng Việt tốt (ưu tiên `Be Vietnam Pro` từ Google Fonts kèm font dự phòng hệ thống).
  - Tối đa **2 font chữ** và **tối đa 3 màu chữ** toàn trang.
  - **Cấm dùng màu xanh lam cho chữ đoạn văn bản thường**; dành màu xanh lam/gạch chân cho siêu liên kết văn bản để đúng quy ước nhận diện.
- **Định luật Fitt & Khoảng trắng:**
  - Diện tích bấm nút và liên kết rộng rãi (tối thiểu cao `44px`), mở rộng vùng click ra toàn bộ khung nút/item menu.
  - Nhóm các nút cùng chức năng gần nhau, chừa khoảng trống an toàn giữa các nút dễ bấm nhầm (như Hủy / Xác nhận).
  - Tận dụng siêu điểm ảnh (cạnh/góc màn hình) cho thanh điều hướng dính đầu trang và nút Back-to-top.
  - Giữ khoảng trắng rộng rãi giữa các đoạn văn và lề hai bên trái–phải của khung nội dung (`max-width: 1200px`).
- **Biểu mẫu (Form):**
  - Nhãn (`<label>`) **luôn đặt phía trên** ô nhập liệu (không đặt bên trái thành 2 cột).
  - Kiểm tra hợp lệ dữ liệu bằng JavaScript, báo lỗi rõ ràng ngay dưới từng trường.
  - Gửi thành công tự chuyển sang **Trang Exit cảm ơn** (`pages/thank-you.html`).
- **Hình ảnh Placeholder:**
  - Tạo sẵn các ảnh khung giữ chỗ bằng SVG sạch lưu trong `assets/images/` (không dùng link ảnh ngoài dễ lỗi).
  - Trên mỗi khung placeholder ghi rõ: **chủ đề ảnh, kích thước px chuẩn, tỷ lệ (16:9, 4:3, 3:2) và ghi chú hướng nhìn khuôn mặt chuẩn *looking room*** (ví dụ ảnh Hero: trẻ em bên phải, ánh mắt hướng sang trái về phía tiêu đề và nút CTA) để sinh viên tự thay ảnh thật sau.

## 4. Danh sách 14 trang cần xây dựng (Khớp Sơ đồ IA)
1. `index.html` — **Trang chủ (Trang gốc):** Hero bố cục tam giác cân bằng không đối xứng, 4 số liệu tác động, 3 công trình đang kêu gọi, khối kêu gọi tham gia/đồng hành.
2. `pages/about.html` — **Về chúng tôi (Trang nội dung + Điều hướng nội bộ):** Gồm 3 phần có neo `#chung-toi-la-ai`, `#chung-toi-lam-gi`, `#dia-ban-hoat-dong` kèm mục lục nhảy nhanh đầu trang và từ dropdown menu.
3. `pages/projects.html` — **Danh sách công trình (Trang nội dung):** Hiển thị lưới công trình từ `js/data/projects.js`, có bộ lọc theo khu vực/trạng thái và nhận từ khóa tìm kiếm `?q=` từ thanh tìm kiếm trên cùng.
4. `pages/project-detail.html` — **Chi tiết công trình & Quyên góp riêng (Trang nhiệm vụ):** Đọc `?id=` để hiển thị tiến độ xây dựng, câu chuyện dự án, danh sách nhà hảo tâm gần đây và form quyên góp gắn riêng cho công trình đó.
5. `pages/volunteer.html` — **Trở thành thành viên (Trang nhiệm vụ):** Giới thiệu vai trò tình nguyện viên + Form đăng ký tham gia (nhãn phía trên, kiểm tra JS, gửi xong sang Trang Exit).
6. `pages/partner.html` — **Hợp tác doanh nghiệp (Trang nội dung & nhiệm vụ):** Giới thiệu lợi ích/3 gói đồng hành xây trường cho doanh nghiệp + Form gửi đề xuất hợp tác gọn nhẹ.
7. `pages/donate.html` — **Quyên góp chung (Trang nhiệm vụ):** Form quyên góp chung cho quỹ (chọn mức tiền nhanh hoặc tự nhập, chọn phương thức mô phỏng, thông tin người đóng góp, ghi nhận vào `localStorage` để hiện trong tài khoản nếu đã đăng nhập).
8. `pages/finance.html` — **Tài chính (Trang tài nguyên/tệp):** Gồm 2 mục có neo `#sao-ke` (Bảng sao kê minh bạch từ `js/data/finance.js`, hỗ trợ lọc theo công trình/tìm tên) và `#bao-cao` (Danh sách báo cáo tài chính kèm nút tải file PDF mẫu trong `assets/docs/`).
9. `pages/news.html` — **Tin tức (Trang điều hướng liên kết ngoài):** Danh sách bài viết báo chí về hoạt động xây trường; mỗi liên kết mở sang tab mới kèm biểu tượng nhận diện rõ là liên kết ngoài website.
10. `pages/contact.html` — **Liên hệ (Trang nhiệm vụ):** Thông tin liên hệ (địa chỉ, hotline, email, giờ làm việc) + Form gửi lời nhắn (gửi xong sang Trang Exit).
11. `pages/login.html` — **Đăng nhập (Trang nhiệm vụ):** Đăng nhập mô phỏng cho Người dùng cuối (có nút "Dùng tài khoản demo" điền sẵn email/mật khẩu để thuyết trình nhanh), lưu trạng thái vào `localStorage` và chuyển về `pages/account.html`.
12. `pages/account.html` — **Tài khoản cá nhân:** Hiển thị hồ sơ nhà hảo tâm demo, lịch sử các lần đã quyên góp (gộp dữ liệu mẫu + các lần vừa quyên góp mới trên trình duyệt), công trình đang theo dõi và nút Đăng xuất.
13. `pages/thank-you.html` — **Trang Cảm ơn (Trang Exit):** Đọc thông tin giao dịch/đăng ký vừa thực hiện từ `sessionStorage` để hiển thị xác nhận cụ thể, các bước tiếp theo và nút quay về Trang chủ.
14. `pages/sitemap.html` — **Sơ đồ trang web (Sitemap phân cấp):** Liệt kê đầy đủ toàn bộ các trang theo đúng 5 nhánh + nhóm tiện ích; dùng JavaScript đọc tham số `?from=` (hoặc `document.referrer`) để tự động tô sáng nổi bật đúng trang người dùng vừa rời đi.

## 5. Cấu trúc thư mục dự án
```text
web_kthp/
├── index.html
├── pages/           # 13 trang con HTML
├── assets/
│   ├── images/      # Logo SVG + các khung ảnh placeholder SVG có chú thích looking room
│   └── docs/        # 2-3 file PDF báo cáo tài chính mẫu để kiểm thử nút tải
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── main.css     # Header, Utility Bar, Dropdown, Breadcrumb, Footer, Button, Form, Responsive
│   └── pages/       # CSS riêng gọn nhẹ cho từng nhóm trang khi cần
├── js/
│   ├── data/        # projects.js, finance.js, news.js (mock data)
│   ├── auth.js      # Giả lập đăng nhập/đăng xuất người dùng cuối & cập nhật thanh tiện ích
│   └── main.js      # Dropdown, Mobile menu, Tìm kiếm, Back-to-top, Validation form, Sitemap highlight
└── docs/
    └── requirements.md
