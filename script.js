
/* =========================================
   UMNA AN-NISA COUNCIL
   INTERACTIONS & ANIMATION ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     1. INTRO SCREEN
  ===================================== */

  const introScreen = document.getElementById("introScreen");

  if (introScreen) {
    setTimeout(() => {
      introScreen.style.pointerEvents = "none";
    }, 2800);

    setTimeout(() => {
      introScreen.remove();
    }, 3900);
  }


  /* =====================================
     2. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.classList.remove("active");
    mainNav.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      document.body.classList.toggle("menu-open", isOpen);
    });

    // Close menu after selecting a section

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

      const clickedInside =
        mainNav.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }

    });

    // Close menu with Escape key

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

  }


  /* =====================================
     3. SCROLL REVEAL ANIMATIONS
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  } else {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  }


  /* =====================================
     4. HEADER SCROLL EFFECT
  ===================================== */

  const siteHeader = document.getElementById("siteHeader");

  function updateHeader() {

    if (!siteHeader) return;

    if (window.scrollY > 50) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* =====================================
     5. FOOTER YEAR
  ===================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* =====================================
     6. SMOOTH ANCHOR NAVIGATION
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* =====================================
     7. OPTIONAL HERO PARALLAX
  ===================================== */

  const hero = document.querySelector(".hero");

  if (hero && !reducedMotion) {

    let ticking = false;

    window.addEventListener("scroll", () => {

      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {

        const scrollPosition = window.scrollY;

        if (scrollPosition < window.innerHeight) {

          hero.style.backgroundPosition =
            `center ${scrollPosition * 0.25}px`;

        }

        ticking = false;

      });

    }, {
      passive: true
    });

  }


  /* =====================================
     8. INITIAL PAGE STATE
  ===================================== */

  document.body.classList.add("page-loaded");

  console.log("UMNA AN-NISA website initialized.");

});
