// Kilépés kör közben (✕, majd megerősítés): a megadott válaszok a naplóba kerülnek, és az oldal kör nélküli állapotba áll vissza.
const CASES = [
  ['lecke', 'pages/lesson.html?id=l20', '#lqStart', '#lqExit', () => _lesson.showLap(_lesson.steps.laps.length - 1)],
  ['tónusok', 'pages/tones.html', '#tonesStart', '#tonesExit'],
  ['mérőszavak', 'pages/measure.html', '#mwStart', '#mwExit'],
  ['mondatok', 'pages/sentence.html', '#smStart', '#smExit'],
  ['számok', 'pages/numbers.html', '#nmStart', '#nmExit'],
  ['szókincs', 'pages/vocab.html?lesson=3', '#vcStart', '#vcExit', () => document.querySelector('[data-add="3"]').click(),
    async page => { await page.click('#vcFlip'); await page.waitForTimeout(300); await page.click('[data-grade="1"]'); }]
];
module.exports = () => CASES.map(([name, url, start, exit, prep, answer]) => ({ name: 'kilépés:' + name, async run(page, r, t) {
  await t.go(url);
  if (prep) await page.evaluate(prep);
  await page.locator(start).first().click();
  if (answer) await answer(page);
  else await page.locator('.dont-know-btn').first().click();       // egy válasz: a többi modulban van „Nem tudom"
  await page.locator(exit).click();
  await page.locator('.hf-exit-yes').click();
  await page.waitForTimeout(100);
  const got = await page.evaluate(() => ({ round: document.body.classList.contains('round-active'), active: HanziFlowRound.isActive(),
    log: JSON.parse(localStorage.getItem('hanziflow_sessions_v1') || '[]').map(s => [s.questionCount, s.partial]) }));
  const ok = r.check('kilépés:' + name, !got.round && !got.active && JSON.stringify(got.log) === '[[1,true]]', JSON.stringify(got));
  r.feature('Kilépés kör közben', name + ': a részeredmény megmarad', ok ? 'verified' : 'failed');
} }));
