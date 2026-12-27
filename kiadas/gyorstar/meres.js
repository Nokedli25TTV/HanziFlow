#!/usr/bin/env node
// A gyorstár mérője: a KÜLÖN tesztoldalon végigkíséri a „régi → új → vissza" váltást, valódi GitHub Pages gyorstárral.
//   node meres.js https://<fiók>.github.io/<tesztrepó>/
// Az élő oldalon nem indul el. Három látogató nézi felváltva az oldalakat:
//   visszatérő   Service Workerrel, mentett haladással (a régi változatból jön)
//   gyorstáras   Service Worker nélkül, mentett haladással: itt a böngésző saját gyorstára dönt
//   új           minden körben üres böngésző
// A kérések elfogása (Playwright route) kikapcsolná a böngésző gyorstárát, ezért itt nincs: a külső címeket (Firebase, betűk) a névfeloldás tiltja le.
// Hiba: kevert változat elindul · az oldal elszáll · mentett haladás tűnik el · a türelmi idő után sem az új változat jön · a váltás elmarad · a gyorstár nem is játszott szerepet.
// Nem hiba, de mérjük: a „Töltsd újra az oldalt" lap, amíg a fájlok nem egy változatból valók.
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const PAGES = ['index.html', 'pages/lesson.html?id=l1', 'pages/lesson.html?id=l20', 'pages/tones.html', 'pages/exam.html', 'pages/tests.html', 'pages/stats.html', 'pages/modules.html'];
const FILES = ['index.html', 'pages/lesson.html', 'js/app.js', 'js/app.js?v=65', 'js/data/core.js?v=65', 'js/data/course.js?v=65', 'css/style.css?v=65', 'sw.js'];
const SW = { regi: 'v57-', uj: 'v65-', vissza: 'v66-' }, WANT = { regi: 'régi', uj: 'új', vissza: 'régi' };
const REAL = { steps: ['uj', 'vissza'], poll: 700, wait: 30000, arrive: 25 * 60000, settle: 15 * 60000, hold: 5 * 60000, gap: 4000 };
const sleep = ms => new Promise(f => setTimeout(f, ms)), J = x => { try { return JSON.parse(x || 'null'); } catch (e) { return null; } };

