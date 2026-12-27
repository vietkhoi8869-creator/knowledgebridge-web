/* ==========================================================================
   SHARED UI & FORM INTERACTIONS — KNOWLEDGEBRIDGE (EMERALD & WARM CREAM)
   Bao gồm: Dropdown thẻ bo tròn (Chuột + Cảm ứng), Tìm kiếm, Back-to-top,
            Đồng bộ tiến độ thẻ công trình & Validation lỗi kèm icon SVG + "Lỗi:"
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

  /* 1. Điều khiển Mobile Menu & Dropdown thẻ trắng bo tròn (Chuột + Cảm ứng) */
  function initNavigation() {
    const navbar = document.querySelector(".main-navbar");
    const toggleBtn = document.querySelector(".nav-toggle");
    const subItems = document.querySelectorAll(".nav-item--has-sub");
    let lastPointerType = "";

    function closeAllSubmenus(exceptItem) {
      subItems.forEach(function (other) {
        if (other !== exceptItem) {
          other.classList.remove("is-open");
          const link = other.querySelector(":scope > .nav-link");
          if (link) link.setAttribute("aria-expanded", "false");
        }
      });
    }

    if (navbar && toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("is-menu-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        const label = toggleBtn.querySelector("[data-menu-label]");
        if (label) {
          label.textContent = isOpen ? "Đóng" : "Menu";
        }
        if (!isOpen) {
          closeAllSubmenus(null);
        }
      });
    }

    subItems.forEach(function (item) {
      const parentLink = item.querySelector(":scope > .nav-link");
      if (!parentLink) return;

      item.addEventListener("pointerdown", function (event) {
        lastPointerType = event.pointerType || "";
      });

      item.addEventListener("mouseenter", function () {
        if (window.innerWidth >= 1024 && lastPointerType !== "touch") {
          parentLink.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", function () {
        if (!item.classList.contains("is-open")) {
          parentLink.setAttribute("aria-expanded", "false");
        }
      });

      /* Trên Mobile (<768px), Tablet (<1024px) hoặc cảm ứng: chạm lần 1 mở menu con, không nhảy trang */
      parentLink.addEventListener("click", function (event) {
        const isTouchOrCompact =
          window.innerWidth < 1024 ||
          lastPointerType === "touch" ||
          lastPointerType === "pen" ||
          window.matchMedia("(hover: none)").matches;

        if (isTouchOrCompact && !item.classList.contains("is-open")) {
          event.preventDefault();
          closeAllSubmenus(item);
          item.classList.add("is-open");
          parentLink.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav-item--has-sub")) {
        closeAllSubmenus(null);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;

      subItems.forEach(function (item) {
        if (item.contains(document.activeElement) || item.classList.contains("is-open")) {
          item.classList.remove("is-open");
          const link = item.querySelector(":scope > .nav-link");
          if (link) {
            link.setAttribute("aria-expanded", "false");
            link.blur();
          }
        }
      });

      if (navbar && navbar.classList.contains("is-menu-open") && toggleBtn) {
        navbar.classList.remove("is-menu-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        const label = toggleBtn.querySelector("[data-menu-label]");
        if (label) label.textContent = "Menu";
        closeAllSubmenus(null);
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
      if (window.scrollY > 400) {
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
  }

  /* 4. Render thẻ công trình chuẩn WhyDonate (Dùng lại ở pages/projects.html Chặng B) */
  NVC.renderProjectCard = function (project) {
    const progress = NVC.getProjectProgress(project);
    const detailUrl = NVC.resolvePath(
      "pages/project-detail.html?id=" + encodeURIComponent(project.id)
    );
    const imgUrl = NVC.resolvePath(project.image);
    const locationPill = project.shortLocation || project.province;
    const subtitleText =
      project.district + " • " + project.students + " học sinh qua cầu";

    return (
      '<article class="card" data-project-card="' +
      NVC.escapeHtml(project.id) +
      '">' +
      '<div class="card__media">' +
      '<span class="card__pill">' +
      NVC.escapeHtml(locationPill) +
      "</span>" +
      '<img src="' +
      NVC.escapeHtml(imgUrl) +
      '" alt="' +
      NVC.escapeHtml(project.imageAlt || project.title) +
      '" width="640" height="360">' +
      "</div>" +
      '<div class="card__body">' +
      '<h3 class="card__title"><a href="' +
      NVC.escapeHtml(detailUrl) +
      '">' +
      NVC.escapeHtml(project.title) +
      "</a></h3>" +
      '<p class="card__subtitle">' +
      NVC.escapeHtml(subtitleText) +
      "</p>" +
      '<div class="card__progress-wrap">' +
      '<div class="progress__track" role="progressbar" aria-label="Tiến độ gây quỹ ' +
      NVC.escapeHtml(project.title) +
      '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      progress.percent +
      '" data-progress-bar>' +
      '<div class="progress__fill" style="width: ' +
      progress.percent +
      '%;" data-progress-fill></div>' +
      "</div>" +
      '<div class="card__stats tabular-nums">' +
      '<div class="card__raised-col">' +
      '<span class="card__raised-amount" data-progress-raised>' +
      NVC.escapeHtml(NVC.formatCurrency(progress.raised)) +
      "</span>" +
      '<span class="card__target-note">trên mục tiêu ' +
      NVC.escapeHtml(NVC.formatCurrency(progress.target)) +
      "</span>" +
      "</div>" +
      '<span class="card__donors-count"><span data-progress-donors>' +
      progress.donorsCount.toLocaleString("vi-VN") +
      "</span> lượt ủng hộ</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  };

  /* Đồng bộ số tiền đã góp, % và lượt ủng hộ mới từ localStorage trên các thẻ tĩnh */
  function hydrateProjectCards() {
    if (!Array.isArray(NVC.projects) || typeof NVC.getProjectProgress !== "function") return;
    const cards = document.querySelectorAll("[data-project-card]");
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
      const donorsEl = card.querySelector("[data-progress-donors]");
      const percentEl = card.querySelector("[data-progress-percent]");

      if (fillEl) fillEl.style.width = progress.percent + "%";
      if (barEl) barEl.setAttribute("aria-valuenow", String(progress.percent));
      if (raisedEl) raisedEl.textContent = NVC.formatCurrency(progress.raised);
      if (donorsEl) donorsEl.textContent = progress.donorsCount.toLocaleString("vi-VN");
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
        const summaryEl = form.querySelector(".form-error-summary");
        if (summaryEl && !form.querySelector(".field-error")) {
          summaryEl.remove();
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

  /* 6. Sinh mã giao dịch nối tiếp KB260xxx, lưu localStorage & gắn Form quyên góp dùng chung */
  NVC.generateNextTxCode = function () {
    /* Mốc tối thiểu 124 khớp mã gốc cao nhất KB260124 trong js/data/finance.js */
    let maxSeq = 124;
    const sources = []
      .concat(Array.isArray(NVC.baseTransactions) ? NVC.baseTransactions : [])
      .concat(typeof NVC.getStoredDonations === "function" ? NVC.getStoredDonations() : []);

    sources.forEach(function (item) {
      const code = String((item && (item.code || item.txCode)) || "");
      const match = /^KB260(\d+)$/.exec(code);
      if (match) {
        const num = parseInt(match[1], 10);
        if (!isNaN(num) && num > maxSeq) maxSeq = num;
      }
    });

    return "KB260" + String(maxSeq + 1).padStart(3, "0");
  };

  NVC.recordDonation = function (donation) {
    const record = Object.assign(
      {
        txCode: NVC.generateNextTxCode(),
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
    return record;
  };

  /* Khởi tạo biểu mẫu quyên góp dùng chung cho cả <dialog> project-detail.html & pages/donate.html */
  NVC.initDonationForm = function (opts) {
    const form = opts && opts.form;
    if (!form) return null;

    const amountInput = form.elements.amount;
    const nameInput = form.elements.donorName;
    const emailInput = form.elements.donorEmail;
    const messageInput = form.elements.message;
    const presetBtns = form.querySelectorAll(".preset-btn");
    const submitBtn = opts.submitBtn;
    const charCountEl = opts.charCountEl;
    const submitPrefix = opts.submitPrefix || "Quyên góp";
    const defaultAmount = String(opts.defaultAmount || "200000");

    function fillLoggedInUser() {
      const user =
        NVC.auth && typeof NVC.auth.getSession === "function"
          ? NVC.auth.getSession()
          : null;
      if (!user) return;
      if (nameInput && user.name) nameInput.value = user.name;
      if (emailInput && user.email) emailInput.value = user.email;
    }

    function syncPresetButtons() {
      if (!amountInput) return;
      const current = String(amountInput.value || "").trim();
      presetBtns.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-amount") === current);
      });
    }

    function syncSubmitLabel() {
      if (!submitBtn || !amountInput) return;
      const val = Number(amountInput.value);
      submitBtn.textContent =
        !isNaN(val) && val >= 10000
          ? submitPrefix + " " + NVC.formatCurrency(val)
          : submitPrefix;
    }

    function syncCharCount() {
      if (charCountEl && messageInput) {
        charCountEl.textContent = messageInput.value.length + " / 140";
      }
    }

    function reset() {
      form.reset();
      if (amountInput) amountInput.value = defaultAmount;
      form.querySelectorAll(".form-error-summary, .field-error").forEach(function (el) {
        el.remove();
      });
      form.querySelectorAll("[aria-invalid]").forEach(function (el) {
        el.removeAttribute("aria-invalid");
      });
      fillLoggedInUser();
      syncPresetButtons();
      syncSubmitLabel();
      syncCharCount();
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!amountInput) return;
        amountInput.value = btn.getAttribute("data-amount");
        syncPresetButtons();
        syncSubmitLabel();
        NVC.clearFieldError(amountInput);
      });
    });

    if (amountInput) {
      amountInput.addEventListener("input", function () {
        syncPresetButtons();
        syncSubmitLabel();
      });
    }

    if (messageInput) {
      messageInput.addEventListener("input", syncCharCount);
    }

    NVC.attachFormValidation(
      form,
      {
        amount: function (val) {
          const num = Number(val);
          if (!val || isNaN(num) || num < 10000) {
            return "Vui lòng nhập số tiền quyên góp tối thiểu 10.000 đ.";
          }
          return "";
        },
        donorName: function (val) {
          if (!val || val.trim().length < 2) {
            return "Vui lòng nhập họ và tên nhà hảo tâm (tối thiểu 2 ký tự).";
          }
          return "";
        },
        donorEmail: function (val) {
          const clean = String(val || "").trim();
          if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
            return "Vui lòng nhập địa chỉ email hợp lệ để nhận mã đối chiếu sao kê.";
          }
          return "";
        }
      },
      function () {
        const project = typeof opts.getProject === "function" ? opts.getProject() : null;
        if (!project) return;

        const saved = NVC.recordDonation({
          projectId: project.id,
          projectCode: project.code,
          projectTitle: project.title,
          amount: Number(amountInput.value),
          donorName: nameInput.value.trim(),
          donorEmail: emailInput.value.trim(),
          message:
            (messageInput && messageInput.value.trim()) ||
            "Ủng hộ xây dựng " + project.title,
          anonymous: Boolean(form.elements.anonymous && form.elements.anonymous.checked)
        });

        if (typeof opts.onSuccess === "function") {
          opts.onSuccess(saved, project);
        }
      }
    );

    fillLoggedInUser();
    syncPresetButtons();
    syncSubmitLabel();
    syncCharCount();

    return {
      reset: reset,
      syncSubmitLabel: syncSubmitLabel
    };
  };

  /* 7. Đồng bộ chiều cao Header sticky & thêm bóng đổ nhẹ khi cuộn trang */
  function initHeaderScrollAndMetrics() {
    const header = document.querySelector(".site-header");
    const navbar = document.querySelector(".main-navbar");
    const rootStyle = document.documentElement.style;

    function syncMetrics() {
      if (header && (!navbar || !navbar.classList.contains("is-menu-open"))) {
        rootStyle.setProperty("--header-sticky-height", header.offsetHeight + "px");
      }
    }

    function syncScrollShadow() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    syncMetrics();
    syncScrollShadow();
    window.addEventListener("resize", syncMetrics, { passive: true });
    window.addEventListener("scroll", syncScrollShadow, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScrollAndMetrics();
    initNavigation();
    initUtilitySearch();
    initBackToTop();
    hydrateProjectCards();
  });
})();
