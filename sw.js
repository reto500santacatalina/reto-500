const CACHE_NAME = 'reto500-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './data/matematicas.js',
  './data/lectura.js',
  './data/sociales.js',
  './data/ciencias.js',
  './data/ingles.js',
  './data/preguntas.js',
  './js/db-offline.js',
  './js/simulacro.js',
  './js/reportes.js',
  './js/pdf-icfes.js',
  './js/sync.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.url.includes('supabase.co')) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
