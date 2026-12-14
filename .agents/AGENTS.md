# Japan Trip Planner — Agent Rules
# ──────────────────────────────────────────────────────────────────────
# These rules apply to ALL AI-assisted work on this repository.
# Read and follow them before writing or editing any content.
# ──────────────────────────────────────────────────────────────────────

## Documentation Integrity & Anti-Drift Rule (CRITICAL)

- **Mandatory Review on Every Change:** Whenever ANY code, architecture, directory structure, data schema, styling token, or feature change is made, the agent **MUST** immediately review and update all relevant markdown files (`README.md`, `.agents/AGENTS.md`, and active artifacts/walkthroughs).
- **Zero Documentation Drift:** Documentation must always strictly match the living code. Never allow file paths, architectural diagrams, feature descriptions, or design token references to become outdated.
- **British English in Documentation:** All markdown files, code comments, and documentation must adhere to British English conventions (see Language Style Rules below).

---

## Pre-Response Checklist (MANDATORY)

Before making **any** code change, data edit, or documentation update, the agent **MUST** silently verify all of the following:

- [ ] **British English** — All English prose uses British spellings: `tyres` (not tires), `colour` (not color), `licence` (not license), `travelling` (not traveling), `organise` (not organize), etc.
- [ ] **HK Traditional Chinese** — All `zh:` fields use Hong Kong Traditional Chinese (繁體中文, natural HK register). No Simplified characters, no Mainland/Taiwan-specific vocabulary.
- [ ] **Bilingual completeness** — Every user-facing string has **both** an `en:` and a `zh:` field updated. Never update one without the other.
- [ ] **No orphan grid rows** — No card grid may end with a single item alone on the last row (2+1, 4+1, 5+1 layouts are forbidden). Use the explicit grid rules in the *Column / Grid Layout Rule* section below.
- [ ] **Data-driven pattern** — Displayed text lives in `data/site-data.js` or `data/itinerary-data.js`, never hard-coded into `index.html` or `js/render.js` unless it is a structural shell label.
- [ ] **Documentation updated** — If architecture, file structure, features, or design tokens changed, `README.md` and this `AGENTS.md` have been updated to match **before** the response is finalised.
- [ ] **Flight Selection & Long-Haul Airline Preference** — If editing or adding flight routes: (1) All legs must be live-fetched with `python scripts/fetch-flights.py <FROM> <TO> <yyyy-mm-dd>` (Google Flights, no browser); if it fails, fall back to Google Flights, or Kayak (`kayak.co.uk`), in the browser by opening each result's details panel; (2) Only flights **operated by the selling airline itself** — exclude codeshares/wet-leases (e.g. JAL-operated flights sold as BA, Finnair-operated flights sold as BA); record the **operating carrier's flight number**; (3) Long-haul (intercontinental) legs MUST strictly adhere to the priority hierarchy: 1st: BA / Iberia (oneworld), 2nd: Finnair (oneworld), 3rd: Lufthansa / SWISS / Austrian (Star Alliance), 4th: Etihad Airways, 5th: LOT Polish Airlines (Star Alliance); (4) Options ordered by total journey time (shortest first); (5) CSV created first in `data-src/flights/` before updating `flights-data.js`; (6) Both depart and arrive dates recorded; (7) Max 5 best options on return/HKG–EDI routes; expanded outbound Tokyo routes (`edi-to-tokyo-b` ≤ 2 legs unless transiting `LHR` for ≤ 3 legs, `lhr-to-tokyo-b` ≤ 2 legs) permit mixed-airline connections across those 7 carriers, and the dedicated North America return tab (`tokyo-to-lhr-na`) permits expanded 2-leg same-airport connections across BA, AA, AS, AC, and UA (priority: 1st BA, 2nd oneworld AA/AS, 3rd AC/UA).
- [ ] **Official airline logos only** — Every SVG in `assets/airlines/` must be the airline's current, official vector logo (sourced from official brand assets or Wikimedia Commons / Wikipedia and verified against the carrier's current identity). Never commit hand-drawn approximations, generic text-in-a-box placeholders, or outdated pre-rebrand marks.
- [ ] **Privacy / PII** — No personal names, specific family member labels, or home city details exposed in any user-visible text.

