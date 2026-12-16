# Architecture

## File Layout
- `index.html` — Single-page layout with sections: Hero, About, Education, Projects, Internships, Certifications, Skills & Languages, Contact, Footer, plus Project and Certificate preview modals.
- `style.css` — Design tokens (`:root`), ambient grid/orbs, glassmorphism `.glass-card`, responsive grids, and mobile/tablet drawer breakpoint at `max-width: 960px`.
- `script.js` — `PORTFOLIO_CONFIG` (typing roles, contact fallback/Formspree endpoint) and initialization modules:
  - `initCurrentYear()`
  - `initHeaderAndNavigation()` (scroll progress, scroll-spy, mobile drawer, Esc/resize handling)
  - `initTypingEffect()` (respects `prefers-reduced-motion`)
  - `initScrollReveal()` (`IntersectionObserver`)
  - `initProjectTabs()` (keyboard-accessible ARIA tablist)
  - `initModals()` (focus trap and Esc-to-close)
  - `initCopyButtons()`
  - `initContactForm()` (validation, Formspree POST or `mailto:` fallback)
- `assets/` — Replaceable SVG placeholders (`profile-placeholder.svg`, `cert-*.svg`) and downloadable PDF (`Dhivakar_T_Resume.pdf`).
