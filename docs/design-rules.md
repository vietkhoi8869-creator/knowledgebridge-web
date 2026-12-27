# QUY TẮC THIẾT KẾ & KỸ THUẬT CỐ ĐỊNH — DỰ ÁN "KNOWLEDGEBRIDGE"
> Quỹ xây cầu dân sinh thiện nguyện KnowledgeBridge — Nhịp cầu Tri thức (tên cũ: Nắng Vùng Cao). Tài liệu khóa chuẩn sau khi hoàn thành Chặng A. Mọi công việc ở Chặng B, Chặng C và sửa lỗi về sau BẮT BUỘC tuân thủ 100%, tuyệt đối không quay lại bảng màu xanh lam-cam, phong cách nền đen Editorial hay thuần đen trắng cũ.

## 1. Kiến trúc Kỹ thuật & Khả năng tương thích
- **Stack bắt buộc:** Thuần HTML5, CSS3, JavaScript ES6+ tĩnh. TUYỆT ĐỐI KHÔNG dùng Tailwind, Bootstrap, React, Vite hay bất kỳ công cụ build nào.
- **Tương thích mở trực tiếp `file://`:**
  - KHÔNG dùng `<script type="module">` (gây lỗi CORS trên `file://`).
  - Nạp script tuần tự bằng `<script defer src="...">` và gắn dữ liệu/hàm dùng chung vào namespace `window.NVC`.
  - Mọi đường dẫn `href`/`src` phải là đường dẫn tương đối; sử dụng `data-root` trên `<body>` (`.` cho `index.html`, `..` cho các tệp trong `pages/`).
- **Tương thích xuất Figma (`open-htmltofigma`):** Cấm dùng `clip-path`, `skew`, `mask`, `mask-image`, `perspective`, `rotate3d`.
- **Kiến trúc CSS Token 3 lớp:** Mọi mã màu, font, spacing, radius, shadow phải khai báo trong `css/variables.css`. **0 mã màu HEX/RGB cứng** trong các file CSS khác (`main.css`, `home.css`, `content.css`, `tasks.css`).
- **Tổ chức file CSS gọn:** Chỉ dùng `reset.css`, `variables.css`, `main.css` và tối đa 3 file CSS theo chặng (`pages/home.css`, `pages/content.css`, `pages/tasks.css`).

## 2. Hệ thống 5 Màu Gốc & 3 Màu Chữ (Phong cách WhyDonate)
Tuyệt đối không phát sinh màu nguyên thủy thứ 6. Mọi màu phụ/viền/nền mờ phải dẫn xuất từ `rgba()` của đúng 5 màu sau:
1. **Xanh lục bảo (`#167E4D`):** Chữ nhấn `Bridge` trên Header, cụm từ nhấn in nghiêng `.heading-accent` trong tiêu đề H1/H2, nút CTA độc quyền Quyên góp ngay, thanh tiến độ (fill), số tiền đã góp, siêu liên kết trong văn bản, màu chữ hover trên Header, viền `:focus` của input.
2. **Xanh rừng sâu (`#0E3B26`):** Nền Thanh thống kê (Trust Strip), nền Footer, viền và vạch nhấn trạng thái lỗi biểu mẫu.
3. **Trắng tinh khiết (`#FFFFFF`):** Nền Header, nền Hero, nền khối Quy trình 3 bước, nền thẻ công trình, nền nút Đầu trang, và chữ chính trên nền tối `#0E3B26` / nút `#167E4D`.
4. **Kem ấm (`#F8F6F0`):** Nền khu vực Công trình, nền chính của các trang danh sách/tìm kiếm (`projects.html`, `news.html`), nền khung ảnh placeholder, nền hộp báo lỗi, nền vòng tròn số `01–03`.
5. **Đen ánh rêu (`#16241D`):** Màu chữ chính trên nền sáng.
- **Dẫn xuất Alpha chuẩn:**
  - Chữ phụ trên nền sáng: `rgba(22, 36, 29, 0.68)` (tương phản > 7:1).
  - Chữ phụ trên nền tối `#0E3B26`: `rgba(255, 255, 255, 0.78)`.
  - Viền thẻ/đường kẻ/rãnh tiến độ: `rgba(22, 36, 29, 0.14)`.
  - Viền ô nhập liệu mặc định: `rgba(22, 36, 29, 0.42)` (tương phản UI >= 3:1).
  - Nền hover viên thuốc Header/Dropdown: `rgba(22, 126, 77, 0.10)`.

