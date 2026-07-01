# Punto Corte Tecnico Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, high-conversion landing page for Punto Corte Tecnico with WhatsApp as primary CTA, workshop visit as secondary CTA, and local SEO for Sancti Spiritu.

**Architecture:** Use a simple static stack with one semantic `index.html`, one focused stylesheet, and one small JavaScript file for non-critical progressive enhancements. Keep all critical navigation/actions functional without JavaScript and prioritize scanability on mobile first. Validate required content and link behavior with Vitest + JSDOM tests.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Vitest, JSDOM, npm scripts

---

## Planned File Structure

- Create: `index.html`
  - Single-page semantic layout with hero, services, process, local block, testimonials, and footer.
- Create: `styles/main.css`
  - Visual system, responsive layout, typography scale, CTA styling, floating WhatsApp button, reduced motion behavior.
- Create: `scripts/main.js`
  - Progressive enhancement only (CTA helper binding, year injection, optional smooth scroll guard).
- Create: `tests/landing.test.js`
  - DOM/content tests for mandatory business requirements.
- Create: `vitest.config.js`
  - JSDOM environment for DOM parsing tests.
- Modify: `package.json`
  - Add scripts (`test`, `test:watch`) and dev dependencies.
- Create: `.gitignore`
  - Ignore `node_modules` and coverage artifacts.

## Task 1: Project Setup and Semantic Skeleton

**Files:**
- Create: `tests/landing.test.js`
- Create: `vitest.config.js`
- Modify: `package.json`
- Create: `index.html`
- Create: `.gitignore`

- [ ] **Step 1: Write the failing test for required page skeleton**

```js
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");

describe("landing skeleton", () => {
  it("has required semantic sections", () => {
    expect(html).toContain('<h1>Punto Corte Tecnico</h1>');
    expect(html).toContain('id="servicios"');
    expect(html).toContain('id="proceso"');
    expect(html).toContain('id="zona"');
    expect(html).toContain('id="contacto"');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL with `ENOENT: no such file or directory, open 'index.html'`

- [ ] **Step 3: Add minimal tooling and semantic HTML to pass**

`package.json` (replace content):

```json
{
  "name": "pagina-motosierra",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch"
  },
  "devDependencies": {
    "jsdom": "^24.1.1",
    "vitest": "^2.0.5"
  }
}
```

`vitest.config.js`:

```js
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node"
  }
});
```

`index.html`:

```html
<!doctype html>
<html lang="es-AR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Punto Corte Tecnico | Reparacion integral en Sancti Spiritu</title>
    <meta
      name="description"
      content="Reparacion integral de cortadoras de pasto, motoguadanas y motosierras en Sancti Spiritu, Santa Fe."
    />
    <link rel="stylesheet" href="styles/main.css" />
  </head>
  <body>
    <header>
      <h1>Punto Corte Tecnico</h1>
      <p>Reparacion integral de maquinaria de corte en Sancti Spiritu.</p>
    </header>

    <main>
      <section id="servicios"></section>
      <section id="proceso"></section>
      <section id="zona"></section>
    </main>

    <footer id="contacto"></footer>

    <script src="scripts/main.js" defer></script>
  </body>
