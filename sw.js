/**
 * @file sw.js
 * @description SERVICE WORKER — provides offline capability and asset caching
 * for Japan Winter Journey 2026.
 *
 * Caching strategy:
 *  - HTML (navigations): Network-First, cache fallback when offline.
 *  - Local CSS/JS/data/images: Stale-While-Revalidate (instant load, refreshed in background).
 *  - External (exchange rates, map tiles, fonts): Network-First with a capped runtime cache.
 *
 * Versioning: __BUILD__ below is replaced with the short commit SHA by the GitHub Actions
 * deploy job, so every deployment gets a fresh cache automatically. Locally it stays
 * '__BUILD__' (no manual bump needed). If you add/remove a file, update STATIC_ASSETS
 * (scripts/validate.mjs checks this list against index.html and the disk).
 *
 * @see AGENTS.md — Service Worker & PWA Rules section.
 */

const CACHE_NAME = 'japan-planner-__BUILD__';
const RUNTIME_CACHE = 'japan-planner-runtime';
const RUNTIME_MAX_ENTRIES = 250;

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/favicon.svg',
  './assets/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/images/hero-fuji-winter.webp',
  './assets/airlines/aa.svg',
  './assets/airlines/ac.svg',
  './assets/airlines/as.svg',
  './assets/airlines/ay.svg',
  './assets/airlines/ba.svg',
  './assets/airlines/cx.svg',
  './assets/airlines/ey.svg',
      './assets/airlines/jl.svg',
  './assets/airlines/lh.svg',
  './assets/airlines/lo.svg',
  './assets/airlines/lx.svg',
    './assets/airlines/nh.svg',
  './assets/airlines/ua.svg',
  './assets/airlines/uo.svg',
  './assets/airlines/wk.svg',
  './css/palette.css',
  './css/base.css',
  './css/components.css',
  './css/sections/nav.css',
  './css/sections/hero.css',
  './css/sections/overview.css',
  './css/sections/map.css',
  './css/sections/tips.css',
    './css/sections/car-rental.css',
  './css/sections/itinerary.css',
  './css/sections/packing.css',
  './css/sections/budget.css',
  './css/sections/hotels.css',
  './css/sections/footer.css',
  './css/sections/dark-overrides.css',
  './css/sections/flights.css',
  './css/responsive.css',
  './data/site-data.js',
  './data/itinerary-data.js',
  './data/flights/flights-data.js',
  './js/currency.js',
  './js/map.js',
  './js/features/car.js',
  './js/features/overview.js',
  './js/features/tips-packing.js',
  './js/features/budget.js',
  './js/features/hotels.js',
  './js/features/itinerary.js',
  './js/features/flights.js',
  './js/features/weather.js',
  './js/render.js',
  './js/ui.js',
  './js/script.js',
  // Pinned MapLibre (must match index.html): precached so map tiles filling the capped
  // runtime cache can never evict the map library and blank every map offline.
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'
];

/* Install: cache all essential core assets */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // cache:'reload' bypasses the browser HTTP cache so a new build never precaches stale files
      const local = STATIC_ASSETS.filter((u) => !u.startsWith('http'));
      const external = STATIC_ASSETS.filter((u) => u.startsWith('http'));
      await cache.addAll(local.map((u) => new Request(u, { cache: 'reload' })));
      // Best-effort CDN precache so an external outage never blocks local offline caching
      await Promise.allSettled(external.map((u) => cache.add(new Request(u, { cache: 'reload' }))));
    }).then(() => self.skipWaiting())
  );
});

/* Activate: clean up old cache versions */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== RUNTIME_CACHE)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

/* Keep the runtime cache from growing without bound (oldest entries first) */
let trimPromise = null;
function trimRuntimeCache() {
  if (!trimPromise) {
    trimPromise = caches.open(RUNTIME_CACHE).then(async (cache) => {
      const keys = await cache.keys();
      for (let i = 0; i < keys.length - RUNTIME_MAX_ENTRIES; i++) {
        await cache.delete(keys[i]);
      }
    }).finally(() => { trimPromise = null; });
  }
  return trimPromise;
}

/* Fetch strategies */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // External (exchange-rate API, map tiles, fonts): network-first with short timeout, runtime cache fallback
  if (url.origin !== location.origin) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;
    const network = fetch(req, ctrl ? { signal: ctrl.signal } : undefined).then((res) => {
      if (timer) clearTimeout(timer);
      if (res && (res.status === 200 || res.type === 'opaque')) {
        const copy = res.clone();
        return caches.open(RUNTIME_CACHE)
          .then((c) => c.put(req, copy))
          .then(trimRuntimeCache)
          .catch(() => {})
          .then(() => res);
      }
      return res;
    });
    event.waitUntil(network.catch(() => {}));
    event.respondWith(
      network.catch(() => {
        if (timer) clearTimeout(timer);
        return caches.match(req);
      })
    );
    return;
  }

  // HTML navigations: network-first so a new deployment is seen immediately
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    const network = fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        return caches.open(CACHE_NAME)
          .then((c) => c.put(req, copy))
          .catch(() => {})
          .then(() => res);
      }
      return res;
    });
    event.waitUntil(network.catch(() => {}));
    event.respondWith(
      network.catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Local static assets: stale-while-revalidate
  const networkUpdate = caches.open(CACHE_NAME).then((cache) =>
    fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        return cache.put(req, copy).catch(() => {}).then(() => res);
      }
      return res;
    })
  );
  event.waitUntil(networkUpdate.catch(() => {}));
  event.respondWith(
    caches.open(CACHE_NAME)
      .then((cache) => cache.match(req))
      .then((cached) => cached || networkUpdate.catch(() => new Response('Offline', { status: 503, statusText: 'Offline' })))
  );
});
