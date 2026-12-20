// Service worker "Couple Goals": funciona offline.
// Núcleo da app (index, app.js, app.css): rede primeiro, cópia guardada se não houver ligação.
// Restantes ficheiros da própria app: mostra logo a cópia guardada e atualiza em segundo plano.
// Pedidos a outras origens (Firebase, fontes): só usam a cópia guardada, nunca são novamente guardados.
const CACHE = 'couple-goals-v28';
const ARQUIVOS = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './manifest.json',
  './icons/icon-192-v2.png',
  './icons/icon-512-v2.png',
  './icons/icon-512-maskable-v2.png',
  './icons/apple-touch-icon-v2.png',
  './img/avatar-joao.png',
  './img/avatar-daniela.png',
  './fonts/beth-ellen-latin-400-normal.woff2',
  './fonts/fraunces-latin-300-normal.woff2',
  './fonts/fraunces-latin-600-normal.woff2',
  './fonts/fraunces-latin-700-normal.woff2',
  './fonts/dm-serif-display-latin-400-normal.woff2',
];

const SEM_LIGACAO = () => new Response('Sem ligação e sem cópia guardada.', {
  status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
});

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

// Núcleo da app: tenta a rede primeiro e atualiza a cópia; sem ligação, usa a cópia guardada.
async function nucleoRedePrimeiro(req) {
  const cache = await caches.open(CACHE);
  try {
    const r = await fetch(req);
    if (r.ok) cache.put(req, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    const guardado = await cache.match(req, { ignoreSearch: true });
    if (guardado) return guardado;
    if (req.mode === 'navigate') {
      const inicio = await cache.match(new URL('./index.html', self.registration.scope).href);
      if (inicio) return inicio;
    }
    return SEM_LIGACAO();
  }
}

// Restantes ficheiros da app: mostra a cópia guardada e atualiza em segundo plano.
async function mesmaOrigemSWR(e, req) {
  const cache = await caches.open(CACHE);
  const emCache = await cache.match(req);
  const rede = fetch(req)
    .then((r) => {
      if (r.ok) cache.put(req, r.clone()).catch(() => {});
      return r;
    })
    .catch(() => null);

  if (emCache) {
    e.waitUntil(rede);
    return emCache;
  }
  const r = await rede;
  return r || SEM_LIGACAO();
}

// Outras origens: só se usa o que já estiver guardado; nunca se guarda nada novo.
async function outraOrigem(req) {
  const guardado = await caches.match(req);
  if (guardado) return guardado;
  try {
    return await fetch(req);
  } catch (err) {
    return SEM_LIGACAO();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return; // pedidos ao Firestore passam direto e o SDK trata do cache

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    e.respondWith(outraOrigem(req));
    return;
  }

  const caminho = url.pathname;
  // Pedidos à API (dados, perfis, chat) vão sempre à rede e nunca ficam guardados aqui:
  // assim cada leitura traz o estado atual e nada de uma sessão fica na cópia do telemóvel.
  if (caminho.startsWith('/api/')) return;
  const nucleo = req.mode === 'navigate'
    || caminho.endsWith('/')
    || /\/(index\.html|app\.js|app\.css)$/.test(caminho);

  if (nucleo) {
    e.respondWith(nucleoRedePrimeiro(req));
  } else {
    e.respondWith(mesmaOrigemSWR(e, req));
  }
});

// Ao tocar num aviso de mensagem, abre (ou traz para a frente) a app.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const janelas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (janelas.length) return janelas[0].focus();
    return self.clients.openWindow('./');
  })());
});
