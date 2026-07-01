# Rediseño Profesional Service 2T — Paleta del Logo + Higiene de UI

**Fecha:** 2026-06-30
**Goal:** Que la landing se vea profesional y coherente con la marca, tomando la paleta de colores del propio logo, optimizando assets y corrigiendo todos los hallazgos de la auditoría de *Web Interface Guidelines* — sin perder la conversión por WhatsApp.

**Architecture:** Se mantiene la landing estática de una página (`index.html` + `styles/main.css` + `scripts/main.js`) con **CSS propio** (NO se introduce Bootstrap). Se reescribe la capa de tokens de color, se cablea el JS que hoy está desconectado, se agrega navegación móvil real y se reconcilian los tests con lo que efectivamente se envía.

**Tech Stack:** HTML5, CSS3 (custom properties), JavaScript vanilla, Vitest, ImageMagick (para optimizar imágenes).

---

## Decisiones de diseño (las que me delegaste)

| Tema | Decisión | Motivo |
|---|---|---|
| **Paleta** | Derivarla del logo: navy + oro + crema | Es lo que pediste; unifica página y marca |
| **Logo** | NO rediseñar. Optimizar + generar mark/favicon | El logo está bien resuelto; el problema es que pesa 4.9 MB |
| **Framework** | Seguir con CSS propio, no Bootstrap | Lo vivo es CSS propio; meter Bootstrap sería reescribir todo |
| **Tests** | Reconciliarlos con la realidad ("Service 2T", CSS propio) | Hoy describen un rediseño Bootstrap abandonado; 11/12 fallan |
| **Tipografía** | Mantener Inter + `text-wrap: balance` | Limpia, profesional y ya está cargada |

### Paleta nueva (extraída del logo)

Colores reales medidos sobre `images/logo-nuevo.png`:

| Token | Hex | De dónde sale | Uso |
|---|---|---|---|
| `--navy` | `#0B3D66` | Texto "SERVICE" / pistón | Titulares, navbar, botón oscuro |
| `--navy-deep` | `#062B4A` | Sombra del pistón | Footer, fondos oscuros |
| `--navy-soft` | `#224F72` | Azul medio del logo | Hovers oscuros, detalles |
| `--gold` | `#F9C038` | "2T", hojas, flecha | Acento, botón primario, badge, estrellas |
| `--gold-deep` | `#E0A81C` | — (derivado) | Hover del oro |
| `--cream` | `#FAF7F0` | Fondo del logo `#FEFEFC` | **Fondo de página** (reemplaza al blanco puro) |
| `--surface` | `#FFFFFF` | — | Tarjetas y secciones alternas |
| `--text` | `#1F2933` | — | Cuerpo de texto |
| `--muted` | `#52606D` | Azul-gris del logo | Texto secundario |
| `--line` | `#E7E2D6` | — (crema oscurecido) | Bordes / divisores |
| `--slate` | `#718DA1` | Sombras claras del logo | Detalles decorativos |

**Reglas de contraste (para no romper accesibilidad):**
- Oro `#F9C038` → **siempre con texto navy/negro**, nunca texto blanco.
- Oro como *texto* → solo grande o decorativo sobre fondo oscuro (nunca texto chico sobre claro).
- Navy `#0B3D66` → con texto blanco/crema (contraste ~11:1 ✓).
- Cuerpo `#1F2933` y muted `#52606D` sobre crema → ✓ superan 4.5:1.

**Ritmo de secciones:** Hero (crema) → Servicios (blanco) → Proceso (crema) → Ubicación (navy) → Testimonios (blanco) → Footer (navy-deep).

---

## Task 0 — Optimización de assets e íconos de marca

**Files:** crear `images/brand-mark.png`, `images/hero.webp`, `favicon.ico`, `apple-touch-icon.png`; achicar el logo de navbar.

- [ ] Recortar el **isotipo** (pistón + "2T" + hojas) del logo y exportarlo a ~256px con fondo transparente (fuzz sobre la crema) → `images/brand-mark.png`. *(Ajustar el crop exacto al ejecutar.)*
- [ ] Generar `favicon.ico` (32px) y `apple-touch-icon.png` (180px) desde el mark.
- [ ] Reexportar el logo de navbar a ~320px de ancho (de 4.9 MB a <40 KB).
- [ ] Convertir `images/hero.png` (hoy JPEG de 723 KB con extensión `.png`) a `images/hero.webp` (~120 KB) + fallback `.jpg`.
- [ ] Borrar duplicados sin uso: `logo.jpeg`, `logo.png` (raíz), `logo-nuevo.png` (raíz), `images/logo.png`.

*Comandos base (ImageMagick, se afinan al correr):*
```bash
magick images/logo-nuevo.png -crop 780x680+1040+250 +repage \
  -fuzz 8% -transparent "#FEFEFC" -trim +repage -resize 256x256 images/brand-mark.png
magick images/brand-mark.png -resize 180x180 apple-touch-icon.png
magick images/brand-mark.png -resize 32x32 favicon.ico
magick images/logo-nuevo.png -resize 320x images/logo-web.png
magick images/hero.png -strip -quality 82 images/hero.webp
```
**Cierra:** #3 (logo 4.9 MB), #7 (fetchpriority), #18 (favicon), #25 (duplicados/extensiones).

---

## Task 1 — Nueva paleta y tokens en `styles/main.css`

**Files:** Modify `styles/main.css`.

