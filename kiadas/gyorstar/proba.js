#!/usr/bin/env node
// A gyorstár-próba saját próbája, hálózat nélkül: node kiadas/gyorstar/proba.js   (kb. 1 perc; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const path = require('path'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
const { states, prints, LOCK } = require('./keszit'), { measure, report, switches } = require('./meres'), SAVE = require('../../tests/fixtures/regi-mentes.json');
const BASE = 'https://hanziflow.test/hanziflow-gyorstar-proba/', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const FAST = { poll: 120, wait: 6000, arrive: 5000, settle: 7000, hold: 3000, gap: 0 }, TTL = 3000;
const CUT = ['--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND'];      // a Service Worker saját frissítés-ellenőrzését az elfogás nem látja: az se jusson ki
const fileOf = u => decodeURIComponent(new URL(u).pathname).replace('/hanziflow-gyorstar-proba/', '') || 'index.html';
const S = (x, f) => x[f].toString(), without = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('nincs meg: ' + a); return s.slice(0, i) + s.slice(j); };
let bad = 0; const say = (ok, name, detail) => { if (!ok) bad++; console.log(`${ok ? '✔' : '✗'} ${name}${detail ? ' · ' + detail : ''}`); };

// egy állapot kiszolgálása; ttl: ennyi ideig adja a böngésző „gyorstára" a már letöltött fájlt. Az oldalőr fetch-e és az ugyanarra a címre való újratöltés megkerüli.
function serve(ctx, now, ttl, leak, slow) {
  const kept = new Map(), c = { hits: 0, asked: [] };
  c.on = ctx.route('**/*', route => {
    const q = route.request(), url = q.url(); if (!url.startsWith(BASE)) return leak ? route.fulfill({ status: 204, body: '' }) : route.abort();
    const f = fileOf(url); c.asked.push(f); let e = kept.get(url), again = q.resourceType() === 'fetch'; if (q.isNavigationRequest()) { try { again = q.frame().url() === url; } catch (x) {} }
    if (!e || again || Date.now() - e.at > ttl) { const body = now()[f]; if (!body) return route.fulfill({ status: 404, body: '' }); kept.set(url, e = { body, at: Date.now() }); } else c.hits++;
    const give = () => route.fulfill({ contentType: (TYPES[path.extname(f)] || 'application/octet-stream') + (/\.(html|js|css)$/.test(f) ? '; charset=utf-8' : ''), body: e.body });
    return slow && f === 'js/app.js' ? new Promise(z => setTimeout(z, slow)).then(give) : give();
  });
  return c;
}

async function lockTest(out) {
  // a jel nélküli böngésző: navigator.webdriver hamis, mint bárki sajátjában
  const browser = await chromium.launch({ args: CUT.concat('--disable-blink-features=AutomationControlled') });
  const look = async (files, urls) => {
    const ctx = await browser.newContext(), c = serve(ctx, () => files, 0); await c.on; const p = await ctx.newPage(), wrong = [];
    await p.goto(BASE + 'img/icon-192.png'); if (await p.evaluate(() => navigator.webdriver)) throw new Error('ez a böngésző gépinek látszik, így a zár nem próbálható');
    await p.evaluate(d => { Object.keys(d).forEach(k => localStorage.setItem(k, typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]))); localStorage.setItem('nihoncore_path_v1', '{"steps":{"n5":1}}'); }, SAVE);
    const read = () => p.evaluate(async () => JSON.stringify([Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]), Object.keys(sessionStorage), await caches.keys(), (await navigator.serviceWorker.getRegistrations()).length])), before = await read();
    for (const u of urls) {
      await p.goto(BASE + u, { waitUntil: 'load' }); await p.waitForTimeout(150);
      const s = await p.evaluate(() => ({ ran: !!window.HanziFlowMotion || !!window.HanziFlowAuth || !!document.getElementById('staleMain'), scripts: document.scripts.length, text: document.body.innerText.trim() }));
      if (s.ran || s.scripts !== 1 || !/^Ez egy gépi próbaoldal/.test(s.text) || await read() !== before) wrong.push(u);
    }
    await ctx.close(); return wrong;
  };
  const pages = files => Object.keys(files).filter(f => f.endsWith('.html')), open = Object.fromEntries(Object.keys(out.uj).map(f => [f, f.endsWith('.html') ? Buffer.from(S(out.uj, f).replace(LOCK, () => '')) : out.uj[f]]));
  const [a, b, c] = await Promise.all([look(out.regi, pages(out.regi)), look(out.uj, pages(out.uj)), look(open, ['index.html', 'pages/lesson.html?id=l1'])]);
  say(!a.length, `emberzár: a régi változat ${pages(out.regi).length} oldala`, a.join(', ')); say(!b.length, `emberzár: az új változat ${pages(out.uj).length} oldala`, b.join(', '));
  say(c.length === 2, 'emberzár nélkül a próba elbukik', c.length + ' oldal jelez'); await browser.close();
}