// a lapon fut: melyik változatból való az oldal, az app.js és az adatfájlok, és mi lett belőle
function state() {
  const root = document.documentElement, box = document.getElementById('staleMain'), id = s => /(\w+)\.js/.exec(s.src)[1];
  return { page: root.dataset.v || 'régi', app: typeof HANZIFLOW_PAGE_V === 'undefined' ? 'régi' : HANZIFLOW_PAGE_V, started: !!window.HanziFlowMotion, halted: !!box, busy: document.readyState !== 'complete' || !!box && [...box.querySelectorAll('button')].some(b => b.disabled),
    data: [...document.querySelectorAll('script[data-id]')].filter(s => window['HANZIFLOW_ID_' + id(s).toUpperCase()] !== s.dataset.id).map(id), text: (document.querySelector('main') || {}).textContent ? 1 : 0,
    cached: performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource')).filter(e => e.name.startsWith(location.origin + '/') && e.decodedBodySize > 0 && e.transferSize === 0).length };
}
function verdict(s, errors) {
  if (!s) return 'hálózat';
  if (s.halted) return s.started ? 'KEVERT' : 'megállt';
  if (!s.started || errors.length || !s.text) return 'hibás';
  if (s.page === 'régi' && s.app === 'régi') return 'régi';
  return s.page === s.app && !s.data.length ? 'új' : 'KEVERT';
}
// ami a mentésből nem tűnhet el: körök, lépések, ismétlések
function lost(a, b) {
  const g = (s, k) => J(s['hanziflow_' + k]), out = [], ids = new Set((g(b, 'sessions_v1') || []).map(x => x.id)), steps = s => (g(s, 'path_v1') || {}).steps || {};
  (g(a, 'sessions_v1') || []).forEach(x => ids.has(x.id) || out.push('kör ' + x.id));
  Object.keys(steps(a)).forEach(k => (steps(b)[k] && (!steps(a)[k].done || steps(b)[k].done)) || out.push('lépés ' + k));
  Object.keys(g(a, 'srs_v1') || {}).forEach(k => (g(b, 'srs_v1') || {})[k] || out.push('ismétlés ' + k));
  return out;
}

// prints: { állapot: { fájl: sha256 } } (keszit.js)
// env: open(kind) → { page, close(), cached?() } · get(file) → { status, sha, headers } · ready(állapot): jöhet a váltás
async function measure(env, base, save, prints, opt, log) {
  const t0 = Date.now(), at = () => Math.round((Date.now() - t0) / 1000), visits = [], probes = [], problems = [], phases = [];
  const fail = m => { if (!problems.includes(m)) { problems.push(m); log('🔴 ' + m); } };
  const raw = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  let round = 0, phase = 'regi', served = '';

  async function visitor(kind) {
    const v = Object.assign(await env.open(kind), { kind, errors: [] });
    v.page.on('pageerror', e => /^HanziFlow: /.test(e.message) || v.errors.push(e.message.slice(0, 160)));
    v.page.on('framenavigated', f => { if (f === v.page.mainFrame()) v.errors.length = 0; });
    if (kind !== 'új') { await v.page.goto(base + 'img/icon-192.png'); await v.page.evaluate(d => Object.keys(d).forEach(k => localStorage.setItem(k, typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]))), save); v.saved = await raw(v.page); }
    return v;
  }
  async function visit(v, url, stage) {
    let s = null, last = '', end = Date.now() + opt.wait;
    try { await v.page.goto(base + url, { waitUntil: 'load', timeout: 45000 }); } catch (e) { last = e.message.split('\n')[0]; }
    // az oldalőr egyszer magától újratölt: a végállapotot várjuk meg, két egyforma olvasással
    for (let same = 0, prev = ''; Date.now() < end && !last;) {
      await sleep(opt.poll); let n = null; try { n = await v.page.evaluate(state); } catch (e) { prev = ''; same = 0; continue; }
      const key = JSON.stringify([n.page, n.app, n.started, n.halted, n.busy]); same = key === prev ? same + 1 : 0; prev = key; s = n; if (same && !n.busy) break;
    }
    const x = { t: at(), phase, stage, kind: v.kind, url, got: verdict(s, v.errors), cached: v.cached ? v.cached() : s ? s.cached : 0, net: last || undefined, errors: v.errors.length ? v.errors.slice(0, 3) : undefined, seen: s ? `oldal ${s.page}, app.js ${s.app}${s.data.length ? ', eltérő adat: ' + s.data : ''}` : undefined };
    visits.push(x);
    if (x.got === 'KEVERT' || x.got === 'hibás') fail(`${x.got}: ${v.kind} · ${url} · ${x.seen}${x.errors ? ' · ' + x.errors[0] : ''}`);
    if (v.saved && s) { const miss = lost(v.saved, await raw(v.page).catch(() => v.saved)); if (miss.length) fail(`mentett haladás tűnt el: ${v.kind} · ${url} · ${miss.slice(0, 3).join(', ')}${miss.length > 3 ? ' …' : ''}`); }
    return x;
  }
  // mit ad maga a kiszolgáló, böngésző nélkül
  async function probe() {
    const row = { t: at(), phase };
    await Promise.all(FILES.map(async f => { try { const r = await env.get(f), h = r.headers; row[f] = { status: r.status, v: Object.keys(prints).filter(k => prints[k][f.split('?')[0]] === r.sha), cc: h['cache-control'], age: h.age, xc: h['x-cache'] }; } catch (e) { row[f] = { status: 0, v: [] }; } }));
    probes.push(row); served = row['sw.js'].v[0] || 'ismeretlen'; return row;
  }
  async function cycle(stage) {
    const n = round++, fresh = await visitor('új'), a = await Promise.all([visit(back, PAGES[n % PAGES.length], stage), visit(plain, PAGES[(n * 3 + 1) % PAGES.length], stage), visit(fresh, PAGES[(n * 5 + 2) % PAGES.length], stage), probe()]);
    await fresh.close(); await sleep(opt.gap); return a.slice(0, 3);
  }
  const done = () => ({ ok: !problems.length, base, seconds: at(), problems, hits: visits.filter(x => x.kind === 'gyorstáras').reduce((n, x) => n + x.cached, 0), phases, visits, probes });
  await probe(); if (served !== 'regi') { fail('a mérés elején nem a régi változat áll az oldalon: ' + served); return done(); }
  const back = await visitor('visszatérő'), plain = await visitor('gyorstáras');
  // a Firebase és minden más külső cím legyen elérhetetlen, mielőtt az app egyáltalán elindulna
  for (const v of [back, plain]) if (await v.page.evaluate(() => Promise.any(['https://www.gstatic.com/generate_204', 'https://firestore.googleapis.com/'].map(u => fetch(u, { mode: 'no-cors' }))).then(() => true, () => false))) fail('a mérő böngészője külső címet is elér, a mérés nem indul el');
  if (problems.length) { await back.close(); await plain.close(); return done(); }
  // alapállapot: minden oldal egyszer a régi változattal, így a gyorstár és a Service Worker tára is megtelik
  for (let i = 0; i < PAGES.length; i++) (await cycle('alap')).forEach(x => x.got === WANT.regi || fail(`a régi változat már a váltás előtt sem jó: ${x.kind} · ${x.url} · ${x.got}`));
  for (const next of opt.steps) {
    log(`▶ JÖHET A VÁLTÁS: ${next}`); const asked = at(); env.ready(next);
    const limit = Date.now() + opt.arrive; while (served !== next && Date.now() < limit) await cycle('váltás → ' + next);
    if (served !== next) { fail(`a váltás nem érkezett meg: ${next}`); break; }
    phase = next; const p = { name: next, asked, from: at() }, t = Date.now(); phases.push(p); log(`  a kiszolgáló már az „${next}" változatot adja (${p.from}. mp)`);
    while (Date.now() - t < opt.settle) await cycle('átmenet');
    p.settled = at(); while (Date.now() - t < opt.settle + opt.hold) (await cycle('nyugalom')).forEach(x => x.got === WANT[next] || fail(`a türelmi idő után sem a várt változat: ${next} · ${x.kind} · ${x.url} · ${x.got}`));
    p.caches = await back.page.evaluate(() => caches.keys()).catch(() => []); if (env.updates && !p.caches.some(k => k.includes(SW[next]))) fail(`a Service Worker nem váltott: ${next} · ${p.caches}`);
  }
  await back.close(); await plain.close();
  if (!done().hits) fail('a böngésző gyorstára egyszer sem adott fájlt, ezért ez a futás a gyorstárról semmit nem mond');
  return done();
}

