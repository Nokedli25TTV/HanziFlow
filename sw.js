/* ====================================================
   HanziFlow — Service Worker
   ----------------------------------------------------
   - Saját fájlok (HTML/CSS/JS/ikon) → NETWORK-FIRST: online mindig friss,
     offline a tárolt példány (az előtöltés adja az offline-tartalékot).
   - Google Fonts, CDN-könyvtárak → cache-first (első betöltés után offline is megy).
   - A felolvasó (translate.google.com) → csak hálózat, nem tároljuk.

   🔴 A NihonCore ugyanazon a címen (nokedli25ttv.github.io) fut, ezért az
   aktiváláskor CSAK a saját, 'hanziflow-' kezdetű tárakat töröljük — a másik
   app offline-tárához nem nyúlunk.

   Kiadásnál a CACHE_VERSION-t léptetni kell.
   ==================================================== */

const CACHE_PREFIX  = 'hanziflow-';
const CACHE_VERSION = CACHE_PREFIX + 'v64-2026-12-22-l110';
const APP_SHELL_CACHE = CACHE_VERSION + '-shell';
const RUNTIME_CACHE   = CACHE_VERSION + '-runtime';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pages/path.html',
  './pages/lesson.html',
  './pages/tones.html',
  './pages/vocab.html',
  './pages/pinyin.html',
  './pages/measure.html',
  './pages/sentence.html',
  './pages/numbers.html',
  './pages/exam.html',
  './pages/tests.html',
  './pages/modules.html',
  './pages/stats.html',
  './pages/login.html',
  './pages/register.html',
  './css/style.css',
  './css/auth.css',
  './js/app.js',
  './js/auth.js',
  './js/sync.js',
  './js/pinyin.js',
  './js/vocab.js',
  './js/course.js',
  './js/data/core.js',
  './js/data/course-hsk1.js',
  './js/data/course-hsk2.js',
  './js/data/course-hsk3.js',
  './js/data/course-hsk4.js',
  './js/data/course-hsk5.js',
  './js/data/course-hsk6.js',
  './js/data/pinyin-words.js',
  './js/data/tones.js',
  './js/data/measure.js',
  './js/data/sentence.js',
  './js/data/numbers.js',
  './js/data/exam.js',
  './js/data/tests.js',
  './js/data/vocab.js',
  './js/data/vocab-examples.js',
  './img/icon.svg',
  './img/icon-192.png',
  './img/icon-512.png'
];

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const LIB_HOSTS  = ['cdn.jsdelivr.net', 'www.gstatic.com'];
const TTS_HOST   = 'translate.google.com';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE)
      .then(cache => cache.addAll(APP_SHELL.map(f => new Request(f, { cache: 'reload' }))))   // a böngésző saját gyorstárát kihagyva: ne keveredjen bele régi fájl
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith(CACHE_PREFIX) && !k.startsWith(CACHE_VERSION))
          .map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes(TTS_HOST)) return;
  if (FONT_HOSTS.some(h => url.hostname.includes(h)) || LIB_HOSTS.some(h => url.hostname.includes(h))) {
    event.respondWith(cacheFirstRuntime(req));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(networkFirstAppShell(req));
    return;
  }
  event.respondWith(fetch(req).catch(() => caches.match(req)));
});

// A címparaméter (?id=l57, ?level=3) csak a lap scriptjének szól, a fájl ugyanaz: a tárban paraméter nélkül áll, így a még
// soha meg nem nyitott lecke is megnyílik hálózat nélkül. Csak a saját tárunkban keresünk (a NihonCore tára ugyanezen a címen van).
const fileOf = req => { const u = new URL(req.url); return u.origin + u.pathname; };
async function networkFirstAppShell(req) {
  const cache = await caches.open(APP_SHELL_CACHE);
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.status === 200 && fresh.type === 'basic') cache.put(fileOf(req), fresh.clone()).catch(() => {});
    return fresh;
  } catch (e) {
    const cached = await cache.match(fileOf(req));
    if (cached) return cached;
    // ismeretlen oldal: a kezdőlap a saját címén (átirányítva, hogy a hivatkozásai működjenek); script vagy kép helyett soha nem HTML
    return req.mode === 'navigate' ? Response.redirect(new URL('./index.html', self.registration.scope).href) : Response.error();
  }
}

// A lapok ezeket CORS nélkül kérik (sima <link>, <script>): az ilyen válasz átlátszatlan, nem dönthető el, hogy sikeres-e. Ezért
// CORS-szal kérjük le és csak a biztosan jó választ tároljuk; ha egy cím mégsem engedné, marad a sima kérés, tárolás nélkül.
async function cacheFirstRuntime(req) {
  const cache = await caches.open(RUNTIME_CACHE), cached = await cache.match(req.url);
  if (cached) return cached;
  try {
    const fresh = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
    if (fresh.status === 200) cache.put(req.url, fresh.clone()).catch(() => {});
    return fresh;
  } catch (e) {
    return fetch(req).catch(() => Response.error());
  }
}

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  // szándékosan waitUntil nélkül: ha a várakozás tartja életben a leváltandó Service Workert, a végén épp induló oldalnyitás a Chromiumban örökre elakadhat.
  // Ha emiatt félbemarad, az új Service Worker alatt a lapok újra kérik (js/sync.js, controllerchange).
  if (event.data && event.data.type === 'CLOSE_OLD_TABS') closeOldTabs();
});

// A teljes adattörlés után kéri a js/sync.js: a nyitva maradt lapok közül az nem felel a kérdésre, amelyiken még a 2.0 előtti app fut. Az a törlésről
// nem tud, és feltölthetne; ezért újratöltjük, így már az új változat nyílik meg. Csak a saját lapjainkat látjuk: a NihonCore-éihoz nem nyúl.
const answers = client => new Promise(done => {
  const line = new MessageChannel();
  line.port1.onmessage = () => done(true);
  setTimeout(() => done(false), 3000);
  client.postMessage({ type: 'WHICH_APP' }, [line.port2]);
});
async function closeOldTabs() {
  const tabs = await self.clients.matchAll({ type: 'window' });
  await Promise.all(tabs.map(async tab => { if (!(await answers(tab))) await tab.navigate(tab.url.split('#')[0]).catch(() => {}); }));
}
