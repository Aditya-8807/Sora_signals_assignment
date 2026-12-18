# SoraSignals landing page

A redesigned landing page for [SoraSignals](https://sorasignals.com), a crypto arbitrage signals platform, built for the SoraSignals Full Stack Developer Intern hiring assignment.

**Live:** https://aditya-8807.github.io/Sora_signals_assignment/

## The idea

Most arbitrage tools lead with the biggest raw spread. What sets SoraSignals apart is that it shows what is left **after** trading, withdrawal and network fees, and whether the order book can actually fill it. So the page is built around one message: *most price gaps disappear after fees; we show you the ones that don't.*

The hero shows that idea as a "fee receipt" (buy, sell, each fee subtracted, net profit, fillable depth) instead of a generic chart.

## Sections

| Section | What it covers |
| --- | --- |
| Hero | Value proposition, CTAs, key numbers, live-looking fee receipt |
| Ticker | Sample opportunities scrolling by |
| How it works | Scan, subtract fees, check depth, act or get alerted |
| Live opportunities | Working demo: search, route filter (CEX/DEX), sort by net, gross or depth |
| Opportunity detail | Order book depth, execution planner, spread history |
| Built around your routine | Telegram alerts, watchlist, community chat, light/dark themes |
| Coverage | Centralized exchanges, DEXs and networks |
| Plans | Pricing tiers and referral program |
| FAQ | Accessible accordion (`<details>`) |
| Footer | CTA, blog, FAQ, referral, community links, risk note |

## Tech

- **Next.js 16 (App Router) + React 19 + TypeScript**, exported as static HTML (`output: 'export'`). Every section is prerendered, so search engines and link previews see the full page, and only the interactive parts (nav, live-looking hero card, scanner demo) ship as client components.
- **Tailwind CSS v4** with a small set of shared utilities in `app/globals.css`
- Light and dark mode: follows the system setting, remembers your choice, and is applied by a tiny head script before first paint (no flash)
- Animations: reveal-on-scroll with `IntersectionObserver` and a CSS ticker, all switched off under `prefers-reduced-motion`
- Accessibility: skip link, semantic landmarks, labelled controls, `aria-pressed` filters, keyboard-friendly FAQ, visible focus rings
- No images or web fonts to download, so the page loads fast

All prices, fees, plans and venues on the page are **sample data** (in `data/content.ts`) and are labelled as such.

## Project structure

```
app/
  layout.tsx           metadata, theme script, global styles
  page.tsx             page composition
  globals.css          Tailwind setup and shared utilities
components/            one file per section ('use client' only where needed)
data/content.ts        sample opportunities, plans, FAQ, venues
lib/hooks.ts           theme, reveal-on-scroll, price jitter, formatters
```

## Run it

```bash
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # static export in out/
```

## Deploy

- **Vercel:** import the repo; it detects Next.js, nothing to configure.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **GitHub Pages:** Settings → Pages → Source: GitHub Actions. The workflow in `.github/workflows/deploy.yml` builds with the right base path on every push to `main`.
