// Offline support: network-first for pages, cache-first for static assets and audio.
const CACHE = 'awm-v2';
// Paths are relative to the service worker's scope, so it works under a sub-path too.
const BASE = new URL(self.registration.scope).pathname; // e.g. '/' or '/repo/'
const CORE = ['', 'en/', 'sv/', 'ar/', 'de/', 'fr/', 'ru/', 'uk/', 'manifest.webmanifest', 'icons/icon.svg'].map((p) => BASE + p);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isAsset = req.url.includes('/_next/static/') || req.url.includes('/icons/') || req.url.includes('/audio/');
  if (isAsset) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match(BASE))),
  );
});
