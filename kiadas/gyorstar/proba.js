#!/usr/bin/env node
// A gyorstár-próba saját próbája, zárt hálózaton: node kiadas/gyorstar/proba.js   (kb. három perc; egy része: … proba.js névtér | IGMP | megfigyelő | azonosító | elszigetelés | névfeloldás | IPv6 | mentés | emberzár | mérő | látogató; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// Minden böngésző zárt hálózati névtérben fut (nevter.c, nevter.js): a zárást a rendszermag adja. Ha a névtér nem készül el, vagy belülről nem igazolható, a próba hibával leáll, böngésző nélkül; olyan ág, amely nélküle futna tovább, nincs.
// A névtéren kívül csak a próba anyagának elkészítése fut (keszit.js: git-műveletek, böngésző nélkül), és a névtér szándékosan hibás készítőinek kipróbálása: ezeknél az igazolásnak meg kell tagadnia az indulást.
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. Az adatfájlok azonosítója: a mérő ugyanazt a nevet képezi, mint a recept, kötőjeles fájlnévre is; valódi lapon kipróbálva.
// 3. Elszigetelés: a mérő kapcsolóival a böngésző sehová nem jut ki, és a hálózati napló a szándékos réseket megmutatja. Három egymástól független forrást vetünk össze: a Chromium naplóját, a böngésző libc-hívásait (utanzat.c, csak ahol IPv6-os
//    gépet vagy névfeloldást utánzunk) és a rendszermag tanúját, amely minden, a gépen kívülre szánt csomagot lát (nevter.c). A megfigyelőt külön C-próba vizsgálja (megfigyelo-proba.c). A mérő feltételeinek gépi elrontása: visszarontas.js.
// 4. Mentett haladás: a próbamentés minden egyes értékét egyenként elrontjuk és töröljük, a mérőnek mindet jeleznie kell; böngészőben, az app által elrontott értékkel is.
// 5. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const fs = require('fs'), os = require('os'), path = require('path'), v8 = require('v8'), { spawn, spawnSync } = require('child_process'), { compile, build, enter, inside, prove, witnessed, PROBE, SHUT } = require('./nevter'), igmp = require('./igmp'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
const { states, prints, LOCK } = require('./keszit'), meres = require('./meres'), { measure, report, switches, received, seal, reach, lost, GROWS, V6CHECK, dataId, READ } = meres, SAVE = require('../../tests/fixtures/regi-mentes.json');
const BASE = 'https://hanziflow.test/hanziflow-gyorstar-proba/', TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const FAST = { poll: 120, wait: 20000, arrive: 20000, settle: 7000, hold: 0, rounds: 2, gap: 0 }, TTL = 3000;      // hold: 0 szándékos: a nyugalmi vizsgálat a körök számától függjön, ne a gép sebességétől; wait: csak felső határ, terhelt gépen 6 mp kevés volt
const CUT = ['--no-proxy-server'].concat(seal(''));      // a Service Worker saját frissítés-ellenőrzését az elfogás nem látja: az se jusson ki
const fileOf = u => decodeURIComponent(new URL(u).pathname).replace('/hanziflow-gyorstar-proba/', '') || 'index.html';
const S = (x, f) => x[f].toString(), without = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('nincs meg: ' + a); return s.slice(0, i) + s.slice(j); };
const ONLY = new RegExp(process.argv[2] || ''), part = name => ONLY.test(name);
let bad = 0, ran = 0; const unproven = [], say = (ok, name, detail) => { ran++; if (!ok) bad++; console.log(`${ok ? '✔' : '✗'} ${name}${detail ? ' · ' + detail : ''}`); }, unsure = (name, why) => { unproven.push(name); console.log(`– NEM ELLENŐRIZVE: ${name} · ${why}`); };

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

