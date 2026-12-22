// Önteszt a böngészős próbákhoz: elrontott VÁLASZKULCSOT adunk a tesztnek (az app adatai jók maradnak).
// Ha a teszt az apptól venné át a helyes választ, ezt nem venné észre.
const { loadData } = require('../lib/load');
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
module.exports = (D, P) => CASES.map(([name, file, jobName, spoil, expectId]) => ({
  name: 'önteszt:' + name,
  async run(page, r, t) {
    const d = loadData(); spoil(d);
    const rep = createReport([]);
    const job = require(file)(d, P, () => true).find(j => j.name === jobName);
    await job.run(page, rep.scope('x'), t);
    r.check('önteszt:' + name, rep.failures().some(f => f.id.startsWith(expectId)), 'a teszt nem vette észre az elrontott válaszkulcsot (' + expectId + ')');
  }
}));
