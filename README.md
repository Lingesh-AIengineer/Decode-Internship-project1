# AetherFlow — Workspace Automation Landing Page

AetherFlow is a premium, fully responsive, and accessible landing page designed for a next-generation SaaS workspace automation tool. It is built entirely from scratch with semantic HTML5, modern CSS3 variables, and vanilla JavaScript—making it an excellent portfolio piece or starter template for modern frontend development without reliance on external CSS or JS frameworks (such as Tailwind or React).

---

## 🚀 Key Features

- **2025 Modern Design System**: Implements glassmorphism, responsive HSL-tailored colors, dynamic border glows, and custom typography interfaces.
- **Light & Dark Themes**: State toggling using a centralized CSS custom properties architecture, persisting the visitor's choice via `localStorage` and syncing with local browser parameters (`prefers-color-scheme`).
- **Interactive Component Filtering**: An ecosystem gallery featuring real-time card sorting utilizing scale and transparency transitions inside vanilla JS.
- **Scroll-Activated Animations**: Custom scroll-based reveal animations using the high-performance native browser `IntersectionObserver` API.
- **Dynamic Metric Counters**: Numerical counters (e.g., uptime, happy users) that count up incrementally when scrolled into view.
- **Client-Side Form Validation**: JavaScript validation of the contact form with dedicated email regex tests, text length limits, and interactive state reporting (success/error banners).
- **Responsive Navigation Drawer**: Hamburger menu drawer implementation with ARIA accessibility descriptors.
- **Zero Dependencies**: Optimized inline SVG graphics and custom assets ensuring exceptionally high PageSpeed scores.

---

## 📁 Project Architecture

```
project/
├── index.html       # Semantic layout, structural elements, and SVG assets
├── style.css        # Fluid typography, layout grids, animations, and CSS theme variables
├── script.js        # Event tracking, dark mode settings, counting hooks, and validation checks
└── README.md        # Detailed project overview and installation details
```

---

## 🛠️ Technology Stack

- **HTML5**: Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) for maximum SEO readiness and screen-reader accessibility.
- **CSS3**: CSS Custom Properties for variables, CSS Grid for multi-column configurations, and Flexbox for component alignment.
- **Vanilla JavaScript (ES6)**: DOM interfaces, Intersection Observers, regular expression validation, and local storage configurations.

---

## ⚙️ Customization Guidelines

You can adjust all core styles, spacings, and theme parameters directly in [style.css](file:///c:/Users/Lingeshwaran/OneDrive/Documents/project%201/style.css) via the `:root` variables:

### Color Themes (HSL)
```css
:root {
    --bg-primary: hsl(230, 25%, 8%);
    --accent-primary: hsl(260, 85%, 65%);
    --accent-secondary: hsl(295, 85%, 60%);
    /* Adjust these HSL parameters to modify your color scheme */
}
```

### Breakpoints
The design follows a **mobile-first** approach:
- **Mobile**: Default layout
- **Tablet**: Media query targets widths $\ge 768\text{px}$
- **Desktop**: Media query targets widths $\ge 1024\text{px}$

---

## 💻 Local Execution

Since this is a client-side static application, you can execute it in your browser:
1. Open the project folder.
2. Double-click [index.html](file:///c:/Users/Lingeshwaran/OneDrive/Documents/project%201/index.html) to run it locally, or load it via a local development server (like VS Code's *Live Server* or python's `http.server`).
