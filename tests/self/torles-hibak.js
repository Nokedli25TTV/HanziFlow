// Észreveszik-e az adattörlés próbái, ha a szinkronból kimarad egy védelem? Minden sor egy szándékosan elrontott sync.js; a megnevezett próbának el kell buknia.
// Ha a keresett kódrészlet már nincs a fájlban, az önteszt hibát jelez: a sort a változáshoz kell igazítani, nem törölni.
const { read } = require('../lib/load'), { suite } = require('../regression/torles');
const FAULTS = [
  ['a szinkron nem nézi a generációt', "&& m.uid === uid && num(m.gen) === gen; };", "&& m.uid === uid; };", 'P1'],
  ['a szókincs nem nézi a törlési jelet', "      const gen = (await readMark(tx, uid)).gen;\n      behind = !owned(uid, gen);", "      const gen = num(loadMeta().gen);\n      behind = !owned(uid, gen);", 'P1:laza-szabály'],
  ['a régi generáció maradéka a felhőben marad', "      dropCloud(tx, uid, Math.min(gen, num(m.gen)));", "", 'P2:laza-szabály-takarítás'],
  ['a biztonsági mentés túléli a törlést', "LEGACY, VOCAB_KEY, BACKUP_KEY, STAMP);\n  const SESSION_BYTES", "LEGACY, VOCAB_KEY, STAMP);\n  const SESSION_BYTES", 'P3:törlő-eszköz'],
  ['a visszaállítás nem nézi a jelet', "erased = (await readMark(tx, _user.uid)).gen > 0;", "erased = false;", 'P3:laza-szabály'],
  ['a félretett haladás felvillan', "_vocabSynced = null; _sign = ''; _late = true;", "_vocabSynced = null; _sign = ''; window.dispatchEvent(new CustomEvent('hanziflow:synced'));", 'P4:nem-villan-fel'],
  ['a félretett haladás az aktuális generációhoz kötődik', "keys.forEach(k => put(k, back[k]));", "keys.forEach(k => put(k, k === META_KEY ? JSON.stringify({ uid: uid, gen: 1 }) : back[k]));", 'P4'],
  ['az ismeretlen eredetű adat a fiókhoz kerül', "=== _user.email ? {} : { guest: 1 });", "=== _user.email ? {} : {});", 'P5:nem-tűnik-el:másolat'],
  ['az ismeretlen eredetű adat kérdés nélkül törlődik', "if (m.guest && mark.gen && progress())", "if (false)", 'P5:nem-tűnik-el:másolat'],
  ['a kézi másolat az aktuális generációhoz kötődik', "=== _user.email ? {} : { guest: 1 });", "=== _user.email ? {} : { gen: 1 });", 'P5:felhő:másolat'],
  ['a nyitva maradt lap visszaír', "        if (stale()) return;\n", "", 'lapok:nem-ír-vissza'],
  // a javítás előtti állapot: a törlés egyszer takarít, de a kulcsok neve nem változik, ezért a régi app írása az új adatok közé kerül
  ['a tanulói kulcsok a törlés után is a régi nevükön állnak', [["epoch && GUARDED[k] ? k + '@' + epoch : k;", "k;"], ["if (GUARDED[k] && (only ? e !== only : order(e) < now)) found", "if (only && GUARDED[k] && k !== META_KEY) found"]], null, 'régi-lap:törlő:nem-látszik'],
  ['a régi app írása az eszközön marad', "GUARDED[e.key]) tidy(); });", "GUARDED[e.key]) {} });", 'régi-lap:törlő:azonnal-eltakarítja'],
  ['az induló lap nem takarítja el a régi app írását', "  tidy();    ", "      ", 'régi-lap:törlő:esemény-nélkül:indulás-takarít'],
  ['az üresen belépő eszköz a régi neveken marad', "wipe({ uid: m.uid, gen: mark.gen }, true); _late = true;", "saveMeta({ uid: m.uid, gen: mark.gen }); _late = true;", 'régi-lap:új-eszközön'],
  ['a régi app saját kulcsai túlélik a törlést', "DEVICE_KEYS, LEGACY, VOCAB_KEY", "DEVICE_KEYS, VOCAB_KEY", 'régi-lap:törlő:azonnal-eltakarítja'],
  ['a félbeszakadt törlést senki nem fejezi be', "(only ? e !== only : order(e) < now)", "(only && e !== only)", 'félbe:saját:'],
  ['előbb töröl helyben, utána a felhőben', "    _erasing = true;\n", "    _erasing = true; WIPED.forEach(k => RAW.removeItem(named(k, _epoch)));\n", 'hiba:hálózat'],
  ['a letöltött régi adat a törlés után íródik be', "if (!r || !_user || _user.uid !== uid || !owned(uid, r.gen)) return;\n      const merged", "if (!r) return; RAW.setItem(VOCAB_KEY, r.merged); if (!owned(uid, r.gen)) return;\n      const merged", 'verseny:késő-válasz:syncVocab'],
  ['elutasítás után nem próbálja újra', "if (turn || !e || e.code !== 'permission-denied') throw e; continue;", "throw e;", 'verseny:fő:szabály'],
  ['a lemaradt eszköz törlése az új haladást is viszi', "if (mark.gen > seen) return { gen: mark.gen, already: mark.at || Date.now() };", "if (mark.gen > seen) { dropCloud(tx, uid, mark.gen); tx.set(markRef(uid), { gen: mark.gen + 1, at: stamp() }); return { gen: mark.gen + 1 }; }", 'kettős:'],
  ['a lemaradt eszköz a felhő új haladását is eltakarítja', "dropCloud(tx, uid, Math.min(gen, num(m.gen)));", "dropCloud(tx, uid, gen);", 'P1:laza-szabály-új-haladás'],
  ['a néma tároló végtelen újratöltést okoz', "if (get(EPOCH_KEY) !== next || !RAW.getItem(named(META_KEY, next))) { lock(); drop(); throw { code: 'storage' }; }", "", 'néma-tároló'],
  ['az elveszett jelet nem pótolja', "if (num(m.gen) > gen) tx.set(markRef(uid), { gen: num(m.gen), at: stamp() });", "", 'elveszett-jel'],
  ['a törlés más fiók félretett adatát is viszi', "    sweep(next);\n", "    sweep(next); ['u1', 'u7'].forEach(u => RAW.removeItem(ACCOUNT + u));\n", 'P4:másik-töröl'],
  ['a törlés a NihonCore adatát is viszi', "    sweep(next);\n", "    sweep(next); RAW.removeItem('nihoncore_path_v1');\n", 'alap:idegen-adat']
];
module.exports = async function (D, P, rep) {
  const src = read('js/sync.js');
  for (const [name, from, to, expect] of FAULTS) {
    const swaps = Array.isArray(from) ? from : [[from, to]], lost = swaps.find(x => src.split(x[0]).length !== 2);       // több helyen elrontva: [[mit, mire], …]
    if (lost) { rep.check('önteszt:adattörlés:' + name, false, 'a kódrészlet nem egyszer szerepel a sync.js-ben: ' + lost[0]); continue; }
    const failed = [], fake = { check: (id, good) => { if (!good) failed.push(id.replace(/^törlés:/, '')); return !!good; }, feature() {} };
    for (const scene of suite(fake, swaps.reduce((s, x) => s.replace(x[0], () => x[1]), src), 5)) { await scene(); if (failed.some(id => id.startsWith(expect))) break; }
    rep.check('önteszt:adattörlés:' + name, failed.some(id => id.startsWith(expect)), `a várt próba (${expect}) nem bukott el; elbukott: ${failed.join(', ') || 'egy sem'}`);
  }
  rep.feature('Az adattörlés próbái észreveszik a hiányzó védelmet', FAULTS.length + ' szándékos hiba', 'verified');
};
