// Offline support for Arabic With Me.
//
// The build (scripts/sw-precache.mjs) fills PRECACHE with every built file and a
// short hash of its content. Files are kept in one cache and re-downloaded only
// when their hash changes, so a new page, story or recording is picked up on the
// next deploy without any change here.
//  - core: app code, icons and the start page, cached when the worker installs.
//  - one language's pages + all audio: cached when a page asks ("cache-locale").
// Pages and files are served from the cache first, so the app opens instantly
// and works with no connection. Fonts from Google are cached as they are used.
const PRECACHE = { version: 'dev', core: [], locales: {}, audio: [] }; // filled in by scripts/sw-precache.mjs

const FILES = 'awm-files';
const RUNTIME = 'awm-runtime';
const META = 'awm-meta'; // daily reminder settings (see lib/reminder.ts)
const REV = 'x-awm-rev';
// Paths are relative to the worker's scope, so it works under a sub-path too.
const BASE = new URL(self.registration.scope).pathname; // e.g. '/' or '/arb/'
const abs = (u) => BASE + u;

const ALL = new Map(
  [PRECACHE.core, PRECACHE.audio, ...Object.values(PRECACHE.locales)].flat().map(([u, r]) => [abs(u), r]),
);

/** Downloads the entries whose cached copy is missing or out of date. */
async function fetchGroup(entries, onProgress) {
  const cache = await caches.open(FILES);
  const todo = [];
  for (const [u, r] of entries) {
    const hit = await cache.match(abs(u));
    if (!hit || hit.headers.get(REV) !== r) todo.push([u, r]);
  }
  let done = entries.length - todo.length;
  let failed = 0;
  onProgress?.(done, entries.length);
  const worker = async () => {
    for (let item = todo.shift(); item; item = todo.shift()) {
      const [u, r] = item;
      try {
        const res = await fetch(abs(u), { cache: 'no-cache' });
        if (!res.ok) throw new Error(String(res.status));
        const headers = new Headers(res.headers);
        headers.set(REV, r);
        await cache.put(abs(u), new Response(await res.blob(), { status: 200, headers }));
      } catch {
        failed++;
      }
      onProgress?.(++done, entries.length);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return failed;
}

async function broadcast(msg) {
  for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(msg);
}

/** One language's pages plus all audio, reported to the open pages as it goes. */
let running = null;
function cacheLocale(locale) {
  const pages = PRECACHE.locales[locale];
  if (!pages) return Promise.resolve();
  const entries = [...PRECACHE.core, ...pages, ...PRECACHE.audio];
  let last = 0;
  const job = (running || Promise.resolve())
    .then(() =>
      fetchGroup(entries, (done, total) => {
        const now = Date.now();
        if (done === total || now - last > 250) {
          last = now;
          broadcast({ type: 'offline-progress', done, total });
        }
      }),
    )
    .then((failed) => broadcast({ type: failed ? 'offline-failed' : 'offline-ready', locale }));
  running = job.catch(() => {});
  return job;
}

/** Languages this device already has pages for, so an update refreshes them too. */
async function cachedLocales() {
  const cache = await caches.open(FILES);
  const out = [];
  for (const l of Object.keys(PRECACHE.locales)) if (await cache.match(abs(l + '/'))) out.push(l);
  return out;
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const failed = await fetchGroup(PRECACHE.core);
      if (failed) throw new Error('offline files could not be downloaded');
      // Refresh what this device already had (only changed files are fetched).
      const locales = await cachedLocales();
      for (const l of locales) await fetchGroup(PRECACHE.locales[l]);
      const cache = await caches.open(FILES);
      if (await cache.match(abs(PRECACHE.audio[0]?.[0] ?? '__none__'))) await fetchGroup(PRECACHE.audio);
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      // Drop old caches and files that are no longer part of the site.
      for (const k of await caches.keys()) if (k !== FILES && k !== RUNTIME && k !== META) await caches.delete(k);
      if (PRECACHE.version !== 'dev') {
        const cache = await caches.open(FILES);
        for (const req of await cache.keys()) if (!ALL.has(new URL(req.url).pathname)) await cache.delete(req);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (e) => {
  const msg = e.data || {};
  if (msg.type === 'cache-locale') e.waitUntil(cacheLocale(msg.locale));
  if (msg.type === 'skip-waiting') self.skipWaiting();
  if (msg.type === 'reminder') e.waitUntil(setMeta({ hour: msg.hour, title: msg.title, body: msg.body }));
  if (msg.type === 'studied') e.waitUntil(setMeta({ studied: msg.day }));
});

// ---------- Daily reminder ----------
async function getMeta() {
  const res = await (await caches.open(META)).match('meta');
  return res ? res.json() : {};
}
async function setMeta(patch) {
  const next = { ...(await getMeta()), ...patch };
  await (await caches.open(META)).put('meta', new Response(JSON.stringify(next)));
}
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
// The browser wakes the worker about once an hour or less; notify once a day,
// after the chosen hour, and only if nothing was studied today.
self.addEventListener('periodicsync', (e) => {
  if (e.tag !== 'daily-reminder') return;
  e.waitUntil(
    (async () => {
      const m = await getMeta();
      const day = today();
      if (m.hour == null || new Date().getHours() < m.hour || m.studied === day || m.notified === day) return;
      await self.registration.showNotification(m.title || 'Arabic', { body: m.body || '', icon: abs('icons/icon-192.png'), tag: 'daily-reminder' });
      await setMeta({ notified: day });
    })(),
  );
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: 'window' });
      if (all[0]) return all[0].focus();
      return self.clients.openWindow(BASE);
    })(),
  );
});

/** Answers a Range request (Safari asks for audio this way) from a full cached file. */
async function partial(req, res) {
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!range) return res;
  const blob = await res.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, blob.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  const headers = new Headers(res.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${blob.size}`);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(blob.slice(start, end + 1), { status: 206, headers });
}

/** Cache first; on a miss fetch it and keep a copy for next time. */
async function fromCache(req, key, cacheName = FILES) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(key, { ignoreSearch: true });
  if (hit) return req.headers.has('range') ? partial(req, hit) : hit;
  const res = await fetch(req.headers.has('range') ? key : req);
  if (res.ok || res.type === 'opaque') await cache.put(key, res.clone());
  return req.headers.has('range') ? partial(req, res) : res;
}

/** Folder pages are cached as ".../"; links may leave the slash off. */
function pageKey(url) {
  let p = url.pathname;
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

async function page(req) {
  const url = new URL(req.url);
  try {
    return await fromCache(req, pageKey(url));
  } catch {
    // Offline and never visited: open the language's start page instead.
    const locale = url.pathname.slice(BASE.length).split('/')[0];
    const cache = await caches.open(FILES);
    return (await cache.match(abs(locale + '/'))) || (await cache.match(BASE)) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: keep the stylesheet and font files once loaded.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(fromCache(req, req.url, RUNTIME).catch(() => Response.error()));
    return;
  }
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    e.respondWith(page(req));
    return;
  }
  // App code, page data (?_rsc=… is ignored), icons and audio.
  e.respondWith(fromCache(req, url.pathname).catch(() => Response.error()));
});
