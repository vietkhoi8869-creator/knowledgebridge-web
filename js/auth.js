/* ==========================================================================
   MÔ PHỎNG ĐĂNG NHẬP NGƯỜI DÙNG CUỐI — KNOWLEDGEBRIDGE
   Lưu phiên người dùng vào localStorage (chạy ổn định qua file://)
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});
  const USER_KEY = (NVC.STORAGE_KEYS && NVC.STORAGE_KEYS.USER) || "nvc_auth_user";

  NVC.DEMO_USER = {
    name: "Nguyễn Minh Anh",
    email: "minhanh@knowledgebridge.org.vn",
    phone: "0912 345 678",
    city: "Hà Nội",
    memberCode: "KB-TV-0412",
    joinedAt: "15/03/2025",
    followedProjects: ["lung-cu-ha-giang", "nam-po-dien-bien"]
  };

  let memoryUser = null;

  function getRootPrefix() {
    return (document.body && document.body.dataset.root) || ".";
  }

  NVC.auth = {
    getUser: function () {
      try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : memoryUser;
      } catch (e) {
        return memoryUser;
      }
    },

    login: function (userData) {
      const user = Object.assign({}, NVC.DEMO_USER, userData || {});
      memoryUser = user;
      try {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } catch (e) {
        /* fallback bộ nhớ tạm khi trình duyệt chặn localStorage trên file:// */
      }
      NVC.auth.syncHeader();
      return user;
    },

    logout: function () {
      memoryUser = null;
      try {
        localStorage.removeItem(USER_KEY);
      } catch (e) {
        /* bỏ qua lỗi truy cập storage */
      }
      NVC.auth.syncHeader();
    },

    syncHeader: function () {
      const authLinks = document.querySelectorAll("[data-auth-link]");
      if (!authLinks.length) return;

      const user = NVC.auth.getUser();
      const root = getRootPrefix();
      const targetHref = user
        ? root + "/pages/account.html"
        : root + "/pages/login.html";

      authLinks.forEach(function (link) {
        const labelEl = link.querySelector("[data-auth-label]") || link;
        link.setAttribute("href", targetHref);
        if (user && user.name) {
          labelEl.textContent = "Tài khoản: " + user.name;
          link.setAttribute("title", "Xem trang tài khoản của " + user.name);
        } else {
          labelEl.textContent = "Đăng nhập";
          link.removeAttribute("title");
        }
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    NVC.auth.syncHeader();
  });
})();
