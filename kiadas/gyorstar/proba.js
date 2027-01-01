#!/usr/bin/env node
// A gyorstár-próba saját próbája, hálózat nélkül: node kiadas/gyorstar/proba.js   (kb. másfél perc; egy része: … proba.js azonosító | elszigetelés | emberzár | mérő | látogató; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. Az adatfájlok azonosítója: a mérő ugyanazt a nevet képezi, mint a recept, kötőjeles fájlnévre is; valódi lapon kipróbálva.
// 3. Elszigetelés: a mérő kapcsolóival a böngésző sehová nem jut ki, és a hálózati napló minden szándékos rést megmutat. Csak zárt helyi portokra és fenntartott nevekre próbálkozik.
// 4. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const fs = require('fs'), os = require('os'), path = require('path'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
const { states, prints, LOCK } = require('./keszit'), { measure, report, switches, received, network, seal, reach, dataId, READ } = require('./meres'), SAVE = require('../../tests/fixtures/regi-mentes.json');
const BASE = 'https://hanziflow.test/hanziflow-gyorstar-proba/', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const FAST = { poll: 120, wait: 6000, arrive: 20000, settle: 7000, hold: 0, rounds: 2, gap: 0 }, TTL = 3000;      // hold: 0 szándékos: a nyugalmi vizsgálat a körök számától függjön, ne a gép sebességétől
const CUT = ['--no-proxy-server'].concat(seal(''));      // a Service Worker saját frissítés-ellenőrzését az elfogás nem látja: az se jusson ki
const fileOf = u => decodeURIComponent(new URL(u).pathname).replace('/hanziflow-gyorstar-proba/', '') || 'index.html';
const S = (x, f) => x[f].toString(), without = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('nincs meg: ' + a); return s.slice(0, i) + s.slice(j); };
const ONLY = new RegExp(process.argv[2] || ''), part = name => ONLY.test(name);
let bad = 0, ran = 0; const say = (ok, name, detail) => { ran++; if (!ok) bad++; console.log(`${ok ? '✔' : '✗'} ${name}${detail ? ' · ' + detail : ''}`); };

