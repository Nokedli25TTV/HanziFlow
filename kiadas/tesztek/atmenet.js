// A külön felületi kiadás átmenete, a main valódi kódjával (tests/lib/old-app.js): frissítés a valódi Service Workerrel, visszaállítás a régire,
// régi és új lap egyszerre, ugyanaz a fiók régi és új változatú eszközön, és a böngésző gyorstára miatt kevert fájlok. A felhő hamis.
const { read } = require('../lib/load'), cloud = require('../lib/cloud'), attach = require('../lib/fb-page'), oldApp = require('../lib/old-app');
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
    const back = oldApp()['sw.js'].replace(v0, 'v66-vissza'); T.main({ 'sw.js': back }); await T.go('index.html'); check('vissza:sw', (await T.sw('?vissza')) === 'activated', 'nem települt');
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
  return jobs;
};
