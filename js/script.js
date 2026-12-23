
/* =========================================
   CDI — CIANNEY
   Developer & Digital Creator
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  const closeSidebar = document.getElementById("closeSidebar");
  const overlay = document.getElementById("overlay");
  const newChat = document.getElementById("newChat");

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // OPEN MENU
  function openMenu() {
    if (!sidebar || !overlay) return;

    sidebar.classList.add("open");
    overlay.classList.add("show");

    document.body.style.overflow = "hidden";

    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Fermer le menu");
    }
  }

  // CLOSE MENU
  function closeMenu() {
    if (!sidebar || !overlay) return;

    sidebar.classList.remove("open");
    overlay.classList.remove("show");

    document.body.style.overflow = "";

    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    }
  }

  // MENU EVENTS
  if (menuButton) {
    menuButton.addEventListener("click", () => {
      const isOpen = sidebar?.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (closeSidebar) {
    closeSidebar.addEventListener("click", closeMenu);
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  // CLOSE MENU WHEN CLICKING A LINK
  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // CLOSE WITH ESCAPE
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // NEW VISIT BUTTON
  if (newChat) {
    newChat.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      history.replaceState(null, "", "#home");

      navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#home") {
          link.classList.add("active");
        }
      });

      closeMenu();
    });
  }

  // ACTIVE NAVIGATION
  if ("IntersectionObserver" in window && sections.length) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentId}`) {
              link.classList.add("active");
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

  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .service-item"
  );

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          revealObserver.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("revealed");
    });

  }

  // AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // RESPONSIVE MENU
  window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
      closeMenu();
    }

  });

  // INITIAL STATE
  closeMenu();

  console.log("CDI — JavaScript chargé avec succès.");

});
