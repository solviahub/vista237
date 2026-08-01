# Vista237 — The Digital Gateway to Cameroon

A bilingual (English/French) marketing website for Vista237, built with React, Vite, and Tailwind CSS v4.

## Tech stack

- **React 19** + **Vite** for the build tooling
- **Tailwind CSS v4** — no `tailwind.config.js`; all design tokens and custom classes live in `src/index.css` using `@theme` and `@layer components`
- **react-router-dom** for client-side routing
- Custom lightweight i18n (no external library) with automatic language detection based on the visitor's browser/device language (`navigator.language`), plus a manual EN/FR switcher in the header. The choice is remembered in `localStorage`.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  index.css                  # Tailwind v4 import + design tokens (@theme) + component classes
  main.jsx                   # app entry point (Router + LanguageProvider)
  App.jsx                     # route table + shared layout (Navbar / Footer / CookieBanner)
  i18n/
    LanguageContext.jsx        # language detection, persistence, t() translation helper
    translations/en.js         # English copy
    translations/fr.js         # French copy
  data/
    images.js                  # curated, licensed photography (Wikimedia Commons)
  components/
    Navbar.jsx, Footer.jsx, PageHero.jsx, LanguageSwitcher.jsx,
    CookieBanner.jsx, Icons.jsx (brand motif icon set)
  pages/
    Home, Destinations, DestinationDetail (Kribi), Experiences, Itineraries,
    Planner (AI trip planner demo), Hotels, VisaInfo, Safety, Healthcare,
    FAQs, About, Partners, Contact, Blog, Careers, Press, Legal, NotFound
```

## Design system

Colors, typography (Playfair Display for headings, Inter for body), buttons, cards,
shadows and radii all follow the Vista237 brand specification (Deep Forest Green,
Olive Green, Vista Gold, Soft Sand, Warm Ivory, Stone Beige). All tokens are defined
once in `src/index.css` under `@theme` and reused as CSS variables and Tailwind
utility classes throughout the app.

The four icon motifs echoing the Vista237 logo (mountain, heritage pillar, water,
culture mask) are used as a recurring "four pillars of Cameroon" motif across the
Home, Destinations and About pages.

## Content

Copy is adapted from the Vista237 content strategy and strategic plan documents,
localized for both English and French audiences. Images are real, licensed
photography sourced from Wikimedia Commons (credits in `src/data/images.js`).

## Notes for the next developer

- The AI Trip Planner (`/planner`) is currently a client-side simulated demo that
  combines pre-written route fragments based on the visitor's selected interests,
  days and budget. Wire it up to a real AI backend endpoint when ready — the UI
  and state management are already in place in `src/pages/Planner.jsx`.
- The Contact form currently only shows a local success state; connect it to a
  real backend or form service (e.g. Formspree, a serverless function) to send
  actual emails.
- Hotel/tour/vendor listings currently live as static placeholder data inside the
  translation files (`hotels.items`, etc.) — swap these for a live API once the
  booking backend exists.
