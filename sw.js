// Offline support: cache the game shell, serve cache-first, refresh in the background.
const CACHE = 'merge-quest-v25';
const ART = ['./art/bg/cloud1.webp', './art/bg/cloud2.webp', './art/bg/cloud3.webp', './art/bg/cloud4.webp', './art/bg/cloud5.webp', './art/bg/cloud6.webp', './art/bg/cloud7.webp', './art/bg/deco1.webp', './art/bg/deco10.webp', './art/bg/deco11.webp', './art/bg/deco12.webp', './art/bg/deco13.webp', './art/bg/deco14.webp', './art/bg/deco15.webp', './art/bg/deco16.webp', './art/bg/deco2.webp', './art/bg/deco3.webp', './art/bg/deco4.webp', './art/bg/deco5.webp', './art/bg/deco6.webp', './art/bg/deco7.webp', './art/bg/deco8.webp', './art/bg/deco9.webp', './art/bg/hills.webp', './art/bg/island-castle.webp', './art/bg/island-far.webp', './art/bg/island-tower.webp', './art/bg/map-basics.webp', './art/bg/map-frost.webp', './art/bg/map-quarry.webp', './art/bg/sky.webp', './art/bg/tex-candy.webp', './art/bg/tex-classic.webp', './art/bg/tex-forest.webp', './art/bg/tex-frost.webp', './art/bg/tex-neon.webp', './art/bg/tex-ocean.webp', './art/bg/tex-quarry.webp', './art/bg/tex-royal.webp', './art/bg/tex-sunset.webp', './art/bg/tree1.webp', './art/bg/tree2.webp', './art/bg/tree3.webp', './art/bg/tree4.webp', './art/bg/tree5.webp', './art/bg/tree6.webp', './art/bg/world-basics.webp', './art/bg/world-frost.webp', './art/bg/world-quarry.webp', './art/chars/eight-base.webp', './art/chars/eight-blink.webp', './art/chars/eight-charge.webp', './art/chars/eight-glow.webp', './art/chars/eight-power-up.webp', './art/chars/eight-squint.webp', './art/chars/eight-squish.webp', './art/chars/four-base.webp', './art/chars/four-dozing.webp', './art/chars/four-floating-z.webp', './art/chars/four-slow-blink.webp', './art/chars/four-squish.webp', './art/chars/four-startled-awake.webp', './art/chars/four-yawn.webp', './art/chars/purple-arms-down.webp', './art/chars/purple-base.webp', './art/chars/purple-blink.webp', './art/chars/purple-jump.webp', './art/chars/purple-landing.webp', './art/chars/purple-sparkles.webp', './art/chars/purple-squish.webp', './art/chars/purple-wink.webp', './art/chars/two-base.webp', './art/chars/two-blink.webp', './art/chars/two-head-tilt.webp', './art/chars/two-hop.webp', './art/chars/two-look-left.webp', './art/chars/two-look-right.webp', './art/chars/two-look-up.webp', './art/chars/two-squish.webp', './art/icons/ad-reward.webp', './art/icons/back.webp', './art/icons/check.webp', './art/icons/chest-open.webp', './art/icons/chest.webp', './art/icons/close.webp', './art/icons/coin.webp', './art/icons/coins-1.webp', './art/icons/coins-2.webp', './art/icons/coins-3.webp', './art/icons/coins-4.webp', './art/icons/coins-5.webp', './art/icons/combo.webp', './art/icons/daily.webp', './art/icons/faces.webp', './art/icons/fx-bubbles.webp', './art/icons/fx-confetti.webp', './art/icons/fx-hearts.webp', './art/icons/fx-stars.webp', './art/icons/gear.webp', './art/icons/gift.webp', './art/icons/goal.webp', './art/icons/grad.webp', './art/icons/hammer.webp', './art/icons/hard.webp', './art/icons/heater.webp', './art/icons/help.webp', './art/icons/home.webp', './art/icons/ice.webp', './art/icons/infinity.webp', './art/icons/lock.webp', './art/icons/map.webp', './art/icons/medal.webp', './art/icons/motion.webp', './art/icons/music.webp', './art/icons/no-ads.webp', './art/icons/no.webp', './art/icons/play.webp', './art/icons/plus.webp', './art/icons/question.webp', './art/icons/restart.webp', './art/icons/scores.webp', './art/icons/shop.webp', './art/icons/shots.webp', './art/icons/skins.webp', './art/icons/snow.webp', './art/icons/sound-off.webp', './art/icons/sound.webp', './art/icons/star-empty.webp', './art/icons/star.webp', './art/icons/stone.webp', './art/icons/streak.webp', './art/icons/super-hard.webp', './art/icons/swap.webp', './art/icons/switch.webp', './art/icons/tap.webp', './art/icons/trail-comet.webp', './art/icons/trail-rainbow.webp', './art/icons/trail-sparkle.webp', './art/icons/trophy.webp', './art/icons/undo.webp', './art/icons/vip.webp', './art/icons/wild.webp'];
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
