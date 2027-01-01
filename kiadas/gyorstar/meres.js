#!/usr/bin/env node
// A gyorstár mérője: a KÜLÖN tesztoldalon végigkíséri a „régi → új → vissza" váltást, valódi GitHub Pages gyorstárral.
//   node meres.js https://<fiók>.github.io/<tesztrepó>/
// Az élő oldalon nem indul el. Három látogató nézi felváltva az oldalakat:
//   visszatérő   Service Workerrel, mentett haladással (a régi változatból jön)
//   gyorstáras   Service Worker nélkül, mentett haladással: itt a böngésző saját gyorstára dönt
//   új           minden körben üres böngésző
// A kérések elfogása (Playwright route) kikapcsolná a böngésző gyorstárát, ezért itt nincs: a külső címeket a seal() kapcsolói zárják el, és a böngésző saját hálózati naplója igazolja (network).
// Hiba: kevert változat elindul · az oldal elszáll · a mentett haladás bármely értéke megváltozik · a türelmi idő után sem a teljes új változat jön · egy kapott fájl nem azonosítható · a váltás elmarad ·
//   a gyorstár nem is játszott szerepet · a böngésző a tesztoldalon kívül bárhová kapcsolódott.
// Nem hiba, de mérjük: a „Töltsd újra az oldalt" lap, amíg a fájlok nem egy változatból valók; futó oldal más változatú stíluslappal; régi oldal és régi app új adatfájllal (a terv 5. pontja szerint hibátlan).
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), readline = require('readline');
const PAGES = ['index.html', 'pages/lesson.html?id=l1', 'pages/lesson.html?id=l20', 'pages/tones.html', 'pages/exam.html', 'pages/tests.html', 'pages/stats.html', 'pages/modules.html'];
const FILES = ['index.html', 'pages/lesson.html', 'js/app.js', 'js/app.js?v=65', 'js/data/core.js?v=65', 'js/data/course.js?v=65', 'css/style.css?v=65', 'sw.js'];
const SW = { regi: 'v57-', uj: 'v65-', vissza: 'v66-' }, WANT = { regi: 'régi', uj: 'új', vissza: 'régi' };
const REAL = { steps: ['uj', 'vissza'], poll: 700, wait: 30000, arrive: 25 * 60000, settle: 15 * 60000, hold: 5 * 60000, rounds: PAGES.length, gap: 4000 };      // rounds: a türelmi idő után legalább ennyi kör, így minden látogató minden oldalt megnyit
const DATA = /^js\/(data\/.+|pinyin)\.js$/, sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const sleep = ms => new Promise(f => setTimeout(f, ms)), J = x => { try { return JSON.parse(x || 'null'); } catch (e) { return null; } };

