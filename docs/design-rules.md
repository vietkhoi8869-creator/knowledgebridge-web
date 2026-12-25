# QUY TẮC THIẾT KẾ & KỸ THUẬT CỐ ĐỊNH — DỰ ÁN "KNOWLEDGEBRIDGE"
> Quỹ xây trường thiện nguyện KnowledgeBridge (tên cũ: Nắng Vùng Cao). Tài liệu khóa chuẩn sau khi hoàn thành Chặng A. Mọi công việc ở Chặng B, Chặng C và sửa lỗi về sau BẮT BUỘC tuân thủ 100%, tuyệt đối không quay lại bảng màu xanh lam-cam, phong cách nền đen Editorial hay thuần đen trắng cũ.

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
  - Giữa: Đúng 5 mục điều hướng chính:
    1. `Về chúng tôi` (dropdown chỉ gồm đúng 3 mục neo nội bộ: Chúng tôi là ai, Chúng tôi làm gì, Địa bàn hoạt động; KHÔNG đưa `Liên hệ` lên Header).
    2. `Công trình` (KHÔNG mũi tên, KHÔNG dropdown — bấm thẳng sang `pages/projects.html`).
    3. `Tham gia cùng chúng tôi` (có dropdown: Trở thành thành viên, Hợp tác doanh nghiệp, Quyên góp chung).
    4. `Tài chính` (có dropdown: Sao kê minh bạch, Báo cáo tài chính PDF).
    5. `Tin tức` (liên kết thẳng `pages/news.html`).
  - Phải: Nút Kính lúp tròn `44x44px` có `title="Tìm kiếm điểm trường"` và `aria-label="Tìm kiếm điểm trường"`, trỏ thẳng sang `pages/projects.html?focus=search` (từ `index.html`) hoặc `./projects.html?focus=search` (từ `pages/`) + liên kết Đăng nhập (chuyển thành nút tài khoản khi đã đăng nhập) + nút CTA viên thuốc `Quyên góp ngay` (`#167E4D`, chữ `#FFFFFF`). Trang `pages/projects.html` chỉ tìm kiếm và lọc đối tượng Công trình (không trộn Tin tức để giữ nhất quán schema dữ liệu và bộ lọc).
- **Quy tắc Dropdown:**
  - Cả 3 dropdown đều mở xuôi trái sang phải (`left: 0; right: auto`), dạng overlay `position: absolute` (không đẩy `<main>`).
  - Khung thẻ trắng `#FFFFFF`, `border-radius: 16px`, bóng mềm; nhãn nhóm tách bằng `<p class="subnav-label" aria-hidden="true">` đặt ngoài `<ul aria-label="...">` (mỗi dòng cao >= `44px`).
  - Phải hoạt động đầy đủ trên Mobile/Tablet cảm ứng (không phụ thuộc hover).
- **Quy tắc nhận diện liên kết (Link Affordance):**
  - Liên kết trên Header: KHÔNG gạch chân ở cả trạng thái thường và `:hover`. Khi hover dùng tín hiệu kép: chữ `#167E4D` + nền viên thuốc `rgba(22, 126, 77, 0.10)`.
  - Liên kết trong đoạn văn bản: gạch chân thường trực (`text-decoration: underline; text-underline-offset: 3px; color: #167E4D`).
  - Liên kết cột Footer: không gạch chân mặc định, chỉ gạch chân khi `:hover`, chữ `#FFFFFF`.
