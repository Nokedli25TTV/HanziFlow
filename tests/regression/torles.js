// „HanziFlow-adataim törlése": több eszköz, hamis Firestore a valódi szabályfájllal, Node-ban, hálózat nélkül. Terv és követelmények: docs/adattorles-terv.md.
// A mérce: a törlés előtt szerzett haladás semmilyen úton nem térhet vissza, sem eszközre, sem a felhőbe. Minden régi adat neve „regi" vagy 旧, így bárhol felismerhető.
const { read } = require('../lib/load'), { world, state, tick, J, canon, K, KEYS, EPOCH, SES, SRS, PATH, EXAM, TESTS, TONES, GOAL, VOCAB, DOC, MIN, DAY, T0 } = require('../lib/devices');
const APPS = 'users/u1/apps/', MARK = APPS + 'hanziflow-torles', META = K('sync_v2'), BACKUP = K('backup_v1'), STAMP = K('sync_updatedAt'), POS = K('lesson_pos_v1'), SEEN = K('lesson_seen_v1');
const OLD = /regi|旧/, W_OLD = { id: '旧|jiù', lessons: [1] }, W_NEW = { id: '新|xīn', lessons: [2] };
// a NihonCore és egy másik ember adata, amelyhez nyúlni tilos
const OTHERS = { nihoncore_path_v1: '{"steps":{"n5":1}}', nc_theme: 'ink', 'firebase:authUser:x': '{"uid":"u1"}', hanziflow_theme: 'ink', hanziflow_audio_on: '1', hanziflow_helpers_pinyin_off: '1', hanziflow_timer: 'on', hanziflow_cached_user: '{"email":"x"}', hanziflow_account_u7: '{"hanziflow_path_v1":"{\\"steps\\":{\\"masik\\":1}}"}' };