- [ ] Reemplazar el bloque `:root` con los tokens de la tabla de arriba y **borrar los comentarios "Enercare"** y la variable `--brand-light` sin uso.
- [ ] `body` → `background-color: var(--cream)`.
- [ ] Mapear utilidades: `.bg-light` → `--surface`; sección oscura → `--navy`; footer → `--navy-deep`.
- [ ] Botón primario (`.btn-brand`) sobre oro con texto navy; `.btn-outline` en navy.
- [ ] Revisar contraste del footer: subir `.footer-bottom` de `#666` a un tono con ≥4.5:1.

**Cierra:** #22 (contraste footer), #23 (paleta Enercare / var sin uso), + requisito de paleta del logo.

---

## Task 2 — `<head>`, SEO y metadatos sociales

**Files:** Modify `index.html`.

- [ ] `<link rel="icon">`, `apple-touch-icon`, `<meta name="theme-color" content="#0B3D66">`.
- [ ] Open Graph: `og:title`, `og:description`, `og:image` (para previsualización en WhatsApp/Facebook).
- [ ] Corregir acentos en `<title>` y `meta description` ("Reparación", "motoguadañas", "Diagnóstico").
- [ ] `color-scheme: light` en `<html>`.

**Cierra:** #18, #19, #20, y parte de #16.

---

## Task 3 — Estructura semántica y accesibilidad

**Files:** Modify `index.html`, `styles/main.css`.

- [ ] Envolver el contenido en `<main>` y agregar *skip link* ("Saltar al contenido").
- [ ] `aria-hidden="true"` en los 5 SVG decorativos (4 servicios + WhatsApp).
- [ ] Corregir jerarquía de encabezados en Proceso (`h4` → `h3`).
- [ ] `width` y `height` explícitos en logo y hero (evita CLS) + `<picture>` con WebP y `fetchpriority="high"` en el hero.
- [ ] `rel="noopener noreferrer"` en el link `target="_blank"` del mapa.
- [ ] `scroll-margin-top` en las secciones ancladas (compensa el navbar sticky de 80px).

**Cierra:** #5, #6, #7, #8, #9, #10, #11, #21.

---

## Task 4 — Navegación móvil + cablear el JavaScript

**Files:** Modify `index.html`, `styles/main.css`, `scripts/main.js`.

- [ ] **Agregar `<script src="scripts/main.js" defer></script>`** (hoy el JS no se carga: no existe la etiqueta).
- [ ] Menú **hamburguesa** accesible (`<button aria-expanded aria-controls>`), con toggle en JS y foco correcto — reemplaza el `display:none` que hoy deja el móvil sin navegación.
- [ ] Añadir en el HTML los *hooks* que el JS ya espera pero no encuentra: `data-current-year`, `data-reveal="fade-up"`, `data-stagger-item`.
- [ ] Reemplazar el año hardcodeado del footer por `data-current-year` (deja de quedar viejo).

**Cierra:** #1, #2, #4.

---

## Task 5 — Animaciones y cumplimiento de guidelines

**Files:** Modify `styles/main.css`.

- [ ] Cambiar `transition: all` de `.btn` por lista explícita (`background-color, border-color, color, transform`).
- [ ] Estilos `:focus-visible` visibles en botones, enlaces y nav.
- [ ] Bloque `@media (prefers-reduced-motion: reduce)` que anule `scroll-behavior: smooth`, transiciones y los reveals.

**Cierra:** #12, #13, #14.

---

## Task 6 — Copy y tipografía

**Files:** Modify `index.html`, `styles/main.css`.

- [ ] Comillas tipográficas en los testimonios (`«…»` o `"…"`).
- [ ] Corregir "Ubicacion" → "Ubicación" en el nav y revisar acentos del cuerpo.
- [ ] `text-wrap: balance` en `h1`/`h2`.
- [ ] Testimonios: dejarlos con atribución más creíble (nombre + inicial) o marcarlos como placeholder hasta tener reseñas reales.

**Cierra:** #15, #16, #17, #28.

---

## Task 7 — Detalles finales y limpieza

**Files:** Modify `index.html`, `styles/main.css`.

- [ ] Mover los estilos inline del logo a CSS; quitar el texto "Service 2T" redundante del navbar (el mark ya incluye el wordmark) o dejar solo el isotipo + texto estilado.
- [ ] `touch-action: manipulation` y `-webkit-tap-highlight-color` en interactivos.
- [ ] `env(safe-area-inset-*)` en el botón flotante de WhatsApp.

**Cierra:** #26, #27, #29.

---

## Task 8 — Reconciliar tests y verificar

**Files:** Modify `tests/landing.test.js`.

- [ ] Reescribir el suite para validar la **realidad**: marca "Service 2T", CSS propio, paleta del logo, hamburguesa, `data-*` hooks, favicon/OG, `<main>`/skip-link. Quitar las aserciones del rediseño Bootstrap abandonado (Fraunces, `navbar-expand-lg`, `<noscript>`, `id="contacto"`, `data-testid`).
- [ ] `npm run verify` en verde.
- [ ] Revisión visual: desktop + móvil (≤768px con hamburguesa), foco por teclado, y prueba de los CTA de WhatsApp.

**Cierra:** #24 + validación integral.

---

## Resumen de cobertura

Los 29 hallazgos de la auditoría quedan cubiertos: **críticos** (#1–#4) en Tasks 0/1/4; **responsive/accesibilidad** (#5–#12, #21, #22) en Tasks 2/3/5; **animación/copy** (#13–#17, #28) en Tasks 5/6; **SEO/limpieza** (#18–#20, #23–#27, #29) en Tasks 0/1/2/7; **tests** (#24) en Task 8.

**Fuera de alcance (opcional, futuro):** redibujar el logo como SVG vectorial; nueva fotografía de hero con mejor relación de aspecto; sección de galería/trabajos reales.
