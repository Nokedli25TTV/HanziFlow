// A külön felületi kiadás átmenete, a main valódi kódjával (tests/lib/old-app.js): frissítés a valódi Service Workerrel, visszaállítás a régire,
// régi és új lap egyszerre, ugyanaz a fiók régi és új változatú eszközön, és a böngésző gyorstára miatt kevert fájlok: oldal és app.js mindkét irányban, valamint nem az oldalhoz való adatfájl. A felhő hamis.
const { read } = require('../lib/load'), cloud = require('../lib/cloud'), attach = require('../lib/fb-page'), oldApp = require('../lib/old-app'), oldVersions = require('../lib/old-versions');
const BASE = 'https://hanziflow.test/HanziFlow/', DOC = 'users/u1/apps/hanziflow', MARK = 'hanziflow_lesson_seen_v1';
const SES = 'hanziflow_sessions_v1', PATH = 'hanziflow_path_v1', SRS = 'hanziflow_srs_v1', TONES = 'hanziflow_tones_profile_v1', TESTS = 'hanziflow_tests_profile_v1', OTHER = { nihoncore_path_v1: '{"steps":{"n5":1}}', nihoncore_sessions_v1: '[1]' };
const PAGES = ['index.html', 'pages/path.html', 'pages/lesson.html?id=l1', 'pages/lesson.html?review=1', 'pages/tones.html', 'pages/pinyin.html', 'pages/measure.html', 'pages/sentence.html', 'pages/numbers.html',
  'pages/exam.html', 'pages/tests.html', 'pages/modules.html', 'pages/stats.html', 'pages/login.html', 'pages/register.html'];
const VIEWED = ['hanziflow_path_seen_v1', 'hanziflow_lesson_pos_v1', MARK];       // eszköz-helyi jelek, amelyeket az oldalak megnyitása is ír
const J = x => JSON.parse(x || 'null'), VER = s => /CACHE_PREFIX \+ '([^']+)'/.exec(s)[1];
const old = () => JSON.parse(read('tests/fixtures/regi-mentes.json'));

// ugyanazok a gombok a régi és az új felületen; n = hányadik lecke
const PLAY = {
  async lesson() {
    const T = window.__T, L = window._lesson; L.showLap(L.steps.laps.length - 1); document.getElementById('lqStart').click();
    for (let i = 0, n = L.run.cards.length; i < n; i++) { const c = L.run.cards[i]; document.querySelectorAll('#lqCard .cj-option')[c.options.indexOf(c.q.a)].click(); document.getElementById('lqNext').click(); if (i + 1 < n) await T.until(() => L.run.idx === i + 1); }
  },
  async round() {
    const T = window.__T, run = window._tones.run; document.getElementById('tonesStart').click();
    for (let i = 0, n = run.cards.length; i < n; i++) { document.querySelector('#tonesCard .dont-know-btn').click(); const b = [...document.querySelectorAll('.conj-feedback button')].pop(); if (b) b.click(); if (i + 1 < n) await T.until(() => run.cardIdx === i + 1); }
  },
  async test() {
    const T = window.__T, E = window._tests; document.querySelector('#tsLobby [data-test="h1a"]').click(); await T.until(() => E.run.qs.length);
    for (let i = 0, n = E.run.qs.length; i < n; i++) { document.querySelectorAll('#tsCard .ex-option')[E.run.qs[i].right].click(); document.getElementById('tsNext').click(); }
  }
};
const URLS = { round: 'pages/tones.html', test: 'pages/tests.html' };

