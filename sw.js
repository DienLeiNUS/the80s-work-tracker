const CACHE = 'the80s-tracker-v3.1-merged-heading-fix';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('the80s-tracker-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));});
self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin || !event.request.url.startsWith(self.registration.scope)) return;
 if (new URL(event.request.url).pathname.endsWith('/schedule.json')) {event.respondWith(fetch(event.request,{cache:'no-store'}));return;}
 if (event.request.mode === 'navigate') {
  event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(!response.ok)throw Error('Navigation failed');return response;}).catch(() => caches.match('./index.html'))); return;
 }
 event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
