// Önteszt a böngészős próbákhoz: elrontott VÁLASZKULCSOT adunk a tesztnek (az app adatai jók maradnak).
// Ha a teszt az apptól venné át a helyes választ, ezt nem venné észre.
const { loadData, read } = require('../lib/load');
const { createReport } = require('../lib/report');
const swap = q => { [q.a, q.wrong[0]] = [q.wrong[0], q.a]; };
const CASES = [
  ['felcserélt kvízválasz', '../quiz/play-lessons', 'kör:l20', d => d.HANZIFLOW_COURSE[20].quiz.forEach(swap), 'kör-kártyák:l20:check'],
  ['felcserélt olvasás-válasz', '../quiz/play-lessons', 'kör:l20', d => d.HANZIFLOW_COURSE[20].reading.questions.forEach(swap), 'kör-kártyák:l20:read'],
  ['két felcserélt magyar fordítás', '../quiz/play-lessons', 'kör:l20', d => { const e = d.HANZIFLOW_COURSE[20].points.flatMap(p => p.examples); e.forEach((x, i) => { x.hu = i % 2 ? x.hu : e[(i + 1) % e.length].hu; }); }, 'kör-kártyák:l20:listen'],
  ['elfogadottnak mondott rossz sorrend', '../quiz/play-modules', 'mondat:build', d => { d.HANZIFLOW_SM_BUILD[0][5] = [d.HANZIFLOW_SM_BUILD[0][1].map((_, k) => k).reverse().join(' ')]; }, 'modul-kártyák:mondat:build'],
  ['másik mérőszó', '../quiz/play-modules', 'mérőszó:sentence', d => { d.HANZIFLOW_MW_SENTENCES[0][1] = '张'; }, 'modul-kártyák:mérőszó:sentence'],
  ['rossz vizsga-válasz', '../quiz/play-tests', 'vizsga:hsk3', d => { const it = d.HANZIFLOW_EXAM_ITEMS.find(x => x.lv === 3 && x.t === 'passage'); [it.a, it.w[0]] = [it.w[0], it.a]; }, 'vizsga-kérdések:hsk3:bank'],
  ['elcsúsztatott jegyhatár', '../quiz/play-tests', 'dolgozat:h1a', d => { d.HANZIFLOW_TEST_GRADES[0][0] = 101; }, 'dolgozat-jegy:h1a:jo']
];

// Szándékos mentési hibák: a böngésző tárolóját rontjuk el az app oldalán (az app fájljai érintetlenek).
// A mentést figyelő térkép-próbának mindegyiknél el KELL buknia; az utolsó kettő ellenpróba: ott nem szabad.
const KEY = 'hanziflow_path_v1';
const SAVE_FAULTS = [
  ['a mentés csendben elvész', 'silent', 'térkép:mentés:szint'],
  ['a tároló megtelt', 'quota', 'térkép:mentés:szint'],
  ['csak a lépés eredménye nem mentődik', 'step', 'térkép:mentés:lépés'],
  ['oldalváltáskor a régi érték jön vissza', 'stale', 'térkép:mentés:oldalváltás-után'],
  ['késve megérkező mentés', 'late', null],
  ['hibátlan mentés', 'none', null]
];
function breakStorage({ kind, KEY }) {
  const set = Storage.prototype.setItem, get = Storage.prototype.getItem;
  // 'stale': az index.html második betöltésekor a lépés mentése előtti állapot áll vissza
  if (kind === 'stale' && /index\.html/.test(location.pathname)) {
    const v = JSON.parse(get.call(localStorage, KEY) || 'null');
    if (v) set.call(localStorage, KEY, JSON.stringify({ level: v.level, steps: {} }));
  }
  Storage.prototype.setItem = function (k, v) {
    if (k !== KEY || kind === 'none' || kind === 'stale') return set.apply(this, arguments);
    if (kind === 'silent') return;
    if (kind === 'quota') throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
    if (kind === 'step') { if (!Object.keys(JSON.parse(v).steps).length) set.apply(this, arguments); return; }
    if (kind === 'late') setTimeout(() => set.call(localStorage, k, v), 400);
  };
}
const saveJobs = (D, P) => SAVE_FAULTS.map(([name, kind, expectId]) => ({
  name: 'önteszt:mentés:' + name,
  async run(page, r, t) {
    await page.addInitScript(breakStorage, { kind, KEY });
    const rep = createReport([]);
    await require('../regression/path')(D, P, () => true).find(j => j.name === 'térkép:mentés').run(page, rep.scope('x'), t);
    const ids = rep.failures().map(f => f.id);
    r.check('önteszt:mentés:' + name, expectId ? ids.includes(expectId) : !ids.length,
      expectId ? `a próbának el kellett volna buknia (${expectId}), jelzett: ${ids.join(', ') || 'semmi'}` : 'a próbának át kellett volna mennie, jelzett: ' + ids.join(', '));
  }
}));

