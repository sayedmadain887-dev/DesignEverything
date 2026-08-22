# Design Everything — Interactive Design System Studio

A premium, fully interactive Design System & Creative Studio built with pure frontend technologies.

## Features

- **Color Laboratory** — Real color picker (HSL/RGB/HEX), palette generator with 50–950 scales, color harmony (complementary, analogous, triadic, etc.)
- **Typography Studio** — Font selection, weight/size/line-height controls, live type scale preview, random font pairing
- **Gradient Generator** — Linear / Radial / Conic with live CSS output
- **Component Library** — Buttons, inputs, cards, badges, alerts, toggles, tabs, accordion, progress…
- **Shadow & Radius Labs** — Live controls that update the whole system
- **Animation Lab** — Fade, slide, scale, bounce, elastic + GSAP code generation
- **GSAP Playground** — Scroll reveal, parallax, magnetic buttons, horizontal scroll
- **Live Website Preview** — Mini multi-page site (Home, About, Services, Pricing, Contact) driven entirely by design tokens
- **Design Tokens** — Live CSS variables explorer + copy
- **Export** — CSS, JSON, Palette, Typography, Full package (client-side download)
- **Presets** — Luxury, Tech, Corporate, Editorial, Minimal, Creative, SaaS, Medical, E-Commerce
- **Random Design Generator** — One-click full system randomization with lock support
- **Dark / Light mode** for the studio UI
- **Custom cursor**, micro-interactions, smooth GSAP hero animations

## Tech Stack

- HTML5
- CSS3 (CSS Variables, Grid, Flexbox)
- Vanilla JavaScript
- GSAP 3 + ScrollTrigger
- Google Fonts

No backend. Everything runs in the browser.

## How to Run

1. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge).
2. Or serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server 3000
```

## Structure

```
design-studio/
├── index.html
├── css/
│   ├── tokens.css      # Design tokens (source of truth)
│   ├── base.css        # Reset, nav, layout
│   ├── components.css  # Buttons, inputs, cards…
│   ├── studio.css      # Labs, hero, sections
│   └── preview.css     # Live website preview
├── js/
│   ├── utils.js
│   ├── color.js
│   ├── state.js        # Global DesignState + presets
│   ├── ui.js           # All lab controllers
│   ├── preview.js
│   ├── animations.js   # Animation lab + GSAP
│   ├── export.js
│   └── app.js          # Entry point
└── README.md
```

## Philosophy

Everything is connected through a single global state and CSS variables:

```
Color Picker → Design Tokens → Components → Website Preview → Export
```

Change one value and the entire system updates in real time.

---

Built as a complete Creative Design Operating System.
