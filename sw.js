// keeps what was already opened, so the app also starts without a connection
const V = 'app-24fa536d04', M = 'media1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('app-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || r.headers.has('range')) return; const here = u.origin === location.origin, p = u.pathname; if (/\/v\/.*\.bin$/.test(p)) return; // the voice worker keeps its own files
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || (here && /\/[abcpov]\/[^/]+$/.test(p))) return e.respondWith(caches.open(M).then(async c => await c.match(r) || fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x })));
  if (here) e.respondWith(caches.open(V).then(c => fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x }).catch(async er => { const x = await c.match(r, { ignoreSearch: true }); if (x) return x; throw er })))
});