// spoiled: { fájl: szöveg } — az új változat elrontott fájljai (önteszt)
module.exports = (D, P, inScope, spoiled) => {
  const jobs = [];
  const add = (name, f, opt) => { const net = { off: false, files: {}, other: route => route.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'text/javascript', body: '/* próba */' }) };
    jobs.push({ name: 'átmenet:' + name, net, options: Object.assign({ serviceWorkers: 'allow' }, opt), async run(page, r, t) {
      let ok = true; const ctx = page.context();
      const check = (id, good, detail) => { ok = r.check('átmenet:' + id, good, typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 500)) && ok; return good; };
      const T = {
        page, net, ctx, errors: t.errors,
        go: u => page.goto(BASE + u, { waitUntil: 'load' }),
        main: (extra) => { net.files = Object.assign({}, oldApp(), extra); }, release: extra => { net.files = Object.assign({}, spoiled, extra); },
        isOld: p => p.evaluate(() => !window.HanziFlowRead && !!window.HanziFlowSync),
        raw: () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]))),
        put: v => page.evaluate(v => Object.keys(v).forEach(k => localStorage.setItem(k, typeof v[k] === 'string' ? v[k] : JSON.stringify(v[k]))), v),
        play: async (p, kind, lesson) => { const n = J(await p.evaluate(k => localStorage.getItem(k), SES)) || []; await p.goto(BASE + (kind === 'lesson' ? 'pages/lesson.html?id=' + lesson : URLS[kind])); await p.evaluate(`({${PLAY[kind].toString()}}).${kind}()`);
          const more = J(await p.evaluate(k => localStorage.getItem(k), SES)) || []; check(`${name}:mentett-kör:${kind}:${lesson || ''}`, more.length === n.length + 1, `${n.length} → ${more.length}`); },
        // A böngésző saját frissítés-ellenőrzése kikerüli a teszt elfogását, ezért az új sw.js új címmel kerül ugyanarra a hatókörre (mint az offline.js-ben).
        sw: v => page.evaluate(async v => { const g = await navigator.serviceWorker.register('/HanziFlow/sw.js' + v, { scope: '/HanziFlow/' }), w = g.installing || g.waiting || g.active;
          if (w.state !== 'activated') await new Promise(f => w.addEventListener('statechange', () => ['activated', 'redundant'].includes(w.state) && f())); return w.state; }, v),
        // Az app a saját sw.js-ét is regisztrálja, ez lecseréli a fenti, próbacímű Service Workert. Ha egy lapváltás pont a csere pillanatába esik, a kérés ritkán elvész (kb. 100-ból egyszer,
        // erősen túlterhelt gépen, a main kiadott változatával ugyanúgy), ezért előbb megvárjuk, hogy a csere lezajlott.
        calm: async () => { await page.goto(BASE + 'index.html', { waitUntil: 'load' }); return page.waitForFunction(async () => { const g = await navigator.serviceWorker.getRegistration('/HanziFlow/'), c = navigator.serviceWorker.controller;
          return !!g && !g.installing && !g.waiting && !!g.active && g.active.state === 'activated' && /sw\.js$/.test(g.active.scriptURL) && !!c && c.scriptURL === g.active.scriptURL; }).then(() => true, () => false); },
        caches: () => page.evaluate(() => caches.keys())
      };
      await f(T, check);
      r.feature('Külön felületi kiadás: átmenet', name, ok ? 'verified' : 'failed');
    } }); };
  // ami a régi állapotból megvan-e: a naplóbejegyzések, a lépések, az ismétlések egyike sem tűnhet el
  const kept = (a, b) => { const ids = s => (J(s[SES]) || []).map(x => x.id), miss = []; const has = new Set(ids(b)); ids(a).forEach(id => has.has(id) || miss.push('kör ' + id));
    const st = s => (J(s[PATH]) || {}).steps || {}; Object.keys(st(a)).forEach(k => (st(b)[k] && (!st(a)[k].done || st(b)[k].done)) || miss.push('lépés ' + k)); Object.keys(J(a[SRS]) || {}).forEach(k => (J(b[SRS]) || {})[k] || miss.push('ismétlés ' + k)); return miss; };

  add('frissítés és visszaállítás', async (T, check) => {
    const { page, net } = T;
    // 1. a main valódi változata, a saját Service Workerével: tanulás
    T.main(); await T.go('__tanu.html'); await T.put(old()); await T.put(OTHER);
    await page.evaluate(async () => (await caches.open('nihoncore-v9-shell')).put('/x', new Response('x')));
    await T.go('index.html'); await page.waitForFunction(() => navigator.serviceWorker.controller); check('régi-változat', await T.isOld(page), 'nem a main kódja nyílt meg');
    await T.play(page, 'lesson', 'l2'); await T.play(page, 'round'); await T.play(page, 'test');
    await T.go('pages/stats.html'); const a = await T.raw();
    // 2. kiadás: a régi Service Worker alól az új veszi át; minden oldal megnyitása sem ír át mentett adatot
    T.release(); await T.go('index.html'); check('sw:új', (await T.sw('?uj')) === 'activated', 'az új Service Worker nem települt');
    await page.waitForFunction(() => navigator.serviceWorker.controller && /\?uj$/.test(navigator.serviceWorker.controller.scriptURL));
    const names = await T.caches(), v = VER(read('sw.js')), v0 = VER(oldApp()['sw.js']); check('sw:tárak', v !== v0 && names.includes(`hanziflow-${v}-shell`) && !names.some(n => n.includes(v0)) && names.includes('nihoncore-v9-shell'), names);
    check('sw:csere-lezajlott', await T.calm(), 'az app saját Service Workere nem vette át a lapot');
    for (const p of PAGES) await T.go(p);
    check('új-változat', !(await T.isOld(page)), 'nem az új kód nyílt meg');
    const b = await T.raw(), diff = Object.keys(a).filter(k => a[k] !== b[k]); check('adat-betűre-azonos', !diff.length, diff);
    check('új-kulcs', Object.keys(b).every(k => k in a || k === MARK), Object.keys(b).filter(k => !(k in a)));
    // a régi haladás látszik az új felületen
    const log = J(b[SES]), done = Object.keys(J(b[PATH]).steps).filter(k => /^l\d+-lesson$/.test(k) && J(b[PATH]).steps[k].done).length;
    await T.go('pages/stats.html'); check('látszik:leckék', (await page.innerText('#statsContent')).replace(/\s+/g, ' ').includes(`HSK 1 ${done} / 16`), 'várt: ' + done);
    await page.click('.stats-tab[data-tab="history"]'); check('látszik:körök', await page.locator('.st-round').count() === Math.min(50, log.length), log.length);
    net.off = true; await T.go('pages/lesson.html?id=l110'); check('offline', (await page.innerText('#lessonMain')).includes(D.HANZIFLOW_COURSE.find(l => l.id === 'l110').title), await page.title()); net.off = false;
    // 3. tanulás az új változattal, majd visszaállítás a main-re (léptetett tárnévvel): minden új eredmény megmarad, és a régi app olvassa
    await T.play(page, 'lesson', 'l3'); await T.play(page, 'round'); await T.play(page, 'test'); await T.go('index.html'); const c = await T.raw();
    check('új-tanulás', !kept(b, c).length && J(c[PATH]).steps['l3-lesson'].done, kept(b, c));
    const back = oldApp()['sw.js'].replace(v0, 'v66-vissza'); T.main({ 'sw.js': back }); await T.go('index.html'); check('vissza:sw', (await T.sw('?vissza')) === 'activated', 'nem települt'); check('vissza:csere-lezajlott', await T.calm(), 'a régi app Service Workere nem vette át a lapot');
    for (const p of ['index.html', 'pages/stats.html', 'pages/lesson.html?id=l3', 'pages/lesson.html?review=1', 'pages/tests.html', 'pages/exam.html', 'pages/tones.html']) await T.go(p);
    check('vissza:régi-kód', await T.isOld(page), 'nem a régi app nyílt meg');
    const d = await T.raw(); check('vissza:adat', !Object.keys(c).some(k => c[k] !== d[k] && !VIEWED.includes(k)), Object.keys(c).filter(k => c[k] !== d[k]));
    await T.play(page, 'lesson', 'l4'); await T.play(page, 'round'); const e = await T.raw(); check('vissza:tanulás', !kept(d, e).length && J(e[PATH]).steps['l4-lesson'].done, kept(d, e));
    check('idegen-adat', Object.keys(OTHER).every(k => e[k] === OTHER[k]), 'a NihonCore adata változott');
  });

  add('régi és új lap egyszerre', async (T, check) => {
    const { page, ctx } = T; T.main(); await T.go('__tanu.html'); await T.put(old()); await T.go('pages/tones.html'); await page.click('#tonesStart');       // félbehagyott kör a régi lapon
    check('együtt:régi', await T.isOld(page), 'nem a main kódja nyílt meg');
    T.release(); const fresh = await ctx.newPage(); fresh.on('dialog', d => d.accept()); await fresh.goto(BASE + 'index.html'); const a = await T.raw();
    await T.play(fresh, 'lesson', 'l5'); await T.play(fresh, 'round');
    // a régi lap a saját, megkezdett körét fejezi be
    await page.evaluate(async () => { const T = window.__T, run = window._tones.run; for (let i = run.cardIdx, n = run.cards.length; i < n; i++) { document.querySelector('#tonesCard .dont-know-btn').click(); const b = [...document.querySelectorAll('.conj-feedback button')].pop(); if (b) b.click(); if (i + 1 < n) await T.until(() => run.cardIdx === i + 1); } });
    const b = await T.raw(); check('együtt:semmi-nem-veszett-el', !kept(a, b).length && J(b[SES]).length === J(a[SES]).length + 3, { hiány: kept(a, b), körök: [J(a[SES]).length, J(b[SES]).length] });
    check('együtt:lépés', J(b[PATH]).steps['l5-lesson'].done, 'az új lap leckéje eltűnt');
  });

  add('egy fiók: régi és új változatú eszköz', async (T, check) => {
    const { page, ctx } = T, db = cloud(); await attach(ctx, db, { user: 'u1' });
    const sync = async () => { await page.waitForFunction(() => window.HanziFlowSync && HanziFlowSync.getUser()); await page.evaluate(() => HanziFlowSync.syncNow()); };
    const device = async () => { await T.go('__tanu.html'); await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('hanziflow_')).forEach(k => localStorage.removeItem(k))); };   // „másik eszköz": üres tároló
    T.main(); await T.go('__tanu.html'); await T.put(old()); await T.play(page, 'lesson', 'l2'); await sync(); const a = await T.raw(), shape = Object.keys(db.docs[DOC]).sort().join();
    await device(); T.release(); await T.go('index.html'); await sync(); const b = await T.raw(); check('fiók:új-eszköz-megkapja', !kept(a, b).length, kept(a, b));
    await T.play(page, 'lesson', 'l3'); await T.play(page, 'round'); await sync(); const c = await T.raw();
    check('fiók:alak', Object.keys(db.docs).join() === DOC && Object.keys(db.docs[DOC]).sort().join() === shape && !JSON.stringify(db.docs[DOC]).includes(MARK), Object.keys(db.docs).map(k => k + ' ' + Object.keys(db.docs[k])));
    await device(); T.main(); await T.go('index.html'); await sync(); const d = await T.raw(); check('fiók:régi-eszköz-megkapja', await T.isOld(page) && !kept(c, d).length && J(d[PATH]).steps['l3-lesson'].done, kept(c, d));
  });

  // A GitHub Pages a fájlokat pár percig a böngésző gyorstárában hagyja: kiadás után régi oldalhoz új script kerülhet. Az új oldal a hivatkozásai ?v= számával védett
  // (tests/data/hatar.js). Régi oldallal az új app.js nem indulhat el (változatőr a fájl elején): egyszer magától újratölt, utána kézi újratöltést kér.
  const GUARD = /^HanziFlow: az oldal és az app\.js nem egy változat/, NOW = /HANZIFLOW_PAGE_V = '(\d+)'/.exec(read('js/app.js'))[1];
  const GLOBALS = [...new Set([...read('js/app.js').matchAll(/^window\.(\w+) =/gm)].map(m => m[1]))];                    // amit az app.js futása közben kitesz
  // egy fájl, amely az első `times` lekérésre a régi, utána az új; a loads() a lekérések száma (egy lekérés kétszer olvassa az értéket, lib/browser.js)
  const stale = (T, f, times, first, extra) => { const was = first || oldApp()[f], fresh = spoiled && f in spoiled ? spoiled[f] : read(f); let n = 0;
    T.net.files = Object.defineProperty(Object.assign({}, spoiled, extra), f, { enumerable: true, configurable: true, get: () => (n++ >> 1) < times ? was : fresh }); return () => n / 2; };
  const settle = (p, f, arg) => p.waitForFunction(f, arg, { timeout: 4000 }).then(() => true, () => false);
  const started = p => settle(p, v => document.documentElement.dataset.v === v && document.readyState === 'complete' && !!window.HanziFlowInitPage && !document.getElementById('staleMain'), NOW);
  // mi látszik és mi fut a leállított lapon: üres lista = semmi nem indult el, és az üzenet használható
  const halted = p => p.evaluate(names => {
    const bad = names.filter(n => window[n] !== undefined).map(n => 'fut: ' + n), box = document.getElementById('staleMain'), b = box && box.querySelector('button');
    if (document.querySelector('.hf-side, .hf-tabbar')) bad.push('fut: navigáció');
    if (window.HanziFlowSync && HanziFlowSync.getUser()) bad.push('fut: szinkron');
    if (!box || !b) return { bad, text: 'nincs üzenet' };
    const q = b.getBoundingClientRect(), top = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2), rest = [...document.body.children].filter(e => e !== box).length;
    const ok = box.getAttribute('role') === 'alert' && /Töltsd újra/.test(box.textContent) && q.height >= 44 && top === b && !rest && document.documentElement.scrollWidth <= innerWidth;
    return { bad, text: ok ? '' : `gomb ${Math.round(q.width)}×${Math.round(q.height)}, felül: ${top && top.tagName}, más elem: ${rest}` };
  }, GLOBALS);
  const REPLACED = PAGES.filter(x => x.split('?')[0] in oldApp());

  add('kevert gyorstár', async (T, check) => {
    const { page, errors } = T, device = k => VIEWED.includes(k);
    await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const p of REPLACED) {
      const loads = stale(T, p.split('?')[0], 1); errors.length = 0;
      await T.go(p).catch(() => {}); const ok = await started(page), other = errors.filter(e => !GUARD.test(e));
      check('kevert:újratölt:' + p, ok && loads() === 2 && !other.length, `${loads()} lekérés; ${other.join(' | ')}`); errors.length = 0;
    }
    check('kevert:jel-törölve', await page.evaluate(() => sessionStorage.getItem('hf_page_v') === null), 'a jó oldal után is megmaradt: egy későbbi kiadásnál elmaradna az automatikus újratöltés');
    const b = await T.raw(); check('kevert:adat', !Object.keys(a).some(k => a[k] !== b[k] && !device(k)), Object.keys(a).filter(k => a[k] !== b[k]));
  }, { serviceWorkers: 'block' });

  add('kevert gyorstár: ismételten régi oldal', async (T, check) => {
    const { page, errors, ctx } = T, db = cloud(); await attach(ctx, db, { user: 'u1' });
    await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const p of REPLACED) {
      const loads = stale(T, p.split('?')[0], Infinity); errors.length = 0;
      await T.go(p).catch(() => {}); await settle(page, () => document.readyState === 'complete' && !!document.getElementById('staleMain')); await page.waitForTimeout(250);
      if (!check('mindig-régi:egy-újratöltés:' + p, loads() === 2, loads() + ' lekérés')) break;
      const h = await halted(page), other = errors.filter(e => !GUARD.test(e));
      check('mindig-régi:nem-indul:' + p, !h.bad.length && !other.length, h.bad.concat(other)); if (!check('mindig-régi:üzenet:' + p, !h.text, h.text)) break;
    }
    // a gomb: amíg a régi oldal jön, egy koppintás egy lekérés, és az app továbbra sem indul el
    let loads = stale(T, 'pages/tones.html', Infinity); await T.go('pages/tones.html').catch(() => {}); await page.waitForTimeout(300); const n = loads();
    await page.click('#staleMain button').catch(() => {}); await page.waitForTimeout(400); const h = await halted(page); check('mindig-régi:gomb', loads() === n + 1 && !h.bad.length && !h.text, { lekérés: loads() - n, h });
    // az újabb oldal a régebbi scripttel ugyanígy megáll (későbbi kiadás, hiányosan frissült offline-tár)
    loads = stale(T, 'pages/lesson.html', Infinity, read('pages/lesson.html').replace(`data-v="${NOW}"`, `data-v="${+NOW + 1}"`)); await T.go('pages/lesson.html?id=l1').catch(() => {}); await page.waitForTimeout(300);
    const h2 = await halted(page); check('mindig-régi:újabb-oldal', loads() === 2 && !h2.bad.length && !h2.text, { lekérés: loads(), h2 });
    // belépett tanulónál sem indul el a szinkron: a felhőbe semmi nem megy, a helyi adat betűre a régi (az auth.js legkésőbb 1,2 mp után indulna)
    await page.waitForTimeout(1500); const h3 = await halted(page), b = await T.raw(); check('mindig-régi:szinkron', !h3.bad.length && !db.writes && !Object.keys(db.docs).length, { fut: h3.bad, írás: db.writes });
    check('mindig-régi:adat', JSON.stringify(a) === JSON.stringify(b), Object.keys(b).filter(k => a[k] !== b[k]));
    // ellenpróba: amint az új oldal jön, a gomb után elindul, és a szinkron is dolgozik
    stale(T, 'pages/lesson.html', 0); await page.click('#staleMain button').catch(() => {}); check('mindig-régi:gomb-után-indul', await started(page), await page.title());
    check('mindig-régi:utána-szinkron', await settle(page, () => window.HanziFlowSync && !!HanziFlowSync.getUser()) && await page.evaluate(() => HanziFlowSync.syncNow()).then(() => db.writes > 0), db.writes); errors.length = 0;
  }, { serviceWorkers: 'block' });

  // Letiltott vagy hibás sessionStorage: a lap nem tudja megjegyezni, hogy már újratöltött, ezért magától nem próbálja; az app akkor sem indulhat el.
  const BROKEN = {
    'elérés tiltva': () => { Object.defineProperty(window, 'sessionStorage', { configurable: true, get() { throw new DOMException('tiltva', 'SecurityError'); } }); },
    'írás tiltva': () => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (this === sessionStorage) throw new DOMException('megtelt', 'QuotaExceededError'); return set.call(this, k, v); }; },
    'az írás elvész': () => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (this !== sessionStorage) set.call(this, k, v); }; }
  };
  add('kevert gyorstár: nincs sessionStorage', async (T, check) => {
    await T.go('__tanu.html'); await T.put(old()); const a = await T.raw(), css = oldApp()['css/style.css'];
    for (const kind of Object.keys(BROKEN)) {
      const p = await T.ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); await p.addInitScript(BROKEN[kind]);
      for (const u of ['index.html', 'pages/lesson.html?id=l1', 'pages/tests.html', 'pages/login.html']) {
        const f = u.split('?')[0]; let loads = stale(T, f, Infinity, null, { 'css/style.css': css });                              // a stíluslap is lehet még a régi
        await p.goto(BASE + u).catch(() => {}); await p.waitForTimeout(300);
        if (!check(`tároló:nem-tölt-újra:${kind}:${u}`, loads() === 1, loads() + ' lekérés')) break;                             // végtelen újratöltésnél a lapot kérdezni sem lehet
        const h = await halted(p), other = errors.filter(e => !GUARD.test(e));
        if (!check(`tároló:nem-indul:${kind}:${u}`, !h.bad.length && !other.length, h.bad.concat(other))) break;
        check(`tároló:üzenet:${kind}:${u}`, !h.text, h.text);
        loads = stale(T, f, 0); errors.length = 0; await p.click('#staleMain button').catch(() => {});
        check(`tároló:gomb-után-indul:${kind}:${u}`, await started(p) && loads() === 1 && !errors.length, { lekérés: loads(), errors });
      }
      await p.close();
    }
    const b = await T.raw(); check('tároló:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), Object.keys(a).filter(k => a[k] !== b[k]));
  }, { serviceWorkers: 'block' });

  /* ── Új oldal, régi app.js ── a másik irány: az új oldalhoz a main korábban kiadott app.js-e kerül. Abban nincs őr, ezért az oldal fejléce (oldalőr) állítja meg. ── */
  const KEEPER = /^HanziFlow: az app\.js régebbi, mint az oldal/, ADDRESSES = PAGES.concat('pages/lesson.html?id=l110');
  const FRESH = () => spoiled && 'js/app.js' in spoiled ? spoiled['js/app.js'] : read('js/app.js');
  // Az app.js útja: cached = ami a gyorstárban van, server = ami a tárhelyen. A gyorstárat csak a 'reload' módú lekérés frissíti (így működik a böngészőé is; a teszt a módot fejlécben
  // adja tovább, mert a valódi gyorstár a kérések elfogásakor ki van kapcsolva). Egyben számoljuk a tárolóba írást, a belépés indulását és a Firebase-letöltést is.
  async function mixed(T, cached, server, signedIn) {
    const m = { cached, server, script: 0, refresh: 0, auth: 0, sdk: 0, who: [], db: cloud() }, from = q => { try { return q.frame().url().replace(BASE, ''); } catch (e) { return 'Service Worker'; } };
    T.release();                                                   // a kiadás oldalai (az öntesztben az elrontottak)
    await T.ctx.route(/\/js\/app\.js(\?|$)/, route => {
      if (T.net.off) return route.abort('internetdisconnected');
      const mine = from(route.request()) === 'Service Worker' && !/\?v=/.test(route.request().url());       // a Service Worker telepítéskor maga is letölti az app.js-t: ez nem a lap kérése
      if (mine) return route.fulfill({ contentType: 'text/javascript; charset=utf-8', body: m.server || '' });
      if (route.request().headers()['x-mod'] === 'reload') { m.refresh++; m.cached = m.server; } else { m.script++; m.who.push('app.js ← ' + from(route.request())); }
      return route.fulfill(m.cached === null ? { status: 404, body: '' } : { contentType: 'text/javascript; charset=utf-8', body: m.cached });
    });
    T.net.other = route => { if (/firebasejs/.test(route.request().url())) { m.sdk++; m.who.push('sdk ← ' + from(route.request())); } return route.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: 'text/javascript', body: '/* próba */' }); };
    await T.ctx.addInitScript(() => {
      const f = window.fetch; window.fetch = (u, o) => f(u, o && o.cache ? Object.assign({}, o, { headers: { 'x-mod': o.cache } }) : o);
      window.__irt = []; ['setItem', 'removeItem', 'clear'].forEach(n => { const was = Storage.prototype[n]; Storage.prototype[n] = function (...a) { let own = false; try { own = this === sessionStorage; } catch (e) {} if (!own) window.__irt.push(n + ' ' + a[0]); return was.apply(this, a); }; });
    });
    if (signedIn) await attach(T.ctx, m.db, { get user() { m.auth++; return 'u1'; } });
    // Minden mérés előtt üres lap jön: az előző, helyesen elindult oldal kései kérése (a belépés 1,2 mp múlva is indulhat) ne számítson a következőhöz. Az about:blank a Service
    // Workert is kikerüli.
    m.zero = async p => { if (p) await p.goto('about:blank'); m.script = m.refresh = m.auth = m.sdk = m.who.length = 0; T.errors.length = 0; };
    m.other = () => T.errors.filter(e => !KEEPER.test(e));
    return m;
  }
  // a végleges leállás: az automatikus (vagy a gombbal kért) újratöltés közben a gomb le van tiltva, ezért arra várunk, hogy újra nyomható legyen
  const waitHalt = p => settle(p, () => { const b = document.querySelector('#staleMain button'); return document.readyState === 'complete' && !!b && !b.disabled; });
  const OLD_GLOBALS = () => [...new Set([...oldApp()['js/app.js'].matchAll(/^window\.(\w+) =/gm)].map(x => x[1]))];
  // a leállított lap: sem a régi, sem az új app egyetlen része nem fut, és a tárolóba írni sem próbált senki
  const stopped = async p => { const h = await halted(p); h.bad.push(...await p.evaluate(names => names.filter(n => window[n] !== undefined).map(n => 'régi app fut: ' + n).concat(window.__irt.map(x => 'írás: ' + x), document.querySelector('script[data-fb]') ? ['fut: belépés (Firebase)'] : []), OLD_GLOBALS())); return h; };
  const same = (a, b) => [...new Set(Object.keys(a).concat(Object.keys(b)))].filter(k => a[k] !== b[k]);

  add('régi app.js: nem indul', async (T, check) => {
    const { page } = T, m = await mixed(T, oldApp()['js/app.js'], oldApp()['js/app.js'], true);
    await T.go('__tanu.html'); await T.put(old()); await T.put(OTHER); const a = await T.raw();
    for (const u of ADDRESSES) {
      await m.zero(page); await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(250);
      if (!check('régi-app:egy-újratöltés:' + u, m.script === 2 && m.refresh === 1, `${m.script} betöltés, ${m.refresh} gyorstár-frissítés`)) break;
      const h = await stopped(page); check('régi-app:nem-indul:' + u, !h.bad.length && !m.other().length, h.bad.concat(m.other()).slice(0, 6)); if (!check('régi-app:üzenet:' + u, !h.text, h.text)) break;
      check('régi-app:belépés-szinkron:' + u, !m.auth && !m.db.writes && !Object.keys(m.db.docs).length, { belépés: m.auth, írás: m.db.writes });
    }
    // a lecke, a dolgozat és a próbavizsga (ezek álltak le hibával): 1,5 mp múlva, a lap elhagyásakor és a gomb után sem történik semmi
    for (const u of ['pages/lesson.html?id=l1', 'pages/tests.html', 'pages/exam.html']) {
      await m.zero(page); await T.go(u).catch(() => {}); await waitHalt(page); const n = m.script;
      await page.click('#staleMain button').catch(() => {}); await waitHalt(page); await page.waitForTimeout(1500);
      await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('beforeunload')); window.dispatchEvent(new Event('pagehide')); });
      const h = await stopped(page); check('régi-app:gomb:' + u, m.script === n + 1 && !h.bad.length && !h.text && !m.auth && !m.other().length, { betöltés: m.script - n, h, belépés: m.auth, hiba: m.other() });
    }
    const b = await T.raw(); check('régi-app:adat-betűre-azonos', !same(a, b).length && Object.keys(a).length > 8, same(a, b)); check('régi-app:felhő', !m.db.writes && !Object.keys(m.db.docs).length, m.db.writes);
    check('régi-app:munkamenet-tár', await page.evaluate(() => Object.keys(sessionStorage).join()) === 'hf_page_v', await page.evaluate(() => Object.keys(sessionStorage)));
    // amint a tárhelyen már az új app.js van, a gomb elindítja: a haladás megvan, és a szinkron is dolgozik
    m.server = FRESH(); await m.zero(); await page.click('#staleMain button').catch(() => {}); check('régi-app:gomb-után-indul', await started(page) && !m.other().length, m.other());
    check('régi-app:utána-szinkron', await settle(page, () => window.HanziFlowSync && !!HanziFlowSync.getUser()) && await page.evaluate(() => HanziFlowSync.syncNow()).then(() => m.db.writes > 0) && !kept(a, await T.raw()).length, m.db.writes);
  }, { serviceWorkers: 'block' });

  add('régi app.js a gyorstárból: magától helyreáll', async (T, check) => {
    const { page } = T, was = oldApp()['js/app.js'], m = await mixed(T, was, FRESH(), true);
    await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const u of ADDRESSES) {
      m.cached = was; await m.zero(page); await T.go(u).catch(() => {}); const ok = await started(page);
      if (!check('helyreáll:' + u, ok && m.script === 2 && m.refresh === 1 && !m.other().length, `${m.script} betöltés, ${m.refresh} frissítés; ${m.other().join(' | ')}`)) break;
      check('helyreáll:jel:' + u, await page.evaluate(() => sessionStorage.getItem('hf_page_v') === null), 'megmaradt: a következő kiadásnál elmaradna az automatikus újratöltés');
    }
    const b = await T.raw(); check('helyreáll:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b));
    // utána a lecke, a dolgozat és a próbavizsga végig használható
    m.cached = was; await T.go('pages/lesson.html?id=l2').catch(() => {}); await started(page); await T.play(page, 'lesson', 'l2'); await T.play(page, 'test');
    await T.go('pages/exam.html'); await page.click('#exStart'); check('helyreáll:próbavizsga', await settle(page, () => !!document.querySelector('#exCard .ex-option')), 'nem indult el'); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('régi app.js: nincs sessionStorage, kis telefon, sötét téma', async (T, check) => {
    const was = oldApp()['js/app.js'], m = await mixed(T, was, was, true);
    await T.go('__tanu.html'); await T.put(old()); await T.put({ hanziflow_theme: 'ink' }); const a = await T.raw();
    for (const kind of Object.keys(BROKEN)) {
      const p = await T.ctx.newPage(); p.on('pageerror', e => T.errors.push(e.message)); await p.addInitScript(BROKEN[kind]);
      for (const u of ['index.html', 'pages/lesson.html?id=l1', 'pages/tests.html', 'pages/exam.html', 'pages/login.html']) {
        const id = kind + ':' + u; m.cached = m.server = was; await m.zero(p); await p.goto(BASE + u).catch(() => {}); await waitHalt(p); await p.waitForTimeout(300);
        if (!check('régi-app-tároló:nem-tölt-újra:' + id, m.script === 1 && !m.refresh, `${m.script} betöltés`)) break;
        const h = await stopped(p); check('régi-app-tároló:nem-indul:' + id, !h.bad.length && !m.other().length && !m.auth, h.bad.concat(m.other())); if (!check('régi-app-tároló:üzenet:' + id, !h.text, h.text)) break;
        check('régi-app-tároló:sötét:' + id, await p.evaluate(() => getComputedStyle(document.getElementById('staleMain')).backgroundColor === 'rgb(10, 17, 48)'), 'nem sötét');
        m.server = FRESH(); await m.zero(); await p.click('#staleMain button').catch(() => {}); check('régi-app-tároló:gomb-után-indul:' + id, await started(p) && m.script === 1 && m.refresh === 1 && !m.other().length, m.other());
      }
      await p.close();
    }
    const b = await T.raw(); check('régi-app-tároló:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b));
  }, { serviceWorkers: 'block', viewport: { width: 320, height: 568 } });

  add('minden kiadott, hiányzó vagy hibás app.js', async (T, check) => {
    const { page } = T, m = await mixed(T, null, null, true), all = oldVersions().map((s, i) => [`kiadott ${i + 1}.`, s]);
    await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const [name, text] of all.concat([['hiányzik', null], ['félbeszakadt', FRESH().slice(0, 90000)], ['HTML érkezik helyette', read('index.html')]])) for (const u of ['pages/lesson.html?id=l1', 'pages/tests.html', 'pages/exam.html']) {
      m.cached = m.server = text; await m.zero(page); await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(120);
      const h = await stopped(page), other = m.other().filter(e => text !== null && !all.some(x => x[1] === text) ? !/Unexpected|Invalid|missing/.test(e) : true);
      if (!check(`bármely-app:nem-indul:${name}:${u}`, !h.bad.length && !h.text && !m.auth && !other.length && m.script <= 2, { h, belépés: m.auth, hiba: other, betöltés: m.script })) break;
      await page.evaluate(() => sessionStorage.clear());
    }
    check('bármely-app:adat', !same(a, await T.raw()).length && !m.db.writes, same(a, await T.raw())); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('váltakozó oldal és app.js', async (T, check) => {       // a két őr együtt is csak egyszer tölt újra
    const { page, net } = T, m = await mixed(T, null, null, true), was = oldApp(); await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const u of ['index.html', 'pages/lesson.html?id=l1', 'pages/tests.html', 'pages/exam.html']) for (const start of [0, 1]) {
      const f = u.split('?')[0], fresh = spoiled && f in spoiled ? spoiled[f] : read(f); let n = 0;
      net.files = Object.defineProperty(Object.assign({}, spoiled), f, { enumerable: true, configurable: true, get: () => { const oldPage = ((n++ >> 1) + start) % 2 === 0; m.cached = m.server = oldPage ? FRESH() : was['js/app.js']; return oldPage ? was[f] : fresh; } });
      await page.evaluate(() => sessionStorage.clear()); await m.zero(page); await T.go(u).catch(() => {}); for (let i = 0; i < 100 && n < 4; i++) await page.waitForTimeout(40);
      await waitHalt(page); await page.waitForTimeout(400); const loads = n / 2;          // a várakozás után harmadik lekérés sem jöhet
      if (!check(`váltakozó:egy-újratöltés:${start ? 'új' : 'régi'} oldallal kezdve:${u}`, loads === 2, loads + ' lekérés')) return;
      const h = await stopped(page); check(`váltakozó:nem-indul:${start ? 'új' : 'régi'} oldallal kezdve:${u}`, !h.bad.length && !h.text && !m.auth && !m.other().filter(e => !GUARD.test(e)).length, { h, hiba: m.other() });
    }
    check('váltakozó:adat', !same(a, await T.raw()).length, same(a, await T.raw())); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('összeillő oldal és app.js', async (T, check) => {       // a helyes pár minden oldalon hibátlanul, újratöltés nélkül indul; belépés nélkül a valódi Firebase-letöltés is elindul
    const { page } = T, m = await mixed(T, FRESH(), FRESH(), false); await T.go('__tanu.html'); await T.put(old()); const a = await T.raw();
    for (const u of ADDRESSES) {
      await m.zero(page); await T.go(u); const ok = await started(page), sdk = await settle(page, () => !!document.querySelector('script[data-fb]'));
      check('összeillő:indul:' + u, ok && m.script === 1 && !m.refresh && !T.errors.length, { betöltés: m.script, hiba: T.errors }); for (let i = 0; i < 100 && !m.sdk; i++) await page.waitForTimeout(40);
      check('összeillő:belépés:' + u, sdk && m.sdk > 0, m.sdk + ' Firebase-kérés');
      check('összeillő:tiszta:' + u, await page.evaluate(() => { const d = Object.getOwnPropertyDescriptor(window, 'HanziFlowMotion'); return !!d && !d.set && d.writable && typeof d.value.staggerIn === 'function' && !sessionStorage.length; }), 'az oldalőr nyoma ott maradt');
    }
    const b = await T.raw(); check('összeillő:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b));
    // ugyanez régi app.js-sel: a Firebase-hez egyetlen kérés sem megy ki
    m.cached = m.server = oldApp()['js/app.js']; await m.zero(page); for (const u of ['index.html', 'pages/login.html', 'pages/lesson.html?id=l1']) { await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(900); }
    check('összeillő:ellenpróba', m.sdk === 0 && m.script > 3, m.sdk + ' Firebase-kérés a régi app.js mellett'); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('régi app.js Service Worker mögött', async (T, check) => {       // a main valódi Service Workere, majd az új: az üzenet és a helyreállás mögöttük is működik
    const { page, net } = T, was = oldApp()['js/app.js'], m = await mixed(T, was, was, false);
    T.main(); await T.go('__tanu.html'); await T.put(old()); await T.go('index.html'); await page.waitForFunction(() => navigator.serviceWorker.controller); const a = await T.raw();
    for (const sw of ['régi', 'új']) {
      T.release(); if (sw === 'új') { m.server = m.cached = FRESH(); await T.sw('?uj'); await page.waitForFunction(() => /\?uj$/.test((navigator.serviceWorker.controller || {}).scriptURL)); check('sw-mögött:csere-lezajlott', await T.calm(), 'az app saját Service Workere nem vette át a lapot'); }
      { const names = (await T.caches()).join(), v = VER(read('sw.js')), v0 = VER(oldApp()['sw.js']); check(`sw-mögött:${sw}:tár`, sw === 'új' ? names.includes(v) && !names.includes(v0) : names.includes(v0) && !names.includes(v), names); }     // tényleg a várt Service Worker dolgozik
      for (const u of ['index.html', 'pages/lesson.html?id=l1', 'pages/tests.html', 'pages/exam.html']) {
        m.cached = m.server = was; await m.zero(page); await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(400);
        const h = await stopped(page); if (!check(`sw-mögött:${sw}:nem-indul:${u}`, m.script === 2 && m.refresh === 1 && !h.bad.length && !h.text && !m.sdk, { betöltés: m.script, frissítés: m.refresh, h, sdk: m.sdk, honnan: m.who })) break;
        if (sw === 'régi' && u !== 'index.html') { net.off = true; await page.click('#staleMain button').catch(() => {}); await waitHalt(page); const h2 = await stopped(page); check(`sw-mögött:hálózat-nélkül:${u}`, !h2.bad.length && !h2.text, h2); net.off = false; }   // a régi tár a régi app.js-t adja
        m.server = FRESH(); await m.zero(); await page.click('#staleMain button').catch(() => {}); check(`sw-mögött:${sw}:gomb-után-indul:${u}`, await started(page) && !m.other().length, m.other());
        // ellenpróba: itt elindul a belépés (az új Service Worker a Firebase fájljait a tárból is adhatja); a régi alatt a kéréseit is megvárjuk, ne a következő méréshez számítsanak
        check(`sw-mögött:${sw}:belépés-indul:${u}`, await settle(page, () => document.querySelectorAll('script[data-fb]').length >= 2), 'nem töltődik a Firebase'); for (let i = 0; i < 100 && sw === 'régi' && m.sdk < 2; i++) await page.waitForTimeout(40);
      }
    }
    const b = await T.raw(); check('sw-mögött:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b)); T.errors.length = 0;
  });
  /* ── Az app.js az oldalhoz való, de egy adatfájl nem ── régi, hiányzó, félbeszakadt vagy hibás. Az azonosítót (a fájl utolsó sora és az oldal data-id jele) az oldalőr veti össze. ── */
  const ALIEN = /^HanziFlow: hiányzó vagy nem ehhez az oldalhoz való adatfájl/, BROKE = /^(Unexpected|Invalid|missing|próba: futás közben)/, CORE = 'js/data/core.js', COURSE = 'js/data/course.js';
  const fresh = f => spoiled && f in spoiled ? spoiled[f] : read(f);
  // egy cím adatfájljai: a lap minden saját scriptje az app.js, az auth.js és a sync.js kivételével (nem a data-id szerint, hogy a hiányzó jel is kiderüljön)
  const needs = u => [...read(u.split('?')[0]).matchAll(/<script[^>]*\bsrc="(?:\.\.\/)?(js\/[^"?]+)/g)].map(x => x[1]).filter(f => !/\/(app|auth|sync)\.js$/.test(f));
  const ABORT = {}, OLD_CORE = () => oldApp()[CORE], OLD_COURSE = () => oldApp()[COURSE];
  // mindaz, ami egy adatfájl helyén jöhet; a „későbbi" és a „más tartalom" csak az azonosítójában tér el, így csak annak az összevetése veheti észre
  const wrongs = f => { const s = fresh(f), cut = s.lastIndexOf('\nvar HANZIFLOW_ID_') + 1, id = /'(\d+-[0-9a-f]{12})'/.exec(s.slice(cut))[1], all = oldVersions(f);
    return { 'a main régi fájlja': oldApp()[f], 'a legelső kiadott': all[all.length - 1], 'hiányzik': null, 'nem jön meg': ABORT, 'üres': '', 'félbeszakadt': s.slice(0, s.length >> 1), 'csak az utolsó sora hiányzik': s.slice(0, cut),
      'HTML érkezik helyette': read('index.html'), 'futás közben leáll': "throw new Error('próba: futás közben');\n" + s, 'későbbi kiadás': s.slice(0, cut) + s.slice(cut).replace(id, (+NOW + 1) + id.slice(id.indexOf('-'))), 'azonos szám, más tartalom': s.slice(0, cut) + s.slice(cut).replace(id, NOW + '-000000000000') }; };
  // Mint a mixed(), de az app.js jó, és az adatfájlok útját vezeti: cached = a gyorstárban, server = a tárhelyen (csak a 'reload' módú lekérés frissít). A felhőben előre van mentett adat,
  // egy másik eszközről is; itt pedig fel nem töltött kör. Ha a szinkron elindulna, mindkettő megváltozna.
  async function dataMix(T, signedIn) {
    const m = await mixed(T, FRESH(), FRESH(), signedIn); Object.assign(m, { data: {}, loads: {}, renew: {}, reads: 0 });
    const was = m.db.read; m.db.read = (...a) => { m.reads++; return was(...a); };
    await T.ctx.route(/\/js\/(data\/\w+|pinyin)\.js(\?|$)/, route => {
      const q = route.request(), f = new URL(q.url()).pathname.replace('/HanziFlow/', ''), d = m.data[f]; let page = true; try { q.frame(); } catch (e) { page = false; }
      if (!d || T.net.off || (!page && !/\?v=/.test(q.url()))) return route.fallback();                       // a Service Worker telepítéskor a tárhelyről tölt
      if (q.headers()['x-mod'] === 'reload') { m.renew[f] = (m.renew[f] || 0) + 1; d.cached = d.server; } else m.loads[f] = (m.loads[f] || 0) + 1;
      return d.cached === ABORT ? route.abort('connectionreset') : route.fulfill(d.cached === null ? { status: 404, body: '' } : { contentType: 'text/javascript; charset=utf-8', body: d.cached });
    });
    m.bad = (files, healed) => { m.data = Object.fromEntries(Object.keys(files).map(f => [f, { cached: files[f], server: healed ? fresh(f) : files[f] }])); };
    m.count = async p => { await m.zero(p); m.loads = {}; m.renew = {}; m.reads = 0; };
    m.quiet = () => !m.auth && !m.sdk && !m.reads && m.db.writes === m.wrote;                                  // sem belépés, sem Firebase-letöltés, sem olvasás, sem írás
    m.odd = () => T.errors.filter(e => !ALIEN.test(e) && !BROKE.test(e));
    m.fill = async () => {
      await T.go('__tanu.html'); await T.put(old()); await T.put(OTHER);
      if (signedIn) { await T.go('index.html'); await page0(T, m); await T.go('__tanu.html');
        const far = m.db.docs[DOC], log = J(far.data[SES]); far.data[SES] = JSON.stringify(log.concat({ ...log[0], id: 'tavoli-kor' })); }
      const own = J((await T.raw())[SES]); await T.put({ [SES]: own.concat({ ...own[0], id: 'helyi-kor' }) });
      m.wrote = m.db.writes; m.cloud = JSON.stringify(m.db.docs); await T.page.evaluate(() => sessionStorage.clear()); T.errors.length = 0; return T.raw();
    };
    m.same = async (check, id, a) => { const b = await T.raw(); check(id + ':helyi-adat', !same(a, b).length && Object.keys(a).length > 8, same(a, b)); check(id + ':távoli-adat', JSON.stringify(m.db.docs) === m.cloud && m.db.writes === m.wrote, `${m.db.writes - m.wrote} írás`); };
    return m;
  }
  const page0 = async (T, m) => { await settle(T.page, () => window.HanziFlowSync && !!HanziFlowSync.getUser()); await T.page.evaluate(() => HanziFlowSync.syncNow()); if (!m.db.docs[DOC]) throw new Error('nincs mentés a hamis felhőben'); };
  // egy hibás párosítás egy címen: egyszer magától újratölt, utána leállva marad, és semmi nem indul el
  async function refuses(T, m, check, id, u, bad) {
    await m.count(T.page); await T.go(u).catch(() => {}); await waitHalt(T.page); await T.page.waitForTimeout(150);
    // körbe-körbe újratöltő lapot kérdezni sem lehet, ezért ez az első
    if (!check(`${id}:egy-újratöltés:${u}`, m.script === 2 && bad.every(f => m.loads[f] === 2 && m.renew[f] === 1), { app: m.script, adat: m.loads, frissítés: m.renew })) return false;
    const h = await stopped(T.page), seen = T.errors.filter(e => ALIEN.test(e));
    check(`${id}:nem-indul:${u}`, !h.bad.length && !m.odd().length && seen.length === 2 && bad.every(f => seen.every(e => e.includes(f.split('/').pop()))), { fut: h.bad, hiba: m.odd(), jelzés: seen });
    check(`${id}:üzenet:${u}`, !h.text, h.text); check(`${id}:nincs-Firebase:${u}`, m.quiet(), { belépés: m.auth, letöltés: m.sdk, olvasás: m.reads, írás: m.db.writes - m.wrote });
    await T.page.evaluate(() => sessionStorage.removeItem('hf_page_v')).catch(() => {}); return true;
  }
  const PAIRS = { 'régi core.js, új course.js': () => ({ [CORE]: OLD_CORE() }), 'új core.js, régi course.js': () => ({ [COURSE]: OLD_COURSE() }), 'mindkettő régi': () => ({ [CORE]: OLD_CORE(), [COURSE]: OLD_COURSE() }) };

  add('adatfájl: régi core.js és course.js', async (T, check) => {
    const { page } = T, m = await dataMix(T, true), a = await m.fill();
    for (const name of Object.keys(PAIRS)) {
      const files = PAIRS[name](), hit = ADDRESSES.filter(u => needs(u).some(f => f in files)); check(`adat:${name}:oldalak`, hit.length === (CORE in files ? 13 : 5), hit.length + ' cím');
      m.bad(files); for (const u of hit) if (!await refuses(T, m, check, 'adat:' + name, u, needs(u).filter(f => f in files))) return;
    }
    // a lecke, a dolgozat, a próbavizsga és a statisztika: a gomb után, 1,5 mp múlva és a lap elhagyásakor sem történik semmi, amíg a tárhelyen is a régi fájl van
    m.bad(PAIRS['mindkettő régi']());
    for (const u of ['pages/lesson.html?id=l110', 'pages/tests.html', 'pages/exam.html', 'pages/stats.html']) {
      await m.count(page); await T.go(u).catch(() => {}); await waitHalt(page); const n = m.script; await page.click('#staleMain button').catch(() => {}); await waitHalt(page); await page.waitForTimeout(1500);
      await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('beforeunload')); window.dispatchEvent(new Event('pagehide')); });
      const h = await stopped(page); check('adat:gomb:' + u, m.script === n + 1 && !h.bad.length && !h.text && m.quiet() && !m.odd().length, { betöltés: m.script - n, h, belépés: m.auth, hiba: m.odd() });
    }
    await m.same(check, 'adat:régi', a); check('adat:munkamenet-tár', await page.evaluate(() => Object.keys(sessionStorage).join()) === 'hf_page_v', await page.evaluate(() => Object.keys(sessionStorage)));
    // amint a tárhelyen már az új fájl van, a gomb elindítja; a szinkron is dolgozik, és mindkét eszköz köre megmarad
    m.bad(PAIRS['mindkettő régi'](), true); await m.count(); await page.click('#staleMain button').catch(() => {}); check('adat:gomb-után-indul', await started(page) && !m.odd().length, m.odd());
    await settle(page, () => window.HanziFlowSync && !!HanziFlowSync.getUser()); await page.evaluate(() => HanziFlowSync.syncNow()); const b = await T.raw(), ids = J(b[SES]).map(x => x.id), up = J(m.db.docs[DOC].data[SES]).map(x => x.id);
    check('adat:utána-szinkron', !kept(a, b).length && m.db.writes > m.wrote && ['helyi-kor', 'tavoli-kor'].every(x => ids.includes(x) && up.includes(x)), { hiány: kept(a, b), írás: m.db.writes - m.wrote });
    // ahol a hibás fájl nem szerepel, ott az app rendesen indul: a védelem nem állít meg többet a kelleténél
    for (const name of Object.keys(PAIRS)) { const files = PAIRS[name](); m.bad(files); for (const u of ADDRESSES.filter(u => !needs(u).some(f => f in files))) { await m.count(page); await T.go(u); check(`adat:${name}:nem-érintett:${u}`, await started(page) && m.script === 1 && !T.errors.length, T.errors); } }
    T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  // [feladat, fájl → címek]: minden adatfájl minden hibája azon az oldalon, ahol használjuk
  [['hiányzó vagy hibás core.js', { [CORE]: ['index.html', 'pages/path.html', 'pages/stats.html', 'pages/lesson.html?id=l1'] }], ['hiányzó vagy hibás course.js', { [COURSE]: ['pages/lesson.html?id=l110', 'pages/lesson.html?review=1', 'pages/pinyin.html', 'pages/tests.html'] }],
    ['a többi adatfájl', { 'js/data/exam.js': ['pages/exam.html', 'pages/exam.html?step=exam-hsk6'], 'js/data/tests.js': ['pages/tests.html'], 'js/data/measure.js': ['pages/measure.html'], 'js/data/sentence.js': ['pages/sentence.html'], 'js/data/numbers.js': ['pages/numbers.html'], 'js/data/tones.js': ['pages/tones.html'], 'js/pinyin.js': ['pages/pinyin.html'] }]
  ].forEach(([name, map]) => add('adatfájl: ' + name, async (T, check) => {
    const m = await dataMix(T, true), a = await m.fill(), short = f => f.split('/').pop();
    for (const f of Object.keys(map)) { const set = wrongs(f); for (const kind of Object.keys(set)) { m.bad({ [f]: set[kind] }); for (const u of map[f]) if (!await refuses(T, m, check, `adat:${short(f)}:${kind}`, u, [f])) return; } }
    await m.same(check, 'adat:' + name, a); T.errors.length = 0;
  }, { serviceWorkers: 'block' }));

  add('adatfájl: a gyorstárból magától helyreáll', async (T, check) => {
    const { page } = T, m = await dataMix(T, false), a = await m.fill(), CASES = Object.keys(PAIRS).map(n => [n, PAIRS[n]()]).concat([['hiányzó core.js', { [CORE]: null }], ['félbeszakadt course.js', { [COURSE]: fresh(COURSE).slice(0, 90000) }]]);
    for (const [name, files] of CASES) for (const u of ADDRESSES.filter(u => needs(u).some(f => f in files))) {
      m.bad(files, true); await m.count(page); await T.go(u).catch(() => {}); const ok = await started(page), hit = needs(u).filter(f => f in files);
      if (!check(`adat-helyreáll:${name}:${u}`, ok && m.script === 2 && hit.every(f => m.loads[f] === 2 && m.renew[f] === 1) && !m.odd().length, { app: m.script, adat: m.loads, hiba: m.odd() })) break;
      check(`adat-helyreáll:jel:${name}:${u}`, await page.evaluate(() => sessionStorage.getItem('hf_page_v') === null), 'megmaradt: a következő kiadásnál elmaradna az automatikus újratöltés');
    }
    const b = await T.raw(); check('adat-helyreáll:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b));
    // utána a lecke, a dolgozat és a próbavizsga végig használható
    m.bad(PAIRS['mindkettő régi'](), true); await T.go('pages/lesson.html?id=l2').catch(() => {}); await started(page); await T.play(page, 'lesson', 'l2'); await T.play(page, 'test');
    await T.go('pages/exam.html'); await page.click('#exStart'); check('adat-helyreáll:próbavizsga', await settle(page, () => !!document.querySelector('#exCard .ex-option')), 'nem indult el'); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('adatfájl: nincs sessionStorage, kis telefon, sötét téma', async (T, check) => {
    const m = await dataMix(T, true); let a = await m.fill(); await T.put({ hanziflow_theme: 'ink' }); a = await T.raw();
    const USE = [['pages/stats.html', { [CORE]: OLD_CORE() }], ['pages/lesson.html?id=l110', { [COURSE]: OLD_COURSE() }], ['pages/tests.html', { [CORE]: OLD_CORE(), [COURSE]: OLD_COURSE() }], ['pages/exam.html', { 'js/data/exam.js': null }]];
    for (const kind of Object.keys(BROKEN)) {
      const p = await T.ctx.newPage(); p.on('pageerror', e => T.errors.push(e.message)); await p.addInitScript(BROKEN[kind]);
      for (const [u, files] of USE) {
        const id = kind + ':' + u; m.bad(files); await m.count(p); await p.goto(BASE + u).catch(() => {}); await waitHalt(p); await p.waitForTimeout(500);
        if (!check('adat-tároló:nem-tölt-újra:' + id, m.script === 1 && Object.keys(files).every(f => m.loads[f] === 1 && !m.renew[f]), { app: m.script, adat: m.loads })) break;
        const h = await stopped(p); check('adat-tároló:nem-indul:' + id, !h.bad.length && !m.odd().length && m.quiet(), { fut: h.bad, hiba: m.odd(), belépés: m.auth }); if (!check('adat-tároló:üzenet:' + id, !h.text, h.text)) break;
        check('adat-tároló:sötét:' + id, await p.evaluate(() => getComputedStyle(document.getElementById('staleMain')).backgroundColor === 'rgb(10, 17, 48)'), 'nem sötét');
        // a gomb hibás tárhelynél sem indít körbe: egy koppintás egy újratöltés
        await p.click('#staleMain button').catch(() => {}); await waitHalt(p); await p.waitForTimeout(300); check('adat-tároló:gomb-egy-újratöltés:' + id, m.script === 2 && m.quiet(), { app: m.script });
      }
      await p.close();
    }
    await m.same(check, 'adat-tároló', a);
    for (const kind of Object.keys(BROKEN)) {                 // amint a tárhelyen jó a fájl, a gomb elindítja
      const p = await T.ctx.newPage(); p.on('pageerror', e => T.errors.push(e.message)); await p.addInitScript(BROKEN[kind]);
      for (const [u, files] of USE) { m.bad(files, true); await m.count(p); await p.goto(BASE + u).catch(() => {}); await waitHalt(p); await p.click('#staleMain button').catch(() => {}); check(`adat-tároló:gomb-után-indul:${kind}:${u}`, await started(p) && m.script === 2 && !m.odd().length, { app: m.script, hiba: m.odd() }); }
      await p.close();
    }
    check('adat-tároló:semmi-nem-veszett-el', !kept(a, await T.raw()).length, kept(a, await T.raw())); T.errors.length = 0;
  }, { serviceWorkers: 'block', viewport: { width: 320, height: 568 } });

  add('adatfájl: a valódi Firebase-letöltés sem indul el', async (T, check) => {       // hamis Firebase nélkül: az auth.js maga töltené le az SDK-t
    const { page } = T, m = await dataMix(T, false), a = await m.fill(), CASES = Object.keys(PAIRS).map(n => [n, PAIRS[n]()]).concat([['hiányzó exam.js', { 'js/data/exam.js': null }], ['félbeszakadt core.js', { [CORE]: fresh(CORE).slice(0, 9000) }]]);
    for (const [name, files] of CASES) for (const u of ['index.html', 'pages/lesson.html?id=l110', 'pages/tests.html', 'pages/exam.html'].filter(u => needs(u).some(f => f in files))) {
      m.bad(files); await m.count(page); await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(1400); const h = await stopped(page);
      check(`adat-letöltés:${name}:${u}`, !m.sdk && !h.bad.length && !h.text, { letöltés: m.sdk, h }); await page.evaluate(() => sessionStorage.clear());
    }
    check('adat-letöltés:adat', !same(a, await T.raw()).length, same(a, await T.raw()));
    m.data = {}; await m.count(page); await T.go('pages/tests.html'); for (let i = 0; i < 100 && !m.sdk; i++) await page.waitForTimeout(40); check('adat-letöltés:ellenpróba', m.sdk > 0, 'jó fájlokkal sem indul el a letöltés: a próba nem mér semmit'); T.errors.length = 0;
  }, { serviceWorkers: 'block' });

  add('adatfájl: Service Worker mögött', async (T, check) => {
    const { page, net } = T, m = await dataMix(T, false); m.cached = m.server = oldApp()['js/app.js']; T.main(); await T.go('__tanu.html'); await T.put(old()); await T.go('index.html'); await page.waitForFunction(() => navigator.serviceWorker.controller); m.cached = m.server = FRESH(); const a = await T.raw();
    const USE = [['pages/stats.html', { [CORE]: OLD_CORE() }], ['pages/lesson.html?id=l110', { [COURSE]: OLD_COURSE() }], ['pages/tests.html', { [CORE]: OLD_CORE(), [COURSE]: OLD_COURSE() }]];
    for (const sw of ['régi', 'új']) {
      m.data = {}; T.release(); if (sw === 'új') { await T.sw('?uj'); await page.waitForFunction(() => /\?uj$/.test((navigator.serviceWorker.controller || {}).scriptURL)); check('adat-sw:csere-lezajlott', await T.calm(), 'az app saját Service Workere nem vette át a lapot'); }
      for (const [u, files] of USE) {
        m.bad(files); await m.count(page); await T.go(u).catch(() => {}); await waitHalt(page); await page.waitForTimeout(400); const h = await stopped(page), all = Object.keys(files);
        if (!check(`adat-sw:${sw}:nem-indul:${u}`, all.every(f => m.loads[f] === 2 && m.renew[f] === 1) && !h.bad.length && !h.text && !m.sdk, { adat: m.loads, frissítés: m.renew, h, letöltés: m.sdk })) break;
        m.bad(files, true); await m.count(); await page.click('#staleMain button').catch(() => {}); check(`adat-sw:${sw}:gomb-után-indul:${u}`, await started(page) && !m.odd().length, m.odd());
        check(`adat-sw:${sw}:belépés-indul:${u}`, await settle(page, () => document.querySelectorAll('script[data-fb]').length >= 2), 'nem töltődik a Firebase'); for (let i = 0; i < 100 && sw === 'régi' && m.sdk < 2; i++) await page.waitForTimeout(40);
      }
    }
    // Hálózat nélkül, hiányosan frissült offline-tárral (egy régi adatfájl maradt benne): megáll, és nem tölt újra körbe; hálózattal a gomb rendbe hozza, utána hálózat nélkül is indul.
    m.data = {}; const poison = v => page.evaluate(async ([f, v]) => { const n = (await caches.keys()).find(k => /^hanziflow-.*-shell$/.test(k)); await (await caches.open(n)).put('/HanziFlow/' + f, new Response(v, { headers: { 'content-type': 'text/javascript; charset=utf-8' } })); }, [CORE, v]);
    await T.go('__tanu.html'); await poison(OLD_CORE()); await m.count(page); let turns = 0; const tick = q => { if (q.isNavigationRequest() && q.frame() === page.mainFrame()) turns++; }; page.on('request', tick);
    net.off = true; await T.go('pages/stats.html').catch(() => {}); await waitHalt(page); await page.waitForTimeout(600); const h = await stopped(page); check('adat-sw:hálózat-nélkül:nem-indul', !h.bad.length && !h.text && turns === 2, { h, betöltés: turns });
    net.off = false; await page.click('#staleMain button').catch(() => {}); check('adat-sw:hálózat-nélkül:gomb-után-indul', await started(page), await page.title()); page.off('request', tick); await settle(page, () => document.querySelectorAll('script[data-fb]').length >= 2);
    net.off = true; T.errors.length = 0; for (const u of ['pages/stats.html', 'pages/lesson.html?id=l110', 'pages/exam.html']) { await T.go(u); check('adat-sw:hálózat-nélkül:jó-tárral-indul:' + u, await started(page) && !T.errors.length, T.errors); } net.off = false;
    const b = await T.raw(); check('adat-sw:adat', !Object.keys(a).some(k => a[k] !== b[k] && !VIEWED.includes(k)), same(a, b)); T.errors.length = 0;
  });

  // A másik irány: a main régi oldala és régi app.js-e mellé az új adatfájlok kerülnek. Az azonosító sora ott nem számít, a régi app változatlanul működik.
  add('adatfájl: régi oldal és régi app.js új adatfájlokkal', async (T, check) => {
    const { page } = T; await T.go('__tanu.html'); await T.put(old()); const a = await T.raw(); T.main(Object.fromEntries(['js/pinyin.js'].concat(Object.keys(oldApp()).filter(f => f.startsWith('js/data/'))).map(f => [f, fresh(f)])));
    for (const u of REPLACED.filter(u => !/path\.html/.test(u))) { T.errors.length = 0; await T.go(u); await page.waitForTimeout(120); check('régi-lap-új-adat:' + u, await T.isOld(page) && !T.errors.length && !await page.evaluate(() => document.getElementById('staleMain')), T.errors); }
    await T.play(page, 'lesson', 'l2'); await T.play(page, 'round'); await T.play(page, 'test'); check('régi-lap-új-adat:adat', !kept(a, await T.raw()).length, kept(a, await T.raw()));
  }, { serviceWorkers: 'block' });
  return jobs;
};
