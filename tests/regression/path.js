// A tanulási út: a lépések hivatkozásai a megfelelő oldalt és beállítást nyitják, a haladás megjelenik a térképen,
// és a lépéshez tartozó kör teljesíti a lépést.
module.exports = function (D, P, inScope) {
  const steps = D.HANZIFLOW_PATH, jobs = [];
  const href = (s) => s.href + (s.href.includes('?') ? '&' : '?') + 'step=' + s.id;

  // a gyakorló modulok, dolgozatok és vizsgák lépései: az előre beállított kör áll-e be, és elindul-e
  const X = { sentence: ['sm', '_sentence'], measure: ['mw', '_measure'], pinyin: ['py', '_pinyin'], numbers: ['nm', '_numbers'], tones: ['tones', '_tones'] };
  steps.filter(s => s.module !== 'lesson').forEach(s => jobs.push({ name: 'út-lépés:' + s.id, async run(page, r, t) {
    await t.go(href(s));
    const set = (s.preset || {}).set || {};
    const g = await page.evaluate(({ s, set, x }) => {
      const M = x ? window[x[1]] : s.module === 'exam' ? window._exam : window._tests;
      if (!M) return { none: true };
      const st = M.settings || M.drillSettings, diff = Object.keys(set).filter(k => JSON.stringify(st[k]) !== JSON.stringify(set[k])).map(k => `${k}: ${JSON.stringify(st[k])} ≠ ${JSON.stringify(set[k])}`);
      const id = (/[?&]test=(\w+)/.exec(s.href) || [])[1];
      const btn = id ? document.querySelector(`[data-test="${id}"]`) : document.getElementById(x ? x[0] + 'Start' : 'exStart');
      if (!btn) return { diff, btn: false };
      btn.click();
      return { diff, btn: true, n: (M.run.cards || M.run.qs).length, want: set.cardCount || null, banner: !!document.querySelector('.path-banner') };
    }, { s: { module: s.module, href: s.href }, set, x: X[s.module] || null });
    const ok = r.check('út-beállítás:' + s.id, !g.none && g.btn && !g.diff.length && g.n > 0 && (!g.want || g.n === g.want) && g.banner, JSON.stringify(g));
    r.feature('A tanulási út modul-lépései', s.id, ok ? 'started' : 'failed');
  } }));

  // a leckék lépései a megfelelő leckét és kört nyitják
  jobs.push({ name: 'út-leckék', async run(page, r, t) {
    for (const s of steps.filter(s => s.module === 'lesson' && inScope({ no: +s.id.match(/\d+/)[0] }))) {
      await t.go(href(s));
      const g = await page.evaluate(() => ({ id: window._lesson.lesson.id, cur: _lesson.steps.cur, last: _lesson.steps.laps.length - 1, btn: document.getElementById('lsNext').textContent }));
      const mode = (/round=(\w+)/.exec(s.href) || [])[1];
      const ok = r.check('út-lecke:' + s.id, g.id === (/id=(\w+)/.exec(s.href) || [])[1] && (mode ? g.cur === g.last && g.btn === (mode === 'listen' ? 'Hallás utáni kör' : 'Olvasás') : g.cur === 0), JSON.stringify(g));
      r.feature('A tanulási út lecke-lépései', s.id, ok ? 'loaded' : 'failed');
    }
  } });

  // a térkép: minden fejezet kirajzolódik; elvégzett lépések után a folytatás a következő kötelező lépésre mutat
  jobs.push({ name: 'térkép', async run(page, r, t) {
    await t.go('index.html');
    const empty = await page.evaluate(() => ({ units: HANZIFLOW_PATH_UNITS.length, chooser: document.getElementById('homeMain').innerText.length, own: Object.keys(localStorage).filter(k => k === 'hanziflow_sessions_v1' || k === 'hanziflow_srs_v1') }));
    r.check('térkép:új-tanuló', empty.chooser > 60 && !empty.own.length, JSON.stringify(empty));
    const need = steps.filter(s => !s.optional);
    let ok = true;
    for (const n of [1, 40, need.length - 1]) {
      const done = {}; need.slice(0, n).forEach(s => { done[s.id] = { done: true, best: 1, ts: 1 }; });
      await page.evaluate(d => localStorage.setItem('hanziflow_path_v1', JSON.stringify({ level: 'zero', steps: d })), done);
      await t.go('index.html');
      const g = await page.evaluate(() => ({ next: (document.querySelector('.continue-btn') || {}).href || '', rows: HanziFlowPath.view().rows.filter(x => x.done).length }));
      ok = r.check('térkép:folytatás:' + n, g.next.includes('step=' + need[n].id), `várt: ${need[n].id}, kapott: ${g.next.split('/').pop()}`) && ok;
      ok = r.check('térkép:kész-lépések:' + n, g.rows === n, `${g.rows} kész lépés ${n} helyett`) && ok;
    }
    // aki már olvassa a pinyint, annak az előkészítő („zero" szintű) lépések kimaradnak
    await page.evaluate(() => localStorage.setItem('hanziflow_path_v1', JSON.stringify({ level: 'pinyin', steps: {} })));
    await t.go('index.html');
    const skip = await page.evaluate(() => 'step=' + HanziFlowPath.view().next.step.id), firstStep = need.find(s => s.level !== 'zero');
    ok = r.check('térkép:előkészítő-átugorva', skip === "step=" + firstStep.id, skip.split('/').pop()) && ok;
    r.feature('Kezdőlap', 'folytatás és haladás a tanulási úton', ok ? 'verified' : 'failed');
  } });
  return jobs;
};
