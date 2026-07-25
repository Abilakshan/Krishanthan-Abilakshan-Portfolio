# Krishanthan Abilakshan — Portfolio

A premium, modern, responsive personal portfolio website built with **plain HTML5, CSS3, and vanilla JavaScript** — no frameworks, no libraries.

## ✨ Features

- **Hero, About, Education, Skills, Achievement, Certifications, Languages, Contact, Footer** — full section set
- **Certifications**: verified certificate card with a "View Certificate" link to the attached PDF
- **Languages**: animated proficiency bars (Tamil, English, Sinhala)
- **Modern Premium Glassmorphism** design (Apple / Linear / Vercel inspired)
- Aurora animated gradient background with drifting color blobs
- Glass cards with a cursor-tracking spotlight hover effect
- Typing animation in the hero tagline
- Floating particle canvas behind the hero
- Scroll-reveal animations (fade up / left / right / zoom) via `IntersectionObserver`
- Scroll progress indicator + back-to-top button
- Custom cursor glow (desktop only, disabled on touch devices)
- Fully responsive: desktop, laptop, tablet, mobile
- Accessible: semantic HTML, ARIA labels, visible focus states, skip link, respects `prefers-reduced-motion`
- SEO ready: meta tags, Open Graph, Twitter Card, `robots.txt`, `sitemap.xml`, favicon

## 📁 File Structure

```
Portfolio/
├── index.html
├── style.css
├── script.js
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── resume.pdf
    ├── images/
    │   ├── profile.jpg
    │   └── profile_square.jpg
    ├── certificates/
    │   └── java-programming-for-beginners.pdf
    └── icons/
```

## 🚀 Running locally

No build step required. Just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## 🎨 Design tokens

| Token | Value |
|---|---|
| Background | `#070B17` |
| Accent — Blue | `#5B8CFF` |
| Accent — Violet | `#8B5CF6` |
| Accent — Cyan | `#00D4FF` |
| Display font | Poppins |
| Body font | Inter |

## 📝 Customizing

- **Replace the resume**: swap `assets/resume.pdf` with your own (keep the same filename, or update the `href` in `index.html`).
- **Replace the photo**: swap `assets/images/profile.png`.
- **Update the domain**: replace `https://abilakshan.dev/` in `index.html`, `robots.txt`, and `sitemap.xml` with your real deployed URL.
- **Colors / fonts**: all design tokens live at the top of `style.css` under `:root`.

## ♿ Accessibility notes

- All interactive elements are keyboard reachable with visible focus rings.
- Decorative elements (aurora, cursor glow, particles) are `aria-hidden`.
- Animations respect `prefers-reduced-motion: reduce`.

---
© 2026 Krishanthan Abilakshan. Built for a Software Engineering university assignment.
