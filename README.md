# 🗾 Japan Winter Journey 2026

**A modern, modular, interactive day-by-day travel itinerary for a finalised 7-day Japan winter trip.**

📅 **Dec 25 – Dec 31, 2026** · 👥 **2 Adults** · 🚗 **2-day self-drive + Metro** · ✅ **Hotels & car rental booked**

---

## Itinerary & Bookings

**Tokyo** (Days 1–2, 25–27 Dec) → **Lake Kawaguchi, Arakurayama Sengen Park, Lake Yamanaka & Lake Ashi** (Day 3, 27 Dec self-drive) → **Hakone / Owakudani, Odawara Castle Park, booked 14:00 Totoco Odawara lunch & a Yokohama / Direct / Enoshima return choice** (Day 4, 28 Dec) → **Tokyo finale & NYE departure** (Days 5–7, 29–31 Dec).

| Booking | Details |
|---|---|
| Hotel, 25–27 Dec (2 nights) | Villa Fontaine Tokyo Nihombashi Mitsukoshimae — ¥58,604 |
| Hotel, 27–28 Dec (1 night) | WPU HOTEL Hakone, Gora, Hakone — ¥38,724 |
| Hotel, 28–31 Dec (3 nights) | Villa Fontaine Tokyo Hamamatsucho — ¥86,002 |
| Car rental (paid online, ¥48,400) | Toyota Rent a Car, C3 Corolla Touring Hybrid with winter tyres. Pick up 27 Dec 09:00 at Tokyo Sta. Nihonbashi Ext. Shop; return 28 Dec by 20:00 at Nishi-Shimbashi Shop |

---

## Features

- ✅ **Confirmed bookings** — three hotel cards and the paid Toyota Rent a Car reservation (pick-up, return, price breakdown) are built into the hotels, car and budget sections
- 👥 **Tailored for 2 Adults** — Senior-friendly accessible pacing (max 2–3 key activities per day, step-free access, 1 Twin Room throughout)
- ✈️ **BA-inspired design** — Midnight Navy, BA Red & Gold palette with glassmorphism cards
- 🎨 **Modular Design System** — Centralised design tokens in `palette.css`, componentised CSS for maintainability
- ⚡ **Universal Modular Architecture** — Clean JavaScript modules supporting static hosting and local browser preview with zero build requirements
- 📱 **Progressive Web App (PWA)** — Offline support via Service Worker (`sw.js`) and installable web app manifest (`manifest.json`)
- 🌙 **Dark / Light mode toggle** — persistent across sessions via `localStorage`; maps switch styles automatically (Positron ↔ Fiord)
- 🚉 **JR Station Sign Route Board** — Authentic Japanese station sign (駅名標) timeline with Kanji, Furigana, Romaji, Station Codes & day badges for the six journey stops
- 📅 **7 expandable day cards** with morning / afternoon / evening schedules and meal picks, plus on-page **choice toggles** (Day 4: relaxed hotel morning vs Hakone Shrine vs Hakone Open-Air Museum before the booked 14:00 lunch, and Yokohama evening stop / Direct drive to Tokyo / Enoshima illuminations after lunch)
- 🗺️ **Interactive route map** (MapLibre GL JS) — the self-drive loop from Tokyo through Kawaguchiko, Hakone and Odawara to Tokyo Hamamatsucho, with touch-friendly `cooperativeGestures` and `+`/`-` zoom controls on mobile
- 🗾 **Per-day mini-maps** — lazy-initialised MapLibre map inside each accordion day card, with touch-friendly `cooperativeGestures` and `+`/`-` zoom controls on mobile
- 🎌 **Senior-friendly Bilingual Switcher** — Always-visible English & Traditional Chinese (`EN | 繁中`) toggle in top navigation bar with high-contrast tactile active pills
- 💴 **Live currency conversion** — JPY → HKD or GBP via open.er-api.com
- 🧭 **Trip-story page order** — Overview → Itinerary → Map → Hotels → Car → Flights → Budget → Tips → Packing; the top menu and footer links follow exactly the same order
- 🏷️ **Region filter tabs** — All Days / Tokyo / Mt Fuji & Hakone Drive
- 📋 **Practical tips** — Transport passes, advance bookings, etiquette, winter driving, UK licence + 1949 IDP guidelines
- 🧳 **Packing checklist** — winter-specific, self-drive aware
- 💰 **Budget estimate table** — per-category with live converted values for 2 adults (1 Twin Room)
- ♿ **Accessibility (a11y)** — Full keyboard navigation (`Tab`, `Enter`, `Space`), ARIA expanded states, semantic HTML
- 📱 **Strict Anti-Orphan Layout** — 4 overview cards (4 columns desktop, 2x2 tablet), 3 hotel cards and 3 car-booking cards (3 columns desktop, stacked on tablet/mobile) with zero orphan cards
- 🚗 **Car Rental section** — one section for the paid booking: shop addresses, phone numbers, pick-up and return notes, included options and price breakdown
- ✈️ **Flight Options** — 6 tabs covering the Tokyo round trip (outbound 24–25 Dec, direct/European return 31 Dec – 1 Jan, a dedicated **Tokyo → London via North America** 2-leg transit tab across BA, AA, AS, AC, and UA, Tokyo → Hong Kong on 31 Dec) and Hong Kong → Edinburgh on 21 Jan 2027, rendered from `data/flights/flights-data.js` (expanded options on `EDI → TYO`, `LHR → TYO`, and `TYO → LHR via N. America`; up to 5 options on capped return/HKG–EDI routes). Each curated leg is first recorded in a CSV under `data-src/flights/` (CSV-first rule; the CSV may hold more candidates than the curated options, and `scripts/validate.mjs` fails if a curated leg is missing from its CSV). Candidates are fetched with `python scripts/fetch-flights.py <FROM> <TO> <yyyy-mm-dd>` (Google Flights via `fast-flights`, no browser; browser is the fallback)
- ⌨️ **Keyboard & motion friendly** — visible focus rings, skip link, `aria-pressed` switchers, `prefers-reduced-motion` support, back-to-top button