// melyik fájl mikor lett a várt változat (a váltás kérésétől a következő váltás kéréséig nézve; mp az sw.js váltásához képest), és hányszor adott utána mégis mást a kiszolgáló
function switches(r) {
  return FILES.map(file => { const x = { file, at: [], back: [] };
    r.phases.forEach((p, n) => { const next = r.phases[n + 1], q = r.probes.filter(q => q.t >= p.asked && (!next || q.t < next.asked) && q[file].status), i = q.findIndex(q => q[file].v.includes(p.name));
      x.at.push(i < 0 ? null : q[i].t - p.from); x.back.push(i < 0 ? 0 : q.slice(i).filter(q => !q[file].v.includes(p.name)).length); });
    return x; });
}
function report(r) {
  const L = [`# Gyorstár-mérés: ${r.ok ? 'nincs hiba' : '🔴 hiba'}`, '', `Cím: ${r.base} · ${Math.round(r.seconds / 60)} perc · ${r.visits.length} oldalmegnyitás · a böngésző gyorstárából adott fájl: ${r.hits}`, ''];
  if (r.problems.length) L.push('## Hibák', '', ...r.problems.map(x => '- ' + x), '');
  L.push('## Mit kapott a látogató', '', '| Szakasz | Látogató | megnyitás | régi | új | megállt | kevert | hibás | hálózat |', '|---|---|---:|---:|---:|---:|---:|---:|---:|');
  for (const ph of ['regi', 'uj', 'vissza']) for (const st of ['alap', 'átmenet', 'nyugalom', 'váltás → uj', 'váltás → vissza']) for (const k of ['visszatérő', 'gyorstáras', 'új']) { const x = r.visits.filter(v => v.phase === ph && v.stage === st && v.kind === k), c = g => x.filter(v => v.got === g).length; if (x.length) L.push(`| ${ph} · ${st} | ${k} | ${x.length} | ${c('régi')} | ${c('új')} | ${c('megállt')} | ${c('KEVERT')} | ${c('hibás')} | ${c('hálózat')} |`); }
  const stops = r.visits.filter(v => v.got === 'megállt'); L.push('', `„Töltsd újra" lap: ${stops.length}${stops.length ? '. Példák: ' + stops.slice(0, 5).map(x => `${x.t}. mp ${x.kind} ${x.url} (${x.seen})`).join('; ') : ''}`, '', '## Mikor váltott a kiszolgáló', '', '| Fájl | ' + r.phases.map(p => p.name + ' (mp)').join(' | ') + ' | Cache-Control | utána visszaesett |', '|---|' + r.phases.map(() => '---:|').join('') + '---|---:|');
  switches(r).forEach(x => L.push(`| \`${x.file}\` | ${x.at.map(t => t === null ? '–' : t).join(' | ')} | ${(r.probes.find(q => q[x.file].cc) || { [x.file]: {} })[x.file].cc || '–'} | ${x.back.join(' / ')} |`));
  L.push('', '## Amit ez nem mér', '', '- Csak Chromium, egyetlen hálózati helyről. Safari, Firefox és valódi telefon nincs benne.', '- Belépés és szinkron nem fut: a másolatban használhatatlan Firebase-beállítás áll.', '- A mérő az oldalakat nyitja meg, nem tanul végig kört.');
  return L.join('\n') + '\n';
}
module.exports = { measure, report, switches, verdict, lost, PAGES, FILES, SW };

