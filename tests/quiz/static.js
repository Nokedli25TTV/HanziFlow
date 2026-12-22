// Kvízteszt adatszinten: a kérdések szerkezete, és van-e köztük géppel felismerhető kétértelműség.
const { strip, norm } = require('../lib/text');
module.exports = function (D, P, r, inScope) {
  D.HANZIFLOW_COURSE.filter(inScope).forEach(l => {
    const sets = [['quiz', l.quiz], ['reading', l.reading ? l.reading.questions : []]];
    sets.forEach(([n, qs]) => qs.forEach((q, i) => {
      const at = `${l.id}.${n}[${i}]`, opts = [q.a].concat(q.wrong || []);
      r.check('kvíz-válaszok:' + at, opts.length === 4 && opts.every(o => typeof o === 'string' && o.trim()), '1 jó + 3 rossz válasz kell');
      r.check('kvíz-egyedi:' + at, new Set(opts.map(o => strip(o).trim())).size === opts.length, opts.map(strip).join(' / '));
      r.check('kvíz-indoklás:' + at, !!(q.why && q.why.trim()), 'nincs magyarázat');
      if (q.point !== undefined) r.check('kvíz-pont:' + at, q.point >= 1 && q.point <= l.points.length, 'point=' + q.point);
    }));
    r.check('kvíz-kérdések:' + l.id, new Set(l.quiz.map(q => norm(q.q) + '|' + norm(q.zh || '') + '|' + norm(q.a))).size === l.quiz.length, 'ismétlődő kérdés');
    if (!l.ownOnly) l.points.forEach((p, i) => r.check(`kvíz-lefedés:${l.id}.p${i + 1}`, l.quiz.some(q => q.point === i + 1), 'nincs kérdés ehhez a ponthoz'));
    // a példákból készített kérdéseknél két azonos fordítású, különböző mondat egyszerre lenne jó válasz
    const ex = l.points.flatMap(p => p.examples).concat(l.phrases || []);
    if (!l.ownOnly) ex.forEach((a, i) => ex.slice(i + 1).forEach(b => {
      if (norm(a.zh) !== norm(b.zh)) r.check(`azonos-fordítás:${l.id}:${strip(a.zh)}`, norm(a.hu) !== norm(b.hu), `${strip(a.zh)} / ${strip(b.zh)} = ${a.hu}`);
    }));
  });
  r.note('Hogy egy „rossz" kvízválasz nyelvtanilag vagy jelentésben mégis helyes-e, azt a gép nem tudja eldönteni — ehhez emberi átnézés kell.');
};
