// Funciona sin conexión: la aplicación y las preguntas se guardan al instalar;
// cada ley, la primera vez que se abre.
const CACHE = 'iiapp-v14';

const ESENCIAL = [
  '/app', '/manifest.json', '/favicon.svg', '/css/app.css', '/fuentes/archivo.woff2', '/fuentes/literata.woff2',
  ...['app', 'banco', 'base', 'config', 'db', 'nucleo', 'sesion', 'tutor', 'voz', 'fiesta', 'instala', 'cuenta', 'sincro',
    'vistas/ajustes', 'vistas/estudiar', 'vistas/examenes', 'vistas/inicio', 'vistas/piezas', 'vistas/progreso', 'vistas/reto', 'vistas/resultado', 'vistas/sesion',
  ].map((m) => `/js/${m}.js`),
  '/data/propias.json', '/data/temas.json', '/data/apuntes.json', '/data/oficial/indice.json',
  ...[2018, 2019, 2020, 2021, 2023, 2024, 2025, 2026].map((a) => `/data/oficial/${a}.json`),
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ESENCIAL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((n) => Promise.all(n.filter((x) => x !== CACHE).map((x) => caches.delete(x))))
    .then(() => self.clients.claim()));
});

async function redPrimero(pet) {
  const cache = await caches.open(CACHE);
  try {
    const r = await fetch(pet);
    if (r.ok && r.type === 'basic') await cache.put(pet, r.clone());
    return r;
  } catch {
    return (await cache.match(pet, { ignoreSearch: pet.mode === 'navigate' })) || Response.error();
  }
}

// Datos: responde lo guardado y actualiza por detrás, para que una reforma
// legal publicada llegue en la siguiente visita.
async function guardadoYActualiza(e) {
  const cache = await caches.open(CACHE);
  const previo = await cache.match(e.request);
  const nuevo = fetch(e.request).then(async (r) => {
    if (r.ok) await cache.put(e.request, r.clone());
    return r;
  });
  if (!previo) return nuevo.catch(() => Response.error());
  e.waitUntil(nuevo.catch(() => {}));
  return previo;
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  e.respondWith(url.pathname.startsWith('/data/') ? guardadoYActualiza(e) : redPrimero(e.request));
});