## 3. Typography (2 Font tiếng Việt)
- **Tiêu đề (`h1`, `h2`, `h3`, tiêu đề cột Footer):** `'Lora', Georgia, serif` (weights `500`, `600`, `700`, kèm `italic`). Cụm từ nhấn trong H1/H2 dùng chung class `.heading-accent` (`font-style: italic; color: var(--color-emerald-700); text-decoration: none;`) khai báo trong `css/main.css`.
- **Nội dung, Menu, Nút, Biểu mẫu, Bảng số liệu:** `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif` (weights `400`, `500`, `600`). Bắt buộc bật `font-variant-numeric: tabular-nums` cho mọi số tiền, phần trăm, bảng sao kê.
- **Quy tắc `.tabular-nums`:** Chỉ dùng `.tabular-nums` kèm font `Inter`; không áp dụng `.tabular-nums` lên phần tử dùng font `Lora` để tránh lỗi bảng OpenType `tnum` kéo rộng khoảng trắng.
- Độ rộng dòng đọc bài viết dài (`.prose`): giới hạn `max-width: 68ch`.

## 4. Header 1 Tầng, Dropdown, Footer & Thành phần dùng chung
- **Kịch bản xác thực & Trạng thái sau khi đăng nhập (Public-first, KHÔNG nhân bản file HTML):**
  - Chỉ dùng 1 bộ HTML công khai duy nhất. Vào thẳng Trang chủ công khai; bấm `Đăng nhập` -> `pages/login.html` -> phân nhánh Người dùng cuối (`pages/account.html`) và nhánh Admin (chờ ghép nhóm).
  - Khi đăng nhập vai trò nhà hảo tâm, JS lưu phiên vào `localStorage`; `js/main.js` (cùng `js/auth.js`) tự thay liên kết `Đăng nhập` trên Header thành nút viên thuốc gồm avatar tròn `32px` chứa 2 chữ cái viết tắt (`background: rgba(22, 126, 77, 0.14)`, chữ `#167E4D`) đứng cạnh tên ngắn (`white-space: nowrap; max-width: 110px; overflow: hidden; text-overflow: ellipsis;`, tự ẩn phần tên dưới `1200px` để chống tràn Header).
  - Bấm vào nút tài khoản mở dropdown neo phải (`right: 0`) gồm 2 mục: `Hồ sơ & Lịch sử quyên góp` (`pages/account.html`) và `Đăng xuất` (xóa `localStorage`, trả Header về liên kết `Đăng nhập`).
- **Header 1 tầng (`position: sticky; top: 0; background: #FFFFFF`):**
  - Trái: Logo `./assets/images/logo-mark.png` (cho `index.html`) hoặc `../assets/images/logo-mark.png` (cho thư mục `pages/`), kích thước `40×40px` (`object-fit: contain; border-radius: 50%`), đứng cạnh chữ HTML `KnowledgeBridge` dùng font Lora đậm (`Knowledge` màu `#16241D`, `Bridge` nhấn màu `#167E4D`).
  - Favicon trong `<head>`: `<link rel="icon" type="image/png" href="./assets/images/logo-mark.png">` (hoặc `../assets/images/logo-mark.png` cho `pages/`).
  - Giữa: Đúng 4 mục điều hướng chính:
    1. `Về chúng tôi` (dropdown duy nhất trên Header, gồm đúng 3 mục neo nội bộ: Chúng tôi là ai, Chúng tôi làm gì, Địa bàn hoạt động; KHÔNG đưa `Liên hệ` lên Header).
    2. `Công trình` (KHÔNG mũi tên, KHÔNG dropdown — bấm thẳng sang `pages/projects.html`).
    3. `Tài chính` (KHÔNG mũi tên, KHÔNG dropdown — liên kết trực tiếp sang `pages/finance.html` từ trang chủ hoặc `./finance.html` từ `pages/`).
    4. `Tin tức` (liên kết thẳng `pages/news.html`).
  - Phải: Nút Kính lúp tròn `44x44px` có `title="Tìm kiếm công trình cầu"` và `aria-label="Tìm kiếm công trình cầu"`, trỏ thẳng sang `pages/projects.html?focus=search` (từ `index.html`) hoặc `./projects.html?focus=search` (từ `pages/`) + liên kết Đăng nhập (`./pages/login.html` hoặc `./login.html`, chuyển thành nút tài khoản khi đã đăng nhập) + nút CTA viên thuốc `Quyên góp ngay` (`#167E4D`, chữ `#FFFFFF`, trỏ `./pages/donate.html` hoặc `./donate.html`). Trang `pages/projects.html` chỉ tìm kiếm và lọc đối tượng Công trình cầu (không trộn Tin tức để giữ nhất quán schema dữ liệu và bộ lọc).
