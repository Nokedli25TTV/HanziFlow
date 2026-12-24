/* ====================================================
   HANZIFLOW — sync.js (V17 — Firestore profil + statisztika sync)
   ----------------------------------------------------
   A tanulási adatokat (profilok, settings, session-log, SRS,
   flashcard-state) szinkronizálja Firestore-ba, ha a user be van
   jelentkezve. A HanziFlowAuth-ra épül (V16).

   Firestore-struktúra:
     users/{uid}/apps/hanziflow  →  { data: { <kulcs>: <json-string> }, sync: <json-string>, before: <json-string>, updatedAt, email }
       data    az összefésült adat, a régi formában: a korábbi app-változat is ezt olvassa és írja, ezért a visszaállás adatvesztés nélkül megy
       sync    ami az összefésüléshez kell (SYNC alább); a régi változat nem ismeri, de nem is törli
       before  a felhő tartalma az első összefésülés előtt (a körök naplója nélkül: az csak bővül), a restoreBackup()-hoz
     (a NihonCore a users/{uid} dokumentumba ír — a kettő nem írja felül egymást; a fiók közös, ugyanaz a Firebase-projekt)
     users/{uid}/apps/hanziflow-szokincs  →  { vocab: <json-string>, updatedAt }
       a szókincs haladása (hanziflow_vocab_v1) külön, kártyánkénti összefésüléssel

   Sync-stratégia (2026-12-23): egy szinkron = egy tranzakció. Beolvassa a felhőt, összefésüli az itteni állapottal, és az eredményt írja
   vissza; ha közben másik eszköz írt, a Firestore újrafuttatja. Dokumentumot vagy kulcsot egészben soha nem cserél. Szabályok:
     · sessions_v1        azonosító szerinti unió
     · srs_v1             kérdésenként a későbbi válasz TELJES állapota (box, reps, lapses, lastTs, nextDueTs együtt)
     · path_v1            lépésenként: legjobb eredmény, kész, ha bármelyiken kész; a szint: a későbbi választás
     · exam_, tests_profile   a kísérletek (tries) azonosító szerinti uniója; legjobb eredmény; utolsó: a későbbi
     · számlálók (minden modulprofil)   eszközönként külön gyűlnek, a kiírt szám ezek összege: két eszköz válaszai összeadódnak,
                          az újraküldött szinkron nem számol duplán
     · beállítások, cél   kulcsonként a későbbi módosítás
     · törlés             erase(): törlési jel marad utána, így a régi adat egy később szinkronizáló eszközről sem tér vissza
   Ha a felhőbe régi app-változat írt, a data többlete megmarad, a hiánya nem töröl semmit.

   „HanziFlow-adataim törlése" (2026-12-24, terv: docs/adattorles-terv.md): generáció = hányszor törölte a tanuló az összes adatát.
     users/{uid}/apps/hanziflow-torles  →  { gen, at }   a törlési jel: csak nő, és a tanulói adatokkal ellentétben megmarad
     az adat helye generációnként más: hanziflow, hanziflow-szokincs (0.), törlés után hanziflow-g1, hanziflow-szokincs-g1, …
     Minden tranzakció a jellel kezdődik. Ha az itteni adat régebbi generációból való, semmi nem megy fel belőle, hanem törlődik. Hogy melyikből való,
     azt csak az eszköz kötése (META.uid, META.gen) igazolja, időbélyeg soha. A szabály (tesztkornyezet/firestore.rules) ugyanezt a szerveren is kikényszeríti.
     Az eszközön is generációnként más a hely (lapjel, lent), így egy nyitva maradt régi app-változat sem írhat az új adatok közé.

   Eszköz-helyi: hanziflow_sync_v2 (META alább) · hanziflow_backup_v1 (az eredeti mentés az első összefésülés előtt) ·
     hanziflow_account_<uid> (egy másik fiók félretett adata ezen az eszközön) · hanziflow_sync_epoch (lapjel: a teljes törlés cseréli le).

   Eszköz-specifikus kulcsok NINCSENEK szinkronizálva:
     theme, helpers, audio_on, focus_hint, last_readiness_tier, pwa_dismiss
   ==================================================== */

