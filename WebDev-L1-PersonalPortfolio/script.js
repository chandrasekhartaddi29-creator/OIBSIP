/* =========================================================================
   Taddi Chandrasekhar — Personal Portfolio Interactivity
   Oasis Infobyte Web Development Internship — Level 1, Task 2
   Vanilla JavaScript (zero external libraries)
   ========================================================================= */

(function () {
  "use strict";

  // Enable progressive reveal styles only when JS runs
  document.documentElement.classList.add("js-ready");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------------------
     1. STICKY HEADER SHADOW, SCROLL PROGRESS & BACK-TO-TOP BUTTON
     ----------------------------------------------------------------------- */
  const siteHeader = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 12);
    }

    if (scrollProgress && docHeight > 0) {
      const percent = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgress.style.width = `${percent}%`;
    }

    if (scrollTopBtn) {
      scrollTopBtn.hidden = scrollY < 380;
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* -----------------------------------------------------------------------
     2. RESPONSIVE MOBILE NAVIGATION MENU
     ----------------------------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    siteNav.classList.toggle("open", isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK ON SCROLL
     ----------------------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* -----------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
     ----------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* -----------------------------------------------------------------------
     5. HERO ROLE ROTATOR (strictly supplied career interests)
     ----------------------------------------------------------------------- */
  const typingRole = document.getElementById("typing-role");
  const roles = [
    "Software Development",
    "Python & Java",
    "AI Engineering",
    "Web Development",
  ];

  if (typingRole && !reducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = false;

    function tickRole() {
      const current = roles[roleIdx];

      if (isDeleting) {
        charIdx -= 1;
        typingRole.textContent = current.slice(0, charIdx);
      } else {
        charIdx += 1;
        typingRole.textContent = current.slice(0, charIdx);
      }

      let delay = isDeleting ? 45 : 85;

      if (!isDeleting && charIdx === current.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 320;
      }

      window.setTimeout(tickRole, delay);
    }

    window.setTimeout(() => {
      isDeleting = true;
      tickRole();
    }, 2000);
  }

  /* -----------------------------------------------------------------------
     6. INTERACTIVE CATEGORY FILTERS (SKILLS & PROJECTS)
     ----------------------------------------------------------------------- */
  function setupFilterGroup(buttonSelector, itemSelector, btnAttr, itemAttr, gridId) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));
    const grid = gridId ? document.getElementById(gridId) : null;

    if (buttons.length === 0 || items.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute(btnAttr);

        if (grid) {
          grid.classList.toggle("is-filtered", filter !== "all");
        }

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        items.forEach((item) => {
          const category = item.getAttribute(itemAttr);
          const show = filter === "all" || category === filter;
          item.classList.toggle("is-hidden", !show);
          if (show) {
            item.classList.add("is-visible");
          }
        });
      });
    });
  }

  setupFilterGroup(
    "[data-skill-filter]",
    "[data-skill-category]",
    "data-skill-filter",
    "data-skill-category",
    "skills-grid"
  );

  setupFilterGroup(
    "[data-project-filter]",
    "[data-project-category]",
    "data-project-filter",
    "data-project-category",
    "projects-grid"
  );

  /* -----------------------------------------------------------------------
     7. PROJECT DETAILS MODAL
     Strictly factual information — no invented tech stacks or metrics
     ----------------------------------------------------------------------- */
  const projectData = {
    inflow: {
      category: "AI / Hybrid RAG Project",
      title: "INFLOW Assistant",
      description:
        "INFLOW Assistant is a Hybrid RAG (Retrieval-Augmented Generation) project focused on retrieving relevant context and assisting users with grounded answers. Additional architecture details, repository link, or demo links can be added here when available.",
      tags: ["Hybrid RAG", "AI Engineering", "Assistant"],
      liveUrl: null,
    },
    "edible-oil": {
      category: "Digital Platform & Campaign",
      title: "National Campaign and Digital Platform for Reducing Edible Oil Consumption",
      description:
        "A campaign and digital platform concept aimed at promoting public awareness around reducing edible oil consumption through accessible digital presentation and structured outreach. Specific implementation details or live URLs can be added here when available.",
      tags: ["Digital Platform", "Public Campaign", "Web"],
      liveUrl: null,
    },
    technova: {
      category: "Oasis Infobyte — Level 1, Task 1",
      title: "TechNova Responsive Landing Page",
      description:
        "A modern, responsive technology company landing page built strictly with HTML5 and CSS3 (zero JavaScript and zero external frameworks). Features a blue, navy, and white theme, CSS Flexbox and Grid layouts, media queries across desktop/tablet/mobile, hover effects, and accessible semantic markup.",
      tags: ["HTML5", "CSS3", "Flexbox & Grid", "Responsive Design"],
      liveUrl: "../WebDev-L1-LandingPage/index.html",
      liveLabel: "Open TechNova Landing Page",
    },
  };

  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalTags = document.getElementById("modal-tags");
  const modalActions = document.getElementById("modal-actions");
  let lastFocusedTrigger = null;

  function openProjectModal(projectKey, triggerEl) {
    const info = projectData[projectKey];
    if (!info || !modalBackdrop) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalCategory.textContent = info.category;
    modalTitle.textContent = info.title;
    modalDescription.textContent = info.description;

    modalTags.innerHTML = "";
    info.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalActions.innerHTML = "";
    if (info.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.href = info.liveUrl;
      liveLink.className = "btn btn-primary";
      liveLink.textContent = info.liveLabel || "Open Project";
      modalActions.appendChild(liveLink);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "filter-btn";
    closeBtn.textContent = "Close";
    closeBtn.addEventListener("click", closeProjectModal);
    modalActions.appendChild(closeBtn);

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project-modal"), btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  /* -----------------------------------------------------------------------
     8. CONTACT FORM CLIENT-SIDE VALIDATION
     Honest frontend preview — no fake backend submission
     ----------------------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      input.classList.toggle("invalid", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameVal = document.getElementById("sender-name").value.trim();
      const emailVal = document.getElementById("sender-email").value.trim();
      const subjectVal = document.getElementById("sender-subject").value.trim();
      const messageVal = document.getElementById("sender-message").value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError("sender-name", "error-name", "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError("sender-name", "error-name", "");
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        setFieldError("sender-email", "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("sender-email", "error-email", "");
      }

      if (subjectVal.length < 3) {
        setFieldError("sender-subject", "error-subject", "Please add a short subject.");
        valid = false;
      } else {
        setFieldError("sender-subject", "error-subject", "");
      }

      if (messageVal.length < 10) {
        setFieldError("sender-message", "error-message", "Please enter a message of at least 10 characters.");
        valid = false;
      } else {
        setFieldError("sender-message", "error-message", "");
      }

      if (!valid) {
        if (formFeedback) formFeedback.hidden = true;
        return;
      }

      if (formFeedback) {
        formFeedback.textContent = `Thank you, ${nameVal}! Your message passed client-side validation. (Frontend demo only — connect a backend or email service to deliver messages.)`;
        formFeedback.hidden = false;
      }

      contactForm.reset();
    });

    ["sender-name", "sender-email", "sender-subject", "sender-message"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        const suffix = id.replace("sender-", "");
        setFieldError(id, `error-${suffix}`, "");
      });
    });
  }
})();
