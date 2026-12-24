// Statisztika: csak a mentett eredmény látszik-e. A várt számokat a teszt maga számolja ki a tárolt adatból, nem az app függvényeivel.
//   régi mentés (tests/fixtures/regi-mentes.json) · új felhasználó · vegyes adat (szókincs és lecke külön) · törlés · frissülés szinkron után ·
//   várható ismétlések napokra bontva (rögzített órával, az óraátállítás hetén) · nehéz szavak listája, a szólista csak kérésre töltődik le
const { read } = require('../lib/load');
const idOf = w => w[0] + '|' + w[1].replace(/[\s·'’]/g, '') + (w[5] > 1 ? '|' + w[5] : ''), day = ts => Math.floor((ts - new Date(ts).getTimezoneOffset() * 60000) / 86400000);
const sum = (list, k) => list.reduce((a, s) => a + s[k], 0), pct = (c, q) => Math.round(c / q * 100);
const GROUPS = { lesson: ['lesson'], vocab: ['vocab'], drill: ['tones', 'pinyin', 'measure', 'sentence', 'numbers'], exams: ['tests', 'exam'] };
// a készülék tartalék betűje gépenként más széles; a megnyújtott betűköz géptől függetlenül utánozza a szélesebbet
const WIDE_FONT = '* { letter-spacing: 0.12em !important; }';
const VIEWS = [['mobil', { width: 360, height: 760 }], ['tablet', { width: 820, height: 1100 }], ['asztali', { width: 1280, height: 800 }]];

const tab = (page, id) => page.click(`.stats-tab[data-tab="${id}"]`);
const shape = page => page.evaluate(() => {
  const m = document.getElementById('statsMain'), small = [], thin = [];
  m.querySelectorAll('button, a, summary').forEach(b => { const x = b.getBoundingClientRect(); if (x.width && (x.height < 43.5 || x.width < 43.5)) thin.push(b.textContent.trim().slice(0, 20)); });
  m.querySelectorAll('*').forEach(n => { if ([...n.childNodes].some(c => c.nodeType === 3 && c.data.trim()) && n.getClientRects().length && parseFloat(getComputedStyle(n).fontSize) < 12) small.push(n.textContent.trim().slice(0, 20)); });
  const clip = [...document.querySelectorAll('.stats-tab')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent);
  return { over: document.documentElement.scrollWidth - innerWidth, small, thin, clip, bad: (m.innerText.match(/undefined|NaN|Infinity|\[object|null/) || [''])[0], emoji: (m.innerText.match(/\p{Extended_Pictographic}/u) || [''])[0] };
});
// a „Várható ismétlések" kártya: [nap, szó, kérdés, sáv, sáv] soronként; a sávok a két oszlop közös legnagyobbjához mért arányok
const ahead = page => page.evaluate(() => {
  const c = [...document.querySelectorAll('.st-card')].find(x => (x.querySelector('h2') || {}).innerText === 'Várható ismétlések');
  if (!c) return null;
  const wide = e => { const b = e.querySelector('.st-ahead-bar > span'); return b ? b.getBoundingClientRect().width : 0; }, rows = [...c.querySelectorAll('tbody tr')];
  const cols = rows.length ? [...rows[0].children].slice(1).map(x => x.getBoundingClientRect().width) : [], bars = rows.map(x => [wide(x.children[1]), wide(x.children[2])]), top = Math.max(0, ...bars.flat());
  return { days: rows.map(x => x.children[0].textContent), n: rows.map(x => [x.children[1].innerText, x.children[2].innerText].map(v => +v.trim())), bars: bars.map(x => x.map(w => w / top)),
    sum: [...c.querySelectorAll('tfoot td')].map(x => +x.innerText), cols, text: c.innerText.replace(/\s+/g, ' '), over: rows.some(x => [...x.children].some(d => d.scrollWidth > d.clientWidth + 1)) || [...c.querySelectorAll('thead th')].some(d => d.scrollWidth > d.clientWidth + 1) };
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
    const plan = Array(8).fill(0); Object.values(old.hanziflow_srs_v1).forEach(x => { const i = Math.max(0, day(x.nextDueTs) - day(Date.now())); if (i < 8) plan[i]++; });
    const seen = await ahead(page);
    ok = r.check('statisztika:várható:régi', !!seen && seen.n.map(x => x[1]).join() === plan.join() && seen.n.every(x => x[0] === 0), `várt: ${plan}, kapott: ${seen && JSON.stringify(seen.n)}`) && ok;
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

  // 3b. várható ismétlések. Rögzített óra: 2026. okt. 22., csütörtök dél Budapesten; vasárnap, 25-én hajnalban van az óraátállítás. Az időpontok
  // kézzel írt helyi idők, az elvárt számok a listából jönnek, nem az app napszámításából.
  const NOON = Date.parse('2026-10-22T12:00:00+02:00'), D0 = Date.UTC(2026, 9, 22) / 86400000;
  const DUE = { words: [[-30, 2], [-1, 3], [0, 4], [1, 2], [2, 0], [3, 7], [4, 1], [5, 0], [6, 12], [7, 5], [8, 6], [200, 1]],
    questions: [['2026-08-01T10:00+02:00', 2], ['2026-10-22T11:59+02:00', 3], ['2026-10-22T12:01+02:00', 1], ['2026-10-22T23:59+02:00', 1], ['2026-10-23T00:00+02:00', 4], ['2026-10-25T00:30+02:00', 1], ['2026-10-25T23:30+01:00', 2],
      ['2026-10-26T00:30+01:00', 3], ['2026-10-29T23:59+01:00', 2], ['2026-10-30T00:00+01:00', 5], ['2026-12-01T08:00+01:00', 1]] };
  const PLAN = { words: [9, 2, 0, 7, 1, 0, 12, 5], questions: [7, 4, 0, 3, 3, 0, 0, 2], days: ['Ma okt. 22.', 'Holnap okt. 23.', 'Szombat okt. 24.', 'Vasárnap okt. 25.', 'Hétfő okt. 26.', 'Kedd okt. 27.', 'Szerda okt. 28.', 'Csütörtök okt. 29.'] };
  const spread = (list, make) => list.flatMap(([at, n]) => Array.from({ length: n }, () => at)).map(make), ids = W.filter(w => w[3][0] <= 5).map(idOf);
  const plannedCards = () => Object.fromEntries(spread(DUE.words, (at, i) => [ids[i], card({ due: D0 + at, t: NOON - 6 * 86400000, f: D0 - 9 })]));
  const item = at => ({ box: 2, reps: 2, lapses: 0, lastTs: NOON - 6 * 86400000, nextDueTs: Date.parse(at) });
  const plannedQs = () => Object.fromEntries(spread(DUE.questions, (at, i) => [`lesson:l${1 + i % 5}:${Math.floor(i / 5)}`, item(at)]));
  const calm = Object.assign({}, { hanziflow_path_v1: mixed.hanziflow_path_v1 });
  const planned = () => {
    const c = plannedCards(), q = plannedQs(), n = Object.keys(c).length;
    // ezek egyike sem számíthat: „már tudom" jelölésű, felvett, de még nem tanult, és a tananyagban nem létező kérdés
    c[ids[n]] = card({ due: D0, k: 1 }); c[ids[n + 1]] = { a: 1, m: NOON, L: 1 }; c[ids[n + 2]] = card({ due: D0 + 2, k: 1 });
    Object.assign(q, { 'lesson:l2:99': item('2026-10-24T09:00+02:00'), 'lesson:l500:0': item('2026-10-22T09:00+02:00') });
    return Object.assign({}, calm, { hanziflow_vocab_v1: { cards: c, lessons: {} }, hanziflow_srs_v1: q });
  };
  const same = (got, words, questions) => !!got && got.n.map(x => x[0]).join() === words.join() && got.n.map(x => x[1]).join() === questions.join();
  [['kis-telefon', { width: 320, height: 640 }]].concat(VIEWS).forEach(([vn, viewport]) => ['világos', 'sötét'].forEach(theme => jobs.push({ name: `statisztika:várható:${vn}:${theme}`, options: { viewport, timezoneId: 'Europe/Budapest' }, async run(page, r, t) {
    const id = `${vn}:${theme}`, files = [];
    page.on('request', q => { if (/\/js\/data\//.test(q.url())) files.push(q.url().split('/').pop()); });
    await page.clock.setFixedTime(NOON);
    await t.seed(planned());
    if (theme === 'sötét') await page.addInitScript(() => localStorage.setItem('hanziflow_theme', 'ink'));
    await t.go('pages/stats.html');
    const before = JSON.stringify(await t.stored()), a = await ahead(page), s = await shape(page), top = Math.max(...PLAN.words, ...PLAN.questions);
    let ok = r.check('statisztika:várható:számok:' + id, same(a, PLAN.words, PLAN.questions), a ? JSON.stringify(a.n) : 'nincs kártya');
    if (!a) return;
    ok = r.check('statisztika:várható:napok:' + id, a.days.join() === PLAN.days.join(), a.days.join()) && ok;
    ok = r.check('statisztika:várható:összesen:' + id, a.sum.join() === [36, 19].join(), a.sum.join()) && ok;
    ok = r.check('statisztika:várható:sávok:' + id, Math.abs(a.cols[0] - a.cols[1]) < 1 && a.bars.every((x, i) => Math.abs(x[0] - PLAN.words[i] / top) < 0.08 && Math.abs(x[1] - PLAN.questions[i] / top) < 0.08), JSON.stringify([a.cols, a.bars])) && ok;
    ok = r.check('statisztika:várható:szöveg:' + id, a.text.includes('A mai 7 leckekérdésből 5 már most esedékes, 2 a nap folyamán lesz az.') && a.text.includes('Csak a már kitűzött időpontok látszanak'), a.text) && ok;
    ok = r.check('statisztika:várható:elrendezés:' + id, !a.over && s.over <= 0 && !s.small.length && !s.thin.length && !s.bad && !s.emoji, JSON.stringify([a.over, s])) && ok;
    // a saját betűnk nélkül is (lassú hálózat, offline): a készülék szélesebb betűjével sem lóg ki semmi, és a két oszlop egyforma marad
    const wideFont = await page.addStyleTag({ content: WIDE_FONT }), wide = await ahead(page), over = (await shape(page)).over;
    ok = r.check('statisztika:várható:széles-betű:' + id, !wide.over && over <= 0 && Math.abs(wide.cols[0] - wide.cols[1]) < 1, JSON.stringify([wide.over, over, wide.cols])) && ok;
    await wideFont.evaluate(n => n.remove());
    // a sáv és a felirat a kártya valódi hátterén is elválik (grafikai elem 3:1, szöveg 4,5:1)
    const con = await page.evaluate(() => {
      const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const t = document.querySelector('.st-ahead'), bg = lum(getComputedStyle(t.closest('.st-card')).backgroundColor), rel = c => { const l = lum(c); return (Math.max(l, bg) + 0.05) / (Math.min(l, bg) + 0.05); };
      return { ink: document.documentElement.classList.contains('theme-ink'), bar: rel(getComputedStyle(t.querySelector('.st-ahead-bar > span')).backgroundColor), text: Math.min(...[...t.querySelectorAll('th, b, small')].map(x => rel(getComputedStyle(x).color))) };
    });
    ok = r.check('statisztika:várható:kontraszt:' + id, con.ink === (theme === 'sötét') && con.bar >= 3 && con.text >= 4.5, JSON.stringify(con)) && ok;
    ok = r.check('statisztika:várható:letöltés:' + id, files.join() === 'core.js', 'fölösleges adatfájl: ' + files) && ok;
    ok = r.check('statisztika:várható:csak-olvas:' + id, JSON.stringify(await t.stored()) === before, 'az oldal írt a tárolóba') && ok;
    r.feature('Statisztika', `várható ismétlések naponta (${vn}, ${theme})`, ok ? 'verified' : 'failed');
  } })));

  // 3c. ugyanaz a mai szám minden helyen; éjfél után a nyitva hagyott oldal is az új napot mutatja; ha nincs mit mutatni, nincs üres táblázat
  jobs.push({ name: 'statisztika:várható:napváltás', options: { timezoneId: 'Europe/Budapest' }, async run(page, r, t) {
    await page.clock.setFixedTime(NOON);
    await t.seed(planned());
    await t.go('pages/stats.html');
    const text = async h => (await page.locator('.st-card', { has: page.locator('h2', { hasText: new RegExp('^' + h + '$') }) }).innerText()).replace(/\s+/g, ' ');
    const back = () => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    let ok = r.check('statisztika:várható:azonos', (await text('Szókincs')).includes('ismétlés ma 9') && (await text('Leckekérdések ismétlése')).includes('most esedékes 5'), 'a két kártya mai száma eltér');
    await page.evaluate(() => { document.querySelector('.st-ahead').dataset.kept = '1'; });
    await back();
    ok = r.check('statisztika:várható:nem-rajzol-újra', await page.locator('.st-ahead[data-kept]').count() === 1, 'változatlan adatnál is újrarajzolt') && ok;
    await page.clock.setFixedTime(Date.parse('2026-10-23T00:05:00+02:00'));
    await back();
    let a = await ahead(page);
    ok = r.check('statisztika:várható:éjfél-után', same(a, [11, 0, 7, 1, 0, 12, 5, 6], [11, 0, 3, 3, 0, 0, 2, 5]) && a.days[0] === 'Ma okt. 23.' && a.days[7] === 'Péntek okt. 30.', JSON.stringify(a)) && ok;
    // csak szókincs: itt éjfélkor semmilyen darabszám nem változik, egyedül a dátum
    await page.clock.setFixedTime(NOON);
    await t.seed(Object.assign({}, calm, { hanziflow_vocab_v1: { cards: { [ids[0]]: card({ due: D0 + 3 }) }, lessons: {} }, hanziflow_srs_v1: {} }));
    await t.go('pages/stats.html');
    const noon = await ahead(page);
    await page.clock.setFixedTime(Date.parse('2026-10-23T00:05:00+02:00'));
    await back();
    a = await ahead(page);
    ok = r.check('statisztika:várható:éjfél-csak-szókincs', same(noon, [0, 0, 0, 1, 0, 0, 0, 0], Array(8).fill(0)) && same(a, [0, 0, 1, 0, 0, 0, 0, 0], Array(8).fill(0)) && a.days[0] === 'Ma okt. 23.', JSON.stringify([noon && noon.n, a])) && ok;
    // csak később esedékes ismétlés: a legközelebbi napja látszik, üres táblázat nem
    await page.clock.setFixedTime(NOON);
    await t.seed(Object.assign({}, calm, { hanziflow_vocab_v1: { cards: { [ids[0]]: card({ due: D0 + 12 }) }, lessons: {} }, hanziflow_srs_v1: { 'lesson:l1:0': item('2026-11-20T08:00+01:00') } }));
    await t.go('pages/stats.html');
    a = await ahead(page);
    ok = r.check('statisztika:várható:csak-később', !!a && !a.days.length && a.text.endsWith('A következő 7 napra nincs kitűzött ismétlésed. A legközelebbi: 2026. nov. 3.'), a && a.text) && ok;
    // csak a nap folyamán esedékes kérdés: a „most" és a „ma" nem keveredik
    await t.seed(Object.assign({}, calm, { hanziflow_vocab_v1: { cards: {}, lessons: {} }, hanziflow_srs_v1: { 'lesson:l1:0': item('2026-10-22T20:00+02:00'), 'lesson:l1:1': item('2026-10-22T21:00+02:00') } }));
    await t.go('pages/stats.html');
    a = await ahead(page);
    ok = r.check('statisztika:várható:ma-később', same(a, Array(8).fill(0), [2, 0, 0, 0, 0, 0, 0, 0]) && a.text.includes('A mai 2 leckekérdés a nap folyamán lesz esedékes.') && (await text('Leckekérdések ismétlése')).includes('most esedékes 0'), a && a.text) && ok;
    // hiányos vagy sérült bejegyzés: nem törik el az oldal, és nem kerül kitalált napra
    await t.seed(Object.assign({}, calm, { hanziflow_vocab_v1: { cards: { [ids[0]]: { n: 2, L: 1 }, [ids[1]]: null, [ids[2]]: card({ due: D0 + 1 }) }, lessons: {} }, hanziflow_srs_v1: { 'lesson:l1:0': { box: 1 }, 'lesson:l1:1': item('2026-10-24T08:00+02:00') } }));
    await t.go('pages/stats.html');
    a = await ahead(page);
    ok = r.check('statisztika:várható:hiányos-adat', same(a, [0, 1, 0, 0, 0, 0, 0, 0], [1, 0, 1, 0, 0, 0, 0, 0]), a && JSON.stringify(a.n)) && ok;
    // elvégzett lecke van, ismétlés még nincs: a kártya meg sem jelenik
    await t.seed(Object.assign({}, calm, { hanziflow_vocab_v1: { cards: {}, lessons: {} }, hanziflow_srs_v1: {} }));
    await t.go('pages/stats.html');
    ok = r.check('statisztika:várható:nincs-ismétlés', await ahead(page) === null && (await page.innerText('#statsContent')).includes('HSK 1'), 'üres kártya látszik') && ok;
    r.feature('Statisztika', 'várható ismétlések: napváltás, üres és hiányos adat', ok ? 'verified' : 'failed');
  } });

  // 3d. nehéz szavak. Az elvárt lista a kártyákból és a szabályból jön: legalább 3 elfelejtés, 21 nap alatti stabilitás, nincs „már tudom" jelölés.
  const word = (zh, n) => W.filter(w => w[0] === zh)[n || 0], same2 = [word('花', 0), word('花', 1), word('长', 0), word('长', 1)];
  const HARD = same2.concat([word('西安'), word('公共汽车'), word('对不起')].filter(Boolean), W.filter(w => w[3][0] >= 31 && w[3][0] <= 34).slice(0, 9)).map((w, i) => ({ w, l: 3 + i % 4, due: (i * 5) % 7 - 2 }));
  const HARD_IDS = HARD.map(h => idOf(h.w)), rest = W.filter(w => !HARD_IDS.includes(idOf(w))).slice(0, 6);
  const hardCards = now0 => {
    const D1 = day(now0), c = o => Object.assign({ s: 3, d: 8, due: D1 + 1, t: now0 - 86400000, n: 9, l: 3, f: D1 - 40, L: 1 }, o);
    return Object.assign(Object.fromEntries(HARD.map(h => [idOf(h.w), c({ l: h.l, due: D1 + h.due, L: h.w[3][0] })])), {
      [idOf(rest[0])]: c({ l: 2 }), [idOf(rest[1])]: c({ l: 9, s: 21 }), [idOf(rest[2])]: c({ l: 9, k: 1 }), [idOf(rest[3])]: c({ l: 0 }), [idOf(rest[4])]: { a: 1, m: 5, L: 1 } });
  };
  const inDays = n => n <= 0 ? 'ma' : n === 1 ? 'holnap' : n + ' nap múlva';
  const WANT = HARD.slice().sort((a, b) => b.l - a.l || Math.max(0, a.due) - Math.max(0, b.due) || (idOf(a.w) < idOf(b.w) ? -1 : 1));
  const plain = WANT.map(h => `${h.w[0]} ${h.l} elfelejtés · ismétlés ${inDays(h.due)}`);
  const spoken = w => w[1].replace(/·(?=[aeoāáǎàēéěèōóǒò])/gi, '’').replace(/·/g, '');
  const solved = WANT.map(h => `${h.w[0]} ${spoken(h.w)} ${h.w[2]}${h.w[4] ? ' ' + h.w[4] : ''} ${h.l} elfelejtés · ismétlés ${inDays(h.due)}`);
  const hardRows = page => page.$$eval('#stHard li', x => x.map(y => y.innerText.replace(/\s+/g, ' ').trim()));
  const hardSeed = () => Object.assign({}, calm, { hanziflow_vocab_v1: { cards: hardCards(Date.now()), lessons: {} } });
  [['kis-telefon', { width: 320, height: 640 }]].concat(VIEWS).forEach(([vn, viewport]) => ['világos', 'sötét'].forEach(theme => jobs.push({ name: `statisztika:nehéz:${vn}:${theme}`, options: { viewport }, async run(page, r, t) {
    const id = `${vn}:${theme}`, files = [], fits = s => s.over <= 0 && !s.small.length && !s.thin.length && !s.bad && !s.emoji;
    page.on('request', q => { if (/\/js\/data\//.test(q.url())) files.push(q.url().split('/').pop()); });
    await t.seed(hardSeed());
    if (theme === 'sötét') await page.addInitScript(() => localStorage.setItem('hanziflow_theme', 'ink'));
    await t.go('pages/stats.html');
    const before = JSON.stringify(await t.stored()), first = await hardRows(page);
    let ok = r.check('statisztika:nehéz:lista:' + id, first.join('|') === plain.slice(0, 10).join('|'), JSON.stringify(first));
    const count = await page.evaluate(() => [...document.querySelectorAll('.st-states .is-hard strong')].map(x => x.innerText).join());
    ok = r.check('statisztika:nehéz:darabszám:' + id, count === String(HARD.length) && (await page.innerText('#statsContent')).includes(HARD.length + ' szó, amelyet legalább háromszor elfelejtettél'), count) && ok;
    let s = await shape(page);
    ok = r.check('statisztika:nehéz:elrendezés:' + id, fits(s), JSON.stringify(s)) && ok;
    ok = r.check('statisztika:nehéz:nincs-letöltés:' + id, files.join() === 'core.js', 'kérés nélkül is letöltött: ' + files) && ok;
    await page.click('#stAnswers'); await page.locator('.st-hard-hu').first().waitFor();
    ok = r.check('statisztika:nehéz:megoldás:' + id, (await hardRows(page)).join('|') === solved.slice(0, 10).join('|'), JSON.stringify(await hardRows(page))) && ok;
    await page.click('#stAllHard');
    ok = r.check('statisztika:nehéz:mind:' + id, (await hardRows(page)).join('|') === solved.join('|') && await page.locator('#stAllHard').count() === 0 && await page.evaluate(() => document.activeElement === document.querySelectorAll('#stHard a')[10]), JSON.stringify((await hardRows(page)).slice(10))) && ok;
    s = await shape(page);
    ok = r.check('statisztika:nehéz:megoldás-elrendezés:' + id, fits(s), JSON.stringify(s)) && ok;
    const wideFont = await page.addStyleTag({ content: WIDE_FONT }), over = (await shape(page)).over;
    ok = r.check('statisztika:nehéz:széles-betű:' + id, over <= 0, 'kilóg: ' + over) && ok;
    await wideFont.evaluate(n => n.remove());
    await page.click('#stAnswers'); const hidden = await hardRows(page); await page.click('#stAnswers'); await page.locator('.st-hard-hu').first().waitFor();
    ok = r.check('statisztika:nehéz:elrejt:' + id, hidden.join('|') === plain.join('|') && files.join() === 'core.js,vocab.js', `letöltve: ${files}; ${hidden[0]}`) && ok;
    const con = await page.evaluate(() => {
      const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const list = document.getElementById('stHard'), bg = lum(getComputedStyle(list.closest('.st-card')).backgroundColor), rel = c => { const l = lum(c); return (Math.max(l, bg) + 0.05) / (Math.min(l, bg) + 0.05); };
      return Math.min(...[...list.querySelectorAll('.st-hard-zh, strong, .st-hard-hu, small, .st-sub')].map(x => rel(getComputedStyle(x).color)));
    });
    ok = r.check('statisztika:nehéz:kontraszt:' + id, con >= 4.5, con) && ok;
    ok = r.check('statisztika:nehéz:csak-olvas:' + id, JSON.stringify(await t.stored()) === before, 'az oldal írt a tárolóba') && ok;
    r.feature('Statisztika', `nehéz szavak listája (${vn}, ${theme})`, ok ? 'verified' : 'failed');
  } })));

  // 3e. a szó lapja a listából; az azonos írásjegyű, de más jelentésű szó a sajátját nyitja; a nyitva hagyott oldal frissül, a megoldás nyitva marad
  jobs.push({ name: 'statisztika:nehéz:szólap', async run(page, r, t) {
    let ok = true;
    await t.seed(hardSeed());
    await t.go('pages/stats.html');
    await page.click('#stAnswers'); await page.locator('.st-hard-hu').first().waitFor();
    await page.evaluate(id => { const v = JSON.parse(localStorage.hanziflow_vocab_v1); v.cards[id].l = 50; localStorage.hanziflow_vocab_v1 = JSON.stringify(v); document.dispatchEvent(new Event('visibilitychange')); }, HARD_IDS[1]);
    const top = (await hardRows(page))[0];
    ok = r.check('statisztika:nehéz:frissül', top.startsWith('花 ') && top.includes(HARD[1].w[2]) && top.includes('50 elfelejtés'), top) && ok;
    for (let i = 0; i < 4; i++) {
      await t.go('pages/stats.html'); await page.click('#stAllHard');
      await page.click(`#stHard a[href$="${encodeURIComponent(HARD_IDS[i])}"]`); await page.waitForURL(/vocab\.html/); await page.locator('#vcSheet[open]').waitFor();
      const sheet = await page.evaluate(() => [document.getElementById('vcSheetT').innerText, document.querySelector('.vc-sheet-hu').innerText].map(x => x.trim()));
      ok = r.check('statisztika:nehéz:szólap:' + HARD_IDS[i], sheet[0].startsWith(spoken(HARD[i].w)) && sheet[1].startsWith(HARD[i].w[2]), sheet.join(' / ')) && ok;
    }
    await page.click('#vcSheet [data-act="close"]');
    ok = r.check('statisztika:nehéz:szólap-bezárva', await page.locator('#vcSheet[open]').count() === 0 && await page.locator('#vcLevels .vc-level').count() > 0, 'bezárás után nem a Szókincs látszik') && ok;
    await t.go('pages/vocab.html?word=' + encodeURIComponent('nincs|ilyen'));
    ok = r.check('statisztika:nehéz:ismeretlen-szó', await page.locator('#vcSheet[open]').count() === 0 && await page.locator('#vcLevels .vc-level').count() > 0, 'ismeretlen szónál nem a Szókincs nyílik') && ok;
    r.feature('Statisztika', 'nehéz szavak: a szó lapja, frissülés', ok ? 'verified' : 'failed');
  } });

  // 3f. a szólista nem jön meg: üzenet, a lista marad, és újra lehet próbálni; nehéz szó nélkül nincs kártya; a szólistában nem szereplő szó sem töri el
  const net = { off: false, files: { 'js/data/vocab.js': null } };
  jobs.push({ name: 'statisztika:nehéz:hiba', net, async run(page, r, t) {
    const v = hardSeed(); v.hanziflow_vocab_v1.cards['龘|dá'] = Object.assign({}, v.hanziflow_vocab_v1.cards[HARD_IDS[0]], { l: 90 });
    await t.seed(v); await t.go('pages/stats.html');
    await page.click('#stAnswers'); await page.locator('.st-card .load-note').waitFor();
    let ok = r.check('statisztika:nehéz:hiba-üzenet', (await page.innerText('.st-card .load-note')).startsWith('Nem sikerült betölteni a szólistát') && await page.isEnabled('#stAnswers') && (await page.innerText('#stAnswers')) === 'Kiejtés és jelentés' && (await hardRows(page)).length === 10, 'nincs üzenet, vagy eltűnt a lista');
    delete net.files['js/data/vocab.js'];
    await page.click('#stAnswers'); await page.locator('.st-hard-hu').first().waitFor();
    const rows = await hardRows(page);
    ok = r.check('statisztika:nehéz:újra', await page.locator('.st-card .load-note').count() === 0 && rows[0].startsWith('龘 Ez a szó nincs a szólistában.') && rows[1] === solved[0], rows.slice(0, 2).join(' | ')) && ok;
    const c = hardCards(Date.now()); HARD_IDS.forEach(id => { delete c[id]; });
    await t.seed({ hanziflow_vocab_v1: { cards: c, lessons: {} } }); await t.go('pages/stats.html');
    ok = r.check('statisztika:nehéz:nincs', await page.locator('#stHard').count() === 0 && !(await page.innerText('#statsContent')).includes('Nehéz szavak'), 'nehéz szó nélkül is látszik a kártya') && ok;
    r.feature('Statisztika', 'nehéz szavak: sikertelen letöltés, üres állapot', ok ? 'verified' : 'failed');
  } });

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