> **Tip for the agent:** If any box cannot be ticked, fix the issue before proceeding. Do not respond with a partially compliant change.

---

## Language Style Rules

### English — Use British English (NOT American English)

All English-language content in `data/site-data.js`, `data/itinerary-data.js`,
`index.html`, `js/render.js`, `README.md`, and any other human-readable
file **must use British English spelling and conventions**.

#### Key spelling differences to enforce

| ❌ American (avoid) | ✅ British (use) |
|---|---|
| color (in prose) | colour |
| organize / recognize / realize | organise / recognise / realise |
| customize / emphasize / minimize | customise / emphasise / minimise |
| analyze / prioritize / visualize | analyse / prioritise / visualise |
| traveling / canceled / modeling | travelling / cancelled / modelling |
| center / theatre / metre (prose) | centre / theatre / metre |
| favorite / honor / labor | favourite / honour / labour |
| catalog / dialog (noun) | catalogue / dialogue |
| program (non-technical) | programme |
| check (bank) | cheque |
| license (noun) | licence |

> **Exception:** CSS property names (`color`, `text-align: center`, etc.)
> and JavaScript identifiers must remain as-is — these are code, not prose.
> Mermaid diagram definitions in README also use their own syntax.

#### Punctuation & style

- Use **-ise / -isation** suffixes throughout, not **-ize / -ization**.
- Dates: write `24 December 2026` or `Dec 24` — never `December 24th`
  or American `12/24`.
- Currency: always write Japanese yen as `¥15,000` (symbol before,
  comma thousands separator).
- Distances: use metric (km, m) not imperial.

---

### Chinese — Use Hong Kong Chinese (Traditional, 繁體中文)

All Chinese-language content in `zh:` fields throughout `data/site-data.js`,
`data/itinerary-data.js`, and any other data file **must use Hong Kong
Traditional Chinese** — not Simplified Chinese (簡體) and not
Taiwan-specific vocabulary.

#### Hong Kong Chinese conventions

| Topic | HK Convention |
|---|---|
| Script | 繁體中文 (Traditional characters only) |
| Tone / Register | Natural Hong Kong written Chinese (港式繁體中文/書面語) as written by a HK native. |
| Expressions | Use natural HK Cantonese written terms (e.g. 有型, 好玩, 車尾箱, 貼士, 上落). |
| Currency | 港幣 (HKD), 日圓 (JPY) — not 元 alone |
| Transport | 新幹線, 地鐵, 電車, 的士 (never 出租車/打的) |
| Hotel | 酒店 (not 旅館 for modern hotels); 溫泉旅館/民宿 for ryokan/guesthouses |
| Luggage | 行李箱 (suitcase), 手提行李 (cabin bag), 背包 (backpack), 車尾箱 (boot) |
| Meals | 早餐, 午餐, 晚餐 |
| Days | 第 X 天 (not 第X日) |
| Numbers | Use Arabic numerals for quantities (3 件, not 三件) unless in a fixed idiomatic phrase |

#### Words & Expressions to AVOID (Mainland / Beijing / Taiwan)