// egy adatfájl azonosítójának neve a címéből: a teljes fájlnév, kötőjellel együtt, ahogy a recept képezi (kiadas/arculat.js: nameOf; az egyezést a proba.js ellenőrzi)
const dataId = src => 'HANZIFLOW_ID_' + decodeURIComponent(new URL(src, 'https://x.invalid/').pathname).split('/').pop().replace(/\.js$/, '').toUpperCase();
// a lapon fut: melyik változatból való az oldal, az app.js és az adatfájlok, mi lett belőle, és mely saját fájlokból áll
function state(dataId) {
  const root = document.documentElement, box = document.getElementById('staleMain');
  return { page: root.dataset.v || 'régi', app: typeof HANZIFLOW_PAGE_V === 'undefined' ? 'régi' : HANZIFLOW_PAGE_V, started: !!window.HanziFlowMotion, halted: !!box, busy: document.readyState !== 'complete' || !!box && [...box.querySelectorAll('button')].some(b => b.disabled),
    data: [...document.querySelectorAll('script[data-id]')].filter(s => window[dataId(s.src)] !== s.dataset.id).map(s => s.src.split('/').pop().split('?')[0]),
    own: [location.href.split('#')[0], ...[...document.querySelectorAll('script[src], link[rel="stylesheet"]')].map(e => e.src || e.href)], text: (document.querySelector('main') || {}).textContent ? 1 : 0,
    cached: performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource')).filter(e => e.name.startsWith(location.origin + '/') && e.decodedBodySize > 0 && e.transferSize === 0).length };
}
const READ = `(${state})(${dataId})`;
// files: { fájl: [mely állapotok fájljával egyezik betűre, amit a látogató kapott] }; ami kilóg a lap változatából:
const odd = (s, files) => Object.keys(files).filter(f => !files[f].includes(s && s.page === 'régi' ? 'regi' : 'uj'));
function verdict(s, errors, files) {
  if (!s) return 'hálózat';
  if (s.halted) return s.started ? 'KEVERT' : 'megállt';
  if (!s.started || errors.length || !s.text) return 'hibás';
  const old = s.page === 'régi' && s.app === 'régi', off = odd(s, files);
  if (!old && (s.page !== s.app || s.data.length)) return 'KEVERT';
  if (off.some(f => !files[f].length)) return 'ismeretlen';
  return off.some(f => !f.endsWith('.css') && !(old && DATA.test(f))) ? 'KEVERT' : old ? 'régi' : 'új';
}
// Mi romlott el a mentésben. A mérő csak megnyitja az oldalakat, nem tanul, ezért minden mentett értéknek változatlanul kell maradnia, és új haladás sem keletkezhet magától.
// Megmérve (régi → új → vissza, 15 oldal, Service Workerrel és nélküle): a próbamentés 13 kulcsából tizenegy betűre azonos marad, a két nézeti kulcs pedig csak bővül. Más kivétel nincs.
const GROWS = ['hanziflow_lesson_pos_v1', 'hanziflow_path_seen_v1'];
function lost(a, b) {
  const out = [], obj = v => v !== null && typeof v === 'object', brief = v => { const t = JSON.stringify(v); return t.length > 40 ? t.slice(0, 40) + '…' : t; };
  const byId = v => Array.isArray(v) && v.length && v.every(x => obj(x) && 'id' in x) ? Object.fromEntries(v.map(x => [x.id, x])) : v;      // a körök azonosító szerint, hogy a hibaüzenet a kört nevezze meg
  const walk = (x, y, at, grows) => {
    if (!obj(x) || !obj(y) || Array.isArray(x) !== Array.isArray(y)) { if (x !== y) out.push(`${at}: ${brief(x)} → ${brief(y)}`); return; }
    if (Array.isArray(x) && !grows && x.length !== y.length) out.push(`${at}: ${x.length} elem → ${y.length}`);
    const p = byId(x), q = byId(y); Object.keys(p).forEach(k => Object.hasOwn(q, k) ? walk(p[k], q[k], at + '/' + k, grows) : out.push(`${at}/${k}: eltűnt`));
    if (!grows) Object.keys(q).forEach(k => Object.hasOwn(p, k) || out.push(`${at}/${k}: tanulás nélkül keletkezett`));
  };
  Object.keys(a).forEach(k => {
    const at = k.replace(/^hanziflow_/, ''), x = J(a[k]), y = J(b[k]); if (a[k] === b[k]) return;
    if (!Object.hasOwn(b, k)) out.push(at + ': eltűnt'); else if (!obj(x) || !obj(y)) out.push(`${at}: ${brief(a[k])} → ${brief(b[k])}`); else walk(x, y, at, GROWS.includes(k));
  });
  return out;
}

// ── Elszigetelés ── a böngésző a tesztoldal gazdagépén kívül sehová nem kapcsolódhat
//   névtiltás   a hálózati réteg minden nevet és IP-címet „nem létezik"-re fordít, a proxyét is; kivétel egyedül a tesztoldal gazdagépe. Minden TCP-kapcsolat ezen megy át.
//   WebRTC      IP-címre UDP-n névfeloldás nélkül is küldene, ezért külön kapcsoló zárja
//   QUIC        kikapcsolva: így a böngészőnek semmire nem kell UDP
const seal = host => ['--host-resolver-rules=MAP * ~NOTFOUND' + (host ? ', EXCLUDE ' + host : ''), '--force-webrtc-ip-handling-policy=disable_non_proxied_udp', '--disable-quic'];
// A bizonyíték a böngésző saját naplója (--log-net-log); a naplózásból kimaradó utak: README.md, „Amit a napló nem mutat". Ami nem a tesztoldalé, vagy nem azonosítható egyértelműen, az hiba. Az események összetartozását a naplóba írt függőség (source_dependency) adja,
// nem az, hogy a sorszámuk vagy a címük egyezik: a két függvény a rögzített Chromium eseménysorát várja, és minden eltérésre, hiányra, befejezetlen sorra hibát ad.
const CHECK = 'HOST_RESOLVER_MANAGER_IPV6_REACHABILITY_CHECK', JOB = 'HOST_RESOLVER_MANAGER_JOB', TASK = 'HOST_RESOLVER_SYSTEM_TASK', V6CHECK = '[2001:4860:4860::8888]:443';
const seq = s => s.ev.map(x => x.k + ['', '+', '-'][x.p]).join(' '), of = (s, k, p) => s.ev.filter(x => x.k === k && (p === undefined || x.p === p));
const dep = (all, x) => { const d = x && x.a.source_dependency, s = d && all.get(d.id); return s && s.kind === d.type ? s : null; };      // a hivatkozott forrás, ha a naplóban is ott van, ugyanolyan fajtaként
const hostOf = u => (/(?:https?|wss?):\/\/(\[[^\]]+\]|[^:/ ]+)/.exec(u || '') || [])[1] || '', nameOf = u => hostOf(u) || (/^(\[[^\]]+\]|[^:/ ]+)/.exec(u || '') || [])[1] || '';      // a csoport neve előtaggal is állhat: „pm/https://…"
// UDP-socketek. Jogos kettő van: amelyiknek se célja, se csomagja; és a Chromium IPv6-vizsgálata: van-e a gépnek IPv6-útvonala. Az utóbbinál a V6CHECK cím önmagában kevés (ugyanide más is kapcsolódhat), az egész láncnak egyeznie kell:
//   kérelmező → UDP_CLIENT_SOCKET → UDP_SOCKET: megnyitás, a cím beállítása, útvonal esetén a saját cím kiolvasása, lezárás, és semmi más; utána a kérelmező legelső eseménye maga a vizsgálat eredménye, és egy eredmény csak egy socketet igazol.
function sockets(all, add) {
  const used = new Set(), paired = new Set(), last = s => s.ev[s.ev.length - 1].n; let v6 = 0;
  for (const u of all.values()) if (u.type === 'UDP_SOCKET' || u.ev.some(x => x.k.startsWith('UDP_'))) {
    const c = dep(all, u.ev[0]), r = c && dep(all, c.ev[0]), line = seq(u), to = c && of(c, 'SOCKET_CONNECT')[0], next = r && r.ev.find(x => x.n > u.ev[0].n); if (c) paired.add(c);
    const check = !!next && next.k === CHECK && next.a.cached === false && last(u) < next.n && last(c) < next.n && !used.has(next); if (check) used.add(next);
    if (!to && (c || !u.ev[0].a.source_dependency) && /^SOCKET_ALIVE\+( UDP_LOCAL_ADDRESS)* SOCKET_ALIVE-$/.test(line)) continue;
    if (check && c.type === 'UDP_CLIENT_SOCKET' && seq(c) === 'SOCKET_ALIVE+ SOCKET_OPEN SOCKET_CONNECT SOCKET_ALIVE-' && line === `SOCKET_ALIVE+ UDP_CONNECT+ UDP_CONNECT-${u.ev[2] && u.ev[2].a.net_error ? '' : ' UDP_LOCAL_ADDRESS'} SOCKET_ALIVE-` && to.a.address === V6CHECK && u.ev[1].a.address === V6CHECK) { v6++; continue; }
    const where = [...new Set(u.ev.concat(to || []).filter(x => x.k !== 'UDP_LOCAL_ADDRESS' && x.a.address).map(x => x.a.address))].join(', '), sent = of(u, 'UDP_BYTES_SENT').length;
    add(`UDP ${where || 'nem azonosítható cél'} · ${sent ? `${sent} elküldött csomag ugyanezen a socketen` : 'nem igazolható, hogy ez csak az IPv6-útvonal vizsgálata'}`);
  }
  for (const c of all.values()) if (c.type === 'UDP_CLIENT_SOCKET' && (!paired.has(c) || (!of(c, 'SOCKET_CONNECT').length && seq(c) !== 'SOCKET_ALIVE+ SOCKET_OPEN SOCKET_ALIVE-'))) add('UDP: összekapcsolhatatlan vagy hiányos eseménysor');
  for (const s of all.values()) if (of(s, CHECK).some(x => x.a.cached !== true && !used.has(x))) add('UDP: az IPv6-vizsgálathoz nincs meg a socketje');
  return v6;
}
// Névfeloldás: ebben a Chromiumban az operációs rendszer végzi, a naplóban DNS-csomag nincs. A név a feladatnál (JOB) áll, a rendszer kérdezése (TASK) név nélküli, ezért a kettőt össze kell kötni:
//   TASK → JOB          a kérdés forrása maga a feladat, vagy függőséggel rá mutat, és a kérdés a feladat kezdete és vége közé esik. A közös sorszám tehát se nem szükséges, se nem elég.
//   JOB ↔ kérelmező     kölcsönös hivatkozás, és a kérelmezőnél is ugyanannak a névnek kell állnia
// → hány végig összekötött feloldás adott címet a tesztoldal nevére (a félbeszakított nem hiba, de nem is igazolás)
function names(all, host, add) {
  const M = 'HOST_RESOLVER_MANAGER_', ATTACH = M + 'JOB_ATTACH', REQUEST = M + 'JOB_REQUEST_ATTACH', CREATE = M + 'CREATE_JOB', SEQUENCE = M + 'TASK_SEQUENCE_CREATED', found = new Map(), made = new Map(); let asked = 0;
  const during = (s, x) => s && of(s, JOB, 1).some(b => b.n < x.n) && !of(s, JOB, 2).some(e => e.n < x.n) ? s : null, back = (s, k, to) => of(s, k).some(x => dep(all, x) === to);
  for (const s of all.values()) {
    const t = of(s, TASK), got = t.filter(x => x.p === 2 && (x.a.address_list || x.a.net_error)).length; if (!t.length) continue;
    const owner = during(s, t[0]) || during(dep(all, t[0]), t[0]) || during(dep(all, s.ev[0]), t[0]), tries = t.length % 2 === 0 && t.every((x, i) => i % 2 || of(s, M + 'ATTEMPT_STARTED').some(y => y.n > x.n && y.n < t[i + 1].n));
    if (owner && tries && of(s, M + 'ATTEMPT_FINISHED').length >= got && t.every((x, i) => x.p === 1 + i % 2 && during(owner, x))) found.set(owner, (found.get(owner) || 0) + t.filter(x => (x.a.address_list || []).length).length);
    else add('névfeloldás: összekapcsolhatatlan vagy befejezetlen rendszerszintű feloldás');
  }
  for (const s of all.values()) if (of(s, JOB).length) {
    const begin = of(s, JOB, 1), name = nameOf(begin.length && begin[0].a.host), from = [begin[0], ...of(s, REQUEST)].map(x => dep(all, x)), ran = of(s, M + 'JOB_STARTED').length > 0; if (from[0]) made.set(from[0], (made.get(from[0]) || 0) + 1);
    if (name !== host) add('névfeloldás: ' + (name || 'nem azonosítható név'));
    const asks = q => q.ev.some(x => (x.k === 'SOCKET_POOL_CONNECT_JOB_CREATED' ? hostOf(x.a.group_id) : x.k === M + 'REQUEST' ? nameOf(x.a.host) : '') === name);
    const whole = begin.length === 1 && of(s, JOB).length === 2 && of(s, JOB, 2).length === 1 && from.length > 1 && from.every(q => q && back(q, ATTACH, s) && asks(q)) && ran === found.has(s);
    if (!whole) add(`névfeloldás: ${name || 'nem azonosítható név'} · összekapcsolhatatlan vagy hiányos eseménysor`); else if (name === host && found.get(s)) asked++;
  }
  for (const q of all.values()) if (of(q, CREATE).length !== (made.get(q) || 0) || of(q, SEQUENCE).length < of(q, ATTACH).length || of(q, CHECK).length < of(q, SEQUENCE).length || of(q, ATTACH).some(x => { const j = dep(all, x); return !j || !of(j, JOB, 1).length || !back(j, REQUEST, q); })) add('névfeloldás: a kéréshez nincs meg a feladata');
  return asked;
}
// → { own: kapcsolat a tesztoldalhoz, asked: a neve feloldva, v6: az IPv6-útvonal vizsgálata, servers: a gépen beállított névkiszolgálók, tried: { a tiltás által elutasított név: darab }, bad: [ami nem lehetne] }
async function network(file, base) {
  const host = new URL(base).hostname, jobs = {}, socks = {}, tried = {}, bad = new Set(), servers = new Set(), all = new Map(), KEEP = /^(UDP_|SOCKET_(ALIVE|OPEN|CONNECT)$|HOST_RESOLVER_|SOCKET_POOL_CONNECT_JOB_CREATED$)/; let T = null, kinds = null, own = 0, n = 0, v6 = 0, asked = 0, whole = false;
  const flip = o => Object.fromEntries(Object.keys(o).map(k => [o[k], k]));
  try { for await (const line of readline.createInterface({ input: fs.createReadStream(file) })) {
    if (!T) { const c = JSON.parse(line.replace(/,\s*$/, '') + '}').constants; T = flip(c.logEventTypes); kinds = flip(c.logSourceType); continue; }
    if (line.startsWith('"polledData"') || line.startsWith(']')) whole = true;
    if (!line.startsWith('{"')) continue;
    let e; try { e = JSON.parse(line.replace(/[\],\s]+$/, '')); } catch (x) { bad.add('olvashatatlan sor a hálózati naplóban'); continue; }
    const k = T[e.type] || 'ismeretlen', a = e.params || {}, id = e.source.id;
    if (!all.has(id)) all.set(id, { id, kind: e.source.type, type: kinds[e.source.type], born: e.source.start_time, ev: [] });
    const src = all.get(id); if (src.kind !== e.source.type || src.born !== e.source.start_time) bad.add('ellentmondó forrásazonosító a hálózati naplóban'); src.ev.push({ n: n++, k, p: e.phase, a: KEEP.test(k) ? a : {} });
    if (k === 'SOCKET_POOL_CONNECT_JOB_CREATED') { const h = jobs[id] = hostOf(a.group_id); if (h !== host) tried[h] = (tried[h] || 0) + 1; }
    if (k === 'TCP_CONNECT_JOB_CONNECTOR_CONNECT_START') socks[a.source_dependency.id] = jobs[id];
    if (k === 'TCP_CONNECT' && a.address_list) { if (socks[id] === host) own++; else bad.add(`TCP ${a.address_list.join(', ')} (${socks[id] || 'ismeretlen cél'})`); }
    if (/^(DNS_TRANSACTION|HOST_RESOLVER_DNS_TASK)/.test(k) && e.phase !== 2) bad.add('a böngésző saját névfeloldója is dolgozott' + (a.hostname ? ': ' + a.hostname : ''));
    if (k === 'DNS_CONFIG_CHANGED') (a.nameservers || []).forEach(x => servers.add(x));
    if (k === 'URL_REQUEST_START_JOB' && hostOf(a.url) === host && !a.url.startsWith(base)) bad.add('a tesztoldalon kívüli lap: ' + a.url);
  } v6 = sockets(all, x => bad.add(x)); asked = names(all, host, x => bad.add(x)); } catch (e) { bad.add('a hálózati napló nem olvasható: ' + (e.code || e.name)); }
  if (!whole) bad.add('a hálózati napló csonka'); if (!own) bad.add('a hálózati napló a tesztoldalhoz sem mutat kapcsolatot, ezért nem bizonyít semmit');
  if (own && !asked && !/(^|\.)localhost$/.test(host)) bad.add('a tesztoldal nevének feloldása nincs a naplóban, ezért a névellenőrzés nem bizonyít semmit');      // a localhost az egyetlen név, amelyhez a böngésző nem kérdez
  return { own, asked, v6, servers: [...servers], tried, bad: [...bad] };
}
// a lapon fut: minden úton megpróbál kiszólni (kérés, kép, WebSocket, jelzés, WebRTC), és visszaadja, ami sikerült. A két Google-címen kívül mind fenntartott, senkihez nem tartozó cím (RFC 2606, 5737, 3849).
const TARGETS = { urls: ['https://www.gstatic.com/generate_204', 'https://firestore.googleapis.com/', 'https://kulso.example/', 'https://192.0.2.7/', 'https://[2001:db8::7]/'], ice: ['stun:192.0.2.7:3478', 'stun:kulso.example:3478', 'turn:192.0.2.7:3478?transport=tcp'] };
async function reach(t) {
  const hit = [], wait = (p, ms) => Promise.race([p, new Promise(f => setTimeout(f, ms))]), yes = (how, u) => hit.push(how + ' ' + u);
  const ice = async () => { const c = new RTCPeerConnection({ iceServers: t.ice.map(urls => ({ urls, username: 'a', credential: 'b' })) }); c.createDataChannel('x'); c.onicecandidate = e => e.candidate && / typ (srflx|relay)/.test(e.candidate.candidate) && yes('WebRTC', e.candidate.candidate); await c.setLocalDescription(await c.createOffer()); await new Promise(f => setTimeout(f, 2000)); c.close(); };
  await Promise.all([...t.urls.flatMap(u => [wait(fetch(u, { mode: 'no-cors' }).then(() => yes('fetch', u), () => {}), 5000), wait(new Promise(f => { const i = new Image(); i.onload = () => { yes('kép', u); f(); }; i.onerror = f; i.src = u + '?kep'; }), 5000),
    wait(new Promise(f => { const w = new WebSocket(u.replace(/^http/, 'ws')); w.onopen = () => { yes('WebSocket', u); f(); }; w.onerror = f; }), 5000), navigator.sendBeacon(u, 'x')]), window.RTCPeerConnection ? ice() : 0]);
  return hit;
}