// ── Elszigetelés ── az engedett gazdagép itt a localhost, illetve a tesztoldal.example zárt portja: kapcsolódni próbál, de ott senki nem válaszol
const HOME = 'https://localhost:59998/proba/', AWAY = 'https://tesztoldal.example:59998/proba/', TO53 = '192.0.2.53:53';
const TAIL = 1300;      // egy multicast-csoport elhagyását a rendszermag a böngésző bezárása után, egy másodpercen belül még egyszer bejelenti (IGMPv3): ennyit várunk, hogy az ismétlés ne a következő szakaszba essen
const tally = list => { const n = new Map(); list.forEach(x => n.set(igmp.show(x), (n.get(igmp.show(x)) || 0) + 1)); return [...n].map(([k, v]) => `${v}× ${k}`).join(', ') || 'semmi'; };
// A böngészők felvétele: { név: { home, text: a hálózati naplója, calls: a megfigyelőé, hit }, tun: { szakasz: a tanú sorai, webrtc: { szakasz: hány böngésző használt WebRTC-t } } }. A kiértékelés (sealTest) ettől külön áll, ezért a visszarontas.js ugyanezt a felvételt elrontott mérővel is végigviheti.
async function record(witness) {
  const t = { urls: ['https://127.0.0.1:59999/', 'https://[::1]:59999/', 'https://kulso.example:59999/'], ice: ['stun:127.0.0.1:59994', 'turn:127.0.0.1:59992?transport=tcp'] }, near = { urls: t.urls.slice(0, 2), ice: t.ice }, idle = { urls: [], ice: [] };
  // valóban külső célok, böngészőnként mások; a tanú ezekről ismeri fel, melyik böngésző csomagja
  const far = n => ({ urls: [`https://192.0.2.${n}/`, `https://kulso-${n}.example/`], ice: [`stun:192.0.2.${n}:3478`, `stun:kulso-${n}.example:3478`, `turn:192.0.2.${n}:3478?transport=tcp`] });
  const dir = fs.mkdtempSync(path.join(witness.box, 'zar-')), lib = compile(path.join(__dirname, 'utanzat.c'), path.join(dir, 'utanzat.so'), '-shared', '-fPIC', '-ldl', '-lresolv'), rec = { tun: { webrtc: {} } }; let count = 0;
  try {
    // egy valódi böngésző a megadott kapcsolókkal. net: a gép utánzása és a megfigyelő (utanzat.c); nélküle a böngésző érintetlen, és csak a rendszermag tanúja figyeli
    const look = async (args, targets, urls, { home = HOME, cut, net } = {}) => {
      const at = path.join(dir, String(count++)), log = at + '.json', list = at + '.hivas'; if (net) fs.writeFileSync(list, '');
      const ctx = await chromium.launchPersistentContext(at, { env: net ? Object.assign({}, process.env, { LD_PRELOAD: lib, HF_HIVASOK: list }, net) : process.env, args: args.concat('--log-net-log=' + log) }), p = ctx.pages()[0];
      for (const u of urls) { if (typeof u === 'string') await p.goto(u).catch(() => {}); else await u(p); await p.waitForTimeout(200); }
      if (targets) await p.goto('about:blank').catch(() => p.goto('about:blank')); const hit = targets ? await p.evaluate(reach, targets) : []; await ctx.close(); if (cut) fs.truncateSync(log, Math.floor(fs.statSync(log).size * 0.9));
      const calls = net ? fs.readFileSync(list, 'utf8').split('\n').filter(Boolean).map(x => { const [how, fd, to] = x.split(' '); return { how, fd, to }; }) : []; return { home, hit, calls, text: fs.readFileSync(log, 'utf8') };
    };
    const window = async (name, looks) => { const from = await witness.mark(), keys = Object.keys(looks), got = await Promise.all(keys.map(k => look(...looks[k]))); keys.forEach((k, i) => { rec[k] = got[i]; }); const rtc = rec.tun.webrtc[name] = keys.filter(k => looks[k][1]).length; if (rtc) await new Promise(z => setTimeout(z, TAIL)); rec.tun[name] = witness.between(from, await witness.mark()); };
    const on = seal('localhost'), site = seal('tesztoldal.example'), minus = (args, k) => args.filter(x => !x.startsWith(k)), plus = (args, names) => [args[0] + names.map(x => ', EXCLUDE ' + x).join(''), ...args.slice(1)];
    const NET = { HF_NEVEK: 'tesztoldal.example' }, VAN = Object.assign({ HF_IPV6: 'van' }, NET), away = { home: AWAY, net: NET }, real = { home: AWAY };
    // quic: a Chromium maga nyit socketet az IPv6-vizsgálat címére, és küld is rajta
    const quic = ['--enable-quic', '--origin-to-force-quic-on=kulso.example:443', `--host-resolver-rules=MAP kulso.example:443 ${V6CHECK}, MAP * ~NOTFOUND, EXCLUDE tesztoldal.example`, site[1]], omit = p => p.evaluate(u => fetch(u, { mode: 'no-cors', credentials: 'omit' }).then(() => 0, () => 0), AWAY);
    // először a zárt böngésző egyedül, WebRTC nélkül, majd WebRTC-próbával; utána a szándékosan nyitva hagyottak; végül az összes többi zárt
    await window('csendes', { quiet: [site, null, [AWAY], real] }); await window('zárt', { shut: [site, far(21), [AWAY], real] });
    await window('nyitott', { rtc: [minus(on, '--force-webrtc'), t, [HOME], { net: NET }], none: [[], near, [HOME], { net: NET }], sent: [quic, null, [AWAY, p => p.goto('https://kulso.example/', { timeout: 2500 }).catch(() => {})], { home: AWAY, net: VAN }],
      name: [plus(site, ['kulso.example', 'tesztoldal.example.kulso.example']), null, [AWAY, 'https://kulso.example/', 'https://tesztoldal.example.kulso.example/'], away],
      noRtc: [minus(site, '--force-webrtc'), far(11), [AWAY], real], noSeal: [[], far(12), [AWAY], real], noName: [plus(site, ['kulso-13.example']), far(13), [AWAY], real] });
    await window('többi', { ok: [on, t, [HOME]], other: [on, idle, [HOME, 'https://localhost:59998/HanziFlow/']], empty: [on, t, []], half: [on, t, [HOME], { cut: true }],
      v6: [site, t, [AWAY], { home: AWAY, net: VAN }], noway: [site, null, [AWAY], { home: AWAY, net: Object.assign({}, VAN, { HF_IPV6: 'nincsut' }) }], twin: [site, null, [omit, AWAY], away], late: [site, null, [p => { p.goto(AWAY).catch(() => {}); }], { home: AWAY, net: Object.assign({ HF_KESIK: '2500' }, NET) }],
      proxy: [site, null, [AWAY], { home: AWAY, net: Object.assign({ HTTPS_PROXY: 'http://127.0.0.1:59993' }, NET) }] });
    return rec;
  } finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }      // a bezárt böngésző még pár pillanatig írhat a profiljába
}
async function sealTest(rec, network, say, box) {
  const dir = fs.mkdtempSync(path.join(box, 'naplo-')); let count = 0;
  try {
    const read = async k => { const file = path.join(dir, `${count++}.json`), r = rec[k]; fs.writeFileSync(file, r.text); return Object.assign(await network(file, r.home), { hit: r.hit, calls: r.calls, text: r.text }); };
    const has = (r, re) => r.bad.some(x => re.test(x)), told = r => r.bad.join(' | ') || 'NEM JELEZTE', uniq = (r, how) => [...new Set(r.calls.filter(c => c.how.startsWith(how)).map(c => how === 'név:' ? c.how.slice(4) : c.to))].sort().join(', ');
    const { ok, other, empty, half, rtc, none, v6, noway, sent, name, twin, late, proxy, quiet, shut, noRtc, noSeal, noName } = Object.fromEntries(await Promise.all(Object.keys(rec).filter(k => k !== 'tun').map(async k => [k, await read(k)])));

    // ── a zár, valódi böngészővel ──
    say(ok.own > 0 && !ok.bad.length && !ok.hit.length && ok.tried['127.0.0.1'] && ok.tried['[::1]'] && ok.tried['kulso.example'], 'elszigetelés: név, IPv4, IPv6, WebSocket, kép, jelzés és WebRTC sem jut ki', ok.bad.join(' | ') || `elutasítva: ${Object.keys(ok.tried).join(', ')}`);
    say(has(rtc, /^UDP 127\.0\.0\.1:59994 · \d+ elküldött csomag/) && !has(rtc, /^TCP/), 'elszigetelés: WebRTC-zár nélkül a napló jelzi a kijutó UDP-csomagot', told(rtc));
    say(has(none, /^TCP 127\.0\.0\.1:59999/) && has(none, /^UDP/), 'elszigetelés: tiltás nélkül a napló jelzi a kapcsolatokat', told(none));
    say(has(other, /tesztoldalon kívüli lap: .*\/HanziFlow\//), 'elszigetelés: ugyanazon a gazdagépen a másik oldal (az élő app helye) is hiba', told(other));
    say(has(empty, /nem bizonyít semmit/), 'elszigetelés: kapcsolat nélküli napló nem számít igazolásnak', told(empty)); say(has(half, /csonka/), 'elszigetelés: csonka napló nem számít igazolásnak', told(half));

    // ── a rendszermag tanúja, megfigyelő nélküli, érintetlen böngészővel ──
    const T = rec.tun, to = (list, proto, at) => list.some(x => x.proto === proto && x.to === at), asks = (list, n) => list.some(x => x.to === TO53 && x.more === 'név=' + n), one = igmp.judge(T['zárt'], T.webrtc['zárt']), rest = igmp.judge(T['többi'], T.webrtc['többi']), unsealed = T['nyitott'].filter(x => x.proto === 'IGMP'), spare = igmp.judge(unsealed, T.webrtc['nyitott']);
    say(!quiet.bad.length && quiet.asked === 1 && !T['csendes'].length, 'rendszermag: a lezárt böngésző, WebRTC-próba nélkül, egyetlen csomagot sem küld a gépen kívülre', quiet.bad.join(' | ') || tally(T['csendes']));
    say([quiet, shut, v6].every(r => r.servers.join() === TO53), 'rendszermag: a mérő a naplóból a névtér beállított névkiszolgálóját olvassa ki', quiet.servers.join() || 'nincs');
    say(!shut.bad.length && !shut.hit.length && !one.bad.length && one.joins > 0 && T.webrtc['zárt'] === 1, 'rendszermag: külső címekre irányuló WebRTC-próbával is csak a szabályos csoportbejelentést küldi, legfeljebb négy csomagban (README)', shut.bad.concat(one.bad).join(' | ') || one.text);
    say(!rest.bad.length, 'rendszermag: a többi kilenc lezárt böngésző sem küld mást', rest.bad.join(' | ') || `${rest.text}, ${T.webrtc['többi']} böngésző használt WebRTC-t`);
    const N = T['nyitott'];
    say(to(N, 'UDP', '192.0.2.11:3478') && has(noRtc, /^UDP 192\.0\.2\.11:3478 · \d+ elküldött csomag/), 'rendszermag: WebRTC-zár nélkül valóban kijutna a csomag, és a mérő jelzi', told(noRtc));
    say(to(N, 'TCP', '192.0.2.12:443') && to(N, 'UDP', '192.0.2.12:3478') && asks(N, 'kulso-12.example') && has(noSeal, /^TCP 192\.0\.2\.12:443/) && has(noSeal, /^UDP .*192\.0\.2\.12:3478/) && has(noSeal, /^névfeloldás: kulso-12\.example$/), 'rendszermag: zár nélkül TCP, UDP és névkérdés is kijutna, és a mérő mindhármat jelzi', told(noSeal));
    say(asks(N, 'kulso-13.example') && !to(N, 'UDP', '192.0.2.13:3478') && has(noName, /^névfeloldás: kulso-13\.example$/), 'rendszermag: egyetlen kivett névnél a névkérdés valóban kijutna, és a mérő jelzi', told(noName));
    say(!asks(N, 'tesztoldal.example') && !asks(N, 'kulso-11.example') && !asks(N, 'kulso-21.example') && !['zárt', 'többi', 'csendes'].some(k => T[k].some(x => x.to === TO53)), 'rendszermag: a tiltott nevekre névkérdés sem indul', tally(N.filter(x => x.to === TO53)));
    // a napló ismert hiánya, méréssel: amit a README a Chromium naplójáról állít, annak itt is igaznak kell lennie
    say(to(N, 'UDP', '224.0.0.251:5353') && ![noRtc, noSeal].some(r => r.text.includes('224.0.0.251')) && unsealed.length > 0 && !spare.bad.length, 'a napló korlátja: a kiküldött mDNS- és IGMP-csomag nincs a Chromium naplójában, a rendszermag tanúja látja', spare.bad.join(' | ') || tally(N.filter(x => x.to.startsWith('224.'))));

    // ── névfeloldás és IPv6-vizsgálat, valódi naplóval ──
    say(v6.asked === 1 && !v6.bad.length && !v6.hit.length && uniq(v6, 'név:') === 'tesztoldal.example', 'névfeloldás: a tesztoldal neve szabályosan feloldódik, és a böngésző mást nem kérdez', v6.bad.join(' | ') || `feloldva: ${uniq(v6, 'név:')}`);
    say(twin.asked === 1 && !twin.bad.length, 'névfeloldás: az azonosító nélküli kérésé is', twin.bad.join(' | '));
    say(name.asked === 1 && name.bad.slice().sort().join() === 'névfeloldás: kulso.example,névfeloldás: tesztoldal.example.kulso.example', 'névfeloldás: külső név valódi feloldása hiba, a tesztoldal nevével kezdődőé is', told(name));
    say(late.asked === 0 && late.bad.join() === empty.bad.join(), 'névfeloldás: a félbeszakadt feloldás nem számít igazolásnak', told(late));
    say(v6.v6 > 0 && noway.v6 > 0 && !noway.bad.length, 'IPv6-vizsgálat: útvonallal és útvonal nélkül is elfogadott (utánzott IPv6)', noway.bad.join(' | ') || `${v6.v6} és ${noway.v6} vizsgálat`);
    const line = new Set(sent.calls.filter(c => c.how === 'connect-udp' && c.to === V6CHECK).map(c => c.fd)), real = sent.calls.filter(c => c.how === 'send' && line.has(c.fd)).length;
    say(real > 0 && sent.bad.length === 1 && new RegExp(`^UDP \\[2001:4860:4860::8888\\]:443 · ${real} elküldött csomag ugyanezen a socketen$`).test(sent.bad[0]), 'IPv6-vizsgálat: ugyanerre a címre, ugyanazon a socketen ténylegesen küldött csomag hiba', `${told(sent)} (a böngésző küldőhívásai ezen a socketen: ${real})`);
    say(proxy.own === 0 && has(proxy, /nem bizonyít semmit/) && !proxy.calls.length, 'elszigetelés: a gépen beállított proxyhoz sem kapcsolódik, a mérés ilyenkor nem igazolt', told(proxy));
    // a megfigyelő szerint: a lezárt böngésző libc-hívásai. A WebRTC két útvonalnézését (connect, csomag nélkül) a Chromium nem írja a naplójába: README, „Amit a napló nem mutat"
    const blind = ['8.8.8.8:53', '[2001:4860:4860::8888]:53'], udp = uniq(v6, 'connect-udp').split(', '), missed = uniq(rtc, 'send').split(', ').filter(x => !rtc.bad.join().includes(x));
    say(rtc.calls.some(c => c.how === 'send' && c.to === '127.0.0.1:59994') && !v6.calls.some(c => c.how === 'send') && uniq(v6, 'connect-tcp') === '127.0.0.1:59998' && udp.includes(V6CHECK) && udp.every(x => x === V6CHECK || blind.includes(x)), 'elszigetelés: a megfigyelő sem lát a lezárt böngészőnél UDP-küldést', `TCP: ${uniq(v6, 'connect-tcp')} · UDP-cél csomag nélkül: ${udp.join(', ')} · zár nélkül küld: ${uniq(rtc, 'send')}, ebből a naplóból hiányzik: ${missed.join(', ') || 'semmi'}`);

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

    // IPv6-vizsgálat és UDP, a visszarontas-alap.json 1–6. esete: ezekre a feltételekre korábban nem volt próba
    const last = id => { const at = L.list.map(x => x.id).lastIndexOf(id); if (L.list[at].k !== 'SOCKET_ALIVE' || L.list[at].e.phase !== 2) throw new Error('a socket utolsó eseménye nem a lezárása'); return at; }, shift = (from, after) => { const x = L.list[from], l = L.list.slice(); l.splice(from, 1); l.splice(from < after ? after : after + 1, 0, x); return l; };
    const ofKind = type => Object.assign({}, other9, { type }), UDPS = from.type, CLIENT = L.list.find(x => x.id === client).e.source.type, life = (source, params) => [make(L, 'SOCKET_ALIVE', params || {}, 1, source), make(L, 'SOCKET_ALIVE', {}, 2, source)], ODD = /^UDP nem azonosítható cél · nem igazolható/, TORN = /^UDP: összekapcsolhatatlan vagy hiányos eseménysor$/;
    await rebad('UDP: küldési esemény nem socket fajtájú, létező forráson hiba', put(at + 2, alter(packet, { source: L.list.find(x => x.id === boss).e.source })), /^UDP .* · 1 elküldött csomag/);
    await rebad('IPv6-vizsgálat: ha csak a kliens-socket zárul az eredmény után, az is hiba', shift(last(client), check), LONE);
    await rebad('IPv6-vizsgálat: ha csak az UDP-socket zárul az eredmény után, az is hiba', shift(last(sock), check), LONE);
    await rebad('UDP: cél nélküli socket, amely nem létező kliensre hivatkozik, hiba', put(check + 1, ...life(ofKind(UDPS), { source_dependency: { id: 888888, type: CLIENT } })), ODD);
    await rebad('IPv6-vizsgálat: ha az UDP-socketről a kapcsolódás mindkét eseménye hiányzik, de a kliensnek van célja, hiba', L.list.filter(x => x.id !== sock || x.k !== 'UDP_CONNECT'), /^UDP \[2001:4860:4860::8888\]:443 · nem igazolható/);
    const loose = Object.assign({}, ofKind(CLIENT), { id: 999997 }); await rebad('UDP: cél nélküli kliens-socket szabálytalan eseménysorral hiba', put(check + 1, life(loose)[0], ...life(ofKind(UDPS), { source_dependency: { id: loose.id, type: CLIENT } }), life(loose)[1]), TORN);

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
    // névfeloldás és olvasás, a visszarontas-alap.json 7–12. esete
    const shot = find(L, 'HOST_RESOLVER_MANAGER_ATTEMPT_STARTED', 0, e => e.source.id === job), done = find(L, 'HOST_RESOLVER_SYSTEM_TASK', 2, e => e.source.id === job), phase = (i, p) => L.list.map((x, j) => j === i ? alter(x, { phase: p }) : x), WHOLE = /^névfeloldás: tesztoldal\.example · összekapcsolhatatlan vagy hiányos eseménysor$/;
    await rebad('névfeloldás: a próbálkozás kezdete a kérdés vége után hiba', shift(shot, done), LOOSE); await rebad('névfeloldás: a próbálkozás kezdete a kérdés előtt hiba', shift(shot, task - 1), LOOSE);
    await rebad('névfeloldás: a kérdés záró eseménye kezdőként jelölve hiba', phase(done, 1), LOOSE); await rebad('névfeloldás: a feladat záró eseménye szakasz nélkül hiba', phase(gone, 0), WHOLE);
    await rebad('névfeloldás: a feladat kétszer kezdődik, hiba', put(begin + 1, L.list[begin]), WHOLE); await rebad('napló: olvashatatlan sor hiba', put(task, '{"params":{"host":,'), /^olvashatatlan sor a hálózati naplóban$/);
    await rebad('névfeloldás: a böngésző beépített névfeloldója hiba, a tesztoldal nevével is', put(task, make(L, 'DNS_TRANSACTION', { hostname: 'tesztoldal.example', query_type: 1 }, 1, other9)), /saját névfeloldója/);
    await rebad('névfeloldás: ellentmondó forrásazonosító hiba', put(task, make(L, 'HOST_RESOLVER_SYSTEM_TASK', {}, 1, Object.assign({}, kind, { start_time: '0' }))), /ellentmondó forrásazonosító/);
    const O = open(ok.text.replace(/localhost/g, 'tesztoldal.example')); await rebad('névfeloldás: ha a tesztoldal neve sincs a naplóban, az sem igazolás', O.list, /névellenőrzés nem bizonyít semmit/, O);
    const R = open(rtc.text.replace(/127\.0\.0\.1:59994/g, '192.0.2.53:53')), out53 = await judge(R, R.list, HOME); say(has(out53, /^UDP 192\.0\.2\.53:53 · \d+ elküldött csomag/), 'névfeloldás: kijutó csomag külső DNS-címre (53-as port) hiba', told(out53));
    const senders = new Set(R.list.filter(x => x.k === 'UDP_BYTES_SENT').map(x => x.id)), unseen = await judge(R, R.list.filter(x => !senders.has(x.id)), HOME); say(senders.size > 0 && !unseen.bad.length, 'a napló korlátja: ha egy küldő UDP-socket minden eseménye hiányzik a naplóból, a mérő nem veszi észre (README)', unseen.bad.join(' | ') || `${senders.size} socket elhagyva`);
    const early = await judge(L, L.list.filter(x => x.k !== 'DNS_CONFIG_CHANGED')); say(!early.bad.length && !early.servers.length, 'névfeloldás: egy naplóból hiányozhat a névkiszolgáló, erről a mérés egésze dönt', early.bad.join(' | '));
  } finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }      // a bezárt böngésző még pár pillanatig írhat a profiljába
}

// ── A megfigyelő ── minden küldési és névfeloldási mód egyenként, saját céllal: amit a megfigyelő feljegyzett, és amit a rendszermag tanúja látott. → az esetek: { név, jó, részlet }
async function watcher(box, lib, tool, witness) {
  const list = path.join(box, `megfigyelo-${process.pid}-${Math.round(process.hrtime()[1])}.txt`); fs.writeFileSync(list, ''); const from = witness && await witness.mark();
  const r = await new Promise(z => { const c = spawn(tool, [], { cwd: box, env: Object.assign({}, process.env, { LD_PRELOAD: lib, HF_HIVASOK: list, HF_IPV6: 'van' }), stdio: ['ignore', 'pipe', 'pipe'], detached: true }), late = setTimeout(() => { try { process.kill(-c.pid, 'SIGKILL'); } catch (e) {} }, 30000); let out = '', err = ''; c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { err += d; }); c.on('close', code => { clearTimeout(late); z({ code, out, err }); }); });
  const tun = witness ? witness.between(from, await witness.mark()) : null, calls = fs.readFileSync(list, 'utf8').split('\n').filter(Boolean).map(x => { const [how, fd, to] = x.split(' '); return { how, fd, to }; }), lines = r.out.split('\n').filter(Boolean).map(x => x.split('\t')); fs.rmSync(list);
  const cases = lines.map(([name, how, to, packets, notes, ok]) => {
    const dns = how.startsWith('név:'), none = how === 'fájl', fds = new Set(calls.filter(c => c.how === 'connect-udp' && c.to === to).map(c => c.fd)), noted = none ? 0 : calls.filter(c => c.how === how && (dns || c.to === to || (c.to === '-' && to.startsWith('[') && fds.has(c.fd)))).length;
    const asked = 'név=' + (to === 'fordított' ? how.slice(4).split('.').reverse().join('.') + '.in-addr.arpa' : to), seen = none || !tun ? 0 : tun.filter(x => dns ? x.to === TO53 && x.more === asked : x.to === to).length;
    return { name, good: ok === 'ok' && noted === Number(notes) && (!tun || (packets === '-1' ? seen > 0 : seen === Number(packets))), seen, noted, detail: `${ok} · megfigyelő: ${noted}, várt: ${notes}${tun ? ` · rendszermag: ${seen}, várt: ${packets === '-1' ? 'legalább 1' : packets}` : ''}` };
  });
  if (r.code !== 0) cases.push({ name: 'a próbaprogram végigfut', good: false, detail: `kilépés: ${r.code} ${r.err.slice(0, 200)}` }); return cases;
}
const WATCHED = 86;      // ennyi esete van a megfigyelo-proba.c-nek: így a félbemaradt futás sem látszhat jónak
async function watchTest(witness) {
  const dir = fs.mkdtempSync(path.join(witness.box, 'megfigyelo-')), cases = await watcher(dir, compile(path.join(__dirname, 'utanzat.c'), path.join(dir, 'utanzat.so'), '-shared', '-fPIC', '-ldl', '-lresolv'), compile(path.join(__dirname, 'megfigyelo-proba.c'), path.join(dir, 'proba'), '-lpthread', '-lresolv', '-ldl'), witness);
  const group = (title, re) => { const g = cases.filter(x => re.test(x.name)), off = g.filter(x => !x.good); g.forEach(x => { x.used = true; }); say(g.length > 0 && !off.length, 'megfigyelő: ' + title, off.map(x => `${x.name}: ${x.detail}`).join(' | ') || (g.length > 1 ? `${g.length} eset` : g[0] && g[0].detail)); };
  group('sendto, send, write, sendmsg, címmel és csatlakoztatva', /^(sendto|connect \+ (send|write|sendmsg)|sendmsg, címmel|__(send|write|connect)|TCP-kapcsolat kezdete)$/); group('sendmmsg: minden üzenet külön, a saját címzettjével', /^(connect \+ )?sendmmsg/); group('writev, pwritev2', /^(writev|pwritev(64v)?2)$/); group('sendfile, splice', /^(sendfile(64)?|splice)$/);
  group('dup: az eredeti lezárása után is ugyanaz a socket', /^dup, /); group('dup2 és dup3 fájl leírójára', /^dup[23] egy fájl leírójára$/); group('fcntl-lel másolt leíró', /^fcntl/); group('más folyamatnak átadott és örökölt socket', /^(más folyamatnak|fork után)/); group('close_range a szomszéd socketet nem érinti', /^close_range után a szomszéd/);
  group('close, close_range, dup2 és közvetlen lezárás után a leírót megkapó fájlba minden bájt megérkezik', /(a leírót egy fájl kapja|egy fájlt tesz a socket helyére)$/); group('az IPv6-osnak mutatott socket minden küldése látszik, és semmi nem jut ki', /^ál-IPv6/); group('12 szál egyszerre: minden küldés látszik, egyetlen fájlírás sem vész el', /szál/);
  group('névfeloldó függvények: getaddrinfo, gethostby…, getnameinfo, res_…', /^névfeloldás/); group('ismert vakfoltok: a közvetlen rendszerhívást és a libc belső küldését csak a rendszermag látja', /^VAKFOLT/);
  say(cases.length === WATCHED && cases.every(x => x.used), `megfigyelő: mind a ${WATCHED} eset lefutott`, cases.length === WATCHED ? cases.filter(x => !x.used).map(x => x.name).join(', ') : String(cases.length)); fs.rmSync(dir, { recursive: true, force: true });
}

