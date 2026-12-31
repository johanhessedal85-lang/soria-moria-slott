// Henter alltid nyeste utgave når det er nett, og bruker forrige utgave uten nett.
const LAGER = 'soria-moria';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('versjon.txt')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(svar => {
    if (svar.ok) { const kopi = svar.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(u.pathname, kopi))); }
    return svar;
  }).catch(async () => (await caches.match(u.pathname)) || Response.error()));
});
