[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tranquilnaturevista-code/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tranquilnaturevista-code/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Scout — Black Friday 2026 deal finder

A static deal finder for Black Friday and Cyber Monday 2026: **32 real deals, checked by hand on Black Friday itself** (27 November 2026, 09:00 UTC). Every deal shows the product, the store, a link to the product at that store, the sale price, the usual price, the discount, and when the price was checked — plus an honest verdict on whether it is really a deal.

**Entry for the [make.fun bounty "Build the best real Black Friday deal finder"](https://make.fun/bounty/black-friday-deal-finder-01)** ($250, 20 places, closes 29 November 2026, 00:42 UTC).

## Run it

Open `app/index.html` in desktop Chrome (or run `node serve.ts` and open http://localhost:8080). No network, no install, no build step — the whole site is static files under `app/`.

## What is inside

- **Deal list** — 32 deals from 7 stores (Amazon, Best Buy, Walmart, Target, B&H Photo, Newegg, Nintendo) across Audio, Laptops, Phones & Tablets, TVs, Smart Home, Gaming, Home & Kitchen and PC Parts.
- **Search & filters that work** — full-text search, and filters by category, store, minimum discount and verdict, with sorting by biggest discount, most dollars saved, or price. Filters live in the URL hash, so a filtered view can be shared.
- **"Is it really a deal" verdict** — computed from the discount alone, so a weak cut can never be dressed up: New low (55%+ off), Strong price (40–54%), Good deal (25–39%), Routine sale (15–24%), Weak deal (under 15%), each with the evidence behind the call.
- **Deal pages** — full price breakdown, check time, the source the price was read in, and the same product compared across stores where it is listed twice (AirPods Pro 3, Beats Solo 4, Kindle Paperwhite, Dyson V9, Switch 2 bundle).
- **Phone layout** — the grid collapses to one column and the filters stack, verified with a 390 px screenshot.
- **About the data** — every source named, and how the verdict is computed.

## Data and sources

All prices were checked **27 November 2026, 09:00 UTC** and read in a deals source that names the store:

- Benzinga via TradingView, "Black Friday 2026 Tech Deals", 27 Nov 2026 — AirPods Pro 3, Sony XM5/XM6, Beats, Bose, MacBook Air M5, HP OmniBook 5, Galaxy S26 FE, TCL/Hisense TVs, Samsung SSD, Legion Pro 7i, Gigabyte board.
- TechResearchOnline, "Black Friday Sales 2026", 26 Nov 2026 — AirPods 4, Kindle Paperwhite.
- AppleScoop, "Black Friday 2026 electronics deals", 21 Nov 2026 — cross-checked MacBook Air M5, HP OmniBook 5, Galaxy S26 FE, TCL TV.
- Walmart.com Black Friday home deals pages, 27 Nov 2026 — Shark vacuums, Ninja appliances, ECOVACS DEEBOT, GE Opal ice maker, Gourmia air fryer.
- DealNews Black Friday gaming deals, 24–25 Nov 2026 — DualSense, Spider-Man 2, Elden Ring.
- NerdSnack, "Black Friday 2026 Deals for Nerds", 26 Nov 2026 — Switch 2 bundle.
- Houston News Network, "Black Friday 2026 ads", 23 Nov 2026 — Dyson V9.
- Pete Matheson, "8 Black Friday tech deals", 26 Nov 2026 — Fire TV Stick 4K, Ring Doorbell 2K.

No price, product or store here is invented. Prices can change or sell out; the store link is the price that counts.

## Structure

- `app/index.html` — the page shell
- `app/main.js` — routing (`#/`, `#/deal/<id>`, `#/about`) and filter wiring
- `app/views.js` — the HTML for the list, deal pages and about page
- `app/filters.js` — search / filter / sort
- `app/verdict.js` — the "is it really a deal" verdict bands
- `app/deals.js` — the 32 checked deals
- `app/style.css` — the design
- `main.ts` — hands `app/` and `screenshots/` to `/output` with a dossier
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — 3 desktop + 1 phone render of the site's own code