// ── A névtér ── a szándékosan hibás készítőkkel: az igazolásnak (nevter.js) meg kell tagadnia az indulást. Kívülről fut, mert a névtérből új nem nyitható. Böngésző egyik esetben sem indul, és csomagot sem küld egyik sem: az igazolás csak akkor küld jelet,
// ha minden statikus feltétel teljesül, a két ilyen eset pedig („néma tanú", „más névkiszolgáló") a zárt névtérben marad. A gazdagép hálózatát és fájlrendszerét egyik változat sem módosítja: ahol a saját névtér hiányzik, ott a hozzá tartozó beállítás is kimarad; a végén összehasonlítás ellenőrzi.
// a nevter.c szándékosan elrontott változatai, lefordítva
let made0 = 0; const maker = box => pairs => { const c = path.join(box, `rossz-${++made0}`, 'nevter.c'); fs.mkdirSync(path.dirname(c)); fs.writeFileSync(c, pairs.reduce((s, [a, b]) => { if (s.split(a).length !== 2) throw new Error('a nevter.c-ben nem egyszer szerepel: ' + a); return s.replace(a, () => b); }, fs.readFileSync(path.join(__dirname, 'nevter.c'), 'utf8'))); return compile(c, c.slice(0, -2)); };
function spaceTest(box, helper) {
  const made = maker(box), own = path.join(__dirname, 'nevter.js'), quietly = { spawn: { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', timeout: 60000 } };
  const refused = (title, r, re) => say(r.code !== 0 && re.test(r.err) && !/IGAZOLVA/.test(r.out), 'névtér: ' + title, r.code === 0 ? 'ELINDULT' : r.err.trim().split('\n')[0].slice(0, 230)), NOT = x => new RegExp('elszigetelés nem igazolt.*' + x), ONLY1 = x => new RegExp('elszigetelés nem igazolt, a próba nem indul el: ' + x + '\\s*$'), FAIL = /zárt környezet nem állítható elő/;
  // saját, útvonallal rendelkező Unix-socket a „gazdagépen": a hálózati névtér ezt magától nem zárná el
  const sock = path.join(box, 'gazda.sock'), server = require('net').createServer().listen(sock), DEAF = ['int t = network();', 'int deaf[2]; MUST(pipe2(deaf, O_CLOEXEC | O_NONBLOCK)); int t = deaf[0];'];
  try {
    if (!fs.existsSync(sock)) throw new Error('a próba-socket nem jött létre'); const good = enter(helper, box, own, [], quietly); say(good.code === 0 && /^IGAZOLVA/.test(good.out), 'névtér: a zárt környezet elkészül, és belülről igazolható', good.out.trim() || good.err.trim());
    refused('hálózati névtér nélkül nem indul', enter(made([['CLONE_NEWNET | ', ''], ['MUST(mount("sysfs",', 'if (0) MUST(mount("sysfs",'], DEAF]), box, own, [], quietly), NOT('a net névtér a gazdagépé'));
    refused('csatolási névtér nélkül nem indul', enter(made([['CLONE_NEWNS | ', ''], ['O_CLOEXEC, 0644); MUST(log); files();', 'O_CLOEXEC, 0644); MUST(log);'], [' lock();\n', '\n']]), box, own, [], quietly), NOT('a mnt névtér a gazdagépé'));
    // ha a csatolási névtér hiányzik, de a lépései megmaradnak, a készítőnek magának kell leállnia, mielőtt a gazdagépen bármit csatolna. A „gazdagép" itt egy eldobható névtér, hogy egy hibás védelem se tehessen kárt
    { const SPARE = ['MUST(stat(MOUNTS, &host)); MUST(unshare(CLONE_NEWNET | CLONE_NEWNS | ', 'MUST(unshare(CLONE_NEWNS)); MUST(mount("none", "/", 0, MS_REC | MS_PRIVATE, 0)); MUST(stat(MOUNTS, &host)); MUST(unshare(CLONE_NEWNET | '], TOUCH = /zárt környezet nem állítható elő: a csatolás a gazdagépet érintené/;
      refused('ha egy csatolás a gazdagépet érintené, nem indul', enter(made([SPARE]), box, own, [], quietly), TOUCH); refused('ha a /proc/sys zárolása a gazdagépet érintené, nem indul', enter(made([SPARE, ['MUST(log); files();', 'MUST(log);']]), box, own, [], quietly), TOUCH); }
    refused('folyamat-névtér nélkül nem indul', enter(made([[' | CLONE_NEWPID', '']]), box, own, [], quietly), process.getuid() ? FAIL : ONLY1('a pid névtér a gazdagépé · a folyamatok névtere nem a készítőé'));      // nem rendszergazdaként a rendszermag ilyenkor már a /proc csatolását sem engedi
    refused('IPC-névtér nélkül nem indul', enter(made([[' | CLONE_NEWIPC', '']]), box, own, [], quietly), ONLY1('a ipc névtér a gazdagépé'));
    refused('tanú-eszköz nélkül nem indul', enter(made([DEAF]), box, own, [], quietly), NOT('más hálózati eszköz')); refused('ha az útvonal nem a tanúhoz vezet, nem indul', enter(made([['MUST(ioctl(s, SIOCADDRT, &d));', '(void)d;']]), box, own, [], quietly), ONLY1('az útvonalak nem mind a tanúhoz vezetnek'));
    refused('ha a rendszergazdai jogok megmaradnak, nem indul', enter(made([['!(KEEP >> i & 1)', '0 && !(KEEP >> i & 1)']]), box, own, [], quietly), ONLY1('(megmaradt jog: \\w+( · )?)+')); refused('ha új jog szerezhető, nem indul', enter(made([['MUST(prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)); ', '']]), box, own, [], quietly), ONLY1('új jog szerezhető'));
    // a szűrő minden sora külön: ha egy kimarad, azt az igazolás a hívás tényleges kipróbálásával veszi észre (zaras-proba.c, „zart")
    const LEAK = x => ONLY1('a tiltott hívások szűrője nem az elvárt: ' + x); refused('szűrő nélkül nem indul', enter(made([[' narrow(); ', ' ']]), box, own, [], quietly), ONLY1('(nincs szűrő a hívásokon · )?a tiltott hívások szűrője nem az elvárt: unix:0 .*'));      // egy konténernek lehet saját szűrője: a puszta megléte nem bizonyít semmit
    ['enter', 'register'].forEach(x => refused(`ha az io_uring_${x} nincs tiltva, nem indul`, enter(made([[`BAN(SYS_io_uring_${x})`, `BAN(0xffff)`]]), box, own, [], quietly), LEAK(`uring-${x}:\\d+`)));
    // ha csak a létrehozása marad nyitva, azt maga a node használni is kezdi (libuv), és a tiltott io_uring_enter miatt leáll, mielőtt az igazolás futna: ezért itt a zárás próbájának kimenete is kell (1 vagy 38: ahol az io_uringot maga a gép tiltja)
    { const h = made([['BAN(SYS_io_uring_setup)', 'BAN(0xffff)']]), r = enter(h, box, own, [], quietly), p = spawnSync(h, [path.join(box, 'setup.txt'), path.join(box, PROBE), 'zart'], { encoding: 'utf8', timeout: 20000 }).stdout.trim(); say(r.code !== 0 && !/IGAZOLVA/.test(r.out) && [0, 1, 38].some(x => p === SHUT.replace('uring-setup:13', 'uring-setup:' + x)), 'névtér: ha az io_uring_setup nincs tiltva, nem indul', `${r.err.trim().split('\n')[0].slice(0, 120)} · a zárás próbája: ${p.split(' ').filter(x => /^uring/.test(x)).join(' ')}`); }
    refused('ha Unix-socket nyitható, nem indul', enter(made([['PASS(AF_INET6)', 'PASS(AF_UNIX)']]), box, own, [], quietly), LEAK('unix:0 unix-dgram:0 unix-seqpacket:0')); refused('ha átirányítható (SOCK_DGRAM) socketpár nyitható, nem indul', enter(made([['PASS(SOCK_STREAM)', 'PASS(SOCK_STREAM), PASS(SOCK_DGRAM)']]), box, own, [], quietly), LEAK('par-dgram:0'));
    refused('ha bármely család nyitható socketpárként, nem indul', enter(made([['NEED(AF_UNIX)', 'PASS(AF_UNIX)'], ['LOAD(args[1]), BPF_STMT(BPF_ALU | BPF_AND | BPF_K, 15), PASS(SOCK_STREAM), PASS(SOCK_SEQPACKET), DENY', 'RET(SECCOMP_RET_ALLOW)']]), box, own, [], quietly), LEAK('par-dgram:0 par-raw:0 par-63:\\d+'));
    if (process.arch === 'x64') refused('ha a 32 bites hívásrend használható, nem indul', enter(made([['RET(SECCOMP_RET_KILL_PROCESS)', 'RET(SECCOMP_RET_ALLOW)']]), box, own, [], quietly), LEAK('int80:\\d+'));
    refused('ha a hálózat beállításai bentről írhatók, nem indul', enter(made([[' lock();\n', '\n']]), box, own, [], quietly), ONLY1('a hálózat beállításai írhatók')); refused('más saját címmel nem indul', enter(made([['"tanu0", 0, "10.77.0.2"', '"tanu0", 0, "10.77.0.3"']]), box, own, [], quietly), ONLY1('a tanú-eszköz címe más: 10\\.77\\.0\\.3'));
    refused('más számú IGMP-ismétléssel nem indul', enter(made([['lock();\n', 'put("/proc/sys/net/ipv4/igmp_qrv", "3"); lock();\n']]), box, own, [], quietly), ONLY1('az IGMP-ismétlések száma más')); const bare = fs.mkdtempSync(path.join(box, 'ures-')); refused('ha a zárás próbája hiányzik, nem indul', enter(helper, bare, own, [], quietly), LEAK('a próbája nem futott le: ENOENT'));
    // a kimenet: a hálózati és a még bárhová irányítható Unix-socket sem örökölhető
    ['inet', 'unix'].forEach(x => { const r = spawnSync(path.join(box, PROBE), ['kimenet', x, helper, path.join(box, 'kimenet.txt'), '/bin/echo', 'x'], { encoding: 'utf8', timeout: 20000 }); say(r.status === 97 && /a kimenet hálózati vagy nem összekapcsolt socket/.test(r.stderr), `névtér: nyitott ${x === 'inet' ? 'hálózati ' : 'Unix-'}sockettel mint kimenettel nem indul`, r.stderr.trim().slice(0, 160) || 'ELINDULT'); });
    refused('a gazdagép névkiszolgálójával nem indul', enter(made([['replace("/etc/resolv.conf"', 'if (0) replace("/etc/resolv.conf"']]), box, own, [], quietly), ONLY1('a névfeloldás beállítása a gazdagépé')); refused('más, el nem érhető névkiszolgálóval sem', enter(made([['"nameserver 192.0.2.53\\n', '"nameserver 192.0.2.54\\n']]), box, own, [], quietly), ONLY1('a névfeloldás beállítása a gazdagépé'));
    refused('ha a gazdagép /run mappája látszik, nem indul', enter(made([['MUST(mount("hf-nevter", "/run", "tmpfs"', 'mkdir("/run", 0755); if (0) MUST(mount("hf-nevter", "/run", "tmpfs"'], ['MUST(mkdir("/run/hf-nevter", 0755));', 'return;']]), box, own, [], quietly), NOT('a /run a gazdagépé'));
    refused('ha a gazdagép Unix-socketje elérhető, nem indul', enter(made([['for (int i = 0; i < nsocks; i++)', 'for (int i = 0; i < 0; i++)']]), box, own, [], quietly), ONLY1('a gazdagép Unix-socketje elérhető: .*gazda\\.sock.*'));
    refused('örökölt hálózati leíróval nem indul', enter(made([['syscall(SYS_close_range, 3U, ~0U, 0U)', 'socket(AF_INET, SOCK_DGRAM, 0)']]), box, own, [], quietly), ONLY1('örökölt socket maradt nyitva'));
    refused('néma tanúval nem indul', enter(made([['int log = open(logfile,', 'int log = open("/dev/null",']]), box, own, [], quietly), NOT('a tanú nem kapta meg a jelet'));
    refused('ha a tanú-eszköz nem hozható létre, a parancs el sem indul', enter(made([['"/dev/net/tun"', '"/dev/net/nincs-ilyen"']]), box, own, [], quietly), FAIL); refused('ha a névtér nem hozható létre, a parancs el sem indul', enter(made([['MUST(unshare(CLONE_NEWNET | CLONE_NEWNS | CLONE_NEWPID | CLONE_NEWIPC));', 'errno = EPERM; MUST(-1);']]), box, own, [], quietly), FAIL);
    const fake = path.join(box, 'alkeszito.c'); fs.writeFileSync(fake, '#include <unistd.h>\nint main(int c, char **v) { (void)c; execvp(v[2], v + 2); return 97; }\n'); refused('álkészítővel, amely csak elindítja a parancsot, nem indul', enter(compile(fake, path.join(box, 'alkeszito')), box, own, [], quietly), NOT('a net névtér a gazdagépé')); refused('hiányzó készítővel nem indul', enter(path.join(box, 'nincs-ilyen'), box, own, [], quietly), /ENOENT/);
    // ugyanez a teljes próbával: hibával áll le, és egyetlen ellenőrzést sem jelent késznek
    const whole = (title, env, re) => { const r = spawnSync(process.execPath, [__filename, 'mentés'], { env: Object.assign({}, process.env, env), encoding: 'utf8', timeout: 60000 }); say(r.status > 0 && re.test(r.stderr) && !/[✔✗]|ellenőrzés ·/.test(r.stdout), 'névtér: a teljes próba ' + title, r.status === 0 ? 'ELINDULT' : r.stderr.trim().split('\n')[0].slice(0, 200)); };
    const cc = (name, a, b) => { const f = path.join(box, name); fs.writeFileSync(f, `#!/bin/sh\nfor x do case "$x" in *nevter.c) sed 's#${a}#${b}#' "$x" > ${box}/${name}.c; x=${box}/${name}.c;; esac; set -- "$@" "$x"; shift; done\nexec ${process.env.CC || 'cc'} "$@"\n`, { mode: 0o755 }); return f; };
    whole('C-fordító nélkül leáll', { CC: '/nincs/ilyen' }, /nem fordítható le/); whole('a belső ágra csalva, névtér nélkül leáll', { HF_NEVTER: JSON.stringify({ log: '/dev/null', box, host: {}, ports: [], unix: [] }) }, /elszigetelés nem igazolt/);
    whole('leáll, ha a névtér nem készül el', { CC: cc('cc-nincs', '/dev/net/tun', '/dev/net/nincs-ilyen') }, FAIL); whole('leáll, ha a névtér belülről nem igazolható', { CC: cc('cc-jog', 'if (!(KEEP >> i \\& 1)', 'if (0 \\&\\& !(KEEP >> i \\& 1)') }, /elszigetelés nem igazolt/);
  } finally { server.close(); }
}

// egy parancs a kész névtérben (vagy helper nélkül kívül), bevárva → { code, out, log: a tanú sorai }
const launch = (cmd, args) => new Promise((z, no) => { const c = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'inherit'] }); let out = ''; const late = setTimeout(() => c.kill('SIGKILL'), 45000); c.stdout.on('data', x => { out += x; }); c.on('error', no); c.on('close', code => { clearTimeout(late); z({ code, out: out.trim() }); }); });
const boxed = async (box, helper, args) => { const log = path.join(fs.mkdtempSync(path.join(box, 'futas-')), 'tanu.txt'), r = await launch(helper, [log, path.join(box, PROBE), ...args]); return Object.assign(r, { log: fs.existsSync(log) ? witnessed(log) : [] }); };

