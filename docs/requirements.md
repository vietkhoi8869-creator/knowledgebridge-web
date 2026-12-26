# ĐẶC TẢ DỰ ÁN WEBSITE TĨNH — BÀI KẾT THÚC HỌC PHẦN THIẾT KẾ WEB CƠ BẢN

## 1. Thông tin chung & Bối cảnh
- **Chủ đề:** Website thiện nguyện gây quỹ xây điểm trường cho trẻ em vùng cao.
- **Tên tổ chức:** KnowledgeBridge (Quỹ xây trường thiện nguyện).
- **Slogan:** "Góp gạch xây trường, ươm mầm tri thức vùng cao".
- **Email liên hệ mẫu:** `lienhe@knowledgebridge.org.vn`.
- **Phạm vi thực hiện:** Toàn bộ giao diện phía **Người dùng cuối** (khách vãng lai + thành viên/nhà hảo tâm đã đăng nhập). Chưa cần làm hoặc nối luồng giao diện Admin ở giai đoạn này.
- **Ngôn ngữ hiển thị:** 100% tiếng Việt (kể cả nhãn nút như "Quyên góp ngay", "Đăng nhập", "Tìm kiếm").
- **Mục tiêu bảo vệ cuối kỳ:** Mọi thành phần giao diện và tương tác đều phải tuân thủ chặt chẽ các nguyên lý trong *Bài giảng Thiết kế Web cơ bản (PTIT)* kết hợp ngôn ngữ thị giác sáng thoáng, trang nhã xanh lục bảo – kem ấm để làm nổi bật hình ảnh thực tế trẻ em vùng cao khi thay ảnh chụp thật.

## 2. Ràng buộc công nghệ bắt buộc
- **Stack duy nhất:** Thuần **HTML5, CSS3, JavaScript (ES6+)** tĩnh.
- **Cấm tuyệt đối:** Không dùng React, Vue, Tailwind CSS, Bootstrap, shadcn/ui, Radix UI hay công cụ build (Webpack/Vite). Không kích hoạt skill `ui-styling`. Không dùng Backend hay CSDL.
- **Chạy độc lập qua `file://` & Xuất Figma sạch:**
  - Dùng hoàn toàn **đường dẫn tương đối** giữa trang gốc (`index.html`) và thư mục `pages/`.
  - Nạp script theo thứ tự bằng `<script defer>` gắn namespace chung `window.NVC` (không dùng ES Module `type="module"`) để chạy mượt trên cả `file://` lẫn máy chủ tĩnh mà không bị chặn CORS.
  - Viết trực tiếp mã HTML ngữ nghĩa cho `<header>` và `<footer>` trong từng trang (không dùng `fetch()` nạp template HTML) để nhập trực tiếp vào plugin `open-htmltofigma` không vỡ cấu trúc.
  - Tránh các thuộc tính CSS không tương thích khi xuất sang Figma (`clip-path`, `skew`, biến dạng 3D, `mask` phức tạp).
- **Responsive (bắt buộc đủ 3 mốc + kiểm thử laptop `1366×768`, tuyệt đối không xuất hiện thanh cuộn ngang):**
  - Desktop/Laptop: `>= 1024px` (thiết kế chuẩn `1440px` và kiểm thử above-the-fold ở `1366×768`).
  - Tablet: `768px – 1023px` (kiểm thử ở `768px`, lưới co về 2 cột).
  - Mobile: `< 768px` (thiết kế chuẩn `390px`, xếp 1 cột dọc, menu chuyển thành nút đóng/mở gọn).
- **Thẻ ngữ nghĩa & Accessibility:** Dùng `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`; ưu tiên thẻ `<a>` cho mọi liên kết điều hướng thay vì `<button>`.

