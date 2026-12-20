// Fa partire l'app anche senza rete: prova prima la rete, se manca usa la copia salvata.
const CACHE = 'bilancio-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const ok = e.request.method === 'GET' && (u.origin === location.origin || u.href.startsWith('https://www.gstatic.com/firebasejs/'));
  if (!ok) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
