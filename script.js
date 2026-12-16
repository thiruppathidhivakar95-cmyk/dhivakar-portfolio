/* ==========================================================================
   DHIVAKAR T — PORTFOLIO INTERACTIVITY
   ========================================================================== */

/**
 * Editable portfolio configuration.
 * - Add a Formspree endpoint (e.g., "https://formspree.io/f/your_id") to send
 *   contact messages directly without opening the visitor's email client.
 * - Leave formspreeEndpoint empty ("") to use the built-in mailto: fallback.
 */
const PORTFOLIO_CONFIG = {
  recipientEmail: "dhivakaraiml@dmice.ac.in",
  formspreeEndpoint: "",
  typingRoles: [
    "AI/ML Enthusiast",
    "Python Developer",
    "Web Developer",
    "Problem Solver",
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initHeaderAndNavigation();
  initTypingEffect();
  initScrollReveal();
  initProjectTabs();
  initModals();
  initCopyButtons();
  initContactForm();
});

/* 1. Footer Copyright Year */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* 2. Sticky Header, Scroll Progress, Active Nav Highlight & Mobile Menu */
function initHeaderAndNavigation() {
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 16);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    // Active nav highlight based on scroll position
    const marker = scrollY + 140;
    let activeId = "";
    for (const section of sections) {
      if (section.offsetTop <= marker) {
        activeId = section.id;
      }
    }

    // Ensure the last section highlights when scrolled to the bottom of the page
    if (
      sections.length > 0 &&
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    ) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", target === activeId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && navMenu.classList.contains("open")) {
        closeMenu();
      }
    });
  }
}

/* 3. Typing Animation */
function initTypingEffect() {
  const target = document.getElementById("typingText");
  if (!target) return;

  const roles = PORTFOLIO_CONFIG.typingRoles;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || roles.length === 0) {
    target.textContent = roles[0] || "";
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 42);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);
      if (charIndex >= currentRole.length) {
        isDeleting = true;
        window.setTimeout(tick, 1700);
        return;
      }
      window.setTimeout(tick, 75);
    }
  }

  window.setTimeout(tick, 1500);
}

/* 4. Scroll Reveal Animations */
function initScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* 5. Interactive Project Tabs */
function initProjectTabs() {
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn, index) => {
    const activateTab = (targetBtn) => {
      const targetTab = targetBtn.getAttribute("data-tab");

      tabButtons.forEach((item) => {
        const isSelected = item === targetBtn;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
        item.setAttribute("tabindex", isSelected ? "0" : "-1");
      });

      tabPanels.forEach((panel) => {
        const isMatch = panel.id === `tab-${targetTab}`;
        panel.classList.toggle("active", isMatch);
        panel.hidden = !isMatch;
      });
    };

    btn.setAttribute("tabindex", btn.classList.contains("active") ? "0" : "-1");

    btn.addEventListener("click", () => activateTab(btn));

    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + dir + tabButtons.length) % tabButtons.length;
        activateTab(tabButtons[nextIndex]);
        tabButtons[nextIndex].focus();
      }
    });
  });
}

/* 6. Accessible Project & Certificate Modals */
function initModals() {
  let lastFocusedEl = null;

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(modal) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  const openProjectBtn = document.getElementById("openProjectModal");
  const projectModal = document.getElementById("projectModal");
  if (openProjectBtn && projectModal) {
    openProjectBtn.addEventListener("click", () => openModal(projectModal));
  }

  const certModal = document.getElementById("certModal");
  const certModalTitle = document.getElementById("certModalTitle");
  const certModalImg = document.getElementById("certModalImg");
  const certButtons = Array.from(document.querySelectorAll(".cert-preview-btn"));

  certButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!certModal || !certModalTitle || !certModalImg) return;
      const title = btn.getAttribute("data-cert-title") || "Certificate";
      const imgSrc = btn.getAttribute("data-cert-img") || "";
      certModalTitle.textContent = title;
      certModalImg.src = imgSrc;
      certModalImg.alt = `${title} preview`;
      openModal(certModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close-modal");
      if (modalId) closeModal(document.getElementById(modalId));
    });
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener("keydown", (event) => {
    const openOverlay = document.querySelector(".modal-overlay:not([hidden])");
    if (!openOverlay) return;

    if (event.key === "Escape") {
      closeModal(openOverlay);
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements(openOverlay);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* 7. Copy Email Helper */
function initCopyButtons() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const text = copyBtn.getAttribute("data-copy") || PORTFOLIO_CONFIG.recipientEmail;
    try {
      await navigator.clipboard.writeText(text);
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      window.setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch {
      copyBtn.textContent = text;
    }
  });
}

/* 8. Contact Form (Formspree AJAX if configured, otherwise clean mailto: fallback) */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  if (!form || !statusEl || !submitBtn) return;

  function setStatus(message, type) {
    statusEl.textContent = message;
    statusEl.className = `form-status ${type}`;
  }

  const fields = ["name", "email", "subject", "message"].map((key) => form.elements[key]);
  fields.forEach((field) => {
    field?.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameEl = form.elements.name;
    const emailEl = form.elements.email;
    const subjectEl = form.elements.subject;
    const messageEl = form.elements.message;

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const message = messageEl.value.trim();

    [nameEl, emailEl, subjectEl, messageEl].forEach((el) => el.removeAttribute("aria-invalid"));

    if (!name || !email || !subject || !message) {
      const firstMissing = [nameEl, emailEl, subjectEl, messageEl].find((el) => !el.value.trim());
      if (firstMissing) {
        firstMissing.setAttribute("aria-invalid", "true");
        firstMissing.focus();
      }
      setStatus("Please fill in all fields before sending.", "error");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      emailEl.setAttribute("aria-invalid", "true");
      emailEl.focus();
      setStatus("Please enter a valid email address.", "error");
      return;
    }

    // Option A: Direct Formspree submission when configured
    if (PORTFOLIO_CONFIG.formspreeEndpoint) {
      submitBtn.disabled = true;
      setStatus("Sending message...", "");

      try {
        const response = await fetch(PORTFOLIO_CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (response.ok) {
          form.reset();
          setStatus("Message sent successfully. Thank you for reaching out!", "success");
        } else {
          setStatus(
            `Could not send automatically. Please email ${PORTFOLIO_CONFIG.recipientEmail} directly.`,
            "error"
          );
        }
      } catch {
        setStatus(
          `Network error while sending. Please email ${PORTFOLIO_CONFIG.recipientEmail} directly.`,
          "error"
        );
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // Option B: Built-in mailto: client launch (zero backend required)
    const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:${PORTFOLIO_CONFIG.recipientEmail}?subject=${mailSubject}&body=${mailBody}`;

    setStatus(
      `Opening your email app to send to ${PORTFOLIO_CONFIG.recipientEmail}...`,
      "success"
    );
    window.location.href = mailtoUrl;
  });
}