## 3. Hệ thống Thiết kế & Nguyên tắc UI/UX (Xanh Lục Bảo – Kem Ấm × Chuẩn PTIT)
- **Kiến trúc thông tin:** Phân cấp **cây rộng (Wide Hierarchy)**, bảo đảm **nguyên tắc 3-Click** (tối đa 3 lần nhấp chuột từ Trang chủ đến trang đích sâu nhất) và **nguyên tắc 7 ± 2** (đúng 5 mục điều hướng chính, tối đa 4 mục trong mỗi dropdown).
- **Hệ thống 5 màu gốc xanh lục bảo – kem ấm (khóa chặt trong `css/variables.css`, 0 mã HEX cứng ngoài tệp này):**
  1. `--color-emerald-700: #167E4D` (Xanh lục bảo): Chữ nhấn `Bridge` trên Header, **nút CTA độc quyền "Quyên góp ngay"**, thanh tiến độ, số tiền đã góp, liên kết trong đoạn văn bản và màu chữ khi hover trên Header (`5.09:1` trên trắng, `4.71:1` trên kem).
  2. `--color-forest-900: #0E3B26` (Xanh rừng sâu): Nền Thanh thống kê (Trust Strip), nền Footer và viền nhấn trạng thái lỗi biểu mẫu (`12.56:1` với chữ trắng).
  3. `--color-white: #FFFFFF` (Trắng tinh khiết): Nền Header, Hero, khối Quy trình 3 bước, thẻ công trình, nút `↑ Đầu trang` và chữ chính trên nền tối `#0E3B26`.
  4. `--color-cream-50: #F8F6F0` (Kem ấm): Nền khu vực Công trình, nền khung ảnh placeholder, nền hộp báo lỗi và nền trang tìm kiếm `pages/projects.html`.
  5. `--color-ink-900: #16241D` (Đen ánh rêu): Màu chữ chính trên nền sáng. Chữ phụ trên nền sáng dùng `rgba(22, 36, 29, 0.68)`; đường kẻ/viền thẻ/rãnh thanh tiến độ dùng `rgba(22, 36, 29, 0.14)`; viền ô input mặc định dùng `rgba(22, 36, 29, 0.42)`; chữ phụ trên nền tối `#0E3B26` dùng `rgba(255, 255, 255, 0.78)`.
- **Cặp 2 font tiếng Việt (Google Fonts + fallback hệ thống):**
  - **Tiêu đề (`h1`, `h2`, `h3`, tiêu đề cột Footer):** `'Lora'` (Serif, weights `500/600/700` + `italic 600/700`). Cụm chữ in nghiêng trong H1/H2 giữ màu chữ chính `#16241D`, không gạch chân.
  - **Nội dung, menu, nút bấm, biểu mẫu, số liệu `tabular-nums`:** `'Inter'` (Sans-serif, weights `400/500/600`).
- **Quy ước nhận diện liên kết (3 nhóm chuẩn hóa tại `css/main.css`):**
  - UI Links & Điều hướng (Header, dropdown, Footer, nút bấm, thẻ công trình, link hành động độc lập): **không gạch chân** ở cả mặc định lẫn `:hover`, đổi màu/nền rõ khi `:hover` và giữ `:focus-visible`.
  - Breadcrumb: **không gạch chân**; cấp cha dùng chữ phụ `font-weight: 400` đổi màu rõ sang `#167E4D` khi `:hover`; trang hiện tại (`aria-current="page"`) màu `#16241D`, `font-weight: 600`.
  - Inline Links trong đoạn văn xuôi `<p>`: gắn class `.inline-link` để **giữ gạch chân thường trực** (`text-underline-offset: 3px`) đạt WCAG 1.4.1, đổi sang `#0E3B26` khi `:hover`.
