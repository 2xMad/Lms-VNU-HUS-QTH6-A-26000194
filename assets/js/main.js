(function () {
  "use strict";

  // 1. Theme toggle (Light Paper <-> Dark Blueprint)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeBtns = document.querySelectorAll("[data-theme-toggle]");
  function syncThemeLabel() {
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtns.forEach((btn) => {
      btn.textContent = isDark ? "☀ Sáng" : "☾ Xanh đêm";
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }
  syncThemeLabel();

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      syncThemeLabel();
    });
  });

  // 2. Print / Save as PDF button
  document.querySelectorAll("[data-print]").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  // 3. Mobile navigation toggle
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 4. Filter bar (du-an/index.html)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-tags]");
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        filterCards.forEach((card) => {
          const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
          const show = key === "all" || tags.includes(key);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 5. Accessible Tabs (Prompt levels in Bai 3, etc.)
  document.querySelectorAll("[data-tabs]").forEach((container) => {
    const buttons = container.querySelectorAll("[role='tab']");
    const panels = container.querySelectorAll("[role='tabpanel']");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("aria-controls");
        buttons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        panels.forEach((p) => p.classList.toggle("is-active", p.id === targetId));
      });
    });
  });

  // 6. Lazy PDF inline preview toggle
  document.querySelectorAll("[data-pdf-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-pdf-toggle");
      const wrap = document.getElementById(targetId);
      if (!wrap) return;
      const open = wrap.classList.toggle("is-open");
      const iframe = wrap.querySelector("iframe[data-src]");
      if (open && iframe && !iframe.getAttribute("src")) {
        iframe.setAttribute("src", iframe.getAttribute("data-src"));
      }
      btn.textContent = open ? "Ẩn khung xem PDF" : "Xem trực tiếp PDF tại đây";
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 7. Copy-to-clipboard buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      const statusSel = btn.getAttribute("data-copy-status");
      const statusEl = statusSel ? document.querySelector(statusSel) : null;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Đã sao chép!";
        if (statusEl) statusEl.textContent = "Đã sao chép: " + text;
      } catch {
        btn.textContent = "Không tự copy được";
        if (statusEl) statusEl.textContent = "Hãy copy thủ công: " + text;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  // 8. Lightbox for screenshots & infographic
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
  const lightboxCap = lightbox ? lightbox.querySelector(".lightbox-caption") : null;
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    if (lightboxImg) lightboxImg.removeAttribute("src");
  };

  if (lightbox && lightboxImg) {
    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const img = el.tagName === "IMG" ? el : el.querySelector("img");
        if (!img) return;
        const src = el.getAttribute("data-full") || img.getAttribute("src");
        const cap = el.getAttribute("data-caption") || img.getAttribute("alt") || "";
        lightboxImg.setAttribute("src", src);
        lightboxImg.setAttribute("alt", cap);
        if (lightboxCap) lightboxCap.textContent = cap;
        lightbox.classList.add("is-open");
      });
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.matches("[data-lightbox-close]")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }
})();
