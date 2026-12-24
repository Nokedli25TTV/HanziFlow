// Adatellenőrzés: a tanulási út lépései és fejezetei, valamint a dolgozatok leckelistája.
const { read, COURSE_FILES } = require('../lib/load');
module.exports = function (D, P, r, inScope) {
  const steps = D.HANZIFLOW_PATH, units = D.HANZIFLOW_PATH_UNITS, C = D.HANZIFLOW_COURSE;
  const ids = new Set(steps.map(s => s.id));
  r.check('út:lépés-azonosítók', ids.size === steps.length, 'ismétlődő lépés');
  r.check('út:fejezet-azonosítók', new Set(units.map(u => u.id)).size === units.length, 'ismétlődő fejezet');
  const used = units.flatMap(u => u.steps);
  r.check('út:egy-fejezet', new Set(used).size === used.length, 'egy lépés több fejezetben');
  used.forEach(id => r.check('út:létező-lépés:' + id, ids.has(id), 'a fejezet nem létező lépésre mutat'));
  steps.forEach(s => {
    r.check('út:fejezetben:' + s.id, used.includes(s.id), 'fejezet nélküli lépés');
    ['title', 'desc', 'glyph', 'module', 'href'].forEach(k => r.check(`út:mező:${s.id}.${k}`, !!s[k], 'hiányzó mező'));
    const m = /lesson\.html\?id=(\w+)(?:&round=(\w+))?/.exec(s.href || '');
    if (s.module === 'lesson') {
      r.check('út:lecke:' + s.id, m && C.some(l => l.id === m[1]), 'nem létező lecke: ' + s.href);
      r.check('út:kör:' + s.id, m && (s.mode || undefined) === m[2], 'a mode és a round eltér');
    }
    const t = /tests\.html\?test=(\w+)/.exec(s.href || '');
    if (s.module === 'tests') r.check('út:dolgozat:' + s.id, t && D.HANZIFLOW_TESTS.some(x => x.id === t[1]), 'nem létező dolgozat: ' + s.href);
  });
  C.filter(l => l.no > 0 && inScope(l)).forEach(l => ['lesson', 'listen', 'read'].forEach(k =>
    r.check(`út:lecke-lépés:${l.id}-${k}`, ids.has(`${l.id}-${k}`), 'a lecke köre nincs az úton')));
  // a kezdőlap szószámai: leckénként a szókincs azon szavai, amelyek ott szerepelnek először
  const fresh = C.map(l => D.HANZIFLOW_VOCAB.filter(w => w[3][0] === l.no).length);
  const listed = D.HANZIFLOW_LEVEL_WORDS.flatMap(lv => lv.words.map((n, i) => [lv.from + i, n]));
  r.check('szószám:leckék', listed.map(x => x[0]).join() === C.map(l => l.no).join(), 'a HANZIFLOW_LEVEL_WORDS nem fedi le pontosan a leckéket');
  listed.forEach(([no, n]) => r.check('szószám:l' + no, fresh[no] === n, `a vocab.js szerint ${fresh[no]}, a core.js szerint ${n}`));
  // szintenkénti fájlok: mindegyikben pontosan a saját leckéi, és a kérdésszámok táblája egyezik (ebből tudja az ismétlés, mely kérdések léteznek)
  COURSE_FILES.forEach((f, i) => { const lv = D.HANZIFLOW_LEVEL_WORDS[i], ids = [...read(f).matchAll(/^\s*id: 'l(\d+)', no: (\d+)/gm)].map(m => m[1] + ':' + m[2]);
    r.check('szintfájl:' + f, ids.join() === lv.words.map((_, k) => `${lv.from + k}:${lv.from + k}`).join(), 'nem a szint leckéi állnak benne, sorban: ' + ids); });
  r.check('kérdésszám:leckék', D.HANZIFLOW_QUIZ_COUNTS.length === C.length, 'a HANZIFLOW_QUIZ_COUNTS nem fedi le a leckéket');
  C.forEach(l => r.check('kérdésszám:' + l.id, D.HANZIFLOW_QUIZ_COUNTS[l.no] === l.quiz.length, `a leckében ${l.quiz.length}, a core.js szerint ${D.HANZIFLOW_QUIZ_COUNTS[l.no]}`));
  D.HANZIFLOW_TESTS.forEach(t => {
    t.lessons.forEach(n => r.check(`dolgozat:lecke:${t.id}:${n}`, C.some(l => l.no === n), 'nem létező lecke'));
    r.check('dolgozat:út:' + t.id, steps.some(s => s.module === 'tests' && s.href.includes('test=' + t.id)), 'nincs az úton');
  });
};