- **Hệ thống điều hướng (Header 1 tầng trắng `#FFFFFF` + Dropdown neo trái `left: 0` + Breadcrumb + Footer `#0E3B26`):**
  1. *Header 1 tầng nền trắng `#FFFFFF` dính đầu trang:* Logo `./assets/images/logo-mark.png` (hoặc `../assets/images/logo-mark.png` trong `pages/`) kích thước `40×40px` bo tròn `50%` kèm chữ Lora đậm `Knowledge` (`#16241D`) + `Bridge` (`#167E4D`) bên trái (và gắn làm favicon trong `<head>`); 5 mục menu ở giữa (*Về chúng tôi* có dropdown chỉ gồm đúng 3 mục neo nội bộ: *Chúng tôi là ai*, *Chúng tôi làm gì*, *Địa bàn hoạt động* — KHÔNG đưa *Liên hệ* lên Header; *Công trình* bấm thẳng không mũi tên; *Tham gia cùng chúng tôi* có dropdown; *Tài chính* bấm thẳng không mũi tên; *Tin tức* bấm thẳng); bên phải gồm nút Kính lúp tròn `44×44px` trỏ `pages/projects.html?focus=search`, *Đăng nhập* (tự đổi thành tên tài khoản khi đăng nhập) và nút CTA độc quyền `Quyên góp ngay` (`#167E4D`).
  2. *Dropdown thẻ trắng bo `16px`:* 2 dropdown (*Về chúng tôi*, *Tham gia cùng chúng tôi*) đều neo trái theo nút cha (`left: 0; right: auto`) mở xuôi chiều đọc từ trái sang phải, không đẩy `<main>`, mỗi dòng cao `>= 44px`, hỗ trợ chạm mở trên Mobile/Tablet.
  3. *Định vị & Footer:* Breadcrumb trên các trang con; nút **↑ Đầu trang** nền `#FFFFFF`, chữ `#16241D`, viền mảnh kèm bóng đổ nhẹ (chỉ hiện khi cuộn `> 400px`, không che chữ Footer); Footer 4 cột nền `#0E3B26` (cột 1 hiển thị `logo-mark.png` `36×36px` trên nền tròn `#FFFFFF` `padding: 2px` cạnh chữ `KnowledgeBridge` trắng cân bằng 3 cột còn lại, chữ phụ `rgba(255,255,255,0.78)`, dải đáy chỉ giữ dòng bản quyền `© 2026 Quỹ xây trường thiện nguyện KnowledgeBridge.`, không dùng trang Sitemap riêng).
- **Trang chủ `index.html` (Nhịp xen kẽ 5 tầng):**
  1. *Tầng 1 — Hero nền `#FFFFFF`:* Tiêu đề `H1` font `Lora` ngắt dòng gọn chuẩn tiếng Việt (`Góp gạch xây trường,` / *`ươm mầm tri thức vùng cao`*), mô tả cam kết minh bạch, nút CTA độc quyền `Quyên góp ngay` (`#167E4D`), link phụ `Xem các điểm trường →`; cột phải là lưới **staggered masonry 2 cột gồm 6 khung ảnh bo `16px`**.
  2. *Tầng 2 — Trust Strip nền `#0E3B26`:* Cắt ngang toàn màn hình ngay dưới Hero (cùng Hero nằm gọn trong khung nhìn laptop `1366×768`), 4 cụm số liệu chữ trắng + chữ phụ `rgba(255,255,255,0.78)`.
  3. *Tầng 3 — Công trình đang kêu gọi trên nền `#F8F6F0`:* 3 thẻ công trình trắng bo `16px`, ảnh `16:9` có nhãn viên thuốc trắng viền mảnh góc trên trái, thanh tiến độ `#167E4D` trên track `rgba(22,36,29,0.14)`, đáy chia 2 bên (*số tiền đã góp `#167E4D` đậm + "trên mục tiêu"* / *"X lượt ủng hộ"*), không nút đáy thẻ; kèm nút trắng viên thuốc `"Xem tất cả 6 công trình →"`.
  4. *Tầng 4 — Quy trình minh bạch 3 bước tĩnh nằm ngang trên nền `#FFFFFF`:* 3 thẻ nền `#FFFFFF` viền mảnh bo `16px`, vòng số `01`/`02`/`03` nền `#F8F6F0` viền mảnh chữ `#16241D`, kèm 1 liên kết sang `pages/finance.html`.
  5. *Tầng 5 — Footer Sitemap 4 cột nền `#0E3B26`.*
- **Biểu mẫu (Form — chốt sẵn cho Chặng B & C):**
  - Nhãn (`<label>`) luôn đặt phía trên ô nhập liệu; vùng chạm `>= 44px`.
  - `:focus` của ô input dùng `border: 1px solid #167E4D` kèm `outline: 2px solid rgba(22, 126, 77, 0.22); outline-offset: 2px`.
  - Trạng thái lỗi: input dùng `border: 2px solid #0E3B26` nền `#F8F6F0`; thông báo lỗi nền `#F8F6F0`, `border-left: 4px solid #0E3B26`, icon tam giác cảnh báo SVG và tiền tố in đậm **"Lỗi:"**.
  - Gửi quyên góp thành công hiển thị **Biên nhận xác nhận ngay trong `<dialog>`** (2 trạng thái Biểu mẫu → Biên nhận, không tách trang `thank-you.html`).
