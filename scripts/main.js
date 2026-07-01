const yearNode = document.querySelector("[data-current-year]");

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

document.documentElement.classList.add("js");
// Señala que este script cargó, para desactivar la red de seguridad del <head>
document.documentElement.classList.add("reveal-js");

const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
const staggerNodes = Array.from(document.querySelectorAll("[data-stagger-item]"));
const motionQuery = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
const reducedMotion = motionQuery ? motionQuery.matches : false;
const supportsObserver = typeof window.IntersectionObserver === "function";
const motionTargets = [...revealNodes, ...staggerNodes];

staggerNodes.forEach((node, index) => {
  node.style.setProperty("--stagger-delay", `${index * 90}ms`);
});

if (motionTargets.length > 0) {
  if (reducedMotion || !supportsObserver) {
    motionTargets.forEach((node) => node.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    motionTargets.forEach((node) => revealObserver.observe(node));
  }
}

// Menú móvil (hamburguesa)
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}
