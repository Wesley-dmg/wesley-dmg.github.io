// Service worker : le réseau passe toujours en premier pour les pages (une mise à jour du site se voit tout de suite) ;
// la copie locale ne sert que hors connexion. Les fichiers de /_astro/ ont un nom unique par version : copie d'abord.
const PAGES = 'pages-v1';
const FILES = 'fichiers-v1';
const OFFLINE = '/offline.html';
const LIMITS = { [PAGES]: 40, [FILES]: 120 };

async function store(name, request, response) {
  const cache = await caches.open(name);
  await cache.put(request, response);
  const keys = await cache.keys();
  const extra = keys.filter((key) => new URL(key.url).pathname !== OFFLINE).slice(0, Math.max(0, keys.length - LIMITS[name]));
  await Promise.all(extra.map((key) => cache.delete(key)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.add(OFFLINE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => !(name in LIMITS)).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) event.waitUntil(store(PAGES, request, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(request, { ignoreSearch: true })) ?? caches.match(OFFLINE)),
    );
  } else if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(
      caches.match(request).then((hit) => hit ?? fetch(request).then((response) => {
        if (response.ok) event.waitUntil(store(FILES, request, response.clone()));
        return response;
      })),
    );
  }
});