| ❌ Avoid (Mainland / Beijing / Northern / Taiwan) | ✅ Hong Kong Native Equivalent |
|---|---|
| 玩意兒 / 玩意 (Beijing 兒化音) | 好玩 / 玩意 / 嘢 / 有型 |
| 出租车 / 打的 | 的士 / 搭的士 |
| 地铁 / 捷運 | 地鐵 |
| 後備箱 / 行李廂 | 車尾箱 / 尾箱 |
| 排量 (engine capacity) | CC 數 / 引擎排氣量 |
| 超小型車 (PRC classification term) | 微型車 / K-Car / 輕型車 |
| 優化 (overused Mainland term) | 改善 / 提升 / 優化 (only if appropriate) |
| 景區 (PRC travel term) | 景點 / 旅遊點 |
| 攻略 (Mainland internet slang) | 指南 / 貼士 / 行程建議 |
| 溫馨提示 (PRC/Taiwan sign phrase) | 實用貼士 / 注意事項 |
| 套餐 (when referring to meals) | 定食 / 套餐 / 菜單 |

---

## Architecture & Content Rules

### Modular File Structure

```
├── index.html              # Semantic shell & PWA metadata
├── manifest.json           # Web App Manifest for mobile installation
├── sw.js                   # Service Worker (offline caching)
│
├── assets/                 # Static media, icons and vector assets
│   ├── airlines/           # Airline SVG logos for flight option cards
│   └── favicon.svg         # SVG favicon & PWA icon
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
│   ├── flights/flights-data.js   # FLIGHTS_DATA — 6 routes, `tz` table (expanded EDI/LHR→TYO & TYO→LHR via NA, ≤5 on others)
│   ├── site-data.js        # Overview, tips, packing, budget, hotels, car rental
│   └── itinerary-data.js   # 7-day schedule (25–31 Dec), blocks, option toggles, location coordinates
│
├── data-src/flights/       # Source-of-truth CSVs (NOT deployed to GitHub Pages)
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

### Data-Driven Pattern

- All text content lives in **`data/site-data.js`** (overview, tips, packing,
  budget, car rental) or **`data/itinerary-data.js`** (day-by-day).
- `js/render.js` reads data and injects HTML into placeholder IDs in
  `index.html`. Do **not** hardcode displayed text in `index.html`
  unless it is a structural label that does not need i18n.
- Every user-facing string must have both `en:` (British English) and
  `zh:` (HK Traditional Chinese) variants.

### Trip Context (do not alter without user approval)

- **Party Size & Rooms:** **2 Adults** (Ian + Mum), 1 Twin Room throughout. Senior-friendly accessible pacing (2–3 activities/day, step-free access).
- **Privacy & PII Protection:** Do NOT display personal names, specific family member mappings ("Mother", "Father"), or home cities in website text. State passport rules strictly by passport type (BC, BN(O), HKSAR, Portuguese). Refer in public UI only to "2 Adults / 2 位成人".
- **Passports:** BC, BN(O), Portuguese, & HKSAR passports. **All 4 passports enjoy 90-day visa-free entry to Japan.**
- **Driving Licences:** 1 designated driver holds a **UK Photocard Driving Licence**. Japan strictly requires a **1949 Geneva Convention IDP** obtained from a UK Post Office (£5.50) before departure.
- **Dates:** 25 Dec – 31 Dec 2026 (7 days, single finalised itinerary — the old 12-day Kansai route and the Plan A / Plan B switch were removed).
- **Itinerary:** Tokyo (25–27 Dec) → Day 3 (27 Dec) self-drive via Lake Kawaguchi, Arakurayama Sengen Park and Lake Yamanaka to Lake Ashi (north shore) and WPU HOTEL Hakone in Gora → Day 4 (28 Dec) Owakudani and Odawara Castle Park (morning toggle: relaxed hotel morning, Hakone Shrine, or Hakone Open-Air Museum), booked 14:00 lunch at Totoco Odawara, a Yokohama evening stop / direct drive to Tokyo / Enoshima sunset & illuminations choice, then car return in Tokyo by 20:00 → Tokyo finale (28–31 Dec) → Haneda/Narita departure on 31 Dec. The choices are rendered as on-page toggles (`activity.options` in `itinerary-data.js`).
- **Confirmed hotels (3 cards, 6 nights):** Villa Fontaine Tokyo Nihombashi Mitsukoshimae 25–27 Dec (¥58,604); WPU HOTEL Hakone, Gora 27–28 Dec (¥38,724); Villa Fontaine Tokyo Hamamatsucho 28–31 Dec (¥86,002).
- **Car rental (paid, ¥48,400):** Toyota Rent a Car, C3 Corolla Touring Hybrid (automatic, studless winter tyres, ETC card, JAF certificate). Pick up Day 3 (27 Dec) 09:00 at Tokyo Sta. Nihonbashi Ext. Shop (Trust Tower N Wing B2, 03-5220-2220); return Day 4 (28 Dec) by 20:00 at Nishi-Shimbashi Shop (050-3132-1045). `SITE_DATA.carRental.booking` and `SITE_DATA.carReturn` hold these details.
- **Page section order (menu = page = footer):** Overview → Itinerary → Map → Hotels → Car → Flights → Budget → Tips → Packing. When adding, removing or moving a section, change `index.html`, the nav links and the footer links together, and keep tinted (`section-dark`) sections from touching each other (the Car section is always midnight blue).
- **Language switch:** Always visible top of page next to the theme toggle and hamburger menu.
- **Dark mode toggle:** Moon/sun button in the nav bar; persists in `localStorage` as `user-theme`; dispatches a `'themechange'` CustomEvent that switches MapLibre map styles (Positron ↔ Fiord) and re-applies all CSS variable overrides.

### Column / Grid Layout Rule (CRITICAL)

- **Strict Requirement:** **NEVER leave a single item alone in the last row** of any card grid on desktop, tablet, or mobile.
- **Each row MUST contain 2–4 items.** Single-item orphan rows (e.g. 5+1 or 4+1) are strictly unacceptable.
- **Do NOT use `repeat(auto-fit, minmax(...))` for card grids.** On wide desktop monitors (1320px–1600px container), `auto-fit` dynamically calculates 5+ columns and spills a single item onto the last row.
- **Explicit Grid Rules by Item Count:**
  - **6 items** (e.g. `.tips-grid`): Use `repeat(3, 1fr)` on desktop (2 rows of 3: 3+3), `repeat(2, 1fr)` on tablet (3 rows of 2: 2+2+2), `1fr` on mobile.
  - **3 hotel cards** (`.itinerary-hotels-grid`) and **3 car-booking cards** (`.rental-booking-grid`): `repeat(3, 1fr)` on desktop (1 row of 3), `1fr` on tablet/mobile (never 2+1).
  - **4 items** (e.g. `.overview-grid`): Use `repeat(4, 1fr)` on desktop (1 row of 4), `repeat(2, 1fr)` on tablet (2 rows of 2), `1fr` on mobile.
  - **3 items** (e.g. `.packing-grid`, `.rental-booking-grid`): Use `repeat(3, 1fr)` on desktop (1 row of 3), `1fr` on tablet/mobile (a 2+1 split would leave an orphan).

---

## Flight Options — Agentic Rules

### Data Architecture

The flight options system has a two-layer architecture:

1. **CSV layer** — `data-src/flights/<route_key>_<date>.csv` — human-readable raw/archive export. `flights-data.js` is curated from it: every leg in the JS must exist in the CSV (enforced by `validate.mjs`), but the CSV may hold extra candidate legs.
2. **JS layer** — `data/flights/flights-data.js` — `window.FLIGHTS_DATA`, consumed directly by `renderFlights()` in `js/features/flights.js`.

> **Rule:** Always create/update the CSV first, then convert it into `flights-data.js`. Never skip the CSV step.

### CSV Naming Convention

```
<origin_iata_lowercase>_to_<dest_city_lowercase>_<yyyymmdd>.csv
```

Examples:
- `edi_to_tokyo_b_20261224.csv` — Edinburgh to Tokyo, departing 24 Dec 2026
- `tokyo_to_hkg_20261231.csv` — Tokyo to Hong Kong, departing 31 Dec 2026
- `hkg_to_edi_20270121.csv` — Hong Kong to Edinburgh, departing 21 Jan 2027

Use the **departure date** in the filename, even when the flight lands the following day.

### CSV Column Schema (MUST follow exactly)

```
Airline,Flight Number,Departing Station,Arrival Station,Departure Date and time,Arrival Date and Time
```

- **All date-times** must be in `YYYY-MM-DD HH:MM` format (24-hour, local time at the relevant airport).
- Multi-leg options are represented as consecutive rows (leg 1 then leg 2) with no separator row.
- Different options are simply appended sequentially — the agent is responsible for grouping them when converting to JS.

### flights-data.js Route Object Schema

Each entry in `window.FLIGHTS_DATA.routes` must conform to this structure:

```js
{
  id: 'string',          // kebab-case, unique (e.g. 'edi-to-tokyo')
  label: {
    en: 'String',        // British English, e.g. 'Edinburgh → Tokyo'
    zh: 'String',        // HK Traditional Chinese, e.g. '愛丁堡 → 東京'
  },
  date: {
    en: 'String',        // e.g. 'Thu 24 Dec 2026 (depart)'
    zh: 'String',        // e.g. '2026年12月19日（出發）'
  },
  depart: 'YYYY-MM-DD',  // Earliest possible departure date for this route
  arrive: 'YYYY-MM-DD',  // Required arrival date (FIXED — do not alter without user approval)
  options: [ /* see below */ ]
}
```

Each option object:

```js
{
  id: 'string',           // kebab-case, unique globally (e.g. 'edi-tyo-1')
  label: { en, zh },      // Short description of the option
  airline: 'string',      // Primary or combined airline(s), e.g. 'Finnair / British Airways'
  hub: 'string | null',   // Hub IATA code(s) or null for non-stop
  legs: [
    {
      airline: 'string',  // Full airline name as it appears on the ticket
      flight: 'string',   // IATA flight number, e.g. 'BA5'
      from: 'string',     // Departure IATA airport code
      to: 'string',       // Arrival IATA airport code
      dep: 'YYYY-MM-DD HH:MM',  // Local departure time
      arr: 'YYYY-MM-DD HH:MM',  // Local arrival time
    }
  ]
}
```

Every airport used in a leg must exist in the top-level `FLIGHTS_DATA.tz` table (airport → UTC offset in hours, winter) — `renderFlights()` uses it for durations and `validate.mjs` checks it. Add new hubs there.

### Adding a New Route — Step-by-Step

When asked to add a new route, an agent **MUST** follow these steps in order:

1. **Fetch live with the script first** (zero LLM/browser cost): `pip install -r scripts/requirements.txt`, then `python scripts/fetch-flights.py <FROM> <TO> <yyyy-mm-dd>` once per airport pair (e.g. HND and NRT separately). It prints CSV rows in the schema below and records the **operating carrier's** flight number.
   - The script sends a `SOCS` cookie that only pre-accepts Google's EU/UK consent banner. It reads Google's unofficial page data, so it can break; it then fails with an assert.
   - **Browser fallback** (script fails, or a result needs checking): Google Flights `https://www.google.com/travel/flights`, or Kayak `https://www.kayak.co.uk/flights/<ORIGIN>-<DEST>/<yyyy-mm-dd>?sort=duration_a`. Expand each candidate and read the details panel (flight number, "Operated by" line, airports, local times). Keep only flights **operated by the selling airline itself**; skip codeshares.
   - **General browser rule:** whenever a browser is used for anything, never bypass a CAPTCHA, bot check or "denied" block; fall back to another source or ask the user.
   - **Do not save any flight data that has not been verified live.**

