// Service worker "Couple Goals": funciona offline.
// Estratégia: mostra logo a cópia guardada e atualiza em segundo plano (stale-while-revalidate).
const CACHE = 'couple-goals-v11';
const ARQUIVOS = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './firebase-config.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Cada ficheiro é guardado à parte: se um falhar, os restantes continuam a ser guardados.
    await Promise.allSettled(ARQUIVOS.map(async (url) => {
      const abs = new URL(url, self.registration.scope).href;
      const mesmaOrigem = abs.startsWith(self.registration.scope);
      const r = await fetch(abs, { mode: mesmaOrigem ? 'same-origin' : 'no-cors' });
      if (r.ok || r.type === 'opaque') await cache.put(abs, r);
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const chaves = await caches.keys();
    await Promise.all(chaves.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return; // pedidos ao Firestore passam direto e o SDK trata do cache
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const emCache = await cache.match(req);
    const rede = fetch(req)
      .then((r) => {
        if (r.ok || r.type === 'opaque') cache.put(req, r.clone()).catch(() => {});
        return r;
      })
      .catch(() => null);

    if (emCache) {
      e.waitUntil(rede); // atualiza a cópia para a próxima abertura
      return emCache;
    }
    const r = await rede;
    return r || new Response('Sem ligação e sem cópia guardada.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  })());
});
