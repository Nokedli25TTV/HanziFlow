// A fejlesztői központ (admin/) böngészőben: mind a hat rész, a kattintható napok, a szűrők, a feladatokból számolt százalékok, az élő GitHub-lekérés és a hibái.
// Az elvárt értékek a data/*.json fájlokból jönnek, nem az oldal saját számításából. A GitHub válaszát a teszt adja; valódi kérés nem megy ki.
const { read } = require('../lib/load'), { history } = require('../data/admin');
const src = n => JSON.parse(read(`admin/data/${n}.json`));
const VIEWS = ['attekintes', 'roadmap', 'naplo', 'feladatok', 'kiadas', 'statisztika'];
const URL0 = 'admin/index.html', settled = page => page.waitForFunction(() => { const e = document.querySelector('[data-live]'); return e && e.dataset.live !== 'loading'; });
const open = (page, hash) => page.evaluate(h => new Promise(f => { if (location.hash === '#' + h) return f(); addEventListener('hashchange', () => requestAnimationFrame(f), { once: true }); location.hash = h; }), hash);

// a látható felület általános hibái az éppen nyitott részen
const audit = page => page.evaluate(() => {
  const out = [], seen = new Set(), say = x => { if (!seen.has(x)) { seen.add(x); out.push(x); } };
  if (document.documentElement.scrollWidth > innerWidth) say('vízszintes túllógás: ' + document.documentElement.scrollWidth);
  if (/undefined|NaN|\[object|\bnull\b|\{[^{}]*\|[^{}]*\}/.test(document.body.innerText)) say('nyers érték: ' + document.body.innerText.match(/.{0,20}(undefined|NaN|\[object|\bnull\b|\{[^{}]*\|[^{}]*\}).{0,20}/)[0]);
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const back = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c[3]) stack.push(c); if (c[3] > 0.99) break; } return stack.reverse().reduce((b, c) => b.map((v, i) => i < 3 ? c[i] * c[3] + v * (1 - c[3]) : 1), [255, 255, 255, 1]); };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t; (t = walk.nextNode());) {
    const el = t.parentElement; if (!t.data.trim() || !el.getClientRects().length || el.closest('.skip, noscript, script')) continue;
    const s = getComputedStyle(el), px = parseFloat(s.fontSize), bg = lum(back(el)), fg = lum(rgb(s.color)), ratio = (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
    if (px < 12) say(`${px} px-es szöveg: ${t.data.trim().slice(0, 20)}`);
    if (ratio < (px >= 24 || (px >= 18.6 && s.fontWeight >= 700) ? 3 : 4.5)) say(`kevés kontraszt (${ratio.toFixed(1)}): ${t.data.trim().slice(0, 20)}`);
    if (/[\u3400-\u9fff]/.test(t.data) && !el.closest('[lang="zh-CN"]')) say('nyelvjelölés nélküli kínai: ' + t.data.trim().slice(0, 20));
  }
  document.querySelectorAll('#nav a, button, select, input, .daylist a, .days a, .legend a, summary, .runs a').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && (b.height < 43.5 || b.width < 39.5)) say(`kis célpont: ${e.textContent.trim().slice(0, 20)} ${Math.round(b.width)}×${Math.round(b.height)}`); });
  return out;
});

