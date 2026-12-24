#!/usr/bin/env node
// HanziFlow — tesztfuttató. Használat: lásd tests/README.md
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const { ROOT, loadData, loadPinyin } = require('./lib/load');
const { createReport, render } = require('./lib/report');

const STATIC = {                                   // Node-ban futnak, böngésző nélkül
  data: [['Adat: leckék', './data/lessons'], ['Adat: út és dolgozatok', './data/path'], ['Adat: feladatbankok', './data/banks'],
         ['Adat: szókincs', './data/vocab'], ['Szókincs: ütemező', './data/fsrs'], ['Tesztkörnyezet: készítő', './data/tesztkornyezet'],
         ['Tesztkörnyezet: Firestore-szabályok', './data/szabalyok'], ['Fejlesztői központ: nyilvántartás', './data/admin']],
  content: [['Tartalom: szerkezetek, hivatkozások', './content/structures']],
  quiz: [['Kvíz: kérdések szerkezete', './quiz/static'], ['Kvíz: pinyin-válaszok', './quiz/pinyin-engine']],
  regression: [['Regresszió: szókincs-szinkron', './regression/vocab-sync'], ['Regresszió: adatszinkron', './regression/sync'],
               ['Regresszió: adattörlés', './regression/torles'], ['Regresszió: a szókincs készítője és a jóváhagyási kapu', './regression/szokincs-keszito']],
  self: [['Önteszt: jeleznek-e az ellenőrzések', './self/self'], ['Önteszt: elbukik-e a hibás adattörlés', './self/torles-hibak'],
         ['Önteszt: elbukik-e a hibás jóváhagyási kapu', './self/kapu-hibak'], ['Önteszt: elbukik-e a hibás fejlesztői nyilvántartás', './self/admin-hibak']]
};
const BROWSER = {                                  // fej nélküli Chromium, saját http:// eredet, szerver nélkül
  self: [['Önteszt: észreveszik-e a hibát a böngészős próbák', './self/self-browser']],
  quiz: [['Kvíz: lecke-körök', './quiz/play-lessons'], ['Kvíz: gyakorló modulok', './quiz/play-modules'],
         ['Kvíz: dolgozatok és próbavizsgák', './quiz/play-tests']],
  regression: [['Regresszió: oldalak', './regression/pages'], ['Regresszió: tanulási út', './regression/path'],
               ['Regresszió: szintenkénti betöltés', './regression/course-load'],
               ['Regresszió: Ma esedékes', './regression/today'],
               ['Regresszió: navigáció', './regression/nav'],
               ['Regresszió: indítógomb', './regression/start-button'],
               ['Regresszió: vizsgakeret', './regression/paper'], ['Regresszió: állapotjelek', './regression/state'], ['Regresszió: kilépés', './regression/exit'], ['Regresszió: szókincs', './regression/vocab'],
               ['Regresszió: statisztika', './regression/stats'], ['Regresszió: belépés', './regression/auth'], ['Regresszió: adattörlés a felületen', './regression/torles-lap'], ['Regresszió: régi lap a törlés után', './regression/regi-lap'], ['Regresszió: korábbi mentés', './regression/save'], ['Regresszió: elkülönítés', './regression/isolation'],
               ['Regresszió: offline és frissítés', './regression/offline'], ['Regresszió: fejlesztői központ', './regression/admin']]
};
const NOT_COVERED = [
  'A kínai mondatok természetessége és nyelvi helyessége: anyanyelvi lektor dolga.',
  'A magyar fordítások és magyarázatok pontossága.',
  'A hang: a teszt minden hálózati kérést letilt, a felolvasás nem szólal meg.',
  'Belépés és szinkronizálás a valódi Firebase-szel (az oldalakat, a jelszó-visszaállítást és a szinkront hamis Firebase-zel próbáljuk; valódi levél nem megy ki).',
  'Telepítés a telefon kezdőképernyőjére, és a böngésző saját frissítés-ellenőrzése (a Service Workert, az offline megnyitást és a változatváltást próbáljuk).',
  'Valódi telefon, más böngésző (Safari, Firefox) és képernyőolvasó.'
];

