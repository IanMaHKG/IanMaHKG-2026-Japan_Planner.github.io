import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

function makeClassList() {
  const set = new Set();
  return {
    add: (...c) => c.forEach((x) => set.add(x)),
    remove: (...c) => c.forEach((x) => set.delete(x)),
    toggle: (c, force) => (force === undefined ? (set.has(c) ? set.delete(c) : set.add(c)) : (force ? set.add(c) : set.delete(c))),
    contains: (c) => set.has(c),
  };
}

test('currency.js: normalise, rounding, invalid storage fallback, and blocked storage', () => {
  const store = { 'user-curr': 'eur' };
  const valEl = {
    attrs: { 'data-min': '183330', 'data-max': '183330' },
    classList: makeClassList(),
    innerHTML: '',
    getAttribute(k) { return this.attrs[k] ?? null; },
  };
  const pairEl = { textContent: '' };

  const ctx = {
    console,
    localStorage: {
      getItem: (k) => store[k] ?? null,
      setItem: (k, v) => { store[k] = String(v); },
    },
    document: {
      body: { classList: makeClassList() },
      querySelector: () => null,
      querySelectorAll: (sel) => (sel === '.converted-val' ? [valEl] : sel === '.live-rate-pair' ? [pairEl] : []),
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/currency.js'), ctx);

  assert.equal(ctx.normaliseCurrency('gbp'), 'gbp');
  assert.equal(ctx.normaliseCurrency('hkd'), 'hkd');
  assert.equal(ctx.normaliseCurrency('usd'), 'hkd');
  assert.equal(ctx.normaliseCurrency(null), 'hkd');

  // Invalid stored currency falls back to HKD ($9,300 rounded to nearest 100)
  ctx.updateConvertedBudgets();
  assert.equal(valEl.innerHTML, '$9,300');
  assert.equal(pairEl.textContent, '1 HKD = 19.61 JPY');

  // GBP rounds to nearest £5
  ctx.setCurrency('gbp');
  assert.equal(store['user-curr'], 'gbp');
  assert.equal(valEl.innerHTML, '£915');

  // Blocked localStorage must not throw
  ctx.localStorage = {
    getItem: () => { throw new Error('SecurityError'); },
    setItem: () => { throw new Error('SecurityError'); },
  };
  assert.doesNotThrow(() => ctx.setCurrency('gbp'));
  assert.equal(valEl.innerHTML, '£915');
});

test('flights.js: UTC duration across time zones, unknown airports, and aria-selected', () => {
  const tabs = [
    { attrs: { 'aria-selected': 'true' }, classList: makeClassList(), setAttribute(k, v) { this.attrs[k] = v; } },
    { attrs: { 'aria-selected': 'false' }, classList: makeClassList(), setAttribute(k, v) { this.attrs[k] = v; } },
  ];
  const panels = [{ classList: makeClassList() }, { classList: makeClassList() }];
  const flightsEl = { innerHTML: '' };

  const ctx = {
    console,
    document: {
      body: { classList: makeClassList() },
      getElementById: (id) => (id === 'flights-section-content' ? flightsEl : null),
      querySelectorAll: (sel) => (sel === '.flights-route-tab' ? tabs : sel === '.flights-route-panel' ? panels : []),
    },
    FLIGHTS_DATA: {
      tz: { LHR: 0, HND: 9, HKG: 8, EDI: 0 },
      routes: [
        {
          id: 'r1',
          label: { en: 'London → Tokyo', zh: '倫敦 → 東京' },
          date: { en: '24 Dec', zh: '12月24日' },
          options: [
            {
              id: 'o1',
              label: { en: 'Direct', zh: '直航' },
              airline: 'British Airways',
              legs: [{ airline: 'British Airways', flight: 'BA7', from: 'LHR', to: 'HND', dep: '2026-12-24 09:10', arr: '2026-12-25 07:35' }],
            },
            {
              id: 'o2',
              label: { en: 'Unknown', zh: '未知' },
              airline: 'British Airways',
              legs: [{ airline: 'British Airways', flight: 'BA0', from: 'XXX', to: 'HND', dep: '2026-12-24 09:10', arr: '2026-12-25 07:35' }],
            },
          ],
        },
        {
          id: 'r2',
          label: { en: 'HK → EDI', zh: '香港 → 愛丁堡' },
          date: { en: '21 Jan', zh: '1月21日' },
          options: [
            {
              id: 'o3',
              label: { en: 'One stop', zh: '轉機' },
              airline: 'Cathay Pacific',
              legs: [{ airline: 'Cathay Pacific', flight: 'CX251', from: 'HKG', to: 'EDI', dep: '2027-01-21 23:00', arr: '2027-01-22 09:00' }],
            },
          ],
        },
      ],
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/features/flights.js'), ctx);

  ctx.renderFlights();
  assert.match(flightsEl.innerHTML, /Non-stop · 13h 25m/);
  assert.match(flightsEl.innerHTML, /Non-stop · 18h 0m/);
  assert.doesNotMatch(flightsEl.innerHTML, /NaN/);
  assert.match(flightsEl.innerHTML, /aria-selected="true"\s+id="flights-tab-0"/);

  ctx.flightsSelectTab(1);
  assert.equal(tabs[0].attrs['aria-selected'], 'false');
  assert.equal(tabs[1].attrs['aria-selected'], 'true');
  assert.equal(tabs[1].classList.contains('active'), true);
  assert.equal(panels[1].classList.contains('active'), true);
});

test('flights.js: eastbound Date Line UTC duration and layover row via North America', () => {
  const flightsEl = { innerHTML: '' };
  const ctx = {
    console,
    document: {
      body: { classList: makeClassList() },
      getElementById: (id) => (id === 'flights-section-content' ? flightsEl : null),
      querySelectorAll: () => [],
    },
    FLIGHTS_DATA: {
      tz: { NRT: 9, SEA: -8, LHR: 0 },
      routes: [
        {
          id: 'tokyo-to-lhr-na',
          label: { en: 'Tokyo → London (via N. America)', zh: '東京 → 倫敦（經北美轉機）' },
          date: { en: 'Thu 31 Dec 2026 (depart) → Fri 1 Jan 2027', zh: '2026年12月31日（出發）→ 2027年1月1日' },
          options: [
            {
              id: 'tyo-lhr-na-1',
              label: { en: 'Alaska Airlines & British Airways via Seattle (Narita)', zh: '阿拉斯加航空及英國航空轉西雅圖（成田）' },
              airline: 'Alaska Airlines / British Airways',
              hub: 'SEA',
              legs: [
                { airline: 'Alaska Airlines', flight: 'AS124', from: 'NRT', to: 'SEA', dep: '2026-12-31 17:25', arr: '2026-12-31 09:15' },
                { airline: 'British Airways', flight: 'BA52',  from: 'SEA', to: 'LHR', dep: '2026-12-31 13:40', arr: '2027-01-01 07:10' },
              ],
            },
          ],
        },
      ],
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/features/flights.js'), ctx);

  ctx.renderFlights();
  assert.match(flightsEl.innerHTML, /1 stop · 22h 45m/);
  assert.match(flightsEl.innerHTML, /轉1程 · 22h 45m/);
  assert.match(flightsEl.innerHTML, /Layover at SEA/);
  assert.match(flightsEl.innerHTML, /轉機：SEA/);
  assert.match(flightsEl.innerHTML, /assets\/airlines\/as\.svg/);
  assert.match(flightsEl.innerHTML, /assets\/airlines\/ba\.svg/);
});

test('weather.js: patches live Open-Meteo badges for Dec and Jan dates and ignores offline failures', async () => {
  const RealDate = Date;
  const fixedNow = new RealDate('2026-12-20T00:00:00Z');
  class FakeDate extends RealDate {
    constructor(...args) { super(...(args.length ? args : [fixedNow.getTime()])); }
    static now() { return fixedNow.getTime(); }
  }

  const badges = {
    '#day-1 .day-weather': { outerHTML: '<span class="day-weather">old</span>' },
    '#day-7 .day-weather': { outerHTML: '<span class="day-weather">old</span>' },
  };
  const itin = [
    { id: 'day-1', date: 'Dec 25', region: 'tokyo', weather: { icon: '☀️', high: '12°C', low: '4°C', condition: { en: 'Old', zh: '舊' } } },
    { id: 'day-7', date: 'Jan 1', region: 'tokyo', weather: { icon: '☀️', high: '11°C', low: '3°C', condition: { en: 'Old', zh: '舊' } } },
  ];

  const ctx = {
    console: { info: () => {}, warn: () => {} },
    Date: FakeDate,
    AbortController,
    setTimeout,
    clearTimeout,
    ITINERARY_DATA: itin,
    weatherBadgeHtml: (d) => `<span class="day-weather">${d.weather.icon} ${d.weather.high}/${d.weather.low}</span>`,
    document: { querySelector: (s) => badges[s] ?? null },
    fetch: async () => ({
      ok: true,
      json: async () => ({
        daily: {
          time: ['2026-12-25', '2027-01-01'],
          temperature_2m_max: [10.6, 8.2],
          temperature_2m_min: [1.4, -0.6],
          weather_code: [1, 71],
        },
      }),
    }),
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/features/weather.js'), ctx);

  await ctx.fetchLiveWeather();
  assert.equal(itin[0].weather.high, '11°C');
  assert.equal(itin[0].weather.low, '1°C');
  assert.equal(itin[0].weather.icon, '🌤️');
  assert.equal(itin[1].weather.high, '8°C');
  assert.equal(itin[1].weather.low, '-1°C');
  assert.equal(itin[1].weather.icon, '🌨️');
  assert.equal(badges['#day-7 .day-weather'].outerHTML, '<span class="day-weather">🌨️ 8°C/-1°C</span>');

  // Offline fetch failure falls back silently
  ctx.fetch = async () => { throw new Error('offline'); };
  await assert.doesNotReject(() => ctx.fetchLiveWeather());
});

test('weather.js: partial 16-day pre-trip window, mid-trip past_days, and post-trip skip', async () => {
  const RealDate = Date;
  let currentNow = new RealDate('2026-12-13T19:45:00Z');
  class FakeDate extends RealDate {
    constructor(...args) { super(...(args.length ? args : [currentNow.getTime()])); }
    static now() { return currentNow.getTime(); }
  }

  const fetchedUrls = [];
  const badges = {
    '#day-1 .day-weather': { outerHTML: '<span class="day-weather">curated-1</span>' },
    '#day-5 .day-weather': { outerHTML: '<span class="day-weather">curated-5</span>' },
    '#day-7 .day-weather': { outerHTML: '<span class="day-weather">curated-7</span>' },
  };
  const itin = [
    { id: 'day-1', date: 'Dec 25', region: 'tokyo', weather: { icon: '☀️', high: '12°C', low: '4°C', condition: { en: 'Sunny', zh: '晴朗' } } },
    { id: 'day-5', date: 'Dec 29', region: 'tokyo', weather: { icon: '☀️', high: '12°C', low: '4°C', condition: { en: 'Sunny', zh: '晴朗' } } },
    { id: 'day-7', date: 'Dec 31', region: 'tokyo', weather: { icon: '☀️', high: '11°C', low: '3°C', condition: { en: 'Sunny', zh: '晴朗' } } },
  ];

  const ctx = {
    console: { info: () => {}, warn: () => {} },
    Date: FakeDate,
    AbortController,
    setTimeout,
    clearTimeout,
    ITINERARY_DATA: itin,
    weatherBadgeHtml: (d) => `<span class="day-weather">${d.weather.icon} ${d.weather.high}/${d.weather.low}</span>`,
    document: { querySelector: (s) => badges[s] ?? null },
    fetch: async (url) => {
      fetchedUrls.push(url);
      return {
        ok: true,
        json: async () => ({
          daily: {
            time: ['2026-12-25', '2026-12-29'],
            temperature_2m_max: [7.9, null],
            temperature_2m_min: [2.8, null],
            weather_code: [66, null],
          },
        }),
      };
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/features/weather.js'), ctx);

  // 1. Pre-trip partial window (12 days before Dec 25): forecast_days=16 only, Dec 25 live, Dec 29 null untouched, Dec 31 absent untouched
  await ctx.fetchLiveWeather();
  assert.equal(fetchedUrls.length, 1);
  assert.match(fetchedUrls[0], /forecast_days=16/);
  assert.doesNotMatch(fetchedUrls[0], /start_date=|end_date=|past_days=/);
  assert.equal(itin[0].weather.high, '8°C');
  assert.equal(itin[0].weather.low, '3°C');
  assert.equal(itin[0].weather.icon, '🌨️');
  assert.equal(itin[0].weather.condition.en, 'Freezing Rain');
  assert.equal(itin[0].weather.condition.zh, '凍雨');
  assert.equal(itin[0].weather._live, true);
  assert.equal(itin[1].weather.high, '12°C');
  assert.equal(itin[1].weather._live, undefined);
  assert.equal(itin[2].weather.high, '11°C');
  assert.equal(itin[2].weather._live, undefined);

  // 2. Mid-trip (Dec 28): includes past_days=7&forecast_days=16
  fetchedUrls.length = 0;
  currentNow = new RealDate('2026-12-28T03:00:00Z');
  await ctx.fetchLiveWeather();
  assert.equal(fetchedUrls.length, 1);
  assert.match(fetchedUrls[0], /past_days=7&forecast_days=16/);

  // 3. Post-trip (Jan 5): makes 0 fetch calls
  fetchedUrls.length = 0;
  currentNow = new RealDate('2027-01-05T00:00:00Z');
  await ctx.fetchLiveWeather();
  assert.equal(fetchedUrls.length, 0);
});

test('sw.js: synchronous event.waitUntil on stale-while-revalidate and coalesced runtime cache trim', async () => {
  const listeners = {};
  const staticStore = new Map([['https://example.com/js/ui.js', { status: 200, body: 'old-ui', clone() { return { ...this }; } }]]);
  const runtimeStore = new Map();
  for (let i = 0; i < 252; i++) runtimeStore.set(`https://tiles.openfreemap.org/tile-${i}`, { status: 200 });
  let runtimeKeysCalls = 0;

  const makeCache = (store, isRuntime) => ({
    match: async (req) => store.get(req.url) ?? undefined,
    put: async (req, res) => { store.set(req.url, res); },
    keys: async () => {
      if (isRuntime) runtimeKeysCalls++;
      return [...store.keys()];
    },
    delete: async (k) => store.delete(k),
  });
  const staticCache = makeCache(staticStore, false);
  const runtimeCache = makeCache(runtimeStore, true);

  let resolveNetworkStatic;
  const ctx = {
    console,
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    location: { origin: 'https://example.com' },
    Response: class FakeResponse { constructor(body, init) { this.body = body; this.status = init.status; } },
    Request: class FakeRequest { constructor(u) { this.url = u; } },
    caches: {
      open: async (name) => (name === 'japan-planner-runtime' ? runtimeCache : staticCache),
      match: async (req) => runtimeStore.get(req.url) ?? staticStore.get(req.url),
    },
    fetch: (req) => {
      if (req.url === 'https://example.com/js/ui.js') {
        return new Promise((r) => { resolveNetworkStatic = r; });
      }
      return Promise.resolve({ status: 200, type: 'basic', body: 'tile', clone() { return { ...this }; } });
    },
    self: {
      addEventListener: (type, fn) => { listeners[type] = fn; },
      skipWaiting: () => Promise.resolve(),
      clients: { claim: () => Promise.resolve() },
    },
  };
  vm.createContext(ctx);
  vm.runInContext(read('sw.js'), ctx);

  function dispatchFetch(url) {
    let active = true;
    let responsePromise = null;
    const waitPromises = [];
    const event = {
      request: { method: 'GET', url, mode: 'cors', headers: { get: () => '' } },
      respondWith(p) { responsePromise = p; },
      waitUntil(p) {
        if (!active) throw new Error('InvalidStateError: waitUntil called after event dispatch');
        waitPromises.push(p);
      },
    };
    listeners.fetch(event);
    active = false;
    return { responsePromise, waitPromises };
  }

  // 1. Stale-while-revalidate: returns cached immediately, updates cache via synchronous waitUntil
  const swr = dispatchFetch('https://example.com/js/ui.js');
  assert.equal(swr.waitPromises.length, 1);
  const immediateRes = await swr.responsePromise;
  assert.equal(immediateRes.body, 'old-ui');
  resolveNetworkStatic({ status: 200, body: 'fresh-ui', clone() { return { ...this }; } });
  await Promise.all(swr.waitPromises);
  assert.equal(staticStore.get('https://example.com/js/ui.js').body, 'fresh-ui');

  // 2. Concurrent external tile burst coalesces trimRuntimeCache() into a single keys() scan
  const burst = [
    dispatchFetch('https://tiles.openfreemap.org/new-1'),
    dispatchFetch('https://tiles.openfreemap.org/new-2'),
    dispatchFetch('https://tiles.openfreemap.org/new-3'),
  ];
  await Promise.all(burst.flatMap((b) => [b.responsePromise, ...b.waitPromises]));
  assert.equal(runtimeKeysCalls, 1);
  assert.ok(runtimeStore.size <= 250);
});

test('itinerary.js: rapid toggleDay open/close skips initDayMap on closed card and selectActivityOption updates ARIA', () => {
  const timers = [];
  let initDayMapCalls = 0;
  let destroyDayMapCalls = 0;

  const cardClassList = makeClassList();
  const headerAttrs = { 'aria-expanded': 'false' };
  const header = {
    closest: (sel) => (sel === '.day-card' ? card : null),
    setAttribute: (k, v) => { headerAttrs[k] = v; },
  };
  const card = {
    id: 'day-1',
    classList: cardClassList,
    offsetTop: 100,
    clientTop: 0,
    offsetParent: null,
    querySelector: (sel) => (sel === '.day-header' ? header : null),
  };
  const mapEl = {
    dataset: {},
    addEventListener: () => {},
    removeEventListener: () => {},
  };

  const ctx = {
    console,
    Node: { DOCUMENT_POSITION_FOLLOWING: 4 },
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    requestAnimationFrame: () => {},
    matchMedia: () => ({ matches: false }),
    scrollTo: () => {},
    initDayMap: () => { initDayMapCalls++; },
    destroyDayMap: () => { destroyDayMapCalls++; },
    document: {
      querySelectorAll: (sel) => (sel === '.day-card.open' && cardClassList.contains('open') ? [card] : []),
      getElementById: (id) => (id === 'day-map-day-1' ? mapEl : null),
    },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/features/itinerary.js'), ctx);

  // Open then immediately close before the 450ms safety timer fires
  ctx.toggleDay(header);
  assert.equal(cardClassList.contains('open'), true);
  assert.equal(headerAttrs['aria-expanded'], 'true');
  assert.equal(timers.length, 1);

  ctx.toggleDay(header);
  assert.equal(cardClassList.contains('open'), false);
  assert.equal(headerAttrs['aria-expanded'], 'false');
  assert.equal(destroyDayMapCalls, 1);

  // Firing the stale 450ms timer must NOT spawn a WebGL map on the closed card
  timers[0]();
  assert.equal(initDayMapCalls, 0);

  // selectActivityOption updates .active and aria-selected
  const btns = [
    { attrs: { 'aria-selected': 'true' }, classList: makeClassList(), setAttribute(k, v) { this.attrs[k] = v; }, closest: () => wrap },
    { attrs: { 'aria-selected': 'false' }, classList: makeClassList(), setAttribute(k, v) { this.attrs[k] = v; }, closest: () => wrap },
  ];
  btns[0].classList.add('active');
  const panels = [{ classList: makeClassList() }, { classList: makeClassList() }];
  panels[0].classList.add('active');
  const wrap = {
    querySelectorAll: (sel) => (sel === '.activity-option-btn' ? btns : panels),
  };

  ctx.selectActivityOption(btns[1], 1);
  assert.equal(btns[0].attrs['aria-selected'], 'false');
  assert.equal(btns[1].attrs['aria-selected'], 'true');
  assert.equal(btns[1].classList.contains('active'), true);
  assert.equal(panels[0].classList.contains('active'), false);
  assert.equal(panels[1].classList.contains('active'), true);
});