- **Quy tắc Dropdown:**
  - Header chỉ còn duy nhất **1 dropdown** (`Về chúng tôi`), mở xuôi trái sang phải (`left: 0; right: auto`), dạng overlay `position: absolute` (không đẩy `<main>`).
- **Luồng quyên góp 2 cửa vào đồng nhất (Single Source of Truth qua `window.NVC`):**
  - Cửa vào 1: Nút CTA `Quyên góp ngay` trên Header và Hero -> `pages/donate.html` (biểu mẫu 1 cột chọn công trình cầu chưa đạt 100%, chuyển sang Biên nhận tại chỗ).
  - Cửa vào 2: Nút `Quyên góp ngay` trên trang chi tiết `pages/project-detail.html` -> hộp thoại `<dialog class="donate-modal">` 2 trạng thái (Biểu mẫu → Biên nhận tại chỗ).
  - Cả hai cửa vào dùng chung `NVC.generateNextTxCode()`, `NVC.recordDonation()`, `NVC.initDonationForm()` và `NVC.getProjectProgress()` để bảo đảm mã `KB2601xx`, số tiền và bảng sao kê đồng nhất tuyệt đối.
  - Khung thẻ trắng `#FFFFFF`, `border-radius: 16px`, bóng mềm; nhãn nhóm tách bằng `<p class="subnav-label" aria-hidden="true">` đặt ngoài `<ul aria-label="...">` (mỗi dòng cao >= `44px`).
  - Phải hoạt động đầy đủ trên Mobile/Tablet cảm ứng (không phụ thuộc hover).
- **Quy tắc Liên kết & Breadcrumb (3 nhóm, gom tại tầng gốc `css/main.css`):**
  1. *UI Links & Điều hướng* (Header, dropdown, Footer, nút bấm, thẻ công trình, liên kết hành động độc lập): **KHÔNG gạch chân** ở cả trạng thái mặc định lẫn `:hover` (`text-decoration: none` khóa từ `a, a:hover, a:focus-visible` tại `css/main.css`); khi `:hover` đổi màu chữ hoặc nền rõ rệt và luôn giữ vòng `:focus-visible` cho bàn phím.
  2. *Breadcrumb:* **KHÔNG gạch chân** ở cả mặc định lẫn `:hover`. Mục cấp cha (`<a>`) dùng chữ phụ dịu hơn (`rgba(22, 36, 29, 0.68)`, `font-weight: 400`), khi `:hover` đổi màu rõ sang `#167E4D` (hoặc `#0E3B26` trên nền `#F8F6F0`); mục trang hiện tại (`aria-current="page"`) dùng màu chính `#16241D`, `font-weight: 600`.
  3. *Inline Links (duy nhất liên kết nằm giữa đoạn văn xuôi `<p>`):* **GIỮ gạch chân mặc định** (`text-decoration: underline; text-underline-offset: 3px;`) thông qua class `.inline-link` để đạt WCAG 1.4.1; khi `:hover` đổi màu rõ sang `#0E3B26`.
- **Footer (`#0E3B26`):** Giữ nền xanh `#0E3B26` (bảo toàn nhịp 5 tầng trên `index.html`), chia 4 cột có vạch kẻ dọc mảnh (`border-left: 1px solid var(--footer-divider)`) trên Desktop (bỏ vạch dọc trên Tablet 2×2 và Mobile 1 cột):
  1. *Thương hiệu:* Logo tròn nền trắng (`36×36px`) + `KnowledgeBridge` + 2 câu sứ mệnh ngắn gọn.
  2. *Thông tin tổ chức:* Địa chỉ trụ sở + Tài khoản thụ hưởng duy nhất (`1900 8868 2026 — Vietcombank`, 0% phí trung gian).
  3. *Khám phá:* Đúng 4 trang công khai (`Về chúng tôi`, `Danh sách công trình`, `Tài chính minh bạch`, `Tin tức & Báo chí`) — không lặp tài khoản/đăng nhập, bỏ liên kết `Liên hệ ban điều phối` và không dùng `pages/sitemap.html`.
  4. *Liên hệ:* Email (`mailto:lienhe@knowledgebridge.org.vn`), Điện thoại (`tel:02438889999`), Cộng đồng (`Fanpage KnowledgeBridge`) kèm icon SVG mảnh inline.
  Dải đáy chỉ giữ 1 dòng bản quyền gọn `© 2026 Quỹ xây cầu dân sinh KnowledgeBridge.`.
