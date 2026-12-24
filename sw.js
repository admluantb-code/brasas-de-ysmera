// Atualizado com a versão de teste (campos, versos, músicas por tela).
const NUCLEO = 'brasas-nucleo-4070027c95';
const IMAGENS = 'brasas-imagens-v4';
const FONTES = 'brasas-fontes';
const ARQ_NUCLEO = ['./', 'index.html', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-maskable-512.png', 'icones/apple-touch-icon.png', 'icones/favicon.svg', 'icones/favicon-32.png', 'js/peerjs.min.js'];
const ARQ_MINIS = ['imagens/mini/D-01.webp', 'imagens/mini/D-02.webp', 'imagens/mini/D-03.webp', 'imagens/mini/D-04.webp', 'imagens/mini/D-05.webp', 'imagens/mini/D-06.webp', 'imagens/mini/D-07.webp', 'imagens/mini/D-08.webp', 'imagens/mini/D-09.webp', 'imagens/mini/D-10.webp', 'imagens/mini/D-11.webp', 'imagens/mini/D-12.webp', 'imagens/mini/D-13.webp', 'imagens/mini/D-14.webp', 'imagens/mini/D-15.webp', 'imagens/mini/D-16.webp', 'imagens/mini/D-17.webp', 'imagens/mini/D-18.webp', 'imagens/mini/D-19.webp', 'imagens/mini/D-20.webp', 'imagens/mini/DM-01.webp', 'imagens/mini/I-01.webp', 'imagens/mini/I-02.webp', 'imagens/mini/I-03.webp', 'imagens/mini/I-04.webp', 'imagens/mini/I-05.webp', 'imagens/mini/I-06.webp', 'imagens/mini/I-07.webp', 'imagens/mini/I-08.webp', 'imagens/mini/I-09.webp', 'imagens/mini/I-10.webp', 'imagens/mini/I-11.webp', 'imagens/mini/I-12.webp', 'imagens/mini/I-13.webp', 'imagens/mini/I-14.webp', 'imagens/mini/I-15.webp', 'imagens/mini/I-16.webp', 'imagens/mini/I-17.webp', 'imagens/mini/I-18.webp', 'imagens/mini/I-19.webp', 'imagens/mini/I-20.webp', 'imagens/mini/I-21.webp', 'imagens/mini/I-22.webp', 'imagens/mini/I-23.webp', 'imagens/mini/I-24.webp', 'imagens/mini/I-25.webp', 'imagens/mini/I-26.webp', 'imagens/mini/I-27.webp', 'imagens/mini/I-28.webp', 'imagens/mini/I-29.webp', 'imagens/mini/I-30.webp', 'imagens/mini/I-31.webp', 'imagens/mini/I-32.webp', 'imagens/mini/I-33.webp', 'imagens/mini/II-01.webp', 'imagens/mini/II-02.webp', 'imagens/mini/II-03.webp', 'imagens/mini/II-04.webp', 'imagens/mini/II-05.webp', 'imagens/mini/II-06.webp', 'imagens/mini/II-07.webp', 'imagens/mini/II-08.webp', 'imagens/mini/II-09.webp', 'imagens/mini/II-10.webp', 'imagens/mini/II-11.webp', 'imagens/mini/II-12.webp', 'imagens/mini/II-13.webp', 'imagens/mini/II-14.webp', 'imagens/mini/II-15.webp', 'imagens/mini/II-16.webp', 'imagens/mini/II-17.webp', 'imagens/mini/II-18.webp', 'imagens/mini/II-19.webp', 'imagens/mini/II-20.webp', 'imagens/mini/II-21.webp', 'imagens/mini/II-22.webp', 'imagens/mini/II-23.webp', 'imagens/mini/II-24.webp', 'imagens/mini/II-25.webp', 'imagens/mini/II-26.webp', 'imagens/mini/II-27.webp', 'imagens/mini/II-28.webp', 'imagens/mini/II-29.webp', 'imagens/mini/II-30.webp', 'imagens/mini/II-31.webp', 'imagens/mini/II-32.webp', 'imagens/mini/II-33.webp', 'imagens/mini/III-01.webp', 'imagens/mini/III-02.webp', 'imagens/mini/III-03.webp', 'imagens/mini/III-04.webp', 'imagens/mini/III-05.webp', 'imagens/mini/III-06.webp', 'imagens/mini/III-07.webp', 'imagens/mini/III-08.webp', 'imagens/mini/III-09.webp', 'imagens/mini/III-10.webp', 'imagens/mini/III-11.webp', 'imagens/mini/III-12.webp', 'imagens/mini/III-13.webp', 'imagens/mini/III-14.webp', 'imagens/mini/III-15.webp', 'imagens/mini/III-16.webp', 'imagens/mini/III-17.webp', 'imagens/mini/III-18.webp', 'imagens/mini/III-19.webp', 'imagens/mini/III-20.webp', 'imagens/mini/III-21.webp', 'imagens/mini/III-22.webp', 'imagens/mini/III-23.webp', 'imagens/mini/III-24.webp', 'imagens/mini/III-25.webp', 'imagens/mini/III-26.webp', 'imagens/mini/III-27.webp', 'imagens/mini/III-28.webp', 'imagens/mini/III-29.webp', 'imagens/mini/III-30.webp', 'imagens/mini/III-31.webp', 'imagens/mini/III-32.webp', 'imagens/mini/III-33.webp', 'imagens/mini/III-34.webp', 'imagens/mini/IV-01.webp', 'imagens/mini/IV-02.webp', 'imagens/mini/IV-03.webp', 'imagens/mini/IV-04.webp', 'imagens/mini/IV-05.webp', 'imagens/mini/IV-06.webp', 'imagens/mini/IV-07.webp', 'imagens/mini/IV-08.webp', 'imagens/mini/IV-09.webp', 'imagens/mini/IV-10.webp', 'imagens/mini/IV-11.webp', 'imagens/mini/IV-12.webp', 'imagens/mini/IV-13.webp', 'imagens/mini/IV-14.webp', 'imagens/mini/IV-15.webp', 'imagens/mini/IV-16.webp', 'imagens/mini/IV-17.webp', 'imagens/mini/IV-18.webp', 'imagens/mini/IV-19.webp', 'imagens/mini/IV-20.webp', 'imagens/mini/V-01.webp', 'imagens/mini/V-02.webp', 'imagens/mini/V-03.webp', 'imagens/mini/V-04.webp', 'imagens/mini/V-05.webp', 'imagens/mini/V-06.webp', 'imagens/mini/V-07.webp', 'imagens/mini/V-08.webp', 'imagens/mini/V-09.webp', 'imagens/mini/V-10.webp', 'imagens/mini/V-11.webp', 'imagens/mini/V-12.webp', 'imagens/mini/V-13.webp', 'imagens/mini/V-14.webp', 'imagens/mini/V-15.webp', 'imagens/mini/V-16.webp', 'imagens/mini/V-17.webp', 'imagens/mini/V-18.webp', 'imagens/mini/V-19.webp', 'imagens/mini/V-20.webp', 'imagens/mini/VI-01.webp', 'imagens/mini/VI-02.webp', 'imagens/mini/VI-03.webp', 'imagens/mini/VI-04.webp', 'imagens/mini/VI-05.webp', 'imagens/mini/VI-06.webp', 'imagens/mini/VI-07.webp', 'imagens/mini/VI-08.webp', 'imagens/mini/VI-09.webp', 'imagens/mini/VI-10.webp', 'imagens/mini/VI-11.webp', 'imagens/mini/VI-12.webp', 'imagens/mini/VI-13.webp', 'imagens/mini/VI-14.webp', 'imagens/mini/VI-15.webp', 'imagens/mini/VI-16.webp', 'imagens/mini/VI-17.webp', 'imagens/mini/VI-18.webp', 'imagens/mini/VI-19.webp', 'imagens/mini/VI-20.webp', 'imagens/mini/VII-01.webp', 'imagens/mini/VII-02.webp', 'imagens/mini/VII-03.webp', 'imagens/mini/VII-04.webp', 'imagens/mini/VII-05.webp', 'imagens/mini/VII-06.webp', 'imagens/mini/VII-07.webp', 'imagens/mini/VII-08.webp', 'imagens/mini/VII-09.webp', 'imagens/mini/VII-10.webp', 'imagens/mini/VII-11.webp', 'imagens/mini/VII-12.webp', 'imagens/mini/VII-13.webp', 'imagens/mini/VII-14.webp', 'imagens/mini/VII-15.webp', 'imagens/mini/VII-16.webp', 'imagens/mini/VII-17.webp', 'imagens/mini/VII-18.webp', 'imagens/mini/VII-19.webp', 'imagens/mini/VII-20.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NUCLEO).then(c => c.addAll(ARQ_NUCLEO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('brasas-') && ![NUCLEO, IMAGENS, FONTES].includes(k)) await caches.delete(k);
    await self.clients.claim();
    // as miniaturas das cartas, em segundo plano, para jogar sem internet
    const c = await caches.open(IMAGENS);
    for (const u of ARQ_MINIS) { if (!(await c.match(u))) { try { await c.add(u); } catch (err) {} } }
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
      // guardada primeiro; senão, rede (e guarda); sem internet, a miniatura no lugar da grande
      const mini = url.pathname.includes('/imagens/mini/') ? null : url.pathname.replace('/imagens/', '/imagens/mini/');
      e.respondWith(caches.open(IMAGENS).then(c => c.match(req).then(r => r || fetch(req).then(n => { if (n.ok) c.put(req, n.clone()); return n; })
        .catch(() => (mini ? c.match(mini) : undefined).then(m => m || Response.error())))));
      return;
    }
    if (/\/(audio|video)\//.test(url.pathname)) return; // músicas e trailer: só pela rede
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
