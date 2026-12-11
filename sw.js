// Gerado por ferramentas/publicar.mjs. Não edite à mão.
const NUCLEO = 'brasas-nucleo-1e8325507e';
const IMAGENS = 'brasas-imagens-6f5aa9c2d1';
const FONTES = 'brasas-fontes';
const ARQ_NUCLEO = ['./', 'index.html', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-maskable-512.png', 'icones/apple-touch-icon.png'];
const ARQ_IMAGENS = ['imagens/D-01.webp', 'imagens/D-02.webp', 'imagens/D-03.webp', 'imagens/D-04.webp', 'imagens/D-05.webp', 'imagens/D-06.webp', 'imagens/D-07.webp', 'imagens/D-08.webp', 'imagens/D-09.webp', 'imagens/D-10.webp', 'imagens/D-11.webp', 'imagens/D-12.webp', 'imagens/D-13.webp', 'imagens/D-14.webp', 'imagens/D-15.webp', 'imagens/D-16.webp', 'imagens/D-17.webp', 'imagens/D-18.webp', 'imagens/D-19.webp', 'imagens/D-20.webp', 'imagens/I-01.webp', 'imagens/I-02.webp', 'imagens/I-03.webp', 'imagens/I-04.webp', 'imagens/I-05.webp', 'imagens/I-06.webp', 'imagens/I-07.webp', 'imagens/I-08.webp', 'imagens/I-09.webp', 'imagens/I-10.webp', 'imagens/I-11.webp', 'imagens/I-12.webp', 'imagens/I-13.webp', 'imagens/I-14.webp', 'imagens/I-15.webp', 'imagens/I-16.webp', 'imagens/I-17.webp', 'imagens/I-18.webp', 'imagens/I-19.webp', 'imagens/I-20.webp', 'imagens/II-01.webp', 'imagens/II-02.webp', 'imagens/II-03.webp', 'imagens/II-04.webp', 'imagens/II-05.webp', 'imagens/II-06.webp', 'imagens/II-07.webp', 'imagens/II-08.webp', 'imagens/II-09.webp', 'imagens/II-10.webp', 'imagens/II-11.webp', 'imagens/II-12.webp', 'imagens/II-13.webp', 'imagens/II-14.webp', 'imagens/II-15.webp', 'imagens/II-16.webp', 'imagens/II-17.webp', 'imagens/II-18.webp', 'imagens/II-19.webp', 'imagens/II-20.webp', 'imagens/III-01.webp', 'imagens/III-02.webp', 'imagens/III-03.webp', 'imagens/III-04.webp', 'imagens/III-05.webp', 'imagens/III-06.webp', 'imagens/III-07.webp', 'imagens/III-08.webp', 'imagens/III-09.webp', 'imagens/III-10.webp', 'imagens/III-11.webp', 'imagens/III-12.webp', 'imagens/III-13.webp', 'imagens/III-14.webp', 'imagens/III-15.webp', 'imagens/III-16.webp', 'imagens/III-17.webp', 'imagens/III-18.webp', 'imagens/III-19.webp', 'imagens/III-20.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NUCLEO).then(c => c.addAll(ARQ_NUCLEO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('brasas-') && ![NUCLEO, IMAGENS, FONTES].includes(k)) await caches.delete(k);
    await self.clients.claim();
    // as imagens das cartas, em segundo plano, para jogar sem internet
    const c = await caches.open(IMAGENS);
    for (const u of ARQ_IMAGENS) { if (!(await c.match(u))) { try { await c.add(u); } catch (err) {} } }
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
      // página: rede primeiro (atualizações), aparelho sem internet
      e.respondWith(fetch(req).then(r => { if (r.ok) { const copia = r.clone(); caches.open(NUCLEO).then(c => c.put('index.html', copia)); } return r; })
        .catch(() => caches.match('index.html', { cacheName: NUCLEO }).then(r => r || caches.match('./'))));
      return;
    }
    if (url.pathname.includes('/imagens/')) {
      e.respondWith(caches.open(IMAGENS).then(c => c.match(req).then(r => r || fetch(req).then(n => { if (n.ok) c.put(req, n.clone()); return n; }))));
      return;
    }
    if (url.pathname.includes('/audio/')) return; // músicas: só pela rede
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // fontes: usa a guardada e atualiza por trás
    e.respondWith(caches.open(FONTES).then(c => c.match(req).then(r => {
      const rede = fetch(req).then(n => { if (n.ok || n.type === 'opaque') c.put(req, n.clone()); return n; }).catch(() => r);
      return r || rede;
    })));
  }
});
