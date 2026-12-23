// A szókincs felhő-szinkronja két eszközzel, hamis Firestore-ral (Node-ban, hálózat nélkül): szavanként a későbbi válasz marad,
// semmi nem vész el, és a szókincs hibája a fő szinkront nem érinti. A valódi Firebase-t és a szabályait ez nem próbálja.
const box = require('../lib/vocab-box');
const A = { id: '水|shuǐ', lessons: [12] }, B = { id: '茶|chá', lessons: [8] }, C = { id: '花|huā|2', lessons: [50] };

function cloud() {
  const docs = {}, hooks = {};
  const snap = p => ({ exists: p in docs, data: () => JSON.parse(JSON.stringify(docs[p])) });
  const ref = p => ({ path: p, collection: n => ({ doc: d => ref(`${p}/${n}/${d}`) }), get: async () => snap(p),
    set: async (v, o) => { docs[p] = Object.assign(o && o.merge ? docs[p] || {} : {}, JSON.parse(JSON.stringify(v))); } });
  const firestore = () => ({ collection: n => ({ doc: d => ref(`${n}/${d}`) }),
    runTransaction: async fn => {
      if (hooks.fail) throw { code: 'permission-denied' };
      for (;;) {                                           // mint a valódi: ha olvasás és írás közt más írt, újrakezdi
        let read = '', path = '', write = null;
        const result = await fn({ get: async q => { path = q.path; read = JSON.stringify(docs[path]); return snap(path); }, set: (q, v) => { write = v; } });
        if (hooks.between) { const f = hooks.between; hooks.between = null; await f(); }
        if (JSON.stringify(docs[path]) !== read) continue;
        if (write) docs[path] = JSON.parse(JSON.stringify(write));
        return result;
      }
    } });
  firestore.FieldValue = { serverTimestamp: () => 0 };
  return { docs, hooks, firebase: { firestore } };
}
const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
const wait = () => new Promise(f => setImmediate(f));

module.exports = async function (D, P, rep) {
  let ok = true;
  const r = { check: (id, good, detail) => { ok = rep.check(id, good, detail) && ok; } };
  const net = cloud(), clock = { now: new Date(2026, 0, 5, 9).getTime() };
  async function device() {
    const b = box(clock, { firebase: net.firebase, HanziFlowAuth: { onChange: f => f({ uid: 'proba' }) } });
    b.load('js/sync.js');
    for (let i = 0; i < 20; i++) await wait();             // a belépés utáni letöltés és feltöltés
    b.sync = () => b.w.HanziFlowSync.syncVocab(true);
    b.card = w => b.V.load().cards[w.id];
    return b;
  }
  const DOC = 'users/proba/apps/hanziflow-szokincs';
  const one = await device(), two = await device();
  one.V.review(A, 3); one.V.addLesson(4, true); await one.sync();
  clock.now += 60000; two.V.review(B, 1); await two.sync(); await one.sync();
  r.check('szókincs-szinkron:unió', !!one.card(B) && !!two.card(A) && two.V.load().lessons[4].a === 1, 'nem ért át minden szó');

  // ugyanaz a szó mindkét eszközön, szinkron nélkül: a későbbi válasz marad, a sorrend nem számít
  clock.now += 86400000 * 5; one.V.review(A, 1);
  clock.now += 60000; two.V.review(A, 4);
  const want = two.card(A);
  await two.sync(); await one.sync(); await two.sync();
  r.check('szókincs-szinkron:későbbi-nyer', same(one.card(A), want) && same(two.card(A), want), JSON.stringify([one.card(A), two.card(A)]));

  // a másik eszköz éppen a tranzakció közben ír; közben itt is érkezik egy válasz
  clock.now += 60000; one.V.review(C, 3);
  net.hooks.between = async () => { clock.now += 1000; two.V.review(B, 3); one.V.flag(B, 'k', true); net.hooks.between = null; await two.sync(); };
  await one.sync(); await one.sync(); await two.sync();
  r.check('szókincs-szinkron:ütközés', !!two.card(C) && one.card(B).k === 1 && one.card(B).n === 2 && same(one.card(B), two.card(B)), JSON.stringify([one.card(B), two.card(B)]));

  // elutasított írás: a helyi haladás megmarad, a fő szinkron megy tovább, javulás után minden felkerül
  net.hooks.fail = true; clock.now += 60000; one.V.review(B, 2);
  one.data.hanziflow_goal_v1 = '{"daily":40}';
  await one.w.HanziFlowSync.syncNow();
  r.check('szókincs-szinkron:hiba', one.card(B).n >= 1 && net.docs['users/proba/apps/hanziflow'].data.hanziflow_goal_v1 === '{"daily":40}', 'a hiba kihatott a fő szinkronra');
  r.check('szókincs-szinkron:külön', !Object.keys(net.docs['users/proba/apps/hanziflow'].data).includes('hanziflow_vocab_v1'), 'a szókincs a fő dokumentumba is bekerült');
  net.hooks.fail = false; await one.sync();
  const third = await device();
  r.check('szókincs-szinkron:új-eszköz', JSON.stringify(third.V.load()) === net.docs[DOC].vocab && Object.keys(third.V.load().cards).length === 3, 'új eszközön nem jelent meg a haladás');
  rep.feature('Szókincs-szinkron (hamis Firestore)', 'két eszköz szavankénti összefésülése', ok ? 'verified' : 'failed');
};
