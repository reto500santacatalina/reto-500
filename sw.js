const CACHE_NAME = 'reto500-v4';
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
  './js/sync.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
