// Eszközök és egy közös hamis felhő a szinkron Node-os próbáihoz (tests/regression/sync.js, torles.js). Az eszköz műveletei ugyanúgy írnak, mint az oldalak (app.js).
const box = require('./vocab-box'), cloud = require('./cloud'), { read } = require('./load');
const K = n => 'hanziflow_' + n, SES = K('sessions_v1'), SRS = K('srs_v1'), PATH = K('path_v1'), EXAM = K('exam_profile_v1'), TESTS = K('tests_profile_v1'), TONES = K('tones_profile_v1'), GOAL = K('goal_v1'), VOCAB = K('vocab_v1');
const KEYS = read('js/sync.js').match(/EXACT_KEYS = \[([\s\S]*?)\];/)[1].match(/'hanziflow_\w+'/g).map(k => k.slice(1, -1));
const EPOCH = K('sync_epoch'), DOC = 'users/u1/apps/hanziflow', MIN = 60000, DAY = 86400000, T0 = 1.8e12;
const tick = async () => { for (let i = 0; i < 30; i++) await new Promise(f => setImmediate(f)); };
const user = uid => uid && { uid, displayName: uid, email: uid + '@pelda.hu' };
const J = x => JSON.parse(x || 'null');
const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(i => [i, v[i]])) : v);

// rules, src: más szabályfájl, illetve a sync.js módosított szövege (önteszt)
function world(rules, src) {
  const clock = { now: T0 }, net = cloud(clock, rules);
  let no = 0;
  // opt.old: a main mostani (régi) szinkronjával · opt.tabOf: második lap ugyanazon az eszközön, közös tárolóval
  function device(data, opt) {
    opt = opt || {};
    let cb = () => {}, me = opt.uid || null;               // opt.uid: a lap megnyitásakor ez a fiók van belépve
    const b = { status: [], reloads: 0 }, store = opt.tabOf ? opt.tabOf.store : { data: {}, pages: [] };
    b.store = store; b.data = store.data;
    Object.keys(data || {}).forEach(k => { b.data[k] = typeof data[k] === 'string' ? data[k] : JSON.stringify(data[k]); });
    // a lap megnyitása vagy újratöltése: új futó kód ugyanazon a tárolón
    b.open = file => {
      b.isOld = !!file;
      if (b.page) { b.page.closed = true; store.pages.splice(store.pages.indexOf(b.page), 1); }
      const cached = () => me && { displayName: me, email: me + '@pelda.hu' };        // az auth.js ennyit ment, uid-et nem
      const p = box(clock, { firebase: net.client(() => me), HanziFlowAuth: { onChange: f => { cb = f; }, isEnabled: () => true, getUser: () => user(me), getCachedUser: cached } }, store);
      Object.assign(b, { w: p.w, V: p.V, page: p.page, raw: p.page.raw, fire: p.fire });
      p.load(file || 'js/sync.js', file ? null : src);
      b.S = b.w.HanziFlowSync; b.S.onStatus(s => b.status.push(s));
    };
    b.open(opt.old ? 'tests/fixtures/sync-regi.js' : null);
    // ha az app újratöltést kért, a lap valóban újraindul (a belépés megmarad)
    b.settle = async () => { await tick(); for (let i = 0; b.page.reload && i < 5; i++) { b.reloads++; b.open(); if (me) cb(user(me)); await tick(); } };
    b.login = async uid => { me = uid || 'u1'; cb(user(me)); await b.settle(); };
    b.logout = () => { me = null; cb(null); };
    b.sync = async () => { await b.S.syncNow(); await b.settle(); };
    // b.data: a tároló, ahogy fizikailag áll · b.val, b.get: amit a futó app lát (teljes törlés után a tanulói kulcsok a lapjelhez kötött néven állnak: b.at)
    b.at = k => { const e = b.data[EPOCH]; return e && !b.isOld ? k + '@' + e : k; };
    b.val = k => { const v = b.w.localStorage.getItem(k); return v === null ? undefined : v; };
    b.get = k => J(b.val(k));
    b.has = k => Object.keys(b.data).some(n => n.split('@')[0] === k);        // bármelyik néven ott van-e még
    const put = (k, v) => { b.w.localStorage.setItem(k, JSON.stringify(v)); b.S.schedulePush(); };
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
const state = b => KEYS.filter(k => b.val(k) !== undefined).map(k => k + '=' + canon(b.get(k))).join('\n');

module.exports = { world, state, tick, J, canon, K, KEYS, EPOCH, SES, SRS, PATH, EXAM, TESTS, TONES, GOAL, VOCAB, DOC, MIN, DAY, T0 };
