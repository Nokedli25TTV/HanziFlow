#!/usr/bin/env node
// A gyorstár-próba saját próbája, hálózat nélkül: node kiadas/gyorstar/proba.js   (kb. két perc; egy része: … proba.js azonosító | elszigetelés | mentés | emberzár | mérő | látogató; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. Az adatfájlok azonosítója: a mérő ugyanazt a nevet képezi, mint a recept, kötőjeles fájlnévre is; valódi lapon kipróbálva.
// 3. Elszigetelés: a mérő kapcsolóival a böngésző sehová nem jut ki, és a hálózati napló minden szándékos rést megmutat. Csak zárt helyi portokra és fenntartott nevekre próbálkozik.
//    Egyetlen fenntartott név (kulso.example) feloldását szándékosan átengedjük: ez a kérdés a gép saját névkiszolgálójáig jut, oldalhoz nem.
// 4. Mentett haladás: a próbamentés minden egyes értékét egyenként elrontjuk és töröljük, a mérőnek mindet jeleznie kell; böngészőben, az app által elrontott értékkel is.
// 5. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const fs = require('fs'), os = require('os'), path = require('path'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
const { states, prints, LOCK } = require('./keszit'), { measure, report, switches, received, network, seal, reach, lost, GROWS, V6CHECK, dataId, READ } = require('./meres'), SAVE = require('../../tests/fixtures/regi-mentes.json');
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
      await p.goto('about:blank').catch(() => p.goto('about:blank')); const hit = await p.evaluate(reach, targets); await ctx.close(); if (cut) fs.truncateSync(log, Math.floor(fs.statSync(log).size * 0.9)); return Object.assign(await network(log, HOME), { hit, text: fs.readFileSync(log, 'utf8') });
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  };
  const on = seal('localhost'), minus = k => on.filter(x => !x.startsWith(k)), has = (r, re) => r.bad.some(x => re.test(x)), told = r => r.bad.join(' | ') || 'NEM JELEZTE';
  // egy valódi napló kiegészítve vagy átírva: azokhoz a helyzetekhez, amelyeket ez a Chromium magától nem állít elő
  const judge = async (text, home, extra) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-zar-')), log = path.join(dir, 'halozat.json'), at = text.indexOf('\n{"'), types = JSON.parse(text.slice(0, text.indexOf('\n')).replace(/,\s*$/, '') + '}').constants.logEventTypes;
    try { fs.writeFileSync(log, text.slice(0, at + 1) + (extra || []).map(([type, params]) => { if (!(type in types)) throw new Error('nincs ilyen esemény: ' + type); return JSON.stringify({ params, phase: 1, source: { id: 999999, start_time: '0', type: 0 }, time: '0', type: types[type] }) + ',\n'; }).join('') + text.slice(at + 1)); return await network(log, home); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  };
  const open = [on[0] + ', EXCLUDE kulso.example', ...on.slice(1)], idle = { urls: [], ice: [] };
  const [ok, rtc, none, other, empty, half, name] = await Promise.all([look(on, t, [HOME]), look(minus('--force-webrtc'), t, [HOME]), look([], near, [HOME]), look(on, idle, [HOME, 'https://localhost:59998/HanziFlow/']), look(on, t, []), look(on, t, [HOME], true), look(open, idle, [HOME, 'https://kulso.example/'])]);
  say(ok.own > 0 && !ok.bad.length && !ok.hit.length && ok.tried['127.0.0.1'] && ok.tried['[::1]'] && ok.tried['kulso.example'], 'elszigetelés: név, IPv4, IPv6, WebSocket, kép, jelzés és WebRTC sem jut ki', ok.bad.join(' | ') || `elutasítva: ${Object.keys(ok.tried).join(', ')}`);
  say(has(rtc, /^UDP 127\.0\.0\.1:59994/) && !has(rtc, /^TCP/), 'elszigetelés: WebRTC-zár nélkül a napló jelzi a kijutó UDP-csomagot', told(rtc));
  say(has(none, /^TCP 127\.0\.0\.1:59999/) && has(none, /^UDP/), 'elszigetelés: tiltás nélkül a napló jelzi a kapcsolatokat', told(none));
  say(has(other, /tesztoldalon kívüli lap: .*\/HanziFlow\//), 'elszigetelés: ugyanazon a gazdagépen a másik oldal (az élő app helye) is hiba', told(other));
  say(has(empty, /nem bizonyít semmit/), 'elszigetelés: kapcsolat nélküli napló nem számít igazolásnak', told(empty)); say(has(half, /csonka/), 'elszigetelés: csonka napló nem számít igazolásnak', told(half));
  // névfeloldás: itt kapcsolat nem jön létre, tehát egyedül a névellenőrzés jelezheti
  say(name.bad.length === 1 && name.bad[0] === 'névfeloldás: kulso.example', 'névfeloldás: külső név valódi feloldása hiba', told(name));
  // az 53-as portra a Chromium WebRTC-n maga sem küld, ezért ezt egy valódi, kijutó csomagot mutató napló célcímének átírása adja
  const away = 'https://tesztoldal.example:59998/proba/', moved = ok.text.replace(/localhost/g, 'tesztoldal.example'), asks = host => ['HOST_RESOLVER_MANAGER_JOB', { host }];
  const [look6, sent6, near6, stray, early] = await Promise.all([judge(ok.text, HOME, [['UDP_CONNECT', { address: V6CHECK }]]), judge(ok.text, HOME, [['UDP_CONNECT', { address: V6CHECK }], ['UDP_BYTES_SENT', { byte_count: 40 }]]),
    judge(ok.text, HOME, [['UDP_CONNECT', { address: V6CHECK.replace(/443$/, '53') }]]), judge(ok.text, HOME, [['HOST_RESOLVER_SYSTEM_TASK', {}]]), judge(moved.replace(/"nameservers":\[[^\]]*\]/g, '"nameservers":[]'), away, [asks('https://tesztoldal.example:59998')])]);
  const [udp53, blind, query, blank, silent, good, both] = await Promise.all([judge(rtc.text.replace(/127\.0\.0\.1:59994/g, '192.0.2.53:53'), HOME), judge(ok.text, HOME, [['UDP_BYTES_SENT', { byte_count: 40 }]]), judge(ok.text, HOME, [['DNS_TRANSACTION', { hostname: 'localhost', query_type: 1 }]]), judge(ok.text, HOME, [['HOST_RESOLVER_MANAGER_JOB', {}]]),
    judge(moved, away), judge(moved, away, [asks('https://tesztoldal.example:59998')]), judge(moved, away, [asks('https://tesztoldal.example:59998'), asks('https://tesztoldal.example.kulso.example')])]);
  say(has(udp53, /^UDP 192\.0\.2\.53:53$/), 'névfeloldás: kijutó csomag külső DNS-címre (53-as port) hiba', told(udp53)); say(has(blind, /^UDP nem azonosítható cél$/), 'névfeloldás: ismeretlen célú UDP-csomag hiba', told(blind));
  say(has(query, /saját névfeloldója/), 'névfeloldás: a böngésző beépített névfeloldója hiba, a tesztoldal nevével is', told(query)); say(has(blank, /nem azonosítható név/), 'névfeloldás: név nélküli bejegyzés hiba', told(blank));
  say(has(silent, /névellenőrzés nem bizonyít semmit/), 'névfeloldás: ha a tesztoldal neve sincs a naplóban, az sem igazolás', told(silent));
  say(!good.bad.length && good.asked === 1, 'névfeloldás: egyedül a tesztoldal neve elfogadott', good.bad.join(' | ')); say(both.bad.join() === 'névfeloldás: tesztoldal.example.kulso.example', 'névfeloldás: a tesztoldal nevével kezdődő külső név is hiba', told(both));
  say(has(stray, /^névfeloldás: nem azonosítható név$/), 'névfeloldás: név nélkül elindult rendszerszintű feloldás hiba', told(stray));
  say(!early.bad.length && !early.servers.length, 'névfeloldás: egy naplóból hiányozhat a névkiszolgáló, erről a mérés egésze dönt', early.bad.join(' | '));
  // a Chromium IPv6-vizsgálata az egyetlen kivétel: csak ez a cím és kapu, és csak csomag nélkül
  say(!look6.bad.length && look6.v6 === 1 && ok.v6 <= 1, 'névfeloldás: az IPv6-útvonal csomag nélküli vizsgálata nem hiba', look6.bad.join(' | ')); say(has(sent6, /^UDP \[2001:4860:4860::8888\]:443$/), 'névfeloldás: ugyanez csomaggal már hiba', told(sent6)); say(has(near6, /^UDP \[2001:4860:4860::8888\]:53$/), 'névfeloldás: ugyanez a cím az 53-as kapun csomag nélkül is hiba', told(near6));
}

// ── Mentett haladás ── a mérő összehasonlítója, böngésző nélkül
function saveTest() {
  const obj = v => v !== null && typeof v === 'object', text = d => Object.fromEntries(Object.keys(d).map(k => [k, JSON.stringify(d[k])])), base = text(SAVE), copy = () => JSON.parse(JSON.stringify(SAVE));
  const spots = (v, at) => obj(v) ? Object.keys(v).flatMap(k => [[...at, k], ...spots(v[k], [...at, k])]) : [], holder = (d, at) => at.slice(0, -1).reduce((o, k) => o[k], d), worse = v => typeof v === 'number' ? (v ? 0 : 1) : typeof v === 'boolean' ? !v : v + 'x';
  const missed = []; let values = 0, cuts = 0; const ask = (d, at, what) => { const r = lost(base, text(d)), short = at[0].replace('hanziflow_', ''); if (!r.length || !r.every(x => x.startsWith(short))) missed.push(what + ' ' + at.join('/')); };
  Object.keys(SAVE).flatMap(k => spots(SAVE[k], [k])).forEach(at => {
    const last = at[at.length - 1], now = holder(SAVE, at)[last];
    if (!obj(now)) { values++; const d = copy(); holder(d, at)[last] = worse(now); ask(d, at, 'átírva'); }
    cuts++; const d = copy(), h = holder(d, at); if (Array.isArray(h)) h.splice(Number(last), 1); else delete h[last]; ask(d, at, 'törölve');
  });
  say(values > 300 && cuts > values && !missed.length, 'mentés: a próbamentés minden értéke egyenként elrontva és törölve', missed.slice(0, 3).join(', ') || `${values} átírás és ${cuts} törlés, mind jelezve`);
  const keys = Object.keys(SAVE), whole = keys.filter(k => { const d = copy(); delete d[k]; return lost(base, text(d)).join() === k.replace('hanziflow_', '') + ': eltűnt'; }), torn = keys.filter(k => lost(base, Object.assign({}, base, { [k]: base[k].slice(0, -1) })).length === 1), blank = keys.filter(k => lost(base, Object.assign({}, base, { [k]: 'null' })).length === 1);
  say(keys.length === 13 && [whole, torn, blank].every(x => x.length === keys.length), `mentés: egész kulcs eltűnése, csonkulása és kiürítése, mind a ${keys.length} kulcsnál`, `${whole.length} · ${torn.length} · ${blank.length}`);
  // ami nem volt ott: magától keletkezett kör, kész lépés vagy kártya sem jó
  const extra = [d => d.hanziflow_sessions_v1.push(Object.assign({}, SAVE.hanziflow_sessions_v1[0], { id: 'uj' })), d => { d.hanziflow_path_v1.steps['l9-lesson'] = { best: 1, done: true, ts: 1 }; }, d => { d.hanziflow_srs_v1['lesson:l9:0'] = { box: 1 }; }, d => d.hanziflow_sessions_v1.push(SAVE.hanziflow_sessions_v1[0])].map(f => { const d = copy(); f(d); return lost(base, text(d)).length; });
  say(extra.every(Boolean), 'mentés: tanulás nélkül keletkezett kör, lépés, kártya és megkettőzött kör', extra.join(' · '));
  // amit az app jogosan ír puszta megnyitáskor: ez nem lehet hiba
  const fair = copy(); Object.assign(fair.hanziflow_lesson_pos_v1, { l20: 0, l97: 0 }); fair.hanziflow_path_seen_v1.push('l0-lesson', 'l1-lesson'); fair.hanziflow_toc_v1 = { open: true }; fair.hanziflow_lesson_seen_v1 = { l1: [] }; const swapped = copy(); swapped.hanziflow_goal_v1 = Object.fromEntries(Object.entries(swapped.hanziflow_goal_v1).reverse());
  say(!lost(base, base).length && !lost(base, text(fair)).length && !lost(base, text(swapped)).length && GROWS.length === 2, 'mentés: a változatlan és a jogosan bővülő mentés nem hiba', lost(base, text(fair)).join(', '));
}

async function run(browser, name, out, want, o) {
  o = Object.assign({ ttl: TTL, steps: ['uj'], start: 'regi', move: true, leak: false, slow: 0 }, o); let current = o.start, moved = 0, shut = 0;
  const env = {
    updates: false, ready(next) { moved = Date.now(); if (o.move) setTimeout(() => { current = next; }, o.move === true ? 1200 : o.move); },
    async open(kind) { const ctx = await browser.newContext({ serviceWorkers: kind === 'gyorstáras' ? 'block' : 'allow' }), c = serve(ctx, () => out[current], o.ttl, o.leak, o.slow, o.swap && (f => o.swap(kind, f, current, moved ? Date.now() - moved : -1))); await c.on; let seen = 0; return { page: await ctx.newPage(), close: async () => { await ctx.close(); return o.net && Object.assign({ own: 1, asked: 1, v6: 0, servers: [], tried: {}, bad: [] }, o.net(shut++)); }, cached: () => { const n = c.hits - seen; seen = c.hits; return n; } }; },
    async get(f) { const p = prints({ x: { f: out[current][f.split('?')[0]] } }).x.f; return { status: 200, sha: p, headers: { 'cache-control': 'max-age=600' } }; }
  };
  const r = await measure(env, BASE, SAVE, prints(out), Object.assign({}, FAST, { steps: o.steps }, o.fast), () => {}), md = report(r); if (process.env.JELENTES && want === true) console.log(md);
  // a jelentés is igaz legyen: itt minden fájl egyszerre vált, tehát az sw.js-hez képest pontosan 0 mp-nél, és egyik sem esik vissza
  const told = switches(r).every(x => x.at.length === r.phases.length && x.at.every(t => t === 0) && x.back.every(n => !n));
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
  // az új app egyetlen meglévő értéket ront el, a kulcs és a rekord megmarad
  const append = js => change('uj', { 'js/app.js': Buffer.from(S(out.uj, 'js/app.js') + '\n;(() => { ' + js + ' })();') }), spoil = (key, js) => append(`const k = 'hanziflow_${key}', d = JSON.parse(localStorage.getItem(k)); if (d) { ${js}; localStorage.setItem(k, JSON.stringify(d)); }`), SOON = { never: /KEVERT|hibás:|ismeretlen:/, fast: { settle: 500, rounds: 1 } };
  const cases = [
    ['mérő: rendes váltás és visszaállítás', out, true, { steps: ['uj', 'vissza'] }],
    ['mérő: őr nélküli új oldal + régi app.js', change('uj', Object.assign({ 'js/app.js': out.regi['js/app.js'] }, bare)), /KEVERT/],
    ['mérő: őr nélküli új oldal + régi adatfájl', change('uj', Object.assign({ 'js/data/tones.js': out.regi['js/data/tones.js'] }, bare)), /KEVERT/],
    ['mérő: az őr megállítja, de a régi app.js ott ragad', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|sérült/ }],
    // az őr újratölti a lapot: a mérő a félig betöltött lapot nem nézheti késznek (ezen egyszer elhasalt)
    ['mérő: ugyanez lassan töltődő app.js-sel', change('uj', { 'js/app.js': out.regi['js/app.js'] }), /türelmi idő után sem/, { never: /KEVERT|hibás:|sérült/, slow: 500 }],
    ['mérő: elvész a mentett haladás', change('uj', { 'js/app.js': lossy }), /mentett haladás sérült: .*path_v1: eltűnt/],
    ['mérő: a váltás elmarad', out, /nem érkezett meg/, { move: false, fast: { arrive: 5000 } }],
    ['mérő: a gyorstár nem játszik szerepet', out, /egyszer sem adott fájlt/, { ttl: -1 }],
    ['mérő: az elején már az új változat áll', out, /nem a régi változat/, { start: 'uj' }],
    ['mérő: a böngészője külső címet is elér', out, /külső címet is elér/, { leak: true }],
    ['mérő: kötőjeles adatfájlok, mind jó', change('uj', hyphen('65-h')), true],
    ['mérő: kötőjeles adatfájl régi változata', change('uj', hyphen('64-h')), /KEVERT: .*eltérő adat: course-hsk1\.js$/],
    ['mentés, böngészőben: egy kör pontszáma más, az azonosítója marad', spoil('sessions_v1', 'd[0].score = 10'), /sérült: .*sessions_v1\/s\w+\/score: 90 → 10/, SOON],
    ['mentés, böngészőben: egy lépés legjobb eredménye csökken, a kész jel marad', spoil('path_v1', "d.steps['l1-lesson'].best = 0.1"), /sérült: .*path_v1\/steps\/l1-lesson\/best: 0\.9 → 0\.1/, SOON],
    ['mentés, böngészőben: egy kártya ütemezése lenullázva, a kulcsa marad', spoil('srs_v1', "Object.assign(d['lesson:l0:0'], { box: 0, reps: 0, lastTs: 0, nextDueTs: 0 })"), /sérült: .*srs_v1\/lesson:l0:0\/box: 1 → 0/, SOON],
    ['mentés, böngészőben: a próbavizsga egy részeredménye lenullázva', spoil('exam_profile_v1', "d.sectionStats['HSK 1 · Hallás'].attempts = 0"), /sérült: .*exam_profile_v1\/sectionStats\/HSK 1 · Hallás\/attempts: 10 → 0/, SOON],
    ['mentés, böngészőben: a tároló nem olvasható vissza', append("setTimeout(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('zárva'); } }), 0)"), /sérült: .*a mentés nem olvasható/, { fast: { settle: 500, rounds: 1 } }],
    // amit a hálózati napló talál, az a mérést is pirosra állítja; itt a böngészők naplójának eredményét adjuk meg, a naplót magát a sealTest vizsgálja
    ['névfeloldás, méréssel: egyetlen böngésző külső DNS-címre küld', out, /nem igazolt elszigetelés: új · UDP 192\.0\.2\.53:53/, { steps: [], net: i => ({ servers: ['192.0.2.1:53'], bad: i === 4 ? ['UDP 192.0.2.53:53'] : [] }), never: /névfeloldás célja/ }],
    ['névfeloldás, méréssel: egyik naplóban sincs névkiszolgáló', out, /névfeloldás célja nem ismert/, { steps: [], net: () => ({}), never: /elszigetelés/ }],
    ['névfeloldás, méréssel: ha csak egy naplóban van meg, az elég', out, true, { fast: { settle: 500, rounds: 1 }, net: i => i === 5 ? { servers: ['192.0.2.1:53'] } : {} }],
    // a kiszolgáló mindenütt az újat adja, csak az egyik látogató kap mást: ezt a kiszolgálóoldali lenyomat nem mutatja
    ['látogató: a gyorstárasnál ott ragad a régi stíluslap', out, /türelmi idő után sem.*gyorstáras.*css\/style\.css \(regi\/vissza\)/, { swap: (kind, f) => kind === 'gyorstáras' && f === 'css/style.css' && out.regi[f] }],
    ['látogató: ismeretlen tartalmú fájlt kap', out, /ismeretlen: új .*js\/sync\.js \(egyik változattal sem egyezik\)/, { swap: (kind, f, now) => kind === 'új' && now === 'uj' && f === 'js/sync.js' && Buffer.concat([out.uj[f], Buffer.from('\n')]) }],
    ['látogató: régi oldal és régi app új adatfájllal: nem hiba, de a jelentésben áll', out, true, { move: 3500, swap: (kind, f, now, t) => now === 'regi' && t > 0 && /^js\/data\//.test(f) && out.uj[f], also: r => /régi oldal · js\/data\/[a-z]+\.js \(uj\)/.test(report(r)) }]
  ];
  // az esetek nagy része várakozás (türelmi idő), ezért hat fut egyszerre
  const browser = await chromium.launch({ args: CUT }), todo = cases.filter(c => part(c[0])), worker = async () => { while (todo.length) await run(browser, ...todo.shift()); }, own = async () => { if (part('azonosító')) await nameTest(browser, out); if (part('mentés')) saveTest(); if (part('elszigetelés') || part('névfeloldás')) await sealTest(); };
  await Promise.all([worker(), worker(), worker(), worker(), (part('emberzár') ? lockTest(out) : Promise.resolve()).then(worker), own().then(worker)]); await browser.close();
  if (!ran) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  console.log(`${process.argv[2] ? `Csak egy rész futott (${process.argv[2]}) · ` : ''}${ran} ellenőrzés · ${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'} · ${Math.round((Date.now() - t) / 1000)} mp`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
