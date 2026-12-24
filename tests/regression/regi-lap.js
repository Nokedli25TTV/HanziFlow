// Egy böngészőben egyszerre a kiadás előtti app (a main valódi kódja, tests/lib/old-app.js) és az új: a törlés előtt megnyitott régi lap a lapjelet nem ismeri,
// és a közös tárolóba tovább ír. Amit ment, sem itt, sem a felhőben nem jelenhet meg újra. A felhő hamis, a szabályfájl a valódi (tests/lib/fb-page.js).
// A „sw:" próbák https:// címen, a valódi sw.js-sel: a törlés után a régi lapot az újratölti, az új változatú lapokhoz nem nyúl.
const { read } = require('../lib/load'), cloud = require('../lib/cloud'), attach = require('../lib/fb-page'), oldApp = require('../lib/old-app'), { BASE: HTTP } = require('../lib/browser');
const APPS = 'users/u1/apps/', MARK = APPS + 'hanziflow-torles', EPOCH = 'hanziflow_sync_epoch';
const SES = 'hanziflow_sessions_v1', PATH = 'hanziflow_path_v1', SRS = 'hanziflow_srs_v1', TONES = 'hanziflow_tones_profile_v1', TESTS = 'hanziflow_tests_profile_v1', POS = 'hanziflow_lesson_pos_v1';
const OTHERS = { nihoncore_path_v1: '{"steps":{"n5":1}}', nihoncore_sessions_v1: '[1]', nc_theme: 'ink', hanziflow_theme: 'ink', hanziflow_audio_on: '1' };
const old = () => JSON.parse(read('tests/fixtures/regi-mentes.json'));
const J = x => JSON.parse(x || 'null');

// a régi lapokon, a régi app saját gombjaival
const PLAY = {
  // egy lecke: végig a lapokon, majd az ellenőrző kör
  async lesson() {
    const T = window.__T, L = window._lesson; L.showLap(L.steps.laps.length - 1); document.getElementById('lqStart').click();
    for (let i = 0, n = L.run.cards.length; i < n; i++) { const c = L.run.cards[i]; document.querySelectorAll('#lqCard .cj-option')[c.options.indexOf(c.q.a)].click(); document.getElementById('lqNext').click(); if (i + 1 < n) await T.until(() => L.run.idx === i + 1); }
  },
  // egy gyakorló kör
  async round() {
    const T = window.__T, run = window._tones.run; document.getElementById('tonesStart').click();
    for (let i = 0, n = run.cards.length; i < n; i++) { document.querySelector('#tonesCard .dont-know-btn').click(); const b = [...document.querySelectorAll('.conj-feedback button')].pop(); if (b) b.click(); if (i + 1 < n) await T.until(() => run.cardIdx === i + 1); }
  },
  // egy dolgozat: a statisztika és a jegyek
  async test() {
    const T = window.__T, E = window._tests; document.querySelector('#tsLobby [data-test="h1a"]').click(); await T.until(() => E.run.qs.length);
    for (let i = 0, n = E.run.qs.length; i < n; i++) { document.querySelectorAll('#tsCard .ex-option')[E.run.qs[i].right].click(); document.getElementById('tsNext').click(); }
  }
};
const PAGES = { lesson: 'pages/lesson.html?id=l2', round: 'pages/tones.html', test: 'pages/tests.html' };
const WRITES = { lesson: [PATH, SES, SRS], round: [TONES, SES], test: [TESTS, SES] };

