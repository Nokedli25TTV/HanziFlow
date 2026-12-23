// Adatellenőrzés: a tanulási út lépései és fejezetei, valamint a dolgozatok leckelistája.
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
  // a kezdőlap szószámai: leckénként az először ott előforduló szavak
  const seen = new Set(), fresh = C.map(l => {
    const zh = (l.words || []).flatMap(g => g.items).map(w => w.zh.replace(/\{([^|}]*)\|[^}]*\}/g, '$1').trim()).filter(z => !seen.has(z) && seen.add(z));
    return zh.length;
  });
  const listed = D.HANZIFLOW_LEVEL_WORDS.flatMap(lv => lv.words.map((n, i) => [lv.from + i, n]));
  r.check('szószám:leckék', listed.map(x => x[0]).join() === C.map(l => l.no).join(), 'a HANZIFLOW_LEVEL_WORDS nem fedi le pontosan a leckéket');
  listed.forEach(([no, n]) => r.check('szószám:l' + no, fresh[no] === n, `a course.js szerint ${fresh[no]}, a core.js szerint ${n}`));
  D.HANZIFLOW_TESTS.forEach(t => {
    t.lessons.forEach(n => r.check(`dolgozat:lecke:${t.id}:${n}`, C.some(l => l.no === n), 'nem létező lecke'));
    r.check('dolgozat:út:' + t.id, steps.some(s => s.module === 'tests' && s.href.includes('test=' + t.id)), 'nincs az úton');
  });
};