- **Hình ảnh Placeholder tối giản:**
  - Dùng SVG nền kem ấm `#F8F6F0` trung tính, icon máy ảnh nét mảnh và 1 dòng chú thích kích thước/chủ đề/hướng nhìn *looking room* gọn nhẹ để sinh viên thay ảnh chụp thật vùng cao sau này.

## 4. Danh sách 13 trang cần xây dựng (Khớp Sơ đồ IA — bỏ trang Sitemap riêng)
1. `index.html` — **Trang chủ (Trang gốc):** 5 tầng xen kẽ (`#FFFFFF` → `#0E3B26` → `#F8F6F0` → `#FFFFFF` → `#0E3B26`).
2. `pages/about.html` — **Về chúng tôi (Trang nội dung + Điều hướng nội bộ):** 3 phần có neo `#chung-toi-la-ai`, `#chung-toi-lam-gi`, `#dia-ban-hoat-dong` kèm mục lục nhảy nhanh.
3. `pages/projects.html` — **Danh sách công trình (Trang tìm kiếm & lọc):** Lưới 6 công trình trên nền `#F8F6F0`, ô tìm kiếm (`?focus=search` tự focus, `?q=` tự lọc) và thanh lọc viên thuốc theo trạng thái/khu vực.
4. `pages/project-detail.html` — **Chi tiết công trình & Quyên góp riêng (Trang nhiệm vụ):** Đọc `?id=`, hiển thị tiến độ, câu chuyện, bảng dự toán, nhà hảo tâm gần đây và hộp thoại `<dialog>` quyên góp riêng.
5. `pages/volunteer.html` — **Trở thành thành viên (Trang nhiệm vụ):** Giới thiệu vai trò tình nguyện viên + Form đăng ký tham gia.
6. `pages/partner.html` — **Hợp tác doanh nghiệp (Trang nội dung & nhiệm vụ):** 3 gói đồng hành xây trường + Form đề xuất hợp tác.
7. `pages/donate.html` — **Quyên góp chung (Trang nhiệm vụ):** Form quyên góp chung, ghi nhận vào `localStorage` để đồng bộ với tài khoản và sao kê.
8. `pages/finance.html` — **Tài chính (Trang tài nguyên/tệp):** 2 mục neo `#sao-ke` (lọc bảng sao kê) và `#bao-cao` (tải file PDF mẫu trong `assets/docs/`).
9. `pages/news.html` — **Tin tức (Trang điều hướng liên kết ngoài):** Danh sách bài báo chí mở tab mới kèm biểu tượng liên kết ngoài.
10. `pages/contact.html` — **Liên hệ (Trang nhiệm vụ):** Thông tin liên hệ + Form gửi lời nhắn (truy cập từ cột *Chung tay hành động* trong *Footer*).
11. `pages/login.html` — **Đăng nhập (Trang nhiệm vụ):** Đăng nhập mô phỏng kèm nút "Dùng tài khoản demo", lưu `localStorage` và chuyển về `pages/account.html`.
12. `pages/account.html` — **Tài khoản cá nhân:** Hồ sơ nhà hảo tâm demo, lịch sử quyên góp (gộp dữ liệu mẫu + khoản mới), công trình đang theo dõi và nút Đăng xuất.

## 5. Cấu trúc thư mục dự án
```text
web_kthp/
├── index.html
├── pages/           # 13 trang con HTML
├── assets/
│   ├── images/      # logo-mark.png (Header 40px, Footer 36px nền tròn trắng, Favicon) + 6 ảnh Hero masonry + 6 ảnh công trình + 2 ảnh About (#F8F6F0)
│   └── docs/        # 2-3 file PDF báo cáo tài chính mẫu để kiểm thử nút tải
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── main.css     # Header 1 tầng, Dropdown neo trái 16px, Card, Form (:focus/error), Footer #0E3B26
│   └── pages/       # home.css, content.css, tasks.css
├── js/
│   ├── data/        # projects.js, finance.js, news.js (window.NVC mock data)
│   ├── auth.js      # Giả lập đăng nhập/đăng xuất người dùng cuối & cập nhật Header
│   └── main.js      # Dropdown chuột/cảm ứng, Mobile menu, Back-to-top, Card hydration, Validation form
└── docs/
    └── requirements.md
```
