const BUILD_VERSION = '__BUILD_VERSION__';
const CACHE_NAME = `anybody-quest-tw-${BUILD_VERSION}`;
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_ASSETS.map((asset) =>
            fetch(asset, { cache: 'no-cache' }).then((res) => {
              if (res && res.status === 200 && res.type === 'basic' && !res.redirected) {
                return cache.put(asset, res);
              }
              return undefined;
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('anybody-quest-tw-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isSafeToCache(req, res, url) {
  if (!res || res.status !== 200 || res.type !== 'basic' || res.redirected) return false;
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const pathname = url.pathname.toLowerCase();

  // Critical Private GitHub Pages guard: never cache an HTML login redirect as JS/CSS/JSON
  if (pathname.endsWith('.js') && !contentType.includes('javascript')) return false;
  if (pathname.endsWith('.css') && !contentType.includes('text/css')) return false;
  if (pathname.endsWith('.json') && !contentType.includes('json')) return false;
  if (pathname.endsWith('.webmanifest') && contentType.includes('text/html')) return false;

  return true;
}

function isIconOrStaticImage(url) {
  return /\.(png|svg|ico|webp)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache version.json so PWA update checks always reach origin
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  // Cache-First for icons only
  if (isIconOrStaticImage(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (isSafeToCache(req, res, url)) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-First for HTML/JS/CSS/manifest/JSON (safe with Private GitHub Pages auth redirects)
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (isSafeToCache(req, res, url)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html').then((idx) => idx || caches.match('./'));
          }
          return undefined;
        })
      )
  );
});
