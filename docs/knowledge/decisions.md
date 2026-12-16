# Decisions Log

### Inline SVG Favicon & 960px Navbar Breakpoint (2026-12-16) [verified]
**Context:** The 7-item header navigation risked wrapping on tablet widths (769px–960px), and static hosting on GitHub Pages logs 404s without a favicon.
**Finding / Decision:** Moved `.nav-toggle` and mobile `.nav-menu` drawer rules into `@media (max-width: 960px)` in `style.css`, added window resize cleanup in `script.js`, and added an inline SVG data-URI favicon in `index.html`.
**Why:** Keeps the header single-row across all tablet/desktop widths and avoids extra binary favicon files.
**Where:** `index.html`, `style.css`, `script.js`