// spoiled: { fájl: szöveg } — az új változat elrontott fájljai (önteszt)
module.exports = (D, P, inScope, spoiled) => {
  const jobs = [], add = (name, f, https) => { const net = { off: false, files: {} }, BASE = https ? HTTP.replace('http:', 'https:') : HTTP; jobs.push({ name: 'régi-lap:' + name, net, options: https ? { serviceWorkers: 'allow' } : {}, async run(page, r, t) {
    let ok = true;
    const check = (id, good, detail) => { ok = r.check('régi-lap:' + id, good, typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 700)) && ok; return good; };
    const db = cloud(), ctx = page.context(), st = await attach(ctx, db, { user: 'u1' });
    const T = {
      db, st, check, t, page, net, BASE,
      wait: async (f, what) => { for (let i = 0; i < 150; i++) { if (await f()) return true; await page.waitForTimeout(40); } check(what, false, 'hat másodperc alatt sem történt meg'); return false; },
      raw: v => t.stored().then(async () => { const w = await ctx.newPage(); await w.goto(BASE + '__tanu.html'); await w.evaluate(x => Object.keys(x).forEach(k => localStorage.setItem(k, x[k])), v); await w.close(); }),
      // régi lapok: a kiszolgáló még a régi változatot adja; utána kiadás, onnantól minden új lap az új kódot kapja
      openOld: async kinds => { net.files = oldApp(); const tabs = {}; for (const k of kinds) { const p = tabs[k] = await ctx.newPage(); p.on('dialog', d => d.accept()); await p.goto(BASE + PAGES[k]); check('régi-kód:' + k, await p.evaluate(() => !!window.HanziFlowSync && !HanziFlowSync.eraseAll), 'nem a régi app nyílt meg'); } return tabs; },
      release: () => { net.files = Object.assign({}, spoiled); },
      tab: async url => { const p = await ctx.newPage(); p.on('dialog', d => d.accept()); await p.goto(BASE + url); return p; },
      isNew: p => p.evaluate(() => !!(window.HanziFlowSync && HanziFlowSync.eraseAll)).catch(() => false),
      sync: async p => { await p.waitForFunction(() => HanziFlowSync.getUser()); await p.evaluate(() => HanziFlowSync.syncNow()); },
      erase: async p => { const res = await p.evaluate(() => HanziFlowSync.eraseAll()); check('törlés', res.ok, res); await p.goto(BASE + 'index.html'); },
      // a régi lap ment: a próba csak akkor érvényes, ha a mentés tényleg megtörtént
      play: async (p, kind) => { const seen = await p.evaluate(async ([src, keys]) => { const was = {}, set = Storage.prototype.setItem; Storage.prototype.setItem = function (k) { was[k] = 1; return set.apply(this, arguments); }; await (0, eval)('({' + src + '})')[Object.keys((0, eval)('({' + src + '})'))[0]](); Storage.prototype.setItem = set; return keys.filter(k => !was[k]); }, [PLAY[kind].toString(), WRITES[kind]]); check('régi-ment:' + kind, !seen.length, 'a régi lap nem írta: ' + seen); },
      // amit az új app lát, és ami a tárolóban fizikailag ott van
      app: p => p.evaluate(ks => Object.fromEntries(ks.map(k => [k, localStorage.getItem(k)])), [SES, PATH, SRS, TONES, TESTS, POS]),
      empty: (what, s) => check(what, !(J(s[SES]) || []).length && !Object.keys((J(s[PATH]) || {}).steps || {}).length && !Object.keys(J(s[SRS]) || {}).length && !s[TONES] && !s[TESTS] && !Object.values(J(s[POS]) || {}).some(n => n > 0), Object.keys(s).filter(k => s[k]).map(k => k + '=' + s[k].slice(0, 90))),
      cloudClean: what => check(what, Object.keys(db.docs).filter(d => d.startsWith(APPS)).every(d => d === MARK || !/"(questionCount|best|lapses|attempts)\\*"/.test(JSON.stringify(db.docs[d]))), Object.keys(db.docs).map(d => d + ' ' + JSON.stringify(db.docs[d]).slice(0, 160)))
    };
    await f(T, page, check);
    r.feature('Régi app-változat nyitva maradt lapon, törlés után', name, ok ? 'verified' : 'failed');
  } }); };

  add('lecke, kör és dolgozat a törlés után', async (T, page, check) => {
    await T.t.seed(old()); await T.raw(OTHERS); T.db.docs['users/u1'] = { data: { nihoncore_path_v1: 'x' } };
    const tabs = await T.openOld(['lesson', 'round', 'test']); await T.wait(() => T.db.docs[APPS + 'hanziflow'], 'régi:feltöltés');
    T.release(); await page.goto(T.BASE + 'index.html'); await T.sync(page); await T.erase(page);
    for (const k of Object.keys(tabs)) await T.play(tabs[k], k);
    // újraindul az új változat, és szinkronizál
    await page.goto(T.BASE + 'pages/stats.html'); await T.sync(page); await T.sync(page);
    T.empty('helyben', await T.app(page)); T.cloudClean('felhő');
    const s = await T.t.stored();
    check('idegen-adat', Object.keys(OTHERS).every(k => s[k] === OTHERS[k]) && T.db.docs['users/u1'].data.nihoncore_path_v1 === 'x', 'a NihonCore adata változott');
  });

  // ── a valódi Service Workerrel ──
  // A böngésző saját frissítés-ellenőrzése kikerüli a teszt elfogását, ezért az új sw.js új címmel kerül ugyanarra a hatókörre (mint az offline.js-ben).
  const takeOver = p => p.evaluate(async () => { const now = navigator.serviceWorker, g = await now.register('/HanziFlow/sw.js?uj', { scope: '/HanziFlow/' }), w = g.installing || g.waiting || g.active;
    if (w.state !== 'activated') await new Promise(f => w.addEventListener('statechange', () => w.state === 'activated' && f())); });
  const under = p => p.waitForFunction(() => navigator.serviceWorker.controller && /\?uj$/.test(navigator.serviceWorker.controller.scriptURL));
  const seedHere = (p, v) => p.evaluate(v => Object.keys(v).forEach(k => localStorage.setItem(k, JSON.stringify(v[k]))), v);

  add('sw: a törlés újratölti a régi lapot, az újat nem', async (T, page, check) => {
    T.net.files = oldApp(); await page.goto(T.BASE + '__tanu.html'); await seedHere(page, old());
    const tabs = await T.openOld(['round', 'lesson']); await T.wait(() => T.db.docs[APPS + 'hanziflow'], 'sw:feltöltés');
    await tabs.round.waitForFunction(() => navigator.serviceWorker.controller); await tabs.round.click('#tonesStart');        // félbehagyott kör a régi lapon
    T.release(); await page.goto(T.BASE + 'index.html'); await T.sync(page); await takeOver(page); await under(page); await under(tabs.round); await under(tabs.lesson);
    check('sw:addig-nem-zavarja', !(await T.isNew(tabs.round)) && await tabs.round.evaluate(() => HanziFlowRound.isActive()), 'a frissítés törlés nélkül is újratöltötte a régi lapot');
    await T.erase(page);
    for (const k of ['round', 'lesson']) await T.wait(() => T.isNew(tabs[k]), 'sw:régi-lap-újratöltve:' + k);
    check('sw:ugyanott', tabs.lesson.url() === T.BASE + PAGES.lesson, tabs.lesson.url());
    await T.sync(page); T.empty('sw:helyben', await T.app(page)); T.cloudClean('sw:felhő');
    // később újra előkerül egy régi lap (például a Vissza gombbal): az első írása után az is eltűnik, a mellette tanuló új lap viszont háborítatlan
    const calm = await T.tab('pages/tones.html'); if (await calm.locator('.hf-exit-backdrop').count()) await calm.click('.hf-exit-no'); await calm.click('#tonesStart'); await calm.evaluate(() => { window.jel = 1; });
    const late = await T.openOld(['test']); T.release(); await T.play(late.test, 'test');
    await T.wait(() => T.isNew(late.test), 'sw:később-is');
    check('sw:új-lap-háborítatlan', await calm.evaluate(() => window.jel === 1 && HanziFlowRound.isActive()), 'az új változatú lapot is újratöltötte');
    T.empty('sw:később-helyben', await T.app(page));
  }, true);

  // ugyanez a törléstől függetlenül, csak a kérdés és a válasz: így az önteszt hibája is mindig ugyanott jelentkezik
  add('sw: az új változatú lap megmarad', async (T, page, check) => {
    // Itt nem kell leváltás (takeOver): az a lapok saját sw.js-ével még egyszer cserélődne, a megkérdezett példány 3 mp előtt leállna, és a próba üresen átmenne.
    T.release(); await page.goto(T.BASE + 'index.html');
    const calm = await T.tab('pages/tones.html'), mute = await T.tab('__tanu.html');                  // mute: nincs rajta app, a kérdésre biztosan nem felel
    const settled = p => p.evaluate(async () => { const g = await navigator.serviceWorker.getRegistration(), c = navigator.serviceWorker.controller; return !!g && !g.installing && !g.waiting && !!c && c.state === 'activated'; });
    for (const p of [page, calm, mute]) if (!await T.wait(() => settled(p), 'sw:nyugalomban')) return;
    await calm.click('#tonesStart'); for (const p of [calm, mute]) await p.evaluate(() => { window.jel = 1; });
    await page.evaluate(() => navigator.serviceWorker.controller.postMessage({ type: 'CLOSE_OLD_TABS' }));                    // a Service Worker 3 mp-ig vár a válaszra
    if (!await T.wait(() => mute.evaluate(() => !window.jel).catch(() => false), 'sw:néma-lap-újratöltve')) return;
    await page.waitForTimeout(1000);
    check('sw:új-lap-megmarad', await calm.evaluate(() => window.jel === 1 && HanziFlowRound.isActive()).catch(() => false), 'a Service Worker az új változatú lapot is újratöltötte');
    // terhelés alatt mérve: a várakozással életben tartott, épp leváltott Service Worker mellett minden negyedik oldalnyitás örökre elakadt, nélküle 90-ből egy sem
    check('sw:nem-tartja-fel-a-leváltást', !/waitUntil\(\s*closeOldTabs/.test(read('sw.js')), 'a lapok megkérdezése nem állhat waitUntil alatt (sw.js, CLOSE_OLD_TABS)');
  }, true);

  add('sw: fiók nélküli törlés, utána belépés', async (T, page, check) => {
    T.st.user = null; T.net.files = oldApp(); await page.goto(T.BASE + '__tanu.html'); await seedHere(page, old());
    const { round } = await T.openOld(['round']); await round.waitForFunction(() => navigator.serviceWorker.controller);
    T.release(); await page.goto(T.BASE + 'index.html'); await takeOver(page); await under(page); await under(round); await T.erase(page);
    await T.wait(() => T.isNew(round), 'sw:vendég:régi-lap-újratöltve');
    // a fiókban nem volt törlés: a szerver szabálya a régi appot itt nem állítaná meg
    T.st.user = 'u1'; await page.goto(T.BASE + 'index.html'); await round.goto(T.BASE + 'pages/tones.html'); await T.sync(round); await T.sync(page);
    T.empty('sw:vendég:helyben', await T.app(page)); T.cloudClean('sw:vendég:felhő');
  }, true);
  return jobs;
};
