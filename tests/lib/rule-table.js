// Mit enged és mit tilt a TELJES szabálykészlet? Ugyanez a táblázat fut a repó szabályfájlján (tests/data/szabalyok.js) és bármely kimásolt fájlon
// (node tests/szabalyok.js <fájl>). Az elvárások forrása: docs/adattorles-terv.md, 4. pont. → [{ name, want, got }]
const cloud = require('./cloud');
const at = n => `users/A/apps/${n}`, MARK = at('hanziflow-torles'), G = n => (n ? '-g' + n : ''), MAIN = n => at('hanziflow' + G(n)), WORDS = n => at('hanziflow-szokincs' + G(n));
const TS = { __ido: 1 };
module.exports = function table(text) {
  const rows = [];
  // gen: hol tart a jel (0: nincs) · extra: további dokumentumok
  const world = (gen, extra) => { const net = cloud({ now: 1000 }, text); Object.assign(net.docs, gen ? { [MARK]: { gen, at: 5 } } : {}, { [MAIN(gen)]: { data: {} }, [WORDS(gen)]: { vocab: '{}' }, 'users/A': { data: {} } }, extra); return net; };
  const can = f => { try { return f() !== false; } catch (e) { if (e && e.code === 'permission-denied') return false; throw e; } };
  const row = (name, want, got) => rows.push({ name, want, got });
  const get = (name, want, gen, uid, path, extra) => row(name, want, can(() => { world(gen, extra).read(uid, path); }));
  const put = (name, want, gen, uid, writes, extra) => row(name, want, can(() => world(gen, extra).commit(uid, {}, writes)));
  const set = (path, data) => ({ path, data: data || { data: {}, updatedAt: TS }, merge: true }), del = path => ({ path, del: true }), mark = (gen, more) => ({ path: MARK, data: Object.assign({ gen, at: TS }, more) });

  [0, 2].forEach(g => {
    const who = `${g}. generáció: `;
    [MAIN(g), WORDS(g)].forEach(p => {
      const n = p.split('/').pop();
      get(who + `saját ${n} olvasása`, true, g, 'A', p); get(who + `más fiók olvassa: ${n}`, false, g, 'B', p); get(who + `belépés nélkül: ${n}`, false, g, null, p);
      put(who + `saját ${n} írása`, true, g, 'A', [set(p)]); put(who + `más fiók írja: ${n}`, false, g, 'B', [set(p)]); put(who + `belépés nélkül írja: ${n}`, false, g, null, [set(p)]);
      put(who + `${n} törlése a jel léptetése nélkül`, false, g, 'A', [del(p)]);
    });
    get(who + 'a jel olvasása', true, g, 'A', MARK); get(who + 'más fiók olvassa a jelet', false, g, 'B', MARK);
    put(who + 'törlés: a jel és a két dokumentum egyszerre', true, g, 'A', [mark(g + 1), del(MAIN(g)), del(WORDS(g))]);
    put(who + 'törlés, ha a szókincs dokumentuma nem is létezett', true, g, 'A', [mark(g + 1), del(MAIN(g)), del(WORDS(g))], { [WORDS(g)]: undefined });
    put(who + 'más fiók töröl', false, g, 'B', [mark(g + 1), del(MAIN(g)), del(WORDS(g))]);
    put(who + 'a jel lép, de a fő dokumentum megmarad', false, g, 'A', [mark(g + 1), del(WORDS(g))]);
    put(who + 'a jel lép, de a szókincs megmarad', false, g, 'A', [mark(g + 1), del(MAIN(g))]);
    put(who + 'a jel lép, és közben a régi helyre is ír', false, g, 'A', [mark(g + 1), set(MAIN(g)), del(WORDS(g))]);
    put(who + 'a jel további mezővel', false, g, 'A', [mark(g + 1, { email: 'x' }), del(MAIN(g)), del(WORDS(g))]);
    put(who + 'a jel a kliens idejével', false, g, 'A', [mark(g + 1, { at: 7 }), del(MAIN(g)), del(WORDS(g))]);
    put(who + 'a jel nem egész számmal', false, g, 'A', [mark('9'), del(MAIN(g)), del(WORDS(g))]);
    get(who + 'a következő generáció olvasása', false, g, 'A', MAIN(g + 1)); put(who + 'a következő generáció írása', false, g, 'A', [set(MAIN(g + 1))]);
  });
  [[0, 1], [0, 2], [1, 2]].forEach(([old, g]) => [MAIN(old), WORDS(old)].forEach(p => {
    const n = p.split('/').pop(), left = { [p]: { data: { régi: 1 } } };
    get(`${g}. generációnál a régi ${n} olvasása`, false, g, 'A', p, left);
    put(`${g}. generációnál a régi ${n} írása (régi app-változat)`, false, g, 'A', [set(p)], left);
    put(`${g}. generációnál a régi ${n} létrehozása`, false, g, 'A', [set(p)]);
    put(`${g}. generációnál a régi ${n} maradékának törlése`, true, g, 'A', [del(p)], left);
  }));
  put('a jel visszaléptetése', false, 2, 'A', [mark(1), del(MAIN(2)), del(WORDS(2))]);
  put('a jel ismétlése ugyanazzal a számmal', false, 2, 'A', [mark(2), del(MAIN(2)), del(WORDS(2))]);
  const empty = { [MAIN(2)]: undefined, [WORDS(2)]: undefined };
  put('a jel visszaléptetése, ha nincs adat', false, 2, 'A', [mark(1)], empty); put('a jel ismétlése, ha nincs adat', false, 2, 'A', [mark(2)], empty);
  put('a jel törlése', false, 2, 'A', [del(MARK)]);
  put('elveszett jel pótlása nagyobb számmal', true, 0, 'A', [mark(3), del(MAIN(0)), del(WORDS(0))]);
  get('más nevű dokumentum olvasása az apps alatt', false, 0, 'A', at('masik'), { [at('masik')]: {} }); put('más nevű dokumentum írása az apps alatt', false, 0, 'A', [set(at('masik'))]);
  put('más nevű dokumentum: hanziflow-g0', false, 0, 'A', [set(at('hanziflow-g0'))]);
  get('NihonCore: más fiók olvassa a users/A dokumentumot', false, 0, 'B', 'users/A'); put('NihonCore: más fiók írja a users/A dokumentumot', false, 0, 'B', [set('users/A')]);
  return rows;
};