</html>
```

`.gitignore`:

```gitignore
node_modules/
coverage/
```

- [ ] **Step 4: Install dependencies**

Run: `npm install`
Expected: install completes with `added ... packages` and no errors.

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS with `1 passed`.

- [ ] **Step 6: Commit**

```bash
git init
git add package.json package-lock.json vitest.config.js tests/landing.test.js index.html .gitignore
git commit -m "chore: bootstrap static landing with semantic skeleton and tests"
```

## Task 2: WhatsApp Primary CTA and Floating Button

**Files:**
- Modify: `tests/landing.test.js`
- Modify: `index.html`
- Create: `scripts/main.js`
- Create: `styles/main.css`

- [ ] **Step 1: Write failing test for primary/secondary CTAs and floating WhatsApp button**

Append to `tests/landing.test.js`:

```js
it("includes whatsapp primary CTA, location secondary CTA, and floating whatsapp link", () => {
  expect(html).toContain('href="https://wa.me/543462610671"');
  expect(html).toContain('data-testid="cta-whatsapp-principal"');
  expect(html).toContain('data-testid="cta-como-llegar"');
  expect(html).toContain('data-testid="whatsapp-flotante"');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL on missing CTA selectors and WhatsApp link.

- [ ] **Step 3: Implement hero CTAs and floating button markup + base styles**

Replace `index.html` body content with:

```html
<body>
  <header class="hero" id="inicio">
    <nav class="top-nav">
      <a href="#inicio" aria-label="Inicio">Punto Corte Tecnico</a>
      <a href="#servicios">Servicios</a>
      <a href="#zona">Ubicacion</a>
      <a href="#contacto">Contacto</a>
    </nav>

    <div class="hero-content">
      <h1>Punto Corte Tecnico</h1>
      <p class="hero-subtitle">
        Reparacion integral de maquinas de cortar el pasto, motoguadanas y motosierras en Sancti Spiritu.
      </p>
      <p class="hero-trust">Diagnostico profesional, repuestos de calidad y atencion agil.</p>
      <div class="hero-cta-group">
        <a
          data-testid="cta-whatsapp-principal"
          class="btn btn-primary"
          href="https://wa.me/543462610671?text=Hola%20Punto%20Corte%20Tecnico%2C%20quiero%20consultar%20por%20una%20reparacion"
          >Escribinos por WhatsApp</a
        >
        <a
          data-testid="cta-como-llegar"
          class="btn btn-secondary"
          href="https://maps.google.com/?q=Sancti%20Spiritu%20Santa%20Fe%20Argentina"
          target="_blank"
          rel="noopener noreferrer"
          >Como llegar al taller</a
        >
      </div>
    </div>
  </header>

  <main>
    <section id="servicios"></section>
    <section id="proceso"></section>
    <section id="zona"></section>
  </main>

  <footer id="contacto"></footer>

  <a
    data-testid="whatsapp-flotante"
    class="whatsapp-float"
    href="https://wa.me/543462610671?text=Hola%2C%20quiero%20un%20diagnostico"
    aria-label="Contactar por WhatsApp"
    >WhatsApp</a
  >

  <script src="scripts/main.js" defer></script>
</body>
```

Create `styles/main.css`:

```css
:root {
  --bg: #f7f2e8;
  --text: #1f2328;
  --brand: #1f5f3a;
  --brand-2: #d17f2f;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Barlow", "Trebuchet MS", sans-serif;
  color: var(--text);
  background: radial-gradient(circle at 15% 10%, #fff8e8, var(--bg));
}

.hero {
  padding: 2rem 1rem 3rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
}

.btn-primary {
  background: var(--brand);
  color: #fff;
}

.btn-secondary {
  background: #fff;
  color: var(--text);
  border: 2px solid var(--text);
}

.whatsapp-float {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  background: #23b656;
  color: #fff;
  text-decoration: none;
  padding: 0.8rem 1rem;
  border-radius: 999px;
  font-weight: 700;
}
```

Create `scripts/main.js`:

```js
const yearNode = document.querySelector("[data-current-year]");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS with `2 passed`.

- [ ] **Step 5: Commit**

```bash
git add index.html styles/main.css scripts/main.js tests/landing.test.js
git commit -m "feat: add whatsapp-first hero with floating contact CTA"
```

## Task 3: Services, Process, Local Block, and Budget-by-Diagnosis Messaging

**Files:**
- Modify: `tests/landing.test.js`
- Modify: `index.html`

- [ ] **Step 1: Write failing test for required services and local content**

Append to `tests/landing.test.js`:

```js
it("contains all required services and budget-by-diagnosis policy", () => {
  const requiredServices = [
    "Diagnostico tecnico",
    "Carburacion y puesta a punto",
    "Cambio de cadena y sistema de corte",
    "Service completo preventivo/correctivo",
    "Repuestos y accesorios"
  ];

  requiredServices.forEach((service) => {
    expect(html).toContain(service);
  });

  expect(html).toContain("Presupuesto segun diagnostico");
  expect(html).toContain("Sancti Spiritu, Santa Fe, Argentina");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because sections are empty and required strings are missing.

- [ ] **Step 3: Implement services, process, zone, testimonials, and footer content**

Replace `<main>` and `<footer id="contacto"></footer>` in `index.html` with:

```html
<main>
  <section id="servicios" aria-labelledby="servicios-title">
    <h2 id="servicios-title">Servicios integrales</h2>
    <p>Trabajamos con presupuesto segun diagnostico, sin precios fijos publicados.</p>
    <div class="service-grid">
      <article><h3>Diagnostico tecnico</h3></article>
      <article><h3>Carburacion y puesta a punto</h3></article>
      <article><h3>Cambio de cadena y sistema de corte</h3></article>
      <article><h3>Service completo preventivo/correctivo</h3></article>
      <article><h3>Repuestos y accesorios</h3></article>
    </div>
  </section>

  <section id="proceso" aria-labelledby="proceso-title">
    <h2 id="proceso-title">Como trabajamos</h2>
    <ol>
      <li>Recepcion y diagnostico.</li>
      <li>Presupuesto y aprobacion.</li>
      <li>Reparacion y pruebas.</li>
      <li>Entrega con recomendaciones de uso.</li>
    </ol>
    <p>No se avanza con reparacion sin aprobacion del cliente.</p>
  </section>

  <section id="zona" aria-labelledby="zona-title">
    <h2 id="zona-title">Atencion local</h2>
    <p>Servicio tecnico en Sancti Spiritu, Santa Fe, Argentina y zona.</p>
    <p>Horario de atencion: Lunes a Sabado de 8:00 a 18:00.</p>
    <a href="https://maps.google.com/?q=Sancti%20Spiritu%20Santa%20Fe%20Argentina" target="_blank" rel="noopener noreferrer">Ver ubicacion</a>
  </section>

  <section id="testimonios" aria-labelledby="testimonios-title">
    <h2 id="testimonios-title">Clientes que volvieron a trabajar rapido</h2>
    <blockquote>"Me salvaron la temporada, trabajo prolijo y claro."</blockquote>
    <blockquote>"Me explicaron todo antes de reparar. Excelente atencion."</blockquote>
  </section>
</main>

<footer id="contacto">
  <p>Punto Corte Tecnico - Sancti Spiritu, Santa Fe, Argentina</p>
  <p>WhatsApp: <a href="https://wa.me/543462610671">3416620491</a></p>
  <a class="btn btn-primary" href="https://wa.me/543462610671">Consultar por WhatsApp</a>
  <small>&copy; <span data-current-year></span> Punto Corte Tecnico</small>
</footer>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS with `3 passed`.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.test.js
git commit -m "feat: add required services local content and trust sections"
```

## Task 4: SEO and Progressive-Enhancement Resilience

**Files:**
- Modify: `tests/landing.test.js`
- Modify: `index.html`

- [ ] **Step 1: Write failing test for SEO metadata and no-JS critical links**

Append to `tests/landing.test.js`:

```js
it("includes local SEO metadata and keeps critical actions as standard links", () => {
  expect(html).toContain("<title>Punto Corte Tecnico | Reparacion integral en Sancti Spiritu</title>");
  expect(html).toContain('name="description"');
  expect(html).toContain('lang="es-AR"');

  expect(html).toContain('href="https://wa.me/543462610671"');
  expect(html).toContain("Ver ubicacion");
  expect(html).toContain("<noscript>");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because `<noscript>` fallback is not yet included.

- [ ] **Step 3: Add noscript fallback and structured local snippet**

In `index.html`, right after opening `<body>` add:

```html
<noscript>
  <div>
    Tu navegador tiene JavaScript desactivado. Podes escribirnos por
    <a href="https://wa.me/543462610671">WhatsApp</a>
    o ver
    <a href="https://maps.google.com/?q=Sancti%20Spiritu%20Santa%20Fe%20Argentina">la ubicacion del taller</a>.
  </div>
</noscript>
```

Inside `<head>`, add JSON-LD local business snippet:

```html
<script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "Punto Corte Tecnico",
    "areaServed": "Sancti Spiritu, Santa Fe, Argentina",
    "telephone": "+54 341 662-0491",
    "url": "https://example.com"
  }
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS with `4 passed`.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.test.js
git commit -m "feat: add seo metadata resilience and local business schema"
```

## Task 5: Responsive Polish, Accessibility, and Final Verification

**Files:**
- Modify: `styles/main.css`
- Modify: `tests/landing.test.js`
- Modify: `package.json`

- [ ] **Step 1: Write failing test for key accessibility hints and responsive class hooks**

Append to `tests/landing.test.js`:

```js
it("includes accessibility and responsive hooks", () => {
  expect(html).toContain("aria-label=\"Contactar por WhatsApp\"");
  expect(html).toContain('class="service-grid"');
});
```

- [ ] **Step 2: Run test to verify it fails (if hook missing) or adjust by adding one required hook first**

Run: `npm test -- --run`
Expected: FAIL if either hook is missing. If already present, add one missing selector to test first, then continue.

- [ ] **Step 3: Add responsive layout, motion safety, and focus styles**

Append to `styles/main.css`:

```css
.top-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero-content {
  max-width: 60rem;
  margin: 0 auto;
}

.service-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid #111;
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .hero-cta-group {
    display: grid;
    gap: 0.75rem;
  }

  .whatsapp-float {
    right: 0.75rem;
    bottom: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0ms !important;
    transition-duration: 0ms !important;
    scroll-behavior: auto !important;
  }
}
```

Update `package.json` scripts section:

```json
"scripts": {
  "test": "vitest",
  "test:watch": "vitest --watch",
  "verify": "npm test -- --run"
}
```

- [ ] **Step 4: Run full verification**

Run: `npm run verify`
Expected: PASS with all tests green.

Manual checks:

- Open `index.html` in browser and confirm no overflow on 390px width.
- Confirm both WhatsApp CTAs open chat with `543462610671`.
- Confirm local text references Sancti Spiritu, Santa Fe, Argentina.

- [ ] **Step 5: Commit**

```bash
git add styles/main.css tests/landing.test.js package.json package-lock.json
git commit -m "style: finalize responsive polish accessibility and verification scripts"
```

## Final Integration Task: Smoke Run and Handoff Notes

**Files:**
- Modify: `README.md` (create if absent)

- [ ] **Step 1: Write minimal run/test instructions**

`README.md`:

```md
# Punto Corte Tecnico Landing

## Requisitos
- Node.js 20+

## Instalacion
npm install

## Test
npm run verify

## Vista local
Abrir index.html en el navegador o servir con cualquier static server.
```

- [ ] **Step 2: Verify commands from clean terminal**

Run:
- `npm install`
- `npm run verify`

Expected: Dependencies installed and tests pass.

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: add project usage and verification guide"
```

## Self-Review Checklist (Completed)

1. Spec coverage:
- WhatsApp primary CTA: covered in Task 2.
- Workshop visit CTA: covered in Task 2 and Task 3.
- Required services list: covered in Task 3.
- Budget by diagnosis policy: covered in Task 3.
- Local SEO for Sancti Spiritu: covered in Task 4.
- Static fast architecture: covered in Tasks 1, 4, and 5.
- Responsive desktop/mobile: covered in Task 5.

2. Placeholder scan:
- No `TODO`, `TBD`, or generic unresolved steps present.

3. Type/signature consistency:
- File names, selectors, and CTA identifiers are consistent across tasks.
- WhatsApp number format preserved as `543462610671` in all links.
