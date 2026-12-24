// Hamis Firebase a böngészőben, a közös hamis felhővel (tests/lib/cloud.js) és a valódi szabályfájllal: az auth.js és a sync.js változatlanul fut.
//   const fb = await attach(page.context(), net, { user: 'u1' | null, delay? })   → fb.user: ki van belépve ebben a böngészőben (egy böngésző = egy eszköz)
module.exports = async function attach(ctx, net, state) {
  const run = f => { try { return { v: f() }; } catch (e) { return { err: e && e.code || String(e) }; } };
  await ctx.exposeBinding('__felho', async (src, op, a, b) => {
    if (op === 'who') return { v: state.user };
    if (op === 'out') { state.user = null; return {}; }
    if (state.delay) await new Promise(f => setTimeout(f, state.delay));
    return op === 'read' ? run(() => net.read(state.user, a) || null) : run(() => net.commit(state.user, a, b));
  });
  await ctx.addInitScript(() => {
    const call = async (...a) => { const r = await window.__felho(...a); if (r.err) throw { code: r.err }; return r.v; };
    const user = uid => uid && { uid, email: uid + '@pelda.hu', displayName: 'Kovács Éva' };
    let now = null, cb = () => {};
    const auth = { get currentUser() { return user(now); }, setPersistence() {}, onAuthStateChanged: f => { cb = f; call('who').then(uid => { now = uid; f(user(uid)); }); }, signOut: async () => { await call('out'); now = null; cb(null); } };
    const A = () => auth; A.Auth = { Persistence: { LOCAL: 'local' } }; A.GoogleAuthProvider = function () {};
    // a tranzakció előtti (régi) app közvetlenül olvas és ír: get, set
    const snap = d => ({ exists: !!d, data: () => { const o = JSON.parse(JSON.stringify(d)); ['updatedAt', 'at'].forEach(k => { const t = o && o[k]; if (t !== undefined) o[k] = { toMillis: () => t }; }); return o; } });
    const ref = path => ({ path, collection: n => ({ doc: d => ref(`${path}/${n}/${d}`) }), get: async () => snap(await call('read', path)),
      set: async (data, o) => { await call('commit', {}, [{ path, data, merge: !!(o && o.merge) }]); } });
    const F = () => ({ collection: n => ({ doc: d => ref(`${n}/${d}`) }), runTransaction: async f => {
      for (let turn = 0; turn < 5; turn++) {
        const reads = {}, writes = [];
        const v = await f({ get: async r => {
          const d = await call('read', r.path); reads[r.path] = d ? JSON.stringify(d) : null;
          return snap(d);
        }, set: (r, data, o) => { writes.push({ path: r.path, data, merge: !!(o && o.merge) }); }, delete: r => { writes.push({ path: r.path, del: true }); } });
        if (await call('commit', reads, writes)) return v;
      }
      throw { code: 'aborted' };
    } });
    F.FieldValue = { serverTimestamp: () => ({ __ido: 1 }) };
    window.firebase = { apps: [], initializeApp() {}, auth: A, firestore: F };
    // az auth.js ezek alapján hiszi, hogy a Firebase betöltődött
    document.addEventListener('DOMContentLoaded', () => ['app', 'auth', 'firestore'].forEach(n => { const s = document.createElement('script'); s.type = 'text/plain'; s.dataset.fb = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + n + '-compat.js'; document.head.appendChild(s); }), { capture: true, once: true });
  });
  return state;
};
