// Ma esedékes: a kezdőlap közös áttekintője. A várt számok a mentett adatból jönnek, nem az app függvényeiből. A két ütemező külön marad:
// a szókincskör a leckekérdések tárolójához nem nyúlhat, és fordítva.
const VK = 'hanziflow_vocab_v1', LK = 'hanziflow_srs_v1', DAY = 86400000;
const day = ts => Math.floor((ts - new Date(ts).getTimezoneOffset() * 60000) / DAY);
const idOf = w => w[0] + '|' + w[1].replace(/[\s·'’]/g, '') + (w[5] > 1 ? '|' + w[5] : '');

module.exports = function (D) {
  const jobs = [], W = D.HANZIFLOW_VOCAB.filter(w => w[3][0] >= 1 && w[3][0] <= 5), now = Date.now();
  const path = { level: 'zero', steps: Object.fromEntries([0, 1, 2, 3, 4, 5].map(n => [`l${n}-lesson`, { best: 0.9, done: true, ts: 1 }])) };
  const card = (w, due, o) => Object.assign({ s: 4, d: 5, due: day(now) + due, t: now - 6 * DAY, n: 2, l: 0, f: day(now) - 9, L: w[3][0] }, o);
  const words = (due, later) => ({ cards: Object.fromEntries(W.slice(0, due + later).map((w, i) => [idOf(w), card(w, i < due ? -(i % 3) : 4)])), lessons: {} });
  const item = ms => ({ box: 2, reps: 2, lapses: 0, lastTs: now - 6 * DAY, nextDueTs: now + ms });
  const questions = (due, later) => Object.fromEntries(Array.from({ length: due + later }, (_, i) => [`lesson:l${1 + i % 3}:${Math.floor(i / 3)}`, item(i < due ? -DAY - i : 2 * DAY)]));
  const seed = (v, l) => ({ hanziflow_path_v1: path, hanziflow_vocab_settings_v1: { dir: 'zh', perDay: 0, size: 20 }, [VK]: v, [LK]: l });
  // amit a tanuló lát: összeg, a két sor, a gomb
  const shown = page => page.evaluate(() => { const c = document.querySelector('.dash-today'), t = e => e ? e.innerText.replace(/\s+/g, ' ').trim() : '', go = c.querySelector('#todayGo');
    return { total: t(c.querySelector('.dash-due')), vocab: t(c.querySelector('[data-kind="vocab"] .today-n')), lesson: t(c.querySelector('[data-kind="lesson"] .today-n')), text: t(c.querySelector('.dash-text')), go: t(go), to: go ? go.getAttribute('href') : '' }; });
  const add = (name, run) => jobs.push({ name: 'esedékes:' + name, async run(page, r, t) { r.feature('Ma esedékes', name, await run(page, r, t) ? 'verified' : 'failed'); } });
  const vocabRound = async page => { await page.click('#vcStart'); while (await page.locator('#vcFlip').count()) { await page.click('#vcFlip'); await page.waitForTimeout(290); await page.click('[data-grade="3"]'); } await page.waitForSelector('#vcSumT'); };
  const lessonRound = async page => { await page.click('#lqStart'); await page.waitForFunction(() => _lesson.run.cards.length > 0);
    await page.evaluate(async () => { const run = _lesson.run, n = run.cards.length; for (let i = 0; i < n; i++) { const c = run.cards[i]; document.querySelectorAll('#lqCard .cj-option')[c.options.indexOf(c.q.a)].click(); const x = document.getElementById('lqNext'); if (x) x.click(); await __T.until(() => run.idx === i + 1); } });
    await page.waitForSelector('#lqSummary h3'); };

  add('a számok a mentett adatból', async (page, r, t) => {
    let ok = true; const is = (id, got, want) => { ok = r.check('esedékes:' + id, Object.keys(want).every(k => got[k] === want[k]), JSON.stringify(got)) && ok; };
    // 27 szó és 15 kérdés; mellettük nem esedékes, „már tudom" jelölésű, valamint nem létező kérdés
    const v = words(27, 3), l = questions(15, 4);
    v.cards[idOf(W[0])].k = 1; v.cards[idOf(W[31])] = card(W[31], -1);
    Object.assign(l, { 'lesson:l2:99': item(-DAY), 'lesson:l500:0': item(-DAY), 'lesson:x': item(-DAY) });
    await t.seed(seed(v, l)); await t.go('index.html');
    is('összeg', await shown(page), { total: '42 feladat', vocab: '27 szó', lesson: '15 kérdés', go: 'Kezdés a szavakkal', to: 'pages/vocab.html' });
    await page.click('[data-kind="vocab"]'); await page.waitForSelector('#vcDue');
    ok = r.check('esedékes:azonos:szókincs', await page.innerText('#vcDue') === '27', await page.innerText('#vcDue')) && ok;
    await t.go('index.html'); await page.click('[data-kind="lesson"]'); await page.waitForSelector('.rv-chip b');
    ok = r.check('esedékes:azonos:leckekérdés', await page.locator('.rv-chip b').first().innerText() === '15', 'a két oldal mást mutat') && ok;
    // az új szó nem esedékes: külön áll, az összegbe nem számít
    await t.seed(Object.assign(seed(words(2, 1), questions(0, 3)), { hanziflow_vocab_settings_v1: { dir: 'zh', perDay: 10, size: 20 } })); await t.go('index.html');
    is('új-szó-külön', await shown(page), { total: '2 feladat', vocab: '2 szó + 10 új szó', lesson: 'nincs esedékes', go: 'Szavak ismétlése' });
    await t.seed(seed(words(0, 2), questions(3, 0))); await t.go('index.html');
    is('csak-kérdés', await shown(page), { total: '3 feladat', vocab: 'nincs esedékes', lesson: '3 kérdés', go: 'Kérdések ismétlése', to: 'pages/lesson.html?review=1' });
    await t.seed(seed(words(0, 2), questions(0, 3))); await t.go('index.html');
    is('kész', await shown(page), { total: '', vocab: 'nincs esedékes', lesson: 'nincs esedékes', go: '', text: 'Nincs esedékes ismétlésed. A következő ismétlés 2 nap múlva jön.' });
    await t.seed({ hanziflow_path_v1: { level: 'zero', steps: {} }, [VK]: { cards: {}, lessons: {} }, [LK]: {} }); await t.go('index.html');
    is('új-tanuló', await shown(page), { total: '', go: '', text: 'Az első elvégzett lecke szavai és kérdései itt várnak majd.' });
    return ok;
  });

  add('végig: szavak, utána kérdések', async (page, r, t) => {
    await t.seed(seed(words(3, 1), questions(4, 0))); await t.go('index.html');
    await page.click('#todayGo'); await page.waitForURL(/vocab\.html/);
    const s0 = await t.stored(); await vocabRound(page); const s1 = await t.stored();
    let ok = r.check('esedékes:szókincskör-külön', s1[LK] === s0[LK] && s1[VK] !== s0[VK] && Object.values(JSON.parse(s1[VK]).cards).filter(c => c.n === 3).length === 3, 'a szókincskör a leckekérdésekhez nyúlt, vagy nem mentett');
    const on = page.locator('#todayOnward');
    ok = r.check('esedékes:tovább-kérdésekre', await on.innerText() === 'Tovább: 4 leckekérdés', 'nincs átvezetés') && ok;
    await on.click(); await page.waitForURL(/review=1/);
    await lessonRound(page); const s2 = await t.stored(), l = JSON.parse(s2[LK]);
    ok = r.check('esedékes:leckekör-külön', s2[VK] === s1[VK] && Object.keys(questions(4, 0)).every(id => l[id].reps === 3 && l[id].box === 3), 'a leckekör a szókincshez nyúlt, vagy nem lépett') && ok;
    ok = r.check('esedékes:nincs-több', await on.count() === 0, 'elfogyott, mégis átvezet') && ok;
    await t.go('index.html');
    return r.check('esedékes:végén-üres', (await shown(page)).total === '', JSON.stringify(await shown(page))) && ok;
  });

  add('végig: kérdések, utána szavak', async (page, r, t) => {
    await t.seed(seed(words(2, 0), questions(3, 0))); await t.go('index.html');
    await page.click('[data-kind="lesson"]'); await lessonRound(page);
    const on = page.locator('#todayOnward');
    const ok = r.check('esedékes:tovább-szavakra', await on.innerText() === 'Tovább: 2 szó ismétlése', 'nincs átvezetés');
    await on.click(); await page.waitForURL(/vocab\.html/); await vocabRound(page);
    return r.check('esedékes:nincs-több-2', await on.count() === 0, 'elfogyott, mégis átvezet') && ok;
  });

  add('nyitva hagyott kezdőlap frissül', async (page, r, t) => {
    await t.seed(seed(words(3, 0), questions(2, 0))); await t.go('index.html');
    const a = (await shown(page)).total;
    await t.seed({ [VK]: words(0, 3) });                                   // egy másik lapon közben megvolt a szókincskör
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    const b = await shown(page);
    return r.check('esedékes:frissül', a === '5 feladat' && b.total === '2 feladat' && b.vocab === 'nincs esedékes', a + ' → ' + JSON.stringify(b));
  });

  [['mobil', 360, 760], ['tablet', 820, 1100], ['asztali', 1280, 800]].forEach(([v, width, height]) => ['világos', 'sötét'].forEach(theme =>
    jobs.push({ name: `esedékes:méret:${v}:${theme}`, options: { viewport: { width, height } }, async run(page, r, t) {
      await t.seed(seed(words(27, 0), questions(48, 0))); if (theme === 'sötét') await page.addInitScript(() => localStorage.setItem('hanziflow_theme', 'ink'));
      await t.go('index.html');
      const g = await page.evaluate(() => { const c = document.querySelector('.dash-today'); return { over: document.documentElement.scrollWidth - innerWidth, thin: [...c.querySelectorAll('a')].filter(a => a.getBoundingClientRect().height < 44).length,
        small: [...c.querySelectorAll('*')].filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).length, cut: [...c.querySelectorAll('a, p, h2')].filter(e => e.scrollWidth > e.clientWidth + 1).length }; });
      const ok = r.check(`esedékes:méret:${v}:${theme}`, g.over <= 0 && !g.thin && !g.small && !g.cut, JSON.stringify(g));
      r.feature('Ma esedékes', `${v}, ${theme}`, ok ? 'verified' : 'failed');
    } })));
  return jobs;
};
