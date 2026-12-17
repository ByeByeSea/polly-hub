// 小故事卡 service worker
// 新增故事卡時：把新檔案加進 ASSETS，並把 CACHE 版本號 +1。
const CACHE = 'stories-v15';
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
  './words-audio/africa.mp3',
  './words-audio/axis.mp3',
  './words-audio/butterfly.mp3',
  './words-audio/compass.mp3',
  './words-audio/current.mp3',
  './words-audio/dark.mp3',
  './words-audio/deep.mp3',
  './words-audio/different.mp3',
  './words-audio/earth.mp3',
  './words-audio/equator.mp3',
  './words-audio/explore.mp3',
  './words-audio/flying-fish.mp3',
  './words-audio/fold.mp3',
  './words-audio/greenland.mp3',
  './words-audio/half.mp3',
  './words-audio/island.mp3',
  './words-audio/latitude.mp3',
  './words-audio/map-projection.mp3',
  './words-audio/mirror.mp3',
  './words-audio/north.mp3',
  './words-audio/pacific-ocean.mp3',
  './words-audio/pressure.mp3',
  './words-audio/rotation.mp3',
  './words-audio/same.mp3',
  './words-audio/snowflake.mp3',
  './words-audio/submersible.mp3',
  './words-audio/sunrise.mp3',
  './words-audio/sunset.mp3',
  './words-audio/symmetry.mp3',
  './words-audio/trench.mp3',
  './words-audio/tuna.mp3',
  './words-audio/warm.mp3',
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
  './intro-audio/age-10.mp3',
  './intro-audio/age-11.mp3',
  './intro-audio/age-12.mp3',
  './intro-audio/age-13.mp3',
  './intro-audio/age-6.mp3',
  './intro-audio/age-7.mp3',
  './intro-audio/age-8.mp3',
  './intro-audio/age-9.mp3',
  './intro-audio/end.mp3',
  './intro-audio/from-australia.mp3',
  './intro-audio/from-canada.mp3',
  './intro-audio/from-japan.mp3',
  './intro-audio/from-taiwan.mp3',
  './intro-audio/like-dinosaurs.mp3',
  './intro-audio/like-drawing.mp3',
  './intro-audio/like-ice-cream.mp3',
  './intro-audio/like-music.mp3',
  './intro-audio/like-reading.mp3',
  './intro-audio/like-robots.mp3',
  './intro-audio/like-skateboarding.mp3',
  './intro-audio/like-soccer.mp3',
  './intro-audio/name-ava.mp3',
  './intro-audio/name-custom.mp3',
  './intro-audio/name-emma.mp3',
  './intro-audio/name-leo.mp3',
  './intro-audio/name-liam.mp3',
  './intro-audio/name-mia.mp3',
  './intro-audio/name-noah.mp3',
  './order-food-audio/say_cake.mp3',
  './order-food-audio/say_hamburger.mp3',
  './order-food-audio/say_juice.mp3',
  './order-food-audio/say_milk.mp3',
  './order-food-audio/say_pizza.mp3',
  './order-food-audio/say_salad.mp3',
  './order-food-audio/say_soup.mp3',
  './order-food-audio/say_water.mp3',
  './order-food-audio/w_cake.mp3',
  './order-food-audio/w_hamburger.mp3',
  './order-food-audio/w_juice.mp3',
  './order-food-audio/w_milk.mp3',
  './order-food-audio/w_pizza.mp3',
  './order-food-audio/w_salad.mp3',
  './order-food-audio/w_soup.mp3',
  './order-food-audio/w_water.mp3',
  './word-travelers-audio/chocolate.mp3',
  './word-travelers-audio/coffee.mp3',
  './word-travelers-audio/emoji.mp3',
  './word-travelers-audio/kangaroo.mp3',
  './word-travelers-audio/ketchup.mp3',
  './word-travelers-audio/robot.mp3',
  './word-travelers-audio/tea.mp3',
  './orange-audio/apron.mp3',
  './orange-audio/orange.mp3',
  './orange-audio/umpire.mp3'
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
