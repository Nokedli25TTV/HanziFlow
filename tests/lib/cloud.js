// Hamis Firestore a szinkron Node-os próbáihoz: dokumentumok a memóriában, valódi módra viselkedő tranzakcióval.
//   hooks.fail     minden kérés elutasítva (hibakód)         hooks.between  egyszer lefut az olvasás és az írás között
//   hooks.deny     csak ez a dokumentum elutasítva
//   hooks.lost     az írás megtörténik, de a válasz elvész    writes         sikeres írások száma
module.exports = function cloud(clock) {
  const docs = {}, hooks = {}, copy = x => JSON.parse(JSON.stringify(x)), net = { docs, hooks, writes: 0 };
  const deep = (a, b) => { const o = Object.assign({}, a); Object.keys(b).forEach(k => { o[k] = b[k] && typeof b[k] === 'object' ? deep(o[k] || {}, b[k]) : b[k]; }); return o; };
  const now = () => (clock ? clock.now : 0);
  const snap = p => ({ exists: p in docs, data: () => { const d = copy(docs[p]), at = d.updatedAt; d.updatedAt = { toMillis: () => at }; return d; } });
  const store = (p, v, o) => { net.writes++; const x = Object.assign(copy(v), { updatedAt: now() }); docs[p] = o && o.merge ? deep(docs[p] || {}, x) : x; };
  const check = () => { if (hooks.fail) throw { code: hooks.fail === true ? 'permission-denied' : hooks.fail }; };
  const ref = p => ({ path: p, collection: n => ({ doc: d => ref(`${p}/${n}/${d}`) }), get: async () => { check(); return snap(p); }, set: async (v, o) => { check(); store(p, v, o); } });
  const firestore = () => ({ collection: n => ({ doc: d => ref(`${n}/${d}`) }),
    runTransaction: async fn => {
      check();
      for (;;) {                                           // mint a valódi: ha olvasás és írás közt más írt, újrakezdi
        let read = '', path = '', write = null;
        const result = await fn({ get: async q => { path = q.path; if (path === hooks.deny) throw { code: 'permission-denied' }; read = JSON.stringify(docs[path]); return snap(path); }, set: (q, v, o) => { write = [q.path, v, o]; } });
        if (hooks.between) { const f = hooks.between; hooks.between = null; await f(); }
        if (JSON.stringify(docs[path]) !== read) continue;
        if (write) store(write[0], write[1], write[2]);
        if (hooks.lost) { hooks.lost = false; throw { code: 'unavailable' }; }
        return result;
      }
    } });
  firestore.FieldValue = { serverTimestamp: () => 0 };
  net.firebase = { firestore };
  return net;
};
