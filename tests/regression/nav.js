// A navigáció: minden oldalon megvan és a méretnek megfelelő változat látszik, egyetlen aktív menüponttal;
// a menüpontok létező oldalra visznek, és a tanulási út régi címe (index.html#path) az új oldalon köt ki.
const { PAGES } = require('./pages');
const CURRENT = { 'index.html': 'home', 'pages/path.html': 'path', 'pages/lesson.html?id=l1': 'path', 'pages/exam.html': 'exams', 'pages/tests.html': 'exams',
  'pages/vocab.html': 'vocab', 'pages/stats.html': 'stats', 'pages/login.html': 'account', 'pages/register.html': 'account' };

module.exports = () => [['mobil', { width: 360, height: 760 }], ['tablet', { width: 820, height: 1100 }], ['asztali', { width: 1280, height: 800 }]].map(([vn, viewport]) => ({
  name: 'navigáció:' + vn, options: { viewport }, async run(page, r, t) {
    const wide = viewport.width >= 1024, box = wide ? '.hf-side' : '.hf-tabbar', other = wide ? '.hf-tabbar' : '.hf-side';
    let ok = true, hrefs = [];
    for (const [url] of PAGES) {
      await t.go(url);
      const g = await page.evaluate(({ box, other }) => {
        const el = document.querySelector(box), links = [...el.querySelectorAll('[data-tab]')];
        return { other: document.querySelector(other).getClientRects().length, shown: el.getClientRects().length,
          active: links.filter(a => a.classList.contains('active') && a.getAttribute('aria-current') === 'page').map(a => a.dataset.tab),
          small: links.filter(a => { const b = a.getBoundingClientRect(); return b.height < 44 || b.width < 44; }).map(a => a.dataset.tab),
          href: links.map(a => a.dataset.tab + '=' + new URL(a.href).pathname.replace('/HanziFlow/', '')) };
      }, { box, other });
      let want = CURRENT[url] || 'modules'; if (!wide && want === 'exams') want = 'modules'; if (!wide && want === 'stats') want = 'home';
      ok = r.check(`nav:${url}:${vn}`, g.shown && !g.other && g.active.join() === want && !g.small.length, JSON.stringify(g)) && ok;
      if (hrefs.length) ok = r.check(`nav:azonos:${url}:${vn}`, g.href.join() === hrefs.join(), g.href.join()) && ok;
      else hrefs = g.href;
    }
    // valódi kattintás minden menüpontra, a kezdőlapról indulva
    for (const h of hrefs) {
      const [tab, file] = h.split('=');
      await t.go('index.html');
      await page.click(`${box} [data-tab="${tab}"]`);
      const there = await page.waitForURL(u => u.pathname === '/HanziFlow/' + file, { timeout: 4000 }).then(() => true, () => false);
      ok = r.check(`nav:kattintás:${tab}:${vn}`, there, 'ide jutott: ' + page.url()) && ok;
    }
    await t.seed({ hanziflow_path_v1: { level: 'zero', steps: {} } });
    await t.go('index.html#path').catch(() => {});       // az átirányítás megszakíthatja a betöltést
    const moved = await page.waitForURL(u => u.pathname.endsWith('/pages/path.html'), { timeout: 4000 }).then(() => true, () => false);
    ok = r.check('nav:régi-út-cím:' + vn, moved, 'ide jutott: ' + page.url()) && ok;
    r.feature('Navigáció', vn, ok ? 'verified' : 'failed');
  }
}));
