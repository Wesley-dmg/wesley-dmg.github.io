// Service worker. Pages : réseau d'abord (une mise à jour se voit tout de suite), copie locale hors connexion ou si le réseau
// ne répond pas en 4 s. Fichiers de /_astro/ : nom unique par version, donc copie d'abord.
// Les pages de la langue du visiteur sont copiées d'avance (liste /hors-ligne-<langue>.json, écrite au build).
// Un message écrit hors connexion attend dans « envoi-v1 » et part au retour du réseau (voir OfflineSync.astro).
const PAGES = 'pages-v1';
const FILES = 'fichiers-v1';
const OUTBOX = 'envoi-v1';
const OFFLINE = '/offline.html';
const LIMITS = { [PAGES]: 200, [FILES]: 400 };
const PATIENCE = 4000;

async function store(name, key, response) {
  const cache = await caches.open(name);
  await cache.put(key, response);
  const keys = await cache.keys();
  const extra = keys.filter((item) => new URL(item.url).pathname !== OFFLINE).slice(0, Math.max(0, keys.length - LIMITS[name]));
  await Promise.all(extra.map((item) => cache.delete(item)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.add(OFFLINE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => !(name in LIMITS) && name !== OUTBOX).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

async function openPage(network, path) {
  const saved = await caches.match(path, { cacheName: PAGES });
  if (!saved) return network.catch(() => caches.match(OFFLINE));
  return Promise.race([network.catch(() => saved), new Promise((done) => setTimeout(done, PATIENCE, saved))]);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    let copy;
    const network = fetch(request).then((response) => {
      if (response.ok) copy = response.clone();
      return response;
    });
    event.waitUntil(network.then(() => copy && store(PAGES, url.pathname, copy)).catch(() => {}));
    event.respondWith(openPage(network, url.pathname));
  } else if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(
      caches.match(request).then((hit) => hit ?? fetch(request).then((response) => {
        if (response.ok) event.waitUntil(store(FILES, request, response.clone()));
        return response;
      })),
    );
  }
});

/** Copie d'avance les pages et les fichiers de la liste ; seuls ceux qui ont changé sont téléchargés. */
async function prepare(lang) {
  const response = await fetch(`/hors-ligne-${lang}.json`, { cache: 'no-cache' });
  if (!response.ok) return;
  const list = await response.json();
  const pages = await caches.open(PAGES);
  const files = await caches.open(FILES);
  const jobs = [
    ...list.files.map((path) => async () => { if (!(await files.match(path))) await files.add(path); }),
    ...Object.entries(list.pages).map(([path, mark]) => async () => {
      if ((await pages.match(path))?.headers.get('x-version') === mark) return;
      const page = await fetch(path, { cache: 'no-cache' });
      if (!page.ok) return;
      const headers = new Headers(page.headers);
      headers.set('x-version', mark);
      await store(PAGES, path, new Response(await page.blob(), { headers }));
    }),
  ];
  const worker = async () => { while (jobs.length) await jobs.shift()().catch(() => {}); };
  await Promise.all([worker(), worker(), worker()]);
}

async function tell(message) {
  for (const client of await self.clients.matchAll({ includeUncontrolled: true })) client.postMessage(message);
}

let sending = null;
/** Envoie les messages en attente. Un seul envoi à la fois, pour ne jamais envoyer deux fois le même. */
function send() {
  sending ??= (async () => {
    const outbox = await caches.open(OUTBOX);
    for (const key of await outbox.keys()) {
      const item = await (await outbox.match(key)).json();
      if (item.refused) continue;
      const body = new FormData();
      item.fields.forEach(([name, value]) => body.append(name, value));
      const response = await fetch(item.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
      if (response.ok) {
        await outbox.delete(key);
        await tell('envoye');
      } else if (response.status < 500 && response.status !== 429) {
        // Le service demande une vérification humaine : le visiteur confirmera depuis le formulaire.
        await outbox.put(key, new Response(JSON.stringify({ ...item, refused: true })));
        await tell('a-confirmer');
      } else throw new Error(`envoi : ${response.status}`);
    }
  })().finally(() => { sending = null; });
  return sending;
}

self.addEventListener('sync', (event) => { if (event.tag === 'envoi') event.waitUntil(send()); });
self.addEventListener('message', (event) => {
  if (event.data?.type === 'envoyer') event.waitUntil(send().catch(() => {}));
  if (event.data?.type === 'preparer' && /^(fr|en)$/.test(event.data.lang)) event.waitUntil(prepare(event.data.lang).catch(() => {}));
});
