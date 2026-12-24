// Szintenkénti betöltés: melyik oldal melyik tananyagfájlt kéri le, mit csinál a napi leckeismétlés, és mi történik, ha a letöltés nem sikerül.
const fs = require('fs'), path = require('path');
const { ROOT } = require('../lib/load');
const DAY = 86400000;

module.exports = function (D) {
  const jobs = [], C = D.HANZIFLOW_COURSE, L = D.HANZIFLOW_LEVEL_WORDS;
  const levelOf = no => L.findIndex(l => no >= l.from && no < l.from + l.words.length) + 1;
  const add = (name, run, net) => jobs.push({ name: 'betöltés:' + name, net, async run(page, r, t) {
    const got = []; page.on('request', q => { const m = /course-hsk(\d)\.js/.exec(q.url()); if (m) got.push(+m[1]); });
    // take(): az utolsó kérdezés óta lekért szintek
    const ok = await run(page, r, t, () => { const g = got.splice(0).sort(); return g.join(); });
    r.feature('Szintenkénti betöltés', name, ok ? 'verified' : 'failed');
  } });
  const net = () => ({ off: false, files: {}, other: route => route.abort() });
  const done = nos => ({ level: 'zero', steps: Object.fromEntries(nos.map(n => [`l${n}-lesson`, { best: 0.9, done: true, ts: 1 }])) });
  const item = (due, box) => ({ box: box || 1, reps: 1, lapses: 0, lastTs: Date.now() - 5 * DAY, nextDueTs: Date.now() + due });
  const srsNow = page => page.evaluate(() => JSON.parse(localStorage.getItem('hanziflow_srs_v1')));
  const inRound = async page => { await page.waitForFunction(() => _lesson.run.cards.length > 0 && !_lesson.run.inLesson); return page.evaluate(() => _lesson.run.cards.map(c => c.q.q)); };
  const qOf = id => { const m = /^lesson:l(\d+):(\d+)$/.exec(id); return C[+m[1]].quiz[+m[2]]; };

  add('minden oldal csak a szükséges szintet kéri', async (page, r, t, take) => {
    let ok = true;
    // a szintek első és utolsó leckéje: pontosan egy fájl, és a lecke saját szövege látszik
    for (const no of L.flatMap(l => [l.from, l.from + l.words.length - 1])) {
      await t.go('pages/lesson.html?id=l' + no); const g = take();
      ok = r.check('betöltés:lecke:l' + no, g === String(levelOf(no)) && await page.textContent('#lessonTitle') === C[no].title, `lekért szint: ${g || 'semmi'}`) && ok;
    }
    const pages = ['index.html', 'pages/lesson.html', 'pages/lesson.html?id=l999', 'pages/lesson.html?review=1'].concat(fs.readdirSync(path.join(ROOT, 'pages')).filter(f => f !== 'lesson.html').map(f => 'pages/' + f));
    for (const p of pages) { await t.go(p); const g = take(); ok = r.check('betöltés:nélkül:' + p, g === '', 'fölöslegesen lekért szint: ' + g) && ok; }
    return ok;
  });

  add('dolgozat', async (page, r, t, take) => {
    let ok = true;
    for (const test of ['h1a', 'h4b', 'h6z'].map(id => D.HANZIFLOW_TESTS.find(x => x.id === id))) {
      await t.go('pages/tests.html'); const before = take();
      await page.click(`#tsLobby [data-level="${test.level}"]`); await page.click(`#tsLobby [data-test="${test.id}"]`); await page.waitForSelector('#tsCard .ex-option');
      ok = r.check('betöltés:dolgozat:' + test.id, before === '' && take() === String(test.level), 'nem csak a dolgozat szintje töltődött be') && ok;
      await page.click('#tsExit'); await page.click('.hf-exit-yes'); await page.click(`#tsLobby [data-test="${test.id}"]`); await page.waitForSelector('#tsCard .ex-option');
      ok = r.check('betöltés:dolgozat-újra:' + test.id, take() === '', 'a már betöltött szint újra lejött') && ok;
    }
    return ok;
  });

  add('napi leckeismétlés', async (page, r, t, take) => {
    // tíz esedékes két szintről; mellettük még nem esedékes, nem létező kérdés és nem létező lecke
    const due = [0, 1, 2, 3, 4].map(i => 'lesson:l5:' + i).concat([0, 1, 2, 3, 4].map(i => 'lesson:l57:' + i)), srs = {};
    due.forEach((id, i) => { srs[id] = item(-(20 - i) * 3600000, 2); });
    Object.assign(srs, { 'lesson:l80:1': item(3 * DAY), 'lesson:l5:99': item(-1000), 'lesson:l999:0': item(-1000) });
    await t.seed({ hanziflow_path_v1: done([1, 5, 57, 80]), hanziflow_srs_v1: srs });
    await t.go('pages/lesson.html?review=1');
    const chips = await page.$$eval('.rv-chip b', b => b.map(x => +x.textContent));
    const fresh = [1, 5, 57, 80].reduce((n, no) => n + C[no].quiz.length, 0) - 11;
    let ok = r.check('ismétlés:számok', chips[0] === 10 && chips[1] === fresh, `várt: 10 esedékes, ${fresh} nem látott; kapott: ${chips}`);
    await page.click('#lqStart'); const qs = await inRound(page), g = take();
    ok = r.check('ismétlés:szintek', g === '1,4', 'lekért szintek: ' + g) && ok;
    ok = r.check('ismétlés:kérdések', qs.slice().sort().join('|') === due.map(id => qOf(id).q).sort().join('|'), 'nem az esedékes kérdések jöttek') && ok;
    // végig: egy hibás, a többi jó; az ütemező ugyanazokon az azonosítókon lép
    const bad = await page.evaluate(async () => { const T = __T, run = _lesson.run, n = run.cards.length; let first = '';
      for (let i = 0; i < n; i++) { const c = run.cards[i], want = i ? c.q.a : c.q.wrong[0]; if (!i) first = c.q.q;
        [...document.querySelectorAll('#lqCard .cj-option')][c.options.indexOf(want)].click();
        const nx = document.getElementById('lqNext'); if (nx) nx.click(); await T.until(() => run.idx === i + 1); } return first; });
    const s = await srsNow(page), moved = due.filter(id => s[id].reps === 2), wrong = due.filter(id => s[id].box === 0);
    ok = r.check('ismétlés:ütemező', moved.length === 10 && wrong.length === 1 && qOf(wrong[0]).q === bad && due.every(id => id === wrong[0] || s[id].box === 3), JSON.stringify({ moved, wrong })) && ok;
    ok = r.check('ismétlés:többi-érintetlen', Object.keys(s).length === 13 && ['lesson:l80:1', 'lesson:l5:99', 'lesson:l999:0'].every(id => JSON.stringify(s[id]) === JSON.stringify(srs[id])), Object.keys(s).join()) && ok;
    const log = (await t.stored()).hanziflow_sessions_v1, last = JSON.parse(log).pop();
    ok = r.check('ismétlés:napló', last.mode === 'review' && last.questionCount === 10 && last.correctCount === 9, JSON.stringify(last).slice(0, 200)) && ok;
    // „Még egy kör": a hibás kérdés visszajön, mellé még nem látottak
    await page.click('#lqAgain'); await page.waitForFunction(() => _lesson.run.idx === 0 && !document.getElementById('lqCard').hidden && _lesson.run.results.length === 0);
    return r.check('ismétlés:még-egy-kör', (await inRound(page)).includes(bad), 'az elrontott kérdés nem jött vissza') && ok;
  });

  const failNet = net();
  add('sikertelen letöltés és újrapróbálás', async (page, r, t, take) => {
    const F = failNet.files, down = n => { F[`js/data/course-hsk${n}.js`] = null; }, up = n => { delete F[`js/data/course-hsk${n}.js`]; };
    // lecke
    down(4); await t.go('pages/lesson.html?id=l57');
    const note = page.locator('#lessonContent .load-note');
    let ok = r.check('hiba:lecke:üzenet', await note.locator('button').count() === 1 && await page.locator('#header').isVisible(), 'nincs üzenet, gomb vagy fejléc');
    await note.locator('button').click(); await note.locator('button').waitFor();
    up(4); await note.locator('button').click(); await page.waitForFunction(t => document.getElementById('lessonTitle').textContent === t, C[57].title);
    ok = r.check('hiba:lecke:újra', await note.count() === 0 && await page.evaluate(() => document.documentElement.classList.contains('lesson-steps')), 'az újrapróbálás után nem a rendes leckeoldal áll') && ok;
    // dolgozat: a gomb visszaáll, és ugyanarról a gombról újra indítható
    down(2); await t.go('pages/tests.html'); await page.click('#tsLobby [data-level="2"]');
    const btn = page.locator('#tsLobby [data-test="h2a"]'); await btn.click(); await page.waitForSelector('#tsLobby .load-note');
    ok = r.check('hiba:dolgozat:üzenet', await btn.isEnabled() && await btn.textContent() === 'Megírom', 'a gomb nem állt vissza') && ok;
    up(2); await btn.click(); await page.waitForSelector('#tsCard .ex-option');
    // napi ismétlés: a hiba nem indít üres kört, és nem ír semmit
    const srs = { 'lesson:l95:0': item(-1000) }; await t.seed({ hanziflow_srs_v1: srs, hanziflow_path_v1: done([95]) });
    down(6); await t.go('pages/lesson.html?review=1'); await page.click('#lqStart'); await page.waitForSelector('.load-note[role=alert]');
    ok = r.check('hiba:ismétlés', await page.evaluate(() => _lesson.run.cards.length) === 0 && JSON.stringify(await srsNow(page)) === JSON.stringify(srs), 'a sikertelen betöltés kört indított vagy írt') && ok;
    up(6); await page.click('#lqStart');
    return r.check('hiba:ismétlés:újra', (await inRound(page)).includes(C[95].quiz[0].q), 'az újrapróbálás nem indította el a kört') && ok;
  }, failNet);
  return jobs;
};