const arg = (name, dflt) => { const a = process.argv.find(x => x.startsWith('--' + name + '=')); return a ? a.split('=')[1] : dflt; };
if (process.argv.includes('--help')) { console.log('node tests/run.js [--only=data,content,quiz,regression,self] [--lessons=99-102] [--static] [--jobs=4]'); process.exit(0); }
const only = arg('only', 'data,content,quiz,regression,self').split(',');
const unknown = only.filter(x => !STATIC[x] && !BROWSER[x]);
if (unknown.length) { console.error('Ismeretlen csomag: ' + unknown.join(', ')); process.exit(2); }
const range = arg('lessons', '0-9999').split('-').map(Number), from = range[0], to = range.length > 1 ? range[1] : range[0];
const inScope = l => l.no >= from && l.no <= to;
const partial = only.length < 5 || from > 0 || to < 9999 || process.argv.includes('--static');

// az app fájljainak ujjlenyomata: a futás végén ugyanennek kell lennie
function fingerprint() {
  const h = crypto.createHash('sha1');
  ['js', 'css', 'pages'].forEach(function dir(d) { fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).forEach(e => {
    const f = d + '/' + e.name;
    if (e.isDirectory()) dir(f); else h.update(f).update(fs.readFileSync(path.join(ROOT, f)));
  }); });
  ['index.html', 'sw.js'].forEach(f => h.update(fs.readFileSync(path.join(ROOT, f))));
  return h.digest('hex');
}

(async () => {
  const t0 = Date.now(), before = fingerprint(), rep = createReport();
  const D = loadData(), P = loadPinyin();
  for (const k of only) for (const [name, file] of STATIC[k] || []) await require(file)(D, P, rep.scope(name), inScope);

  const suites = process.argv.includes('--static') ? [] : only.flatMap(k => BROWSER[k] || []);
  if (suites.length) {
    const { withBrowser } = require('./lib/browser');
    const jobs = suites.flatMap(([name, file]) => require(file)(D, P, inScope).map(j => Object.assign({ r: rep.scope(name) }, j)));
    await withBrowser(jobs, Number(arg('jobs', 4)));
  }
  rep.scope('Az app fájljai').check('fájlok:változatlan', fingerprint() === before, 'a tesztfutás módosította az app fájljait');
  if (!partial) rep.unusedKnown().forEach(k => rep.notes.push(`Fölösleges sor a known.js-ben (már nem fordul elő): ${k.id}`));

  let commit = '?';
  try { commit = execFileSync('git', ['-C', ROOT, 'rev-parse', '--short', 'HEAD']).toString().trim() +
    (execFileSync('git', ['-C', ROOT, 'status', '--porcelain']).toString().trim() ? ' + nem commitolt változások' : ''); } catch (e) {}
  const meta = { date: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', seconds: Math.round((Date.now() - t0) / 1000), commit,
                 scope: (partial ? 'RÉSZLEGES' : 'teljes') + ` (csomagok: ${only.join(', ')}${from > 0 || to < 9999 ? '; leckék: ' + from + '–' + to : ''}${process.argv.includes('--static') ? '; böngésző nélkül' : ''})`,
                 notCovered: NOT_COVERED };
  const md = render(rep, meta), out = path.join(__dirname, 'report');
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'report.md'), md + '\n');
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ meta, suites: rep.suites, features: rep.features, notes: rep.notes }, null, 1));
  console.log(md + '\n\nA jelentés: tests/report/report.md');
  process.exit(rep.failures().length ? 1 : 0);
})().catch(e => { console.error('A tesztfutás megszakadt: ' + (e && e.stack || e)); process.exit(2); });
