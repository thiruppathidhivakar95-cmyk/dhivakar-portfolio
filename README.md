# Dhivakar T — Personal Portfolio Website

A dark-themed, responsive personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Dhivakar T** (`Aspiring AI/ML & Software Developer`).

## Project Structure

- `index.html` — Semantic HTML5 structure, SEO metadata, and editable resume sections
- `style.css` — Dark navy theme, blue/purple gradients, glassmorphism cards, and responsive breakpoints
- `script.js` — Typing animation, scroll spy, reveal animations, project explorer tabs, accessible modals, and contact form handling
- `assets/profile-placeholder.svg` — Replaceable profile photo placeholder
- `assets/Dhivakar_T_Resume.pdf` — Generated PDF resume ready for immediate download (replace with your own PDF anytime)
- `assets/cert-*.svg` — Certificate image placeholders until real certificate images are uploaded

## Easy Customization Guide

1. **Replace Profile Photo**:
   - Save your photo inside `assets/` (for example, `assets/profile.jpg`).
   - Update `src="assets/profile-placeholder.svg"` on `#profilePhoto` in `index.html` to `src="assets/profile.jpg"`.

2. **Upload Real Certificate Images**:
   - Place your certificate images in `assets/` (for example, `assets/cert-microsoft-ey.png`, `assets/cert-amd-ai.png`, `assets/cert-mongodb.png`).
   - Update both the `<img>` `src` and the `data-cert-img` attribute on each `.cert-preview-btn` in `index.html`.

3. **Replace Resume PDF**:
   - Overwrite `assets/Dhivakar_T_Resume.pdf` with your latest exported PDF file.

4. **Enable Direct Contact Form Submission (Optional)**:
   - By default, submitting the contact form opens the visitor's email client (`mailto:dhivakaraiml@dmice.ac.in`).
   - To send messages directly from the page without opening an email client:
     1. Create a free form at [Formspree](https://formspree.io/).
     2. Copy your form endpoint URL (e.g., `https://formspree.io/f/your_form_id`).
     3. Paste it into `PORTFOLIO_CONFIG.formspreeEndpoint` at the top of `script.js`.
