import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("styles/main.css", "utf8");
const js = readFileSync("scripts/main.js", "utf8");

describe("landing Service 2T", () => {
  it("mantiene la estructura semántica y los landmarks", () => {
    expect(html).toContain('lang="es-AR"');
    expect(html).toContain('<main id="contenido">');
    expect(html).toContain('class="skip-link" href="#contenido"');
    expect(html).toContain('id="inicio"');
    expect(html).toContain('id="servicios"');
    expect(html).toContain('id="proceso"');
    expect(html).toContain('id="zona"');
    expect(html).toContain('id="testimonios"');
    // La jerarquía de encabezados no debe saltar: el proceso usa h3, no h4
    expect(html).not.toContain("<h4>Recepción</h4>");
  });

  it("conserva los CTA de conversión por WhatsApp", () => {
    expect(html).toContain('href="https://wa.me/543462610671"');
    expect(html).toContain('class="whatsapp-float"');
    expect(html).toContain('aria-label="Contactar por WhatsApp"');
  });

  it("incluye todos los servicios y la política de presupuesto", () => {
    [
      "Diagnóstico técnico",
      "Carburación y puesta a punto",
      "Cambio de cadena",
      "Service preventivo",
    ].forEach((servicio) => {
      expect(html).toContain(servicio);
    });
    expect(html).toContain("Presupuesto según diagnóstico");
    expect(html).toContain("Sancti Spiritu, Santa Fe, Argentina");
  });

  it("tiene metadatos de SEO local y para compartir", () => {
    expect(html).toContain(
      "<title>Service 2T | Reparación integral en Sancti Spiritu</title>"
    );
    expect(html).toContain('name="description"');
    expect(html).toContain('name="theme-color"');
    expect(html).toContain('rel="icon"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain("images/og-image.jpg");
  });

  it("es accesible: skip-link, íconos decorativos ocultos y foco visible", () => {
    expect(html).toContain('aria-hidden="true"');
    expect(css).toContain(":focus-visible");
    // los SVG decorativos no deben quedar sin ocultar
    expect(html).not.toMatch(/<svg(?![^>]*aria-hidden)[^>]*stroke="currentColor"/);
  });

  it("optimiza imágenes: WebP, dimensiones explícitas y prioridad del hero", () => {
    expect(html).toContain('<source srcset="images/hero.webp" type="image/webp"');
    expect(html).toContain('width="704"');
    expect(html).toContain('height="1024"');
    expect(html).toContain('fetchpriority="high"');
    expect(html).toContain("images/brand-mark.png");
  });

  it("usa la paleta derivada del logo y sin restos de plantilla", () => {
    expect(css).toContain("--navy:");
    expect(css).toContain("--gold:");
    expect(css).toContain("--cream:");
    expect(css).toContain("background-color: var(--cream)");
    expect(css).not.toContain("Enercare");
  });

  it("cumple las guidelines de animación", () => {
    expect(css).not.toContain("transition: all");
    expect(css).toContain("prefers-reduced-motion");
    expect(css).toContain(".js [data-reveal]");
  });

  it("tiene navegación móvil real (hamburguesa) y no la esconde sin más", () => {
    expect(html).toContain('class="nav-toggle"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="nav-menu"');
    expect(html).toContain('id="nav-menu"');
  });

  it("carga el JS y engancha los hooks de animación y menú", () => {
    expect(html).toContain('<script src="scripts/main.js" defer></script>');
    expect(html).toContain('data-reveal="fade-up"');
    expect(html).toContain("data-stagger-item");
    expect(html).toContain("data-current-year");
  });

  it("protege las APIs de movimiento y controla el menú por JS", () => {
    expect(js).toContain('document.documentElement.classList.add("js")');
    expect(js).toContain('typeof window.matchMedia === "function"');
    expect(js).toContain(
      'const supportsObserver = typeof window.IntersectionObserver === "function"'
    );
    expect(js).toContain('document.getElementById("nav-menu")');
  });
});
