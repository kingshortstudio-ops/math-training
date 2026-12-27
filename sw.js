const CACHE='math-training-v3';
const PAGES=['./','index.html','math.html','english.html','chemistry.html','physics.html','space.html','manifest.webmanifest','logo.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PAGES)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{});
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true})));
});
