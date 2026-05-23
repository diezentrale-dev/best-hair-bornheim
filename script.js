(function () {
  /**
   * Einfacher Zugangsschutz: Passwort liegt im Klartext im ausgelieferten Code.
   * Jede Person kann ihn in „Seitenquelltext anzeigen“ lesen → keine echte Sicherheit.
   * Für echten Schutz: z. B. Hosting mit Basic Auth oder privates Deployment.
   */
  const GATE_SESSION_KEY = "bh-gate-v1";
  const GATE_PASSWORD = "BestHair26";

  const gateForm = document.getElementById("site-gate-form");
  const gateInput = document.getElementById("site-gate-password");
  const gateError = document.getElementById("site-gate-error");

  const skipEl = document.querySelector(".skip-link");

  function unlockGate() {
    document.documentElement.classList.add("site-gate-ok");
    try {
      sessionStorage.setItem(GATE_SESSION_KEY, "1");
    } catch (_) {
      /* Zugriff funktioniert nur für diese Ansicht ohne Speicherung */
    }
    if (gateError) gateError.hidden = true;
    if (gateInput) gateInput.value = "";
    if (skipEl) skipEl.removeAttribute("tabindex");
  }

  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  const reveals = document.querySelectorAll("[data-reveal]");
  const hero = document.querySelector(".hero");

  if (document.documentElement.classList.contains("site-gate-ok")) {
    /* Bereits entsperrt (Session) */
    if (skipEl) skipEl.removeAttribute("tabindex");
  } else if (gateForm && gateInput && gateError) {
    if (skipEl) skipEl.setAttribute("tabindex", "-1");
    gateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = gateInput.value.trim();
      gateError.hidden = true;
      if (value === GATE_PASSWORD) unlockGate();
      else {
        gateError.hidden = false;
        gateInput.select();
      }
    });
    gateInput.focus();
  }

  /** Mobile navigation */
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const open = header.getAttribute("data-open") === "true";
      const next = !open;
      header.setAttribute("data-open", next ? "true" : "false");
      navToggle.setAttribute("aria-expanded", next ? "true" : "false");
      mobileNav.hidden = !next;
      document.documentElement.style.overflow = next ? "hidden" : "";
    });

    mobileNav.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", () => {
        header.setAttribute("data-open", "false");
        navToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        document.documentElement.style.overflow = "";
      });
    });
  }

  /** Sticky header state */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /** Hero readiness for title lines */
  if (hero && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    requestAnimationFrame(() => hero.classList.add("is-ready"));
  } else if (hero) {
    hero.classList.add("is-ready");
  }

  /** Intersection Observer for reveals */
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /** Gallery: keyboard-friendly horizontal drag on pointer */
  const gallery = document.querySelector("[data-gallery]");
  if (gallery && window.matchMedia("(pointer: fine)").matches) {
    let startX = 0;
    let scrollLeft = 0;
    let isDown = false;

    gallery.addEventListener(
      "pointerdown",
      (e) => {
        isDown = true;
        startX = e.clientX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
        gallery.setPointerCapture(e.pointerId);
      },
      { passive: true },
    );

    gallery.addEventListener("pointerleave", () => {
      isDown = false;
    });

    gallery.addEventListener(
      "pointerup",
      (e) => {
        isDown = false;
        try {
          gallery.releasePointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      },
      { passive: true },
    );

    gallery.addEventListener(
      "pointermove",
      (e) => {
        if (!isDown) return;
        const x = e.clientX - gallery.offsetLeft;
        const walk = (x - startX) * 1.05;
        gallery.scrollLeft = scrollLeft - walk;
      },
      { passive: true },
    );

    gallery.style.cursor = "grab";
    gallery.addEventListener("pointerdown", () => {
      gallery.style.cursor = "grabbing";
    });
    gallery.addEventListener(
      "pointerup",
      () => {
        gallery.style.cursor = "grab";
      },
      { passive: true },
    );
  }
})();
