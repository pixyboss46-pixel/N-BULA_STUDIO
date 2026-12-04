
const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
  navMenu.classList.remove("open");
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
}

menuButton.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Cerrar menú" : "Abrir menú"
  );
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    closeMenu();

    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Detecta qué sección está visible
const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  threshold: 0.35
});

sections.forEach(section => observer.observe(section));

// Cierra el menú si se cambia a una pantalla grande
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMenu();
  }
});
