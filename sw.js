// Offline support: cache the game shell, serve cache-first, refresh in the background.
const CACHE = 'merge-quest-v17';
const ART = ['./art/bg/cloud1.webp', './art/bg/cloud2.webp', './art/bg/cloud3.webp', './art/bg/cloud4.webp', './art/bg/cloud5.webp', './art/bg/cloud6.webp', './art/bg/cloud7.webp', './art/bg/deco1.webp', './art/bg/deco10.webp', './art/bg/deco11.webp', './art/bg/deco12.webp', './art/bg/deco13.webp', './art/bg/deco14.webp', './art/bg/deco15.webp', './art/bg/deco16.webp', './art/bg/deco2.webp', './art/bg/deco3.webp', './art/bg/deco4.webp', './art/bg/deco5.webp', './art/bg/deco6.webp', './art/bg/deco7.webp', './art/bg/deco8.webp', './art/bg/deco9.webp', './art/bg/hills.webp', './art/bg/island-castle.webp', './art/bg/island-far.webp', './art/bg/island-tower.webp', './art/bg/map-basics.webp', './art/bg/map-frost.webp', './art/bg/map-quarry.webp', './art/bg/sky.webp', './art/bg/tex-candy.webp', './art/bg/tex-classic.webp', './art/bg/tex-forest.webp', './art/bg/tex-frost.webp', './art/bg/tex-neon.webp', './art/bg/tex-ocean.webp', './art/bg/tex-quarry.webp', './art/bg/tex-royal.webp', './art/bg/tex-sunset.webp', './art/bg/tree1.webp', './art/bg/tree2.webp', './art/bg/tree3.webp', './art/bg/tree4.webp', './art/bg/tree5.webp', './art/bg/tree6.webp', './art/bg/world-basics.webp', './art/bg/world-frost.webp', './art/bg/world-quarry.webp'];
const FILES = ['./', './index.html', './fonts/fredoka.woff2', './fonts/lilita-one.woff2', './music/home.mp3', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'].concat(ART);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request)
        .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(() => cached);
      return cached || network;
    })
  );
});
