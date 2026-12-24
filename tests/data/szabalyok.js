// A tesztprojekt szabályfájlja (tesztkornyezet/firestore.rules) a terv táblázata szerint enged-e, és a táblázat észreveszi-e a szándékosan elrontott szabályt.
// Ez a mi kiértékelőnk (tests/lib/rules.js), nem a Google-é: a valódi próba a tesztprojektben történik.
const { read } = require('../lib/load'), table = require('../lib/rule-table'), { compile } = require('../lib/rules');
module.exports = function (D, P, r) {
  const text = read('tesztkornyezet/firestore.rules'), rows = table(text);
  rows.forEach(x => r.check('szabály:' + x.name, x.got === x.want, x.got ? 'engedélyezve, pedig tilos' : 'elutasítva, pedig kell'));
  const end = text.lastIndexOf('  }\n}'), plus = block => text.slice(0, end) + block + text.slice(end);
  const swap = (a, b) => { if (!text.includes(a)) throw new Error('a szabályfájlban nincs ilyen sor: ' + a); return text.replace(a, b); };
  [ // a hiba, a rontott fájl, és amelyik sornak jeleznie kell
    ['tágabb szabály a felhasználó alatt', plus('    match /users/{uid}/{doc=**} { allow read, write: if request.auth.uid == uid; }\n'), '1. generációnál a régi hanziflow írása (régi app-változat)'],
    ['tágabb szabály csak olvasásra', plus('    match /{doc=**} { allow read: if request.auth != null; }\n'), '1. generációnál a régi hanziflow olvasása'],
    ['minden generáció olvasható', swap("|| aktualis());\n      allow create", '|| adat());\n      allow create'), '2. generációnál a régi hanziflow-szokincs-g1 olvasása'],
    ['a jel a dokumentumok törlése nélkül is léphet', swap("\n          && !existsAfter(hely('hanziflow' + veg()))", ''), '0. generáció: a jel lép, de a fő dokumentum megmarad'],
    ['törlés a jel nélkül', swap(' && (!aktualis() || genUtana() > gen())', ''), '0. generáció: hanziflow törlése a jel léptetése nélkül'],
    ['a jel csökkenhet', swap('request.resource.data.gen > gen()', 'request.resource.data.gen != gen()'), 'a jel visszaléptetése, ha nincs adat'],
    ['a korábbi szabály', "rules_version = '2';\nservice cloud.firestore { match /databases/{database}/documents { match /users/{uid}/apps/{app} { allow read, write: if request.auth != null && request.auth.uid == uid && app in ['hanziflow', 'hanziflow-szokincs']; } } }", '0. generáció: a jel olvasása']
  ].forEach(([name, bad, expect]) => r.check('szabály:észreveszi:' + name, table(bad).some(x => x.name === expect && x.got !== x.want), 'a táblázat nem jelezte: ' + expect));
  // egy ártalmatlan másik blokk (a NihonCore saját dokumentuma) mellett is rendben
  r.check('szabály:nihoncore-mellett', table(plus('    match /users/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }\n')).every(x => x.got === x.want), 'a users/{uid} saját szabálya mellett eltér');
  let threw = false; try { compile(text.replace('app.matches(', 'app.ismeretlen(') )({ op: 'delete', path: 'users/A/apps/hanziflow', uid: 'A', now: 1, before: () => undefined, after: () => undefined }); } catch (e) { threw = /nem ismeri/.test(e.message); }
  r.check('szabály:ismeretlen-szerkezet', threw, 'az ismeretlen szerkezetet csendben átengedi vagy elutasítja');
};