- **Footer (`#0E3B26`):** 4 cột Sitemap văn bản, cột 1 hiển thị `logo-mark.png` kích thước `36×36px` bọc trong nền tròn trắng `#FFFFFF` (`padding: 2px; border-radius: 50%`) đứng cạnh chữ `KnowledgeBridge` màu `#FFFFFF` và email liên hệ `lienhe@knowledgebridge.org.vn`; liên kết `Liên hệ ban điều phối` chỉ đặt trong cột `Chung tay hành động` ở Footer (và liệt kê trong `pages/sitemap.html`); giữ duy nhất 1 liên kết Sitemap không lặp lại có gắn `?from=<ma-trang>` để tô sáng trang vừa rời đi trên `pages/sitemap.html`.
- **Nút Đầu trang (`↑ Đầu trang`):** Nền `#FFFFFF`, chữ `#16241D`, viền mảnh + bóng đổ nhẹ (KHÔNG tô đặc màu xanh để giữ độc quyền cho CTA).
- **Breadcrumb & Neo nội bộ:** Tất cả 13 trang con đều có Breadcrumb (`Trang chủ > ...`); mọi `section[id]` phải có `scroll-margin-top` đủ lớn để nhảy neo từ dropdown không bị Sticky Header che tiêu đề.

## 5. Thẻ Công trình, Ảnh Placeholder & Chuyển động
- **Thẻ Công trình (chuẩn WhyDonate):** Nền `#FFFFFF`, `border-radius: 16px`, bóng đổ mềm (không viền đen). Ảnh 16:9 có nhãn viên thuốc trắng viền mảnh góc trên trái; bên dưới gồm tiêu đề Lora, 1 dòng địa bàn, thanh tiến độ `#167E4D` bo tròn, số tiền đã góp (`#167E4D`) / mục tiêu và số lượt ủng hộ (`donorsCount`). KHÔNG đặt nút bấm to ở đáy thẻ.
- **Placeholder ảnh:** Tối giản tuyệt đối (nền `#F8F6F0`, viền mảnh, icon máy ảnh nét mảnh + ghi chú kích thước/looking room nhỏ). CẤM vẽ tranh hoạt hình SVG (nhà, núi, mặt trời, mặt cười).
- **Chuyển động (Animation):** Chỉ dùng hiệu ứng nhấp nháy mờ–sáng êm dịu (`breathing opacity`) cho duy nhất dấu chấm `ĐANG KÊU GỌI` ở Trang chủ; luôn bọc hỗ trợ `@media (prefers-reduced-motion: reduce)`.

## 6. Quy tắc Biểu mẫu (Áp dụng cho Chặng B & Chặng C)
- `<label>` luôn đặt phía trên ô nhập liệu; ô input cao tối thiểu `44px`; khoảng cách giữa nút chính và nút phụ >= `16px`.
- **Trạng thái `:focus`:** `border: 1px solid #167E4D` kết hợp `outline: 2px solid rgba(22, 126, 77, 0.22); outline-offset: 2px` (nút/link dùng `:focus-visible`).
- **Trạng thái lỗi (Error State):** Input lỗi dùng `border: 2px solid #0E3B26` và nền `#F8F6F0`; hộp thông báo lỗi dùng nền `#F8F6F0`, `border-left: 4px solid #0E3B26`, kèm icon tam giác cảnh báo SVG và tiền tố in đậm `Lỗi:`.
- **Trang Exit:** Mọi biểu mẫu gửi hợp lệ (quyên góp, tình nguyện viên, đối tác, liên hệ) đều lưu tóm tắt vào `sessionStorage` (và lưu giao dịch quyên góp vào `localStorage` để đồng bộ `finance.html`, `account.html`, `projects.html`) rồi chuyển hướng sang `pages/thank-you.html`.

## 7. Tiêu chuẩn Kiểm thử Bắt buộc sau mỗi Chặng
- Không tràn ngang (`scrollWidth <= innerWidth`) ở đủ 4 mốc: `1440×900`, `1366×768`, `768×1024`, `390×844`.
- Bảng dữ liệu rộng (như bảng sao kê) bọc trong `.table-responsive` cuộn ngang nội bộ, không làm cuộn ngang `body`.
- Kiểm tra toàn bộ đường dẫn tương đối tồn tại thật và mở trực tiếp bằng `file://` không có lỗi Console.
