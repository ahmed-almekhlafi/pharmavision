const CACHE_NAME = 'pharmavision-v2.2.9';

const ASSETS = [
  './',
  './index.html',
  './drugs.js',
  './interactions.js',
  './manifest.json',
  './me.jpg',
  './icon-192.png',
  './icon-512.png',
  './taiz-logo.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((url) => cache.add(url).catch(() => null))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (!e.request.url.startsWith('http')) return;

  const url = new URL(e.request.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isStaticCDN =
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdn.') ||
    url.hostname.includes('cdnjs.') ||
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('jsdelivr.net');

  if (!isSameOrigin && !isStaticCDN) return;

  const isImageOrFont =
    e.request.destination === 'image' ||
    e.request.destination === 'font' ||
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname);

  // Cache-First للصور والخطوط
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

  // Stale-While-Revalidate: عرض فوري من الكاش + تحديث صامت في الخلفية
  e.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(e.request).then((cached) => {
        const networkFetch = fetch(e.request)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              cache.put(e.request, res.clone());
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          e.waitUntil(networkFetch);
          return cached;
        }

        return networkFetch.then((res) => {
          if (res) return res;
          if (e.request.mode === 'navigate') {
            return cache.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
      })
    )
  );
});

