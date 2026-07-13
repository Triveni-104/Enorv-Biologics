@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');
@import "tailwindcss";

/* ============================================================
   ENORV BIOLOGICS — Global Styles
   Design tokens live in content/theme.ts (JS) and here (CSS).
   ============================================================ */

:root {
  --color-bg: #F0EDE4;
  --color-primary: #004741;
  --color-accent: #0A6B61;
  --color-dark: #111111;
  --color-muted: #7E7E7E;
  --color-white: #FAFAF8;

  /* Fluid type scale */
  --text-hero: clamp(4rem, 10vw, 9rem);
  --text-heading: clamp(2.8rem, 6vw, 5.5rem);
  --text-subheading: clamp(1.5rem, 3vw, 2.5rem);
  --text-body-lg: clamp(1.1rem, 1.5vw, 1.35rem);
  --text-body: clamp(0.95rem, 1.2vw, 1.1rem);
  --text-label: clamp(0.75rem, 1vw, 0.875rem);

  --section-py: clamp(5rem, 10vw, 9rem);
  --font-sans: 'Manrope', system-ui, -apple-system, sans-serif;
}

/* ── Reset ── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-bg);
  color: var(--color-dark);
  overflow-x: hidden;
  line-height: 1.6;
}

/* ── Lenis smooth scroll ── */
html.lenis, html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

/* ── Typography helpers ── */
.text-hero    { font-size: var(--text-hero); }
.text-heading { font-size: var(--text-heading); }
.text-subheading { font-size: var(--text-subheading); }
.text-body-lg { font-size: var(--text-body-lg); }
.text-body    { font-size: var(--text-body); }
.text-label   { font-size: var(--text-label); }

.font-light    { font-weight: 300; }
.font-regular  { font-weight: 400; }
.font-medium   { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold     { font-weight: 700; }
.font-extrabold{ font-weight: 800; }

/* ── Section rhythm ── */
.section-py {
  padding-top: var(--section-py);
  padding-bottom: var(--section-py);
}

/* ── Grain overlay texture ── */
.grain-overlay {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 180px 180px;
  opacity: 0.035;
  pointer-events: none;
  z-index: 1;
}

/* ── Eyebrow label ── */
.eyebrow {
  font-size: var(--text-label);
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  opacity: 0.6;
}

/* ── Custom scrollbar ── */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--color-dark); }
::-webkit-scrollbar-thumb { background: var(--color-accent); border-radius: 2px; }

/* ── Focus ring ── */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 3px;
}

/* ── Reduced motion ── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
