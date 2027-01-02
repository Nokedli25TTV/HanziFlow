#!/usr/bin/env node
// A gyorstár-próba saját próbája, zárt hálózaton: node kiadas/gyorstar/proba.js   (kb. három perc; egy része: … proba.js névtér | megfigyelő | azonosító | elszigetelés | névfeloldás | IPv6 | mentés | emberzár | mérő | látogató; a playwright a tests/ mappából vagy a NODE_PATH-ból jön)
// Minden böngésző zárt hálózati névtérben fut (nevter.c, nevter.js): a zárást a rendszermag adja. Ha a névtér nem készül el, vagy belülről nem igazolható, a próba hibával leáll, böngésző nélkül; olyan ág, amely nélküle futna tovább, nincs.
// A névtéren kívül csak a próba anyagának elkészítése fut (keszit.js: git-műveletek, böngésző nélkül), és a névtér szándékosan hibás készítőinek kipróbálása: ezeknél az igazolásnak meg kell tagadnia az indulást.
// 1. Emberzár: hétköznapi böngészőben egyik oldalon sem fut semmi, és a közös webcím tárolója betűre változatlan marad. Zár nélkül ugyanez a próba elbukik.
// 2. Az adatfájlok azonosítója: a mérő ugyanazt a nevet képezi, mint a recept, kötőjeles fájlnévre is; valódi lapon kipróbálva.
// 3. Elszigetelés: a mérő kapcsolóival a böngésző sehová nem jut ki, és a hálózati napló a szándékos réseket megmutatja. Három egymástól független forrást vetünk össze: a Chromium naplóját, a böngésző libc-hívásait (utanzat.c, csak ahol IPv6-os
//    gépet vagy névfeloldást utánzunk) és a rendszermag tanúját, amely minden, a gépen kívülre szánt csomagot lát (nevter.c). A megfigyelőt külön C-próba vizsgálja (megfigyelo-proba.c). A mérő feltételeinek gépi elrontása: visszarontas.js.
// 4. Mentett haladás: a próbamentés minden egyes értékét egyenként elrontjuk és töröljük, a mérőnek mindet jeleznie kell; böngészőben, az app által elrontott értékkel is.
// 5. A mérő szándékos hibákon: a jó váltást elfogadja, minden rosszat jelez. A GitHub Pagest és a gyorstárat itt utánozzuk, ezért ez a VALÓDI próbát nem váltja ki.
const fs = require('fs'), os = require('os'), path = require('path'), v8 = require('v8'), { spawn, spawnSync } = require('child_process'), { compile, enter, inside, prove } = require('./nevter'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('../../tests/node_modules/playwright'); } })();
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
const HOME = 'https://localhost:59998/proba/', AWAY = 'https://tesztoldal.example:59998/proba/', TO53 = '192.0.2.53:53', IGMP = x => x.proto === 'IGMP' && x.to === '224.0.0.22:0' && x.more === 'csoport=224.0.0.251';
const row = x => `${x.proto} ${x.to}${x.more ? ' ' + x.more : ''}`, tally = list => { const n = new Map(); list.forEach(x => n.set(row(x), (n.get(row(x)) || 0) + 1)); return [...n].map(([k, v]) => `${v}× ${k}`).join(', ') || 'semmi'; };
// A böngészők felvétele: { név: { home, text: a hálózati naplója, calls: a megfigyelőé, hit }, tun: { szakasz: a tanú sorai } }. A kiértékelés (sealTest) ettől külön áll, ezért a visszarontas.js ugyanezt a felvételt elrontott mérővel is végigviheti.
async function record(witness) {
  const t = { urls: ['https://127.0.0.1:59999/', 'https://[::1]:59999/', 'https://kulso.example:59999/'], ice: ['stun:127.0.0.1:59994', 'turn:127.0.0.1:59992?transport=tcp'] }, near = { urls: t.urls.slice(0, 2), ice: t.ice }, idle = { urls: [], ice: [] };
  // valóban külső célok, böngészőnként mások; a tanú ezekről ismeri fel, melyik böngésző csomagja
  const far = n => ({ urls: [`https://192.0.2.${n}/`, `https://kulso-${n}.example/`], ice: [`stun:192.0.2.${n}:3478`, `stun:kulso-${n}.example:3478`, `turn:192.0.2.${n}:3478?transport=tcp`] });
  const dir = fs.mkdtempSync(path.join(witness.box, 'zar-')), lib = compile(path.join(__dirname, 'utanzat.c'), path.join(dir, 'utanzat.so'), '-shared', '-fPIC', '-ldl', '-lresolv'), rec = { tun: {} }; let count = 0;
  try {
    // egy valódi böngésző a megadott kapcsolókkal. net: a gép utánzása és a megfigyelő (utanzat.c); nélküle a böngésző érintetlen, és csak a rendszermag tanúja figyeli
    const look = async (args, targets, urls, { home = HOME, cut, net } = {}) => {
      const at = path.join(dir, String(count++)), log = at + '.json', list = at + '.hivas'; if (net) fs.writeFileSync(list, '');
      const ctx = await chromium.launchPersistentContext(at, { env: net ? Object.assign({}, process.env, { LD_PRELOAD: lib, HF_HIVASOK: list }, net) : process.env, args: args.concat('--log-net-log=' + log) }), p = ctx.pages()[0];
      for (const u of urls) { if (typeof u === 'string') await p.goto(u).catch(() => {}); else await u(p); await p.waitForTimeout(200); }
      if (targets) await p.goto('about:blank').catch(() => p.goto('about:blank')); const hit = targets ? await p.evaluate(reach, targets) : []; await ctx.close(); if (cut) fs.truncateSync(log, Math.floor(fs.statSync(log).size * 0.9));
      const calls = net ? fs.readFileSync(list, 'utf8').split('\n').filter(Boolean).map(x => { const [how, fd, to] = x.split(' '); return { how, fd, to }; }) : []; return { home, hit, calls, text: fs.readFileSync(log, 'utf8') };
    };
    const window = async (name, looks) => { const from = await witness.mark(), keys = Object.keys(looks), got = await Promise.all(keys.map(k => look(...looks[k]))); keys.forEach((k, i) => { rec[k] = got[i]; }); rec.tun[name] = witness.between(from, await witness.mark()); };
    const on = seal('localhost'), site = seal('tesztoldal.example'), minus = (args, k) => args.filter(x => !x.startsWith(k)), plus = (args, names) => [args[0] + names.map(x => ', EXCLUDE ' + x).join(''), ...args.slice(1)];
    const NET = { HF_NEVEK: 'tesztoldal.example' }, VAN = Object.assign({ HF_IPV6: 'van' }, NET), away = { home: AWAY, net: NET }, real = { home: AWAY };
    // quic: a Chromium maga nyit socketet az IPv6-vizsgálat címére, és küld is rajta
    const quic = ['--enable-quic', '--origin-to-force-quic-on=kulso.example:443', `--host-resolver-rules=MAP kulso.example:443 ${V6CHECK}, MAP * ~NOTFOUND, EXCLUDE tesztoldal.example`, site[1]], omit = p => p.evaluate(u => fetch(u, { mode: 'no-cors', credentials: 'omit' }).then(() => 0, () => 0), AWAY);
    // először a zárt böngésző egyedül, WebRTC nélkül, majd WebRTC-próbával; utána a szándékosan nyitva hagyottak; végül az összes többi zárt. A sorrend számít: egy multicast-csoport elhagyását a rendszermag a böngésző bezárása után,
    // egy másodpercen belül még egyszer bejelenti (IGMPv3), és ez már a következő szakaszba esne
    await window('csendes', { quiet: [site, null, [AWAY], real] }); await window('zárt', { shut: [site, far(21), [AWAY], real] });
    await window('nyitott', { rtc: [minus(on, '--force-webrtc'), t, [HOME], { net: NET }], none: [[], near, [HOME], { net: NET }], sent: [quic, null, [AWAY, p => p.goto('https://kulso.example/', { timeout: 2500 }).catch(() => {})], { home: AWAY, net: VAN }],
      name: [plus(site, ['kulso.example', 'tesztoldal.example.kulso.example']), null, [AWAY, 'https://kulso.example/', 'https://tesztoldal.example.kulso.example/'], away],
      noRtc: [minus(site, '--force-webrtc'), far(11), [AWAY], real], noSeal: [[], far(12), [AWAY], real], noName: [plus(site, ['kulso-13.example']), far(13), [AWAY], real] });
    await window('többi', { ok: [on, t, [HOME]], other: [on, idle, [HOME, 'https://localhost:59998/HanziFlow/']], empty: [on, t, []], half: [on, t, [HOME], { cut: true }],
      v6: [site, t, [AWAY], { home: AWAY, net: VAN }], noway: [site, null, [AWAY], { home: AWAY, net: Object.assign({}, VAN, { HF_IPV6: 'nincsut' }) }], twin: [site, null, [omit, AWAY], away], late: [site, null, [p => { p.goto(AWAY).catch(() => {}); }], { home: AWAY, net: Object.assign({ HF_KESIK: '2500' }, NET) }],
      proxy: [site, null, [AWAY], { home: AWAY, net: Object.assign({ HTTPS_PROXY: 'http://127.0.0.1:59993' }, NET) }] });
    await new Promise(z => setTimeout(z, 2200)); return rec;      // az utolsó IGMP-ismétlés is ide tartozzon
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
    const T = rec.tun, to = (list, proto, at) => list.some(x => x.proto === proto && x.to === at), asks = (list, n) => list.some(x => x.to === TO53 && x.more === 'név=' + n), igmp = T['zárt'].filter(IGMP).length;
    say(!quiet.bad.length && quiet.asked === 1 && !T['csendes'].length, 'rendszermag: a lezárt böngésző, WebRTC-próba nélkül, egyetlen csomagot sem küld a gépen kívülre', quiet.bad.join(' | ') || tally(T['csendes']));
    say([quiet, shut, v6].every(r => r.servers.join() === TO53), 'rendszermag: a mérő a naplóból a névtér beállított névkiszolgálóját olvassa ki', quiet.servers.join() || 'nincs');
    say(!shut.bad.length && !shut.hit.length && T['zárt'].every(IGMP), 'rendszermag: külső címekre irányuló WebRTC-próbával is csak az IGMP-bejelentést küldi (README)', shut.bad.join(' | ') || tally(T['zárt']));
    say(T['többi'].every(IGMP), 'rendszermag: a többi kilenc lezárt böngésző sem küld mást', tally(T['többi']));
    const N = T['nyitott'];
    say(to(N, 'UDP', '192.0.2.11:3478') && has(noRtc, /^UDP 192\.0\.2\.11:3478 · \d+ elküldött csomag/), 'rendszermag: WebRTC-zár nélkül valóban kijutna a csomag, és a mérő jelzi', told(noRtc));
    say(to(N, 'TCP', '192.0.2.12:443') && to(N, 'UDP', '192.0.2.12:3478') && asks(N, 'kulso-12.example') && has(noSeal, /^TCP 192\.0\.2\.12:443/) && has(noSeal, /^UDP .*192\.0\.2\.12:3478/) && has(noSeal, /^névfeloldás: kulso-12\.example$/), 'rendszermag: zár nélkül TCP, UDP és névkérdés is kijutna, és a mérő mindhármat jelzi', told(noSeal));
    say(asks(N, 'kulso-13.example') && !to(N, 'UDP', '192.0.2.13:3478') && has(noName, /^névfeloldás: kulso-13\.example$/), 'rendszermag: egyetlen kivett névnél a névkérdés valóban kijutna, és a mérő jelzi', told(noName));
    say(!asks(N, 'tesztoldal.example') && !asks(N, 'kulso-11.example') && !asks(N, 'kulso-21.example') && !['zárt', 'többi', 'csendes'].some(k => T[k].some(x => x.to === TO53)), 'rendszermag: a tiltott nevekre névkérdés sem indul', tally(N.filter(x => x.to === TO53)));
    // a napló ismert hiánya, méréssel: amit a README a Chromium naplójáról állít, annak itt is igaznak kell lennie
    say(to(N, 'UDP', '224.0.0.251:5353') && ![noRtc, noSeal].some(r => r.text.includes('224.0.0.251')) && N.some(IGMP), 'a napló korlátja: a kiküldött mDNS- és IGMP-csomag nincs a Chromium naplójában, a rendszermag tanúja látja', tally(N.filter(x => x.to.startsWith('224.'))));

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
const WATCHED = 87;      // ennyi esete van a megfigyelo-proba.c-nek: így a félbemaradt futás sem látszhat jónak
async function watchTest(witness) {
  const dir = fs.mkdtempSync(path.join(witness.box, 'megfigyelo-')), cases = await watcher(dir, compile(path.join(__dirname, 'utanzat.c'), path.join(dir, 'utanzat.so'), '-shared', '-fPIC', '-ldl', '-lresolv'), compile(path.join(__dirname, 'megfigyelo-proba.c'), path.join(dir, 'proba'), '-lpthread', '-lresolv', '-ldl'), witness);
  const group = (title, re) => { const g = cases.filter(x => re.test(x.name)), off = g.filter(x => !x.good); g.forEach(x => { x.used = true; }); say(g.length > 0 && !off.length, 'megfigyelő: ' + title, off.map(x => `${x.name}: ${x.detail}`).join(' | ') || (g.length > 1 ? `${g.length} eset` : g[0] && g[0].detail)); };
  group('sendto, send, write, sendmsg, címmel és csatlakoztatva', /^(sendto|connect \+ (send|write|sendmsg)|sendmsg, címmel|__(send|write|connect)|TCP-kapcsolat kezdete)$/); group('sendmmsg: minden üzenet külön, a saját címzettjével', /^(connect \+ )?sendmmsg/); group('writev, pwritev2', /^(writev|pwritev(64v)?2)$/); group('sendfile, splice', /^(sendfile(64)?|splice)$/);
  group('dup: az eredeti lezárása után is ugyanaz a socket', /^dup, /); group('dup2 és dup3 fájl leírójára', /^dup[23] egy fájl leírójára$/); group('fcntl-lel másolt leíró', /^fcntl/); group('más folyamatnak átadott és örökölt socket', /^(más folyamatnak|fork után)/); group('close_range a szomszéd socketet nem érinti', /^close_range után a szomszéd/);
  group('close, close_range, dup2 és közvetlen lezárás után a leírót megkapó fájlba minden bájt megérkezik', /(a leírót egy fájl kapja|egy fájlt tesz a socket helyére)$/); group('az IPv6-osnak mutatott socket minden küldése látszik, és semmi nem jut ki', /^ál-IPv6/); group('12 szál egyszerre: minden küldés látszik, egyetlen fájlírás sem vész el', /szál/);
  group('névfeloldó függvények: getaddrinfo, gethostby…, getnameinfo, res_…', /^névfeloldás/); group('ismert vakfoltok: a közvetlen rendszerhívást, az io_uringot és a libc belső küldését csak a rendszermag látja', /^VAKFOLT/);
  say(cases.length === WATCHED && cases.every(x => x.used), `megfigyelő: mind a ${WATCHED} eset lefutott`, cases.length === WATCHED ? cases.filter(x => !x.used).map(x => x.name).join(', ') : String(cases.length)); fs.rmSync(dir, { recursive: true, force: true });
}

// ── A névtér ── a szándékosan hibás készítőkkel: az igazolásnak (nevter.js) meg kell tagadnia az indulást. Kívülről fut, mert a névtérből új nem nyitható. Böngésző egyik esetben sem indul, és csomagot sem küld egyik sem: az igazolás csak akkor küld jelet,
// ha minden statikus feltétel teljesül, a két ilyen eset pedig („néma tanú", „más névkiszolgáló") a zárt névtérben marad. A gazdagép hálózatát és fájlrendszerét egyik változat sem módosítja: ahol a saját névtér hiányzik, ott a hozzá tartozó beállítás is kimarad.
function spaceTest(box, helper) {
  const src = fs.readFileSync(path.join(__dirname, 'nevter.c'), 'utf8'), own = path.join(__dirname, 'nevter.js'), quietly = { spawn: { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', timeout: 60000 } }; let n = 0;
  const swap = pairs => pairs.reduce((s, [a, b]) => { if (s.split(a).length !== 2) throw new Error('a nevter.c-ben nem egyszer szerepel: ' + a); return s.replace(a, () => b); }, src), made = pairs => { const c = path.join(box, `rossz-${++n}`, 'nevter.c'); fs.mkdirSync(path.dirname(c)); fs.writeFileSync(c, swap(pairs)); return compile(c, c.slice(0, -2)); };
  const refused = (title, r, re) => say(r.code !== 0 && re.test(r.err) && !/IGAZOLVA/.test(r.out), 'névtér: ' + title, r.code === 0 ? 'ELINDULT' : r.err.trim().split('\n')[0].slice(0, 230)), NOT = x => new RegExp('elszigetelés nem igazolt.*' + x), ONLY1 = x => new RegExp('elszigetelés nem igazolt, a próba nem indul el: ' + x + '\\s*$'), FAIL = /zárt környezet nem állítható elő/;
  // saját, útvonallal rendelkező Unix-socket a „gazdagépen": a hálózati névtér ezt magától nem zárná el
  const sock = path.join(box, 'gazda.sock'), server = require('net').createServer().listen(sock), DEAF = ['int t = network();', 'int deaf[2]; MUST(pipe2(deaf, O_CLOEXEC | O_NONBLOCK)); int t = deaf[0];'];
  try {
    if (!fs.existsSync(sock)) throw new Error('a próba-socket nem jött létre'); const good = enter(helper, box, own, [], quietly); say(good.code === 0 && /^IGAZOLVA/.test(good.out), 'névtér: a zárt környezet elkészül, és belülről igazolható', good.out.trim() || good.err.trim());
    refused('hálózati névtér nélkül nem indul', enter(made([['CLONE_NEWNET | ', ''], ['MUST(mount("sysfs",', 'if (0) MUST(mount("sysfs",'], DEAF]), box, own, [], quietly), NOT('a net névtér a gazdagépé'));
    refused('csatolási névtér nélkül nem indul', enter(made([['CLONE_NEWNS | ', ''], ['O_CLOEXEC, 0644); MUST(log); files();', 'O_CLOEXEC, 0644); MUST(log);']]), box, own, [], quietly), NOT('a mnt névtér a gazdagépé'));
    refused('folyamat-névtér nélkül nem indul', enter(made([[' | CLONE_NEWPID', '']]), box, own, [], quietly), ONLY1('a pid névtér a gazdagépé · a folyamatok névtere nem a készítőé')); refused('IPC-névtér nélkül nem indul', enter(made([[' | CLONE_NEWIPC', '']]), box, own, [], quietly), ONLY1('a ipc névtér a gazdagépé'));
    refused('tanú-eszköz nélkül nem indul', enter(made([DEAF]), box, own, [], quietly), NOT('más hálózati eszköz')); refused('ha az útvonal nem a tanúhoz vezet, nem indul', enter(made([['MUST(ioctl(s, SIOCADDRT, &d));', '(void)d;']]), box, own, [], quietly), ONLY1('az útvonalak nem mind a tanúhoz vezetnek'));
    refused('ha a rendszergazdai jogok megmaradnak, nem indul', enter(made([['!(KEEP >> i & 1)', '0 && !(KEEP >> i & 1)']]), box, own, [], quietly), ONLY1('(megmaradt jog: \\w+( · )?)+')); refused('ha új jog szerezhető, nem indul', enter(made([['MUST(prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)); ', '']]), box, own, [], quietly), ONLY1('új jog szerezhető'));
    refused('ha nincs szűrő a többi socketcsaládra, nem indul', enter(made([[' families(); ', ' ']]), box, own, [], quietly), ONLY1('más socketcsalád is nyitható'));
    // a szűrő működése, nem létező családdal (63): szűrő nélkül a rendszermag nem ismeri (97, EAFNOSUPPORT), szűrővel meg sem nézi (13, EACCES); a Unix, az IPv4 és a netlink nyitható marad
    const fam = path.join(box, 'csalad.c'); fs.writeFileSync(fam, '#include <errno.h>\n#include <stdio.h>\n#include <sys/socket.h>\nint main(void) { int f[] = { 1, 2, 16, 63 }; for (int i = 0; i < 4; i++) printf("%d:%d ", f[i], socket(f[i], SOCK_DGRAM, 0) < 0 ? errno : 0); return 0; }\n');
    const prog = compile(fam, path.join(box, 'csalad')), opens = h => String(spawnSync(h, [path.join(box, 'csalad.txt'), prog], { stdio: ['ignore', 'pipe', 'pipe'] }).stdout).trim(), kept = opens(helper), free = opens(made([[' families(); ', ' ']])); say(kept === '1:0 2:0 16:0 63:13' && free === '1:0 2:0 16:0 63:97', 'névtér: a rendszermag csak a Unix-, IP- és netlink-socketet engedi megnyitni', `szűrővel ${kept} · nélküle ${free}`);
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
  if (!ran && !part('névtér')) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  // a rendszermag mérlege: mit küldtek az oldalakat nyitogató böngészők együtt a gépen kívülre, és látott-e a tanú mindent. A mérő minden esete a valódi WebRTC-próbával indul (reach), ezért csak ilyenkor lehet itt IGMP; anélkül semmi
  const leaked = witness.between(from, await witness.mark()), b = await witness.balance(), rtc = cases.some(c => part(c[0])); say(leaked.every(x => rtc && IGMP(x)), `névtér: az oldalakat nyitogató böngészők ${rtc ? 'a WebRTC-próba IGMP-bejelentésén kívül ' : ''}egyetlen csomagot sem küldtek a gépen kívülre`, tally(leaked));
  say(b.lost === 0 && b.sent === b.seen, 'névtér: a tanú minden kimenő csomagot látott', `a rendszermag számlálója: ${b.sent}, a tanú naplója: ${b.seen}, elveszett: ${b.lost}`); if (SEAL) unsure('a valódi IPv6', `a névtérben nincs IPv6 (${witness.v6}); a zöld „IPv6-vizsgálat" sorok utánzott gépről szólnak`);
  return Math.round((Date.now() - t) / 1000);
}

// kívül: a zárt környezet elkészítése és igazolása, a próba anyaga, majd minden más bent. Bármelyik hibája kivétel, tehát piros kilépés
function outside() {
  const box = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-proba-')), t = Date.now();
  try {
    const helper = compile(path.join(__dirname, 'nevter.c'), path.join(box, 'nevter')), first = enter(helper, box, path.join(__dirname, 'nevter.js')); if (first.code !== 0) throw new Error('a zárt névtér nem igazolt (kilépés: ' + first.code + '), a próba nem indul el');
    if (part('névtér')) spaceTest(box, helper); const file = path.join(box, 'anyag.bin'), result = path.join(box, 'eredmeny.json'); fs.writeFileSync(file, v8.serialize(states().out));
    const r = enter(helper, box, __filename, process.argv.slice(2), { env: { HF_ANYAG: file, HF_EREDMENY: result } }); let got; try { got = JSON.parse(fs.readFileSync(result, 'utf8')); } catch (e) { throw new Error(`a zárt névtérben futó rész nem ért végig (kilépés: ${r.code})`); }
    bad += got.bad; ran += got.ran; unproven.push(...got.unproven); if (r.code !== (got.bad ? 1 : 0)) throw new Error('a zárt névtérben futó rész hibával lépett ki: ' + r.code);
    console.log(`${process.argv[2] ? `Csak egy rész futott (${process.argv[2]}) · ` : ''}${ran} ellenőrzés · ${bad ? '🔴 ' + bad + ' hiba' : 'Nincs hiba'}${unproven.length ? ` · nem ellenőrizve: ${unproven.join(', ')}` : ''} · ${Math.round((Date.now() - t) / 1000)} mp`); return bad ? 1 : 0;
  } finally { fs.rmSync(box, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }
}
module.exports = { record, sealTest, watcher };
if (require.main === module) (async () => {
  if (!inside()) return outside();
  const witness = await prove(), old = v8.deserialize(fs.readFileSync(process.env.HF_ANYAG)), out = Object.fromEntries(Object.keys(old).map(k => [k, Object.fromEntries(Object.keys(old[k]).map(f => [f, Buffer.from(old[k][f])]))]));
  await main(out, witness); fs.writeFileSync(process.env.HF_EREDMENY, JSON.stringify({ ran, bad, unproven })); return bad ? 1 : 0;
})().then(code => process.exit(code), e => { console.error(e); process.exit(3); });
