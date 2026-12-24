// Adatellenőrzés: a szókincs (js/data/vocab.js, vocab-examples.js) pontosan az-e, amit a leckékből és a kézi döntésekből
// a készítő előállít; megvan-e minden kiadott azonosító, minden leckeszó és minden leckehivatkozás.
const { read } = require('../lib/load');
const { build, render } = require('../../szokincs/keszit');
const pinyinLista = require('../../szokincs/pinyin-lista');
const norm = py => py.replace(/[\s·'’]/g, ''), plain = zh => zh.replace(/\{([^|{}]+)\|[^{}]+\}/g, '$1');

module.exports = function (D, P, r) {
  const V = D.HANZIFLOW_VOCAB, S = D.HANZIFLOW_VOCAB_SENTENCES, E = D.HANZIFLOW_VOCAB_EXAMPLES, C = D.HANZIFLOW_COURSE;
  const made = build(D), out = render(made);
  r.check('szókincs:döntések', !made.errors.length, made.errors.slice(0, 4).join(' | '));
  [['js/data/vocab.js', out.vocab], ['js/data/pinyin-words.js', pinyinLista(C, P)], ['js/data/vocab-examples.js', out.examples], ['szokincs/mondat-nelkul.csv', out.csv], ['szokincs/mondat-nelkul.md', out.md]].forEach(([f, want]) =>
    r.check('szókincs:friss:' + f, read(f) === want, 'eltér a készítő kimenetétől → node szokincs/keszit.js'));

  const ids = V.map(w => w[0] + '|' + norm(w[1]) + (w[5] > 1 ? '|' + w[5] : '')), set = new Set(ids);
  r.check('szókincs:egyedi-azonosító', set.size === V.length, 'ismétlődő azonosító');
  // a haladás az azonosítóhoz kötődik: ami egyszer kikerült, nem tűnhet el
  const lock = read('tests/fixtures/szokincs-azonositok.txt').trim().split('\n');
  lock.forEach(id => r.check('szókincs:megmarad:' + id, set.has(id), 'kiadott azonosító tűnt el'));
  r.check('szókincs:rögzítve', ids.every(id => lock.includes(id)), 'új azonosító nincs a rögzített listán');

  const approved = new Map(made.review.filter(x => x.done).map(x => [x.w.id, x.done]));
  V.forEach((w, i) => {
    const [zh, py, hu, lessons, pos] = w, bad = [];
    if (!hu || !lessons.length || lessons.some(n => !C.some(l => l.no === n))) bad.push('hiányzó jelentés vagy nem létező lecke');
    if (V.some((x, k) => k !== i && x[0] === zh) && !pos) bad.push('azonos írásjegy szófaj nélkül');
    if (E[i] >= 0 && approved.has(ids[i])) {        // nem gépi választás: csak a jóváhagyott mondat állhat itt, a jóváhagyott fordítással
      const s = S[E[i]], c = approved.get(ids[i]);
      if (c.state !== 'jóváhagyva' || plain(s[0]) !== c.zh || s[1] !== (c.fixed || c.hu) || !s[1]) bad.push('a mondat nem a jóváhagyott mondat');
      if (/[\u3400-\u9fff]/.test(s[0].replace(/\{[^{}]+\}/g, '')) || !plain(s[0]).includes(zh)) bad.push('a mondat jelölése hiányos, vagy nincs benne a szó');
    } else if (E[i] >= 0) {
      const s = S[E[i]], L = s && C.find(l => l.no === s[2]);
      const own = L && [...(L.points || []).flatMap(p => p.examples || []), ...(L.phrases || []), ...(L.dialogue ? L.dialogue.lines : []), ...(L.reading ? L.reading.text : [])];
      if (!own || !own.some(x => x.zh && x.zh.trim() === s[0] && x.hu === s[1])) bad.push('a mondat nem a megjelölt lecke változatlan mondata');
      else if (!plain(s[0]).includes(zh)) bad.push('a mondatban nincs benne a szó');
    }
    r.check('szókincs:szó:' + ids[i], !bad.length, bad.join('; '));
  });
  r.check('szókincs:mondatlista', E.length === V.length && new Set(E.filter(x => x >= 0)).size === S.length, 'a mondatok és a szavak listája nem fedi egymást');
  made.review.forEach(x => r.check('szókincs:jóváhagyás:' + x.w.id, (E[ids.indexOf(x.w.id)] >= 0) === x.cand.some(c => c.state === 'jóváhagyva'), 'jóváhagyás nélkül került be mondat, vagy a jóváhagyott kimaradt'));
  C.forEach(L => {
    const miss = (L.words || []).flatMap(g => g.items).filter(x => { const m = /\{([^|]+)\|([^}]+)\}/.exec(x.zh); return !V.some(w => w[0] === m[1] && norm(w[1]) === norm(m[2]) && w[3].includes(L.no)); });
    r.check('szókincs:lecke:' + L.id, !miss.length, 'nincs a szókincsben: ' + miss.map(x => x.zh).join(', '));
  });

  // önpróba: azonos írású szóról döntés nélkül a készítő nem dönthet magától
  const copy = JSON.parse(JSON.stringify({ C })).C;
  copy[20].words[0].items.push({ zh: '{水|shuǐ}', pinyin: 'shuǐ', hu: 'próba' });
  r.check('szókincs:döntés-kötelező', build(Object.assign({}, D, { HANZIFLOW_COURSE: copy })).errors.some(e => e.startsWith('水|shuǐ')), 'a készítő szó nélkül összevont két azonos írású szót');
};