2. **Create the CSV file** at `data-src/flights/<route_key>_<date>.csv`.
   - Follow the CSV column schema exactly.
   - Include all candidate legs, even ones that may not make the final curated list.

3. **Select the curated options** using the ranking criteria below (up to 5 on capped return/HKG–EDI routes; `edi-to-tokyo-b`, `lhr-to-tokyo-b`, and `tokyo-to-lhr-na` are expanded tabs).
   - If fewer than 5 verified options exist on a capped route, include all available.

4. **Append the new route object** to `window.FLIGHTS_DATA.routes` in `data/flights/flights-data.js`.
   - Do **not** re-sort or re-number existing routes.
   - Assign a new unique `id` in `kebab-case`.

5. **The `#flights` section tab is automatically rendered** — no `index.html` changes are required. The `renderFlights()` function reads `FLIGHTS_DATA.routes` at runtime and creates one tab per route dynamically.

6. **Update documentation:**
   - Add the new CSV filename to the `data-src/flights/` tree in both `AGENTS.md` and `README.md`.
   - Update the route count description in `.agents/AGENTS.md` and `README.md`.
   - Record the change in the active `walkthrough.md` artifact.

### Airline Preference for Long-Haul Legs

When selecting curated options, prefer the following airlines **for long-haul (intercontinental) legs**:

| Priority | Airline(s) |
|---|---|
| 1st | British Airways / Iberia (oneworld) |
| 2nd | Finnair (oneworld) |
| 3rd | Lufthansa / SWISS / Austrian (Star Alliance) |
| 4th | Etihad Airways |
| 5th | LOT Polish Airlines (Star Alliance) |

For **short-haul connecting legs** (e.g. EDI–LHR, HEL–EDI, MUC–FRA), there is no airline restriction — use whichever connects best to the preferred long-haul carrier.

For the expanded outbound Tokyo routes (`2026-12-24` departure, `2026-12-25` latest arrival at `HND` or `NRT`):
- **Mixed-airline connections** are allowed across British Airways, Finnair, Lufthansa, SWISS, Austrian, LOT Polish Airlines, and Etihad Airways.
- **`edi-to-tokyo-b`**: at most **2 legs**, or up to **3 legs** only when transiting via `LHR`.
- **`lhr-to-tokyo-b`**: at most **2 legs** for all options.
- Note: On `2026-12-24`, SWISS (`LX160` operates 23 & 25 Dec) and Austrian have no direct Tokyo service, so no `ZRH` or `VIE` options appear on the Christmas Eve outbound routes.

For the dedicated North America return transit tab (`tokyo-to-lhr-na`, departing `HND` or `NRT` on `2026-12-31`, arriving `LHR` on or before `2027-01-01`):
- **Exactly 2 legs (1 stop)** with **same-airport transit** at a North American hub (`FLIGHTS_DATA.tz[hub] < 0`).
- **Mixed-airline connections** are allowed strictly across **British Airways (`BA`)**, **American Airlines (`AA`)**, **Alaska Airlines (`AS`)**, **Air Canada (`AC`)**, and **United Airlines (`UA`)** (operating carrier only; no codeshares or wet-leases).
- **Curation priority order:** 1st British Airways (`BA`), 2nd oneworld members (`AA`, `AS`), 3rd rest (`AC`, `UA`).
- **Layover buffer:** Prefer **≥ 3h 30m** everywhere; fall back to **≥ 2h 30m** at US hubs or **≥ 2h** at Canadian hubs (`YVR`, `YYZ`, `YUL`) only when no ≥ 3h 30m connection exists for that hub or carrier.
- **Display order:** Sorted strictly by total UTC journey time (shortest first), with Narita departures tagged `(Narita)` / `（成田）`.

