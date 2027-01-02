const CACHE_NAME = 'pharmavision-v3.19.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './tailwind.css',
  './i18n.js',
  './clinical-en.js',
  './drugs.js',
  './interactions.js',
  './pharmacy-lab-data.js',
  './chronic-meds-data.js',
  './brands.js',
  './manifest.json',
  './me.jpg',
  './icon-192.png',
  './icon-512.png',
  './taiz-logo.png'
];

const CRITICAL_ASSETS = new Set([
  './',
  './index.html',
  './tailwind.css',
  './i18n.js',
  './clinical-en.js',
  './drugs.js',
  './interactions.js',
  './pharmacy-lab-data.js',
  './chronic-meds-data.js',
  './brands.js',
  './manifest.json'
]);

const ALLOWED_CDN_HOSTS = new Set([
  'fonts.googleapis.com',
  'fonts.gstatic.com'
]);

const NETWORK_TIMEOUT_MS = 1500;

function fetchWithTimeout(request, init, timeoutMs = NETWORK_TIMEOUT_MS) {
  if (typeof AbortController === 'undefined') {
    return fetch(request, init);
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  return fetch(request, Object.assign({}, init, { signal: ctrl.signal }))
    .finally(() => clearTimeout(timer));
}

// Atomic install: precache ALL core assets into the fresh versioned cache
// before switching, and delete the partial cache if any critical asset fails.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const results = await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' }))
        )
      );
      const failed = results
        .map((r, i) => (r.status === 'rejected' ? CORE_ASSETS[i] : null))
        .filter(Boolean);
      if (failed.length) {
        console.warn('[SW] Failed to precache:', failed);
      }
      if (failed.some((u) => CRITICAL_ASSETS.has(u))) {
        await caches.delete(CACHE_NAME);
        throw new Error('Atomic precache failed for critical assets: ' + failed.join(', '));
      }
      await self.skipWaiting();
    })
  );
});

// Activate: remove ALL older cache versions cleanly so HTML/CSS/JS never mix.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          client.postMessage({ type: 'PV_SW_UPDATED', version: CACHE_NAME });
        });
      })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (!e.request.url.startsWith('http')) return;

  const url = new URL(e.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCDN = ALLOWED_CDN_HOSTS.has(url.hostname);

  if (!isSameOrigin && !isAllowedCDN) return;

  // Match core app shell assets cleanly (ignoring query params on local shell files if needed)
  const normPath = url.pathname.endsWith('/') ? './' : '.' + url.pathname.replace(/^\/pharmavision(?=\/)/, '');
  const isCoreShell = isSameOrigin && (
    e.request.mode === 'navigate' ||
    CRITICAL_ASSETS.has(normPath) ||
    CORE_ASSETS.includes(normPath)
  );

  // Cache-First for atomic core app shell (HTML, CSS, JS, JSON, local icons):
  // renders instantly offline or on weak mobile networks with zero version mixing.
  if (isCoreShell) {
    e.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const isNav = e.request.mode === 'navigate';
        const exact = await cache.match(e.request, { ignoreSearch: isNav });
        if (exact) return exact;
        if (isNav) {
          const shell = await cache.match('./index.html') || await cache.match('./');
          if (shell) return shell;
        }
        // Fallback only if not yet cached: strict 1.5s timeout then cache fallback
        try {
          const res = await fetchWithTimeout(e.request, { credentials: 'same-origin' }, NETWORK_TIMEOUT_MS);
          if (res && res.status === 200) {
            cache.put(e.request, res.clone());
          }
          return res;
        } catch {
          const fallback = (await caches.match(e.request))
            || (isNav ? (await caches.match('./index.html')) : null);
          return fallback || new Response('', { status: 503, statusText: 'Offline' });
        }
      })
    );
    return;
  }

  // Cache-First for images & Google Fonts CDN
  const isImageOrFont =
    e.request.destination === 'image' ||
    e.request.destination === 'font' ||
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname);

  if (isImageOrFont || isAllowedCDN) {
    e.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(e.request);
        if (cached) return cached;
        try {
          const res = await fetchWithTimeout(e.request, undefined, NETWORK_TIMEOUT_MS);
          if (res && (res.status === 200 || res.type === 'opaque')) {
            cache.put(e.request, res.clone());
          }
          return res;
        } catch {
          return new Response('', { status: 503, statusText: 'Offline' });
        }
      })
    );
    return;
  }

  // Stale-While-Revalidate for any other same-origin GET asset
  e.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(e.request).then((cached) => {
        const networkPromise = fetchWithTimeout(e.request, { credentials: 'same-origin' }, NETWORK_TIMEOUT_MS)
          .then((res) => {
            if (res && res.status === 200) {
              cache.put(e.request, res.clone());
            }
            return res;
          })
          .catch(() => cached || new Response('', { status: 503, statusText: 'Offline' }));
        return cached || networkPromise;
      })
    )
  );
});
