# Rediseno Bootstrap Premium Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redisenar la landing con Bootstrap 5 y estilo premium minimal, mejorando estetica y copy comercial sin perder conversion por WhatsApp ni romper comportamiento base.

**Architecture:** Se mantiene una landing estatica de una pagina en `index.html`, se incorpora Bootstrap 5 por CDN y se agrega una capa visual custom en `styles/main.css`. Se conserva estructura semantica e IDs criticos para compatibilidad con tests, y se amplian los tests para verificar la integracion del framework y el nuevo acabado visual.

**Tech Stack:** HTML5, CSS3, Bootstrap 5 (CDN), JavaScript vanilla, Vitest.

---

### Task 1: Actualizar pruebas para cubrir Bootstrap y nuevo acabado visual

**Files:**
- Modify: `tests/landing.test.js`
- Test: `tests/landing.test.js`

- [ ] **Step 1: Write the failing test**

```js
it("includes bootstrap, premium typography, and animation hooks", () => {
  expect(html).toContain("cdn.jsdelivr.net/npm/bootstrap@5");
  expect(html).toContain("fonts.googleapis.com");
  expect(html).toContain('class="navbar navbar-expand-lg"');
  expect(html).toContain('data-reveal="fade-up"');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/landing.test.js`
Expected: FAIL in the new test because Bootstrap CDN, new navbar class, and reveal hooks are not present yet.

- [ ] **Step 3: Write minimal implementation**

```js
it("includes bootstrap, premium typography, and animation hooks", () => {
  expect(html).toContain("cdn.jsdelivr.net/npm/bootstrap@5");
  expect(html).toContain("fonts.googleapis.com");
  expect(html).toContain('class="navbar navbar-expand-lg"');
  expect(html).toContain('data-reveal="fade-up"');
});
```

- [ ] **Step 4: Run test to verify it still fails for the right reason**

Run: `npm test -- --run tests/landing.test.js`
Expected: FAIL only in the new case, proving coverage targets missing markup.

- [ ] **Step 5: Commit**

```bash
git add tests/landing.test.js
git commit -m "test: add bootstrap premium visual coverage"
```

### Task 2: Implementar nuevo layout y copy premium minimal en HTML

**Files:**
- Modify: `index.html`
- Test: `tests/landing.test.js`

- [ ] **Step 1: Write the failing test**

```js
it("keeps conversion hooks and adds premium hero trust panel", () => {
  expect(html).toContain('data-testid="cta-whatsapp-principal"');
  expect(html).toContain('data-testid="cta-como-llegar"');
  expect(html).toContain('data-testid="whatsapp-flotante"');
  expect(html).toContain("Trabajo con aprobacion previa");
  expect(html).toContain("Bootstrap");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/landing.test.js`
Expected: FAIL because the new trust copy and Bootstrap reference are absent.

- [ ] **Step 3: Write minimal implementation**

```html
<link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
  rel="stylesheet"
/>
<header class="hero position-relative overflow-hidden" id="inicio">
  <nav class="navbar navbar-expand-lg">
    ...
  </nav>
  <div class="hero-content" data-reveal="fade-up">
    <h1>Punto Corte Tecnico</h1>
    <p>Reparacion integral de motosierras, motoguadanas y cortadoras de pasto.</p>
    <p class="hero-trust">Trabajo con aprobacion previa y repuestos de calidad.</p>
  </div>
</header>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/landing.test.js`
Expected: PASS for all tests in `landing.test.js`.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/landing.test.js
git commit -m "feat: redesign landing structure with bootstrap premium layout"
```

### Task 3: Aplicar capa visual premium y animaciones suaves

**Files:**
- Modify: `styles/main.css`
- Modify: `scripts/main.js`
- Test: `tests/landing.test.js`

- [ ] **Step 1: Write the failing test**

```js
it("includes upgraded visual hooks for premium sections", () => {
  expect(html).toContain('class="service-grid row"');
  expect(html).toContain('class="testimonial-card"');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/landing.test.js`
Expected: FAIL because the new class hooks are not in the markup yet.

- [ ] **Step 3: Write minimal implementation**

```css
:root {
  --bg: #f3f1ec;
  --text: #222328;
  --brand: #1f5f3a;
  --accent: #b87a3a;
}

[data-reveal] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 420ms ease, transform 420ms ease;
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

```js
const revealNodes = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/landing.test.js`
Expected: PASS all tests.

- [ ] **Step 5: Commit**

```bash
git add styles/main.css scripts/main.js tests/landing.test.js index.html
git commit -m "feat: add premium visual skin and section reveal motion"
```

### Task 4: Verificacion final funcional y de regresion

**Files:**
- Verify: `index.html`
- Verify: `styles/main.css`
- Verify: `scripts/main.js`
- Verify: `tests/landing.test.js`

- [ ] **Step 1: Run full automated suite**

Run: `npm run verify`
Expected: All Vitest checks PASS.

- [ ] **Step 2: Validate no regression in critical conversion hooks**

Run: `npm test -- --run tests/landing.test.js`
Expected: PASS with required hooks present (`cta-whatsapp-principal`, `cta-como-llegar`, `whatsapp-flotante`).

- [ ] **Step 3: Manual responsive smoke check**

Run: `npm test -- --run`
Expected: PASS and ready for browser review on mobile/desktop.

- [ ] **Step 4: Commit verification snapshot**

```bash
git add docs/superpowers/plans/2026-06-01-rediseno-bootstrap-premium-implementation.md
git commit -m "docs: add implementation plan for bootstrap premium redesign"
```