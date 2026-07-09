// Service Worker offline-first
// Solo se activa cuando la app se sirve por http(s) — no funciona desde file://

const CACHE_NAME = 'iiapp-v11-ia';

// Shell de la app: se sirve con network-first para que un despliegue nuevo
// llegue a los usuarios sin depender de subir CACHE_NAME.
// La app vive en /app (rewrite de Vercel a /app.html); la landing en / no se precachea.
const SHELL_URLS = [
  './app',
  './app.html',
  './manifest.json',
  './css/styles.css',
  './js/config.js',
  './js/storage.js',
  './js/srs.js',
  './js/stats.js',
  './js/data.js',
  './js/app.js',
  './js/tutor.js',
  './js/entrevista.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Datos pesados y estables: cache-first (rara vez cambian, evitan descargas).
const DATA_URLS = [
  './data/temario.js',
  './data/temario_content.js',
  './data/temario_full.js',
  './data/questions.js',
  './data/oficiales.js'
];

const PRECACHE = [...SHELL_URLS, ...DATA_URLS];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // Individual (no addAll atómico): un 404 puntual no rompe la instalación
      Promise.allSettled(PRECACHE.map(url => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

function isDataRequest(url) {
  return url.pathname.includes('/data/');
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.status === 200 && fresh.type === 'basic') {
      cache.put(request, fresh.clone());
    }
    return fresh;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const shell = (await cache.match('./app.html')) || (await cache.match('./app'));
      if (shell) return shell;
    }
    return Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.status === 200 && fresh.type === 'basic') {
      cache.put(request, fresh.clone());
    }
    return fresh;
  } catch (err) {
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (isDataRequest(url)) {
    event.respondWith(cacheFirst(event.request));
  } else {
    event.respondWith(networkFirst(event.request));
  }
});
