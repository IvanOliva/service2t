# Diseno de Rediseno Visual con Bootstrap 5 - Punto Corte Tecnico

Fecha: 2026-06-01
Proyecto: landing estatica de conversion para servicio tecnico de maquinaria de corte.

## 1. Objetivo

Mejorar de forma fuerte la estetica y percepcion profesional de la landing actual, usando un framework CSS para acelerar consistencia responsive sin perder identidad local ni conversion por WhatsApp.

## 2. Decisiones Confirmadas

- Estilo visual elegido: Premium minimal.
- Framework UI elegido: Bootstrap 5.
- Alcance de contenido: rediseno visual mas mejora de copys comerciales.

## 3. Enfoque Adoptado

Se adopta Bootstrap 5 + capa de identidad visual custom.

Razon:

- Cumple con el requisito de usar framework.
- Mantiene velocidad de implementacion en una landing de una pagina.
- Permite una estetica mas cuidada y menos generica mediante variables y componentes custom.

## 4. Arquitectura de Pagina

Orden de bloques:

1. Hero premium con propuesta de valor y doble CTA.
2. Servicios en cards con jerarquia clara y foco en beneficio.
3. Proceso de trabajo en 4 pasos.
4. Zona local y ubicacion del taller.
5. Testimonios.
6. Footer con contacto y CTA final.

Elementos persistentes:

- Navbar sticky con acceso rapido a secciones y CTA.
- Boton flotante de WhatsApp.

## 5. Sistema Visual

### 5.1 Paleta

- Fondo claro neutro (marfil/gris suave).
- Texto principal grafito.
- Acento principal verde tecnico (confianza).
- Acento secundario cobre suave (detalle y contraste).

### 5.2 Tipografia

- Titulos con serif moderna de personalidad.
- Texto base/UI con sans legible.
- Fallbacks seguros del sistema.

### 5.3 Componentes

- Boton primario: WhatsApp, color fuerte y alto contraste.
- Boton secundario: ubicacion, estilo outlined.
- Tarjetas de servicio con iconografia simple, titulo fuerte y microcopy.
- Testimonios en tarjetas limpias con buena separacion visual.

### 5.4 Fondos y atmosfera

- Hero con degradado sutil y tratamiento visual liviano.
- Superficies claras con sombras suaves y bordes definidos.
- Evitar apariencia plana o de plantilla generica.

### 5.5 Movimiento

- Entrada suave de secciones (fade-up).
- Stagger leve en grilla de servicios.
- Respeto estricto de prefers-reduced-motion.

## 6. Contenido y Copy

Lineas de copy:

- Tono profesional, tecnico y cercano.
- Mensajes orientados a confianza: diagnostico claro, aprobacion previa, trabajo prolijo.
- Mantener politica: presupuesto segun diagnostico, sin precios fijos publicados.
- Reforzar ubicacion local: Sancti Spiritu, Santa Fe, Argentina.

## 7. Comportamiento Tecnico

- Bootstrap 5 incorporado por CDN en HTML.
- Estructura semantica y IDs existentes conservados para continuidad de tests y navegacion.
- Enlaces criticos como anchors normales (WhatsApp y Maps), funcionales aun sin JavaScript.
- JavaScript minimo para:
  - ano dinamico en footer
  - animaciones de entrada con IntersectionObserver

## 8. Accesibilidad y Responsive

- Contraste suficiente para texto y botones.
- Estados de foco visibles.
- Mobile-first con buen espaciado y jerarquia.
- CTA de contacto siempre facil de encontrar.

## 9. Criterios de Aceptacion

1. Se percibe una mejora visual clara frente al estado inicial.
2. Se usa Bootstrap 5 en la solucion.
3. Se mantienen CTA criticos:
   - WhatsApp principal
   - Como llegar
   - WhatsApp flotante
4. Se mantienen secciones obligatorias:
   - servicios
   - proceso
   - zona
   - contacto
5. Se mantiene mensaje de presupuesto por diagnostico.
6. La pagina funciona y se ve correctamente en mobile y desktop.

## 10. Riesgos y Mitigaciones

- Riesgo: diseno demasiado generico de framework.
  - Mitigacion: capa de estilos custom, tipografia y composicion visual propia.
- Riesgo: romper tests por cambios de copy/estructura.
  - Mitigacion: conservar IDs y hooks exigidos, correr suite completa.
- Riesgo: exceso de animacion.
  - Mitigacion: animaciones cortas y opcionales via reduced-motion.

## 11. Fuera de Alcance

- Migracion a SPA framework (React/Vue).
- Sistema de turnos online.
- Panel admin o backend.

## 12. Entregable Esperado

Landing estatica redisenada con Bootstrap 5 y estetica premium minimal, enfocada en conversion local por WhatsApp y visita al taller.