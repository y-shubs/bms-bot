# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projects in this repo

This repo contains two independent projects:

| Directory | Purpose |
|---|---|
| `/` (root) | Legacy BookMyShow Selenium bot (`index.js`) |
| `chuckleworks/` | ChuckleWorks marketing website (React + TypeScript) |

---

## ChuckleWorks Website (`chuckleworks/`)

### Commands

```bash
cd chuckleworks
npm install          # install dependencies
npm run dev          # start dev server (http://localhost:5173)
npm run build        # production build (output: dist/)
npm run preview      # preview production build locally
```

Set `VITE_GA_ID=G-XXXXXXXXXX` in `chuckleworks/.env.local` to enable GA4 tracking.

### Architecture

**Stack:** Vite + React 18 + TypeScript + Tailwind CSS v4 + react-router-dom + lucide-react

**Design tokens** (defined as `@theme` in `src/index.css`):
- Primary: `teal` `#2db87f` / `teal-dark` / `teal-light`
- Accent: `coral` `#ef683d`
- Type: `ink`, `ink-mid`, `ink-soft`
- Background: `sand`, `sand-dark`
- Fonts: `font-display` (Space Grotesk) / `font-body` (DM Sans)

**Routing** (`src/App.tsx`): `BrowserRouter` with a `PageTracker` component that fires `trackPageView` on every route change and scrolls to top.

**Analytics** (`src/analytics.ts`): Thin GA4 wrapper — `initAnalytics(id)`, `trackEvent(name, params)`, `trackPageView(path)`. Called from `main.tsx` and `Button.tsx`.

**Reusable components** (`src/components/`):
- `ScrollReveal` — IntersectionObserver fade-up, accepts `delay` prop (ms)
- `Button` — 4 variants (`primary`, `secondary`, `ghost`, `coral`), accepts `href` for anchor or `type="submit"` for forms, fires `trackEvent('cta_click')` if `trackLabel` prop is set
- `FAQ` — accordion, accepts `items: {q, a}[]` and optional `title`
- `Navbar` — sticky, scroll-aware, mobile hamburger, Industries dropdown
- `Footer` — logo + grouped nav links + social

**Pages:**

| Route | File |
|---|---|
| `/` | `src/pages/Index.tsx` |
| `/services` | `src/pages/Services.tsx` |
| `/services/hubspot` | `src/pages/services/HubSpot.tsx` |
| `/pricing` | `src/pages/Pricing.tsx` |
| `/case-studies` | `src/pages/CaseStudies.tsx` |
| `/about` | `src/pages/About.tsx` |
| `/contact` | `src/pages/Contact.tsx` |
| `/industries/manufacturing` | `src/pages/industries/Manufacturing.tsx` |

**Lead form** (`Contact.tsx`): Client-side validation, budget pill-selector, service dropdown, fires `trackEvent('lead_form_submit')` on success. Hash `#manufacturing-audit` pre-selects the Manufacturing service and changes copy.

**Adding a new industry vertical:** create `src/pages/industries/<Name>.tsx`, add a route in `App.tsx`, add a dropdown child in `Navbar.tsx`.

---

## BookMyShow Bot (root)

### Commands

```bash
yarn install   # install dependencies
yarn start     # run the bot (node index.js)
```

Single-file Selenium bot (`index.js`). Requires `config.json` (model on `config.example.json`) and a matching `chromedriver` binary. Loops indefinitely via `setTimeout`. No tests or linting configured.
