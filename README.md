# Umar Yaradua — Personal Website

React + TypeScript + Vite + Tailwind CSS + PWA (Workbox)

## Stack
- **React 18** + TypeScript
- **Vite 5** for dev/build
- **Tailwind CSS 3** with custom tokens (gold, cream, off-white, dark, mid)
- **vite-plugin-pwa** + Workbox for offline/PWA support
- **Syne** (headings) + **DM Sans** (body) fonts

## Component Structure
```
src/
├── App.tsx                   # Root — assembles all sections
├── index.css                 # Tailwind base + marquee/float keyframes
├── hooks/
│   └── useReveal.ts          # IntersectionObserver scroll-reveal hook
└── components/
    ├── Navigation.tsx         # Fixed nav + mobile slide-in menu
    ├── Hero.tsx               # Hero with floating stat cards + parallax
    ├── Marquee.tsx            # Reusable infinite marquee (dark + gold)
    ├── Problems.tsx           # 2×2 problem grid + tags + CTA band
    ├── WhyMe.tsx              # Why-cards + comparison table
    ├── WorkWithMe.tsx         # 3-card offerings grid
    ├── SoloCompare.tsx        # You vs random creator columns
    ├── Testimonials.tsx       # 6 testimonial cards + stats row
    ├── Contact.tsx            # Contact form with success state
    └── Footer.tsx             # Brand + nav + Instagram
```

## PWA / Performance
- **Precached**: all JS, CSS, HTML, images, fonts at build time
- **CacheFirst**: Google Fonts stylesheets & webfonts (1 year TTL)
- **CacheFirst**: Images (30 day TTL)
- **StaleWhileRevalidate**: JS/CSS bundles (7 day TTL)
- **StaleWhileRevalidate**: Avatar images
- `skipWaiting` + `clientsClaim` — new SW activates immediately
- `cleanupOutdatedCaches` — removes stale caches automatically
- Vendor chunk split: React/ReactDOM in separate chunk for better caching
- Lazy image loading on non-critical images

## Getting Started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview production build locally
```
