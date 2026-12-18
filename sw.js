const CACHE_NAME = 'break-overload-v3-3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './arena_bg.png',
  './boss_p1.png',
  './boss_p2.png',
  './boss_atk.png',
  './boss_slam.png',
  './boss_dash.png',
  './hero_kai_back.png',
  './hero_nova_back.png',
  './hero_titan_back.png',
  './hero_jin_back.png',
  './hero_selena_back.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.pathname.endsWith('index.html') || url.pathname.endsWith('/')) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
