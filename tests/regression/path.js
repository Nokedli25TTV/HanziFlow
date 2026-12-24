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
    const g = await page.evaluate(async ({ s, set, x }) => {
      const M = x ? window[x[1]] : s.module === 'exam' ? window._exam : window._tests;
      if (!M) return { none: true };
      const st = M.settings || M.drillSettings, diff = Object.keys(set).filter(k => JSON.stringify(st[k]) !== JSON.stringify(set[k])).map(k => `${k}: ${JSON.stringify(st[k])} ≠ ${JSON.stringify(set[k])}`);
      const id = (/[?&]test=(\w+)/.exec(s.href) || [])[1];
      const btn = id ? document.querySelector(`[data-test="${id}"]`) : document.getElementById(x ? x[0] + 'Start' : 'exStart');
      if (!btn) return { diff, btn: false };
      // a beállított szint a lobbiban is létezik-e (különben az app csendben a HSK 1-re esne vissza)
      const lv = s.module !== 'tests' && set.level, tab = !lv || !!document.querySelector(`main [data-level="${lv}"].active`);
      btn.click();
      if (s.module === 'tests') await __T.until(() => M.run.qs.length);      // a dolgozat szintje ekkor töltődik be
      return { diff, tab, btn: true, n: (M.run.cards || M.run.qs).length, want: set.cardCount || null, banner: !!document.querySelector('.path-banner') };
    }, { s: { module: s.module, href: s.href }, set, x: X[s.module] || null });
    const ok = r.check('út-beállítás:' + s.id, !g.none && g.btn && g.tab && !g.diff.length && g.n > 0 && (!g.want || g.n === g.want) && g.banner, JSON.stringify(g));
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

  // A térkép. Minden eset külön böngésző-környezetben, üres tárolóval indul, és csak akkor vált oldalt,
  // amikor a mentett érték egy másik lapról is visszaolvasható.
  const KEY = 'hanziflow_path_v1', need = steps.filter(s => !s.optional), firstStep = need.find(s => s.level !== 'zero');
  const map = (name, run) => jobs.push({ name: 'térkép:' + name, async run(page, r, t) {
    const before = Object.keys(await t.stored());
    let ok = r.check('térkép:tiszta-indulás:' + name, !before.length, 'a tárolóban már volt: ' + before);
    ok = await run(page, r, t) && ok;
    r.feature('Kezdőlap', 'folytatás és haladás a tanulási úton', ok ? 'verified' : 'failed');
  } });
  const home = async (page, t) => {
    await t.go('index.html');
    return page.evaluate(async () => {
      await __T.until(() => document.querySelector('.continue-btn'));
      const v = HanziFlowPath.view();
      return { href: (document.querySelector('.continue-btn') || {}).href || '', next: v.next && v.next.step.id, done: v.rows.filter(x => x.done).map(x => x.step.id) };
    });
  };
  const leadsTo = (g, step) => g.next === step.id && g.href.endsWith('step=' + step.id);
  const got = (g, step) => `várt: ${step.id}, kapott: ${g.next}, gomb: ${g.href.split('/').pop() || 'nincs'}`;
  const choose = async (page, r, t, level, id) => {
    await t.go('index.html');
    await page.click(`.onboard-opt[data-level="${level}"]`);
    const s = await t.untilStored(KEY, v => v.level === level);
    return r.check(id, s.ok, s.detail);
  };

  map('új-tanuló', async (page, r, t) => {
    await t.go('index.html');
    const g = await page.evaluate(() => ({ chars: document.getElementById('homeMain').innerText.length, own: Object.keys(localStorage).filter(k => k === 'hanziflow_sessions_v1' || k === 'hanziflow_srs_v1') }));
    return r.check('térkép:új-tanuló', g.chars > 60 && !g.own.length, JSON.stringify(g));
  });

  // előkészített haladás: a folytatás a következő kötelező lépésre mutat
  for (const n of [1, 40, need.length - 1]) map('folytatás-' + n, async (page, r, t) => {
    const done = {}; need.slice(0, n).forEach(s => { done[s.id] = { done: true, best: 1, ts: 1 }; });
    await t.seed({ [KEY]: { level: 'zero', steps: done } });
    const g = await home(page, t);
    return [r.check('térkép:folytatás:' + n, leadsTo(g, need[n]), got(g, need[n])),
      r.check('térkép:kész-lépések:' + n, g.done.length === n, `${g.done.length} kész lépés ${n} helyett`)].every(Boolean);
  });

  // az app saját mentése: szintválasztás, majd egy befejezett lecke-kör eredménye túléli-e az oldalváltást
  map('mentés', async (page, r, t) => {
    const step = need[0], ok = [await choose(page, r, t, 'zero', 'térkép:mentés:szint')];
    await t.go(href(step));
    await page.evaluate(() => HanziFlowPath.onSession({ module: 'lesson', mode: 'check', questionCount: 10, correctCount: 9 }));
    const s = await t.untilStored(KEY, v => v.level === 'zero' && v.steps[step.id] && v.steps[step.id].done && v.steps[step.id].best === 0.9);
    ok.push(r.check('térkép:mentés:lépés', s.ok, s.detail));
    const g = await home(page, t);
    ok.push(r.check('térkép:mentés:oldalváltás-után', leadsTo(g, need[1]) && g.done.join() === step.id, got(g, need[1]) + ', kész: ' + g.done));
    return ok.every(Boolean);
  });

  // aki már olvassa a pinyint, annak az előkészítő („zero" szintű) lépések kimaradnak
  map('előkészítő', async (page, r, t) => {
    const ok = await choose(page, r, t, 'pinyin', 'térkép:mentés:pinyin-szint'), g = await home(page, t);
    return r.check('térkép:előkészítő-átugorva', leadsTo(g, firstStep), got(g, firstStep)) && ok;
  });
  return jobs;
};
