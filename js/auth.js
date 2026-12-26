/* ==========================================================================
   ĐĂNG NHẬP & PHÂN QUYỀN 2 VAI TRÒ (DONOR / ADMIN) — KNOWLEDGEBRIDGE
   Khóa duy nhất 1 key localStorage: kb_auth_session (tương thích file://)
   Hỗ trợ Return URL an toàn (?next= chống Open Redirect), referrer & requireRole
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});
  const SESSION_KEY = "kb_auth_session";

  const DEMO_ACCOUNTS = [
    {
      email: "haotam@knowledgebridge.org.vn",
      password: "123456",
      name: "Nguyễn Minh Anh",
      shortName: "Minh Anh",
      initials: "MA",
      role: "donor",
      roleLabel: "Nhà hảo tâm",
      page: "account.html",
      pageLabel: "Hồ sơ nhà hảo tâm"
    },
    {
      email: "admin@knowledgebridge.org.vn",
      password: "admin123",
      name: "Ban Điều Phối",
      shortName: "Admin",
      initials: "AD",
      role: "admin",
      roleLabel: "Quản trị viên",
      page: "admin.html",
      pageLabel: "Trang quản trị"
    }
  ];

  let memorySession = null;

  function getRootPrefix() {
    return (document.body && document.body.dataset.root) || ".";
  }

  function resolvePageUrl(pageName) {
    return getRootPrefix() === "." ? "./pages/" + pageName : "./" + pageName;
  }

  function resolveHomeUrl() {
    return getRootPrefix() === "." ? "./index.html" : "../index.html";
  }

  function getDashboardUrl(role) {
    return resolvePageUrl(role === "admin" ? "admin.html" : "account.html");
  }

  function getCurrentFileName() {
    const pathname = String(window.location.pathname || "");
    return pathname.split("/").pop() || "";
  }

  /* Lọc Return URL (?next=) an toàn cho vai trò donor từ pages/login.html — chống Open Redirect */
  function sanitizeNextUrl(rawNext) {
    const clean = String(rawNext || "").trim();
    if (!clean) return null;

    /* Chặn scheme (http:, https:, javascript:, data:...), //, backslash, ký tự điều khiển */
    if (
      /^[a-z][a-z0-9+.-]*:/i.test(clean) ||
      clean.startsWith("//") ||
      clean.startsWith("/") ||
      clean.indexOf("\\") !== -1 ||
      /[\x00-\x1f]/.test(clean)
    ) {
      return null;
    }

    const splitIdx = clean.search(/[?#]/);
    const pathPart = splitIdx === -1 ? clean : clean.slice(0, splitIdx);
    const suffix = splitIdx === -1 ? "" : clean.slice(splitIdx);
    const lowerPath = pathPart.toLowerCase();

    /* Không cho quay ngược về login.html hoặc nhảy chéo vào admin.html */
    if (/(^|\/)(login|admin)\.html$/.test(lowerPath)) {
      return null;
    }

    /* Cho phép về trang chủ gốc */
    if (lowerPath === "../index.html" || lowerPath === "index.html" || lowerPath === "./index.html") {
      return "../index.html" + suffix;
    }

    /* Cho phép file .html hợp lệ trong thư mục pages/ */
    const normalizedPage = pathPart.replace(/^(?:\.\/)?(?:pages\/)?/i, "");
    if (/^[a-z0-9_-]+\.html$/i.test(normalizedPage)) {
      return "./" + normalizedPage + suffix;
    }

    return null;
  }

  function resolvePostLoginRedirect(user) {
    if (user && user.role === "admin") {
      return "./admin.html";
    }

    /* 1. Ưu tiên ?next= hợp lệ (an toàn cả trên file:// lẫn HTTP) */
    const params = new URLSearchParams(window.location.search);
    const safeNext = sanitizeNextUrl(params.get("next"));
    if (safeNext) {
      return safeNext;
    }

    /* 2. Kiểm tra document.referrer cùng origin (khi chạy HTTP/Live Server) */
    if (
      window.location.origin &&
      window.location.origin !== "null" &&
      document.referrer
    ) {
      try {
        const refUrl = new URL(document.referrer);
        if (
          refUrl.origin === window.location.origin &&
          !/\/(login|admin)\.html$/i.test(refUrl.pathname)
        ) {
          return document.referrer;
        }
      } catch (e) {
        /* bỏ qua referrer không hợp lệ */
      }
    }

    /* 3. Fallback mặc định về Trang chủ (an toàn trên file://) */
    return "../index.html";
  }

  function isValidSession(obj) {
    return Boolean(
      obj &&
        typeof obj === "object" &&
        typeof obj.email === "string" &&
        typeof obj.name === "string" &&
        typeof obj.shortName === "string" &&
        typeof obj.initials === "string" &&
        (obj.role === "donor" || obj.role === "admin")
    );
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return memorySession;
      const parsed = JSON.parse(raw);
      return isValidSession(parsed) ? parsed : null;
    } catch (e) {
      return memorySession;
    }
  }

  function clearSession() {
    memorySession = null;
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      /* bỏ qua nếu trình duyệt chặn storage */
    }
  }

  function login(email, password) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    const matched = DEMO_ACCOUNTS.find(function (acc) {
      return acc.email.toLowerCase() === cleanEmail && acc.password === cleanPass;
    });

    if (!matched) {
      return {
        ok: false,
        message:
          "Email hoặc mật khẩu chưa đúng. Vui lòng kiểm tra lại hoặc chọn nhanh 1 tài khoản dùng thử bên dưới."
      };
    }

    const session = {
      email: matched.email,
      name: matched.name,
      shortName: matched.shortName,
      initials: matched.initials,
      role: matched.role
    };

    memorySession = session;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (e) {
      /* fallback bộ nhớ tạm khi trình duyệt chặn localStorage trên file:// */
    }

    syncHeader();
    return {
      ok: true,
      user: session,
      redirectUrl: resolvePostLoginRedirect(session)
    };
  }

  function logout(redirectToHome) {
    clearSession();
    syncHeader();
    if (redirectToHome !== false) {
      window.location.href = resolveHomeUrl();
    }
  }

  function requireRole(expectedRole) {
    const session = getSession();
    const loginBase = resolvePageUrl("login.html");

    if (!session) {
      const currentFile = getCurrentFileName();
      const nextParam =
        currentFile && !/^(login|admin)\.html$/i.test(currentFile)
          ? "?next=" + encodeURIComponent(currentFile + (window.location.search || ""))
          : currentFile && /^admin\.html$/i.test(currentFile)
            ? "?next=" + encodeURIComponent(currentFile)
            : "";
      window.location.replace(loginBase + nextParam);
      return null;
    }

    if (session.role !== expectedRole) {
      window.location.replace(loginBase);
      return null;
    }

    return session;
  }

  function buildLoginHrefWithNext() {
    const base = resolvePageUrl("login.html");
    const root = getRootPrefix();
    const currentFile = getCurrentFileName();
    const suffix = (window.location.search || "") + (window.location.hash || "");

    /* Đang ở trang con trong pages/ (trừ login.html và admin.html): gắn ?next= để quay lại đúng trang kể cả qua file:// */
    if (root === ".." && currentFile && !/^(login|admin)\.html$/i.test(currentFile)) {
      return base + "?next=" + encodeURIComponent(currentFile + suffix);
    }
    return base;
  }

  function syncHeader() {
    const authLinks = document.querySelectorAll("[data-auth-link]");
    if (!authLinks.length) return;

    document.querySelectorAll("[data-auth-logout]").forEach(function (btn) {
      btn.remove();
    });

    const session = getSession();
    const loginHref = buildLoginHrefWithNext();

    authLinks.forEach(function (link) {
      const isMobileDrawer = Boolean(link.closest(".mobile-drawer-actions"));

      if (session) {
        link.setAttribute("href", getDashboardUrl(session.role));
        link.classList.add("is-authenticated");
        link.setAttribute(
          "title",
          "Đi tới " + (session.role === "admin" ? "Trang quản trị" : "Hồ sơ nhà hảo tâm") + " (" + session.name + ")"
        );

        link.textContent = "";
        const avatarSpan = document.createElement("span");
        avatarSpan.className = "header-auth-avatar";
        avatarSpan.setAttribute("aria-hidden", "true");
        avatarSpan.textContent = session.initials;

        const nameSpan = document.createElement("span");
        nameSpan.className = "header-auth-link__text";
        nameSpan.setAttribute("data-auth-label", "");
        nameSpan.textContent = session.shortName;

        link.appendChild(avatarSpan);
        link.appendChild(nameSpan);

        const logoutBtn = document.createElement("button");
        logoutBtn.type = "button";
        logoutBtn.setAttribute("data-auth-logout", "");
        logoutBtn.className = isMobileDrawer
          ? "btn btn-outline header-logout-btn--mobile"
          : "header-logout-btn";
        logoutBtn.textContent = "Đăng xuất";
        logoutBtn.setAttribute("aria-label", "Đăng xuất khỏi tài khoản " + session.shortName);
        logoutBtn.addEventListener("click", function () {
          logout();
        });

        link.insertAdjacentElement("afterend", logoutBtn);
      } else {
        link.setAttribute("href", loginHref);
        link.classList.remove("is-authenticated");
        link.removeAttribute("title");
        link.innerHTML = isMobileDrawer
          ? '<span data-auth-label>Đăng nhập</span>'
          : '<span class="header-auth-link__text" data-auth-label>Đăng nhập</span>';
      }
    });
  }

  NVC.auth = {
    SESSION_KEY: SESSION_KEY,
    getDemoAccounts: function () {
      return DEMO_ACCOUNTS.slice();
    },
    getSession: getSession,
    getUser: getSession,
    getDashboardUrl: getDashboardUrl,
    resolvePostLoginRedirect: resolvePostLoginRedirect,
    login: login,
    logout: logout,
    requireRole: requireRole,
    syncHeader: syncHeader
  };

  document.addEventListener("DOMContentLoaded", syncHeader);
})();
