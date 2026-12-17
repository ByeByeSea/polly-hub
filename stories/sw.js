// 小故事卡 service worker
// 新增故事卡時：把新檔案加進 ASSETS，並把 CACHE 版本號 +1。
const CACHE = 'stories-v11';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './hope-diamond.html',
  './christmas-truce.html',
  './meshtastic.html',
  './physiological-sigh.html',
  './ai-detective.html',
  './sperm-whale-sleep.html',
  './magnet-fire.html',
  './solar-glass.html',
  './water-from-air.html',
  './alishan-train.html',
  './gold-museum.html',
  './origami-space.html',
  './crab-molting.html',
  './robot-hand.html',
  './secret-exchange.html',
  './egypt-pyramid.html',
  './moomin-museum.html',
  './brain-muscle.html',
  './bird-name.html',
  './rubber-ducks.html',
  './squirrel-forest.html',
  './sneeze.html',
  './voice-game.html',
  './good-questions.html',
  './exponential.html',
  './magic-e.html',
  './silent-letters.html',
  './word-travelers.html',
  './orange-color.html',
  './map-lies.html',
  './mariana-trench.html',
  './green-sahara.html',
  './kuroshio.html',
  './date-line.html',
  './spinning-earth.html',
  './order-food.html',
  './introduce-myself.html',
  './fraction-pizza.html',
  './symmetry.html',
  './first-aid.html',
  './leos-day-english.html',
  './leos-day-audio/b_bath.mp3',
  './leos-day-audio/b_brush.mp3',
  './leos-day-audio/b_eat.mp3',
  './leos-day-audio/b_help.mp3',
  './leos-day-audio/b_play.mp3',
  './leos-day-audio/b_read.mp3',
  './leos-day-audio/b_sleep.mp3',
  './leos-day-audio/b_wake.mp3',
  './leos-day-audio/chant.mp3',
  './leos-day-audio/p_bath.mp3',
  './leos-day-audio/p_brush.mp3',
  './leos-day-audio/p_eat.mp3',
  './leos-day-audio/p_help.mp3',
  './leos-day-audio/p_play.mp3',
  './leos-day-audio/p_read.mp3',
  './leos-day-audio/p_sleep.mp3',
  './leos-day-audio/p_wake.mp3',
  './leos-day-audio/s1.mp3',
  './leos-day-audio/s10.mp3',
  './leos-day-audio/s2.mp3',
  './leos-day-audio/s3.mp3',
  './leos-day-audio/s4.mp3',
  './leos-day-audio/s5.mp3',
  './leos-day-audio/s6.mp3',
  './leos-day-audio/s7.mp3',
  './leos-day-audio/s8.mp3',
  './leos-day-audio/s9.mp3',
  './leos-day-audio/w_bath.mp3',
  './leos-day-audio/w_brush.mp3',
  './leos-day-audio/w_eat.mp3',
  './leos-day-audio/w_help.mp3',
  './leos-day-audio/w_play.mp3',
  './leos-day-audio/w_read.mp3',
  './leos-day-audio/w_sleep.mp3',
  './leos-day-audio/w_wake.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
