// Hamis Firestore a próbákhoz: dokumentumok a memóriában, a valódi SDK szerint viselkedő tranzakcióval (több dokumentum, törlés; minden olvasás az
// írások előtt; mentéskor a csak olvasott dokumentumot is visszaellenőrzi), és a valódi szabályfájllal (tesztkornyezet/firestore.rules, tests/lib/rules.js).
//   client(() => uid)   egy eszköz firebase-objektuma, azzal a belépett felhasználóval; read, commit: ugyanez a böngészős próbáknak
//   hooks.fail     minden kérés elutasítva (hibakód)         hooks.between  egyszer lefut az olvasás és az írás között
//   hooks.deny     csak ez a dokumentum elutasítva           hooks.conflictFirst  ütközésnél a szabály helyett előbb az ütközést jelzi (a valódi sorrend nem ismert)
//   hooks.hold     a régi app olvasásának válasza eddig úton van (ígéret)
//   hooks.after    egyszer lefut a mentés után, mielőtt az eszköz megkapná a választ
//   hooks.lost     az írás megtörténik, de a válasz elvész    writes         sikeres írások száma     log  minden elfogadott írás: { uid, op, path, data }
const { read: file } = require('./load'), { compile } = require('./rules');
const RULES = 'tesztkornyezet/firestore.rules', TS = { __ido: 1 };
module.exports = function cloud(clock, rules) {
  const docs = {}, hooks = {}, log = [], copy = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x)), net = { docs, hooks, log, writes: 0 };
  const allowed = compile(rules || file(RULES)), raw = p => docs[p] === undefined ? undefined : JSON.stringify(docs[p]);
  const deep = (a, b) => { const o = Object.assign({}, a); Object.keys(b).forEach(k => { o[k] = b[k] && typeof b[k] === 'object' ? deep(o[k] || {}, b[k]) : b[k]; }); return o; };
  const now = () => (clock ? clock.now : Date.now());
  const denied = () => ({ code: 'permission-denied' }), check = () => { if (hooks.fail) throw { code: hooks.fail === true ? 'permission-denied' : hooks.fail }; };
  const snapshot = d => ({ exists: d !== undefined, data: () => { const o = copy(d); ['updatedAt', 'at'].forEach(k => { const at = o[k]; if (at !== undefined) o[k] = { toMillis: () => at }; }); return o; } });

  function read(uid, path) {
    check();
    if (path === hooks.deny || !allowed({ op: 'get', path, uid, now: now(), before: p => docs[p], after: p => docs[p] })) throw denied();
    return copy(docs[path]);
  }
  // reads: { út: JSON az olvasáskor } · writes: [{ path, data, merge } | { path, del: true }] → true, vagy false, ha közben más írt
  function commit(uid, reads, writes) {
    check();
    const time = now();                                    // egy kérés ideje egyetlen érték: a serverTimestamp() ugyanaz, mint a szabály request.time-ja
    const clash = Object.keys(reads).some(p => (raw(p) || null) !== (reads[p] || null)), after = Object.assign({}, docs);
    if (clash && hooks.conflictFirst) return false;
    writes.forEach(w => {
      if (w.del) { delete after[w.path]; return; }
      const v = copy(w.data); Object.keys(v).forEach(k => { if (v[k] && v[k].__ido) v[k] = time; });
      after[w.path] = w.merge ? deep(after[w.path] || {}, v) : v;
    });
    writes.forEach(w => { w.op = w.del ? 'delete' : w.path in docs ? 'update' : 'create'; if (w.path === hooks.deny || !allowed({ op: w.op, path: w.path, uid, now: time, before: p => docs[p], after: p => after[p] })) throw denied(); });
    if (clash) return false;
    writes.forEach(w => { if (w.del) delete docs[w.path]; else docs[w.path] = after[w.path]; log.push({ uid, op: w.op, path: w.path, data: copy(after[w.path]) }); net.writes++; });
    return true;
  }
  function client(who) {
    const ref = p => ({ path: p, collection: n => ({ doc: d => ref(`${p}/${n}/${d}`) }), get: async () => { const s = snapshot(read(who(), p)); if (hooks.hold) await hooks.hold; return s; }, set: async (v, o) => { commit(who(), {}, [{ path: p, data: v, merge: !!(o && o.merge) }]); }, delete: async () => { commit(who(), {}, [{ path: p, del: true }]); } });
    const firestore = () => ({ collection: n => ({ doc: d => ref(`${n}/${d}`) }),
      runTransaction: async fn => {
        check();
        for (let turn = 0; turn < 5; turn++) {             // mint a valódi: ha olvasás és írás közt más írt, újrakezdi
          const reads = {}, writes = [];
          const result = await fn({ get: async q => { if (writes.length) throw { code: 'invalid-argument', message: 'olvasás írás után' }; const d = read(who(), q.path); reads[q.path] = d === undefined ? null : JSON.stringify(d); return snapshot(d); },
            set: (q, v, o) => { writes.push({ path: q.path, data: copy(v), merge: !!(o && o.merge) }); }, delete: q => { writes.push({ path: q.path, del: true }); } });
          if (hooks.between) { const f = hooks.between; hooks.between = null; await f(); }
          if (!commit(who(), reads, writes)) continue;
          if (hooks.after) { const f = hooks.after; hooks.after = null; await f(); }
          if (hooks.lost) { hooks.lost = false; throw { code: 'unavailable' }; }
          return result;
        }
        throw { code: 'aborted' };
      } });
    firestore.FieldValue = { serverTimestamp: () => TS };
    return { firestore };
  }
  return Object.assign(net, { client, read, commit });
};