---

## Live Site

🔗 [View the itinerary](https://ianmahkg.github.io/IanMaHKG-2026-Japan_Planner.github.io/)

---

## Project Structure

```
├── index.html              # Semantic shell & PWA configuration
├── manifest.json           # PWA Web App Manifest
├── sw.js                   # Service Worker (offline cache & network strategies)
│
├── assets/                 # Static media and icons
│   ├── airlines/           # Vector SVG airline logos for flight option cards
│   ├── favicon.svg         # SVG browser icon & PWA icon
│   ├── apple-touch-icon.png
│   ├── icons/              # PWA icons (192, 512, maskable 512)
│   └── images/             # hero-fuji-winter.webp, og-1200x630.jpg (social preview)
│
├── scripts/validate.mjs    # Dev/CI checks: `node scripts/validate.mjs` (syntax, assets, SW list, data)
├── scripts/test.mjs        # JS unit tests (`node --test scripts/test.mjs`)
├── scripts/fetch-flights.py    # Live flight fetcher (fast-flights): prints CSV rows for data-src/flights; deps in scripts/requirements.txt
├── scripts/test_fetch_flights.py  # Python unit tests (`python -m unittest scripts/test_fetch_flights.py`)
│
├── css/                    # Modular Design System
│   ├── palette.css         # Central tokens, brand colours, dark mode overrides
│   ├── base.css            # CSS reset, typography, container, a11y (focus, reduced motion), back-to-top
│   ├── components.css      # UI components (buttons, tags, JR dots, markers)
│   ├── sections/           # One stylesheet per page section (link order = cascade order!)
│   │   ├── nav, hero, overview, map, tips, car-rental, itinerary,
│   │   │   packing, budget, hotels, footer, dark-overrides, flights (.css)
│   └── responsive.css      # Responsive media queries (must stay last)
│
├── data/                   # Data Modules (Universal format)
│   ├── flights/flights-data.js   # FLIGHTS_DATA — airport `tz` table + 6 routes (expanded EDI/LHR→TYO & TYO→LHR via NA, ≤5 on others)
│   ├── site-data.js        # Overview, tips, packing, budget, confirmed hotels, car booking
│   └── itinerary-data.js   # 7-day schedule, blocks, option toggles, location coordinates
│
├── data-src/flights/       # CSV archive of live-verified candidate legs (CSV first, then curated into flights-data.js; NOT deployed)
│   ├── edi_to_tokyo_b_20261224.csv
│   ├── lhr_to_tokyo_b_20261224.csv
│   ├── tokyo_to_lhr_20261231.csv
│   ├── tokyo_to_lhr_na_20261231.csv
│   ├── tokyo_to_hkg_20261231.csv
│   └── hkg_to_edi_20270121.csv
│
└── js/                     # Application Logic (classic scripts, window.* globals)
    ├── currency.js         # Exchange rate fetch & JPY conversion
    ├── map.js              # MapLibre GL JS — overview & lazy day maps
    ├── features/           # Section renderers (load BEFORE render.js)
    │   ├── car.js          # renderCarRental
    │   ├── overview.js     # renderOverview
    │   ├── tips-packing.js # renderTips / renderPacking
    │   ├── budget.js       # renderBudget
    │   ├── hotels.js       # renderHotels
    │   ├── itinerary.js    # weatherBadgeHtml / renderItinerary / toggleDay
    │   ├── flights.js      # renderFlights (reads FLIGHTS_DATA → #flights-section-content)
    │   └── weather.js      # fetchLiveWeather (Open-Meteo): patches day-card weather badges in place
    ├── render.js           # Orchestrator: renderSiteContent and window exports
    ├── ui.js               # Navigation, language/theme selectors, observers
    └── script.js           # Application bootstrapper & SW registration
```

### Modular Architecture Lineage Map

```mermaid
flowchart LR

    %% ── Entry point ──────────────────────────────────────────────
    BOOT["⚙️ js/script.js\nDOMContentLoaded Bootstrap\n+ sw.js registration"]

    %% ── Data layer ───────────────────────────────────────────────
    subgraph DATA["📦 Data Layer (data/)"]
        direction TB
        SD["data/site-data.js\nSITE_DATA\n\nOverview (6 stops) · Tips · Packing\nBudget · Confirmed Hotels (3)\nCar Booking"]
        ID["data/itinerary-data.js\nITINERARY_DATA (7 Days)\nblocks · tags · tips · option toggles"]
        FD["data/flights/flights-data.js\nFLIGHTS_DATA\n\nAirport tz table · 6 routes\n(curated from data-src/flights/*.csv)"]
    end

    %% ── js/render.js + js/features/ ──────────────────────────────
    subgraph RENDER["🖨️ js/render.js + js/features/"]
        direction TB
        rOV["features/overview.js\nrenderOverview()"]
        rIT["features/itinerary.js\nrenderItinerary() · toggleDay()"]
        rHOT["features/hotels.js\nrenderHotels()"]
        rCAR["features/car.js\nrenderCarRental()"]
        rFLT["features/flights.js\nrenderFlights() · flightsSelectTab()"]
        rBUD["features/budget.js\nrenderBudget()"]
        rTIP["features/tips-packing.js\nrenderTips()"]
        rPACK["features/tips-packing.js\nrenderPacking()"]
    end

    %% ── js/features/weather.js ───────────────────────────────────
    subgraph WEATHER["🌤️ js/features/weather.js"]
        direction TB
        wFETCH["fetchLiveWeather()\napi.open-meteo.com"]
    end

    %% ── js/currency.js ───────────────────────────────────────────
    subgraph CURR["💴 js/currency.js"]
        direction TB
        cINIT["initCurrencySelector()"]
        cFETCH["fetchExchangeRates()\nopen.er-api.com"]
        cUPD["updateConvertedBudgets()"]
        cINIT --> cFETCH --> cUPD
    end

    %% ── js/ui.js ─────────────────────────────────────────────────
    subgraph UI["🎛️ js/ui.js"]
        direction TB
        uTHEME["initTheme()\nsetTheme()\n'themechange' event"]
        uLANG["initLanguageSelector()\nsetLanguage()\n'langchange' event"]
        uNAV["initNav()"]
        uPART["initParticles()"]
        uREV["initScrollReveal()"]
        uSCR["initSmoothScroll()"]
        uFILT["initFilters()"]
    end

    %% ── js/map.js ────────────────────────────────────────────────
    subgraph MAP["🗺️ js/map.js"]
        mROUTE["initRouteMap()\nMapLibre GL JS + OpenFreeMap"]
        mDAY["initDayMap(dayId)\nlazy per-day mini-map"]
    end

    %% ── HTML sections ────────────────────────────────────────────
    subgraph HTML["📄 index.html — Target Sections"]
        direction TB
        H_HERO["✨ Hero\n#hero · #particles"]
        H_NAV["🧭 Nav\n#main-nav · #nav-links\n#theme-toggle"]
        H_OV["🗺️ Overview\n#overview-grid · #route-stops"]
        H_IT["📅 Itinerary\n#timeline · .day-card · .day-tab\n.day-weather · .day-map-*"]
        H_RMAP["🗾 Route Map\n#route-map"]
        H_HOT["🏨 Hotels\n#itinerary-hotels-grid"]
        H_CAR["🚗 Car Rental\n#rental-search-card · #rental-booking"]
        H_FLT["✈️ Flights\n#flights-section-content"]
        H_BUD["💰 Budget\n#budget-tbody · .converted-val · .live-rate-date"]
        H_TIP["💡 Tips\n#tips-grid"]
        H_PACK["🧳 Packing\n#packing-grid"]
        H_LANG["🎌 Language\nbody.lang-* · .lang-switcher"]
        H_CURR["💱 Currency\n.currency-switcher"]
    end

    %% ── Orchestration ────────────────────────────────────────────
    BOOT --> UI
    BOOT --> RENDER
    BOOT --> CURR
    BOOT --> MAP
    BOOT -. "600ms delay" .-> WEATHER

    %% ── Data feeds ───────────────────────────────────────────────
    SD --> rOV & rCAR & rTIP & rPACK & rBUD & rHOT
    SD --> mROUTE
    ID --> rIT & mDAY & wFETCH
    FD --> rFLT

    %% ── render.js + features → HTML ──────────────────────────────
    rOV   --> H_OV
    rIT   --> H_IT
    rHOT  --> H_HOT
    rCAR  --> H_CAR
    rFLT  --> H_FLT
    rBUD  --> H_BUD
    rTIP  --> H_TIP
    rPACK --> H_PACK

    %% ── weather.js → HTML ────────────────────────────────────────
    wFETCH -. "patches .day-weather badges" .-> H_IT

    %% ── currency.js → HTML ───────────────────────────────────────
    cINIT --> H_CURR
    cUPD  --> H_BUD

    %% ── map.js → HTML ────────────────────────────────────────────
    mROUTE --> H_RMAP
    mDAY   --> H_IT

    %% ── ui.js → HTML ─────────────────────────────────────────────
    uTHEME -. "'themechange' event → map style switch" .-> MAP
    uLANG  -. "'langchange' event → popup & hint translation" .-> MAP
    uTHEME --> H_NAV
    uLANG  --> H_LANG
    uNAV   --> H_NAV
    uPART  --> H_HERO
    uFILT  --> H_IT
    uREV   -. "adds .reveal to all sections" .-> HTML
    uSCR   -. "intercepts all anchor links" .-> HTML

    %% ── Styles ───────────────────────────────────────────────────
    classDef data    fill:#e8f4fd,stroke:#075AAA,color:#01295C,font-weight:bold
    classDef module  fill:#fff8f0,stroke:#C9A96E,color:#3d2600,font-weight:bold
    classDef section fill:#f0f7f0,stroke:#3a7d44,color:#1a3d1f
    classDef boot    fill:#01295C,stroke:#D4163C,color:#ffffff,font-weight:bold

    class SD,ID,FD data
    class RENDER,WEATHER,CURR,UI,MAP module
    class H_HERO,H_NAV,H_OV,H_IT,H_RMAP,H_HOT,H_CAR,H_FLT,H_BUD,H_TIP,H_PACK,H_LANG,H_CURR section
    class BOOT boot
```

---

## Tech Stack

- **MapLibre GL JS 4.7.1** — interactive WebGL maps (open source, no API key); version-pinned with SRI and precached for offline use
- **OpenFreeMap** — free map tiles (Positron light / Fiord dark)
- **Open-Meteo (`api.open-meteo.com`)** — live 16-day daily weather forecasts for Tokyo, Kawaguchiko, and Hakone, with automatic fallback to curated winter averages
- **ExchangeRate-API (`open.er-api.com`)** — live JPY → HKD / GBP exchange rates
- **Vanilla CSS (Modular Design System)** — custom properties, dark mode tokens, responsive layout
- **Classic Vanilla JavaScript (`defer`) & Service Worker (PWA)** — zero build step, `window.*` feature modules, offline precaching and runtime cache
- **Google Fonts** — Inter + Noto Sans JP
- **CI, Testing & Flight Tooling** — GitHub Actions & GitHub Pages (filtered `_site/` deploy with automatic `sw.js` `__BUILD__` SHA cache-busting), Node.js 22 (`scripts/validate.mjs` + `node:test`), and Python (`fast-flights`, `unittest`, `pre-commit`)

---

よい旅を！*(Yoi tabi wo!)* — Have a wonderful journey! 🇯🇵
