/* NailFlow service worker: cache do app para uso offline. Mude VERSION ao publicar atualizações. */
const VERSION = 'nailflow-completo-v2.0.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './fonts/Display-400-normal.woff', './fonts/Display-400-italic.woff', './fonts/Body-400-normal.woff', './fonts/Body-700-normal.woff'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r && r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
