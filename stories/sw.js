// 小故事卡 service worker
// 新增故事卡時：把新檔案加進 ASSETS，並把 CACHE 版本號 +1。
const CACHE = 'stories-v14';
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
