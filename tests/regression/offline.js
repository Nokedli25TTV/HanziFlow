// Offline mód: a valódi sw.js települ egy https:// címen (Service Worker csak ott indul), a hálózatot a net kapcsolója adja és veszi el.
// Telepítés, tárak, megnyitás hálózat nélkül, mentés offline, visszatérő hálózat, frissítés, félbemaradt frissítés. Valódi telefont nem próbál.
const fs = require('fs'), path = require('path');
const { read, ROOT, COURSE_FILES } = require('../lib/load');
const APP = 'https://hanziflow.test/HanziFlow/';
const PAGES = ['index.html'].concat(fs.readdirSync(path.join(ROOT, 'pages')).filter(f => f.endsWith('.html')).map(f => 'pages/' + f));
const VERSION = /CACHE_PREFIX \+ '([^']+)'/.exec(read('sw.js'))[1];
const mainOf = html => (/<main[^>]*\bid="(\w+)"/.exec(html) || [])[1];

// jobs(sw): sw = az sw.js szövege; az önteszt elrontott másolattal is lefuttatja
module.exports = (D, P, inScope, sw) => {
  const jobs = [];
  const add = (name, run) => {
    const seen = [], net = { off: false, files: sw ? { 'sw.js': sw } : {},
      other: (route, url) => { seen.push(url.host); return route.fulfill({ headers: { 'access-control-allow-origin': '*' }, contentType: url.host === 'fonts.googleapis.com' ? 'text/css' : 'text/javascript', body: '/* próba */' }); } };
    jobs.push({ name: 'offline:' + name, net, options: { serviceWorkers: 'allow' }, async run(page, r, t) {
      const go = (p, opt) => page.goto(APP + p, Object.assign({ waitUntil: 'load' }, opt));
      const tool = { net, seen, go, errors: t.errors,
        install: async () => { await go('index.html'); await page.waitForFunction(() => navigator.serviceWorker.controller && navigator.serviceWorker.controller.state === 'activated'); },
        caches: () => page.evaluate(async () => { const o = {}; for (const k of await caches.keys()) o[k] = (await (await caches.open(k)).keys()).map(q => q.url); return o; }),
        local: () => page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]))) };
      const ok = await run(page, r, tool);
      r.feature('Offline mód és frissítés', name, ok ? 'verified' : 'failed');
    } });
  };

  add('telepítés és tárak', async (page, r, t) => {
    // a NihonCore ugyanazon a címen fut: a tárához nem nyúlhatunk; a saját régi tárunk eltűnik
    await t.go('__tanu.html'); await page.evaluate(async () => { for (const k of ['nihoncore-v9-shell', 'hanziflow-v1-shell']) await (await caches.open(k)).put('/x', new Response('x')); });
    await t.install();
    const c = await t.caches(), shell = c[`hanziflow-${VERSION}-shell`] || [];
    let ok = r.check('offline:tárak', 'nihoncore-v9-shell' in c && !('hanziflow-v1-shell' in c), Object.keys(c).join());
    // minden, amit a lapok betöltenek, benne van az előtöltésben
    const need = new Set(PAGES.concat('manifest.webmanifest', COURSE_FILES));
    PAGES.forEach(p => { for (const m of read(p).matchAll(/(?:src|href)="((?:\.\.\/)?(?:js|css|img)\/[^"?#]+)"/g)) need.add(m[1].replace('../', '')); });
    const miss = [...need].filter(f => !shell.includes(APP + f));
    ok = r.check('offline:előtöltés', !miss.length, 'nincs az sw.js listáján: ' + miss) && ok;
    // betűk és könyvtárak: a második betöltéstől a tárban vannak, és onnan jönnek
    await page.reload(); await page.waitForTimeout(150); t.seen.length = 0; await page.reload(); await page.waitForTimeout(150);
    const run = (await t.caches())[`hanziflow-${VERSION}-runtime`] || [];
    return r.check('offline:betűk-könyvtárak', run.some(u => u.includes('fonts.googleapis.com')) && run.some(u => u.includes('cdn.jsdelivr.net')) && !t.seen.length, 'tár: ' + run + ' · hálózatra ment: ' + t.seen) && ok;
  });

  add('minden oldal hálózat nélkül', async (page, r, t) => {
    await t.install(); t.net.off = true;
    let ok = true;
    for (const p of PAGES) {
      await t.go(p); const want = mainOf(read(p));
      ok = r.check('offline:oldal:' + p, (await page.title()) === (/<title>([^<]*)/.exec(read(p)) || [])[1] && (!want || await page.locator('#' + want).count()), 'más oldal nyílt meg: ' + await page.title()) && ok;
    }
    // még soha meg nem nyitott lecke és szűrt szókincs: a cím paraméterével is a saját oldala jön
    for (const id of ['l1', 'l20', 'l40', 'l57', 'l80', 'l110']) {
      const L = D.HANZIFLOW_COURSE.find(l => l.id === id); await t.go(`pages/lesson.html?id=${id}`);
      ok = r.check('offline:lecke:' + id, await page.locator('#lessonMain').count() && (await page.innerText('#lessonMain')).includes(L.title), 'nem a lecke nyílt meg: ' + await page.title()) && ok;
    }
    await t.go('pages/vocab.html?level=3');
    ok = r.check('offline:paraméter', await page.locator('#vocabMain').count() > 0, await page.title()) && ok;
    // ismeretlen cím: a kezdőlapra visz, működő hivatkozásokkal
    await t.go('pages/nincs-ilyen.html');
    return r.check('offline:ismeretlen', page.url() === APP + 'index.html' && await page.locator('#homeMain').count() > 0, page.url()) && ok;
  });

  add('dolgozat és napi leckeismétlés hálózat nélkül', async (page, r, t) => {
    await t.install(); t.net.off = true;
    // dolgozat és napi leckeismétlés: a leckéik szintje csak az indításkor kell, hálózat nélkül is
    await t.go('pages/tests.html'); await page.click('#tsLobby [data-level="5"]'); await page.click('#tsLobby [data-test="h5b"]');
    const ok = r.check('offline:dolgozat', await page.waitForSelector('#tsCard .ex-option').then(() => true, () => false), 'nem indult el');
    await page.evaluate(() => localStorage.setItem('hanziflow_srs_v1', '{"lesson:l33:2":{"box":1,"reps":1,"lapses":0,"lastTs":1,"nextDueTs":2}}'));
    await t.go('pages/lesson.html?review=1'); await page.click('#lqStart');
    return r.check('offline:leckeismétlés', await page.waitForFunction(() => _lesson.run.cards.length === 1).then(() => true, () => false), 'nem indult el') && ok;
  });

  add('tanulás és mentés offline, visszatérő hálózattal', async (page, r, t) => {
    await t.install(); t.net.off = true;
    await t.go('pages/vocab.html');
    await page.evaluate(() => { HanziFlowVocab.review({ id: HANZIFLOW_VOCAB[0][0] + '|' + HANZIFLOW_VOCAB[0][1].replace(/[\s·'’]/g, ''), lessons: [1] }, 3); HanziFlowStats.recordSession({ module: 'tones', mode: 'hear', results: [{ correct: true }], startTs: Date.now() }); });
    const was = await t.local();
    await t.go('pages/stats.html'); await page.click('.stats-tab[data-tab="history"]');
    let ok = r.check('offline:mentés', await page.locator('.st-empty').count() === 0 && was.includes('hanziflow_vocab_v1') && (await t.local()) === was, 'az offline kör nem látszik, vagy elveszett');
    // visszajön a hálózat: a friss fájl jön, nem a tárolt, és ettől kezdve offline is az új
    t.net.off = false; t.net.files['pages/stats.html'] = read('pages/stats.html').replace(/<title>[^<]*/, '<title>Friss');
    await t.go('pages/stats.html'); const on = await page.title(); t.net.off = true; await t.go('pages/stats.html?x=1');
    ok = r.check('offline:visszatérő-hálózat', on === 'Friss' && (await page.title()) === 'Friss', on + ' / ' + await page.title()) && ok;
    return r.check('offline:adat-marad', (await t.local()) === was, 'a hálózat visszatérése adatot változtatott') && ok;
  });

  add('frissítés új változatra', async (page, r, t) => {
    await t.install(); await page.evaluate(() => { localStorage.setItem('hanziflow_goal_v1', '{"daily":25}'); });
    await page.reload(); const was = await t.local();
    // A böngésző saját frissítés-ellenőrzése (reg.update) kikerüli a teszt elfogását, ezért az új sw.js új címmel kerül ugyanarra a
    // hatókörre: a telepítés, az aktiválás és az eseményei ugyanazok.
    const update = v => page.evaluate(async v => { const g = await navigator.serviceWorker.register('/HanziFlow/sw.js?' + v, { scope: '/HanziFlow/' }), w = g.installing;
      if (w) await new Promise(f => { const end = () => ['redundant', 'activated'].includes(w.state) && f(); w.addEventListener('statechange', end); end(); }); return w ? w.state : 'nincs új'; }, v);
    // félbemaradt frissítés: az új változat egyik fájlja nem tölthető le → a régi marad érvényben, és offline is működik
    const next = (v, extra) => (sw || read('sw.js')).replace(VERSION, v).replace("'./index.html',", "'./index.html'," + (extra || ''));
    t.net.files['sw.js'] = next('v-hibas', "'./js/nincs.js',"); t.net.files['js/nincs.js'] = null;
    const half = await update('hibas');
    t.net.off = true; await t.go('pages/lesson.html');
    let ok = r.check('frissítés:félbemaradt', half === 'redundant' && (await page.locator('#lessonMain').count()) > 0 && Object.keys(await t.caches()).includes(`hanziflow-${VERSION}-shell`), Object.keys(await t.caches()).join());
    // sikeres frissítés: sáv jelenik meg, a gombja újratölt, a régi tár eltűnik, a tanulói adat marad
    t.net.off = false; t.net.files['sw.js'] = next('v-uj'); await t.go('index.html');
    await page.evaluate(() => { window.regi = true; }); await update('uj');
    const btn = page.locator('#hf-toast-sw-update button', { hasText: 'Frissítés' }); await btn.waitFor();
    await page.evaluate(async () => { const end = Date.now() + 8000; while (!(await caches.keys()).every(k => !k.startsWith('hanziflow-') || k.startsWith('hanziflow-v-uj')) && Date.now() < end) await new Promise(f => setTimeout(f, 40)); });      // az új változat már átvette az irányítást
    await btn.click();
    ok = r.check('frissítés:gomb', await page.waitForFunction(() => !window.regi && document.readyState === 'complete', null, { timeout: 3000 }).then(() => true, () => false), 'a „Frissítés" gomb nem tölti újra az oldalt') && ok;
    ok = r.check('frissítés:tárak', Object.keys(await t.caches()).filter(k => k.startsWith('hanziflow-')).every(k => k.startsWith('hanziflow-v-uj')), Object.keys(await t.caches()).join()) && ok;
    const kept = await t.local();
    ok = r.check('frissítés:adat-marad', kept === was, 'a frissítés adatot változtatott: ' + kept) && ok;
    t.net.off = true; await t.go('pages/lesson.html?id=l3');
    return r.check('frissítés:offline', (await page.locator('#lessonMain').count()) > 0, await page.title()) && ok;
  });
  return jobs;
};