// Szándékosan elrontott Service Worker: az offline próbának jeleznie KELL
const SW_FAULTS = [
  ['a lecke címparaméterrel nincs a tárban', 'minden oldal hálózat nélkül', 'return u.origin + u.pathname;', 'return u.href;', 'offline:lecke:l57'],
  ['az aktiválás a másik app tárát is törli', 'telepítés és tárak', 'k.startsWith(CACHE_PREFIX) && ', '', 'offline:tárak'],
  ['a betűk és könyvtárak nem kerülnek a tárba', 'telepítés és tárak', "{ mode: 'cors', credentials: 'omit' }", "{ mode: 'no-cors' }", 'offline:betűk-könyvtárak']
];
const swJobs = (D, P) => SW_FAULTS.map(([name, job, from, to, expectId]) => {
  const sw = read('sw.js'), j = require('../regression/offline')(D, P, () => true, sw.replace(from, to)).find(x => x.name === 'offline:' + job);
  return Object.assign({}, j, { name: 'önteszt:sw:' + name, async run(page, r, t) {
    const rep = createReport([]);
    await j.run(page, rep.scope('x'), t);
    r.check('önteszt:sw:' + name, sw.includes(from) && rep.failures().some(f => f.id === expectId), 'az offline próba nem vette észre a hibát (' + expectId + ')');
  } });
});

// Szándékosan elrontott adattörlés a böngészőben: a felület próbájának jeleznie KELL (a Node-os párja: torles-hibak.js)
const ERASE_FAULTS = [
  ['a félbehagyott kör visszaíródik', 'félbehagyott kör két lapon', 'js/sync.js', 'GUARDED[k] && stale()', 'false', 'törlés-lap:kör:nem-ír-vissza'],
  ['a szó beírása nélkül is töröl', 'a fiókmenüből, mobil', 'js/app.js', "input.value.trim().toLocaleUpperCase('hu') === WORD", 'true', 'törlés-lap:mobil:'],
  ['a törlés minden kulcsot elvisz', 'a fiókmenüből, mobil', 'js/sync.js', 'const dropLocal = uid => {', "const dropLocal = uid => { Object.keys(localStorage).filter(k => !k.startsWith('hanziflow_sync')).forEach(k => RAW.removeItem(k));", 'törlés-lap:mobil:megmarad']
];
const eraseJobs = (D, P) => ERASE_FAULTS.map(([name, job, file, from, to, expectId]) => {
  const src = read(file), j = require('../regression/torles-lap')(D, P).find(x => x.name === 'törlés-lap:' + job);
  return Object.assign({}, j, { name: 'önteszt:törlés:' + name, net: { off: false, files: { [file]: src.replace(from, () => to) } }, async run(page, r, t) {
    const rep = createReport([]);
    try { await j.run(page, rep.scope('x'), t); } catch (e) { rep.scope('x').check('megszakadt', false, String(e && e.message)); }
    r.check('önteszt:törlés:' + name, src.split(from).length === 2 && rep.failures().some(f => f.id.startsWith(expectId)), 'a próba nem vette észre a hibát (' + expectId + '), jelzett: ' + rep.failures().map(f => f.id));
  } });
});

module.exports = (D, P) => saveJobs(D, P).concat(swJobs(D, P), eraseJobs(D, P), CASES.map(([name, file, jobName, spoil, expectId]) => ({
  name: 'önteszt:' + name,
  async run(page, r, t) {
    const d = loadData(); spoil(d);
    const rep = createReport([]);
    const job = require(file)(d, P, () => true).find(j => j.name === jobName);
    await job.run(page, rep.scope('x'), t);
    r.check('önteszt:' + name, rep.failures().some(f => f.id.startsWith(expectId)), 'a teszt nem vette észre az elrontott válaszkulcsot (' + expectId + ')');
  }
})));