- **Phân biệt Thu / Chi trên bảng sao kê (`pages/finance.html`):** Phân biệt bằng sắc độ trong 5 màu gốc & dấu toán học (TUYỆT ĐỐI KHÔNG dùng màu đỏ hay cam):
  - *Khoản thu (`'in'`):* số tiền chữ `#167E4D` đậm kèm dấu `+`, nhãn nền `rgba(22, 126, 77, 0.10)` chữ `#167E4D`.
  - *Khoản chi giải ngân (`'out'`):* số tiền chữ `#16241D` đậm kèm dấu `-`, nhãn nền `#F8F6F0` viền mảnh `#0E3B26` (`1px solid var(--color-forest-900)`).
- **Nút Đầu trang (`↑ Đầu trang`):** Nền `#FFFFFF`, chữ `#16241D`, viền mảnh + bóng đổ nhẹ (KHÔNG tô đặc màu xanh để giữ độc quyền cho CTA); chỉ hiển thị khi cuộn sâu (`window.scrollY > 400`) và bảo đảm không đè lên chữ Footer ở mọi mốc màn hình.
- **Breadcrumb & Neo nội bộ:** Tất cả trang con đều có Breadcrumb (`Trang chủ > ...`); mọi `section[id]` phải có `scroll-margin-top` đủ lớn để nhảy neo từ dropdown không bị Sticky Header che tiêu đề.

## 5. Thẻ Công trình, Ảnh Placeholder & Chuyển động
- **Thẻ Công trình (chuẩn WhyDonate):** Nền `#FFFFFF`, `border-radius: 16px`, bóng đổ mềm (không viền đen). Ảnh 16:9 có nhãn viên thuốc trắng viền mảnh góc trên trái; bên dưới gồm tiêu đề Lora, 1 dòng địa bàn, thanh tiến độ `#167E4D` bo tròn, số tiền đã góp (`#167E4D`) / mục tiêu và số lượt ủng hộ (`donorsCount`). KHÔNG đặt nút bấm to ở đáy thẻ.
- **Placeholder ảnh:** Tối giản tuyệt đối (nền `#F8F6F0`, viền mảnh, icon máy ảnh nét mảnh + ghi chú kích thước/looking room nhỏ). CẤM vẽ tranh hoạt hình SVG (nhà, núi, mặt trời, mặt cười).
- **Chuyển động (Animation):** Chỉ dùng hiệu ứng nhấp nháy mờ–sáng êm dịu (`breathing opacity`) cho duy nhất dấu chấm `ĐANG KÊU GỌI` ở Trang chủ; luôn bọc hỗ trợ `@media (prefers-reduced-motion: reduce)`.

## 6. Quy tắc Biểu mẫu (Áp dụng cho Chặng B & Chặng C)
- `<label>` luôn đặt phía trên ô nhập liệu; ô input cao tối thiểu `44px`; khoảng cách giữa nút chính và nút phụ >= `16px`.
- **Trạng thái `:focus`:** `border: 1px solid #167E4D` kết hợp `outline: 2px solid rgba(22, 126, 77, 0.22); outline-offset: 2px` (nút/link dùng `:focus-visible`).
- **Trạng thái lỗi (Error State):** Input lỗi dùng `border: 2px solid #0E3B26` và nền `#F8F6F0`; hộp thông báo lỗi dùng nền `#F8F6F0`, `border-left: 4px solid #0E3B26`, kèm icon tam giác cảnh báo SVG và tiền tố in đậm `Lỗi:`.
- **Phản hồi sau khi gửi biểu mẫu (KHÔNG dùng trang `pages/thank-you.html` hay `sessionStorage`):** Quyên góp tại `pages/donate.html` (thẻ 2 trạng thái tại chỗ) và `pages/project-detail.html` (hộp thoại `<dialog class="donate-modal">` 2 trạng thái: Biểu mẫu → Biên nhận xác nhận) dùng chung hàm `NVC.initDonationForm` / `NVC.recordDonation`, lưu giao dịch trực tiếp vào `localStorage` để cập nhật tiến độ tức thì và đồng bộ sang `pages/finance.html` / `pages/account.html`.

## 7. Tiêu chuẩn Kiểm thử Bắt buộc sau mỗi Chặng
- Không tràn ngang (`scrollWidth <= innerWidth`) ở đủ 4 mốc: `1440×900`, `1366×768`, `768×1024`, `390×844`.
- Bảng dữ liệu rộng (như bảng sao kê) bọc trong `.table-responsive` cuộn ngang nội bộ, không làm cuộn ngang `body`.
- Kiểm tra toàn bộ đường dẫn tương đối tồn tại thật và mở trực tiếp bằng `file://` không có lỗi Console.
