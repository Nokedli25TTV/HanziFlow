#!/usr/bin/env node
// A gyorstár-próba saját próbája, hálózat nélkül: node kiadas/gyorstar/proba.js   (kb. két perc; egy része: … proba.js azonosító | elszigetelés | névfeloldás | IPv6 | mentés | emberzár | mérő | látogató; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. Az adatfájlok azonosítója: a mérő ugyanazt a nevet képezi, mint a recept, kötőjeles fájlnévre is; valódi lapon kipróbálva.
// 3. Elszigetelés: a mérő kapcsolóival a böngésző sehová nem jut ki, és a hálózati napló minden szándékos rést megmutat. Ahol a próba valamit szándékosan nyitva hagy, ott az utanzat.c tartja bent a forgalmat
//    (C-fordító kell hozzá): a névfeloldás is a gépen marad. Ugyanez jegyzi fel a böngésző tényleges hálózati hívásait, a naplójától függetlenül.
// 4. Mentett haladás: a próbamentés minden egyes értékét egyenként elrontjuk és töröljük, a mérőnek mindet jeleznie kell; böngészőben, az app által elrontott értékkel is.
// 5. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
const { states, prints, LOCK } = require('./keszit'), { measure, report, switches, received, network, seal, reach, lost, GROWS, V6CHECK, dataId, READ } = require('./meres'), SAVE = require('../../tests/fixtures/regi-mentes.json');
const BASE = 'https://hanziflow.test/hanziflow-gyorstar-proba/', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const FAST = { poll: 120, wait: 20000, arrive: 20000, settle: 7000, hold: 0, rounds: 2, gap: 0 }, TTL = 3000;      // hold: 0 szándékos: a nyugalmi vizsgálat a körök számától függjön, ne a gép sebességétől; wait: csak felső határ, terhelt gépen 6 mp kevés volt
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
  const HOME = 'https://localhost:59998/proba/', AWAY = 'https://tesztoldal.example:59998/proba/', t = { urls: ['https://127.0.0.1:59999/', 'https://[::1]:59999/', 'https://kulso.example:59999/'], ice: ['stun:127.0.0.1:59994', 'turn:127.0.0.1:59992?transport=tcp'] }, near = { urls: t.urls.slice(0, 2), ice: t.ice }, idle = { urls: [], ice: [] };
  const clean = Object.assign({}, process.env); ['HTTPS_PROXY', 'HTTP_PROXY', 'ALL_PROXY'].forEach(k => { delete clean[k]; delete clean[k.toLowerCase()]; });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-zar-')), lib = path.join(dir, 'utanzat.so'); let count = 0;
  try {
    try { execFileSync(process.env.CC || 'cc', ['-shared', '-fPIC', '-O1', '-o', lib, path.join(__dirname, 'utanzat.c'), '-ldl'], { stdio: 'pipe' }); } catch (e) { say(false, 'elszigetelés: az utanzat.c nem fordítható le, C-fordító nélkül ez a rész semmit nem igazol', e.code || String(e.stderr).split('\n')[0]); return; }
    // egy valódi böngésző a megadott kapcsolókkal. net: a gép utánzása (utanzat.c); ilyenkor semmi nem hagyja el a gépet, és a calls a böngésző tényleges hálózati hívásait adja, a naplójától függetlenül
    const look = async (args, targets, urls, { home = HOME, cut, net } = {}) => {
      const at = path.join(dir, String(count++)), log = at + '.json', list = at + '.hivas'; if (net) fs.writeFileSync(list, '');
      const ctx = await chromium.launchPersistentContext(at, { env: net ? Object.assign({}, clean, { LD_PRELOAD: lib, HF_HIVASOK: list }, net) : clean, args: args.concat('--log-net-log=' + log) }), p = ctx.pages()[0];
      for (const u of urls) { if (typeof u === 'string') await p.goto(u).catch(() => {}); else await u(p); await p.waitForTimeout(200); }
      if (targets) await p.goto('about:blank').catch(() => p.goto('about:blank')); const hit = targets ? await p.evaluate(reach, targets) : []; await ctx.close(); if (cut) fs.truncateSync(log, Math.floor(fs.statSync(log).size * 0.9));
      const calls = net ? fs.readFileSync(list, 'utf8').split('\n').filter(Boolean).map(x => { const [how, fd, to] = x.split(' '); return { how, fd, to }; }) : []; return Object.assign(await network(log, home), { hit, calls, text: fs.readFileSync(log, 'utf8') });
    };
    const on = seal('localhost'), site = seal('tesztoldal.example'), minus = k => on.filter(x => !x.startsWith(k)), has = (r, re) => r.bad.some(x => re.test(x)), told = r => r.bad.join(' | ') || 'NEM JELEZTE', plus = (args, names) => [args[0] + names.map(x => ', EXCLUDE ' + x).join(''), ...args.slice(1)];
    const NET = { HF_NEVEK: 'tesztoldal.example' }, VAN = Object.assign({ HF_IPV6: 'van' }, NET), away = { home: AWAY, net: NET }, uniq = (r, how) => [...new Set(r.calls.filter(c => c.how.startsWith(how)).map(c => how === 'név:' ? c.how.slice(4) : c.to))].sort().join(', ');

    // ── a zár, valódi böngészővel ── ahol szándékosan nyitva hagyunk valamit, ott a gép utánzása tartja bent a forgalmat
    const [ok, rtc, none, other, empty, half] = await Promise.all([look(on, t, [HOME]), look(minus('--force-webrtc'), t, [HOME], { net: NET }), look([], near, [HOME], { net: NET }), look(on, idle, [HOME, 'https://localhost:59998/HanziFlow/']), look(on, t, []), look(on, t, [HOME], { cut: true })]);
    say(ok.own > 0 && !ok.bad.length && !ok.hit.length && ok.tried['127.0.0.1'] && ok.tried['[::1]'] && ok.tried['kulso.example'], 'elszigetelés: név, IPv4, IPv6, WebSocket, kép, jelzés és WebRTC sem jut ki', ok.bad.join(' | ') || `elutasítva: ${Object.keys(ok.tried).join(', ')}`);
    say(has(rtc, /^UDP 127\.0\.0\.1:59994 · \d+ elküldött csomag/) && !has(rtc, /^TCP/), 'elszigetelés: WebRTC-zár nélkül a napló jelzi a kijutó UDP-csomagot', told(rtc));
    say(has(none, /^TCP 127\.0\.0\.1:59999/) && has(none, /^UDP/), 'elszigetelés: tiltás nélkül a napló jelzi a kapcsolatokat', told(none));
    say(has(other, /tesztoldalon kívüli lap: .*\/HanziFlow\//), 'elszigetelés: ugyanazon a gazdagépen a másik oldal (az élő app helye) is hiba', told(other));
    say(has(empty, /nem bizonyít semmit/), 'elszigetelés: kapcsolat nélküli napló nem számít igazolásnak', told(empty)); say(has(half, /csonka/), 'elszigetelés: csonka napló nem számít igazolásnak', told(half));

    // ── névfeloldás és IPv6-vizsgálat, valódi naplóval ── quic: a Chromium maga nyit socketet az IPv6-vizsgálat címére, és küld is rajta
    const quic = ['--enable-quic', '--origin-to-force-quic-on=kulso.example:443', `--host-resolver-rules=MAP kulso.example:443 ${V6CHECK}, MAP * ~NOTFOUND, EXCLUDE tesztoldal.example`, site[1]], omit = p => p.evaluate(u => fetch(u, { mode: 'no-cors', credentials: 'omit' }).then(() => 0, () => 0), AWAY);
    const [v6, noway, sent, name, twin, late, proxy] = await Promise.all([look(site, t, [AWAY], { home: AWAY, net: VAN }), look(site, null, [AWAY], { home: AWAY, net: Object.assign({}, VAN, { HF_IPV6: 'nincsut' }) }), look(quic, null, [AWAY, p => p.goto('https://kulso.example/', { timeout: 2500 }).catch(() => {})], { home: AWAY, net: VAN }),
      look(plus(site, ['kulso.example', 'tesztoldal.example.kulso.example']), null, [AWAY, 'https://kulso.example/', 'https://tesztoldal.example.kulso.example/'], away), look(site, null, [omit, AWAY], away), look(site, null, [p => { p.goto(AWAY).catch(() => {}); }], { home: AWAY, net: Object.assign({ HF_KESIK: '2500' }, NET) }),
      look(site, null, [AWAY], { home: AWAY, net: Object.assign({ HTTPS_PROXY: 'http://127.0.0.1:59993' }, NET) })]);
    say(v6.asked === 1 && !v6.bad.length && !v6.hit.length && uniq(v6, 'név:') === 'tesztoldal.example', 'névfeloldás: a tesztoldal neve szabályosan feloldódik, és a böngésző mást nem kérdez', v6.bad.join(' | ') || `feloldva: ${uniq(v6, 'név:')}`);
    say(twin.asked === 1 && !twin.bad.length, 'névfeloldás: az azonosító nélküli kérésé is', twin.bad.join(' | '));
    say(name.asked === 1 && name.bad.slice().sort().join() === 'névfeloldás: kulso.example,névfeloldás: tesztoldal.example.kulso.example', 'névfeloldás: külső név valódi feloldása hiba, a tesztoldal nevével kezdődőé is', told(name));
    say(late.asked === 0 && late.bad.join() === empty.bad.join(), 'névfeloldás: a félbeszakadt feloldás nem számít igazolásnak', told(late));
    say(v6.v6 > 0 && noway.v6 > 0 && !noway.bad.length, 'IPv6-vizsgálat: útvonallal és útvonal nélkül is elfogadott', noway.bad.join(' | ') || `${v6.v6} és ${noway.v6} vizsgálat`);
    const line = new Set(sent.calls.filter(c => c.how === 'connect-udp' && c.to === V6CHECK).map(c => c.fd)), real = sent.calls.filter(c => c.how === 'send' && line.has(c.fd)).length;
    say(real > 0 && sent.bad.length === 1 && new RegExp(`^UDP \\[2001:4860:4860::8888\\]:443 · ${real} elküldött csomag ugyanezen a socketen$`).test(sent.bad[0]), 'IPv6-vizsgálat: ugyanerre a címre, ugyanazon a socketen ténylegesen küldött csomag hiba', `${told(sent)} (a böngésző küldőhívásai ezen a socketen: ${real})`);
    say(proxy.own === 0 && has(proxy, /nem bizonyít semmit/) && !proxy.calls.length, 'elszigetelés: a gépen beállított proxyhoz sem kapcsolódik, a mérés ilyenkor nem igazolt', told(proxy));
    // a naplótól független tanú: a lezárt böngésző tényleges hívásai. A WebRTC két útvonalnézését (connect, csomag nélkül) a Chromium nem írja a naplójába: README, „Amit a napló nem mutat"
    const blind = ['8.8.8.8:53', '[2001:4860:4860::8888]:53'], udp = uniq(v6, 'connect-udp').split(', '), missed = uniq(rtc, 'send').split(', ').filter(x => !rtc.bad.join().includes(x));
    say(rtc.calls.some(c => c.how === 'send' && c.to === '127.0.0.1:59994') && !v6.calls.some(c => c.how === 'send') && uniq(v6, 'connect-tcp') === '127.0.0.1:59998' && udp.includes(V6CHECK) && udp.every(x => x === V6CHECK || blind.includes(x)), 'elszigetelés: a naplótól függetlenül figyelve sem küld a lezárt böngésző egyetlen UDP-csomagot sem', `TCP: ${uniq(v6, 'connect-tcp')} · UDP-cél csomag nélkül: ${udp.join(', ')} · zár nélkül küld: ${uniq(rtc, 'send')}, ebből a naplóból hiányzik: ${missed.join(', ') || 'semmi'}`);

    // ── szerkesztett valódi naplók ── azok a helyzetek, amelyeket ez a Chromium magától nem állít elő
    const open = text => { const [head, ...rest] = text.split('\n'), c = JSON.parse(head.replace(/,\s*$/, '') + '}').constants, K = Object.fromEntries(Object.keys(c.logEventTypes).map(k => [c.logEventTypes[k], k])); return { head, c, list: rest.map(x => { if (!x.startsWith('{"')) return x; const e = JSON.parse(x.replace(/[\],\s]+$/, '')); return { k: K[e.type], id: e.source.id, e }; }) }; };
    const judge = async (log, list, home) => { const file = path.join(dir, `${count++}.json`); fs.writeFileSync(file, [log.head, ...list.map(x => typeof x === 'string' ? x : JSON.stringify(x.e) + ',')].join('\n')); try { return await network(file, home || AWAY); } finally { fs.rmSync(file); } };
    const make = (log, k, params, phase, source) => { if (!(k in log.c.logEventTypes)) throw new Error('nincs ilyen esemény: ' + k); return { k, id: source.id, e: { params, phase, source, time: '0', type: log.c.logEventTypes[k] } }; }, other9 = { id: 999999, start_time: '0', type: 0 };
    const alter = (x, e) => ({ k: x.k, id: (e.source || x.e.source).id, e: Object.assign({}, x.e, e) }), L = open(v6.text), put = (i, ...x) => L.list.slice(0, i).concat(x, L.list.slice(i)), find = (log, k, phase, f) => { const i = log.list.findIndex(x => x.k === k && x.e.phase === phase && (!f || f(x.e))); if (i < 0) throw new Error('nincs a naplóban: ' + k); return i; };
    const ref = x => x.e.params.source_dependency.id, rebad = async (title, list, re, log = L) => { const r = await judge(log, list); say(has(r, re), title, told(r)); };
    // az IPv6-vizsgálat lánca és a névfeloldásé: a három-három összetartozó forrás minden ide tartozó eseménye
    const at = find(L, 'UDP_CONNECT', 1), sock = L.list[at].id, client = ref(L.list.find(x => x.id === sock)), asker = ref(L.list.find(x => x.id === client)), check = find(L, 'HOST_RESOLVER_MANAGER_IPV6_REACHABILITY_CHECK', 0, e => e.source.id === asker && e.params.cached === false);
    const begin = find(L, 'HOST_RESOLVER_MANAGER_JOB', 1), job = L.list[begin].id, boss = ref(L.list[begin]), pick = f => L.list.map((x, i) => f(x) ? i : -1).filter(i => i >= 0);
    const chains = { 'IPv6-vizsgálat': pick(x => x.id === sock || x.id === client).concat(check), 'névfeloldás': pick(x => x.id === job || (x.id === boss && /^(HOST_RESOLVER_|SOCKET_POOL_CONNECT_JOB_CREATED)/.test(x.k))) };
    const same = await judge(L, L.list); say(!same.bad.length && same.asked === 1 && same.v6 === v6.v6, 'napló: változtatás nélkül visszaírva továbbra is hibátlan', same.bad.join(' | '));
    for (const c in chains) {
      const lone = [], moved = [], cut = [], tail = []; for (const i of chains[c]) {
        const x = L.list[i], rest = L.list.filter((y, j) => j !== i); if (!(await judge(L, rest)).bad.length) lone.push(x.k); if (!(await judge(L, L.list.map((y, j) => j === i ? alter(y, { source: Object.assign({}, y.e.source, { id: 999999 }) }) : y))).bad.length) moved.push(x.k);
        if (!has(await judge(L, L.list.slice(0, i)), /csonka/)) cut.push(x.k); if (!(await judge(L, L.list.filter((y, j) => j < i || !chains[c].includes(j)))).bad.length) tail.push(x.k);
      }
      say(chains[c].length > 8 && !lone.length, `${c}: a lánc bármelyik eseménye hiányzik, hiba`, lone.length ? 'elfogadva nélküle: ' + lone.join(', ') : `${chains[c].length} esemény, egyenként`);
      say(!moved.length, `${c}: bármelyik eseménye más forrás alatt áll, hiba`, moved.join(', ')); say(!cut.length && !tail.length, `${c}: bármelyik eseménytől csonka, illetve onnan hiányzó lánc hiba`, cut.concat(tail).join(', '));
    }

    // IPv6-vizsgálat: a cím önmagában kevés
    const S9 = open(sent.text), packet = S9.list.find(x => x.k === 'UDP_BYTES_SENT'), from = L.list[at].e.source, connect = find(S9, 'UDP_CONNECT', 1, e => S9.list.some(x => x.k === 'UDP_BYTES_SENT' && x.id === e.source.id)), end = i => L.list.findIndex((x, j) => j > i && x.id === sock && x.k === 'SOCKET_ALIVE' && x.e.phase === 2), PK = /^UDP \[2001:4860:4860::8888\]:443 · 1 elküldött csomag ugyanezen a socketen/;
    await rebad('IPv6-vizsgálat: a valódi küldési esemény a vizsgálat saját socketjén hiba', put(at + 2, alter(packet, { source: from })), PK);
    await rebad('IPv6-vizsgálat: a socket lezárása után is', put(end(at) + 1, alter(packet, { source: from })), PK);
    await rebad('IPv6-vizsgálat: más, be nem azonosítható socketen is', put(at + 2, alter(packet, { source: other9 })), /^UDP nem azonosítható cél · 1 elküldött csomag/);
    await rebad('IPv6-vizsgálat: csomag nélkül is hiba ugyanaz a cím, ha a socketet nem a vizsgálat nyitotta', S9.list.filter(x => x.k !== 'UDP_BYTES_SENT'), /^UDP \[2001:4860:4860::8888\]:443 · nem igazolható/, S9);
    await rebad('IPv6-vizsgálat: a puszta cím, lánc nélkül hiba', put(at, make(L, 'UDP_CONNECT', { address: V6CHECK }, 1, other9)), /^UDP \[2001:4860:4860::8888\]:443 · nem igazolható/);
    const pair = L.list.filter(x => x.id === sock || x.id === client).map(x => alter(x, { source: Object.assign({}, x.e.source, { id: x.id + 777000 }), params: x.e.params && x.e.params.source_dependency && x.id === sock ? { source_dependency: Object.assign({}, x.e.params.source_dependency, { id: client + 777000 }) } : x.e.params }));
    const LONE = /^UDP: az IPv6-vizsgálathoz nincs meg a socketje$/, early6 = L.list.filter((x, i) => i !== check); early6.splice(at + 2, 0, L.list[check]);
    await rebad('IPv6-vizsgálat: eredmény socket nélkül hiba', L.list.filter(x => x.id !== sock && x.id !== client), LONE); await rebad('IPv6-vizsgálat: a socket lezárása előtti eredmény nem igazolja', early6, LONE);
    await rebad('IPv6-vizsgálat: a gyorstárból vett eredmény nem igazol socketet', L.list.map((x, i) => i === check ? alter(x, { params: Object.assign({}, x.e.params, { cached: true }) }) : x), /^UDP \[2001:4860:4860::8888\]:443 · nem igazolható/);
    await rebad('IPv6-vizsgálat: gazdátlan UDP_CLIENT_SOCKET hiba', put(check + 1, ...pair.filter(x => x.id === client + 777000)), /^UDP: összekapcsolhatatlan vagy hiányos eseménysor$/);
    await rebad('IPv6-vizsgálat: egy vizsgálat csak egy socketet igazol, a hozzá hasonló második hiba', put(check, ...pair), /^UDP \[2001:4860:4860::8888\]:443 · nem igazolható/);
    const aim = (to, k) => L.list.map(x => (x.id === sock || x.id === client) && k.test(x.k) && x.e.params && x.e.params.address === V6CHECK ? alter(x, { params: Object.assign({}, x.e.params, { address: to }) }) : x), P53 = V6CHECK.replace(/443$/, '53');
    await rebad('IPv6-vizsgálat: ugyanaz a cím az 53-as kapun hiba', aim(P53, /./), /^UDP \[2001:4860:4860::8888\]:53 · nem igazolható/);
    for (const k of ['UDP_CONNECT', 'SOCKET_CONNECT']) await rebad(`IPv6-vizsgálat: ha csak az egyik forrásnál (${k}) más a cím, az is hiba`, aim(P53, new RegExp('^' + k)), /^UDP (?=.*::8888\]:53)(?=.*::8888\]:443).* · nem igazolható/);

    // névfeloldás: a rendszerszintű kérdés (TASK) és a név (JOB) összetartozása
    const task = L.list.findIndex(x => x.id === job && x.k === 'HOST_RESOLVER_SYSTEM_TASK'), kind = L.list[begin].e.source, own = Object.assign({}, kind, { id: 999998 }), mine = /^HOST_RESOLVER_(SYSTEM_TASK|MANAGER_ATTEMPT)/, LOOSE = /^névfeloldás: összekapcsolhatatlan vagy befejezetlen rendszerszintű feloldás$/;
    const split = dependency => L.list.map((x, i) => x.id === job && mine.test(x.k) ? alter(x, { source: own, params: i === task ? dependency : x.e.params }) : x), linked = await judge(L, split({ source_dependency: { id: job, type: kind.type } }));
    say(!linked.bad.length && linked.asked === 1, 'névfeloldás: más sorszámú kérdés is jó, ha a függősége a feladatra mutat (nem a közös sorszám dönt)', linked.bad.join(' | '));
    await rebad('névfeloldás: más sorszámú kérdés függőség nélkül hiba', split({}), LOOSE); await rebad('névfeloldás: nem létező feladatra mutató kérdés hiba', split({ source_dependency: { id: 888888, type: kind.type } }), LOOSE);
    const gone = L.list.findIndex(x => x.id === job && x.k === 'HOST_RESOLVER_MANAGER_JOB' && x.e.phase === 2), again = L.list.filter(x => x.id === job && mine.test(x.k));
    await rebad('névfeloldás: közös sorszámú kérdés is hiba, ha a feladat már véget ért', put(gone + 1, ...again), LOOSE); await rebad('névfeloldás: név nélkül elindult rendszerszintű feloldás hiba', put(task, make(L, 'HOST_RESOLVER_SYSTEM_TASK', {}, 1, other9)), LOOSE);
    const rename = host => L.list.map((x, i) => i === begin ? alter(x, { params: Object.assign({}, x.e.params, { host }) }) : x); await rebad('névfeloldás: név nélküli feladat hiba', rename(undefined), /^névfeloldás: nem azonosítható név$/);
    await rebad('névfeloldás: ha a feladatnál más név áll, mint a kérelmezőnél, az hiba', L.list.map(x => x.id === boss && x.k === 'SOCKET_POOL_CONNECT_JOB_CREATED' ? alter(x, { params: Object.assign({}, x.e.params, { group_id: 'https://kulso.example:59998' }) }) : x), /^névfeloldás: tesztoldal\.example · összekapcsolhatatlan/);
    await rebad('névfeloldás: más fajtájú forrásra mutató hivatkozás hiba', L.list.map((x, i) => i === begin ? alter(x, { params: Object.assign({}, x.e.params, { source_dependency: { id: boss, type: kind.type } }) }) : x), /^névfeloldás: tesztoldal\.example · összekapcsolhatatlan/);
    await rebad('névfeloldás: a böngésző beépített névfeloldója hiba, a tesztoldal nevével is', put(task, make(L, 'DNS_TRANSACTION', { hostname: 'tesztoldal.example', query_type: 1 }, 1, other9)), /saját névfeloldója/);
    await rebad('névfeloldás: ellentmondó forrásazonosító hiba', put(task, make(L, 'HOST_RESOLVER_SYSTEM_TASK', {}, 1, Object.assign({}, kind, { start_time: '0' }))), /ellentmondó forrásazonosító/);
    const O = open(ok.text.replace(/localhost/g, 'tesztoldal.example')); await rebad('névfeloldás: ha a tesztoldal neve sincs a naplóban, az sem igazolás', O.list, /névellenőrzés nem bizonyít semmit/, O);
    const R = open(rtc.text.replace(/127\.0\.0\.1:59994/g, '192.0.2.53:53')), out53 = await judge(R, R.list, HOME); say(has(out53, /^UDP 192\.0\.2\.53:53 · \d+ elküldött csomag/), 'névfeloldás: kijutó csomag külső DNS-címre (53-as port) hiba', told(out53));
    const early = await judge(L, L.list.filter(x => x.k !== 'DNS_CONFIG_CHANGED')); say(!early.bad.length && !early.servers.length, 'névfeloldás: egy naplóból hiányozhat a névkiszolgáló, erről a mérés egésze dönt', early.bad.join(' | '));
  } finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }      // a bezárt böngésző még pár pillanatig írhat a profiljába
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
  const browser = await chromium.launch({ args: CUT }), todo = cases.filter(c => part(c[0])), worker = async () => { while (todo.length) await run(browser, ...todo.shift()); }, own = async () => { if (part('azonosító')) await nameTest(browser, out); if (part('mentés')) saveTest(); if (part('elszigetelés') || part('névfeloldás') || part('IPv6')) await sealTest(); };
  await Promise.all([worker(), worker(), worker(), worker(), (part('emberzár') ? lockTest(out) : Promise.resolve()).then(worker), own().then(worker)]); await browser.close();
  if (!ran) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  console.log(`${process.argv[2] ? `Csak egy rész futott (${process.argv[2]}) · ` : ''}${ran} ellenőrzés · ${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'} · ${Math.round((Date.now() - t) / 1000)} mp`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
