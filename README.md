# SoraSignals landing page

A redesigned landing page for [SoraSignals](https://sorasignals.com), a crypto arbitrage signals platform, built for the SoraSignals Full Stack Developer Intern hiring assignment.

**Live:** _add your deployed link here_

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

- **Vite + React 19 + TypeScript** for a fast static build with no server
- **Tailwind CSS v4** with a small set of shared utilities in `src/index.css`
- Light and dark mode: follows the system setting, remembers your choice, and is applied before first paint (no flash)
- Animations: reveal-on-scroll with `IntersectionObserver` and a CSS ticker, all switched off under `prefers-reduced-motion`
- Accessibility: skip link, semantic landmarks, labelled controls, `aria-pressed` filters, keyboard-friendly FAQ, visible focus rings
- No images or web fonts to download, so the page loads fast

All prices, fees, plans and venues on the page are **sample data** (in `src/data/content.ts`) and are labelled as such.

## Project structure

```
src/
  App.tsx              page composition
  hooks.ts             theme, reveal-on-scroll, price jitter, formatters
  data/content.ts      sample opportunities, plans, FAQ, venues
  components/          one file per section
```

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Deploy

- **Vercel / Netlify:** import the repo; build command `npm run build`, output `dist`.
- **GitHub Pages:** Settings → Pages → Source: GitHub Actions. The workflow in `.github/workflows/deploy.yml` builds with the right base path on every push to `main`.