window.HanziFlowSync = (function () {
  // Pontos kulcs-lista (csak tanulási adat)
  const EXACT_KEYS = [
    'hanziflow_sessions_v1',
    'hanziflow_srs_v1',
    'hanziflow_path_v1',            // tanulási út: szint + lépések haladása
    'hanziflow_goal_v1',            // napi cél (a kezdőlap „Mai cél" kártyáján)
    'hanziflow_tones_profile_v1',   // Tónus-tréner: tónusonkénti eredmény
    'hanziflow_tones_settings_v1',
    'hanziflow_pinyin_settings_v1', // Pinyin-tábla: mód, szint, tónus, kártyák száma
    'hanziflow_measure_profile_v1', // Mérőszavak: mérőszavankénti eredmény
    'hanziflow_measure_settings_v1',
    'hanziflow_sentence_profile_v1', // Mondat-Mester: szabályonkénti eredmény
    'hanziflow_sentence_settings_v1',
    'hanziflow_numbers_profile_v1',  // Dátum, idő, pénz: témánkénti eredmény
    'hanziflow_numbers_settings_v1',
    'hanziflow_exam_profile_v1',     // Próbavizsga: legjobb pontszám, részenkénti eredmény
    'hanziflow_exam_settings_v1',
    'hanziflow_tests_profile_v1',    // Dolgozatok: jegyek, részenkénti eredmény
    'hanziflow_tests_settings_v1',
    'hanziflow_vocab_settings_v1'    // Szókincs: irány, napi új szavak, kör hossza (a haladás: syncVocab)
  ];
  const SESSIONS = 'hanziflow_sessions_v1', SRS = 'hanziflow_srs_v1', PATH = 'hanziflow_path_v1';
  const EXAM = 'hanziflow_exam_profile_v1', TESTS = 'hanziflow_tests_profile_v1', VOCAB_KEY = 'hanziflow_vocab_v1';
  const PROFILES = {                                       // modulprofil → a részletező mezője ({ név: { attempts, correct } })
    hanziflow_tones_profile_v1: 'toneStats', hanziflow_measure_profile_v1: 'mwStats', hanziflow_sentence_profile_v1: 'ruleStats',
    hanziflow_numbers_profile_v1: 'topicStats', [EXAM]: 'sectionStats', [TESTS]: 'partStats'
  };
  const SETTINGS = EXACT_KEYS.filter(k => ![SESSIONS, SRS, PATH].includes(k) && !PROFILES[k]);
  const LEVEL = PATH + '#level';                           // a tanuló szintje: beállításként fésülődik
  const DEVICE_KEYS = ['hanziflow_lesson_pos_v1', 'hanziflow_lesson_seen_v1', 'hanziflow_path_seen_v1'];
  const META_KEY = 'hanziflow_sync_v2', BACKUP_KEY = 'hanziflow_backup_v1', STAMP = 'hanziflow_sync_updatedAt', OFF_KEY = 'hanziflow_sync_off';
  const ACCOUNT = 'hanziflow_account_', EPOCH_KEY = 'hanziflow_sync_epoch';
  // a 2.0 előtti app tanulásból származó kulcsai: az új változat nem olvassa őket, de a törlésnek ezeket is el kell vinnie
  const LEGACY = ['hanziflow_focus_hint', 'hanziflow_last_readiness_tier', 'hanziflow_listening_profile_v1'];
  // A teljes törlés ezeket viszi el, név szerint (a META helyére új kerül). Minden más kulcs marad: a megjelenés beállításai, más fiók félretett
  // adata, és a NihonCore, amely ugyanazon a címen fut. Új tanulói kulcs → ide is; a tests/regression/torles-lap.js jelzi, ha egy kulcs nincs besorolva.
  const WIPED = EXACT_KEYS.concat(DEVICE_KEYS, LEGACY, VOCAB_KEY, BACKUP_KEY, STAMP);
  const SESSION_BYTES = 500000, DOC_BYTES = 900000;        // egy Firestore-dokumentum legfeljebb 1 MiB, UTF-8 bájtban

  let _db = null;
  let _enabled = false;
  let _user = null;
  let _sign = '';                                          // az utoljára egyeztetett állapot
  let _pushTimer = null;
  let _late = false;                                       // félretett csomag került vissza, de a képernyő még nem tud róla
  let _erasing = false;
  let _wasEmail = null;                                    // ki volt belépve a lap megnyitásakor (az auth.js mentett neve és címe; uid nincs benne)
  const _statusCallbacks = [];

  function onStatus(cb) { if (typeof cb === 'function') _statusCallbacks.push(cb); }
  function _emitStatus(state, detail) {
    // state: 'idle' | 'syncing' | 'synced' | 'error' | 'offline' | 'apart' (az itteni haladás nem a fiókhoz tartozik, lásd apart())
    _statusCallbacks.forEach(cb => { try { cb(state, detail); } catch (e) {} });
  }

  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const parse = raw => { try { return JSON.parse(raw || 'null'); } catch (e) { return null; } };
  const obj = x => isObj(x) ? x : {};
  const get = k => localStorage.getItem(k);
  const put = (k, v) => { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, v); };
  const num = x => typeof x === 'number' && isFinite(x) ? x : 0;
  function collectLocal() {
    const data = {};
    EXACT_KEYS.forEach(k => { if (get(k) !== null) data[k] = get(k); });
    return data;
  }
  const bytes = s => { let n = s.length; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c > 127) n += c > 2047 ? 2 : 1; } return n; };
  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return String(h);
  }

  /* ── Lapjel: a helyi generáció ─────────────────────────
     A tároló közös minden megnyitott lappal, és ott egy régi app-változat is futhat, amely a törlésről semmit nem tud. Ezért a hely itt is generációnként más,
     mint a felhőben: az első teljes törlésig a kulcsok a szokásos nevükön állnak, utána a lapjelhez kötött néven (hanziflow_path_v1@1.x7k2p9). Az oldalak ebből
     semmit nem látnak: a szokásos nevet használják, a fordítás itt történik. A régi app a régi névre ír, amelyet innentől senki nem olvas; a sweep() eltakarítja.
       EPOCH = '<hányadik törlés ezen az eszközön>.<véletlen>': egyetlen írás váltja le, így a törlés vagy egészen megtörtént, vagy egyáltalán nem.
     A korábban megnyitott új változatú lap tanulói kulcsba többé nem írhat, a félbehagyott kört sem, hanem újratölt. */
  const RAW = {}, GUARDED = Object.create(null), order = e => parseInt(e, 10) || 0;
  WIPED.concat(META_KEY).forEach(k => { GUARDED[k] = 1; });
  const named = (k, epoch) => epoch && GUARDED[k] ? k + '@' + epoch : k;
  let _epoch = null, _locked = false;
  (function guard() {
    const host = typeof Storage === 'function' ? Storage.prototype : localStorage;
    ['getItem', 'setItem', 'removeItem'].forEach(op => {
      const was = host[op];
      RAW[op] = function () { return was.apply(localStorage, arguments); };
      host[op] = function (k, v) {
        if (this !== localStorage || !GUARDED[k]) return was.apply(this, arguments);
        if (op === 'getItem') return was.call(this, named(k, _epoch));
        if (stale()) return;
        return op === 'setItem' ? was.call(this, named(k, _epoch), v) : was.call(this, named(k, _epoch));
      };
    });
  })();
  // Egy korábbi lapjelhez tartozó tanulói kulcsok eltakarítása, név szerint. (Későbbihez nem nyúl: az egy másik lap most futó törlése lehet.)
  //   → a régi app írt-e: a mostani lapjel mellett szokásos nevű tanulói kulcs is volt
  function sweep(only) {
    const now = order(get(EPOCH_KEY)), found = [];
    for (let i = 0; i < localStorage.length; i++) {
      const name = localStorage.key(i), at = name.indexOf('@'), k = at < 0 ? name : name.slice(0, at), e = at < 0 ? '' : name.slice(at + 1);
      if (GUARDED[k] && (only ? e !== only : order(e) < now)) found.push(name);
    }
    found.forEach(name => RAW.removeItem(name));
    return found.some(name => GUARDED[name]);
  }
  // A régi app az eszközön így már nem tehet kárt, de amíg fut, egy olyan fiókba, amelyben nem volt törlés, maga is feltölthetne. A Service Worker (sw.js) minden
  // lapot megkérdez, és amelyik nem felel, azt újratölti. Ha nincs Service Worker, a régi lap a következő megnyitásáig marad.
  const SW = window.navigator && window.navigator.serviceWorker;
  let _called = 0;
  function closeOld() { _called = Date.now(); if (SW && SW.controller) SW.controller.postMessage({ type: 'CLOSE_OLD_TABS' }); }
  const tidy = () => { if (sweep() && Date.now() - _called > 60000) closeOld(); };
  if (SW) {
    SW.addEventListener('message', e => { if (e.data && e.data.type === 'WHICH_APP' && e.ports[0]) e.ports[0].postMessage(2); });
    if (SW.startMessages) SW.startMessages();              // a még töltődő lap is feleljen
    SW.addEventListener('controllerchange', () => { if (_epoch) closeOld(); });      // a törléskor még a régi Service Worker futott
  }
  _epoch = get(EPOCH_KEY);
  tidy();                                                  // félbeszakadt törlés (bezárt lap, lemerült készülék) befejezése, mielőtt az app bármit olvasna
  function lock() { _locked = true; clearTimeout(_pushTimer); stopAutoPush(); }
  const restart = () => { window.location.reload(); };
  function stale() {
    if (!_locked && get(EPOCH_KEY) !== _epoch) { lock(); Promise.resolve().then(restart); }
    return _locked;
  }
  // to: az új nyilvántartás ({ uid, gen, … }) · stay: ez a lap marad, és az új néven dolgozik tovább (csak ha itt nincs mit elveszíteni)
  function wipe(to, stay) {
    const next = order(get(EPOCH_KEY)) + 1 + '.' + Math.random().toString(36).slice(2, 8), drop = () => WIPED.forEach(k => RAW.removeItem(named(k, _epoch)));
    const force = (k, v) => { try { RAW.setItem(k, v); } catch (e) { drop(); RAW.setItem(k, v); } };       // megtelt tároló: előbb hely kell
    if (to.uid) RAW.removeItem(ACCOUNT + to.uid);
    force(named(META_KEY, next), JSON.stringify(to));
    force(EPOCH_KEY, next);                                // innentől érvényes; ami ezután félbeszakad, azt a következő indulás befejezi
    if (get(EPOCH_KEY) !== next || !RAW.getItem(named(META_KEY, next))) { lock(); drop(); throw { code: 'storage' }; }      // a tároló nem ír: ne töltsön újra a végtelenségig
    if (stay) _epoch = next; else lock();
    sweep(next);
    closeOld();
  }

  /* ── Számlálók ─────────────────────────────────────────
     { név: [válasz, jó] }: '*' az összes, 's\t<rész>' a részletező, 'n\t<szint vagy dolgozat>' a kísérletek száma.
     Az azonosítóval mentett kísérletek (tries) nincsenek benne: azok az unióból számolódnak. */
  const each = (o, f) => Object.keys(obj(o)).forEach(id => f(id, o[id]));
  function addTo(c, id, n, ok) {
    const p = c[id] || [0, 0], a = Math.max(0, p[0] + n);
    c[id] = [a, Math.min(a, Math.max(0, p[1] + ok))];
  }
  function addTry(c, t, sign) {
    addTo(c, 'n\t' + t.k, sign, 0);
    each(t.s, (id, v) => { addTo(c, '*', sign * num(v[0]), sign * num(v[1])); addTo(c, 's\t' + id, sign * num(v[0]), sign * num(v[1])); });
  }
  function countsOf(k, p) {
    const c = {};
    if (!isObj(p)) return c;
    addTo(c, '*', num(p.totalAttempts), num(p.totalCorrect));
    each(p[PROFILES[k]], (id, v) => addTo(c, 's\t' + id, num(obj(v).attempts), num(obj(v).correct)));
    if (k === EXAM) each(p.exams, (id, n) => addTo(c, 'n\t' + id, num(n), 0));
    if (k === TESTS) each(p.tests, (id, t) => addTo(c, 'n\t' + id, num(obj(t).attempts), 0));
    each(p.tries, (id, t) => addTry(c, t, -1));
    Object.keys(c).forEach(id => { if (!c[id][0]) delete c[id]; });
    return c;
  }
  const ZERO = [0, 0];
  // ami az a-ban több, mint a b-ben; a jó válaszok száma mindig a saját kérdésszámához tartozik
  function excess(a, b) {
    const out = {};
    each(a, (id, v) => { const p = b[id] || ZERO, n = v[0] - p[0]; if (n > 0) out[id] = [n, Math.min(n, Math.max(0, v[1] - p[1]))]; });
    return out;
  }
  const plus = (a, b) => { each(b, (id, v) => addTo(a, id, v[0], v[1])); return a; };
  // két nyilvántartás ugyanazokról az eszközökről: egy eszköz számlálója csak nő, a nagyobb a frissebb
  function joinCounts(a, b) {
    const out = {};
    [obj(a), obj(b)].forEach(by => each(by, (dev, c) => { const o = out[dev] = out[dev] || {}; each(c, (id, v) => { if (!o[id] || v[0] > o[id][0]) o[id] = v.slice(); }); }));
    return out;
  }
  const sumOf = by => Object.keys(obj(by)).reduce((c, dev) => plus(c, by[dev]), {});

  /* ── Az eszköz saját nyilvántartása (META) ─────────────
     { dev: eszköz-azonosító, uid: a fiók, akié az itteni adat, lu: STAMP az utolsó egyeztetéskor,
       by: { profil: { eszköz: számlálók } } — ki mennyi választ adott (a dev alatt a sajátjaink), base: { profil: számlálók } — az utoljára látott összes,
       set: { kulcs: { v, m } } — beállítás és a módosítása ideje, tomb: { kulcs: { t, x, e } } — törlési jelek,
       gen: melyik generációhoz tartozik az itteni adat (hiányzik: 0), guest: 1 — fiók nélkül keletkezett, a generációja még nem igazolt,
       apart: 1 | 2 — nem kerülhet a fiókhoz (a tanuló még nem döntött | külön tartja), live: a fiók generációja, told: { at, here } — még nem látott értesítés a teljes törlésről }
     tomb: t = eddig (lastTs / ts) minden törölve · x = { azonosító: idő } egyenként · e = a számlálók nullázásának ideje. */
  const settingOf = k => k === LEVEL ? obj(parse(get(PATH))).level || null : get(k);
  function loadMeta() {
    const m = parse(get(META_KEY));
    if (isObj(m) && m.dev) return Object.assign({ by: {}, base: {}, set: {}, tomb: {} }, m);
    const linked = num(parse(get(STAMP))), fresh = { dev: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), uid: null, lu: linked, by: {}, base: {}, set: {}, tomb: {} };
    Object.assign(fresh, obj(m));                          // teljes törlés vagy visszaállítás után: a kötés (uid, gen) megvan, a többi újraindul
    // Az első indulás ezzel a változattal. Ha az eszköz már szinkronizált, a számai a felhőben is benne lehetnek: nem sajátként
    // indulnak, hanem a merge() veszi át a többletüket. Ha soha, akkor minden itteni válasz ezé az eszközé.
    if (linked) Object.keys(PROFILES).forEach(k => { if (get(k) !== null) fresh.base[k] = countsOf(k, parse(get(k))); });
    SETTINGS.concat(LEVEL).forEach(k => { const v = settingOf(k); if (v !== null) fresh.set[k] = { v: v, m: linked }; });
    return fresh;
  }
  const saveMeta = m => { const raw = JSON.stringify(m); if (raw !== get(META_KEY)) put(META_KEY, raw); };
  // Mi változott az oldalakon az előző hívás óta? (Az oldalak a szokásos kulcsaikat írják, erről nem tudnak.)
  function note() {
    const m = loadMeta(), foreign = num(parse(get(STAMP))) !== num(m.lu);   // közben régi app-változat szinkronizált itt
    Object.keys(PROFILES).forEach(k => {
      if (get(k) === null) return;
      const now = countsOf(k, parse(get(k)));
      if (!foreign) { const d = excess(now, obj(m.base[k])); if (Object.keys(d).length) { const by = m.by[k] = obj(m.by[k]); by[m.dev] = plus(obj(by[m.dev]), d); } }
      m.base[k] = now;
    });
    m.lu = num(parse(get(STAMP)));
    SETTINGS.concat(LEVEL).forEach(k => {
      const v = settingOf(k), was = m.set[k];
      if (v !== null && (!was || was.v !== v)) m.set[k] = { v: v, m: Math.max(Date.now(), (was ? was.m : 0) + 1) };
    });
    saveMeta(m);
    return m;
  }

  /* ── Összefésülés ──────────────────────────────────────
     Tiszta függvények: ugyanarra a bemenetre ugyanaz az eredmény, és az eredmény újrafésülve nem változik. */
  function mergeTomb(a, b) {
    const out = {};
    [obj(a), obj(b)].forEach(side => each(side, (k, t) => {
      const o = out[k] = out[k] || { t: 0, x: {}, e: 0 };
      o.t = Math.max(o.t, num(t.t)); o.e = Math.max(o.e, num(t.e));
      each(t.x, (id, ts) => { o.x[id] = Math.max(num(o.x[id]), num(ts)); });
    }));
    each(out, (k, o) => Object.keys(o.x).forEach(id => { if (o.x[id] <= o.t) delete o.x[id]; }));
    return out;
  }
  const gone = (tomb, k, id, ts) => { const t = tomb[k]; return !!t && (ts <= t.t || (id in t.x && ts <= t.x[id])); };

  function mergeSessions(srcs, tomb) {
    const byId = {};
    srcs.forEach(list => (Array.isArray(list) ? list : []).forEach(s => {
      if (s && s.id && !gone(tomb, SESSIONS, s.id, num(s.ts))) byId[s.id] = byId[s.id] || s;
    }));
    return Object.values(byId).sort((a, b) => num(a.ts) - num(b.ts) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }
  // a későbbi válasz teljes állapota; azonos időpontnál a több válasz, azután a rövidebb időköz (inkább hamarabb kérdezzük újra)
  const when = x => num(x.lastTs) || num(x.lastReview);
  function laterReview(a, b) {
    const d = when(b) - when(a) || num(b.reps) - num(a.reps) || num(a.box) - num(b.box) || (JSON.stringify(b) > JSON.stringify(a) ? 1 : -1);
    return d > 0 ? b : a;
  }
  function mergeSrs(srcs, tomb) {
    const out = {};
    srcs.forEach(src => each(src, (id, x) => { if (isObj(x) && !gone(tomb, SRS, id, when(x))) out[id] = out[id] ? laterReview(out[id], x) : x; }));
    return out;
  }
  function mergePath(srcs, tomb, level) {
    const out = { level: level, steps: {} };
    srcs.forEach(src => each(obj(src).steps, (id, x) => {
      if (!isObj(x) || gone(tomb, PATH, id, num(x.ts))) return;
      const p = out.steps[id];
      if (!p) { out.steps[id] = x; return; }
      const best = [p.best, x.best].filter(n => typeof n === 'number');
      out.steps[id] = Object.assign({}, p, x, p, { done: !!(p.done || x.done), ts: Math.max(num(p.ts), num(x.ts)) }, best.length ? { best: Math.max.apply(null, best) } : {});
    }));
    return out;
  }
  // srcs: a profil forrásai (felhő elöl), counts: az eszközök számlálóinak összege
  function mergeProfile(k, srcs, tomb, counts) {
    const out = {}, tries = {}, field = PROFILES[k];
    srcs.forEach(p => {
      Object.keys(p).forEach(f => { if (!(f in out)) out[f] = p[f]; });
      each(p.tries, (id, t) => { if (isObj(t) && !gone(tomb, k, id, num(t.ts))) tries[id] = tries[id] || t; });
    });
    const all = plus({}, counts), under = (o, id) => obj(obj(o)[id]);
    each(tries, (id, t) => addTry(all, t, 1));
    const pick = pre => Object.keys(all).filter(id => id.indexOf(pre) === 0).map(id => id.slice(pre.length));
    out[field] = {};
    pick('s\t').forEach(id => { const v = all['s\t' + id]; if (v[0]) out[field][id] = { attempts: v[0], correct: v[1] }; });
    out.totalAttempts = (all['*'] || ZERO)[0]; out.totalCorrect = (all['*'] || ZERO)[1];
    if (k !== EXAM && k !== TESTS) { out.bestStreak = Math.max.apply(null, [0].concat(srcs.map(p => num(p.bestStreak)))); return out; }
    if (Object.keys(tries).length || out.tries) out.tries = tries;
    const list = Object.keys(tries).map(id => tries[id]), ids = {};
    srcs.forEach(p => Object.keys(obj(k === EXAM ? p.best : p.tests)).forEach(id => { ids[id] = 1; }));
    list.forEach(t => { ids[t.k] = 1; });
    out.recent = {};
    if (k === EXAM) { out.best = {}; out.last = {}; out.exams = {}; } else out.tests = {};
    Object.keys(ids).forEach(id => {
      const own = list.filter(t => t.k === id), n = (all['n\t' + id] || ZERO)[0], best = (get1, get2) => Math.max.apply(null, srcs.map(get1).concat(own.map(get2)).map(num));
      const newest = own.reduce((a, t) => !a || t.ts > a.ts ? t : a, null);
      // az „utolsó" eredmény forrása: ahol a legkésőbbi kísérlet van; idő nélküli régi adatnál a több kísérletet látott
      const rank = p => k === TESTS ? [num(under(p.tests, id).lastTs)] : [Math.max.apply(null, [0].concat(Object.values(obj(p.tries)).filter(t => t.k === id).map(t => t.ts))), num(obj(p.exams)[id]), num(obj(p.last)[id])];
      const last = srcs.filter(p => id in obj(k === EXAM ? p.last : p.tests)).reduce((a, p) => {
        if (!a) return p;
        const x = rank(p), y = rank(a), i = x.findIndex((v, j) => v !== y[j]);
        return i >= 0 && x[i] > y[i] ? p : a;
      }, null);
      if (last && Array.isArray(obj(last.recent)[id])) out.recent[id] = last.recent[id];
      if (k === EXAM) {
        out.best[id] = best(p => obj(p.best)[id], t => t.p); out.last[id] = newest ? newest.p : num(obj(obj(last).last)[id]); out.exams[id] = n;
        return;
      }
      const e = last ? under(last.tests, id) : {}, use = newest && newest.ts > num(e.lastTs);
      out.tests[id] = { best: best(p => under(p.tests, id).best, t => t.p), grade: best(p => under(p.tests, id).grade, t => t.g), last: use ? newest.p : num(e.last),
        lastGrade: use ? newest.g : num(e.lastGrade), attempts: n, lastTs: use ? newest.ts : num(e.lastTs) };
    });
    return out;
  }

  // Csak a felhőbe menő példányból: ha a dokumentum már nem férne el, a legrégebbi körök maradnak ki. A helyi naplóhoz ez nem nyúl.
  function fit(m, extra) {
    const list = parse(m.data[SESSIONS]);
    if (!list) return m;
    const rest = bytes(m.sync) + Object.keys(m.data).reduce((n, k) => n + (k === SESSIONS ? 0 : bytes(m.data[k])), 0), room = Math.min(SESSION_BYTES, Math.max(100000, DOC_BYTES - rest - extra));
    let size = bytes(m.data[SESSIONS]), i = 0;
    while (size > room && i < list.length) size -= bytes(JSON.stringify(list[i++])) + 1;
    return i ? { data: Object.assign({}, m.data, { [SESSIONS]: JSON.stringify(list.slice(i)) }), sync: m.sync } : m;
  }

  // cloud: { data, sync, at } · local: { kulcs: json } · meta: note() eredménye → { data, sync }
  //   SYNC = { v: 2, by: { profil: { eszköz: számlálók } } ('old': azonosíthatatlan régi válaszok), set, tomb, full: { út és profilok az utolsó egyeztetés szerint } }
  function merge(cloud, local, meta) {
    const S = obj(parse(cloud.sync)), data = obj(cloud.data), full = obj(S.full), tomb = mergeTomb(S.tomb, meta.tomb);
    const out = {}, sync = { v: 2, by: {}, set: {}, tomb: tomb, full: {} }, both = k => [parse(data[k]), parse(local[k])], any = k => k in data || k in local || k in full;
    if (any(SESSIONS)) out[SESSIONS] = JSON.stringify(mergeSessions(both(SESSIONS), tomb));
    if (any(SRS)) out[SRS] = JSON.stringify(mergeSrs(both(SRS), tomb));

    SETTINGS.concat(LEVEL).forEach(k => {
      const known = obj(S.set)[k], raw = k === LEVEL ? obj(parse(data[PATH])).level || null : k in data ? data[k] : null;
      // a data mást mutat, mint amit mi írtunk: régi app-változat módosította, a dokumentum idejével
      const list = [known, raw !== null && (!known || known.v !== raw) ? { v: raw, m: Math.max(num(cloud.at), known ? num(known.m) + 1 : 0) } : null, meta.set[k]].filter(Boolean);
      const win = list.reduce((a, x) => !a || num(x.m) > num(a.m) ? x : a, null);
      if (!win) return;
      sync.set[k] = { v: win.v, m: num(win.m) };
      if (k !== LEVEL) out[k] = win.v;
    });
    if (any(PATH)) { sync.full[PATH] = mergePath([full[PATH], parse(data[PATH]), parse(local[PATH])], tomb, (sync.set[LEVEL] || { v: null }).v); out[PATH] = JSON.stringify(sync.full[PATH]); }

    Object.keys(PROFILES).forEach(k => {
      if (!any(k)) return;
      const epoch = t => num(obj(obj(t)[k]).e), now = epoch(tomb), cloudOk = epoch(S.tomb) === now, localOk = epoch(meta.tomb) === now;
      const by = joinCounts(cloudOk ? obj(S.by)[k] : {}, localOk ? meta.by[k] : {}), P = parse(data[k]), L = parse(local[k]);
      const absorb = p => { const d = excess(countsOf(k, p), sumOf(by)); if (Object.keys(d).length) by.old = plus(obj(by.old), d); };
      // nullázás után a régi app-változat írása nem különböztethető meg a régi adattól: ilyenkor csak az azonosítós kísérletek számítanak
      const dataOk = cloudOk && (!now || data[k] === JSON.stringify(full[k]));
      if (dataOk) absorb(P);
      if (localOk) absorb(L);
      const src = (p, ok) => !isObj(p) ? null : ok ? p : { tries: obj(p.tries) };
      sync.full[k] = mergeProfile(k, [src(full[k], cloudOk), src(P, dataOk), src(L, localOk)].filter(Boolean), tomb, sumOf(by));
      sync.by[k] = by;
      out[k] = JSON.stringify(sync.full[k]);
    });
    return { data: out, sync: JSON.stringify(sync) };
  }

  // Firestore hibakód → magyar üzenet
  function fsError(e) {
    const code = (e && e.code) || '';
    if (code === 'permission-denied')
      return 'Firestore: nincs jogosultság — a szabályokban engedélyezni kell a users/{uid}/apps/{app} helyet.';
    if (code === 'unavailable')
      return 'Firestore: nem elérhető (offline vagy nincs internet).';
    if (code === 'not-found' || code === 'failed-precondition')
      return 'Firestore: az adatbázis nincs létrehozva a Console-on (Create database).';
    return 'Firestore hiba: ' + (code || (e && e.message) || 'ismeretlen');
  }

  /* ── Generáció ── */
  const suffix = gen => gen ? '-g' + gen : '';
  const appRef = (uid, name) => _db.collection('users').doc(uid).collection('apps').doc(name);
  const mainRef = (uid, gen) => appRef(uid, 'hanziflow' + suffix(gen)), vocabRef = (uid, gen) => appRef(uid, 'hanziflow-szokincs' + suffix(gen)), markRef = uid => appRef(uid, 'hanziflow-torles');
  const stamp = () => firebase.firestore.FieldValue.serverTimestamp();
  async function readMark(tx, uid) {
    const snap = await tx.get(markRef(uid)), d = snap.exists ? snap.data() || {} : {};
    return { gen: num(d.gen), at: d.at && d.at.toMillis ? d.at.toMillis() : 0 };
  }
  const dropCloud = (tx, uid, gen) => { tx.delete(mainRef(uid, gen)); tx.delete(vocabRef(uid, gen)); };
  // Azé a fióké és abból a generációból való-e az itteni adat, amelyikkel egyeztetünk? Közben egy másik lap is válthatott fiókot vagy törölhetett.
  const owned = (uid, gen) => { const m = loadMeta(); return !_locked && !m.guest && m.uid === uid && num(m.gen) === gen; };

  // ── Szókincs: oda-vissza, saját dokumentumban ─────────
  //   Tranzakció: beolvassa a felhőt, szavanként összefésüli az itteni állapottal, és az eredményt írja vissza.
  //   Ha közben egy másik eszköz írt, a Firestore újrafuttatja. A helyi írás előtt még egyszer összefésül: a közben
  //   adott válaszok is megmaradnak.
  let _vocabSynced = null, _vocabBusy = null;
  function syncVocab(force) {
    const V = window.HanziFlowVocab;
    if (!_enabled || !_user || !V || _erasing || stale() || get(OFF_KEY)) return Promise.resolve();
    if (_vocabBusy) return _vocabBusy;
    if (!force && localStorage.getItem(VOCAB_KEY) === _vocabSynced) return Promise.resolve();
    const uid = _user.uid;
    if (!owned(uid, num(loadMeta().gen))) return Promise.resolve();            // még az előző fióké, vagy nem tartozik a fiókhoz
    let behind = false;
    _vocabBusy = _db.runTransaction(async tx => {
      const gen = (await readMark(tx, uid)).gen;
      behind = !owned(uid, gen);
      if (behind) return null;
      const ref = vocabRef(uid, gen), snap = await tx.get(ref), cloud = snap.exists ? (snap.data() || {}).vocab || null : null;
      if (!owned(uid, gen)) return null;
      const local = localStorage.getItem(VOCAB_KEY);
      if (!cloud && !local) return null;
      const merged = V.merge(cloud, local);
      if (merged !== cloud) tx.set(ref, { vocab: merged, updatedAt: stamp() });
      return { merged: merged, gen: gen };
    }).then(r => {
      if (!r || !_user || _user.uid !== uid || !owned(uid, r.gen)) return;
      const merged = r.merged, before = localStorage.getItem(VOCAB_KEY), now = V.merge(merged, before);
      _vocabSynced = merged;                               // ha közben új válasz jött, now ≠ merged: a következő kör viszi fel
      if (now !== before) {
        localStorage.setItem(VOCAB_KEY, now);
        window.dispatchEvent(new CustomEvent('hanziflow:vocab-synced'));
      }
    }).catch(e => {
      console.warn('[Sync] SZÓKINCS HIBA:', fsError(e), e);
      _emitStatus('error', fsError(e));
    }).then(() => { _vocabBusy = null; return behind ? sync(true) : undefined; });       // más generáció: a fő szinkron rendezi
    return _vocabBusy;
  }

  /* ── A fő dokumentum szinkronja ── */
  const signNow = () => { const m = loadMeta(); return hash(JSON.stringify([collectLocal(), m.by, m.set, m.tomb])); };

  // Más fiók lépett be ezen az eszközön: az előző fiók adata nem keveredhet az újéba. Félretesszük, és ha ő lép be újra, visszakapja, a kötésével
  // (uid, gen) együtt. A képernyő csak a törlési jel ellenőrzése után tud róla (_late): egy időközben törölt haladás fel sem villanhat.
  function adopt(uid) {
    const m = note();
    if (m.uid === uid) return;
    if (m.uid) {
      const keys = EXACT_KEYS.concat(DEVICE_KEYS, VOCAB_KEY, STAMP, META_KEY, BACKUP_KEY), kept = {}, back = obj(parse(get(ACCOUNT + uid)));
      keys.forEach(k => { if (get(k) !== null) kept[k] = get(k); });
      put(ACCOUNT + m.uid, JSON.stringify(kept));                              // ha nem fér el, kivétel: semmi nem változik
      keys.forEach(k => put(k, back[k]));
      put(ACCOUNT + uid, null);
      _vocabSynced = null; _sign = ''; _late = true;
    }
    const own = loadMeta();
    if (own.uid !== uid) {
      // először belépő eszköz: a fiókban mentett beállítás elsőbbséget kap, az itteni csak a hiányzót pótolja
      if (!m.uid && !m.lu) each(own.set, (k, x) => { x.m = 0; });
      // Ha a régi app szinkronizált itt (STAMP), és a lap megnyitásakor is ez a fiók volt belépve, az adat az övé, a 0. generációból (a régi app mást nem
      // ismer). Különben semmi nem igazolja, melyik fiók melyik generációjából való: a settle() dönt.
      Object.assign(own, { uid: uid, gen: 0 }, m.lu && !m.uid && _wasEmail && _wasEmail === _user.email ? {} : { guest: 1 });
    }
    saveMeta(own);
  }
  // Van-e itt olyan haladás, amelynek az elvesztése fájna? (A puszta beállítás nem az.)
  function progress() {
    const some = o => Object.keys(obj(o)).length > 0, read = k => parse(get(k)), V = obj(read(VOCAB_KEY));
    return (read(SESSIONS) || []).length > 0 || some(read(SRS)) || some(obj(read(PATH)).steps) || some(V.cards) || some(V.lessons)
      || Object.keys(PROFILES).some(k => num(obj(read(k)).totalAttempts) > 0 || some(obj(read(k)).tries))
      || Object.values(obj(read(DEVICE_KEYS[0]))).some(n => n > 0) || Object.values(obj(read(DEVICE_KEYS[1]))).some(l => (l || []).length > 0);
  }
  // Az itteni adat nem a felhő generációjából való: mi legyen vele? → 'wiped' (törölve, újratöltés) | 'apart' (a tanuló dönt) | 'again' (rendezve, új kör)
  function settle(mark) {
    const m = loadMeta();
    if (!m.guest && num(m.gen) < mark.gen) { wipe({ uid: m.uid, gen: mark.gen, told: { at: mark.at, here: 0 } }); return 'wiped'; }
    if (m.guest && mark.gen && progress()) { if (!m.apart || m.live !== mark.gen) { m.apart = m.apart || 1; m.live = mark.gen; saveMeta(m); } return 'apart'; }
    if (m.guest && mark.gen) { wipe({ uid: m.uid, gen: mark.gen }, true); _late = true; }      // üres eszköz: új néven indul, különben egy régi lap ide is írhatna
    else if (m.guest) { ['guest', 'apart', 'live'].forEach(k => delete m[k]); saveMeta(m); }
    return 'again';
  }
  // az eredeti mentés másolata, egyszer, az első összefésülés előtt; ha nem sikerül, szinkron sincs. Törlés után nincs mit megőrizni.
  function backup() {
    const m = loadMeta();
    if (get(BACKUP_KEY) !== null || m.guest || num(m.gen)) return;
    const data = {};
    EXACT_KEYS.concat(VOCAB_KEY, STAMP).forEach(k => { if (get(k) !== null) data[k] = get(k); });
    put(BACKUP_KEY, JSON.stringify({ ts: Date.now(), data: data }));
  }

  let _busy = null, _again = false;
  // force: akkor is egyeztet, ha itt nem változott semmi (a másik eszköz írhatott)
  function sync(force) {
    if (!_enabled || !_user || _erasing || stale() || get(OFF_KEY)) return Promise.resolve();
    if (_busy) { if (force) _again = true; return _busy; }
    try { note(); } catch (e) {}
    if (!force && signNow() === _sign) return Promise.resolve();
    _busy = (async () => { do { _again = false; await once(); } while (_again); })().then(() => { _busy = null; });
    return _busy;
  }
  // Egy tranzakció: előbb a törlési jel; az összefésülés csak akkor, ha az itteni adat ugyanabból a generációból való. Különben a jelet adja vissza.
  const exchange = (uid, email) => _db.runTransaction(async tx => {
    const mark = await readMark(tx, uid), gen = mark.gen, m = loadMeta();
    if (stale() || m.uid !== uid) return null;                                 // közben egy másik lap törölt vagy fiókot váltott: semmihez nem nyúlunk
    if (!owned(uid, gen)) {
      if (m.guest) return mark;                                                // innentől biztosan más generáció (m.gen ≠ gen)
      dropCloud(tx, uid, Math.min(gen, num(m.gen)));                           // a lezárt generáció maradéka, ha egy lazább szabály mellett odakerült volna
      if (num(m.gen) > gen) tx.set(markRef(uid), { gen: num(m.gen), at: stamp() });       // a szerver elvesztette a jelet (visszaállított adatbázis)
      return mark;
    }
    const ref = mainRef(uid, gen), snap = await tx.get(ref), doc = snap.exists ? snap.data() || {} : {}, data = obj(doc.data);
    if (!owned(uid, gen)) return null;
    const first = !gen && snap.exists && !doc.sync && !doc.before ? JSON.stringify(Object.assign({}, data, { [SESSIONS]: undefined })) : null;
    const cloud = { data: data, sync: doc.sync, at: doc.updatedAt && doc.updatedAt.toMillis ? doc.updatedAt.toMillis() : 0 };
    const extra = bytes(first || doc.before || ''), out = fit(merge(cloud, collectLocal(), note()), extra);
    // üres eszköz nem hoz létre dokumentumot: a teljes törlés után a felhőben csak a jel marad
    if ((snap.exists || Object.keys(out.data).length) && (out.sync !== doc.sync || Object.keys(out.data).some(k => out.data[k] !== data[k])))
      tx.set(ref, Object.assign({ data: out.data, sync: out.sync, updatedAt: stamp(), email: email }, first ? { before: first } : {}), { merge: true });
    return { gen: gen, data: out.data, sync: out.sync, extra: extra };
  });
  const redraw = () => { if (_late) { _late = false; window.dispatchEvent(new CustomEvent('hanziflow:synced')); } };
  async function once() {
    const uid = _user && _user.uid;
    if (!uid) return;
    _emitStatus('syncing');
    try {
      tidy();
      adopt(uid);
      for (let turn = 0; turn < 6; turn++) {
        backup();
        let r;
        // elutasítás: lehet, hogy a jel épp most változott, és a szabály már az új generációt nézi; egyszer elölről
        try { r = await exchange(uid, _user.email || null); } catch (e) { if (turn || !e || e.code !== 'permission-denied') throw e; continue; }
        if (_erasing || !r || !_user || _user.uid !== uid) { _emitStatus('idle', 'account-changed'); return; }
        if (r.data) {
          if (!owned(uid, r.gen)) { _emitStatus('idle', 'account-changed'); return; }
          apply(r); redraw();
          _emitStatus('synced', 'merged');
          return;
        }
        if (loadMeta().uid !== uid || stale()) { _emitStatus('idle', 'account-changed'); return; }
        const next = settle(r);
        if (next === 'wiped') { _emitStatus('idle', 'wiped'); restart(); return; }
        if (next === 'apart') { _sign = signNow(); redraw(); _emitStatus('apart'); return; }
      }
      throw { code: 'aborted' };
    } catch (e) {
      console.warn('[Sync] HIBA:', fsError(e), e);
      redraw();
      _emitStatus(e && e.code === 'unavailable' ? 'offline' : 'error', fsError(e));
    }
  }
  // Az egyeztetett állapot ide. Közben az oldalon érkezhetett új válasz: ezért nem felülír, hanem még egyszer összefésül.
  function apply(done) {
    const meta = note(), local = collectLocal(), now = merge({ data: done.data, sync: done.sync, at: 0 }, local, meta), S = JSON.parse(now.sync);
    Object.keys(PROFILES).forEach(k => {
      if (now.data[k]) meta.base[k] = countsOf(k, S.full[k]);
    });
    meta.by = S.by; meta.set = S.set; meta.tomb = S.tomb; meta.lu = Date.now();
    saveMeta(meta);
    put(STAMP, String(meta.lu));
    let changed = false;
    Object.keys(now.data).forEach(k => { if (now.data[k] !== local[k]) { put(k, now.data[k]); changed = true; } });
    const up = fit(now, done.extra);
    _sign = up.sync === done.sync && Object.keys(up.data).every(k => up.data[k] === done.data[k]) ? signNow() : '';
    if (changed) window.dispatchEvent(new CustomEvent('hanziflow:synced'));
  }

  function schedulePush() {
    try { note(); } catch (e) {}                                               // bejelentkezés nélkül is: a módosítás ideje számít
    if (!_enabled || !_user) return;
    clearTimeout(_pushTimer);
    _pushTimer = setTimeout(() => { sync(false); syncVocab(false); }, 3000);  // 3s debounce
  }
  async function syncNow() {
    await sync(true);
    await syncVocab(true);
  }

  /* ── Szándékos törlés ──
     erase(kulcs) a kulcs egész tartalma · erase(kulcs, azonosítók) csak a megadott körök (sessions_v1) vagy kérdések (srs_v1).
     Fiókhoz kötött eszközön törlési jel marad utána. Annyit töröl, amennyi itt látszott: a másik eszközön később szerzett eredmény megmarad. */
  const linked = () => { const m = loadMeta(); return !!((m.uid && !m.apart) || m.lu); };
  function erase(k, ids) {
    const m = note(), raw = parse(get(k)), now = Date.now(), times = {};
    if (k === SESSIONS) (Array.isArray(raw) ? raw : []).forEach(s => { times[s.id] = num(s.ts); });
    else if (k === SRS) each(raw, (id, x) => { times[id] = when(x); });
    else each(k === PATH ? obj(raw).steps : obj(raw).tries, (id, x) => { times[id] = num(x.ts); });
    if (linked()) {
      const t = { t: 0, x: {}, e: PROFILES[k] && !ids ? Math.max(now, num(obj(m.tomb[k]).e) + 1) : 0 };
      Object.keys(times).forEach(id => {
        if (ids ? ids.includes(id) : times[id] > now) t.x[id] = times[id]; else if (!ids) t.t = Math.max(t.t, times[id]);
      });
      m.tomb = mergeTomb(m.tomb, { [k]: t });
    }
    if (ids && (k === SRS || k === SESSIONS)) {
      if (k === SRS) ids.forEach(id => { delete raw[id]; });
      put(k, JSON.stringify(k === SRS ? raw : raw.filter(s => !ids.includes(s.id))));
    } else if (!ids) put(k, null);
    if (PROFILES[k] && !ids) { delete m.by[k]; delete m.base[k]; }
    saveMeta(m);
    schedulePush();
  }

  /* ── Visszaállítás (vészhelyzetre, a böngésző konzoljából; lépések: docs/szinkron-proba.md) ──
     Az eszköz és a felhő fő dokumentuma az első összefésülés előtti állapotába kerül, a szinkron pedig megáll a resume() hívásáig.
     Az összefésülés ezután újra lefuttatható, ugyanazzal az eredménnyel. */
  async function restoreBackup() {
    const saved = parse(get(BACKUP_KEY)), m = loadMeta();
    if (!isObj(saved) || !isObj(saved.data) || stale()) return false;
    // A mentés a 0. generációból való. Fiókhoz kötött eszközön előbb a törlési jelet kell látni: hálózat vagy belépés nélkül nincs visszaállítás.
    if (linked() && (!_enabled || !_user || m.uid !== _user.uid)) return false;
    put(OFF_KEY, '1');
    if (_busy) await _busy;
    let erased = num(m.gen) > 0;
    if (_enabled && _user && !erased) {
      try {
        await _db.runTransaction(async tx => {
          erased = (await readMark(tx, _user.uid)).gen > 0;
          if (erased) return;
          const ref = mainRef(_user.uid, 0), snap = await tx.get(ref), doc = snap.exists ? snap.data() || {} : {}, before = parse(doc.before);
          if (!before) return;
          if (obj(doc.data)[SESSIONS]) before[SESSIONS] = doc.data[SESSIONS];
          tx.set(ref, { data: before, updatedAt: stamp(), email: doc.email || null });
        });
      } catch (e) { console.warn('[Sync] A visszaállítás nem indult el:', fsError(e), e); put(OFF_KEY, null); return false; }
    }
    if (erased || stale()) { put(BACKUP_KEY, null); put(OFF_KEY, null); await sync(true); return false; }      // a tanuló azóta mindent törölt
    EXACT_KEYS.concat(VOCAB_KEY, STAMP).forEach(k => put(k, saved.data[k]));
    put(BACKUP_KEY, null);
    // a kötés megmarad: egy későbbi teljes törlés a visszaállított adatra is érvényes
    put(META_KEY, m.uid ? JSON.stringify(Object.assign({ uid: m.uid, gen: num(m.gen) }, m.guest ? { guest: 1 } : {})) : null);
    return true;
  }
  function resume() { put(OFF_KEY, null); return syncNow(); }

  /* ── „HanziFlow-adataim törlése" ──
     Egy tranzakció lépteti a jelet, és törli a két dokumentumot; utána itt is törlődik minden tanulói kulcs. A közös fiókhoz, a belépéshez és a NihonCore
     adataihoz nem nyúl. Siker után ez a lap zárolt: a hívónak azonnal új oldalt kell nyitnia.
     → { ok: true, already? } — already: egy másik eszközön már törölték (ekkor); az azóta szerzett haladás megmarad
       { ok: false, why } — offline | login | off (a szinkron áll) | apart (előbb dönteni kell az itteni haladásról) | denied | failed (semmi nem történt) |
                            unsure (a válasz elveszett: a következő szinkronkor derül ki) | busy
     eraseBlock() → ugyanez az ok előre, hálózat nélkül, vagy null */
  function eraseBlock() {
    const A = window.HanziFlowAuth;
    if (_erasing || stale()) return 'busy';
    if (get(OFF_KEY)) return 'off';
    if (!_user) return !(loadMeta().uid || linked() || (A && A.getCachedUser && A.getCachedUser())) ? null : A && A.isEnabled && A.isEnabled() ? 'login' : 'offline';
    if (!_enabled || (window.navigator && navigator.onLine === false)) return 'offline';
    return apart() ? 'apart' : null;
  }
  async function eraseAll() {
    const no = why => ({ ok: false, why: why }), block = eraseBlock();
    if (block) return no(block);
    if (!_user) {
      wipe({ uid: null, gen: 0, told: { at: Date.now(), here: 1 } });          // soha nem volt fiókhoz kötve: a felhőben nincs mit törölni
      return { ok: true };
    }
    const uid = _user.uid;
    if (!owned(uid, num(loadMeta().gen))) {                                    // most lépett be: előbb derüljön ki, kié és melyik generációból való az itteni adat
      await sync(true);
      if (_locked) {                                                           // lemaradt eszköz volt: a szinkron most törölte
        const key = named(META_KEY, get(EPOCH_KEY)), m = obj(parse(RAW.getItem(key))), at = obj(m.told).at || Date.now();
        RAW.setItem(key, JSON.stringify(Object.assign(m, { told: { at: at, here: 2 } })));
        return { ok: true, already: at };
      }
      if (!owned(uid, num(loadMeta().gen))) return no(loadMeta().apart ? 'apart' : 'failed');
    }
    const seen = num(loadMeta().gen);
    _erasing = true;
    clearTimeout(_pushTimer);
    try {
      let r;
      try {
        r = await _db.runTransaction(async tx => {
          const mark = await readMark(tx, uid);
          if (mark.gen > seen) return { gen: mark.gen, already: mark.at || Date.now() };
          dropCloud(tx, uid, mark.gen);
          if (seen > mark.gen) dropCloud(tx, uid, seen);
          tx.set(markRef(uid), { gen: seen + 1, at: stamp() });
          return { gen: seen + 1 };
        });
      } catch (e) {
        console.warn('[Sync] TÖRLÉS:', fsError(e), e);
        const denied = e && e.code === 'permission-denied';
        // elveszett válasz vagy elutasítás: a jel megmondja, megtörtént-e
        let mark;
        try { mark = await _db.runTransaction(tx => readMark(tx, uid)); } catch (x) { return no(denied ? 'denied' : 'unsure'); }
        if (mark.gen <= seen) return no(denied ? 'denied' : 'failed');
        r = { gen: mark.gen };
      }
      if (loadMeta().uid !== uid) RAW.removeItem(ACCOUNT + uid);               // közben egy másik lapon más lépett be: az ő adatához nem nyúlunk
      else if (!stale()) wipe({ uid: uid, gen: r.gen, told: r.already ? { at: r.already, here: 2 } : { at: Date.now(), here: 1 } });
      return Object.assign({ ok: true }, r.already ? { already: r.already } : {});
    } finally { _erasing = false; }
  }
  // Értesítés a teljes törlésről (egyszer): { at, here: 1 ezen az eszközön törölték | 0 egy másikon | 2 itt is kérte, de egy másikon már megtörtént }
  const told = () => obj(parse(get(META_KEY))).told || null;
  function toldSeen() { const m = loadMeta(); delete m.told; saveMeta(m); }
  // Fiók nélkül szerzett haladás olyan fiókban, ahol már volt teljes törlés: nem igazolható, hogy nem a törölt adat másolata, ezért a fiókhoz nem kerülhet.
  //   → null, vagy { kept: a tanuló már úgy döntött, hogy külön marad }
  const apart = () => { const m = loadMeta(); return m.apart && _user && m.uid === _user.uid ? { kept: m.apart === 2 } : null; };
  function keepApart() { const m = loadMeta(); if (m.apart) { m.apart = 2; saveMeta(m); } }
  // tiszta kezdés a fiókkal: az itteni, külön haladás törlődik; a következő szinkron letölti a fiókét. A lap utána zárolt.
  function startClean() { const m = loadMeta(); if (!m.apart || stale()) return false; wipe({ uid: m.uid, gen: num(m.live) }); return true; }

  // V19: a Firestore SDK lazy-betöltése — CSAK az első bejelentkezéskor
  //   (a ~300 KB firestore-compat nem terheli a bejelentkezés nélküli
  //    böngészést — ez a fő mobil-perf nyereség).
  let _firestoreLoading = null;
  async function ensureFirestore() {
    if (_enabled && _db) return true;
    if (window.location.protocol === 'file:') { _emitStatus('offline', 'file'); return false; }
    if (_firestoreLoading) return _firestoreLoading;
    _firestoreLoading = (async () => {
      try {
        // Ha az auth.js kitette a loader-t, használjuk; egyébként közvetlen
        if (typeof firebase === 'undefined' || !firebase.firestore) {
          if (window.HanziFlowLoadFB) {
            await window.HanziFlowLoadFB('firebase-firestore-compat.js');
          }
        }
        if (typeof firebase === 'undefined' || !firebase.firestore) {
          console.warn('[Sync] Firestore SDK nem tölthető be.');
          _emitStatus('offline', 'no-sdk');
          return false;
        }
        _db = firebase.firestore();
        _enabled = true;
        console.log('[Sync] Firestore lazy-betöltve (bejelentkezés után).');
        return true;
      } catch (e) {
        console.warn('[Sync] Firestore lazy-load hiba:', e);
        _emitStatus('error', e.message);
        return false;
      }
    })();
    return _firestoreLoading;
  }

  // ── Init ──────────────────────────────────────────────
  function init() {
    if (window.location.protocol === 'file:') { _emitStatus('offline', 'file'); return; }
    // NEM töltünk Firestore SDK-t most — csak az auth-állapotot követjük.
    // Ha az HanziFlowAuth még nem kész (lazy SDK), megvárjuk a ready()-t.
    let _attached = false;
    function attach() {
      if (_attached || !window.HanziFlowAuth) return;
      _attached = true;
      window.HanziFlowAuth.onChange(async user => {
        _user = user;
        if (user) {
          const ok = await ensureFirestore();   // ITT tölt a firestore SDK (lazy)
          if (!ok) return;
          await syncNow();     // belépés után egyeztetés
          startAutoPush();
        } else {
          stopAutoPush();
          _emitStatus('idle', 'logged-out');
        }
      });
    }
    // Ha az auth már elérhető, azonnal; egyébként várjuk meg a ready-t
    if (window.HanziFlowAuth && window.HanziFlowAuth.ready) {
      window.HanziFlowAuth.ready().then(attach);
      // Plusz azonnali attach is, hogy a már-bejelentkezett state ne maradjon le
      attach();
    } else {
      attach();
    }
  }

  // ── Auto-push (periodikus + tab-elhagyás) ─────────────
  let _intervalId = null;
  function startAutoPush() {
    stopAutoPush();
    _intervalId = setInterval(() => { sync(false); syncVocab(false); }, 30000);  // 30s
    document.addEventListener('visibilitychange', _onHide);
    window.addEventListener('beforeunload', _onUnload);
    window.addEventListener('online', syncNow);
  }
  function stopAutoPush() {
    if (_intervalId) clearInterval(_intervalId);
    _intervalId = null;
    document.removeEventListener('visibilitychange', _onHide);
    window.removeEventListener('beforeunload', _onUnload);
    window.removeEventListener('online', syncNow);
  }
  function _onHide() { if (document.visibilityState === 'hidden') { sync(false); syncVocab(false); } }
  function _onUnload() { sync(false); syncVocab(false); }

  try {                                                    // az oldal induló állapota, még mielőtt bármi írna bele
    note();
    const A = window.HanziFlowAuth, was = A && A.getCachedUser && A.getCachedUser();
    _wasEmail = was && was.email || null;
  } catch (e) {}
  // közben egy másik lap mindent törölt: ez a lap is újraindul (az írásokat a guard() akkor is megfogja, ha ez az esemény késik)
  window.addEventListener('storage', e => { if (!stale() && e.newValue !== null && GUARDED[e.key]) tidy(); });     // a régi app írása nem marad az eszközön
  window.addEventListener('pageshow', () => { stale(); });
  document.addEventListener('visibilitychange', () => { stale(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { try { note(); } catch (e) {} } });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    isEnabled: () => _enabled,
    pull: () => sync(true), push: sync, syncNow, syncVocab, schedulePush, onStatus, erase, linked, restoreBackup, resume,
    eraseAll, eraseBlock, told, toldSeen, apart, keepApart, startClean, locked: () => _locked,
    getUser: () => _user
  };
})();
