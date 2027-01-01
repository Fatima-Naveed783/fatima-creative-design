/* ==========================================================================
   FATIMA CREATIVE DESIGN — Interactive Site Logic
   ========================================================================== */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const contact = config.contact || {};

  /* ------------------------------------------------------------------------
     Helper: Escape HTML safely for dynamic rendering
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Helper: Build dynamic WhatsApp URL
     ------------------------------------------------------------------------ */
  function getWhatsAppUrl() {
    const cleanNum = String(contact.whatsappNumber || "").replace(/[^\d]/g, "");
    if (!cleanNum) return null;
    const msg = encodeURIComponent(
      contact.whatsappPrefilledMessage ||
        "Hello Fatima! I would like to discuss a design project."
    );
    return `https://wa.me/${cleanNum}?text=${msg}`;
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Navigation
     ------------------------------------------------------------------------ */
  function initHeaderAndNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");

    if (header) {
      const onScroll = () => {
        if (window.scrollY > 24) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && menu) {
      const closeMenu = () => {
        toggle.classList.remove("open");
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      };

      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        document.body.style.overflow = isOpen ? "hidden" : "";
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menu.classList.contains("open")) {
          closeMenu();
        }
      });
    }

    // Highlight active nav link based on current page
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Smooth Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Back to Top Button (Floating + Footer)
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const floatingBtn = document.querySelector(".back-to-top");
    const allTopTriggers = document.querySelectorAll(".back-to-top, [data-back-to-top]");

    if (floatingBtn) {
      window.addEventListener(
        "scroll",
        () => {
          floatingBtn.classList.toggle("show", window.scrollY > 420);
        },
        { passive: true }
      );
    }

    allTopTriggers.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Hero Parallax
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    const heroBg = document.querySelector(".hero-bg");
    if (!heroBg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < window.innerHeight) {
          heroBg.style.transform = `scale(1.02) translateY(${window.scrollY * 0.12}px)`;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. Contact & Social Links Binding (from site-config.js)
     ------------------------------------------------------------------------ */
  function initConfigBindings() {
    const waUrl = getWhatsAppUrl();
    const hasEmail =
      contact.email && !String(contact.email).toUpperCase().includes("YOUR_EMAIL_HERE");
    const hasIg = Boolean(contact.instagramUrl && contact.instagramUrl.trim());

    // Email display & links (desktop: Gmail Web Compose; mobile: native Gmail/Mail app via mailto:)
    const isMobileDevice =
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") ||
      window.matchMedia("(max-width: 820px)").matches;
    const emailHref = hasEmail
      ? isMobileDevice
        ? `mailto:${contact.email}`
        : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`
      : "contact.html#contact-form";

    const applyEmailLink = (el) => {
      el.setAttribute("href", emailHref);
      if (hasEmail && !isMobileDevice) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    };

    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = contact.email || "YOUR_EMAIL_HERE@example.com";
      if (el.tagName === "A") {
        applyEmailLink(el);
      }
    });

    document.querySelectorAll("[data-config-email-link]").forEach((el) => {
      if (hasEmail) {
        applyEmailLink(el);
      }
    });

    document.querySelectorAll("[data-config-email-note]").forEach((el) => {
      el.style.display = hasEmail ? "none" : "block";
    });

    // WhatsApp display & links
    document.querySelectorAll("[data-config-whatsapp-text]").forEach((el) => {
      el.textContent = waUrl
        ? `+${String(contact.whatsappNumber).replace(/[^\d]/g, "")}`
        : contact.whatsappDisplay || "Add Your WhatsApp Number";
    });

    document.querySelectorAll("[data-config-whatsapp-link]").forEach((el) => {
      if (waUrl) {
        el.setAttribute("href", waUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "contact.html#contact-form");
        el.addEventListener("click", (e) => {
          if (window.location.pathname.toLowerCase().includes("contact.html")) {
            e.preventDefault();
            showPlaceholderNotice(
              "WhatsApp number placeholder is ready — add your real number inside assets/js/site-config.js to activate direct WhatsApp chat."
            );
          }
        });
      }
    });

    document.querySelectorAll("[data-config-whatsapp-note]").forEach((el) => {
      el.style.display = waUrl ? "none" : "block";
    });

    // Instagram display & links
    document.querySelectorAll("[data-config-instagram-text]").forEach((el) => {
      el.textContent = contact.instagramHandle || "@your_instagram_handle";
    });

    document.querySelectorAll("[data-config-instagram-link]").forEach((el) => {
      if (hasIg) {
        el.setAttribute("href", contact.instagramUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "contact.html#contact-form");
        el.addEventListener("click", (e) => {
          if (window.location.pathname.toLowerCase().includes("contact.html")) {
            e.preventDefault();
            showPlaceholderNotice(
              "Instagram link placeholder is ready — add your real Instagram URL inside assets/js/site-config.js to activate the profile link."
            );
          }
        });
      }
    });

    document.querySelectorAll("[data-config-instagram-note]").forEach((el) => {
      el.style.display = hasIg ? "none" : "block";
    });

    // Footer copyright year
    document.querySelectorAll("[data-config-year]").forEach((el) => {
      el.textContent = config.year || "2026";
    });
  }

  function showPlaceholderNotice(message) {
    const statusBox = document.getElementById("form-status");
    if (!statusBox) return;
    statusBox.className = "form-status show success";
    statusBox.textContent = message;
    statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ------------------------------------------------------------------------
     6. Portfolio Rendering (Home preview + Full filterable Portfolio page)
     ------------------------------------------------------------------------ */
  function createPortfolioCardHtml(item) {
    const badge = item.isPlaceholder
      ? `<span class="placeholder-pill">Sample Placeholder</span>`
      : "";
    return `
      <article class="portfolio-card reveal" data-category="${escapeHtml(item.category)}" data-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(item.title)}">
        <div class="portfolio-media">
          ${badge}
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.title)}" loading="lazy" />
          <div class="portfolio-overlay">
            <span class="overlay-cta">
              View Details
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </div>
        </div>
        <div class="portfolio-body">
          <span class="portfolio-category">${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>
      </article>
    `;
  }

  function initPortfolio() {
    const items = Array.isArray(config.portfolioItems) ? config.portfolioItems : [];
    const categories = Array.isArray(config.portfolioCategories)
      ? config.portfolioCategories
      : ["All"];

    // Home page preview (6 distinct categories)
    const previewContainer = document.getElementById("portfolio-preview-grid");
    if (previewContainer) {
      const seenCategories = new Set();
      const previewItems = [];
      for (const item of items) {
        if (!seenCategories.has(item.category)) {
          seenCategories.add(item.category);
          previewItems.push(item);
        }
        if (previewItems.length === 6) break;
      }
      previewContainer.innerHTML = previewItems.map(createPortfolioCardHtml).join("");
      bindCardClicks(previewContainer, items);
    }

    // Full portfolio page grid + filter bar
    const fullGrid = document.getElementById("portfolio-grid");
    const filterBar = document.getElementById("portfolio-filters");

    if (fullGrid && filterBar) {
      filterBar.innerHTML = categories
        .map(
          (cat, i) => `
          <button type="button" class="filter-btn${i === 0 ? " active" : ""}" data-filter="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>`
        )
        .join("");

      fullGrid.innerHTML = items.map(createPortfolioCardHtml).join("");
      bindCardClicks(fullGrid, items);

      // Apply URL ?category= filter if present
      const urlParams = new URLSearchParams(window.location.search);
      const initialCat = urlParams.get("category");

      const applyFilter = (selected) => {
        filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-filter") === selected);
        });

        fullGrid.querySelectorAll(".portfolio-card").forEach((card) => {
          const match = selected === "All" || card.getAttribute("data-category") === selected;
          card.classList.toggle("hidden", !match);
          if (match) {
            card.classList.add("visible");
          }
        });
      };

      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        applyFilter(btn.getAttribute("data-filter"));
      });

      if (initialCat && categories.includes(initialCat)) {
        applyFilter(initialCat);
      }
    }
  }

  function bindCardClicks(container, items) {
    const openForCard = (card) => {
      if (!card) return;
      const id = card.getAttribute("data-id");
      const item = items.find((p) => p.id === id);
      if (item) openLightbox(item);
    };

    container.addEventListener("click", (e) => {
      openForCard(e.target.closest(".portfolio-card"));
    });

    container.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".portfolio-card");
        if (card) {
          e.preventDefault();
          openForCard(card);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Lightbox Modal
     ------------------------------------------------------------------------ */
  function openLightbox(item) {
    let lightbox = document.getElementById("portfolio-lightbox");
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.id = "portfolio-lightbox";
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-labelledby", "lightbox-title");
      lightbox.innerHTML = `
        <div class="lightbox-dialog">
          <button type="button" class="lightbox-close" aria-label="Close preview">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <div class="lightbox-media">
            <img id="lightbox-img" src="" alt="" />
          </div>
          <div class="lightbox-info">
            <span class="lightbox-badge" id="lightbox-badge"></span>
            <span class="portfolio-category" id="lightbox-cat"></span>
            <h3 id="lightbox-title"></h3>
            <p id="lightbox-desc"></p>
            <div class="lightbox-meta">
              <strong>Format / Scope:</strong> <span id="lightbox-deliverable"></span>
            </div>
            <a href="contact.html" class="btn btn-primary">
              Request Similar Design
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      `;
      document.body.appendChild(lightbox);

      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox || e.target.closest(".lightbox-close")) {
          closeLightbox();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
          closeLightbox();
        }
      });
    }

    document.getElementById("lightbox-img").src = item.image;
    document.getElementById("lightbox-img").alt = item.alt || item.title;
    const badgeEl = document.getElementById("lightbox-badge");
    if (item.isPlaceholder) {
      badgeEl.textContent = "Sample Placeholder — Editable";
      badgeEl.style.display = "inline-block";
    } else {
      badgeEl.style.display = "none";
    }
    document.getElementById("lightbox-cat").textContent = item.category;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-desc").textContent = item.description;
    document.getElementById("lightbox-deliverable").textContent =
      item.deliverable || "Custom Creative Design";

    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("portfolio-lightbox");
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     8. Functional Contact Form
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = (form.elements.name.value || "").trim();
      const email = (form.elements.email.value || "").trim();
      const subject = (form.elements.subject.value || "").trim();
      const message = (form.elements.message.value || "").trim();

      if (!name || !email || !subject || !message) {
        statusBox.className = "form-status show error";
        statusBox.textContent = "Please complete all required fields before sending your message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusBox.className = "form-status show error";
        statusBox.textContent = "Please enter a valid email address.";
        return;
      }

      const endpoint = (contact.formspreeEndpoint || "").trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.innerHTML : "";

      if (endpoint) {
        try {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
          }

          const res = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, subject, message })
          });

          if (!res.ok) throw new Error("Submission failed");

          statusBox.className = "form-status show success";
          statusBox.textContent =
            "Thank you for reaching out! Your message has been sent successfully. Fatima Creative Design will respond soon.";
          form.reset();
        } catch (err) {
          statusBox.className = "form-status show error";
          statusBox.textContent =
            "We could not send your message automatically right now. Please try again or reach out via email or WhatsApp.";
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
        }
        return;
      }

      // No Formspree endpoint yet — validate & prepare clean mailto fallback if real email configured
      const hasRealEmail =
        contact.email && !String(contact.email).toUpperCase().includes("YOUR_EMAIL_HERE");

      if (hasRealEmail) {
        const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
        );
        window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
        statusBox.className = "form-status show success";
        statusBox.textContent =
          "Thank you! Your email client has been opened with your message ready to send to " +
          contact.email +
          ".";
        form.reset();
      } else {
        statusBox.className = "form-status show success";
        statusBox.textContent =
          "Thank you, " +
          name +
          "! Your message passed validation. To receive inquiries directly, update your email or Formspree endpoint inside assets/js/site-config.js.";
        form.reset();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndNav();
    initConfigBindings();
    initPortfolio();
    initScrollReveal();
    initBackToTop();
    initHeroParallax();
    initContactForm();
  });
})();