### Option Ranking

Within each route, order options **by total journey time, shortest first** (calculated as last leg arrival minus first leg departure, in local wall-clock times converted to UTC).

- Break ties by: (1) fewest stops, then (2) earlier arrival time.

### Date Integrity Rules (CRITICAL)

- The `arrive` field on each route is a **fixed constraint** set by the user. **Never change it without explicit user approval.**
- All flight legs must be scheduled such that the final leg arrives on or before the `arrive` date.
- If a route requires an overnight connection (e.g. departing 18 Dec to connect on 19 Dec), the **departure date in the CSV filename and in the `depart` field should reflect the earliest leg**, not the nominal travel date.
- Record all date-times in **local airport time** — never UTC — and include the full `YYYY-MM-DD` prefix on every `dep` and `arr` field so cross-date legs are unambiguous.

### Rendering — Do Not Modify Without Cause

- `renderFlights()` in `js/features/flights.js` is the single source of rendering logic. Do not duplicate flight rendering in `index.html` or other JS files.
- The tab-switcher (`flightsSelectTab()`) is globally scoped and handles all routes dynamically — no per-route JS is needed.
- Layover rows are automatically inserted between consecutive legs using the existing template literal in `renderFlights()`. No extra markup is needed in the data.

### Airline Logo Policy (CRITICAL)

