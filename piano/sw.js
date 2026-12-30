// Primero la red; sin conexión, lo último guardado.
const C = 'piano-1', F = ['./', 'style.css', 'icon-192.png', 'comprobar/', ...['glyphs', 'score', 'songs', 'lessons', 'midifile', 'audio', 'input', 'stage', 'app'].map(x => `js/${x}.js`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('piano-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
