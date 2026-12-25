
/* =========================================
   CDI — CIANNEY
   Developer & Digital Creator
   Main JavaScript
========================================= */


/* 1. MENU MOBILE */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );

  });

}


/* 2. FERMER LE MENU APRÈS UN CLIC */

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navMenu?.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");

    menuToggle?.setAttribute(
      "aria-label",
      "Ouvrir le menu"
    );

  });

});


/* 3. MODE CLAIR ET SOMBRE */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("cdi-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

function updateThemeButton() {

  if (!themeToggle) return;

  const isLight = document.body.classList.contains("light-theme");

  themeToggle.textContent = isLight ? "☀" : "☾";

  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Activer le mode sombre" : "Activer le mode clair"
  );

}

updateThemeButton();

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const newTheme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    localStorage.setItem("cdi-theme", newTheme);

    updateThemeButton();

  });

}


/* 4. ANIMATIONS DES SECTIONS */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

}


/* 5. NAVIGATION ACTIVE */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          const currentId = entry.target.id;

          navLinks.forEach((link) => {

            const isActive =
              link.getAttribute("href") === `#${currentId}`;

            link.classList.toggle("active", isActive);

          });

        }

      });

    },
    {
      rootMargin: "-25% 0px -60% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}


/* 6. ANNÉE AUTOMATIQUE */

const currentYear = document.getElementById("current-year");

if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}


/* 7. FORMULAIRE DE CONTACT */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

      alert("Veuillez remplir tous les champs.");

      return;

    }

    const emailAddress = "cianney.dev@gmail.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
      `Nom : ${name}\n` +
      `E-mail : ${email}\n\n` +
      `Message :\n${message}`
    );

    const mailtoLink =
      `mailto:${emailAddress}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoLink;

  });

}