- **Official current vectors only:** Every SVG in `assets/airlines/` must be the airline's **current, official** vector logo (sourced from official brand assets or Wikimedia Commons / Wikipedia and verified against the carrier's current identity).
- **No approximations or placeholders:** Never commit hand-drawn SVG approximations, generic text-in-a-box placeholders (such as `"QR"` or `"AS"` squares), or outdated pre-rebrand marks (for example, HK Express's pre-2023 `HK` monogram).
- **Legible badge framing:** When an official logo combines an icon and wide wordmark, crop the SVG cleanly to the primary emblem (with ~12% `viewBox` padding) where appropriate so it stays crisp at `20×20px` inside `.flt-airline-logo`.
- **Clean up unused logos:** Remove unused airline SVGs from `assets/airlines/`, `js/features/flights.js` (`airlineLogos`), and `sw.js` (`STATIC_ASSETS`) rather than leaving unused placeholders behind.

---

## Service Worker, Build & Validation Rules

- **Do NOT manually bump `CACHE_NAME` in `sw.js`.** It contains the `__BUILD__` placeholder; the deploy workflow replaces it with the short commit SHA.
- When you add/remove a CSS, JS, data or image file that `index.html` loads, add/remove it in `STATIC_ASSETS` in `sw.js` too.
- **CSS cascade:** stylesheets in `css/sections/*.css` are linked individually in `index.html`; the link order equals the old single-file order (`dark-overrides`, `flights` come late on purpose) and `responsive.css` must stay last. Do not reorder them.
- **JS load order:** `data/*` -> `currency.js` -> `map.js` -> `js/features/*.js` -> `render.js` -> `ui.js` -> `script.js`. New section renderers go in `js/features/` and must be exported in `render.js` and listed in `index.html` and `sw.js`.
- Flight CSV sources live in `data-src/flights/` (not deployed). `flights-data.js` is what the site reads. `scripts/fetch-flights.py` (+ `scripts/requirements.txt`) is the Python flight fetcher; it is not deployed or loaded by the site.
- **MapLibre** is pinned to an exact version with an SRI `integrity` hash in `index.html` and precached in `sw.js` (offline maps). When bumping it, update both places plus the hash; `validate.mjs` checks all three.
- `validate.mjs` also checks: every flight option lands by its route's `arrive` date and is sorted shortest UTC journey time first, every airline in `FLIGHTS_DATA` has a logo in `js/features/flights.js` (`assets/airlines/`), British spelling / no family labels / no Simplified Chinese in `data/site-data.js` and `data/itinerary-data.js`, budget totals (rows sum to the total), hotel nights (legs and quick-pills each cover 25–30 Dec exactly once), the 7-day itinerary dates and bilingual option toggles, and the CSV-superset rule.
- Before committing run `node scripts/validate.mjs`, `node --test scripts/test.mjs`, and `python -m unittest scripts/test_fetch_flights.py` (all run in CI and block deploys).
