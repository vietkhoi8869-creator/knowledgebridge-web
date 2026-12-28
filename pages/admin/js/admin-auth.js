/* Cầu nối phân quyền dùng chung cho 5 trang trong pages/admin/ */
(function () {
  var auth = window.NVC && window.NVC.auth;
  if (!auth) return;

  /* Chặn truy cập trái phép: chưa đăng nhập hoặc vai trò donor -> đẩy về pages/login.html */
  if (!auth.requireRole("admin")) return;

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-admin-logout]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        auth.logout();
      });
    });

    document.addEventListener("click", function (event) {
      document.querySelectorAll("details.menu[open]").forEach(function (menu) {
        if (!menu.contains(event.target)) menu.removeAttribute("open");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      document.querySelectorAll("details.menu[open]").forEach(function (menu) {
        menu.removeAttribute("open");
      });
    });
  });
})();
