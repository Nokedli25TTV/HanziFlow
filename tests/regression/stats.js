// Statisztika: csak a mentett eredmény látszik-e. A várt számokat a teszt maga számolja ki a tárolt adatból, nem az app függvényeivel.
//   régi mentés (tests/fixtures/regi-mentes.json) · új felhasználó · vegyes adat (szókincs és lecke külön) · törlés · frissülés szinkron után
const { read } = require('../lib/load');
const idOf = w => w[0] + '|' + w[1] + (w[4] ? '|' + w[4] : ''), day = ts => Math.floor((ts - new Date(ts).getTimezoneOffset() * 60000) / 86400000);
const sum = (list, k) => list.reduce((a, s) => a + s[k], 0), pct = (c, q) => Math.round(c / q * 100);
const GROUPS = { lesson: ['lesson'], vocab: ['vocab'], drill: ['tones', 'pinyin', 'measure', 'sentence', 'numbers'], exams: ['tests', 'exam'] };
const VIEWS = [['mobil', { width: 360, height: 760 }], ['tablet', { width: 820, height: 1100 }], ['asztali', { width: 1280, height: 800 }]];

const tab = (page, id) => page.click(`.stats-tab[data-tab="${id}"]`);
const shape = page => page.evaluate(() => {
  const m = document.getElementById('statsMain'), small = [], thin = [];
  m.querySelectorAll('button, a, summary').forEach(b => { const x = b.getBoundingClientRect(); if (x.width && (x.height < 43.5 || x.width < 43.5)) thin.push(b.textContent.trim().slice(0, 20)); });
  m.querySelectorAll('*').forEach(n => { if ([...n.childNodes].some(c => c.nodeType === 3 && c.data.trim()) && n.getClientRects().length && parseFloat(getComputedStyle(n).fontSize) < 12) small.push(n.textContent.trim().slice(0, 20)); });
  const clip = [...document.querySelectorAll('.stats-tab')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent);
  return { over: document.documentElement.scrollWidth - innerWidth, small, thin, clip, bad: (m.innerText.match(/undefined|NaN|Infinity|\[object|null/) || [''])[0], emoji: (m.innerText.match(/\p{Extended_Pictographic}/u) || [''])[0] };
});
// a modulok listája és a négy külön csoport összesítője a naplóból számolva
async function compare(page, r, id, all) {
  let ok = true;
  await tab(page, 'modules');
  const rows = await page.$$eval('[data-mod]', b => b.map(x => [x.dataset.mod, x.innerText.replace(/\s+/g, ' ')]));
  for (const m of Object.values(GROUPS).flat()) {
    const own = all.filter(s => s.module === m), row = (rows.find(x => x[0] === m) || [])[1] || '';
    const want = own.length ? [`${own.length} kör`, `${sum(own, 'questionCount')} kérdés`, pct(sum(own, 'correctCount'), sum(own, 'questionCount')) + '%'] : [];
    ok = r.check(`statisztika:modul:${id}:${m}`, own.length ? want.every(w => (' ' + row).includes(' ' + w)) : !/\d+ kör|%/.test(row), `várt: ${want.join(', ') || 'nincs szám'}; kapott: ${row}`) && ok;
  }
  await tab(page, 'analytics');
  const shown = await page.$$eval('[data-group]', b => b.map(x => x.dataset.group)), need = Object.keys(GROUPS).filter(g => all.some(s => GROUPS[g].includes(s.module)));
  ok = r.check('statisztika:csoportok:' + id, shown.join() === need.join(), `várt: ${need}, kapott: ${shown}`) && ok;
  for (const g of shown) {
    await page.click(`[data-group="${g}"]`);
    const own = all.filter(s => GROUPS[g].includes(s.module)), nums = await page.$$eval('.st-nums dd', d => d.map(x => x.innerText)), word = await page.$$eval('.st-nums dt', d => d[2].innerText);
    const want = [own.length, sum(own, 'questionCount'), pct(sum(own, 'correctCount'), sum(own, 'questionCount')) + '%'].join();
    ok = r.check(`statisztika:csoport:${id}:${g}`, nums.slice(0, 3).join() === want && word === (g === 'vocab' ? 'tudtad' : 'helyes'), `várt: ${want}, kapott: ${nums} (${word})`) && ok;
    if (await page.locator('.st-table').count()) {
      await page.click('.st-table summary');
      const t = await page.$$eval('.st-table tbody tr', x => x.map(y => [...y.children].map(c => c.innerText)));
      const days = new Set(own.map(s => day(s.ts)));
      ok = r.check(`statisztika:táblázat:${id}:${g}`, t.length === Math.min(60, days.size) && (days.size > 60 || t.reduce((a, x) => a + +x[2], 0) === sum(own, 'questionCount')), JSON.stringify(t.slice(0, 3))) && ok;
    }
  }
  return ok;
}

module.exports = function (D) {
  const W = D.HANZIFLOW_VOCAB, old = JSON.parse(read('tests/fixtures/regi-mentes.json')), jobs = [];
  const steps = n => Object.fromEntries(D.HANZIFLOW_PATH.filter(s => /^l\d+-lesson$/.test(s.id)).slice(0, n).map(s => [s.id, { best: 0.9, done: true, ts: 1 }]));
  // vegyes napló: minden modul, több nap, félbehagyott kör is; a szókincs aránya szándékosan egészen más, mint a leckéké
  const now = Date.now(), log = [];
  Object.values(GROUPS).flat().forEach((m, i) => { for (let k = 0; k < 4 + i; k++) log.push({ id: m + k, ts: now - k * 86400000 - i * 1000, module: m, mode: m === 'exam' ? 'hsk1' : 'pick', questionCount: 10, correctCount: m === 'vocab' ? 2 : m === 'lesson' ? 9 : 3 + i % 5,
    wrongCount: 0, durationMs: 60000, score: 0, errorCodes: ['wrong_choice'], partial: k === 2 }); });
  const pick = W.filter(w => w[3][0] <= 2), card = o => Object.assign({ s: 3, d: 5, due: day(now) + 5, t: now - 86400000, n: 2, l: 0, f: day(now) - 4, L: 1 }, o);
  const cards = {}; pick.slice(0, 7).forEach((w, i) => { cards[idOf(w)] = card({ L: w[3][0], s: i < 2 ? 40 : 3, l: i === 6 ? 4 : 0, due: day(now) + (i === 3 || i === 4 ? -1 : 5) }); });
  const srs = {}; for (let i = 0; i < 9; i++) srs['lesson:l1:' + i] = { box: i % 4, reps: 1, lapses: 0, lastTs: now - 1e8, nextDueTs: now + (i < 4 ? -1e6 : 1e8) };
  const mixed = { hanziflow_sessions_v1: log, hanziflow_path_v1: { level: 'zero', steps: steps(17) }, hanziflow_srs_v1: srs, hanziflow_vocab_v1: { v: 1, cards, lessons: {} },
    hanziflow_tests_profile_v1: { tests: { h1a: { best: 85, grade: 4, last: 60, lastGrade: 2, attempts: 3, lastTs: now }, h1b: { best: 0, attempts: 0 } }, partStats: { Szavak: { attempts: 8, correct: 7 } }, recent: {} },
    hanziflow_exam_profile_v1: { sectionStats: {}, best: { hsk1: 155 }, last: { hsk1: 120 }, exams: { hsk1: 2 }, recent: {} },
    hanziflow_measure_profile_v1: { mwStats: { '个 gè': { attempts: 12, correct: 5 }, '本 běn': { attempts: 9, correct: 9 } }, totalAttempts: 21, totalCorrect: 14, bestStreak: 4 }, hanziflow_last_readiness_tier: 25 };

  // 1. régi mentés: a kiírt számok a mentésből jönnek, és az oldal végigkattintása után a tároló betűre ugyanaz
  jobs.push({ name: 'statisztika:régi-mentés', async run(page, r, t) {
    await t.seed(old);
    await t.go('pages/stats.html');
    const before = JSON.stringify(await t.stored()), done = Object.keys(old.hanziflow_path_v1.steps).length, test = old.hanziflow_tests_profile_v1.tests.h1a;
    const lv = await page.$$eval('.st-pair .st-card:first-child .st-row-top', x => x.map(y => y.innerText.replace(/\s+/g, ' ')));
    let ok = r.check('statisztika:leckék:régi', lv[0] === `HSK 1 ${done} / 16` && lv.slice(1).every(x => / 0 \/ \d+$/.test(x)), lv.join(' | '));
    ok = r.check('statisztika:jegy:régi', (await page.innerText('.st-mark')) === String(test.grade) && (await page.innerText('.st-paper')).includes(`legjobb: ${test.best}% · ${test.attempts} megírás`), await page.innerText('.st-paper')) && ok;
    ok = await compare(page, r, 'régi', old.hanziflow_sessions_v1) && ok;
    await tab(page, 'modules');
    await page.click('[data-mod="measure"]');
    const p = old.hanziflow_measure_profile_v1.mwStats, text = await page.innerText('#statsContent');
    ok = r.check('statisztika:profil:régi', Object.keys(p).every(k => text.includes(k) && text.includes(`(${p[k].correct} / ${p[k].attempts})`)), text.slice(0, 200)) && ok;
    await tab(page, 'history');
    ok = r.check('statisztika:előzmény:régi', (await page.locator('.st-round').count()) === old.hanziflow_sessions_v1.length, 'nem minden kör látszik') && ok;
    ok = r.check('statisztika:csak-olvas', JSON.stringify(await t.stored()) === before, 'az oldal írt a tárolóba') && ok;
    r.feature('Statisztika', 'régi mentés: mentett számok, változatlan tároló', ok ? 'verified' : 'failed');
  } });

  // 2. új felhasználó: nincs egyetlen kitalált szám sem, és semmi nem íródik
  VIEWS.forEach(([vn, viewport]) => jobs.push({ name: 'statisztika:új:' + vn, options: { viewport }, async run(page, r, t) {
    await t.go('pages/stats.html');
    const before = JSON.stringify(await t.stored());
    let ok = true;
    for (const id of ['overview', 'modules', 'analytics', 'history']) {
      await tab(page, id);
      const text = await page.innerText('#statsContent'), s = await shape(page);
      ok = r.check(`statisztika:új:${id}:${vn}`, text.length > 60 && !/[\d%]/.test(text), 'szám látszik: ' + text.replace(/\s+/g, ' ')) && ok;
      ok = r.check(`statisztika:új-elrendezés:${id}:${vn}`, s.over <= 0 && !s.small.length && !s.thin.length && !s.clip.length && !s.bad && !s.emoji, JSON.stringify(s)) && ok;
    }
    ok = r.check('statisztika:új-csak-olvas:' + vn, JSON.stringify(await t.stored()) === before, 'az oldal írt a tárolóba') && ok;
    r.feature('Statisztika', `új felhasználó: üres állapot (${vn})`, ok ? 'verified' : 'failed');
  } }));

  // 3. vegyes adat: a szókincs és a leckekérdések külön, minden fül minden méretben és témában
  VIEWS.forEach(([vn, viewport], i) => jobs.push({ name: 'statisztika:vegyes:' + vn, options: { viewport }, async run(page, r, t) {
    await t.seed(mixed);
    if (i % 2) await page.addInitScript(() => localStorage.setItem('hanziflow_theme', 'ink'));
    await t.go('pages/stats.html');
    let ok = true;
    const cardText = async h => (await page.locator('.st-card', { has: page.locator('h2', { hasText: new RegExp('^' + h + '$') }) }).innerText()).replace(/\s+/g, ' ');
    const words = D.HANZIFLOW_LEVEL_WORDS[0].words.reduce((a, n) => a + n, 0) + D.HANZIFLOW_LEVEL_WORDS[1].words[0] - 7;
    const vc = await cardText('Szókincs'), lq = await cardText('Leckekérdések ismétlése'), lv = await cardText('Elvégzett leckék'), pp = await cardText('Dolgozatok és próbavizsgák');
    ok = r.check('statisztika:szókincs:' + vn, ['ismétlés ma 2', 'szót vettél már sorra 7', 'Tudom 2', 'Tanulom 4', 'Nehéz 1', 'Leckéből ismert ' + words].every(x => vc.includes(x)), vc) && ok;
    ok = r.check('statisztika:leckekérdések:' + vn, lq.includes('most esedékes 4') && lq.includes('kérdés az ismétlésben 9'), lq) && ok;
    ok = r.check('statisztika:leckék:' + vn, lv.includes('HSK 1 16 / 16') && lv.includes('HSK 2 1 / 15'), lv) && ok;
    ok = r.check('statisztika:vizsgák:' + vn, pp.includes('HSK 1, 1–5. lecke legjobb: 85% · 3 megírás 4') && pp.includes('Próbavizsga: HSK 1 2 megírás 155 / 200 pont') && !pp.includes('6–10'), pp) && ok;
    ok = r.check('statisztika:teendő:' + vn, /4 kérdés esedékes.*2 szó esedékes.*个 gè 12 válaszból 5 volt helyes/.test(await cardText('Mit gyakorolj most\\?')), await cardText('Mit gyakorolj most\\?')) && ok;
    for (const id of ['overview', 'modules', 'analytics', 'history']) {
      await tab(page, id);
      const s = await shape(page);
      ok = r.check(`statisztika:elrendezés:${id}:${vn}`, s.over <= 0 && !s.small.length && !s.thin.length && !s.clip.length && !s.bad && !s.emoji, JSON.stringify(s)) && ok;
    }
    ok = await compare(page, r, vn, log) && ok;
    // a napi leolvasó: a nyíl az előző gyakorlónapra lép
    await page.click('[data-group="lesson"]');
    const a = await page.innerText('#chRead'); await page.focus('#chBox'); await page.keyboard.press('ArrowLeft'); const b = await page.innerText('#chRead');
    ok = r.check('statisztika:grafikon:' + vn, a !== b && b.includes('10 kérdésből 9 helyes (90%)'), a + ' → ' + b) && ok;
    await tab(page, 'history');
    ok = r.check('statisztika:előzmény-lapozás:' + vn, (await page.locator('.st-round').count()) === Math.min(50, log.length), 'nem 50 sorral indul') && ok;
    while (await page.locator('#stMore').count()) await page.click('#stMore');
    ok = r.check('statisztika:előzmény-mind:' + vn, (await page.locator('.st-round').count()) === log.length, 'nem minden kör látszik') && ok;
    r.feature('Statisztika', `leckekérdések és szókincs külön, minden fül (${vn})`, ok ? 'verified' : 'failed');
  } }));

  // 4. előzmények törlése: csak a napló tűnik el; frissülés, ha a felhőből új adat jön
  jobs.push({ name: 'statisztika:törlés', async run(page, r, t) {
    await t.seed(mixed);
    await page.addInitScript(() => { let s; Object.defineProperty(window, 'HanziFlowSync', { get: () => s, set: v => { const on = v.onStatus; s = Object.assign({}, v, { onStatus: f => { (window._st = window._st || []).push(f); on(f); } }); } }); });
    await t.go('pages/stats.html');
    const held = Object.keys(mixed).filter(k => k !== 'hanziflow_sessions_v1');
    await page.evaluate(() => { const p = JSON.parse(localStorage.hanziflow_path_v1); delete p.steps['l1-lesson']; localStorage.hanziflow_path_v1 = JSON.stringify(p); window._st.forEach(f => f('synced', 'pulled')); });
    let ok = r.check('statisztika:frissül', (await page.innerText('.st-row-top')).includes('15 / 16'), 'szinkron után a régi szám maradt');
    await page.evaluate(v => { localStorage.hanziflow_path_v1 = v; }, JSON.stringify(mixed.hanziflow_path_v1));
    await tab(page, 'history');
    await page.click('#shClear');
    await page.locator('button:visible', { hasText: 'Mégsem' }).click();
    ok = r.check('statisztika:törlés-mégsem', !!(await t.stored()).hanziflow_sessions_v1, 'a Mégsem is törölt') && ok;
    await page.click('#shClear');
    await page.locator('button:visible', { hasText: /^Törlés$/ }).click();
    await page.locator('.st-empty').waitFor();
    const after = await t.stored();
    ok = r.check('statisztika:törlés', !after.hanziflow_sessions_v1 && held.every(k => after[k] === JSON.stringify(mixed[k])), 'más adat is változott: ' + held.filter(k => after[k] !== JSON.stringify(mixed[k]))) && ok;
    await tab(page, 'overview');
    ok = r.check('statisztika:törlés-után', (await page.innerText('#statsContent')).includes('16 / 16'), 'a leckék is eltűntek a statisztikából') && ok;
    r.feature('Statisztika', 'előzmények törlése csak a naplót érinti; frissülés szinkron után', ok ? 'verified' : 'failed');
  } });

  // 5. a próbavizsgák maximuma az app.js-ben ugyanaz, mint a vizsgák adatában
  jobs.push({ name: 'statisztika:vizsga-maximum', async run(page, r) {
    const max = JSON.parse(read('js/app.js').match(/EXAM_MAX = (\{[^}]+\})/)[1].replace(/(\w+):/g, '"$1":')), L = D.HANZIFLOW_EXAM_LEVELS;
    r.check('statisztika:vizsga-maximum', Object.keys(L).every(k => max[k] === L[k].sections.length * 100) && Object.keys(max).length === Object.keys(L).length, JSON.stringify(max));
  } });
  return jobs;
};
