# FocusNest — Responsive Landing Page

> **Synent Technologies Web Development Internship · Task 2 (Basic level)**
> A fully responsive landing page for *FocusNest*, a fictional study-planner app, built with plain HTML, CSS and a little JavaScript.

**🔗 Live demo:** https://synent-task2-landingpage-zeeshan.vercel.app

![FocusNest desktop view](screenshots/desktop.png)

## ✨ Features

- **Fully responsive, mobile-first layout.** Tested at 320, 360, 768, 1024 and 1440 px, with no horizontal scroll at any size.
- **Responsive navbar with a hamburger menu** (this also covers Task 4):
  - The sticky header blurs what's behind it and gains a shadow once you scroll.
  - On mobile the hamburger turns into an ✕ and opens a dropdown menu.
  - The menu closes when you tap a link, press `Esc`, or resize to desktop.
  - `aria-expanded` and `aria-label` update with the menu state.
- **Sections:**
  - Hero
  - Features (4 cards)
  - How it works (3 steps with a connector line)
  - Testimonials
  - Pricing (3 tiers, with the "Most popular" plan highlighted)
  - Footer
- **Scroll-reveal animations** using `IntersectionObserver`. They are switched off automatically when the user prefers reduced motion.
- **Accessibility:**
  - Semantic landmarks and a skip link.
  - One `h1` and a correct heading order.
  - Alt text on images.
  - Visible `:focus-visible` outlines on every link and button.
  - Keyboard support for the menu.
- **Works without JavaScript.** The nav links fall back to a wrapped row, and no content stays hidden.
- **Original design.** The illustration is a hand-built SVG. Theming uses CSS custom properties. There are no CSS frameworks.

## 📱 Screenshots

| Mobile | Mobile menu open |
|---|---|
| ![Mobile view](screenshots/mobile.jpg) | ![Mobile menu open](screenshots/menu-open.jpg) |

## 🛠 Tech used

- HTML5 (semantic markup)
- CSS3: Flexbox, Grid, custom properties, `clamp()` fluid type and media queries
- Vanilla JavaScript (ES2020): navbar toggle and `IntersectionObserver` scroll reveal
- Hosted on Vercel as a static site

## 📁 Folder structure

```
synent-task2-landingpage-zeeshan/
├── index.html        # page markup (all sections)
├── css/
│   └── styles.css    # design tokens, layout, components, responsive rules
├── js/
│   └── main.js       # initNav() + initReveal()
├── assets/
│   └── hero.svg      # original hero illustration
└── screenshots/      # README images
```

## ▶️ Run locally

No build step is needed.

```bash
git clone https://github.com/zsn25/synent-task2-landingpage-zeeshan.git
cd synent-task2-landingpage-zeeshan
# open index.html in a browser, or serve it:
npx serve .
```

## 👤 Author

**Zeeshan Anjum**: built for the Synent Technologies Web Development Internship.

`#internship #webdevelopment #learning #technology`
