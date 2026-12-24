/* ==========================================================================
   SHARED UI & FORM INTERACTIONS — NẮNG VÙNG CAO
   Bao gồm: Dropdown, Mobile menu, Tìm kiếm, Back-to-top, Validation lỗi "Lỗi:"
   ========================================================================== */

(function () {
  const NVC = (window.NVC = window.NVC || {});

  const ALERT_ICON_SVG =
    '<svg class="error-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
    '<path d="M10 2.5L18.2 16.8C18.5 17.3 18.1 18 17.5 18H2.5C1.9 18 1.5 17.3 1.8 16.8L10 2.5Z" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M10 7.5V11.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
    '<circle cx="10" cy="14.6" r="1" fill="currentColor"/>' +
    "</svg>";

  NVC.escapeHtml = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  NVC.resolvePath = function (relativeFromRoot) {
    const root = (document.body && document.body.dataset.root) || ".";
    return root + "/" + String(relativeFromRoot).replace(/^\.?\//, "");
  };

  /* 1. Điều khiển Mobile Menu & Horizontal Dropdown (Hỗ trợ bàn phím Escape + Touch) */
  function initNavigation() {
    const navbar = document.querySelector(".main-navbar");
    const toggleBtn = document.querySelector(".nav-toggle");
    const subItems = document.querySelectorAll(".nav-item--has-sub");

    if (navbar && toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("is-menu-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        const label = toggleBtn.querySelector("[data-menu-label]");
        if (label) {
          label.textContent = isOpen ? "Đóng" : "Menu";
        }
      });
    }

    subItems.forEach(function (item) {
      const parentLink = item.querySelector(":scope > .nav-link");
      if (!parentLink) return;

      /* Hỗ trợ màn hình cảm ứng Tablet (>= 768px): chạm lần 1 mở menu phụ, chạm lần 2 chuyển trang */
      parentLink.addEventListener("click", function (event) {
        const isTabletOrDesktop = window.matchMedia("(min-width: 768px)").matches;
        const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
        if (isTabletOrDesktop && isTouch && !item.classList.contains("is-open")) {
          event.preventDefault();
          subItems.forEach(function (other) {
            other.classList.remove("is-open");
          });
          item.classList.add("is-open");
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-item--has-sub")) {
        subItems.forEach(function (item) {
          item.classList.remove("is-open");
        });
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;

      subItems.forEach(function (item) {
        if (item.contains(document.activeElement) || item.classList.contains("is-open")) {
          item.classList.remove("is-open");
          const link = item.querySelector(":scope > .nav-link");
          if (link) link.blur();
        }
      });

      if (navbar && navbar.classList.contains("is-menu-open") && toggleBtn) {
        navbar.classList.remove("is-menu-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        const label = toggleBtn.querySelector("[data-menu-label]");
        if (label) label.textContent = "Menu";
        toggleBtn.focus();
      }
    });
  }

  /* 2. Xử lý form Tìm kiếm trên Utility Bar -> chuyển tới trang Công trình (?q=...) */
  function initUtilitySearch() {
    const searchForms = document.querySelectorAll(".utility-search");
    searchForms.forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const input = form.querySelector('input[name="q"]');
        const query = input ? input.value.trim() : "";
        const target = NVC.resolvePath("pages/projects.html");
        window.location.href = query
          ? target + "?q=" + encodeURIComponent(query)
          : target;
      });
    });
  }

  /* 3. Nút Lên đầu trang cố định góc dưới phải */
  function initBackToTop() {
    const btn = document.querySelector(".back-to-top");
    if (!btn) return;

    function toggleVisibility() {
      if (window.scrollY > 260) {
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
  }

  /* 4. Cập nhật số liệu quyên góp thực tế trên thẻ công trình Trang chủ (nếu có giao dịch mới) */
  function hydrateFeaturedProjectCards() {
    if (!Array.isArray(NVC.projects) || typeof NVC.getProjectProgress !== "function") return;
    const cards = document.querySelectorAll("[data-project-card]");
    if (!cards.length) return;

    cards.forEach(function (card) {
      const id = card.getAttribute("data-project-card");
      const project = NVC.projects.find(function (p) {
        return p.id === id;
      });
      if (!project) return;

      const progress = NVC.getProjectProgress(project);
      const fillEl = card.querySelector("[data-progress-fill]");
      const barEl = card.querySelector("[data-progress-bar]");
      const raisedEl = card.querySelector("[data-progress-raised]");
      const percentEl = card.querySelector("[data-progress-percent]");

      if (fillEl) fillEl.style.width = progress.percent + "%";
      if (barEl) barEl.setAttribute("aria-valuenow", String(progress.percent));
      if (raisedEl) raisedEl.textContent = NVC.formatCurrency(progress.raised);
      if (percentEl) percentEl.textContent = progress.rawPercent + "%";
    });
  }

  /* 5. Hệ thống kiểm tra biểu mẫu dùng chung (Luôn gắn icon cảnh báo SVG + chữ "Lỗi:") */
  NVC.showFieldError = function (input, message) {
    if (!input) return;
    const group = input.closest(".form-group") || input.parentElement;
    input.setAttribute("aria-invalid", "true");

    let errEl = group.querySelector(".field-error");
    const errId = (input.id || input.name || "field") + "-error";
    if (!errEl) {
      errEl = document.createElement("div");
      errEl.className = "field-error";
      errEl.id = errId;
      errEl.setAttribute("role", "alert");
      group.appendChild(errEl);
    }
    input.setAttribute("aria-describedby", errId);
    errEl.innerHTML =
      ALERT_ICON_SVG +
      "<span><strong>Lỗi:</strong> " +
      NVC.escapeHtml(message) +
      "</span>";
  };

  NVC.clearFieldError = function (input) {
    if (!input) return;
    input.removeAttribute("aria-invalid");
    const group = input.closest(".form-group") || input.parentElement;
    if (!group) return;
    const errEl = group.querySelector(".field-error");
    if (errEl) errEl.remove();
  };

  NVC.attachFormValidation = function (form, validators, onValidSubmit) {
    if (!form) return;

    function validateSingle(fieldName) {
      const ruleFn = validators[fieldName];
      const field = form.elements[fieldName];
      if (!ruleFn || !field) return "";
      const errorMsg = ruleFn(field.value, form);
      if (errorMsg) {
        NVC.showFieldError(field, errorMsg);
      } else {
        NVC.clearFieldError(field);
      }
      return errorMsg || "";
    }

    Object.keys(validators).forEach(function (fieldName) {
      const field = form.elements[fieldName];
      if (!field || !field.addEventListener) return;

      field.addEventListener("blur", function () {
        validateSingle(fieldName);
      });

      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") {
          validateSingle(fieldName);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const errors = [];

      Object.keys(validators).forEach(function (fieldName) {
        const msg = validateSingle(fieldName);
        const field = form.elements[fieldName];
        if (msg && field) {
          errors.push({ id: field.id || fieldName, message: msg });
        }
      });

      let summaryEl = form.querySelector(".form-error-summary");
      if (errors.length > 0) {
        if (!summaryEl) {
          summaryEl = document.createElement("div");
          summaryEl.className = "form-error-summary";
          summaryEl.setAttribute("role", "alert");
          summaryEl.setAttribute("tabindex", "-1");
          form.insertBefore(summaryEl, form.firstChild);
        }
        const itemsHtml = errors
          .map(function (err) {
            return (
              '<li><a href="#' +
              NVC.escapeHtml(err.id) +
              '">' +
              NVC.escapeHtml(err.message) +
              "</a></li>"
            );
          })
          .join("");

        summaryEl.innerHTML =
          ALERT_ICON_SVG +
          "<div><strong>Lỗi: Vui lòng kiểm tra lại " +
          errors.length +
          " thông tin chưa hợp lệ bên dưới:</strong><ul>" +
          itemsHtml +
          "</ul></div>";
        summaryEl.focus();
        return;
      }

      if (summaryEl) summaryEl.remove();
      if (typeof onValidSubmit === "function") {
        onValidSubmit(form);
      }
    });
  };

  /* 6. Ghi nhận giao dịch quyên góp / biểu mẫu sang localStorage & sessionStorage */
  NVC.recordDonation = function (donation) {
    const record = Object.assign(
      {
        txCode: "NVC" + Date.now().toString().slice(-6),
        createdAt: new Date().toLocaleDateString("vi-VN")
      },
      donation
    );
    try {
      const list = NVC.getStoredDonations ? NVC.getStoredDonations() : [];
      list.unshift(record);
      localStorage.setItem(NVC.STORAGE_KEYS.DONATIONS, JSON.stringify(list));
    } catch (e) {
      /* bỏ qua nếu trình duyệt khóa storage */
    }
    NVC.saveLastSubmission(
      Object.assign({ type: "donate" }, record)
    );
    return record;
  };

  NVC.saveLastSubmission = function (payload) {
    try {
      sessionStorage.setItem(
        NVC.STORAGE_KEYS.LAST_SUBMISSION,
        JSON.stringify(payload)
      );
    } catch (e) {
      /* bỏ qua nếu trình duyệt khóa sessionStorage */
    }
  };

  /* Đồng bộ chiều cao Header & chuyển Header trong suốt -> nền đặc #0F172A khi cuộn qua Hero */
  function initHeaderScrollAndMetrics() {
    const header = document.querySelector(".site-header");
    const navbar = document.querySelector(".main-navbar");
    const hero = document.querySelector(".hero");
    const rootStyle = document.documentElement.style;

    function syncMetrics() {
      if (header && (!navbar || !navbar.classList.contains("is-menu-open"))) {
        rootStyle.setProperty("--header-sticky-height", header.offsetHeight + "px");
      }
    }

    function syncScrollState() {
      if (!header || !header.classList.contains("site-header--hero")) return;
      const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;
      if (!isDesktopOrTablet) {
        header.classList.remove("is-scrolled");
        return;
      }
      const threshold = hero
        ? Math.max(80, hero.offsetHeight - header.offsetHeight)
        : 80;
      if (window.scrollY >= threshold) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    syncMetrics();
    syncScrollState();
    window.addEventListener(
      "resize",
      function () {
        syncMetrics();
        syncScrollState();
      },
      { passive: true }
    );
    window.addEventListener("scroll", syncScrollState, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScrollAndMetrics();
    initNavigation();
    initUtilitySearch();
    initBackToTop();
    hydrateFeaturedProjectCards();
  });
})();
