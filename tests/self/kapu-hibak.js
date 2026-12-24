// Észreveszi-e a szókincs készítőjének próbája, ha a jóváhagyási kapu vagy az előszűrő elromlik? Minden sor egy szándékosan elrontott keszit.js.
// Ha a keresett kódrészlet már nincs a fájlban, az önteszt hibát jelez: a sort a változáshoz kell igazítani, nem törölni.
const { read } = require('../lib/load'), { PARTS } = require('../regression/szokincs-keszito');
const FAULTS = [
  ['az átnézésre váró mondat bekerül', "if (state === 'jóváhagyva') picked.set(id,", "if (state !== 'elutasítva') picked.set(id,", 'kapu', 'készítő:kapu:átnézésre vár'],
  ['az elutasított mondat bekerül', "if (state === 'jóváhagyva') picked.set(id,", "if (state !== 'átnézésre vár') picked.set(id,", 'kapu', 'készítő:kapu:elutasítva'],
  ['az állapot nélküli sor jóváhagyottnak számít', "note, state = 'átnézésre vár'] = sajat[id]", "note, state = 'jóváhagyva'] = sajat[id]", 'kapu', 'készítő:kapu:állapot nélkül'],
  ['a jóváhagyott mondat kimarad', "if (state === 'jóváhagyva') picked.set(id,", "if (false) picked.set(id,", 'kapu', 'készítő:kapu:jóváhagyva'],
  ['az elírt állapotot nem jelzi', "!['átnézésre vár', 'jóváhagyva', 'elutasítva'].includes(state)) errors.push(`${id}: hibás sor", "false) errors.push(`${id}: hibás sor", 'ismeretlen', 'készítő:ismeretlen:'],
  ['a visszavont mondat a kész fájlban marad', "  fs.writeFileSync(path.join(ROOT, 'js/data/vocab-examples.js'), out.examples);\n", "", 'parancs', 'készítő:parancs:visszavonás'],
  ['hibás sorral is kiírja a fájlokat', "r.errors.join('\\n  ')); process.exit(1); }", "r.errors.join('\\n  ')); process.exitCode = 1; }", 'parancs', 'készítő:parancs:hibánál-megáll'],
  ['az előszűrő jó mondatot is kidob', "s.text.includes(w.zh)).map(", "s.text.startsWith(w.zh)).map(", 'gyorsítás', 'készítő:gyorsítás:examples']
];
module.exports = function (D, P, rep) {
  const src = read('szokincs/keszit.js');
  FAULTS.forEach(([name, from, to, part, expect]) => {
    const failed = [], once = src.split(from).length === 2;
    if (once) PARTS[part]((id, good) => { if (!good) failed.push(id); return !!good; }, src.replace(from, () => to), D);
    rep.check('önteszt:készítő:' + name, once && failed.some(id => id.startsWith(expect)), once ? `a várt próba (${expect}) nem bukott el; elbukott: ${failed.join(', ') || 'egy sem'}` : 'a kódrészlet nem egyszer szerepel a keszit.js-ben: ' + from);
  });
  rep.feature('A szókincs készítőjének próbája észreveszi az elromlott jóváhagyási kaput', FAULTS.length + ' szándékos hiba', 'verified');
};