if (require.main === module) (async () => {
  const base = process.argv[2] || '', u = /^https:\/\/[^/]+\.github\.io\/[^/]+\/$/.test(base) && new URL(base);
  if (!u) { console.error('Használat: node meres.js https://<fiók>.github.io/<tesztrepó>/'); process.exit(2); }
  if (/^\/(hanziflow|nihoncore)\/$/i.test(u.pathname)) { console.error('Ez az élő oldal: a mérés itt nem futhat.'); process.exit(2); }
  const { chromium } = require('playwright'), rules = `MAP * ~NOTFOUND, EXCLUDE ${u.hostname}`;
  const env = {
    updates: true, ready() {},
    async open(kind) {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-meres-')), ctx = await chromium.launchPersistentContext(dir, { headless: true, locale: 'hu-HU', serviceWorkers: kind === 'gyorstáras' ? 'block' : 'allow', args: ['--host-resolver-rules=' + rules] });
      return { page: ctx.pages()[0] || await ctx.newPage(), close: async () => { await ctx.close(); fs.rmSync(dir, { recursive: true, force: true }); } };
    },
    async get(f) { const r = await fetch(base + f, { headers: { 'user-agent': 'gyorstar-meres' } }); return { status: r.status, sha: crypto.createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex'), headers: Object.fromEntries(r.headers) }; }
  };
  const own = f => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
  const r = await measure(env, base, own('mentes.json'), own('lenyomat.json'), REAL, m => console.log(new Date().toISOString().slice(11, 19), m)), md = report(r);
  fs.mkdirSync('meres', { recursive: true }); fs.writeFileSync('meres/meres.json', JSON.stringify(r, null, 1)); fs.writeFileSync('meres/meres.md', md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  console.log(md); process.exit(r.ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