// src: a sync.js szövege (az önteszt szándékosan elrontott változattal futtatja) · runs: véletlen műveletsorok száma
function suite(rep, src, runs) {
  // a korábbi, laza szabály: a szerver semmilyen generációt nem tilt, így az app saját védelme látszik
  const LOOSE = "rules_version = '2';\nservice cloud.firestore { match /databases/{database}/documents { match /users/{uid}/apps/{app} { allow read, write: if request.auth.uid == uid; } } }";
  const start = rules => world(rules, src);
  const learn = (b, s) => { b.step(s + '1', 0.9); b.level('zero'); b.drill(s + ' tónus', 10, 6); b.test(s + '-h1a', 90); b.exam(s + '-hsk1', 140); b.srs(s + '-q', true); b.round('lesson', { mode: s }); b.V.review(s === 'regi' ? W_OLD : W_NEW, 3);
    b.put(GOAL, { daily: 40, n: s }); b.put(K('tones_settings_v1'), { n: s }); b.put(POS, { [s]: 3 }); b.put(SEEN, { [s]: [0, 1] }); };
  const inCloud = w => JSON.stringify(w.net.docs), inDev = b => JSON.stringify(Object.keys(b.data).filter(k => !(k in OTHERS)).map(k => [k, b.data[k]]));
  // hol látszik régi adat (üres: sehol)
  const traces = (w, ...devs) => (OLD.test(inCloud(w)) ? ['felhő: ' + Object.keys(w.net.docs).filter(p => OLD.test(JSON.stringify(w.net.docs[p])))] : []).concat(devs.map((b, i) => OLD.test(inDev(b)) ? `${i + 1}. eszköz: ` + Object.keys(b.data).filter(k => OLD.test(b.data[k])) : '').filter(Boolean)).join(' | ');
  const erase = async b => { const r = await b.S.eraseAll(); if (r.ok) b.page.reload = true; await b.settle(); return r; };   // siker után a felület újratölti a lapot
  // A felhőben egyetlen pillanatra sem lehet régi adat; az eszközökön az első szinkronjuk után sem. A végén egy új eszköz lép be: rajta sem látszhat.
  const stays = async (check, id, w, ...devs) => {
    let bad = traces(w);
    for (let i = 0; i < 2; i++) for (const b of devs) { w.at(MIN); await b.sync(); bad = bad || traces(w, b); }
    const n = w.device(); await n.login();
    bad = bad || traces(w, ...devs, n);
    check(id, !bad, bad);
    return n;
  };
  async function pair(rules) { const w = start(rules), a = w.device(OTHERS); learn(a, 'regi'); await a.login(); const b = w.device(OTHERS); await b.login(); w.at(MIN); return { w, a, b }; }

  const scenes = [];
  const scene = (name, f) => scenes.push(async () => {
    let ok = true;
    const check = (id, good, detail) => { ok = rep.check('törlés:' + id, good, detail === undefined ? '' : typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 700)) && ok; };
    try { await f(check); } catch (e) { check(name + ':lefutott', false, String(e && e.stack || e && e.code || e)); }
    rep.feature('HanziFlow-adatok törlése (hamis Firestore, valódi szabályfájl)', name, ok ? 'verified' : 'failed');
  });

  scene('az alapeset: minden törlődik, a többi megmarad', async check => {
    const { w, a, b } = await pair();
    w.net.docs['users/u1'] = { data: { nihoncore_path_v1: 'x' }, email: 'e' }; w.net.docs['users/u2/apps/hanziflow'] = { data: {} };
    const others = JSON.stringify([w.net.docs['users/u1'], w.net.docs['users/u2/apps/hanziflow']]);
    const r = await a.S.eraseAll();
    check('alap:sikerült', r.ok === true && !r.already, r);
    check('alap:felhő', canon(Object.keys(w.net.docs).filter(p => p.startsWith(APPS))) === canon([MARK]) && canon(w.net.docs[MARK]) === canon({ gen: 1, at: w.clock.now }), w.net.docs);
    // az eszközön csak a nem tanulói kulcsok maradnak, bájtra változatlanul, és a szinkron új, üres nyilvántartása
    const left = Object.keys(a.data).filter(k => !(k in OTHERS)).sort();
    check('alap:eszköz', canon(left) === canon([EPOCH, a.at(META)]) && !OLD.test(a.data[a.at(META)]), left);
    check('alap:idegen-adat', Object.keys(OTHERS).every(k => a.data[k] === OTHERS[k]) && JSON.stringify([w.net.docs['users/u1'], w.net.docs['users/u2/apps/hanziflow']]) === others, 'a NihonCore vagy más adata változott');
    a.page.reload = true; await a.settle();
    check('alap:tiszta-indulás', state(a) === '' || !OLD.test(state(a)) && !a.get(PATH), state(a));
    check('alap:a-tanuló-értesül', a.S.told() && a.S.told().here === 1, a.S.told()); a.S.toldSeen(); check('alap:értesítés-egyszer', !a.S.told(), a.S.told());
    w.at(MIN); await b.sync();
    check('alap:másik-eszköz', !traces(w, a, b) && b.reloads === 1 && b.S.told() && !b.S.told().here && b.S.told().at === w.net.docs[MARK].at, [traces(w, a, b), b.reloads, b.S.told()]);
    check('alap:másik-eszköz-idegen-adata', Object.keys(OTHERS).every(k => b.data[k] === OTHERS[k]), 'a másik eszközön a NihonCore vagy más adata változott');
    // az új haladás az új helyre kerül, és rendesen szinkronizál
    learn(a, 'uj'); await a.sync(); await b.sync();
    const n = await stays(check, 'alap:marad', w, a, b);
    check('alap:új-haladás', state(a) === state(b) && state(b) === state(n) && a.steps() === 'uj1' && n.V.load().cards[W_NEW.id].n === 1 && a.get(TONES).totalAttempts === 10, [a.steps(), n.steps()]);
    check('alap:új-hely', (APPS + 'hanziflow-g1') in w.net.docs && (APPS + 'hanziflow-szokincs-g1') in w.net.docs && !(DOC in w.net.docs) && !w.net.docs[APPS + 'hanziflow-g1'].before, Object.keys(w.net.docs));
  });

  scene('aki soha nem töröl, annál semmi nem változik', async check => {
    const { w, a, b } = await pair(); w.at(MIN); learn(b, 'uj'); await b.sync(); await a.sync();
    check('nélküle:helyek', canon(Object.keys(w.net.docs).sort()) === canon([DOC, APPS + 'hanziflow-szokincs']), Object.keys(w.net.docs));
    const n = w.net.writes; await a.sync(); await b.sync();
    check('nélküle:nyugalom', w.net.writes === n && state(a) === state(b) && a.reloads + b.reloads === 0 && !a.S.told(), w.net.writes - n);
  });

  scene('P1: a másik eszköz nem tölti vissza', async check => {
    const { w, a, b } = await pair(); await erase(a);
    // a B közben offline tovább tanult: az is a régi generációhoz tartozik (D1)
    w.at(DAY); b.step('regi-utána', 0.9); b.V.review(W_OLD, 4); await b.sync();
    await stays(check, 'P1', w, a, b);
    // csak a szókincs változott: ez is észreveszi
    const x = await pair(); await erase(x.a); x.w.at(MIN); x.b.V.review(W_OLD, 4); await x.b.S.syncVocab(false); await x.b.settle();
    await stays(check, 'P1:szókincs', x.w, x.a, x.b);
    // az app magában is véd, nem csak a szerver szabálya
    const z = await pair(LOOSE); await erase(z.a); z.w.at(MIN); learn(z.a, 'uj'); await z.a.sync(); z.b.V.review(W_OLD, 4); await z.b.S.syncVocab(false); await z.b.settle();
    check('P1:laza-szabály-új-haladás', !z.w.net.log.some(x => x.op === 'delete' && /-g1$/.test(x.path)) && z.b.steps() === 'uj1' && z.a.steps() === 'uj1', [z.a.steps(), z.b.steps()]);
    await stays(check, 'P1:laza-szabály', z.w, z.a, z.b);
    // kijelentkezve tanult tovább, majd belép
    const y = await pair(); y.b.logout(); await erase(y.a); y.w.at(DAY); y.b.step('regi-ki', 0.9); await y.b.login();
    await stays(check, 'P1:kijelentkezve', y.w, y.a, y.b);
  });

  scene('P2: a régi app-változat sem éleszti újjá', async check => {
    const { w, a, b } = await pair(), o = w.device({}, { old: true }); await o.login(); w.at(MIN);
    await erase(a); w.at(MIN); o.step('regi-app', 0.9); await o.S.push(true); await o.sync();
    check('P2:elutasítva', o.status.includes('error') && !OLD.test(inCloud(w)), traces(w));
    w.at(MIN); o.open(); await o.login();                  // frissül az új változatra
    check('P2:frissülés-után', o.reloads === 1, o.reloads);
    await stays(check, 'P2', w, a, b, o);
    // laza (a korábbi) szabály mellett a régi app ír a régi helyre: az új változat onnan nem olvas, és frissüléskor el is takarítja
    const v = start(LOOSE), c = v.device(), d = v.device({}, { old: true }); learn(c, 'regi'); await c.login(); await d.login(); await erase(c);
    v.at(MIN); d.step('regi-app', 0.9); await d.S.push(true); await c.sync(); const e = v.device(); await e.login();
    check('P2:laza-szabály', OLD.test(inCloud(v)) && !OLD.test(inDev(c)) && !OLD.test(inDev(e)), 'az új változat átvette a régi helyre írt adatot');
    d.open(); await d.login(); await stays(check, 'P2:laza-szabály-takarítás', v, c, d, e);
  });

  scene('P3: a helyi biztonsági mentés nem állítható vissza', async check => {
    const { w, a, b } = await pair(); w.at(MIN); b.step('regi2', 0.9); await b.sync();
    const copy = b.val(BACKUP); await erase(a);
    check('P3:törlő-eszköz', !a.has(BACKUP) && await a.S.restoreBackup() === false, Object.keys(a.data));
    check('P3:lemaradt-eszköz', !!copy && await b.S.restoreBackup() === false, 'a másik eszköz visszaállította'); await b.settle(); await b.S.resume(); await b.settle();
    check('P3:lemaradt-mentés-törölve', !b.has(BACKUP) && !b.data[K('sync_off')], Object.keys(b.data));
    // a kézzel visszatett mentés-kulcs sem használható
    for (const key of [BACKUP, a.at(BACKUP)]) { a.data[key] = copy && copy.replace('{', '{"x":"regi",'); check('P3:visszatett-kulcs:' + (key === BACKUP ? 'szokásos' : 'új') + '-néven', await a.S.restoreBackup() === false && !a.val(BACKUP), a.val(BACKUP)); await a.settle(); await a.sync(); check('P3:visszatett-kulcs-eltűnik', !a.has(BACKUP), Object.keys(a.data)); }
    await stays(check, 'P3', w, a, b);
    // visszaállítás a törlés ELŐTT, a törlés közben a szinkron áll, utána indul újra
    const x = await pair(); check('P3:előtte', await x.b.S.restoreBackup() === true, 'törlés nélkül a visszaállításnak működnie kell');
    await erase(x.a); x.w.at(MIN); x.b.step('regi3', 0.9); await x.b.S.resume(); await x.b.settle();
    await stays(check, 'P3:közben-törölve', x.w, x.a, x.b);
    const z = await pair(LOOSE); await erase(z.a); check('P3:laza-szabály', await z.b.S.restoreBackup() === false && !z.b.has(BACKUP), 'a másik eszköz visszaállította'); await z.b.settle();
    await stays(check, 'P3:laza-szabály-után', z.w, z.a, z.b);
    // visszaállítás közben ugyanezen az eszközön nem indulhat törlés; egy másik eszközön indulhat, és az az erősebb
    const q = await pair(), tab = q.w.device(null, { tabOf: q.b }); await tab.login(); let meantime; q.w.net.hooks.after = async () => { meantime = await q.b.S.eraseAll(); await q.a.S.eraseAll(); };
    await tab.S.restoreBackup(); check('P3:közben-másik-lap', meantime.why === 'off' && (MARK in q.w.net.docs), meantime);
    q.a.page.reload = true; await q.a.settle(); await tab.S.resume(); await tab.settle(); await q.b.settle(); await stays(check, 'P3:közben-törölték-után', q.w, q.a, q.b, tab);
    // hálózat nélkül fiókhoz kötött eszközön nem fut: nem tudja ellenőrizni a jelet
    const y = await pair(); y.w.net.hooks.fail = 'unavailable'; const was = state(y.b);
    check('P3:hálózat-nélkül', await y.b.S.restoreBackup() === false && state(y.b) === was && !y.b.data[K('sync_off')], y.b.data[K('sync_off')]);
  });

  scene('P4: közös gépen félretett régi haladás', async check => {
    const { w, a, b } = await pair(); await b.login('u2'); b.step('masik', 0.9); await b.sync(); b.logout();
    await erase(a); w.at(MIN);
    const shown = []; b.w.addEventListener('hanziflow:synced', () => shown.push(b.val(PATH) || ''));
    await b.login('u1');
    check('P4:nem-villan-fel', !shown.some(x => OLD.test(x)), shown);
    await stays(check, 'P4', w, a, b);
    await b.login('u2'); check('P4:a-másik-megvan', b.steps() === 'masik' && J(w.net.docs['users/u2/apps/hanziflow'].data[PATH]).steps.masik.done, b.steps());
    // a másik ember töröl: az első félretett adata bájtra azonos marad
    const x = await pair(); await x.b.login('u2'); x.b.step('masik', 0.9); await x.b.sync(); const kept = x.b.data[K('account_u1')], doc = JSON.stringify(x.w.net.docs[DOC]);
    check('P4:másik-töröl', (await erase(x.b)).ok && x.b.data[K('account_u1')] === kept && !!kept && JSON.stringify(x.w.net.docs[DOC]) === doc && !x.b.has(PATH), 'az első fiók adatához nyúlt');
    await x.b.login('u1'); check('P4:első-visszakapja', x.b.steps() === 'regi1' && state(x.b) === state(x.a), x.b.steps());
  });

  scene('P5: kézi másolat; a generáció számít, nem az idő', async check => {
    const { w, a, b } = await pair(), all = Object.assign({}, b.data), bare = Object.fromEntries(Object.entries(b.data).filter(([k]) => /_v1$/.test(k)));
    await erase(a); w.at(MIN);
    // minden időbélyege a jövőben (elállított óra): a fiókhoz akkor sem kerülhet
    const future = Object.fromEntries(Object.entries(bare).map(([k, v]) => [k, v.replace(/1[78]\d{11}/g, String(w.clock.now + 9 * DAY))]));
    for (const [n, data] of [['másolat', bare], ['jövőbeli-idők', future]]) {
      const c = w.device(data), was = state(c) + c.val(VOCAB); await c.login(); await c.sync(); c.step('regi-megint', 0.9); await c.S.push(false); await c.S.syncVocab(true); await tick();
      check('P5:felhő:' + n, !traces(w), traces(w));
      check('P5:nem-tűnik-el:' + n, !!c.get(PATH).steps.regi1 && c.val(VOCAB) === bare[VOCAB].replace(/x{99}/, '') || n !== 'másolat' && !!c.get(PATH).steps.regi1, was.slice(0, 200));
      check('P5:választhat:' + n, c.status.includes('apart') && !!c.S.apart() && !c.S.apart().kept, [c.status, c.S.apart()]);
      c.S.keepApart(); c.open(); await c.login(); await c.sync();
      check('P5:külön-marad:' + n, c.S.apart().kept && !traces(w) && !!c.get(PATH).steps.regi1, c.S.apart());
      const no = w.net.writes; await c.S.push(false); await c.S.syncVocab(false); check('P5:külön-nem-ír:' + n, w.net.writes === no, 'írt a felhőbe');
      check('P5:törlés-előtt-dönteni-kell:' + n, (await c.S.eraseAll()).why === 'apart' && !!c.get(PATH), c.steps());
      a.step('uj1', 0.9); await a.sync();
      await c.S.startClean(); c.page.reload = true; await c.settle();
      check('P5:tiszta-kezdés:' + n, c.steps() === 'uj1' && !c.S.apart(), [c.steps(), c.S.apart()]);
      await stays(check, 'P5:végén:' + n, w, a, c);
    }
    // teljes tárolómentés, nyilvántartással együtt: a régi szám miatt magától törlődik
    const d = w.device(all); await d.login(); check('P5:teljes-mentés', d.reloads === 1, d.reloads); await stays(check, 'P5:teljes-mentés-után', w, a, d);
    // a régi app szinkronizált itt, és ugyanaz a fiók van belépve: bizonyíthatóan 0. generáció; kijelentkezve nem tudni, kié volt, ezért kérdez
    const e = w.device(Object.assign({ [STAMP]: '5' }, bare), { uid: 'u1' }); await e.login(); check('P5:régi-app-belépve', e.reloads === 1 && !e.S.apart(), e.reloads); await stays(check, 'P5:régi-app-belépve-után', w, a, e);
    const g = w.device(Object.assign({ [STAMP]: '5' }, bare)); await g.login(); check('P5:régi-app-kijelentkezve', !!g.S.apart() && !!g.get(PATH).steps.regi1 && !traces(w), [g.S.apart(), traces(w)]);
    // csak beállítás van az új eszközön: kérdés nélkül tiszta kezdés
    const f = w.device({ [PATH]: { level: 'zero', steps: {} }, [K('tones_settings_v1')]: { n: 1 } }); await f.login(); check('P5:csak-beállítás', !f.S.apart() && f.steps() === 'uj1', [f.S.apart(), f.steps()]);
  });

  scene('fiók nélküli tanulás ott, ahol nem volt törlés, és fiók nélküli törlés', async check => {
    const w = start(), a = w.device(OTHERS); learn(a, 'uj'); await a.login();
    check('vendég:felkerül', !!J(w.doc().data[PATH]).steps.uj1 && !a.S.apart(), a.status);
    const g = w.device(OTHERS); learn(g, 'regi'); w.net.hooks.fail = 'unavailable';
    const r = await erase(g); w.net.hooks.fail = null;
    check('vendég:csak-helyben', r.ok && !OLD.test(inDev(g)) && Object.keys(OTHERS).filter(k => k !== K('cached_user')).every(k => g.data[k] === OTHERS[k]) && !(MARK in w.net.docs), [r, Object.keys(g.data)]);
    learn(g, 'uj2'); await g.login(); check('vendég:utána-belép', g.steps() === 'uj1,uj21', g.steps());
  });

  scene('verseny: törlés a másik eszköz szinkronja közben', async check => {
    for (const first of [false, true]) {                   // ütközésnél a szerver előbb a szabályt, vagy előbb az ütközést nézi
      const n = first ? ':ütközés' : ':szabály', { w, a, b } = await pair(); w.net.hooks.conflictFirst = first;
      b.step('regi2', 0.9); b.V.review(W_OLD, 4);
      w.net.hooks.between = () => a.S.eraseAll(); await b.S.push(true); await b.settle(); a.page.reload = true; await a.settle();
      check('verseny:fő' + n, b.reloads === 1 && (MARK in w.net.docs), b.status); await stays(check, 'verseny:fő-után' + n, w, a, b);
      const x = await pair(); x.w.net.hooks.conflictFirst = first; x.b.V.review(W_OLD, 4);
      x.w.net.hooks.between = () => x.a.S.eraseAll(); await x.b.S.syncVocab(true); await x.b.settle(); x.a.page.reload = true; await x.a.settle(); await x.b.sync();
      await stays(check, 'verseny:szókincs' + n, x.w, x.a, x.b);
      // fordítva: a törlés olvasása és írása közt tölt fel a másik
      const y = await pair(); y.w.net.hooks.conflictFirst = first; y.b.step('regi2', 0.9); y.w.net.hooks.between = () => y.b.sync(); const r = await erase(y.a);
      check('verseny:feltöltés-közben' + n, r.ok, r); await stays(check, 'verseny:feltöltés-közben-után' + n, y.w, y.a, y.b);
      // ugyanazon az eszközön fut egy szinkron, amikor a tanuló töröl
      const z = await pair(); z.w.net.hooks.conflictFirst = first; z.a.step('regi2', 0.9); let er; z.w.net.hooks.between = () => { er = z.a.S.eraseAll(); return er; };
      await z.a.S.push(true); await er; z.a.page.reload = true; await z.a.settle(); await stays(check, 'verseny:saját-szinkron' + n, z.w, z.a, z.b);
    }
    // a válasz úton van, amikor ugyanazon az eszközön egy másik lap töröl: a megérkező régi adat nem íródhat be
    for (const what of ['syncVocab', 'push']) {
      const { w, a } = await pair(), tab = w.device(null, { tabOf: a }); await tab.login(); tab.page.fire = () => {};
      tab.V.review(W_OLD, 4); tab.step('regi2', 0.9); w.net.hooks.after = () => a.S.eraseAll(); await tab.S[what](true); await tick();
      check('verseny:késő-válasz:' + what, (MARK in w.net.docs) && !OLD.test(inDev(a)), Object.keys(a.data)); a.page.reload = true; await a.settle(); await tab.settle(); await stays(check, 'verseny:késő-válasz-után:' + what, w, a, tab);
    }
    // a lap szinkronja újrafut, miután ugyanitt egy másik lap törölt, és egy harmadik eszköz már az új helyre írt: az új haladáshoz nem nyúlhat
    {
      const { w, a, b } = await pair(LOOSE), tab = w.device(null, { tabOf: a }); await tab.login(); tab.page.fire = () => {}; tab.step('regi2', 0.9);
      w.net.hooks.between = async () => { await a.S.eraseAll(); await b.sync(); b.step('uj1', 0.9); await b.sync(); };
      await tab.S.push(true); await tick(); const doc = w.net.docs[APPS + 'hanziflow-g1'];
      check('verseny:új-generációhoz-nem-nyúl', !!doc && !w.net.log.some(x => x.op === 'delete' && /-g1$/.test(x.path)), w.net.log.map(x => x.op + ' ' + x.path)); a.page.reload = true; await a.settle(); await tab.settle();
      check('verseny:új-generáció-látszik', a.steps() === 'uj1', a.steps()); await stays(check, 'verseny:újrafutás-után', w, a, b, tab);
    }
    // két lap egyszerre: az egyik szinkronizál, a másik közben töröl
    const { w, a } = await pair(), tab = w.device(null, { tabOf: a }); await tab.login();
    const run = tab.S.syncVocab(true), main = tab.S.push(true); const r = await a.S.eraseAll(); await run; await main; await tick();
    check('verseny:két-lap', r.ok && !OLD.test(inDev(a)), Object.keys(a.data)); a.page.reload = true; await a.settle(); await tab.settle(); await stays(check, 'verseny:két-lap-után', w, a, tab);
  });

  scene('két eszköz egyszerre, és kétszer egymás után', async check => {
    const { w, a, b } = await pair(); let rb; w.net.hooks.between = async () => { rb = await b.S.eraseAll(); }; const ra = await erase(a); b.page.reload = true; await b.settle();
    check('kettős:egyszerre', ra.ok && rb.ok && w.net.docs[MARK].gen === 1, [ra, rb, w.net.docs[MARK]]); await stays(check, 'kettős:egyszerre-után', w, a, b);
    learn(a, 'regi'); await a.sync(); await b.sync(); w.at(MIN); check('kettős:másodszor', (await erase(b)).ok && w.net.docs[MARK].gen === 2, w.net.docs[MARK]); await stays(check, 'kettős:másodszor-után', w, a, b);
    // a lemaradt eszköz törlése nem viszi el a törlés óta máshol szerzett haladást, és ezt meg is mondja
    const x = await pair(); await erase(x.a); x.w.at(DAY); learn(x.a, 'uj'); await x.a.sync(); const r = await erase(x.b);
    check('kettős:lemaradt', r.ok && r.already > 0 && x.w.net.docs[MARK].gen === 1 && x.b.steps() === 'uj1' && x.b.S.told().here === 2 && !!J(x.w.net.docs[APPS + 'hanziflow-g1'].data[PATH]).steps.uj1, [r, x.b.steps(), x.b.S.told()]);
    // ugyanez, ha a lemaradt eszköz ki volt lépve, és belépés után azonnal töröl
    const v = await pair(); v.b.logout(); await erase(v.a); v.w.at(MIN); learn(v.a, 'uj'); await v.a.sync(); const late = v.b.login(), rv = await erase(v.b); await late; await v.b.settle();
    check('kettős:lemaradt-belépés', v.w.net.docs[MARK].gen === 1 && v.b.steps() === 'uj1', [rv, v.b.steps()]); await stays(check, 'kettős:lemaradt-belépés-után', v.w, v.a, v.b);
    // két generációval lemaradva
    const y = await pair(); await erase(y.a); learn(y.a, 'regi'); await y.a.sync(); await erase(y.a); y.w.at(MIN); await y.b.sync(); await stays(check, 'kettős:két-lépéssel-később', y.w, y.a, y.b);
  });

  scene('hiba közben: nincs féltörlés', async check => {
    const { w, a, b } = await pair(), was = state(a) + a.val(VOCAB), cloudWas = inCloud(w);
    for (const [n, hook, why] of [['hálózat', 'unavailable', 'unsure'], ['elutasítva', 'permission-denied', 'denied']]) {
      w.net.hooks.fail = hook; const r = await a.S.eraseAll(); w.net.hooks.fail = null;
      check('hiba:' + n, !r.ok && r.why === why && state(a) + a.val(VOCAB) === was && inCloud(w) === cloudWas && !a.page.reload, r);
    }
    a.w.navigator.onLine = false; const off = await a.S.eraseAll(); a.w.navigator.onLine = true; check('hiba:offline', off.why === 'offline' && state(a) + a.val(VOCAB) === was, off);
    a.logout(); const out = await a.S.eraseAll(); check('hiba:kijelentkezve', out.why === 'login' && state(a) + a.val(VOCAB) === was, out); await a.login();
    a.data[K('sync_off')] = '1'; const halt = await a.S.eraseAll(); check('hiba:szinkron-áll', halt.why === 'off' && !!a.get(PATH), halt); delete a.data[K('sync_off')];
    // elveszett válasz: a szerveren megtörtént
    w.net.hooks.lost = true; const lost = await erase(a); check('hiba:elveszett-válasz', lost.ok && w.net.docs[MARK].gen === 1, lost); await stays(check, 'hiba:elveszett-válasz-után', w, a, b);
    // elveszett válasz, és utána a hálózat is: bizonytalan, a következő szinkron fejezi be
    const x = await pair(); x.w.net.hooks.lost = true; const commit = x.w.net.log.push; x.w.net.log.push = function (e) { x.w.net.hooks.fail = 'unavailable'; return commit.call(this, e); };
    const r = await x.a.S.eraseAll(); delete x.w.net.log.push; x.w.net.hooks.fail = null;
    check('hiba:bizonytalan', !r.ok && r.why === 'unsure' && !!x.a.get(PATH) && !x.a.S.locked(), r); await stays(check, 'hiba:bizonytalan-után', x.w, x.a, x.b);
    // a jel nem olvasható: se feltöltés, se törlés
    const y = await pair(); y.w.net.hooks.deny = MARK; y.b.step('uj9', 0.9); const s = state(y.b), n = y.w.net.writes; y.b.status.length = 0; await y.b.sync();
    check('hiba:jel-nem-olvasható', state(y.b) === s && y.w.net.writes === n && y.b.status.includes('error') && !y.b.status.includes('synced'), y.b.status);
    y.w.net.hooks.deny = null; await y.b.sync(); check('hiba:jel-újra', !!J(y.w.doc().data[PATH]).steps.uj9, y.b.status);
  });

  scene('félbeszakadt helyi törlés', async check => {
    // az eszköz bármelyik lépés után leállhat (bezárt lap, lemerült telefon): a következő indulás befejezi
    for (const other of [false, true]) for (let stop = 1; stop < 40; stop++) {
      const { w, a, b } = await pair(), dev = other ? b : a; if (other) await erase(a);
      const cut = new Error('leállt'); let n = 0, done = false;
      const count = f => function () { if (++n === stop) { done = true; dev.page.dead = true; } if (dev.page.dead) throw cut; return f.apply(this, arguments); };
      if (!other) w.net.hooks.between = () => { ['setItem', 'removeItem'].forEach(k => { dev.raw[k] = count(dev.raw[k]); }); };
      else ['setItem', 'removeItem'].forEach(k => { dev.raw[k] = count(dev.raw[k]); });
      try { if (other) await dev.S.syncNow(); else await dev.S.eraseAll(); } catch (e) {} await tick();
      dev.open(); if (!OLD.test(JSON.stringify(w.net.docs))) { await dev.login(); await dev.settle(); }
      const bad = traces(w, dev);
      if (bad) { check(`félbe:${other ? 'másik' : 'saját'}:${stop}`, false, bad); break; }
      if (!done) { check(`félbe:${other ? 'másik' : 'saját'}:minden-lépés`, stop > 15, 'csak ' + stop + ' lépést talált'); break; }
    }
    // megtelt tároló: nagyobb érték nem írható, csak kisebb vagy azonos
    const { w, a, b } = await pair(), size = d => Object.values(d).reduce((s, v) => s + v.length, 0), set = a.raw.setItem, max = size(a.data);
    a.raw.setItem = function (k, v) { if (size(a.data) - (a.data[k] || '').length + String(v).length > max) throw new Error('QuotaExceededError'); return set.apply(this, arguments); };
    const r = await erase(a); check('félbe:megtelt-tároló', r.ok, r); await stays(check, 'félbe:megtelt-tároló-után', w, a, b);
  });

  scene('félbehagyott kör és nyitva maradt lapok (P6)', async check => {
    for (const deaf of [false, true]) {                    // deaf: a tároló-esemény nem érkezik meg időben
      const { w, a } = await pair(), n = deaf ? ':esemény-nélkül' : '', tab = w.device(null, { tabOf: a }); await tab.login(); if (deaf) tab.page.fire = () => {};
      await a.S.eraseAll();
      // mindkét lap elhagyásakor elmentené a félbehagyott kört, ahogy az app.js teszi
      const write = p => { p.w.localStorage.setItem(SES, JSON.stringify([{ id: 'x', ts: 1, mode: 'regi', partial: true }])); p.w.localStorage.setItem(PATH, '{"steps":{"regi1":{}}}'); p.V.review(W_OLD, 1); p.w.localStorage.setItem(K('tones_profile_v1'), '{"regi":1}'); p.S.schedulePush(); };
      write(a); write(tab); await tick();
      check('lapok:nem-ír-vissza' + n, !OLD.test(inDev(a)), Object.keys(a.data).filter(k => OLD.test(a.data[k])));
      check('lapok:újratölt' + n, tab.page.reload === true && tab.S.locked() && a.S.locked(), [tab.page.reload, a.S.locked()]);
      a.page.reload = true; await a.settle(); await tab.settle();
      check('lapok:utána-ír' + n, !tab.S.locked() && (tab.step('uj1', 0.9), a.steps() === 'uj1'), a.steps());
      await stays(check, 'lapok:után' + n, w, a, tab);
    }
    // a gyorsítótárból előhozott lap (Vissza gomb) és az előtérbe kerülő lap
    for (const ev of ['pageshow', 'visibilitychange']) { const { w, a } = await pair(), tab = w.device(null, { tabOf: a }); await tab.login(); const fire = tab.page.fire; tab.page.fire = () => {}; await erase(a); fire({ type: ev, persisted: true }); await tick(); check('lapok:' + ev, tab.page.reload === true, 'nem töltött újra'); }
  });

  scene('régi app-változat nyitva maradt lapon, ugyanazon az eszközön', async check => {
    // o: a main mostani szinkronja, közös tárolóval; a lapjelet nem ismeri, ezért a törlés után is ír. Minden kulcsba, a régi app sajátjaiba is.
    const junk = o => { learn(o, 'regi'); ['focus_hint', 'last_readiness_tier', 'listening_profile_v1', 'backup_v1', 'path_seen_v1'].forEach(k => o.put(K(k), { n: 'regi' })); o.w.localStorage.setItem(STAMP, '5'); };
    for (const [n, rules, deaf] of [['', null, false], [':esemény-nélkül', null, true], [':laza-szabály', LOOSE, true]]) for (const other of [false, true]) {
      const { w, a, b } = await pair(rules), d = other ? b : a, id = 'régi-lap' + (other ? ':másik' : ':törlő') + n, o = w.device(null, { tabOf: d, old: true }); await o.login();
      if (deaf) d.page.fire = () => {};
      await erase(a); if (other) await b.sync(); if (deaf) d.page.fire = () => {};
      junk(o); check(id + ':tényleg-ír', OLD.test(d.data[PATH]) && OLD.test(d.data[SES]), 'a próba nem azt vizsgálja, amit kell: a régi lap nem írt');
      check(id + ':nem-látszik', !OLD.test(KEYS.concat(VOCAB, BACKUP).map(k => d.val(k)).join()), d.steps()); await tick();
      if (!deaf) check(id + ':azonnal-eltakarítja', !OLD.test(inDev(d)), Object.keys(d.data).filter(k => OLD.test(d.data[k])));
      junk(o); if (!rules) await o.S.push(true); await tick();
      const s = state(d); d.open(); check(id + ':indulás-takarít', !OLD.test(inDev(d)), Object.keys(d.data).filter(k => OLD.test(d.data[k]))); await d.login(); check(id + ':újraindulás', state(d) === s && !OLD.test(inDev(d)), Object.keys(d.data));
      // az új haladást a régi lap se látni, se elrontani nem tudja
      learn(d, 'uj'); const want = state(d) + d.val(VOCAB); junk(o); KEYS.forEach(k => o.w.localStorage.removeItem(k)); junk(o);
      check(id + ':új-adat-sértetlen', state(d) + d.val(VOCAB) === want, d.steps()); await d.sync();
      if (rules) Object.keys(w.net.docs).filter(p => !/-g1$|torles$/.test(p)).forEach(p => delete w.net.docs[p]);
      await stays(check, id + ':után', w, a, b); check(id + ':új-haladás', a.steps() === 'uj1' && b.steps() === 'uj1', [a.steps(), b.steps()]);
    }
    // a régi lap épp letölt, amikor a másik lap töröl: a megérkező TELJES régi mentést írja be
    const { w, a, b } = await pair(), o = w.device(null, { tabOf: a, old: true }); let go; w.net.hooks.hold = new Promise(f => { go = f; }); const late = o.login(); await tick();
    let wrote = ''; const set = o.raw.setItem; o.raw.setItem = (k, v) => { wrote += v; return set(k, v); };
    await erase(a); go(); w.net.hooks.hold = null; await late; await tick(); check('régi-lap:késő-letöltés-ír', OLD.test(wrote), 'a régi lap nem írta be a letöltött mentést');
    await stays(check, 'régi-lap:késő-letöltés', w, a, b);
    // olyan eszközön, amely a törlés után, üresen lépett be a fiókba (itt nem volt mit törölni)
    const n = w.device(), on = w.device(null, { tabOf: n, old: true }); await n.login(); n.page.fire = () => {}; junk(on); await n.sync();
    check('régi-lap:új-eszközön', n.steps() === '' && !OLD.test(inDev(n)) && n.reloads === 0, [n.steps(), n.reloads]); await stays(check, 'régi-lap:új-eszközön-után', w, a, n);
    // fiók nélküli törlés, utána belépés
    const v = start(), g = v.device(OTHERS); learn(g, 'regi'); const og = v.device(null, { tabOf: g, old: true }); await erase(g); junk(og); await g.login(); await stays(check, 'régi-lap:fiók-nélkül', v, g);
  });

  scene('a tároló nem ír: nincs végtelen újratöltés', async check => {
    const { w, a, b } = await pair(); await erase(a); b.raw.setItem = () => {}; b.status.length = 0; await b.S.syncNow(); await tick();
    check('néma-tároló', !b.page.reload && b.status.includes('error') && !OLD.test(inCloud(w)), [b.page.reload, b.status]);
  });

  scene('a szerver elveszti a jelet (visszaállított adatbázis)', async check => {
    const { w, a, b } = await pair(), before = JSON.parse(JSON.stringify(w.net.docs));
    await erase(a); learn(a, 'uj'); await a.sync();
    Object.keys(w.net.docs).forEach(p => delete w.net.docs[p]); Object.assign(w.net.docs, before);     // a törlés előtti adatbázis
    w.at(MIN); await a.sync();
    check('elveszett-jel:pótolva', w.net.docs[MARK] && w.net.docs[MARK].gen === 1 && a.steps() === 'uj1', w.net.docs[MARK]); await b.sync();
    await stays(check, 'elveszett-jel', w, a, b);
    // csak a jel veszett el
    const x = await pair(); await erase(x.a); learn(x.a, 'uj'); await x.a.sync(); delete x.w.net.docs[MARK]; await x.b.sync(); await x.a.sync(); await x.b.sync();
    check('elveszett-jel:csak-az', x.b.steps() === 'uj1' && x.w.net.docs[MARK].gen === 1, x.b.steps()); await stays(check, 'elveszett-jel:csak-az-után', x.w, x.a, x.b);
  });

  // Véletlen műveletsorok törléssel, régi app-pal (külön eszközön és nyitva maradt lapon), visszaállítással, elveszett válasszal. Az elvárás pontos: a végén az utolsó törlés után, naprakész
  // eszközön szerzett haladás látszik mindenhol, és semmi más. (A régi app saját haladása ugyanebből a generációból el is veszhet — maybe —: azt a szinkronja
  // a mai main-en is felülírhatja; törölt generációból viszont az sem térhet vissza.)
  scene('véletlen műveletsorok', async check => {
    let seed = +process.env.SYNC_SEED || 11, bad = '';
    const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
    for (let run = 0; run < (runs || +process.env.SYNC_RUNS || 150) && !bad; run++) {
      const w = start(), dev = [], log = []; let no = 0, truth = new Set(), maybe = new Set(); w.net.hooks.conflictFirst = !!(run % 2);
      // d.fresh: az eszköz ahhoz a generációhoz kötött, amely a szerveren is érvényes
      const live = () => (w.net.docs[MARK] || { gen: 0 }).gen, genOf = d => (d.get(META) || {}).gen || 0;
      const add = async old => { const d = w.device({}, { old }); d.old = old; dev.push(d); await d.login(); };
      await add(); await add(); await add(true);
      for (let i = 0; i < 45; i++) {
        w.at(1000 + rnd(DAY)); const d = dev[rnd(dev.length)], x = rnd(13);
        if (x < 5) { const id = 'x' + no++, word = { id: id + '|w', lessons: [1] }, ok = genOf(d) === live() && !(d.old && live()); d.step(id, 0.9); d.V.review(word, 3); if (ok) (d.old ? maybe : truth).add(id); log.push(`${dev.indexOf(d)}:${id}${ok ? '' : '(régi)'}`); }
        else if (x === 5 && rnd(2) && !d.old) { const g = live(), lag = genOf(d) !== g; if (rnd(3) === 0) w.net.hooks.lost = true; await erase(d); w.net.hooks.lost = false; if (live() > g && !lag) { truth = new Set(); maybe = new Set(); } log.push(`${dev.indexOf(d)}:TÖRLÉS→${live()}`); }
        else if (x === 6 && dev.length < 5) await add();
        else if (x === 7 && d.old) { d.old = false; d.open(); await d.login(); }
        else if (x === 8 && !d.old) { const e = dev[rnd(dev.length)]; if (e !== d && !e.old) { const g = live(), mine = genOf(e) === g; w.net.hooks.between = async () => { if (rnd(3)) await e.sync(); else { await e.S.eraseAll(); e.page.reload = true; } }; await d.sync(); w.net.hooks.between = null; await e.settle(); if (live() > g && mine) { truth = new Set(); maybe = new Set(); } } }
        else if (x === 9 && !d.old && rnd(3) === 0) { w.net.hooks.fail = 'unavailable'; await d.sync(); await erase(d); w.net.hooks.fail = null; }
        else if (x === 10 && !d.old) { d.open(); await d.login(); }
        // régi app-változat nyitva maradt lapon, ugyanazon az eszközön; a törlés után belépve is (előtte nem: a saját letöltése a közös tárolóban ma is felülírhat)
        else if (x === 12 && !d.old) { const o = d.tab = d.tab || w.device(null, { tabOf: d, old: true }), id = 'l' + no++, ok = genOf(d) === live() && !d.data[EPOCH]; o.step(id, 0.9); if (ok) maybe.add(id); if (live() && rnd(2)) await o.login(); await tick(); log.push(`${dev.indexOf(d)}:régi-lap:${id}${ok ? '' : '(régi)'}`); }
        else await d.sync();
      }
      dev.forEach(d => { if (d.old) { d.old = false; d.open(); } }); for (const d of dev) await d.login();
      for (let i = 0; i < 3; i++) for (const d of dev) await d.sync();
      const firm = s => s.split(',').filter(x => x && !maybe.has(x)).sort().join(), want = [...truth].sort().join(), seen = dev.map(d => d.steps()), words = dev.map(d => Object.keys(d.V.load().cards).map(k => k.split('|')[0]).sort().join());
      const left = dev.filter(d => d.data[EPOCH] && KEYS.concat(VOCAB, BACKUP, STAMP, META).some(k => k in d.data)).length;
      if (left || seen.concat(words).some(s => firm(s) !== want) || dev.some(d => state(d) !== state(dev[0]))) bad = `${run}. sor: ${left ? left + ' eszközön régi nevű kulcs maradt; ' : ''}elvárt ${want} | út ${JSON.stringify(seen)} | szavak ${JSON.stringify(words)} | ${log.join(' ')}`;
    }
    check('véletlen', !bad, bad.slice(0, 1500));
  });
  return scenes;
}

module.exports = async function (D, P, rep) { for (const s of suite(rep)) await s(); };
module.exports.suite = suite;