async function run(browser, name, out, want, o) {
  o = Object.assign({ ttl: TTL, steps: ['uj'], start: 'regi', move: true, leak: false, slow: 0 }, o); let current = o.start;
  const env = {
    updates: false, ready(next) { if (o.move) setTimeout(() => { current = next; }, 1200); },
    async open(kind) { const ctx = await browser.newContext({ serviceWorkers: kind === 'gyorstáras' ? 'block' : 'allow' }), c = serve(ctx, () => out[current], o.ttl, o.leak, o.slow); await c.on; let seen = 0; return { page: await ctx.newPage(), close: () => ctx.close(), cached: () => { const n = c.hits - seen; seen = c.hits; return n; } }; },
    async get(f) { const p = prints({ x: { f: out[current][f.split('?')[0]] } }).x.f; return { status: 200, sha: p, headers: { 'cache-control': 'max-age=600' } }; }
  };
  const r = await measure(env, BASE, SAVE, prints(out), Object.assign({}, FAST, { steps: o.steps }), () => {}), md = report(r); if (process.env.JELENTES && want === true) console.log(md);
  // a jelentés is igaz legyen: itt minden fájl egyszerre vált, és egyik sem esik vissza
  const told = switches(r).every(x => x.at.length === r.phases.length && x.at.every(t => t !== null && Math.abs(t) <= 3) && x.back.every(n => !n));
  const ok = want === true ? r.ok && told : !r.ok && r.problems.some(p => want.test(p)) && !(o.never && r.problems.some(p => o.never.test(p)));
  say(ok, name, want === true ? (!told ? 'a jelentés váltási ideje téves: ' + JSON.stringify(switches(r).slice(0, 2)) : r.ok ? `${r.visits.length} megnyitás, „Töltsd újra" lap: ${r.visits.filter(v => v.got === 'megállt').length}` : r.problems.slice(0, 3).join(' | ')) : r.problems[0] || 'NEM JELEZTE'); return r;
}

(async () => {
  const { out } = states(), t = Date.now(), change = (st, files) => Object.assign({}, out, { [st]: Object.assign({}, out[st], files) });
  // az új oldalak őr nélkül: így futott volna a kevert változat a javítások előtt
  const bare = Object.fromEntries(Object.keys(out.uj).filter(f => f.endsWith('.html')).map(f => [f, Buffer.from(without(S(out.uj, f), '<!-- Oldalőr:', '<meta name="viewport"'))]));
  const lossy = Buffer.from(S(out.uj, 'js/app.js') + '\nlocalStorage.removeItem("hanziflow_path_v1");');
  const cases = [
    ['mérő: rendes váltás és visszaállítás', out, true, { steps: ['uj', 'vissza'] }],
    ['mérő: őr nélküli új oldal + régi app.js', change('uj', Object.assign({ 'js/app.js': out.regi['js/app.js'] }, bare)), /KEVERT/],
    ['mérő: őr nélküli új oldal + régi adatfájl', change('uj', Object.assign({ 'js/data/tones.js': out.regi['js/data/tones.js'] }, bare)), /KEVERT/],
    ['mérő: az őr megállítja, de a régi app.js ott ragad', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|tűnt el/ }],
    // az őr újratölti a lapot: a mérő a félig betöltött lapot nem nézheti késznek (ezen egyszer elhasalt)
    ['mérő: ugyanez lassan töltődő app.js-sel', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|tűnt el/, slow: 500 }],
    ['mérő: elvész a mentett haladás', change('uj', { 'js/app.js': lossy }), /mentett haladás tűnt el/],
    ['mérő: a váltás elmarad', out, /nem érkezett meg/, { move: false }],
    ['mérő: a gyorstár nem játszik szerepet', out, /egyszer sem adott fájlt/, { ttl: -1 }],
    ['mérő: az elején már az új változat áll', out, /nem a régi változat/, { start: 'uj' }],
    ['mérő: a böngészője külső címet is elér', out, /külső címet is elér/, { leak: true }]
  ];
  const browser = await chromium.launch({ args: CUT }), todo = cases.slice(), worker = async () => { while (todo.length) await run(browser, ...todo.shift()); };
  await Promise.all([worker(), worker(), lockTest(out).then(worker)]); await browser.close();
  console.log(`${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'} · ${Math.round((Date.now() - t) / 1000)} mp`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
