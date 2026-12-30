/* Effective Education Hub — Service Worker (v14.55)
   • Static assets & fonts (same-origin images/css/js/fonts + cdnjs / Google Fonts): CACHE-FIRST
   • HTML navigations (index.html / "/"): STALE-WHILE-REVALIDATE (instant repeat launch, refreshed in background)
   • API / auth / backend traffic (non-GET, Render, Supabase, Gemini, anything else cross-origin): NEVER touched
   Upload this file next to index.html (site root) so its scope covers the whole site. */

const VERSION = 'v14.56';
const STATIC_CACHE = 'eeh-static-' + VERSION;
const HTML_CACHE   = 'eeh-html-' + VERSION;
const KEEP = [STATIC_CACHE, HTML_CACHE];

const STATIC_HOSTS = [
  'cdnjs.cloudflare.com',      // Font Awesome css + webfonts
  'fonts.googleapis.com',      // Google Fonts css
  'fonts.gstatic.com'          // Google Fonts files
];
const STATIC_EXT = /\.(?:css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp3)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(HTML_CACHE)
      .then((c) => c.add(new Request('./', { cache: 'reload' })).catch(() => {}))   // warm the shell; never block install
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('eeh-') && !KEEP.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isHtmlRequest(req, url) {
  if (req.mode === 'navigate') return true;
  const accept = req.headers.get('accept') || '';
  return accept.includes('text/html') || url.pathname === '/' || /\.html?$/i.test(url.pathname);
}

async function cacheFirst(req) {
  const cache = await caches.open(STATIC_CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function staleWhileRevalidate(event, req) {
  const cache = await caches.open(HTML_CACHE);
  const cached = await cache.match(req, { ignoreSearch: true });
  const network = fetch(req)
    .then(async (res) => {
      if (res && res.ok) {
        const key = new Request(req.url.split('?')[0].split('#')[0]);   // ?p=… deep links share one shell
        const old = cached;
        await cache.put(key, res.clone());
        if (old && changed(old, res)) notify();
      }
      return res;
    })
    .catch(() => null);
  if (cached) { event.waitUntil(network); return cached; }       // instant from cache, refresh in background
  const fresh = await network;
  return fresh || (await cache.match('./')) || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

function changed(a, b) {
  const k = ['etag', 'last-modified', 'content-length'];
  return k.some((h) => (a.headers.get(h) || '') !== (b.headers.get(h) || '') && (b.headers.get(h) || ''));
}
async function notify() {
  const all = await self.clients.matchAll({ type: 'window' });
  all.forEach((c) => c.postMessage({ type: 'EEH_HTML_UPDATED' }));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;                               // POST/PUT/DELETE → straight to network
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;
  if (req.headers.has('range')) return;                           // media seeking

  const sameOrigin = url.origin === self.location.origin;

  if (sameOrigin && isHtmlRequest(req, url)) {                    // HTML → stale-while-revalidate
    event.respondWith(staleWhileRevalidate(event, req));
    return;
  }
  if (STATIC_HOSTS.includes(url.hostname) || (sameOrigin && STATIC_EXT.test(url.pathname))) {
    event.respondWith(cacheFirst(req).catch(() => caches.match(req)));   // static + fonts → cache-first
    return;
  }
  // everything else (APIs, Render backend, Supabase, Gemini, analytics…) → default network behaviour
});
