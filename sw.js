const CACHE_NAME = 'shariah-spot-v6';
const ASSETS = ['./', './index.html', './manifest.json', './app-icon.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('binance') || e.request.url.includes('google')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
