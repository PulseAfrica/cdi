
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const closeSidebar = document.getElementById("closeSidebar");
const overlay = document.getElementById("overlay");
const newChat = document.getElementById("newChat");

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

// Ouvrir le menu mobile
function openMenu() {
  sidebar.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

// Fermer le menu mobile
function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

menuButton.addEventListener("click", openMenu);
closeSidebar.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

// Fermer le menu après navigation
navLinks.forEach(link => {
  link.addEventListener("click", closeMenu);
});

// Navigation active selon la section visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${entry.target.id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}, {
  rootMargin: "-25% 0px -60% 0px"
});

sections.forEach(section => observer.observe(section));

// Bouton nouveau départ
newChat.addEventListener("click", () => {
  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  history.replaceState(null, "", "#home");
});

// Année automatique
document.getElementById("year").textContent =
  new Date().getFullYear();

// Animation d'apparition
const revealElements = document.querySelectorAll(
  ".section-heading, .about-card, .skill-card, .project-card, .service-item"
);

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

// Fermer le menu avec la touche Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
