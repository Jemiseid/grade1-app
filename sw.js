/* =========================================================
   Service Worker — Offline-Ready Caching (Grade 1 PWA)
   Cache-first for app shell & data modules so the portal
   works completely offline after first load.
   ========================================================= */
const CACHE_NAME = 'grade1-pwa-v11';
const APP_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './src/data/index.js',
  './src/update-notice.js',
  './src/chapter-tabs.js',
  './src/sidebar-collapse.js',
  './src/data/subjects/math.js',
  './src/data/subjects/math-ch1.js',
  './src/data/subjects/math-ch2.js',
  './src/data/subjects/math-ch3.js',
  './src/data/subjects/math-ch4.js',
  './src/data/subjects/math-ch5.js',
  './src/data/subjects/math-ch6.js',
  './src/data/subjects/math-ch7.js',
  './src/data/subjects/math-ch8.js',
  './src/data/subjects/math-ch9.js',
  './src/data/subjects/math-ch10.js',
  './src/data/subjects/english.js',
  './src/data/subjects/english-u1.js',
  './src/data/subjects/english-u2.js',
  './src/data/subjects/english-u3.js',
  './src/data/subjects/english-u4.js',
  './src/data/subjects/english-u5.js',
  './src/data/subjects/english-u6.js',
  './src/data/subjects/english-u7.js',
  './src/data/subjects/english-u8.js',
  './src/data/subjects/amharic.js',
  './src/data/subjects/amharic-ch1.js',
  './src/data/subjects/amharic-ch2.js',
  './src/data/subjects/amharic-ch3.js',
  './src/data/subjects/amharic-ch4.js',
  './src/data/subjects/amharic-ch5.js',
  './src/data/subjects/amharic-ch6.js',
  './src/data/subjects/amharic-ch7.js',
  './src/data/subjects/amharic-ch8.js',
  './src/data/subjects/amharic-ch9.js',
  './src/data/subjects/amharic-ch10.js',
  './src/data/subjects/env_science.js',
  './src/data/subjects/env_science-ch1.js',
  './src/data/subjects/env_science-ch2.js',
  './src/data/subjects/env_science-ch3.js',
  './src/data/subjects/env_science-ch4.js',
  './src/data/subjects/env_science-ch5.js',
  './src/data/subjects/hpe.js',
  './src/data/subjects/hpe-ch1.js',
  './src/data/subjects/hpe-ch2.js',
  './src/data/subjects/hpe-ch3.js',
  './src/data/subjects/hpe-ch4.js',
  './src/data/subjects/hpe-ch5.js',
  './src/data/subjects/hpe-ch6.js',
  './src/data/subjects/arts.js',
  './src/data/subjects/arts-ch1.js',
  './src/data/subjects/arts-ch2.js',
  './src/data/subjects/arts-ch3.js',
  './src/data/subjects/arts-ch4.js',
  './src/data/subjects/arts-ch5.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(APP_ASSETS.map((url) => new Request(url, { cache: 'reload' })))
    ).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Network-first for Google Fonts so updates work, fallback to cache
  if (req.url.includes('fonts.googleapis.com') || req.url.includes('fonts.gstatic.com')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first for app shell & data modules
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
