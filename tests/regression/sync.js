// A tanulói adatok felhő-szinkronja (js/sync.js) több eszközzel, hamis Firestore-ral, Node-ban, hálózat nélkül. Egy doboz = egy eszköz.
// A régi mentés a tests/fixtures/regi-mentes.json másolata; saját mentés próbája: tests/fixtures/sajat/*.json (nem kerül a repóba).
// A valódi Firebase-t és a szabályait ez nem próbálja.
const fs = require('fs'), path = require('path');
const box = require('../lib/vocab-box'), cloud = require('../lib/cloud'), { read, ROOT } = require('../lib/load');
const K = n => 'hanziflow_' + n, SES = K('sessions_v1'), SRS = K('srs_v1'), PATH = K('path_v1'), EXAM = K('exam_profile_v1'), TESTS = K('tests_profile_v1'), TONES = K('tones_profile_v1'), GOAL = K('goal_v1'), VOCAB = K('vocab_v1');
const KEYS = read('js/sync.js').match(/EXACT_KEYS = \[([\s\S]*?)\];/)[1].match(/'hanziflow_\w+'/g).map(k => k.slice(1, -1));
const DOC = 'users/u1/apps/hanziflow', MIN = 60000, DAY = 86400000, T0 = 1.8e12;
const tick = async () => { for (let i = 0; i < 30; i++) await new Promise(f => setImmediate(f)); };
const J = x => JSON.parse(x || 'null');
const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(i => [i, v[i]])) : v);

function world() {
  const clock = { now: T0 }, net = cloud(clock);
  let no = 0;
  function device(data, opt) {
    opt = opt || {};
    let cb = () => {}, me = null;
    const b = box(clock, Object.assign({ firebase: net.client(() => me), HanziFlowAuth: { onChange: f => { cb = f; } } }, opt.tabOf ? { localStorage: opt.tabOf.w.localStorage } : {}));
    if (opt.tabOf) b.data = opt.tabOf.data;                // második lap ugyanazon az eszközön: közös tároló
    Object.keys(data || {}).forEach(k => { b.data[k] = typeof data[k] === 'string' ? data[k] : JSON.stringify(data[k]); });
    b.status = [];
    b.open = file => { b.load(file || 'js/sync.js'); b.S = b.w.HanziFlowSync; b.S.onStatus(s => b.status.push(s)); };
    b.open(opt.old ? 'tests/fixtures/sync-regi.js' : null);
    b.login = async uid => { me = uid || 'u1'; cb({ uid: me, email: 'proba@pelda.hu' }); await tick(); };
    b.logout = () => { me = null; cb(null); };
    b.sync = async () => { await b.S.syncNow(); await tick(); };
    b.get = k => J(b.data[k]);
    const put = (k, v) => { b.data[k] = JSON.stringify(v); b.S.schedulePush(); };
    b.put = put;
    // ugyanúgy írnak, mint az oldalak (app.js)
    const round = (module, extra) => { const s = Object.assign({ id: 's' + clock.now + '-' + no++, ts: clock.now, module, mode: 'x', questionCount: 10, correctCount: 7 }, extra); put(SES, (b.get(SES) || []).concat(s)); return s; };
    const count = (o, id, n, c) => { const x = o[id] = o[id] || { attempts: 0, correct: 0 }; x.attempts += n; x.correct += c; };
    b.round = round;
    b.step = (id, best) => { const p = b.get(PATH) || { level: null, steps: {} }, was = p.steps[id] || {}; p.steps[id] = { best: Math.max(was.best || 0, best), done: !!was.done || best >= 0.6, ts: clock.now }; put(PATH, p); };
    b.level = l => { const p = b.get(PATH) || { level: null, steps: {} }; p.level = l; put(PATH, p); };
    b.srs = (id, ok) => { const all = b.get(SRS) || {}, c = all[id] || { box: 0, reps: 0, lapses: 0, lastTs: 0, nextDueTs: 0 }; c.reps++; if (ok) c.box = Math.min(5, c.box + 1); else { c.box = 0; c.lapses++; } c.lastTs = Math.max(clock.now, c.lastTs + 1); c.nextDueTs = c.lastTs + [0, 1, 3, 7, 14, 30][c.box] * DAY; all[id] = c; put(SRS, all); };
    b.drill = (tone, n, c) => { round('tones'); const p = b.get(TONES) || { toneStats: {}, totalAttempts: 0, totalCorrect: 0, bestStreak: 0 }; count(p.toneStats, tone, n, c); p.totalAttempts += n; p.totalCorrect += c; p.bestStreak = Math.max(p.bestStreak, c); put(TONES, p); };
    b.test = (id, pct, legacy) => { const s = round('tests', { score: pct }), g = Math.max(1, Math.ceil(pct / 20)), n = Math.round(pct / 10), p = b.get(TESTS) || { tests: {}, partStats: {}, recent: {}, totalAttempts: 0, totalCorrect: 0 }, was = p.tests[id];
      p.tests[id] = { best: Math.max(was ? was.best : 0, pct), grade: Math.max(was ? was.grade : 1, g), last: pct, lastGrade: g, attempts: (was ? was.attempts : 0) + 1, lastTs: s.ts };
      count(p.partStats, 'Szavak', 10, n); p.totalAttempts += 10; p.totalCorrect += n; p.recent[id] = [s.id];
      if (!legacy) (p.tries = p.tries || {})[s.id] = { k: id, ts: s.ts, p: pct, g, s: { Szavak: [10, n] } };
      put(TESTS, p); return s; };
    b.exam = (lv, score, legacy) => { const s = round('exam', { score }), n = Math.round(score / 20), p = b.get(EXAM) || { sectionStats: {}, best: {}, last: {}, exams: {}, recent: {}, totalAttempts: 0, totalCorrect: 0 };
      count(p.sectionStats, 'Hallás', 10, n); p.totalAttempts += 10; p.totalCorrect += n; p.best[lv] = Math.max(p.best[lv] || 0, score); p.last[lv] = score; p.exams[lv] = (p.exams[lv] || 0) + 1; p.recent[lv] = [s.id];
      if (!legacy) (p.tries = p.tries || {})[s.id] = { k: lv, ts: s.ts, p: score, s: { Hallás: [10, n] } };
      put(EXAM, p); return s; };
    b.steps = () => Object.keys((b.get(PATH) || { steps: {} }).steps).sort().join();
    return b;
  }
  return { clock, net, device, doc: () => net.docs[DOC], at: ms => { clock.now += ms; } };
}
const state = b => KEYS.filter(k => k in b.data).map(k => k + '=' + canon(J(b.data[k]))).join('\n');