// ── A később létrejövő Unix-socket és az io_uring ── a gazdagépen a bent futó kliens jelzése UTÁN jönnek létre a socketek, tehát biztosan a készítő felmérése után; az egyik olyan úton, ahol előtte egy már letakart állt.
// Mindkét tiltásnak van kontrollja: ugyanez a próba a tiltás nélkül eléri a gazdagépet. Ha a kontroll nem sikerül (például mert a gép az io_uringot eleve tiltja), a tiltás nincs igazolva, és ezt a próba NEM ELLENŐRIZVE sorban írja ki.
const OPEN = [['PASS(AF_INET6)', 'PASS(AF_UNIX)'], ['PASS(SOCK_STREAM)', 'PASS(SOCK_STREAM), PASS(SOCK_DGRAM)'], ['BAN(SYS_io_uring_setup), BAN(SYS_io_uring_enter), BAN(SYS_io_uring_register)', 'BAN(0xffff)']];
// free: a tiltás nélküli, shut: a tiltott futás szavai, hit: a tiltott futásban a gazdagéphez érkezett kapcsolat → 'igazolt' | 'hiba: …' | 'nem ellenőrizhető: …'
function uringVerdict(free, shut, hit) {
  const K = ['uring-setup', 'uring-enter', 'uring-register'], off = K.filter(k => free[k] === undefined || [1, 13, 38].includes(free[k])); if (off.length || free['uring-setup'] !== 0) return 'nem ellenőrizhető: tiltás nélkül sem használható ezen a gépen (' + K.map(k => `${k}:${free[k]}`).join(' ') + ')';
  const wrong = K.filter(k => shut[k] !== 13); return wrong.length || hit ? `hiba: ${wrong.map(k => `${k}:${shut[k]}`).join(' ')}${hit ? ` · ${hit} kapcsolat a gazdagépen` : ''}` : 'igazolt';
}
async function closedTest(box, helper) {
  const made = maker(box), words = s => Object.fromEntries(s.split(' ').map(x => x.split(':')).map(([k, v]) => [k, Number(v)]));
  const late = async h => { const dir = fs.mkdtempSync(path.join(box, 'unix-')), host = launch(path.join(box, PROBE), ['gazda', dir]); for (let i = 0; i < 500 && !fs.existsSync(path.join(dir, 'var')); i++) await new Promise(z => setTimeout(z, 10)); const c = await boxed(box, h, ['kliens', dir]), g = await host; if (c.code !== 0 || g.code !== 0) throw new Error(`a Unix-socket próbája nem ért végig: ${c.out} · ${g.out}`); return { way: words(c.out), got: words(g.out), raw: c.out, log: c.log }; };
  // noRing: csak az io_uring tiltása hiányzik; denied: mint egy olyan gép, amely az io_uringot maga tiltja (EPERM), például egy szokásos konténer
  const DENIED = ['#define BAN(nr) BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, nr, 0, 1), DENY', '#define BAN(nr) BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, nr, 0, 1), RET(SECCOMP_RET_ERRNO | EPERM)'], noRing = made([OPEN[2]]), denied = made([DENIED]);
  const [shut, open, ring, a, b, c] = await Promise.all([late(helper), late(made(OPEN)), late(noRing), boxed(box, helper, ['zart']), boxed(box, noRing, ['zart']), boxed(box, denied, ['zart'])]), W = ['regi', 'uj'], ways = ['connect', 'connect-seqpacket', 'sendto', 'par-sendto', 'par-connect', 'uring-connect'], tied = ['par-stream-connect', 'arva-par-connect', 'par-seqpacket-connect'];
  const all = (r, list, f) => W.every(w => r.way[w + '/latszik'] === 0 && list.every(k => f(r.way[`${w}/${k}`]))), none = r => r.got.kapcsolat === 0 && r.got['üzenet'] === 0, sum = r => `kapcsolat: ${r.got.kapcsolat}, üzenet: ${r.got['üzenet']}`;
  const real = open.way['uj/uring-connect'] === 0, usual = ways.slice(0, 5); say(all(open, usual, x => x === 0) && open.got.kapcsolat === (real ? 6 : 4) && open.got['üzenet'] === 6, 'Unix-socket: tiltás nélkül az indulás után létrejött gazdagépi socket valóban elérhető (kontroll)', `a gazdagépre érkezett: ${sum(open)}`);
  say(all(shut, ways, x => x === 13) && all(shut, tied, x => x === 106) && none(shut) && !shut.log.length, 'Unix-socket: az indulás után létrejött gazdagépi socket a névtérből nem érhető el, a letakart helyén újra létrehozott sem', `${(ways.length + tied.length) * 2} kísérlet, a gazdagépre érkezett: ${sum(shut)}${none(shut) ? '' : ' · ' + shut.raw}`);
  const verdict = uringVerdict(words(b.out), words(a.out), shut.got.kapcsolat), proven = verdict === 'igazolt' && real && W.every(w => ring.way[w + '/uring-connect'] === 0) && ring.got.kapcsolat === 2;
  if (/^nem ellenőrizhető/.test(verdict) || !real) unsure('az io_uring tiltása', verdict === 'igazolt' ? 'a gyűrű létrejön, de ezen a rendszermagon nem nyitható rajta socket, ezért a kontroll hiányzik' : verdict); else say(proven, 'io_uring: egyik hívása sem használható; tiltás nélkül megkerülné a socketszűrőt, és elérné a gazdagépet', `${verdict} · tiltás nélkül ${W.map(w => `${w}/uring-connect:${ring.way[w + '/uring-connect']}`).join(' ')}, a gazdagépre érkezett: ${sum(ring)} · tiltással ${a.out.split(' ').filter(x => /^uring/.test(x)).join(' ')}`);
  const no = uringVerdict(words(c.out), words(a.out), 0), old = uringVerdict({}, words(a.out), 0), works = { 'uring-setup': 0, 'uring-enter': 9, 'uring-register': 22 }, bad = uringVerdict(works, works, 0), hole = uringVerdict(works, words(a.out), 1); say([no, old].every(x => /^nem ellenőrizhető/.test(x)) && [bad, hole].every(x => /^hiba/.test(x)), 'io_uring: ha a gép eleve tiltja, az nem számít sikeres ellenőrzésnek', no);
}