// egy állapot kiszolgálása; ttl: ennyi ideig adja a böngésző „gyorstára" a már letöltött fájlt. Az oldalőr fetch-e és az ugyanarra a címre való újratöltés megkerüli.
function serve(ctx, now, ttl, leak, slow, swap) {
  const kept = new Map(), c = { hits: 0, asked: [] };
  c.on = ctx.route('**/*', route => {
    const q = route.request(), url = q.url(); if (!url.startsWith(BASE)) return leak ? route.fulfill({ status: 204, body: '' }) : route.abort();
    const f = fileOf(url); c.asked.push(f); let e = kept.get(url), again = q.resourceType() === 'fetch'; if (q.isNavigationRequest()) { try { again = q.frame().url() === url; } catch (x) {} }
    if (!e || again || Date.now() - e.at > ttl) { const body = swap && swap(f) || now()[f]; if (!body) return route.fulfill({ status: 404, body: '' }); kept.set(url, e = { body, at: Date.now() }); } else c.hits++;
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

// ── Az adatfájlok azonosítójának neve ──
async function nameTest(browser, out) {
  // a recept saját képlete, a forrásából kiemelve: ha ott változik, itt is az új számít
  const src = fs.readFileSync(path.join(__dirname, '../arculat.js'), 'utf8'), recipe = new Function('path', `const nameOf = ${/nameOf = (f => [^;]+);/.exec(src)[1]}; return f => \`${/`var (HANZIFLOW_ID_\$\{[^`]*?\}) = /.exec(src)[1]}\`;`)(path);
  const names = ['js/data/course-hsk1.js', 'js/data/pinyin-words.js', 'js/data/vocab-examples.js', 'js/data/core.js', 'js/pinyin.js'], off = names.filter(f => dataId(BASE + f + '?v=65') !== recipe(f));
  say(!off.length && dataId(BASE + names[0] + '?v=65') === 'HANZIFLOW_ID_COURSE-HSK1' && dataId(BASE + names[1] + '?v=65') === 'HANZIFLOW_ID_PINYIN-WORDS', 'azonosító: a mérő és a recept névképzése egyezik', off.join(', ') || names.slice(0, 2).map(f => path.basename(f) + ' → ' + dataId(BASE + f)).join(', '));
  // a kiadási fa minden oldalának minden adatfájlján: a mérő által keresett név és érték pontosan a fájl utolsó sorában áll
  let n = 0, all = 0; const wrong = []; Object.keys(out.uj).filter(f => f.endsWith('.html')).forEach(p => { all += S(out.uj, p).split(' data-id="').length - 1; [...S(out.uj, p).matchAll(/<script src="(?:\.\.\/)?(js\/[^"?]+)[^"]*" data-id="([^"]+)"/g)].forEach(([, f, id]) => { n++; if (!S(out.uj, f).trimEnd().split('\n').pop().startsWith(`var ${dataId(BASE + f)} = '${id}';`)) wrong.push(p + ' ' + f); }); });
  say(n > 0 && n === all && !wrong.length, 'azonosító: a kiadási fa minden oldalán a fájl utolsó sorával egyezik', wrong.slice(0, 3).join(', ') || `${n} hivatkozás a ${all} közül`);
  // valódi lapon, a mérő lapon futó részével. A kötőjeles név var-ral nem írható le, ezért itt a window-ra kerül.
  const look = async (read, hsk1) => {
    const files = { 'index.html': '<main>x</main>' + names.slice(0, 2).map((f, i) => `<script src="${f}?v=65" data-id="65-${i}"></script>`).join(''), [names[0]]: `window['HANZIFLOW_ID_COURSE-HSK1'] = '${hsk1}';`, [names[1]]: "window['HANZIFLOW_ID_PINYIN-WORDS'] = '65-1';" };
    const ctx = await browser.newContext(); await serve(ctx, () => Object.fromEntries(Object.keys(files).map(f => [f, Buffer.from(files[f])])), 0).on; const p = await ctx.newPage(); await p.goto(BASE + 'index.html'); const r = await p.evaluate(read); await ctx.close(); return r.data.join();
  };
  const before = READ.replace(dataId.toString(), () => "src => 'HANZIFLOW_ID_' + /(\\w+)\\.js/.exec(src)[1].toUpperCase()"); if (before === READ) throw new Error('a régi minta nem került a helyére');
  const [good, stale, old] = await Promise.all([look(READ, '65-0'), look(READ, '64-0'), look(before, '65-0')]);
  say(good === '' && stale === 'course-hsk1.js', 'azonosító: kötőjeles fájlok a lapon, jó és régi változat', `jó: ${good || 'nincs eltérés'}; régi course-hsk1.js: ${stale || 'NEM JELEZTE'}`);
  say(old === 'course-hsk1.js,pinyin-words.js', 'azonosító: a korábbi mintával ugyanez a próba elbukik', 'jó fájlokra is eltérést jelzett: ' + old);
}

// ── Elszigetelés ── az engedett gazdagép itt a localhost zárt portja: kapcsolódni próbál, de ott senki nem válaszol
async function sealTest() {
  const HOME = 'https://localhost:59998/proba/', t = { urls: ['https://127.0.0.1:59999/', 'https://[::1]:59999/', 'https://kulso.example:59999/'], ice: ['stun:127.0.0.1:59994', 'turn:127.0.0.1:59992?transport=tcp'] }, near = { urls: t.urls.slice(0, 2), ice: t.ice };
  const clean = Object.assign({}, process.env); ['HTTPS_PROXY', 'HTTP_PROXY', 'ALL_PROXY'].forEach(k => { delete clean[k]; delete clean[k.toLowerCase()]; });
  const look = async (args, targets, urls, cut) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-zar-')), log = path.join(dir, 'halozat.json');
    try {
      const ctx = await chromium.launchPersistentContext(path.join(dir, 'profil'), { env: clean, args: args.concat('--log-net-log=' + log) }), p = ctx.pages()[0]; for (const u of urls) { await p.goto(u).catch(() => {}); await p.waitForTimeout(200); }
      await p.goto('about:blank').catch(() => p.goto('about:blank')); const hit = await p.evaluate(reach, targets); await ctx.close(); if (cut) fs.truncateSync(log, Math.floor(fs.statSync(log).size * 0.9)); return Object.assign(await network(log, HOME), { hit });
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  };
  const on = seal('localhost'), minus = k => on.filter(x => !x.startsWith(k)), has = (r, re) => r.bad.some(x => re.test(x)), told = r => r.bad.join(' | ') || 'NEM JELEZTE';
  const [ok, rtc, none, other, empty, half] = await Promise.all([look(on, t, [HOME]), look(minus('--force-webrtc'), t, [HOME]), look([], near, [HOME]), look(on, { urls: [], ice: [] }, [HOME, 'https://localhost:59998/HanziFlow/']), look(on, t, []), look(on, t, [HOME], true)]);
  say(ok.own > 0 && !ok.bad.length && !ok.hit.length && ok.tried['127.0.0.1'] && ok.tried['[::1]'] && ok.tried['kulso.example'], 'elszigetelés: név, IPv4, IPv6, WebSocket, kép, jelzés és WebRTC sem jut ki', ok.bad.join(' | ') || `elutasítva: ${Object.keys(ok.tried).join(', ')}`);
  say(has(rtc, /^UDP 127\.0\.0\.1:59994/) && !has(rtc, /^TCP/), 'elszigetelés: WebRTC-zár nélkül a napló jelzi a kijutó UDP-csomagot', told(rtc));
  say(has(none, /^TCP 127\.0\.0\.1:59999/) && has(none, /^UDP/), 'elszigetelés: tiltás nélkül a napló jelzi a kapcsolatokat', told(none));
  say(has(other, /tesztoldalon kívüli lap: .*\/HanziFlow\//), 'elszigetelés: ugyanazon a gazdagépen a másik oldal (az élő app helye) is hiba', told(other));
  say(has(empty, /nem bizonyít semmit/), 'elszigetelés: kapcsolat nélküli napló nem számít igazolásnak', told(empty)); say(has(half, /csonka/), 'elszigetelés: csonka napló nem számít igazolásnak', told(half));
}

async function run(browser, name, out, want, o) {
  o = Object.assign({ ttl: TTL, steps: ['uj'], start: 'regi', move: true, leak: false, slow: 0 }, o); let current = o.start, moved = 0;
  const env = {
    updates: false, ready(next) { moved = Date.now(); if (o.move) setTimeout(() => { current = next; }, o.move === true ? 1200 : o.move); },
    async open(kind) { const ctx = await browser.newContext({ serviceWorkers: kind === 'gyorstáras' ? 'block' : 'allow' }), c = serve(ctx, () => out[current], o.ttl, o.leak, o.slow, o.swap && (f => o.swap(kind, f, current, moved ? Date.now() - moved : -1))); await c.on; let seen = 0; return { page: await ctx.newPage(), close: () => ctx.close(), cached: () => { const n = c.hits - seen; seen = c.hits; return n; } }; },
    async get(f) { const p = prints({ x: { f: out[current][f.split('?')[0]] } }).x.f; return { status: 200, sha: p, headers: { 'cache-control': 'max-age=600' } }; }
  };
  const r = await measure(env, BASE, SAVE, prints(out), Object.assign({}, FAST, { steps: o.steps }, o.fast), () => {}), md = report(r); if (process.env.JELENTES && want === true) console.log(md);
  // a jelentés is igaz legyen: itt minden fájl egyszerre vált, és egyik sem esik vissza
  const told = switches(r).every(x => x.at.length === r.phases.length && x.at.every(t => t !== null && Math.abs(t) <= 3) && x.back.every(n => !n));
  // a látogatónkénti rész is: mindhárom látogató megkapta a teljes új változatot, és azonosítható volt minden fájlja
  const got = received(r), all = got.length === 3 * r.phases.length && got.every(x => x.first !== null && x.files > x.visits) && (!o.also || o.also(r));
  const ok = want === true ? r.ok && told && all : !r.ok && r.problems.some(p => want.test(p)) && !(o.never && r.problems.some(p => o.never.test(p)));
  say(ok, name, want === true ? (r.ok && !all ? 'a látogatónkénti rész hiányos: ' + JSON.stringify(got) : !told ? 'a jelentés váltási ideje téves: ' + JSON.stringify(switches(r).slice(0, 2)) : r.ok ? `${r.visits.length} megnyitás, „Töltsd újra" lap: ${r.visits.filter(v => v.got === 'megállt').length}` : r.problems.slice(0, 3).join(' | ')) : r.problems[0] || 'NEM JELEZTE'); return r;
}

(async () => {
  const { out } = states(), t = Date.now(), change = (st, files) => Object.assign({}, out, { [st]: Object.assign({}, out[st], files) });
  // az új oldalak őr nélkül: így futott volna a kevert változat a javítások előtt
  const bare = Object.fromEntries(Object.keys(out.uj).filter(f => f.endsWith('.html')).map(f => [f, Buffer.from(without(S(out.uj, f), '<!-- Oldalőr:', '<meta name="viewport"'))]));
  const lossy = Buffer.from(S(out.uj, 'js/app.js') + '\nlocalStorage.removeItem("hanziflow_path_v1");');
  // két kötőjeles adatfájl minden új oldalon; az oldalőr ilyen nevet nem ismer (README), ezért ez is őr nélküli oldalakkal megy
  const hyphen = hsk1 => Object.assign(Object.fromEntries(Object.keys(bare).map(f => [f, Buffer.from(bare[f].toString().replace(/<script src="(\.\.\/)?js\/app\.js/, (m, up) => `<script src="${up || ''}js/data/course-hsk1.js?v=65" data-id="65-h"></script>\n<script src="${up || ''}js/data/pinyin-words.js?v=65" data-id="65-p"></script>\n${m}`))])),
    { 'js/data/course-hsk1.js': Buffer.from(`window['HANZIFLOW_ID_COURSE-HSK1'] = '${hsk1}';\n`), 'js/data/pinyin-words.js': Buffer.from("window['HANZIFLOW_ID_PINYIN-WORDS'] = '65-p';\n") });
  const cases = [
    ['mérő: rendes váltás és visszaállítás', out, true, { steps: ['uj', 'vissza'] }],
    ['mérő: őr nélküli új oldal + régi app.js', change('uj', Object.assign({ 'js/app.js': out.regi['js/app.js'] }, bare)), /KEVERT/],
    ['mérő: őr nélküli új oldal + régi adatfájl', change('uj', Object.assign({ 'js/data/tones.js': out.regi['js/data/tones.js'] }, bare)), /KEVERT/],
    ['mérő: az őr megállítja, de a régi app.js ott ragad', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|tűnt el/ }],
    // az őr újratölti a lapot: a mérő a félig betöltött lapot nem nézheti késznek (ezen egyszer elhasalt)
    ['mérő: ugyanez lassan töltődő app.js-sel', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|tűnt el/, slow: 500 }],
    ['mérő: elvész a mentett haladás', change('uj', { 'js/app.js': lossy }), /mentett haladás tűnt el/],
    ['mérő: a váltás elmarad', out, /nem érkezett meg/, { move: false, fast: { arrive: 5000 } }],
    ['mérő: a gyorstár nem játszik szerepet', out, /egyszer sem adott fájlt/, { ttl: -1 }],
    ['mérő: az elején már az új változat áll', out, /nem a régi változat/, { start: 'uj' }],
    ['mérő: a böngészője külső címet is elér', out, /külső címet is elér/, { leak: true }],
    ['mérő: kötőjeles adatfájlok, mind jó', change('uj', hyphen('65-h')), true],
    ['mérő: kötőjeles adatfájl régi változata', change('uj', hyphen('64-h')), /KEVERT: .*eltérő adat: course-hsk1\.js$/],
    // a kiszolgáló mindenütt az újat adja, csak az egyik látogató kap mást: ezt a kiszolgálóoldali lenyomat nem mutatja
    ['látogató: a gyorstárasnál ott ragad a régi stíluslap', out, /türelmi idő után sem.*gyorstáras.*css\/style\.css \(regi\/vissza\)/, { swap: (kind, f) => kind === 'gyorstáras' && f === 'css/style.css' && out.regi[f] }],
    ['látogató: ismeretlen tartalmú fájlt kap', out, /ismeretlen: új .*js\/sync\.js \(egyik változattal sem egyezik\)/, { swap: (kind, f, now) => kind === 'új' && now === 'uj' && f === 'js/sync.js' && Buffer.concat([out.uj[f], Buffer.from('\n')]) }],
    ['látogató: régi oldal és régi app új adatfájllal: nem hiba, de a jelentésben áll', out, true, { move: 3500, swap: (kind, f, now, t) => now === 'regi' && t > 0 && /^js\/data\//.test(f) && out.uj[f], also: r => /régi oldal · js\/data\/[a-z]+\.js \(uj\)/.test(report(r)) }]
  ];
  // az esetek nagy része várakozás (türelmi idő), ezért hat fut egyszerre
  const browser = await chromium.launch({ args: CUT }), todo = cases.filter(c => part(c[0])), worker = async () => { while (todo.length) await run(browser, ...todo.shift()); }, own = async () => { if (part('azonosító')) await nameTest(browser, out); if (part('elszigetelés')) await sealTest(); };
  await Promise.all([worker(), worker(), worker(), worker(), (part('emberzár') ? lockTest(out) : Promise.resolve()).then(worker), own().then(worker)]); await browser.close();
  if (!ran) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  console.log(`${process.argv[2] ? `Csak egy rész futott (${process.argv[2]}) · ` : ''}${ran} ellenőrzés · ${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'} · ${Math.round((Date.now() - t) / 1000)} mp`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
