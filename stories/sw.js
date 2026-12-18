// 小故事卡 service worker
// 新增故事卡時：把新檔案加進 ASSETS，並把 CACHE 版本號 +1。
const CACHE = 'stories-v25-english-pause';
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
  './map-lies.html',
  './mariana-trench.html',
  './green-sahara.html',
  './kuroshio.html',
  './date-line.html',
  './spinning-earth.html',
  './fraction-pizza.html',
  './symmetry.html',
  './first-aid.html',
  './winter-solstice.html',
  './fraction-audio/frac-1-2.mp3',
  './fraction-audio/frac-1-3.mp3',
  './fraction-audio/frac-1-4.mp3',
  './fraction-audio/frac-1-6.mp3',
  './fraction-audio/frac-1-8.mp3',
  './fraction-audio/frac-2-3.mp3',
  './fraction-audio/frac-2-4.mp3',
  './fraction-audio/frac-2-6.mp3',
  './fraction-audio/frac-2-8.mp3',
  './fraction-audio/frac-3-4.mp3',
  './fraction-audio/frac-3-6.mp3',
  './fraction-audio/frac-3-8.mp3',
  './fraction-audio/frac-4-6.mp3',
  './fraction-audio/frac-4-8.mp3',
  './fraction-audio/frac-5-6.mp3',
  './fraction-audio/frac-5-8.mp3',
  './fraction-audio/frac-6-8.mp3',
  './fraction-audio/frac-7-8.mp3',
  './fraction-audio/none.mp3',
  './fraction-audio/whole.mp3',
  './space-baby.html',
  './watercolor.html',
  './buoyancy.html',
  './lychee-express.html',
  './gut-postman.html',
  './rainbow-stone.html',
  './taiwan-market-400.html',
  './bubble-lizard.html',
  './yogurt-workers.html',
  './undersea-mountains.html',
  './cat-teeth.html',
  './rubiks-kid.html',
  './onion-tears.html',
  './juice-planets.html',
  './moldy-orange.html',
  './biofilm-city.html',
  './gem-cutting.html',
  './fairy-ring.html',
  './blacksmith.html',
  './maze-math.html',
  './dino-fossil.html',
  './slime-science.html',
  './pink-animals.html',
  './longboard.html',
  './cute-craft.html',
  './splatoon-ink.html',
  './binary-code.html',
  './ai-learns.html',
  './roman-empire.html',
  './prime-numbers.html',
  './minecraft-redstone.html',
  './drink-mixing.html',
  './greek-myth.html',
  './volcano.html',
  './bee-dance.html',
  './moon-phases.html',
  './bridge.html',
  './sound-waves.html',
  './seed-travel.html',
  './shadow-clock.html',
  './dino-fossil-audio/ch1.mp3',
  './dino-fossil-audio/ch2.mp3',
  './dino-fossil-audio/ch3.mp3',
  './dino-fossil-audio/ch4.mp3',
  './dino-fossil-audio/ch5.mp3',
  './dino-fossil-audio/ch6.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("stories-") && k !== CACHE).map((k) => caches.delete(k))))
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