module.exports = () => {
  const T = src('tasks').tasks, stages = src('roadmap').stages, days = src('worklog').days, REL = src('releases'), commits = history(), byId = Object.fromEntries(T.map(t => [t.id, t]));
  const offline = { files: {}, other: route => route.abort('internetdisconnected') };
  const jobs = [['320', { width: 320, height: 640 }, 'dark'], ['mobil', { width: 390, height: 844 }, 'light'], ['tablet', { width: 820, height: 1100 }, 'dark'], ['asztali', { width: 1360, height: 900 }, 'light']].map(([name, viewport, colorScheme]) => ({
    name: 'fejlesztői központ:' + name, net: offline, options: { viewport, colorScheme }, async run(page, r, t) {
      await t.go(URL0); await settled(page);
      let ok = r.check(`admin:mentett-adat:${name}`, /^Mentett adat · .+a GitHub most nem érhető el$/.test(await page.textContent('[data-live]')), await page.textContent('[data-live]'));
      for (const v of VIEWS) {
        await open(page, v);
        if (v !== 'attekintes') await page.$$eval('main details', l => l.forEach((d, i) => { if (i < 40) d.open = true; }));
        const bad = await audit(page), current = await page.$eval('#nav [aria-current="page"]', a => a.getAttribute('href'));
        ok = r.check(`admin:${v}:${name}`, !bad.length && current === '#' + v, bad.slice(0, 4).join(' | ') || current) && ok;
      }
      const dark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      ok = r.check(`admin:téma:${name}`, dark === (colorScheme === 'dark' ? 'rgb(10, 17, 48)' : 'rgb(255, 255, 255)'), dark) && ok;
      r.feature('Fejlesztői központ', `Megjelenés, ${name}`, ok ? 'verified' : 'failed');
    }
  }));

  jobs.push({ name: 'fejlesztői központ:tartalom', net: offline, options: { viewport: { width: 1360, height: 900 } }, async run(page, r, t) {
    await t.go(URL0); await settled(page);
    let ok = true; const check = (id, good, detail) => { ok = r.check('admin:' + id, good, detail) && ok; };
    // százalék = kész / nyilvántartott feladat
    const want = stages.filter(s => !['utana', 'kesobb'].includes(s.id)).map(s => { const all = T.filter(x => x.stage === s.id && x.status !== 'skipped'), n = all.filter(x => x.status === 'done').length; return `${s.name}|${n}/${all.length} · ${Math.floor(n / all.length * 100)}%`; });
    const got = await page.$$eval('.stages a', l => l.map(a => a.querySelector('b').textContent + '|' + a.querySelector('.num').textContent));
    check('százalékok', got.join() === want.join(), got.join(' '));
    const counts = await page.$$eval('.legend b', l => l.map(b => Number(b.textContent))), wantN = ['done', 'review', 'progress', 'planned', 'blocked'].map(k => T.filter(x => x.status === k).length);
    check('állapotok', counts.join() === wantN.join(), `${counts} helyett ${wantN}`);
    const kiadas = T.filter(x => x.stage === REL.next.stage), left = kiadas.filter(x => x.status !== 'done').length;
    check('kiadható-e', (await page.textContent('.verdict h2')).includes(left ? 'Még nem adható ki' : 'Minden kiadási feltétel'), await page.textContent('.verdict h2'));
    // a grafikon minden napja kattintható, és a nap teljes naplóját nyitja
    const bars = await page.$$eval('.days a', l => l.map(a => [a.getAttribute('href').split('/')[1], Number(a.querySelector('.v').textContent)])), perDay = {};
    commits.forEach(c => { perDay[c.d] = (perDay[c.d] || 0) + 1; });
    check('grafikon', bars.length === Math.min(14, new Set(Object.keys(perDay).concat(days.map(d => d.date))).size) && bars.every(([d, n]) => Math.abs(n - (perDay[d] || 0)) <= (d === bars[bars.length - 1][0] ? 99 : 0)), JSON.stringify(bars));
    for (const [d] of bars) {
      await open(page, 'attekintes'); await page.click(`.days a[href="#naplo/${d}"]`); await page.waitForSelector('.day');
      const day = days.find(x => x.date === d) || { entries: [] };
      const seen = await page.$$eval('.day .kind[data-kind]:not([data-kind=stray])', l => l.flatMap(k => [...k.querySelectorAll('.entry > b')].map(b => k.dataset.kind + '|' + b.textContent)));
      check('napló:' + d, seen.slice().sort().join('\n') === day.entries.map(e => e.kind + '|' + e.title).sort().join('\n'), seen.length + ' bejegyzés látszik, a naplóban ' + day.entries.length);
      const e = day.entries.find(x => (x.commits || []).length);
      if (e) { await page.click('.day details summary'); const shas = await page.$$eval('.day details[open] .sha', l => l.map(a => a.getAttribute('href'))); check('napló-commitok:' + d, shas.length > 0 && shas.every(h => /^https:\/\/github\.com\/Nokedli25TTV\/HanziFlow\/commit\/[0-9a-f]{7}$/.test(h)), shas.join()); }
    }
    // feladatok: szűrés, keresés, közvetlen hivatkozás
    await open(page, 'feladatok');
    const shown = () => page.$$eval('.tasks > li[id]', l => l.map(x => x.id.slice(8)).sort().join()), ids = f => T.filter(f).map(x => x.id).sort().join();
    check('feladatok:mind', await shown() === ids(() => true));
    await page.selectOption('[data-filter=allapot]', 'blocked'); await page.selectOption('[data-filter=felelos]', 'user');
    check('feladatok:szűrő', await shown() === ids(x => x.status === 'blocked' && x.owner === 'user'), await shown());
    await page.selectOption('[data-filter=allapot]', ''); await page.selectOption('[data-filter=felelos]', '');
    const one = T.find(x => (x.commits || []).length); await page.fill('[data-filter=q]', one.commits[0]);
    check('feladatok:keresés', await shown() === ids(x => (x.commits || []).includes(one.commits[0])), await shown());
    await page.fill('[data-filter=q]', 'ilyen nincs'); check('feladatok:üres', (await page.textContent('.tasks')).includes('Nincs ilyen feladat'));
    const b = T.find(x => (x.blockedBy || []).length); await open(page, 'feladatok/' + b.id);
    const box = await page.$eval('#feladat-' + b.id, e => ({ open: e.querySelector('details').open, text: e.textContent, top: e.getBoundingClientRect().top }));
    check('feladatok:hivatkozás', box.open && box.text.includes(b.why) && b.blockedBy.every(x => box.text.includes(byId[x].title)) && box.top >= -1 && box.top < 700, JSON.stringify(box).slice(0, 200));
    // kiadási központ
    await open(page, 'kiadas');
    const steps = await page.$$eval('.steps .row', l => l.map(a => a.getAttribute('href').split('/')[1]));
    check('kiadás:lista', steps.join() === REL.next.steps.flatMap(s => s.tasks).join(), steps.join());
    const live = new Set(require('child_process').execFileSync('git', ['-C', require('../lib/load').ROOT, 'rev-list', 'origin/' + REL.next.base]).toString().split('\n').map(x => x.slice(0, 7)));
    const wait = T.filter(x => x.status === 'done' && (x.commits || []).some(c => !live.has(c)));
    check('kiadás:várakozók', (await page.$$('.track')).length === wait.length, `${(await page.$$('.track')).length} helyett ${wait.length}`);
    check('kiadás:élő-hibák', (await page.$$('[data-list=live-bugs] > li')).length === wait.filter(x => x.live).length);
    check('kiadás:előzmények', (await page.textContent('main')).includes(REL.history[0].title));
    // az oldal nem hagy nyomot a tárolóban
    check('tároló-érintetlen', !Object.keys(await t.stored()).length, Object.keys(await t.stored()).join());
    r.feature('Fejlesztői központ', 'Számok, napló, feladatok, kiadási lista', ok ? 'verified' : 'failed');
  } });

  // élő adat: új commit és futó teszt a GitHubról; a commit szövege ellenséges, mégis csak szöveg marad
  const snap = require('../../admin/keszit').previous(), evil = '<img src=x onerror="window.__baj=1"> új commit', sha = 'abcdef1234567890abcdef1234567890abcdef12';
  const reply = (route, body, status) => route.fulfill({ status: status || 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
  const asked = [];
  const github = (route, url) => {
    if (url.host !== 'api.github.com') return route.abort();
    asked.push({ auth: route.request().headers().authorization, method: route.request().method(), path: url.pathname });
    if (url.pathname.endsWith('/branches/main')) return reply(route, { commit: { sha: snap.git.base } });
    if (url.pathname.endsWith('/commits')) return reply(route, [{ sha, parents: [{}], commit: { message: evil + '\n\ntörzs', author: { date: '2027-01-05T10:00:00Z' }, committer: { date: '2027-01-05T10:00:00Z' } } }]);
    if (url.pathname.endsWith('/jobs')) return reply(route, { jobs: [['a', 'completed', 'success'], ['b', 'in_progress', null], ['c', 'completed', 'skipped']].map(([name, status, conclusion]) => ({ name, status, conclusion })) });
    if (url.pathname.endsWith('/actions/runs')) return reply(route, { workflow_runs: [{ id: 7, name: 'Tesztek', head_sha: sha, status: 'in_progress', conclusion: null, created_at: '2027-01-05T10:01:00Z' }, { id: 6, name: 'Más', head_sha: sha, status: 'completed', conclusion: 'failure', created_at: '2027-01-05T10:01:00Z' }] });
    return reply(route, {}, 404);
  };
  jobs.push({ name: 'fejlesztői központ:élő adat', net: { files: {}, other: github }, async run(page, r, t) {
    await t.go(URL0); await settled(page);
    let ok = r.check('admin:élő:felirat', /^Élő GitHub-adat · /.test(await page.textContent('[data-live]')), await page.textContent('[data-live]'));
    const tiles = await page.$$eval('.tile', l => l.map(x => x.textContent));
    ok = r.check('admin:élő:ág', tiles[2].includes(String(snap.git.ahead + 1)), tiles[2]) && ok;
    ok = r.check('admin:élő:futás', tiles[3].includes('1/2') && tiles[3].includes('még fut'), tiles[3]) && ok;
    await open(page, 'naplo/2027-01-05');
    const stray = await page.$eval('[data-kind=stray]', e => e.textContent).catch(() => '');
    ok = r.check('admin:élő:új-commit', stray.includes('Még nincs a naplóban') && stray.includes(evil) && !await page.evaluate(() => window.__baj || document.querySelector('main img')), stray) && ok;
    ok = r.check('admin:élő:csak-olvas', asked.length === 4 && asked.every(a => a.method === 'GET' && !a.auth && a.path.startsWith('/repos/Nokedli25TTV/HanziFlow/')), JSON.stringify(asked)) && ok;
    r.feature('Fejlesztői központ', 'Élő GitHub-adat (utánzott válasszal)', ok ? 'verified' : 'failed');
  } });
  let calls = 0;
  jobs.push({ name: 'fejlesztői központ:korlát', net: { files: {}, other: (route, url) => url.host === 'api.github.com' ? ++calls <= 3 ? reply(route, {}, 403) : github(route, url) : route.abort() }, async run(page, r, t) {
    await t.go(URL0 + '#feladatok'); await settled(page);
    let ok = r.check('admin:korlát', (await page.textContent('[data-live]')).includes('óránkénti kérésszáma elfogyott'), await page.textContent('[data-live]'));
    // az újrapróbálás közben a megkezdett keresés megmarad
    await page.fill('[data-filter=q]', 'szinkron'); const before = (await page.$$('.tasks > li[id]')).length;
    await page.click('.top button'); await page.waitForSelector('[data-live=live]');
    ok = r.check('admin:újrapróbálás', before > 0 && before < T.length && await page.inputValue('[data-filter=q]') === 'szinkron' && (await page.$$('.tasks > li[id]')).length === before, before + ' találat') && ok;
    r.feature('Fejlesztői központ', 'GitHub-hiba és újrapróbálás', ok ? 'verified' : 'failed');
  } });
  return jobs;
};
