
/* =========================================
   CDI — CIANNEY
   Developer & Digital Creator
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // 1. MENU MOBILE
  // =========================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {

    function closeMenu() {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");

    menuToggle.addEventListener("click", () => {

      const isOpen = navMenu.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );

    });

    // Fermer le menu après un clic sur un lien
    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Fermer en cliquant à l'extérieur
    document.addEventListener("click", event => {

      const clickedInsideMenu = navMenu.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }

    });

  }


  // =========================================
  // 2. ANIMATIONS AU DÉFILEMENT
  // =========================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    // Solution de secours pour les anciens navigateurs
    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // =========================================
  // 3. NAVIGATION ACTIVE
  // =========================================

  const sections = document.querySelectorAll("section[id]");

  if ("IntersectionObserver" in window && sections.length > 0) {

    const sectionObserver = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const currentId = entry.target.getAttribute("id");

          navLinks.forEach(link => {

            const linkTarget = link.getAttribute("href");

            if (linkTarget === `#${currentId}`) {

              link.classList.add("active");

            } else {

              link.classList.remove("active");

            }

          });

        }

      });

    }, {
      rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // =========================================
  // 4. ANNÉE AUTOMATIQUE DU FOOTER
  // =========================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // =========================================
  // 5. FERMER LE MENU SI ON CHANGE DE TAILLE
  // =========================================

  window.addEventListener("resize", () => {

    if (window.innerWidth > 768 && navMenu) {

      navMenu.classList.remove("open");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      }

    }

  });

});
