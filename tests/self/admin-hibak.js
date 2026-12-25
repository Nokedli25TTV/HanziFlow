// Önteszt: a fejlesztői központ nyilvántartásának ellenőrzése észreveszi-e a szándékos hibákat.
const { derived } = require('../../admin/keszit'), { problems, history } = require('../data/admin');
module.exports = function (D, P, r) {
  const commits = history(), copy = () => JSON.parse(JSON.stringify(derived()));
  if (!r.check('admin-önteszt:alap', !problems(copy(), commits).length, 'a valódi nyilvántartás hibás')) return;
  const written = d => d.days.map(x => x.entries.find(e => (e.commits || []).length)).filter(Boolean);      // napok, amelyeken már van beírt commit (az új nap első mentésekor még nincs)
  const task = (d, f) => d.tasks.find(f), blocked = t => t.status === 'blocked' && (t.blockedBy || []).length;
  const cases = {
    'nem létező commit a feladatnál': d => { task(d, t => t.commits).commits.push('0000000'); },
    'nyom nélkül elkészült feladat': d => { const t = task(d, x => x.status === 'planned'); t.status = 'done'; delete t.commits; delete t.evidence; },
    'folyamatban, pedig még másra vár': d => { task(d, blocked).status = 'progress'; },
    'blokkolt, pedig az akadálya elkészült': d => { const t = task(d, blocked); t.blockedBy.forEach(id => { const b = task(d, x => x.id === id); b.status = 'done'; b.evidence = 'próba'; }); },
    'elkészült feladat maradt az akadályok között': d => { const t = task(d, blocked); t.blockedBy = t.blockedBy.concat(task(d, x => x.status === 'done').id); },
    'körbe mutató akadály': d => { const t = task(d, blocked), b = task(d, x => x.id === t.blockedBy[0]); b.blockedBy = [t.id]; b.status = 'blocked'; },
    'ismeretlen állapot': d => { d.tasks[0].status = 'kész'; },
    'ismétlődő feladat-azonosító': d => { d.tasks[1].id = d.tasks[0].id; },
    'indoklás nélküli feladat': d => { delete d.tasks[0].why; },
    'naplóból kimaradt commit': d => { const e = d.days[d.days.length - 1].entries.find(x => x.commits); e.commits.pop(); },
    'rossz naphoz írt commit': d => { const [a, b] = written(d); b.commits.push(a.commits.pop()); },
    'kétszer naplózott commit': d => { const e = written(d)[0]; e.commits.push(e.commits[0]); },
    'felcserélt napok': d => { d.days.reverse(); },
    'a kiadási listáról lemaradt feladat': d => { d.releases.next.steps[1].tasks.pop(); },
    'két élő változat': d => { d.releases.history.forEach(x => { x.live = true; }); }
  };
  Object.entries(cases).forEach(([name, spoil]) => { const d = copy(); spoil(d); r.check('admin-önteszt:' + name, problems(d, commits).length > 0, 'a hibát nem vette észre'); });
};