module.exports = async function (D, P, rep) {
  async function scene(name, f) {
    let ok = true;
    const check = (id, good, detail) => { ok = rep.check('szinkron:' + id, good, detail === undefined ? '' : typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 600)) && ok; };
    try { await f(check); } catch (e) { check(name + ':lefutott', false, String(e && e.stack || e)); }
    rep.feature('Adatszinkron (hamis Firestore)', name, ok ? 'verified' : 'failed');
  }
  const own = path.join(ROOT, 'tests/fixtures/sajat');
  const saves = [['régi mentés', J(read('tests/fixtures/regi-mentes.json'))]].concat(fs.existsSync(own) ? fs.readdirSync(own).filter(f => f.endsWith('.json')).map(f => [f, J(read('tests/fixtures/sajat/' + f))]) : []);

  await scene('új, üres fiók: a helyi haladás felkerül és változatlan', async check => {
    for (const [n, save] of saves) {
      const w = world(), a = w.device(save), was = Object.assign({}, a.data);
      await a.login();
      check('üres-fiók:helyi:' + n, Object.keys(was).every(k => a.data[k] === was[k] || k === K('sync_v2')), Object.keys(was).filter(k => a.data[k] !== was[k]));
      check('üres-fiók:felhő:' + n, KEYS.filter(k => k in was).every(k => w.doc().data[k] === was[k]), 'hiányos feltöltés');
    }
    const w = world(), a = w.device(); await a.login();
    check('üres-fiók:üres-eszköz', !KEYS.some(k => k in a.data), Object.keys(a.data));
  });

  await scene('meglévő felhős mentés, új eszköz', async check => {
    for (const [n, save] of saves) {
      const w = world(), data = Object.fromEntries(KEYS.filter(k => k in save).map(k => [k, JSON.stringify(save[k])]));
      w.net.docs[DOC] = { data, updatedAt: T0 - DAY };
      const a = w.device(); await a.login();
      check('letöltés:' + n, Object.keys(data).every(k => a.data[k] === data[k]), Object.keys(data).filter(k => a.data[k] !== data[k]));
    }
  });

  await scene('fiók nélküli helyi tanulás, majd belépés', async check => {
    const w = world(), a = w.device();
    a.step('l1', 0.8); a.step('l2', 0.7); a.level('zero'); a.drill('1. tónus', 10, 6); a.test('h1a', 90); a.srs('q1', true); a.put(GOAL, { daily: 40 });
    await a.login();
    w.at(MIN); const b = w.device();
    b.step('l1', 0.9); b.step('l3', 0.8); b.step('l4', 0.4); b.drill('1. tónus', 5, 5); b.test('h1a', 60); b.put(GOAL, { daily: 10 });
    await b.login();
    const p = b.get(PATH);
    check('belépés:út', b.steps() === 'l1,l2,l3,l4' && p.steps.l1.best === 0.9 && !p.steps.l4.done && p.level === 'zero', p);
    check('belépés:számok', b.get(TONES).toneStats['1. tónus'].attempts === 15 && b.get(TONES).totalCorrect === 11, b.get(TONES));
    const t = b.get(TESTS).tests.h1a;
    check('belépés:jegy', t.best === 90 && t.last === 60 && t.attempts === 2 && b.get(TESTS).totalAttempts === 20, b.get(TESTS));
    check('belépés:cél', b.get(GOAL).daily === 40, 'először belépő eszközön a fiók beállítása maradjon');
    // ugyanez a frissítés előtti (azonosító nélküli) adatokkal: a soha nem szinkronizált eszköz válaszai külön számítanak
    const w2 = world(), c = w2.device(), d = w2.device();
    c.test('h1a', 70, true); w2.at(MIN); d.test('h1a', 90, true); d.exam('hsk1', 120, true);
    const plain = [c, d].map(x => { const y = Object.assign({}, x.data); delete y[K('sync_v2')]; return y; }), c2 = w2.device(plain[0]), d2 = w2.device(plain[1]);
    await c2.login(); await d2.login(); await c2.sync();
    check('belépés:azonosító-nélküli', c2.get(TESTS).tests.h1a.attempts === 2 && c2.get(TESTS).tests.h1a.best === 90 && c2.get(EXAM).best.hsk1 === 120 && state(c2) === state(d2), c2.get(TESTS));
  });

  await scene('két eszköz egyidejű módosítása', async check => {
    const w = world(), a = w.device(); a.step('l1', 0.8); a.drill('1. tónus', 10, 5); a.srs('q', true); await a.login();
    const b = w.device(); await b.login();
    w.at(MIN); a.step('l2', 0.9); a.drill('1. tónus', 10, 10); a.exam('hsk1', 100); a.test('h1a', 40); a.srs('q', true); a.put(GOAL, { daily: 10 }); a.put(K('exam_settings_v1'), { level: 'hsk2' });
    w.at(MIN); b.step('l3', 0.9); b.drill('2. tónus', 10, 1); b.exam('hsk1', 160); b.test('h1a', 80); b.srs('q', false); b.put(GOAL, { daily: 60 });
    // a B éppen az A olvasása és írása között ír
    w.net.hooks.between = () => b.sync();
    await a.sync(); await b.sync();
    check('két-eszköz:azonos', state(a) === state(b), 'a két eszköz állapota eltér');
    check('két-eszköz:út', a.steps() === 'l1,l2,l3', a.steps());
    check('két-eszköz:számok', a.get(TONES).totalAttempts === 30 && a.get(TONES).totalCorrect === 16 && a.get(TONES).toneStats['1. tónus'].attempts === 20, a.get(TONES));
    check('két-eszköz:vizsga', a.get(EXAM).exams.hsk1 === 2 && a.get(EXAM).best.hsk1 === 160 && a.get(EXAM).last.hsk1 === 160 && Object.keys(a.get(EXAM).tries).length === 2, a.get(EXAM));
    check('két-eszköz:dolgozat', a.get(TESTS).tests.h1a.attempts === 2 && a.get(TESTS).tests.h1a.lastGrade === 4, a.get(TESTS));
    const q = a.get(SRS).q;
    check('két-eszköz:ismétlés', q.box === 0 && q.lapses === 1 && q.reps === 2 && q.nextDueTs === q.lastTs, q);   // a későbbi, rövidebb időközű állapot, egészben
    check('két-eszköz:beállítás', a.get(GOAL).daily === 60 && b.get(K('exam_settings_v1')).level === 'hsk2', [a.get(GOAL), b.get(K('exam_settings_v1'))]);
    check('két-eszköz:napló', a.get(SES).length === 7 && new Set(a.get(SES).map(s => s.id)).size === 7, a.get(SES).length);
    const n = w.net.writes; await a.sync(); await b.sync(); await a.sync();
    check('két-eszköz:nyugalom', w.net.writes === n && state(a) === state(b), 'változás nélkül is írt: ' + (w.net.writes - n));
  });

  await scene('későn visszatérő eszköz', async check => {
    const w = world(), a = w.device(); a.step('l1', 0.8); a.drill('1. tónus', 10, 5); a.exam('hsk1', 80); await a.login();
    const b = w.device(); await b.login();
    w.at(DAY); b.step('l2', 0.7); b.drill('1. tónus', 4, 4); b.put(GOAL, { daily: 10 });          // offline marad
    for (let i = 3; i < 9; i++) { w.at(DAY * 10); a.step('l' + i, 0.9); a.drill('1. tónus', 10, 5); a.exam('hsk1', 100 + i); a.put(GOAL, { daily: 40 }); await a.sync(); }
    b.open(); await b.login(); await a.sync();
    check('késői:út', a.steps() === 'l1,l2,l3,l4,l5,l6,l7,l8' && state(a) === state(b), a.steps());
    check('késői:számok', a.get(TONES).totalAttempts === 74 && a.get(EXAM).exams.hsk1 === 7 && a.get(EXAM).last.hsk1 === 108, [a.get(TONES), a.get(EXAM)]);
    check('késői:beállítás', a.get(GOAL).daily === 40, 'a régebbi módosítás nyert');
  });

  await scene('régi app-változat ugyanazon a fiókon', async check => {
    // két régi eszköz, majd az egyik frissül; a másik a main mostani szinkronjával megy tovább
    const w = world(), a0 = w.device({}, { old: true }); a0.step('l1', 0.8); a0.drill('1. tónus', 10, 5); a0.test('h1a', 50, true); await a0.login();
    const o = w.device({}, { old: true }); await o.login();
    w.at(MIN); const a = w.device(a0.data); await a.login();                                         // frissült
    check('régi-app:átvétel', a.get(TONES).totalAttempts === 10 && a.get(TESTS).tests.h1a.attempts === 1, 'a közös múlt duplázódott');
    w.at(MIN); a.step('l2', 0.9); a.drill('1. tónus', 10, 10); a.test('h1a', 90); await a.sync();
    w.at(MIN); await o.sync(); w.at(MIN); o.drill('2. tónus', 6, 3); o.step('l3', 0.9); o.test('h1a', 70, true); await o.S.push(true);   // a régi app kör után feltölt
    w.at(MIN); await a.sync();
    check('régi-app:vegyes', a.steps() === 'l1,l2,l3' && a.get(TONES).totalAttempts === 26 && a.get(TESTS).tests.h1a.attempts === 3 && a.get(TESTS).tests.h1a.best === 90 && a.get(TESTS).tests.h1a.last === 70, [a.steps(), a.get(TONES), a.get(TESTS)]);
    // a régi eszköz friss letöltés nélkül felülírja a felhőt: az A eszköz eltűnése után sem vész el semmi
    a.step('l5', 0.9); a.exam('hsk1', 150); await a.sync();
    w.at(MIN); o.step('l4', 0.9); await o.S.push(true);
    const c = w.device(); await c.login();
    check('régi-app:felülírás', c.steps() === 'l1,l2,l3,l4,l5' && c.get(EXAM).best.hsk1 === 150, c.steps());
    w.at(MIN); const o2 = w.device(o.data); await o2.login();                                        // végül az is frissül
    check('régi-app:frissül', o2.get(TONES).totalAttempts === 26 && state(o2) === state(c), o2.get(TONES));
    // visszaállás: az új változat adatát a régi app hiánytalanul olvassa, és az oda-vissza váltás nem dupláz
    const back = w.device({}, { old: true }); await back.login();
    check('régi-app:visszaállás', back.steps() === 'l1,l2,l3,l4,l5' && back.get(TONES).totalAttempts === 26, back.steps());
    w.at(MIN); o2.drill('3. tónus', 5, 5); await o2.sync();
    w.at(MIN); c.open('tests/fixtures/sync-regi.js'); await c.login();
    w.at(MIN); c.open(); await c.login();
    check('régi-app:oda-vissza', c.get(TONES).totalAttempts === 31 && c.get(TONES).toneStats['3. tónus'].attempts === 5, c.get(TONES));
  });

  await scene('két lap ugyanazon az eszközön', async check => {
    const w = world(), a = w.device(); a.drill('1. tónus', 10, 5); await a.login();
    const tab = w.device({}, { tabOf: a }); await tab.login();
    w.at(MIN); a.drill('1. tónus', 10, 5); w.at(1); tab.drill('2. tónus', 5, 5); a.step('l1', 0.9); tab.step('l2', 0.9);
    w.net.hooks.between = async () => { w.at(1); tab.drill('3. tónus', 1, 1); await tab.sync(); };
    await Promise.all([a.sync(), tab.sync()]); await a.sync(); await tab.sync();
    const b = w.device(); await b.login();
    check('két-lap', b.get(TONES).totalAttempts === 26 && b.steps() === 'l1,l2' && b.get(SES).length === 4 && state(a) === state(b), b.get(TONES));
  });

  await scene('offline újrapróbálkozás', async check => {
    const w = world(), a = w.device(); a.drill('1. tónus', 10, 5); await a.login();
    w.at(MIN); a.drill('1. tónus', 10, 5); a.exam('hsk1', 100); a.step('l1', 0.9);
    const was = state(a);
    w.net.hooks.fail = 'unavailable'; a.status.length = 0; await a.sync(); await a.sync();
    check('offline:helyi', state(a) === was && a.status.includes('offline') && !a.status.includes('synced'), a.status);
    w.net.hooks.fail = null; w.net.hooks.lost = true; await a.sync();                               // az írás célba ért, a visszaigazolás nem
    a.drill('1. tónus', 1, 1); await a.sync(); await a.sync();
    const b = w.device(); await b.login();
    check('offline:nem-dupláz', b.get(TONES).totalAttempts === 21 && b.get(EXAM).exams.hsk1 === 1 && b.get(SES).length === 4 && state(a) === state(b), b.get(TONES));
    w.net.hooks.fail = 'permission-denied'; a.status.length = 0; a.step('l2', 0.9); await a.sync(); w.net.hooks.fail = null;
    check('offline:elutasítva', a.status.includes('error') && !a.status.includes('synced') && a.steps() === 'l1,l2', a.status);
    // szinkron közben érkező válasz
    w.net.hooks.between = async () => { w.at(1000); a.drill('4. tónus', 3, 3); a.step('l3', 0.9); };
    await a.sync(); await a.S.push(false); await tick(); await b.sync();
    check('offline:közben', b.steps() === 'l1,l2,l3' && b.get(TONES).totalAttempts === 24 && state(a) === state(b), b.get(TONES));
  });

  await scene('elveszett felhő-dokumentum', async check => {
    const w = world(), a = w.device(); a.drill('1. tónus', 10, 5); a.exam('hsk1', 100); await a.login();
    const b = w.device(); await b.login(); w.at(MIN); b.drill('1. tónus', 10, 10); await b.sync(); await a.sync();
    const was = state(a); delete w.net.docs[DOC];
    await a.sync();
    check('elveszett-felhő:helyi', state(a) === was, a.get(TONES));
    await b.sync(); await a.sync();
    check('elveszett-felhő:nem-dupláz', state(a) === was && state(b) === was, [a.get(TONES), b.get(TONES)]);
  });

  await scene('szándékos törlés és nullázás', async check => {
    const w = world(), a = w.device(); a.round('lesson'); a.round('lesson'); a.srs('q1', true); a.srs('q2', true); a.drill('1. tónus', 10, 5); a.exam('hsk1', 100); a.step('l1', 0.9);
    a.V.review({ id: '水|shuǐ', lessons: [1] }, 3); await a.login();
    const b = w.device(), late = w.device(); await b.login(); await late.login();
    const old = w.device(b.data, { old: true });
    w.at(MIN); late.round('lesson'); late.srs('q2', false);                                          // offline, a törlés előtt
    w.at(MIN); b.round('lesson');                                                                    // a törlő eszköz még nem látta
    w.at(MIN); a.S.erase(SES); await a.sync();
    check('törlés:felhő', !(SES in a.data) || a.get(SES).length === 0, a.data[SES]);
    await b.sync(); await a.sync();
    check('törlés:nem-látott', a.get(SES).length === 1 && b.get(SES).length === 1, [a.get(SES), b.get(SES)]);
    w.at(MIN); await old.login(); await a.sync(); await late.sync(); await b.sync(); await a.sync();
    check('törlés:nem-tér-vissza', a.get(SES).length === 2 && state(a) === state(b) && a.steps() === 'l1' && a.get(EXAM).best.hsk1 === 100, a.get(SES));
    w.at(MIN); a.round('lesson'); await a.sync(); await b.sync();
    check('törlés:utána-új', b.get(SES).length === 3, b.get(SES).length);
    a.S.erase(SRS, ['q1']); await a.sync(); await b.sync(); await late.sync();
    check('törlés:egy-kérdés', !b.get(SRS).q1 && !!b.get(SRS).q2 && !late.get(SRS).q1, b.get(SRS));
    w.at(MIN); b.srs('q1', true); await b.sync(); await a.sync();
    check('törlés:újratanulva', a.get(SRS).q1.reps === 1, a.get(SRS).q1);
    // modulprofil nullázása: a régi számok egyik eszközről sem jönnek vissza, az új válaszok számítanak
    w.at(MIN); a.S.erase(TONES); a.S.erase(EXAM); await a.sync();
    a.drill('1. tónus', 3, 1); await a.sync(); await late.sync(); await old.sync(); await b.sync(); await a.sync();
    check('nullázás:számok', a.get(TONES).totalAttempts === 3 && b.get(TONES).totalAttempts === 3 && late.get(TONES).totalAttempts === 3 && !a.get(EXAM).best.hsk1, [a.get(TONES), a.get(EXAM)]);
    w.at(MIN); b.drill('2. tónus', 4, 4); await b.sync(); await a.sync();
    check('nullázás:utána-új', a.get(TONES).totalAttempts === 7 && state(a) === state(b), a.get(TONES));
    w.at(MIN); a.V.clear(); await a.sync(); await late.sync(); await b.sync();
    check('nullázás:szókincs', !Object.keys(b.V.load().cards).length && !Object.keys(late.V.load().cards).length, b.data[VOCAB]);
    w.at(MIN); b.V.review({ id: '水|shuǐ', lessons: [1] }, 3); await b.sync(); await a.sync();
    check('nullázás:szókincs-új', a.V.load().cards['水|shuǐ'].n === 1, a.data[VOCAB]);
    // fiókhoz nem kötött eszköz törlése a fiók adatát nem érinti
    const guest = w.device(); guest.round('lesson'); w.at(MIN); guest.S.erase(SES); await guest.login();
    check('törlés:vendég', guest.get(SES).length === a.get(SES).length && guest.get(SES).length > 0, guest.get(SES).length);
  });

  await scene('a szókincs kártyáinak ütemezése egészben mozog', async check => {
    const w = world(), a = w.device(), id = { id: '茶|chá', lessons: [1] }; a.V.review(id, 4); await a.login();
    const b = w.device(); await b.login();
    w.at(DAY * 9); a.V.review(id, 4); w.at(MIN); b.V.review(id, 1);
    const want = canon(b.V.load().cards[id.id]), long = a.V.load().cards[id.id].due;
    await b.sync(); await a.sync(); await b.sync();
    const got = a.V.load().cards[id.id];
    check('fsrs:későbbi', canon(got) === want && canon(b.V.load().cards[id.id]) === want && got.due < long && got.l === 1, got);
    const x = JSON.stringify({ cards: { q: { s: 1, d: 5, due: 9, t: 5, n: 2, l: 0, f: 1 } }, lessons: {} }), y = JSON.stringify({ cards: { q: { s: 3, d: 4, due: 7, t: 5, n: 2, l: 1, f: 1 } }, lessons: {} });
    check('fsrs:sorrendfüggetlen', canon(J(a.V.merge(x, y))) === canon(J(a.V.merge(y, x))) && [canon(J(x)), canon(J(y))].includes(canon(J(a.V.merge(x, y)))), a.V.merge(x, y));
  });

  await scene('a régi mentés átalakítása visszafordítható és ismételhető', async check => {
    for (const [n, save] of saves) {
      const w = world(), local = Object.fromEntries(Object.keys(save).map(k => [k, JSON.stringify(save[k])]));
      const other = J(local[PATH]); other.steps['l9-lesson'] = { best: 1, done: true, ts: 5 };
      w.net.docs[DOC] = { data: { [PATH]: JSON.stringify(other), [TONES]: local[TONES], [SES]: '[]' }, updatedAt: T0 - DAY };
      local[K('sync_updatedAt')] = String(T0 - DAY * 2);
      const before = canon(w.net.docs[DOC].data), a = w.device(local);
      await a.login();
      const first = state(a), data = canon(w.doc().data);
      check('átalakítás:eredmény:' + n, a.steps().includes('l9-lesson') && Object.keys(save[PATH].steps).every(s => a.steps().includes(s)) && a.data[TONES] === local[TONES], a.steps());
      for (let i = 0; i < 3; i++) { a.open(); await a.login(); }
      check('átalakítás:ismételve-változatlan:' + n, state(a) === first && canon(w.doc().data) === data, 'az ismételt futás változtatott');
      check('átalakítás:visszaállt:' + n, await a.S.restoreBackup() === true && KEYS.every(k => a.data[k] === local[k]) && a.data[K('sync_updatedAt')] === local[K('sync_updatedAt')], KEYS.filter(k => a.data[k] !== local[k]));
      const cloudBack = Object.assign({}, w.doc().data, { [SES]: '[]' });
      check('átalakítás:felhő-visszaállt:' + n, canon(cloudBack) === before && !w.doc().sync, 'a felhő nem az eredeti');
      a.open(); await a.login();
      check('átalakítás:szünetel:' + n, !w.doc().sync && KEYS.every(k => a.data[k] === local[k]), 'visszaállítás után magától újraindult');
      await a.S.resume(); await tick();
      check('átalakítás:újra:' + n, state(a) === first, 'a megismételt átalakítás mást adott');
    }
  });

  await scene('másik fiók ugyanazon az eszközön', async check => {
    const w = world(), a = w.device(); a.step('l1', 0.9); a.drill('1. tónus', 10, 5); a.V.review({ id: '水|shuǐ', lessons: [1] }, 3); await a.login('u1');
    a.logout(); a.step('l2', 0.9);
    const was = state(a), vocab = a.data[VOCAB];
    await a.login('u2');
    check('fiókváltás:nem-keveredik', !(PATH in a.data) && !(VOCAB in a.data) && !(PATH in (w.net.docs['users/u2/apps/hanziflow'] || { data: {} }).data), a.data[PATH] || a.data[VOCAB]);
    a.step('l7', 0.9); await a.sync(); a.logout(); await a.login('u1');
    check('fiókváltás:visszakapja', state(a) === was && a.data[VOCAB] === vocab && !J(w.doc().data[PATH]).steps.l7, a.steps());
    await a.login('u2');
    check('fiókváltás:másik-is', a.steps() === 'l7', a.steps());
  });

  // Véletlen műveletsorok 2–4 eszközzel, kihagyásokkal, ütközésekkel, elveszett visszaigazolással. A végén minden eszköznek
  // pontosan azt kell mutatnia, ami a műveletek listájából kézzel számolva kijön.
  await scene('fiókváltás közben hiba vagy másik lap', async check => {
    // megtelt tároló: az előző fiók adata nem tehető félre → semmi nem változik, és az új fiókba sem kerül belőle semmi
    const w = world(), a = w.device(); a.step('l1', 0.9); a.drill('1. tónus', 10, 5); a.V.review({ id: '水|shuǐ', lessons: [1] }, 3);
    await a.login(); a.logout();
    const was = state(a) + a.data[VOCAB], ls = a.w.localStorage, set = ls.setItem;
    ls.setItem = (k, v) => { if (k.startsWith('hanziflow_account_')) throw new Error('QuotaExceededError'); return set.call(ls, k, v); };
    await a.login('u2'); await a.sync();
    check('fiókváltás:megtelt-tároló', state(a) + a.data[VOCAB] === was && !Object.keys(w.net.docs).some(p => p.startsWith('users/u2')) && a.status.includes('error'), Object.keys(w.net.docs));
    ls.setItem = set; await a.sync();
    check('fiókváltás:újra-sikerül', !(PATH in a.data) && !(VOCAB in a.data), Object.keys(a.data));
    // a szinkron olvasása és írása közt egy másik lap fiókot vált: egyik fiók adata sem kerül a másikéba
    const x = world(), c = x.device(), seen = k => JSON.stringify(Object.keys(x.net.docs).filter(p => p.startsWith('users/' + k)).map(p => x.net.docs[p]));
    c.step('l1', 0.9); c.V.review({ id: '水|shuǐ', lessons: [1] }, 3); await c.login();
    const d = x.device(null, { tabOf: c });
    c.step('l2', 0.9);
    x.net.hooks.between = async () => { await d.login('u2'); d.step('l9', 0.9); await d.sync(); };
    await c.sync();
    check('fiókváltás:másik-lap', J(x.doc().data[PATH]).steps.l1 && !J(x.doc().data[PATH]).steps.l9 && !/l1|l2|水/.test(seen('u2')) && /l9/.test(seen('u2')), seen('u2'));
    check('fiókváltás:másik-lap-helyi', d.steps() === 'l9' && !(VOCAB in d.data), [d.steps(), d.data[VOCAB]]);
  });

  await scene('véletlen műveletsorok', async check => {
    let seed = +process.env.SYNC_SEED || 7, bad = [];
    const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
    for (let run = 0; run < (+process.env.SYNC_RUNS || 120) && !bad.length; run++) {
      const w = world(), dev = [], truth = { steps: {}, tones: 0, ok: 0, tests: [], srs: {}, ses: [], goal: null };
      const add = async () => { const d = w.device(); dev.push(d); await d.login(); };
      await add(); await add();
      for (let i = 0; i < 40; i++) {
        w.at(1000 + rnd(DAY)); const d = dev[rnd(dev.length)], x = rnd(10), pct = 10 * rnd(11), seen = d.get(SES) || [];
        if (x === 0) { const id = 'l' + rnd(8); d.step(id, pct / 100); const s = truth.steps[id] = truth.steps[id] || { best: 0, done: false }; s.best = Math.max(s.best, pct / 100); s.done = s.done || pct >= 60; }
        else if (x === 1) { d.drill('t' + rnd(3), 10, pct / 10); truth.tones += 10; truth.ok += pct / 10; }
        else if (x === 2) truth.tests.push(d.test('h' + rnd(3), pct));
        else if (x === 3) { const id = 'q' + rnd(5); d.srs(id, rnd(2)); truth.srs[id] = canon(d.get(SRS)[id]); }
        else if (x === 4) { d.put(GOAL, { daily: 1 + i }); truth.goal = 1 + i; }
        else if (x === 5 && rnd(4) === 0) { d.S.erase(SES); const t = Math.max(0, ...seen.map(s => s.ts)); truth.cut = Math.max(truth.cut || 0, t); }
        else if (x === 6 && dev.length < 4) await add();
        else if (x === 7) { w.net.hooks.lost = true; await d.sync(); w.net.hooks.lost = false; }
        else if (x === 8) { const e = dev[rnd(dev.length)]; if (e !== d) w.net.hooks.between = () => e.sync(); await d.sync(); w.net.hooks.between = null; }
        else await d.sync();
        const last = (d.get(SES) || []).slice(-1)[0]; if ((x === 1 || x === 2) && last) truth.ses.push(last);
      }
      for (let i = 0; i < 2; i++) for (const d of dev) await d.sync();
      const a = dev[0], steps = (a.get(PATH) || { steps: {} }).steps, T = a.get(TESTS) || { tests: {}, totalAttempts: 0 }, fail = (n, v) => bad.push(`${run}. sor, ${n}: ${JSON.stringify(v).slice(0, 300)}`);
      if (dev.some(d => state(d) !== state(a))) fail('eltérő eszközök', dev.map(d => KEYS.filter(k => canon(d.get(k)) !== canon(a.get(k)))));
      if (canon(Object.fromEntries(Object.keys(steps).map(i => [i, { best: steps[i].best, done: steps[i].done }]))) !== canon(truth.steps)) fail('út', [steps, truth.steps]);
      const tn = a.get(TONES) || { totalAttempts: 0, totalCorrect: 0 };
      if (tn.totalAttempts !== truth.tones || tn.totalCorrect !== truth.ok) fail('számlálók', [tn, truth.tones, truth.ok]);
      const by = {}; truth.tests.forEach((s, i) => { const id = Object.keys(T.tests).find(k => T.tries && T.tries[s.id] && T.tries[s.id].k === k); (by[id] = by[id] || []).push(s); });
      Object.keys(by).forEach(id => { const l = by[id], t = T.tests[id]; if (!t || t.attempts !== l.length || t.best !== Math.max(...l.map(s => s.score)) || t.last !== l[l.length - 1].score) fail('dolgozat', [id, t]); });
      if (T.totalAttempts !== truth.tests.length * 10) fail('dolgozatszám', T);
      if (Object.keys(truth.srs).some(i => canon((a.get(SRS) || {})[i]) !== truth.srs[i])) { /* a később adott válasz más eszköz régebbi állapotára épülhetett: a teljes állapot akkor is az övé */ fail('ismétlés', [a.get(SRS), truth.srs]); }
      if (truth.goal && (a.get(GOAL) || {}).daily !== truth.goal) fail('cél', [a.get(GOAL), truth.goal]);
      const want = truth.ses.filter(s => s.ts > (truth.cut || 0)).map(s => s.id).join(); if ((a.get(SES) || []).map(s => s.id).join() !== want) fail('napló', [(a.get(SES) || []).length, want.split(',').length]);
      const n = w.net.writes; for (const d of dev) await d.sync(); if (w.net.writes !== n) fail('nyugalom', w.net.writes - n);
    }
    check('véletlen', !bad.length, bad.join('\n'));
  });

  await scene('a dokumentum mérete korlátos', async check => {
    const w = world(), a = w.device(); a.data[SES] = JSON.stringify(Array.from({ length: 6000 }, (x, i) => ({ id: 's' + i, ts: T0 - DAY + i, module: 'lesson', mode: 'check', questionCount: 10, correctCount: 9, wrongCount: 1, durationMs: 240000, score: 90, errorCodes: [], partial: false })));
    a.step('l1', 0.9); await a.login();
    const list = J(w.doc().data[SES]);
    check('méret', JSON.stringify(w.doc()).length < 1000000 && list.length > 2000 && list[list.length - 1].id === 's5999', [JSON.stringify(w.doc()).length, list.length]);
    check('méret:helyi-napló', a.get(SES).length === 6000, 'a felhő korlátja miatt a helyi naplóból is eltűntek körök: ' + a.get(SES).length);
    const n = w.net.writes; await a.sync(); await a.sync();
    check('méret:nyugalmi', w.net.writes === n, 'változás nélkül is ír: ' + (w.net.writes - n));
    a.round('tones'); await a.sync(); const c = J(w.doc().data[SES]);
    check('méret:új-kör', c[c.length - 1].id === a.get(SES)[6000].id && a.get(SES).length === 6001, c.length);
    // a Firestore bájtban mér: ékezetes és kínai szövegnél a dokumentum így is beleférjen az 1 MiB-ba
    const z = world(), e = z.device(); e.data[SES] = JSON.stringify(Array.from({ length: 3000 }, (x, i) => ({ id: 's' + i, ts: T0 - DAY + i, module: 'measure', mode: '量词量词量词', errorCodes: Array(20).fill('量词练习') })));
    e.data[SRS] = JSON.stringify(Object.fromEntries(Array.from({ length: 1500 }, (x, i) => ['lesson:练习:' + i, { box: 1, reps: 1, lapses: 0, lastTs: T0 - i, nextDueTs: T0 }]))); await e.login();
    check('méret:bájt', z.doc() && Buffer.byteLength(JSON.stringify(z.doc())) < 1048576, z.doc() && Buffer.byteLength(JSON.stringify(z.doc())));
  });
};
