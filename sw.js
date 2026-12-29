const CACHE_NAME = 'pharmavision-v3.9.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './tailwind.css',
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

const ALLOWED_CDN_HOSTS = new Set([
  'fonts.googleapis.com',
  'fonts.gstatic.com'
]);

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const results = await Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
      );
      const failed = results
        .map((r, i) => (r.status === 'rejected' ? CORE_ASSETS[i] : null))
        .filter(Boolean);
      if (failed.length) {
        console.warn('[SW] Failed to precache:', failed);
      }
      // Fail install only if critical app shell assets could not be cached
      const critical = ['./index.html', './drugs.js', './interactions.js', './pharmacy-lab-data.js', './chronic-meds-data.js', './brands.js', './tailwind.css'];
      if (failed.some((u) => critical.includes(u))) {
        throw new Error('Critical assets failed to cache: ' + failed.join(', '));
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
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

  const isImageOrFont =
    e.request.destination === 'image' ||
    e.request.destination === 'font' ||
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname);

  // Cache-First for images and fonts
  if (isImageOrFont) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
            }
            return res;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Network-First for core app files (bypassing stale HTTP cache via conditional ETag revalidation)
  e.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      const netFetch = isSameOrigin
        ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
        : fetch(e.request);
      return netFetch
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            cache.put(e.request, res.clone());
          }
          return res;
        })
        .catch(() =>
          cache.match(e.request).then((cached) => {
            if (cached) return cached;
            if (e.request.mode === 'navigate') {
              return cache.match('./index.html');
            }
            return new Response('', { status: 503, statusText: 'Offline' });
          })
        );
    })
  );
});