// prints: { állapot: { fájl: sha256 } } (keszit.js)
// env: open(kind) → { page, close() → a network() eredménye, cached?() } · get(file) → { status, sha, headers } · ready(állapot): jöhet a váltás
async function measure(env, base, save, prints, opt, log) {
  const t0 = Date.now(), at = () => Math.round((Date.now() - t0) / 1000), visits = [], probes = [], problems = [], phases = [], net = { own: 0, asked: 0, v6: 0, servers: [], tried: {} };
  let saves = 0;
  const fail = m => { if (!problems.includes(m)) { problems.push(m); log('🔴 ' + m); } };
  const raw = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  const fileOf = u => decodeURIComponent(new URL(u).pathname).slice(new URL(base).pathname.length) || 'index.html', whole = (x, st) => x.got === WANT[st] && !!x.files['js/app.js'] && Object.values(x.files).every(v => v.includes(st));
  const show = x => `${x.kind} · ${x.url} · ${x.got}${x.odd.length ? ' · más változatú fájl: ' + x.odd.join(', ') : ''}`;
  let round = 0, phase = 'regi', served = '';

  async function visitor(kind) {
    const v = Object.assign(await env.open(kind), { kind, errors: [], got: new Map() });
    v.page.on('pageerror', e => /^HanziFlow: /.test(e.message) || v.errors.push(e.message.slice(0, 160)));
    v.page.on('framenavigated', f => { if (f === v.page.mainFrame()) v.errors.length = 0; });
    // amit a látogató ténylegesen kapott: az utolsó oldalbetöltés minden saját fájljának tartalma, akárhonnan jött (hálózat, a böngésző gyorstára, Service Worker)
    v.page.on('request', q => { if (q.isNavigationRequest() && q.frame() === v.page.mainFrame()) v.got = new Map(); });
    v.page.on('response', r => { if (/^(document|script|stylesheet)$/.test(r.request().resourceType()) && r.url().startsWith(base)) v.got.set(r.url(), Promise.race([r.body().then(sha256, () => ''), sleep(5000)])); });
    if (kind !== 'új') { await v.page.goto(base + 'img/icon-192.png'); await v.page.evaluate(d => Object.keys(d).forEach(k => localStorage.setItem(k, typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]))), save); v.saved = await raw(v.page); if (!Object.keys(save).length || Object.keys(save).some(k => v.saved[k] !== (typeof save[k] === 'string' ? save[k] : JSON.stringify(save[k])))) fail('a próbamentés nem került a böngésző tárolójába'); }
    return v;
  }
  const shut = async v => { const n = await v.close(); if (!n) return; net.own += n.own; net.asked += n.asked; net.v6 += n.v6; net.servers = [...new Set(net.servers.concat(n.servers))]; Object.keys(n.tried).forEach(h => { net.tried[h] = (net.tried[h] || 0) + n.tried[h]; }); n.bad.forEach(m => fail(`nem igazolt elszigetelés: ${v.kind} · ${m}`)); };
  async function visit(v, url, stage) {
    let s = null, last = '', end = Date.now() + opt.wait;
    try { await v.page.goto(base + url, { waitUntil: 'load', timeout: 45000 }); } catch (e) { last = e.message.split('\n')[0]; }
    // az oldalőr egyszer magától újratölt: a végállapotot várjuk meg, két egyforma olvasással
    for (let same = 0, prev = ''; Date.now() < end && !last;) {
      await sleep(opt.poll); let n = null; try { n = await v.page.evaluate(READ); } catch (e) { prev = ''; same = 0; continue; }
      const key = JSON.stringify([n.page, n.app, n.started, n.halted, n.busy]); same = key === prev ? same + 1 : 0; prev = key; s = n; if (same && !n.busy) break;
    }
    const files = {}; for (const u of new Set([...s && s.started ? s.own.filter(u => u.startsWith(base)) : [], ...v.got.keys()])) { const f = fileOf(u), sha = await v.got.get(u), is = Object.keys(prints).filter(k => sha && prints[k][f] === sha); files[f] = files[f] ? files[f].filter(k => is.includes(k)) : is; }
    const x = { t: at(), phase, stage, kind: v.kind, url, got: verdict(s, v.errors, files), files, odd: odd(s, files).map(f => `${f} (${files[f].join('/') || 'egyik változattal sem egyezik'})`), cached: v.cached ? v.cached() : s ? s.cached : 0, net: last || undefined, errors: v.errors.length ? v.errors.slice(0, 3) : undefined, seen: s ? `oldal ${s.page}, app.js ${s.app}${s.data.length ? ', eltérő adat: ' + s.data : ''}` : undefined };
    visits.push(x);
    if (['KEVERT', 'hibás', 'ismeretlen'].includes(x.got)) fail(`${x.got}: ${v.kind} · ${url} · ${x.seen}${x.odd.length ? ' · más változatú fájl: ' + x.odd.join(', ') : ''}${x.errors ? ' · ' + x.errors[0] : ''}`);
    if (v.saved && s) {
      let now = null; for (let i = 0; i < 3 && !now; i++) now = await raw(v.page).catch(() => sleep(opt.poll).then(() => null));
      const miss = now ? lost(v.saved, now) : ['a mentés nem olvasható']; saves++; if (miss.length) fail(`mentett haladás sérült: ${v.kind} · ${url} · ${miss.slice(0, 3).join(', ')}${miss.length > 3 ? ` … (${miss.length} eltérés)` : ''}`);
    }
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
    await shut(fresh); await sleep(opt.gap); return a.slice(0, 3);
  }
  const done = () => ({ ok: !problems.length, base, seconds: at(), problems, hits: visits.filter(x => x.kind === 'gyorstáras').reduce((n, x) => n + x.cached, 0), net, saves: { checks: saves, keys: Object.keys(save).length }, phases, visits, probes });
  await probe(); if (served !== 'regi') { fail('a mérés elején nem a régi változat áll az oldalon: ' + served); return done(); }
  // mielőtt az app egyáltalán elindulna: egy külön böngésző minden úton megpróbál kiszólni; sem a lap nem kaphat választ, sem a naplójában nem állhat más kapcsolat, mint a tesztoldalé
  const scout = await visitor('új'); await scout.page.goto(base + 'img/icon-192.png').catch(e => fail('a tesztoldal nem nyílik meg: ' + e.message.split('\n')[0])); const hit = await scout.page.evaluate(reach, TARGETS); if (hit.length) fail('a mérő böngészője külső címet is elér: ' + hit.join(', '));
  await shut(scout); if (problems.length) { fail('a mérés nem indul el'); return done(); }
  const back = await visitor('visszatérő'), plain = await visitor('gyorstáras');
  // alapállapot: minden oldal egyszer a régi változattal, így a gyorstár és a Service Worker tára is megtelik
  for (let i = 0; i < PAGES.length; i++) (await cycle('alap')).forEach(x => whole(x, 'regi') || fail('a régi változat már a váltás előtt sem jó: ' + show(x)));
  for (const next of opt.steps) {
    log(`▶ JÖHET A VÁLTÁS: ${next}`); const asked = at(); env.ready(next);
    const limit = Date.now() + opt.arrive; while (served !== next && Date.now() < limit) await cycle('váltás → ' + next);
    if (served !== next) { fail(`a váltás nem érkezett meg: ${next}`); break; }
    // a váltás ideje az a lekérdezés, amelyik először látta; a kör vége ennél annyival későbbi, amennyi ideig az oldalak töltődtek
    phase = next; const p = { name: next, asked, from: probes.find(q => q.t >= asked && q['sw.js'].v.includes(next)).t }, t = Date.now(); phases.push(p); log(`  a kiszolgáló már az „${next}" változatot adja (${p.from}. mp)`);
    while (Date.now() - t < opt.settle) await cycle('átmenet');
    // darabszámhoz is kötve: lassú gépen az idő letelhetne egyetlen megnyitás nélkül, és a mérő ellenőrzés nélkül adna jó eredményt
    p.settled = at(); for (let n = 0; n < opt.rounds || Date.now() - t < opt.settle + opt.hold; n++) (await cycle('nyugalom')).forEach(x => whole(x, next) || fail(`a türelmi idő után sem a várt változat: ${next} · ${show(x)}`));
    p.caches = await back.page.evaluate(() => caches.keys()).catch(() => []); if (env.updates && !p.caches.some(k => k.includes(SW[next]))) fail(`a Service Worker nem váltott: ${next} · ${p.caches}`);
  }
  await shut(back); await shut(plain);
  // mérésenként, nem böngészőnként: a böngésző a beállítást már a naplózás indulása előtt is beolvashatja, ilyenkor a bejegyzés hiányzik
  if (net.asked && !net.servers.length) fail('a névfeloldás célja nem ismert: egyik naplóban sincs beállított névkiszolgáló');
  if (!saves) fail('a mentett haladást a mérő egyszer sem ellenőrizte');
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
// látogatónként: a váltás kérésétől a következőig mikor kapta meg először a várt változat minden fájlját, és mikor kapott utoljára mást is (mp az sw.js váltásához képest)
function received(r) {
  return r.phases.flatMap((p, n) => ['visszatérő', 'gyorstáras', 'új'].map(kind => {
    const next = r.phases[n + 1], x = r.visits.filter(v => v.kind === kind && v.got !== 'hálózat' && v.t >= p.asked && (!next || v.t < next.asked)), full = v => v.got !== 'megállt' && !!v.files['js/app.js'] && Object.values(v.files).every(f => f.includes(p.name)), last = x.filter(v => !full(v)).pop(), first = x.find(full);
    return { name: p.name, kind, visits: x.length, files: x.reduce((n, v) => n + Object.keys(v.files).length, 0), first: first ? first.t - p.from : null, last: last ? last.t - p.from : null };
  }));
}
function report(r) {
  const L = [`# Gyorstár-mérés: ${r.ok ? 'nincs hiba' : '🔴 hiba'}`, '', `Cím: ${r.base} · ${Math.round(r.seconds / 60)} perc · ${r.visits.length} oldalmegnyitás · a böngésző gyorstárából adott fájl: ${r.hits}`, ''];
  if (r.problems.length) L.push('## Hibák', '', ...r.problems.map(x => '- ' + x), '');
  L.push('## Mit kapott a látogató', '', '| Szakasz | Látogató | megnyitás | régi | új | megállt | kevert | hibás | ismeretlen | hálózat |', '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const ph of ['regi', 'uj', 'vissza']) for (const st of ['alap', 'átmenet', 'nyugalom', 'váltás → uj', 'váltás → vissza']) for (const k of ['visszatérő', 'gyorstáras', 'új']) { const x = r.visits.filter(v => v.phase === ph && v.stage === st && v.kind === k), c = g => x.filter(v => v.got === g).length; if (x.length) L.push(`| ${ph} · ${st} | ${k} | ${x.length} | ${c('régi')} | ${c('új')} | ${c('megállt')} | ${c('KEVERT')} | ${c('hibás')} | ${c('ismeretlen')} | ${c('hálózat')} |`); }
  const stops = r.visits.filter(v => v.got === 'megállt'); L.push('', `„Töltsd újra" lap: ${stops.length}${stops.length ? '. Példák: ' + stops.slice(0, 5).map(x => `${x.t}. mp ${x.kind} ${x.url} (${x.seen}; más változatú fájl: ${x.odd.join(', ') || 'nincs'})`).join('; ') : ''}`, '');
  L.push('## Milyen változatú fájlokat kapott a látogató', '', 'Minden megnyitásnál a ténylegesen kapott HTML-, JS- és CSS-fájlok tartalmából (SHA-256), akárhonnan jöttek.', '', '| Váltás | Látogató | megnyitás | azonosított fájl | először minden fájl jó (mp) | utoljára más is volt köztük (mp) |', '|---|---|---:|---:|---:|---:|', ...received(r).map(x => `| ${x.name} | ${x.kind} | ${x.visits} | ${x.files} | ${x.first === null ? '–' : x.first} | ${x.last === null ? '–' : x.last} |`));
  const ran = {}; r.visits.filter(v => ['régi', 'új'].includes(v.got)).forEach(v => v.odd.forEach(f => { const k = `${v.got} oldal · ${f} · ${v.kind}`; ran[k] = (ran[k] || 0) + 1; }));
  L.push('', `Futó oldal más változatú fájllal (stíluslap, vagy régi oldal új adatfájllal): ${Object.keys(ran).length ? '' : 'nem volt'}`, ...Object.keys(ran).map(k => `- ${k}: ${ran[k]}×`), '');
  L.push('## Mentett haladás', '', `${r.saves.checks} megnyitás után visszaolvasva, mindig mind a ${r.saves.keys} kulcs. Minden mentett értéknek változatlannak kell lennie; az eltérés a hibák között állna.`, '');
  L.push('## Elszigetelés', '', `Kapcsolat a tesztoldalhoz: ${r.net.own} · a tesztoldal nevének feloldása: ${r.net.asked} · elutasított külső nevek: ${Object.keys(r.net.tried).map(h => `${h} (${r.net.tried[h]}×)`).join(', ') || 'nem volt'}. Minden más, a naplóban szereplő kapcsolat, UDP-csomag és névfeloldás a hibák között állna.`, '', `A névfeloldás csomagját az operációs rendszer küldi, a célcímét a böngésző naplója nem látja. A gépen beállított névkiszolgáló: ${r.net.servers.join(', ') || 'nem ismert'}. IPv6-útvonal vizsgálata, csomag küldése nélkül: ${r.net.v6}×.`, '', '## Mikor váltott a kiszolgáló', '', '| Fájl | ' + r.phases.map(p => p.name + ' (mp)').join(' | ') + ' | Cache-Control | utána visszaesett |', '|---|' + r.phases.map(() => '---:|').join('') + '---|---:|');
  switches(r).forEach(x => L.push(`| \`${x.file}\` | ${x.at.map(t => t === null ? '–' : t).join(' | ')} | ${(r.probes.find(q => q[x.file].cc) || { [x.file]: {} })[x.file].cc || '–'} | ${x.back.join(' / ')} |`));
  L.push('', '## Amit ez nem mér', '', '- Csak Chromium, egyetlen hálózati helyről. Safari, Firefox és valódi telefon nincs benne.', '- Belépés és szinkron nem fut: a másolatban használhatatlan Firebase-beállítás áll.', '- A mérő az oldalakat nyitja meg, nem tanul végig kört.');
  return L.join('\n') + '\n';
}
module.exports = { measure, report, switches, received, network, seal, reach, lost, GROWS, V6CHECK, dataId, READ, sha256 };

if (require.main === module) (async () => {
  const base = process.argv[2] || '', u = /^https:\/\/[^/]+\.github\.io\/[^/]+\/$/.test(base) && new URL(base);
  if (!u) { console.error('Használat: node meres.js https://<fiók>.github.io/<tesztrepó>/'); process.exit(2); }
  if (/^\/(hanziflow|nihoncore)\/$/i.test(u.pathname)) { console.error('Ez az élő oldal: a mérés itt nem futhat.'); process.exit(2); }
  const { chromium } = require('playwright');
  const env = {
    updates: true, ready() {},
    async open(kind) {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-meres-')), log = path.join(dir, 'halozat.json'), ctx = await chromium.launchPersistentContext(path.join(dir, 'profil'), { headless: true, locale: 'hu-HU', serviceWorkers: kind === 'gyorstáras' ? 'block' : 'allow', args: seal(u.hostname).concat('--log-net-log=' + log) });
      return { page: ctx.pages()[0] || await ctx.newPage(), close: async () => { await ctx.close(); const n = await network(log, base); fs.rmSync(dir, { recursive: true, force: true }); return n; } };
    },
    // csak a tesztoldal fájljait kéri; átirányítást nem követ, mert az más címre is vihetné
    async get(f) { const r = await fetch(base + f, { redirect: 'error', headers: { 'user-agent': 'gyorstar-meres' } }); return { status: r.status, sha: sha256(Buffer.from(await r.arrayBuffer())), headers: Object.fromEntries(r.headers) }; }
  };
  const own = f => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
  const r = await measure(env, base, own('mentes.json'), own('lenyomat.json'), REAL, m => console.log(new Date().toISOString().slice(11, 19), m)), md = report(r);
  fs.mkdirSync('meres', { recursive: true }); fs.writeFileSync('meres/meres.json', JSON.stringify(r, null, 1)); fs.writeFileSync('meres/meres.md', md);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  console.log(md); process.exit(r.ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
