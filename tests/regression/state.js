// Az állapotjelek: elvégzett · folyamatban · még nem kezdted el. Az úton és a leckében ugyanaz a jel áll, a régi
// „hol tartottál" jelzőből (lesson_pos_v1) is kiolvassa, meddig jutott a tanuló, és a lapozás nem törli a korábbi jelölést.
module.exports = () => [{ name: 'állapotjelek', async run(page, r, t) {
  await t.seed({ hanziflow_path_v1: { level: 'zero', steps: { 'l0-lesson': { best: 0.9, done: true, ts: 1 }, 'l1-lesson': { best: 0.4, done: false, ts: 1 } } },
    hanziflow_lesson_pos_v1: { l2: 5 } });
  await t.go('pages/path.html');
  const map = await page.evaluate(() => {
    const kind = el => { const m = el && el.querySelector('.hf-state'); return m ? m.getAttribute('class').replace('hf-state is-', '') : 'nincs'; };
    const toc = id => kind(document.querySelector(`.ptoc-step-btn[data-step="${id}"]`));
    return ['l0-lesson', 'l1-lesson', 'l2-lesson', 'l3-lesson'].map(toc).join();
  });
  let ok = r.check('állapot:út', map === 'done,part,part,none', map);
  const list = () => page.evaluate(() => ({ cur: _lesson.steps.cur, marks: [...document.querySelectorAll('#lsList .ls-item')].map(b => {
    const m = b.querySelector('.hf-state'); return m ? m.getAttribute('class').replace('hf-state is-', '') : 'nincs'; }).join() }));
  await t.go('pages/lesson.html?id=l2');
  const a = await list();
  ok = r.check('állapot:régi-jelző', a.cur === 5 && /^done,done,(done|part),none/.test(a.marks), JSON.stringify(a)) && ok;
  await page.evaluate(() => _lesson.showLap(0));
  await t.untilStored('hanziflow_lesson_pos_v1', v => v.l2 === 0);
  await t.go('pages/lesson.html?id=l2');
  const b = await list();
  ok = r.check('állapot:visszalapozás-után', b.cur === 0 && b.marks.startsWith('done,done') && b.marks.split('done').length >= a.marks.split('done').length, JSON.stringify([a, b])) && ok;
  // közvetlenül a gyakorlókörre érkezve a kihagyott lapok nem számítanak olvasottnak
  await t.go('pages/lesson.html?id=l4&round=listen');
  await t.go('pages/lesson.html?id=l4');
  const d = await list();
  ok = r.check('állapot:egyből-a-kör', !/done/.test(d.marks), JSON.stringify(d)) && ok;
  await t.go('pages/lesson.html?id=l0');
  const c = await list();
  ok = r.check('állapot:kész-lecke', !/none|part|nincs/.test(c.marks), c.marks) && ok;
  r.feature('Haladásjelek', 'út és lecke, korábbi mentésből is', ok ? 'verified' : 'failed');
} }];