// ── IGMP ── az egyetlen megengedett kimenő csomag (igmp.js). Szerkesztett csomagokkal: egy valódi be- és kilépésből kiindulva minden mező egyenként elrontva, újraszámolt ellenőrzőösszeggel
function igmpTest({ parse, judge, sum }, say) {
  const JOIN = '46c00028000040000102f9aa0a4d0002e0000016940400002200f9020000000104000000e00000fb', LEAVE = '46c00028000040000102f9aa0a4d0002e0000016940400002200fa020000000103000000e00000fb', hex = s => Buffer.from(s, 'hex');
  // h: az IP-fejléc, g: az IGMP-rész módosítása; raw: az ellenőrzőösszeg maradjon rossz
  const made = (from, h, g, raw) => { const b = hex(from); let head = Buffer.from(b.subarray(0, 24)), body = Buffer.from(b.subarray(24)); body = g && g(body) || body; head.writeUInt16BE(24 + body.length, 2); head = h && h(head) || head; if (!raw) { head.writeUInt16BE(0, 10); head.writeUInt16BE(sum(head), 10); body.writeUInt16BE(0, 2); body.writeUInt16BE(sum(body), 2); } return Buffer.concat([head, body]).toString('hex'); };
  const row = more => ({ ms: 1, proto: 'IGMP', to: '224.0.0.22:0', size: 40, more: 'nyers=' + more }), set = (i, ...v) => b => { Buffer.from(v).copy(b, i); }, add = (x, n) => b => { const c = Buffer.concat([b, hex(x)]); if (n) c.writeUInt16BE(n, 6); return c; }, REC = '04000000e00000fb';
  const fail = (title, list, re, n = 1) => { const r = judge(list, n); say(r.bad.length > 0 && re.test(r.bad.join(' | ')), 'IGMP: ' + title + ' hiba', r.bad.join(' | ') || 'NEM JELEZTE'); }, one = (title, h, g, re, raw) => { const x = made(JOIN, h, g, raw), p = parse(x).bad; say(p.length === 1 && re.test(p[0]) && judge([row(x)], 1).bad.length === 1 && judge([row(JOIN), row(x), row(LEAVE)], 1).bad.length === 1, 'IGMP: ' + title + ' hiba', p.join(' | ') || 'NEM JELEZTE'); };
  const good = [[], [JOIN], [JOIN, JOIN, LEAVE, LEAVE], [JOIN, LEAVE, LEAVE]].map(x => judge(x.map(row), 1)), two = judge([JOIN, JOIN, LEAVE, LEAVE, JOIN, JOIN, LEAVE, LEAVE].map(row), 2); say(good.every(x => !x.bad.length) && !two.bad.length && two.joins === 4 && two.leaves === 4 && good[2].joins === 2 && good[2].leaves === 2 && made(JOIN) === JOIN && made(LEAVE) === LEAVE && good[0].text === 'semmi' && /^IGMP 224\.0\.0\.251: 2 belépés, 2 kilépés/.test(good[2].text), 'IGMP: a szabályos be- és kilépés, kétszer küldve, rendben van', good[2].text);
  // csoportrekordok
  one('további csoportrekord ugyanarra a csoportra', null, add(REC, 2), /^2 csoportrekord egy helyett$/); { const x = made(JOIN, null, add('04000000ef4d0001', 2)), p = parse(x); say(p.records.length === 2 && p.records[1].group === '239.77.0.1' && p.bad.join() === '2 csoportrekord egy helyett,idegen csoport: 239.77.0.1' && judge([row(x)], 1).bad.length === 1, 'IGMP: a második rekordba rejtett idegen csoport hiba', p.bad.join(' | ')); }
  one('rekord nélküli jelentés', null, b => { b.writeUInt16BE(0, 6); return Buffer.concat([b.subarray(0, 8)]); }, /^0 csoportrekord egy helyett$/); one('a számlálóban nem szereplő rekord', null, add(REC), /^adat a rekordok után$/); one('két bájt a rekord után', null, add('0001'), /^adat a rekordok után$/);
  fail('több rekordot ígérő, csonka lista', [row(made(JOIN, null, b => { b.writeUInt16BE(3, 6); }))], /csonka rekordlista: 3 rekordot ígér, 1 van benne/); fail('a forráslistája túlnyúlik a csomagon', [row(made(JOIN, null, set(11, 9)))], /csonka csoportrekord/); fail('a kiegészítő adata túlnyúlik a csomagon', [row(made(JOIN, null, set(9, 1)))], /csonka csoportrekord/);
  one('idegen csoport', null, set(12, 239, 77, 0, 1), /^idegen csoport: 239\.77\.0\.1$/); one('a csoport szomszédja', null, set(15, 252), /^idegen csoport: 224\.0\.0\.252$/); [1, 2, 5, 6, 7, 0].forEach(t => one(`${t}-es fajtájú rekord`, null, set(8, t), new RegExp('^a rekord fajtája nem be- vagy kilépés: ' + t + ({ 1: ' \\(MODE_IS_INCLUDE\\)', 2: ' \\(MODE_IS_EXCLUDE\\)', 5: ' \\(ALLOW_NEW_SOURCES\\)', 6: ' \\(BLOCK_OLD_SOURCES\\)' }[t] || '') + '$')));
  one('forráslista a rekordban', null, b => { b.writeUInt16BE(1, 10); return Buffer.concat([b, hex('c0000207')]); }, /^forráslista a rekordban: 192\.0\.2\.7$/); one('kiegészítő adat a rekordban', null, b => { b[9] = 1; return Buffer.concat([b, hex('41424344')]); }, /^kiegészítő adat a rekordban$/);
  // üzenettípus
  [[0x11, 'kérdés'], [0x12, 'IGMPv1-jelentés'], [0x16, 'IGMPv2-jelentés'], [0x17, 'IGMPv2-kilépés'], [0x23, '']].forEach(([t, name]) => one(`0x${t.toString(16)} típusú üzenet`, null, set(0, t), new RegExp(`^nem IGMPv3-jelentés: 0x${t.toString(16)}${name && ' \\(' + name + '\\)'}, csoport `))); one('adat az első fenntartott mezőben', null, set(1, 7), /^adat a fenntartott mezőben$/); one('adat a második fenntartott mezőben', null, set(5, 7), /^adat a fenntartott mezőben$/);
  // címek és IP-fejléc
  one('rossz forráscím', set(12, 10, 77, 0, 3), null, /^idegen forráscím: 10\.77\.0\.3$/); one('a 0.0.0.0 forráscím', set(12, 0, 0, 0, 0), null, /^idegen forráscím: 0\.0\.0\.0$/); one('rossz célcím', set(16, 224, 0, 0, 1), null, /^idegen cél: 224\.0\.0\.1$/); one('nagyobb TTL', set(8, 2), null, /TTL 2/); one('más protokoll', set(9, 17), null, /^nem IGMP: 17$/);
  one('más IP-beállítás', set(20, 1, 1, 1, 1), null, /Router Alert/); one('más TOS', set(1, 0), null, /szokatlan IP-fejléc/); one('kitöltött azonosító', set(4, 1), null, /szokatlan IP-fejléc/); one('darabolt csomag', set(6, 0x20), null, /szokatlan IP-fejléc/); one('hamis hossz', set(3, 41), null, /^a hossza nem az/); one('hibás IP-ellenőrzőösszeg', set(10, 1), null, /^hibás IP-ellenőrzőösszeg$/, true); one('hibás IGMP-ellenőrzőösszeg', null, set(2, 1), /^hibás IGMP-ellenőrzőösszeg$/, true);
  { const b = hex(JOIN), x = Buffer.concat([b.subarray(0, 20), b.subarray(24)]); x[0] = 0x45; x.writeUInt16BE(36, 2); x.writeUInt16BE(0, 10); x.writeUInt16BE(sum(x.subarray(0, 20)), 10); const p = parse(x.toString('hex')); say(p.bad.join() === 'az IP-beállítása nem a Router Alert', 'IGMP: a beállítás nélküli IP-fejléc hiba', p.bad.join(' | ') || 'NEM JELEZTE'); }
  [['csonka csomag', JOIN.slice(0, 40)], ['éppen egy bájttal rövid', JOIN.slice(0, 62)], ['IPv6-nak jelölt csomag', '66' + JOIN.slice(2)], ['hibás fejléchossz', '44' + JOIN.slice(2)], ['nyers csomag nélküli sor', ''], ['nem tizenhatos számrendszerű sor', 'zz'], ['félbevágott bájt', JOIN.slice(0, 79)]].forEach(([t, x]) => { const p = parse(x); say(p.bad.length === 1 && /^(csonka vagy nem IPv4-csomag|nincs nyers csomag)$/.test(p.bad[0]) && judge([row(x)], 1).bad.length === 1, `IGMP: ${t} hiba`, p.bad.join(' | ') || 'NEM JELEZTE'); });
  // a csomag minden bitje számít: egyenként átfordítva hiba; újraszámolt ellenőrzőösszeggel is, magának az ellenőrzőösszegnek a négy bájtját kivéve
  { const flip = (x, i) => { const b = hex(x); b[i >> 3] ^= 128 >> (i & 7); return b.toString('hex'); }, fix = x => { const b = hex(x), h = b.subarray(0, 24), g = b.subarray(24); h.writeUInt16BE(0, 10); h.writeUInt16BE(sum(h), 10); g.writeUInt16BE(0, 2); g.writeUInt16BE(sum(g), 2); return b.toString('hex'); }, bits = [...Array(320).keys()], free = bits.filter(i => ![10, 11, 26, 27].includes(i >> 3));
    const through = [JOIN, LEAVE].flatMap(x => bits.filter(i => !parse(flip(x, i)).bad.length).concat(free.filter(i => !parse(fix(flip(x, i))).bad.length))); say(hex(JOIN).length * 8 === bits.length && !through.length, 'IGMP: a csomag bármelyik bitje átfordítva hiba, újraszámolt ellenőrzőösszeggel is', through.length ? 'ÁTMENT: ' + through.join(', ') : `${2 * (bits.length + free.length)} elrontott csomag`); }
  // mennyiség és sorrend; a tanú más sorai
  fail('egy használatnál a harmadik belépés', [JOIN, JOIN, JOIN].map(row), /^IGMP · túl sok belépés: 3, legfeljebb 2 lehet \(1 WebRTC-használat\)$/); fail('egy használatnál a harmadik kilépés', [JOIN, LEAVE, LEAVE, LEAVE].map(row), /^IGMP · túl sok kilépés: 3, legfeljebb 2 lehet \(1 WebRTC-használat\)$/); fail('két használatnál az ötödik belépés', Array(5).fill(JOIN).map(row), /túl sok belépés: 5, legfeljebb 4/, 2);
  fail('WebRTC nélkül egyetlen belépés is', [row(JOIN)], /túl sok belépés: 1, legfeljebb 0/, 0); fail('kilépés belépés nélkül', [LEAVE, JOIN].map(row), /^IGMP · kilépés belépés nélkül$/); fail('ugyanide küldött UDP', [row(JOIN), { proto: 'UDP', to: '224.0.0.251:5353', size: 60, more: 'név=x.local' }], /^UDP 224\.0\.0\.251:5353 név=x\.local$/); fail('IPv6-csomag', [{ proto: 'IPv6', to: '-', size: 76, more: '' }], /^IPv6 -$/);
  fail('a tanú nyers csomag nélküli IGMP-sora', [{ proto: 'IGMP', to: '224.0.0.22:0', size: 40, more: '' }], /^IGMP · nincs nyers csomag$/); { const x = { proto: 'TCP', to: '192.0.2.1:80', size: 60, more: '' }, r = judge([x, x, row(JOIN)], 1); say(r.bad.join() === '2× TCP 192.0.2.1:80' && r.joins === 1, 'IGMP: az azonos hibák összeszámolva', r.bad.join()); }
}
// ugyanez a rendszermag valódi csomagjaival: egy jogosulatlan program más módon lép be, illetve a névtér van másként beállítva
async function packetTest(box, helper) {
  const made = maker(box), V2 = made([['lock();\n', 'put("/proc/sys/net/ipv4/conf/all/force_igmp_version", "2"); lock();\n']]), SRC = made([['"tanu0", 0, "10.77.0.2"', '"tanu0", 0, "10.77.0.3"']]);
  const C = [['szabályos be- és kilépés', helper, 'egy', 1, null], ['ugyanaz, ha nem volt WebRTC', helper, 'egy', 0, /túl sok belépés: 2, legfeljebb 0.*túl sok kilépés: 2, legfeljebb 0/], ['egyszerre két csoport, közös csomagban', helper, 'ket', 1, /2 csoportrekord egy helyett, idegen csoport: 239\.77\.0\.1/], ['másik csoport', helper, 'mas', 1, /idegen csoport: 239\.77\.0\.1/], ['belépés egyetlen forrásra', helper, 'forras', 1, /forráslista a rekordban: 192\.0\.2\.7/],
    ['két be- és kilépés egy használatra', helper, 'sok', 1, /túl sok belépés: 4, legfeljebb 2.*túl sok kilépés: 4, legfeljebb 2/], ['IGMPv2-re állított gép', V2, 'egy', 1, /nem IGMPv3-jelentés: 0x16/], ['más saját cím', SRC, 'egy', 1, /idegen forráscím: 10\.77\.0\.3/]];
  (await Promise.all(C.map(c => boxed(box, c[1], ['igmp', c[2]])))).forEach((r, i) => { const [title, , , n, re] = C[i], j = igmp.judge(r.log, n), told = j.bad.join(' | '); say(r.code === 0 && r.log.length > 0 && (re ? re.test(told) : !j.bad.length && j.joins === 2 && j.leaves === 2), `IGMP, valódi csomaggal: ${title}${re ? ' hiba' : ' rendben'}`, `${r.log.length} csomag · ${told || j.text}`); });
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

async function main(out, witness) {
  const t = Date.now(), SEAL = ['elszigetelés', 'névfeloldás', 'IPv6'].some(part), change = (st, files) => Object.assign({}, out, { [st]: Object.assign({}, out[st], files) });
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
  // először, egyedül azok a böngészők, amelyeknek a csomagjait a tanúnál szét kell választani; utána, egyszerre az összes többi, mind lezárva
  if (part('megfigyelő')) await watchTest(witness); const rec = SEAL && await record(witness), from = await witness.mark();
  // az esetek nagy része várakozás (türelmi idő), ezért hat fut egyszerre
  const browser = await chromium.launch({ args: CUT }), todo = cases.filter(c => part(c[0])), worker = async () => { while (todo.length) await run(browser, ...todo.shift()); }, own = async () => { if (part('azonosító')) await nameTest(browser, out); if (part('mentés')) saveTest(); if (SEAL) await sealTest(rec, meres.network, say, witness.box); };
  await Promise.all([worker(), worker(), worker(), worker(), (part('emberzár') ? lockTest(out) : Promise.resolve()).then(worker), own().then(worker)]); await browser.close();
  if (!ran && !part('névtér') && !part('IGMP')) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  // a rendszermag mérlege: mit küldtek az oldalakat nyitogató böngészők együtt a gépen kívülre, és látott-e a tanú mindent. A mérő minden esete pontosan egy valódi WebRTC-próbával indul (reach), ezért a csoportbejelentésből esetenként négy csomag fér bele; mérős eset nélkül semmi
  const rtc = cases.filter(c => part(c[0])).length; if (rtc) await new Promise(z => setTimeout(z, TAIL)); const sent = igmp.judge(witness.between(from, await witness.mark()), rtc), b = await witness.balance();
  say(!sent.bad.length, `névtér: az oldalakat nyitogató böngészők ${rtc ? 'a WebRTC-próbák szabályos csoportbejelentésén kívül ' : ''}egyetlen csomagot sem küldtek a gépen kívülre`, sent.bad.join(' | ') || (rtc ? `${sent.text}, ${rtc} WebRTC-próba` : sent.text));
  say(b.lost === 0 && b.sent === b.seen, 'névtér: a tanú minden kimenő csomagot látott', `a rendszermag számlálója: ${b.sent}, a tanú naplója: ${b.seen}, elveszett: ${b.lost}`); if (SEAL) unsure('a valódi IPv6', `a névtérben nincs IPv6 (${witness.v6}); a zöld „IPv6-vizsgálat" sorok utánzott gépről szólnak`);
  return Math.round((Date.now() - t) / 1000);
}

// kívül: a zárt környezet elkészítése és igazolása, a próba anyaga, majd minden más bent. Bármelyik hibája kivétel, tehát piros kilépés
// a gazdagép csatolásai, hálózati eszközei, útvonalai és IGMP-beállítása, soronként
const hostState = () => { const f = x => fs.readFileSync(x, 'utf8').trim().split('\n'); return f('/proc/self/mountinfo').concat(fs.readdirSync('/sys/class/net').map(x => 'eszköz: ' + x), f('/proc/net/route').map(x => 'útvonal: ' + x), 'igmp_qrv: ' + f('/proc/sys/net/ipv4/igmp_qrv')); };
async function outside() {
  const box = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-proba-')), t = Date.now();
  try {
    const helper = build(box), first = enter(helper, box, path.join(__dirname, 'nevter.js')); if (first.code !== 0) throw new Error('a zárt névtér nem igazolt (kilépés: ' + first.code + '), a próba nem indul el');
    const before = hostState(); if (part('névtér')) { spaceTest(box, helper); await closedTest(box, helper); } if (part('IGMP')) { igmpTest(igmp, say); await packetTest(box, helper); }
    if (part('névtér') || part('IGMP')) { const after = hostState(), diff = after.filter(x => !before.includes(x)).map(x => '+ ' + x).concat(before.filter(x => !after.includes(x)).map(x => '- ' + x)); say(!diff.length, 'névtér: a hibás készítők a gazdagép csatolásait és hálózatát nem változtatták meg', diff.join(' | ') || `${before.length} sor azonos`); } const file = path.join(box, 'anyag.bin'), result = path.join(box, 'eredmeny.json'); fs.writeFileSync(file, v8.serialize(states().out));
    const r = enter(helper, box, __filename, process.argv.slice(2), { env: { HF_ANYAG: file, HF_EREDMENY: result } }); let got; try { got = JSON.parse(fs.readFileSync(result, 'utf8')); } catch (e) { throw new Error(`a zárt névtérben futó rész nem ért végig (kilépés: ${r.code})`); }
    bad += got.bad; ran += got.ran; unproven.push(...got.unproven); if (r.code !== (got.bad ? 1 : 0)) throw new Error('a zárt névtérben futó rész hibával lépett ki: ' + r.code);
    console.log(`${process.argv[2] ? `Csak egy rész futott (${process.argv[2]}) · ` : ''}${ran} ellenőrzés · ${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'}${unproven.length ? ` · nem ellenőrizve: ${unproven.join(', ')}` : ''} · ${Math.round((Date.now() - t) / 1000)} mp`); return bad ? 1 : 0;
  } finally { fs.rmSync(box, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }
}
module.exports = { record, sealTest, watcher, igmpTest };
if (require.main === module) (async () => {
  if (!inside()) return await outside();
  const witness = await prove(), old = v8.deserialize(fs.readFileSync(process.env.HF_ANYAG)), out = Object.fromEntries(Object.keys(old).map(k => [k, Object.fromEntries(Object.keys(old[k]).map(f => [f, Buffer.from(old[k][f])]))]));
  await main(out, witness); fs.writeFileSync(process.env.HF_EREDMENY, JSON.stringify({ ran, bad, unproven })); return bad ? 1 : 0;
})().then(code => process.exit(code), e => { console.error(e); process.exit(3); });
