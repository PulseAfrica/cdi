
"use strict";

/* =====================================
   CDI — CIANNEY DEVELOPER
   MAIN JAVASCRIPT
===================================== */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("active");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
}

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fermer le menu" : "Ouvrir le menu"
  );

});


/* 2. CLOSE MENU AFTER CLICK */

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    closeMenu();
  });

});


/* 3. CLOSE MENU WITH ESCAPE */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeMenu();
  }

});


/* 4. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* 5. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion
) {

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
      rootMargin: "0px 0px -30px 0px"
    }

  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


/* 6. ACTIVE NAVIGATION ON SCROLL */

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navigationLinks.forEach(link => {

            const isActive =
              link.getAttribute("href") === `#${currentId}`;

            if (isActive) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }

          });

        }

      });

    },

    {
      rootMargin: "-25% 0px -65% 0px"
    }

  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


/* 7. RESPONSIVE MENU SAFETY */

window.addEventListener("resize", () => {

  if (window.innerWidth > 900) {
    closeMenu();
  }

});


/* 8. CONSOLE BRANDING */

console.log(
  "%c CDI — Cianney ",
  "background:#7DA8E8;color:#090D14;font-size:18px;font-weight:bold;padding:10px;"
);

console.log(
  "Developer & Digital Creator | Building digital experiences."
);
