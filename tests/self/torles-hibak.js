// Észreveszik-e az adattörlés próbái, ha a szinkronból kimarad egy védelem? Minden sor egy szándékosan elrontott sync.js; a megnevezett próbának el kell buknia.
// Ha a keresett kódrészlet már nincs a fájlban, az önteszt hibát jelez: a sort a változáshoz kell igazítani, nem törölni.
const { read } = require('../lib/load'), { suite } = require('../regression/torles');
const FAULTS = [
  ['a szinkron nem nézi a generációt', "&& m.uid === uid && num(m.gen) === gen; };", "&& m.uid === uid; };", 'P1'],
  ['a szókincs nem nézi a törlési jelet', "      const gen = (await readMark(tx, uid)).gen;\n      behind = !owned(uid, gen);", "      const gen = num(loadMeta().gen);\n      behind = !owned(uid, gen);", 'P1:laza-szabály'],
  ['a régi generáció maradéka a felhőben marad', "      dropCloud(tx, uid, Math.min(gen, num(m.gen)));", "", 'P2:laza-szabály-takarítás'],
  ['a biztonsági mentés túléli a törlést', "DEVICE_KEYS, VOCAB_KEY, BACKUP_KEY, STAMP);\n  const SESSION_BYTES", "DEVICE_KEYS, VOCAB_KEY, STAMP);\n  const SESSION_BYTES", 'P3:törlő-eszköz'],
  ['a visszaállítás nem nézi a jelet', "erased = (await readMark(tx, _user.uid)).gen > 0;", "erased = false;", 'P3:laza-szabály'],
  ['a félretett haladás felvillan', "_vocabSynced = null; _sign = ''; _late = true;", "_vocabSynced = null; _sign = ''; window.dispatchEvent(new CustomEvent('hanziflow:synced'));", 'P4:nem-villan-fel'],
  ['a félretett haladás az aktuális generációhoz kötődik', "keys.forEach(k => put(k, back[k]));", "keys.forEach(k => put(k, k === META_KEY ? JSON.stringify({ uid: uid, gen: 1 }) : back[k]));", 'P4'],
  ['az ismeretlen eredetű adat a fiókhoz kerül', "=== _user.email ? {} : { guest: 1 });", "=== _user.email ? {} : {});", 'P5:nem-tűnik-el:másolat'],
  ['az ismeretlen eredetű adat kérdés nélkül törlődik', "if (m.guest && mark.gen && progress())", "if (false)", 'P5:nem-tűnik-el:másolat'],
  ['a kézi másolat az aktuális generációhoz kötődik', "=== _user.email ? {} : { guest: 1 });", "=== _user.email ? {} : { gen: 1 });", 'P5:felhő:másolat'],
  ['a nyitva maradt lap visszaír', "if (this === localStorage && GUARDED[k] && stale()) return; ", "", 'lapok:nem-ír-vissza'],
  ['a félbeszakadt törlést senki nem fejezi be', "if (!isObj(m) || !m.wipe) return;", "return;", 'félbe:saját:'],
  ['előbb töröl helyben, utána a felhőben', "    _erasing = true;\n", "    _erasing = true; dropLocal(uid);\n", 'hiba:hálózat'],
  ['a letöltött régi adat a törlés után íródik be', "if (!r || !_user || _user.uid !== uid || !owned(uid, r.gen)) return;\n      const merged", "if (!r) return; RAW.setItem(VOCAB_KEY, r.merged); if (!owned(uid, r.gen)) return;\n      const merged", 'verseny:késő-válasz:syncVocab'],
  ['elutasítás után nem próbálja újra', "if (turn || !e || e.code !== 'permission-denied') throw e; continue;", "throw e;", 'verseny:fő:szabály'],
  ['a lemaradt eszköz törlése az új haladást is viszi', "if (mark.gen > seen) return { gen: mark.gen, already: mark.at || Date.now() };", "if (mark.gen > seen) { dropCloud(tx, uid, mark.gen); tx.set(markRef(uid), { gen: mark.gen + 1, at: stamp() }); return { gen: mark.gen + 1 }; }", 'kettős:'],
  ['a törlés közben újrafutó szinkron az új generációt is törli', "if (stale() || m.wipe || m.uid !== uid) return null;", "if (_locked || m.uid !== uid) return null;", 'verseny:új-generációhoz'],
  ['a néma tároló végtelen újratöltést okoz', "if (!now.wipe || num(now.gen) !== num(to.gen)) throw { code: 'storage' };", "", 'néma-tároló'],
  ['az elveszett jelet nem pótolja', "if (num(m.gen) > gen) tx.set(markRef(uid), { gen: num(m.gen), at: stamp() });", "", 'elveszett-jel'],
  ['a törlés más fiók félretett adatát is viszi', "const dropLocal = uid => { WIPED", "const dropLocal = uid => { Object.keys(localStorage).concat('hanziflow_account_u1', 'hanziflow_account_u7').filter(k => k.startsWith(ACCOUNT)).forEach(k => RAW.removeItem(k)); WIPED", 'P4:másik-töröl'],
  ['a törlés a NihonCore adatát is viszi', "const dropLocal = uid => { WIPED", "const dropLocal = uid => { RAW.removeItem('nihoncore_path_v1'); WIPED", 'alap:idegen-adat']
];
module.exports = async function (D, P, rep) {
  const src = read('js/sync.js');
  for (const [name, from, to, expect] of FAULTS) {
    if (src.split(from).length !== 2) { rep.check('önteszt:adattörlés:' + name, false, 'a kódrészlet nem egyszer szerepel a sync.js-ben: ' + from); continue; }
    const failed = [], fake = { check: (id, good) => { if (!good) failed.push(id.replace(/^törlés:/, '')); return !!good; }, feature() {} };
    for (const scene of suite(fake, src.replace(from, () => to), 5)) { await scene(); if (failed.some(id => id.startsWith(expect))) break; }
    rep.check('önteszt:adattörlés:' + name, failed.some(id => id.startsWith(expect)), `a várt próba (${expect}) nem bukott el; elbukott: ${failed.join(', ') || 'egy sem'}`);
  }
  rep.feature('Az adattörlés próbái észreveszik a hiányzó védelmet', FAULTS.length + ' szándékos hiba', 'verified');
};
