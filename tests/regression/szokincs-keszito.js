// A szókincs készítője (szokincs/keszit.js), Node-ból: a jóváhagyási kapu és a gyorsítás. Az elvárás a sajat.js soraiból és a kész fájlok
// tartalmából jön, nem a készítő belső állapotából. Írni csak egy ideiglenes másolatba ír.
//   KAPU: „átnézésre vár", „elutasítva", állapot nélküli vagy ismeretlen állapotú saját mondat nem kerülhet az app adatai közé.
//   GYORSÍTÁS: az előszűrő nélkül futtatott készítő kimenete betűre ugyanaz.
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm'), Module = require('module'), { spawnSync } = require('child_process');
const { ROOT, read } = require('../lib/load'), SAJAT = require('../../szokincs/sajat');
const FILE = 'szokincs/keszit.js', FILTER = 'pool.filter(s => s.text.includes(w.zh)).map(', ids = Object.keys(SAJAT);
const OK = 'jóváhagyva', STATES = [OK, 'átnézésre vár', 'elutasítva', undefined], nameOf = s => s === undefined ? 'állapot nélkül' : s;
const plain = zh => zh.replace(/\{([^|{}]+)\|[^{}]+\}/g, '$1'), idOf = w => w[0] + '|' + w[1].replace(/[\s·'’]/g, '') + (w[5] > 1 ? '|' + w[5] : '');
const withState = stateOf => Object.fromEntries(ids.map((id, i) => [id, SAJAT[id].slice(0, 4).concat(stateOf(id, i) === undefined ? [] : [stateOf(id, i)])]));

// a készítő egy (akár átírt) forrásból, a saját mappájában
function maker(src) {
  const file = path.join(ROOT, FILE), m = new Module(file, module);
  m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(src, file);
  return m.exports;
}
// a kész adatfájlok úgy, ahogy az app olvassa: kártya → a mondata (vagy null, ha nincs)
function cards(vocab, examples) {
  const d = vm.runInNewContext(vocab + examples + ';({ V: HANZIFLOW_VOCAB, S: HANZIFLOW_VOCAB_SENTENCES, E: HANZIFLOW_VOCAB_EXAMPLES })');
  return { of: Object.fromEntries(d.V.map((w, i) => [idOf(w), d.E[i] === -1 ? null : JSON.stringify(d.S[d.E[i]])])), S: d.S };
}
const own = id => JSON.stringify([SAJAT[id][0], SAJAT[id][1], 0]);
const appFiles = root => ['index.html', 'sw.js'].concat(...['js', 'pages'].map(function dir(d) { return fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? dir(d + '/' + e.name) : [d + '/' + e.name]); }));
// a nem jóváhagyott sorok közül azok, amelyeknek a kínai szövege vagy a fordítása az app bármelyik fájljában ott van
const leaks = (rows, text) => Object.keys(rows).filter(id => rows[id][4] !== OK && (text.includes(plain(rows[id][0])) || text.includes(JSON.stringify(rows[id][1]))));
const appText = root => plain(appFiles(root).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n'));

const PARTS = {
  // minden saját mondat végigmegy mind a négy állapoton, jóváhagyott szomszédok között; a többi kártya közben nem változhat
  kapu(check, src, D) {
    const { build, render } = maker(src), shipped = cards(read('js/data/vocab.js'), read('js/data/vocab-examples.js')), wrong = Object.fromEntries(STATES.map(s => [nameOf(s), []])), moved = [];
    for (let turn = 0; turn < STATES.length; turn++) {
      const rows = withState((id, i) => STATES[(i + turn) % STATES.length]), made = build(D, rows), out = render(made), got = cards(out.vocab, out.examples), text = plain(out.vocab + out.examples);
      if (made.errors.length) wrong[OK].push(made.errors[0]);
      const leaked = leaks(rows, text);
      ids.forEach(id => { const s = rows[id][4]; if (s === OK ? got.of[id] !== own(id) : got.of[id] !== null || leaked.includes(id)) wrong[nameOf(s)].push(id); });
      Object.keys(shipped.of).filter(id => !SAJAT[id] && got.of[id] !== shipped.of[id]).forEach(id => moved.push(id));
    }
    STATES.forEach(s => check('készítő:kapu:' + nameOf(s), !wrong[nameOf(s)].length, (s === OK ? 'jóváhagyott mondat nem került a kártyájára: ' : 'jóváhagyás nélkül az app adatai közé került: ') + wrong[nameOf(s)].slice(0, 5)));
    check('készítő:kapu:más-kártya', !moved.length, 'az állapotváltás más kártya mondatát is megváltoztatta: ' + moved.slice(0, 5));
    ['átnézésre vár', 'elutasítva'].forEach(s => { const out = render(build(D, withState(() => s))); check('készítő:kapu:mind:' + s, !leaks(withState(() => s), plain(out.vocab + out.examples)).length && ids.every(id => cards(out.vocab, out.examples).of[id] === null), 'maradt saját mondat az app adatai között'); });
  },
  // elírt vagy kitalált állapot nem jóváhagyás: a készítő hibát jelez, és a mondat akkor sem kerül be
  ismeretlen(check, src, D) {
    const { build, render } = maker(src), odd = ['kész', 'Jóváhagyva', 'jóváhagyva ', 'jovahagyva', '', null, true, 1], rows = withState((id, i) => i < odd.length ? odd[i] : OK), made = build(D, rows), out = render(made);
    odd.forEach((s, i) => check('készítő:ismeretlen:' + JSON.stringify(s), made.errors.some(e => e.startsWith(ids[i] + ': hibás sor')) && cards(out.vocab, out.examples).of[ids[i]] === null, 'jóváhagyásnak vette, vagy nem jelezte: ' + ids[i]));
  },
  // a repóban álló app: nincs benne jóváhagyás nélküli mondat, és az app a mondatok forrásfájljait nem tölti be
  app(check) {
    const text = appText(ROOT), bad = leaks(SAJAT, text);
    check('készítő:app:nincs-szivárgás', !bad.length, 'jóváhagyás nélkül az app fájljai között: ' + bad.slice(0, 5));
    check('készítő:app:észrevenné', leaks(withState(() => 'elutasítva'), text).length === ids.filter(id => SAJAT[id][4] === OK).length, 'a visszavont jóváhagyást a készítő újrafuttatása nélkül nem venné észre');
    const loads = ['index.html', 'sw.js'].concat(fs.readdirSync(path.join(ROOT, 'pages')).map(f => 'pages/' + f)).filter(f => /["'][^"']*szokincs\/[^"']*["']/.test(read(f)));
    check('készítő:app:forrás-nincs-betöltve', !loads.length, 'a szokincs/ mappából tölt be: ' + loads);
  },
  // maga a parancs, ideiglenes másolaton: a visszavont mondat eltűnik a fájlokból; hibás állapotnál megáll, és semmit nem ír ki
  parancs(check, src) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hanziflow-keszito-')), at = f => path.join(dir, f);
    try {
      ['js', 'szokincs', 'tests/lib', 'tests/fixtures', 'pages'].forEach(d => fs.cpSync(path.join(ROOT, d), at(d), { recursive: true })); ['index.html', 'sw.js'].forEach(f => fs.copyFileSync(path.join(ROOT, f), at(f)));
      fs.writeFileSync(at(FILE), src);
      const run = rows => { fs.writeFileSync(at('szokincs/sajat.js'), 'module.exports = ' + JSON.stringify(rows) + ';\n'); return spawnSync(process.execPath, [FILE], { cwd: dir, encoding: 'utf8' }); };
      const rows = withState((id, i) => i === 10 ? 'átnézésre vár' : i === 20 ? 'elutasítva' : OK), first = run(rows), got = cards(fs.readFileSync(at('js/data/vocab.js'), 'utf8'), fs.readFileSync(at('js/data/vocab-examples.js'), 'utf8'));
      check('készítő:parancs:visszavonás', first.status === 0 && !leaks(rows, appText(dir)).length && ids.every((id, i) => got.of[id] === (i === 10 || i === 20 ? null : own(id))), first.stderr || 'a visszavont mondat az app fájljai között maradt, vagy más is eltűnt');
      const files = ['js/data/vocab.js', 'js/data/vocab-examples.js', 'js/data/pinyin-words.js', 'szokincs/sajat-mondatok.md', 'szokincs/sajat-mondatok.csv', 'szokincs/mondat-nelkul.md', 'szokincs/mondat-nelkul.csv'], state = () => files.map(f => fs.readFileSync(at(f), 'utf8')).join('\0'), was = state();
      const second = run(withState((id, i) => i === 10 ? 'kész' : OK));
      check('készítő:parancs:hibánál-megáll', second.status === 1 && second.stderr.includes(ids[10]) && state() === was, 'hibás állapottal is kiírta a fájlokat');
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  },
  // az előszűrő csak gyorsíthat: nélküle minden kimenet betűre ugyanaz
  gyorsítás(check, src, D) {
    const disk = read(FILE);
    if (!check('készítő:gyorsítás:van-előszűrő', disk.split(FILTER).length === 2, 'az előszűrő sora megváltozott: ezt a próbát is igazítani kell')) return;
    const all = s => { const m = maker(s), b = m.build(D); return Object.assign(m.render(b), { errors: b.errors.join('\n') }); }, a = all(src), b = all(disk.replace(FILTER, 'pool.map('));
    Object.keys(b).forEach(k => check('készítő:gyorsítás:' + k, a[k] === b[k], 'az előszűrő megváltoztatta a kimenetet'));
  }
};
module.exports = function (D, P, r) {
  const src = read(FILE); let ok = true;
  Object.keys(PARTS).forEach(k => PARTS[k]((id, good, detail) => { const x = r.check(id, good, detail); ok = x && ok; return x; }, src, D));
  r.feature('Szókincs', 'jóváhagyási kapu: csak jóváhagyott saját mondat kerül az appba', ok ? 'verified' : 'failed');
};
module.exports.PARTS = PARTS;
