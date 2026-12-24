// Adatellenőrzés: a szókincs (js/data/vocab.js, vocab-examples.js) pontosan az-e, amit a leckékből és a kézi döntésekből
// a készítő előállít; megvan-e minden kiadott azonosító, minden leckeszó és minden leckehivatkozás.
const { read } = require('../lib/load');
const { build, render } = require('../../szokincs/keszit');
const pinyinLista = require('../../szokincs/pinyin-lista'), SAJAT = require('../../szokincs/sajat');
const { checkMarkup, checkSandhi } = require('./lessons'), { TERMS } = require('../content/structures');
const norm = py => py.replace(/[\s·'’]/g, ''), plain = zh => zh.replace(/\{([^|{}]+)\|[^{}]+\}/g, '$1');

module.exports = function (D, P, r) {
  const V = D.HANZIFLOW_VOCAB, S = D.HANZIFLOW_VOCAB_SENTENCES, E = D.HANZIFLOW_VOCAB_EXAMPLES, C = D.HANZIFLOW_COURSE;
  const made = build(D), out = render(made);
  r.check('szókincs:döntések', !made.errors.length, made.errors.slice(0, 4).join(' | '));
  [['js/data/vocab.js', out.vocab], ['js/data/pinyin-words.js', pinyinLista(C, P)], ['js/data/vocab-examples.js', out.examples], ['szokincs/mondat-nelkul.csv', out.csv], ['szokincs/mondat-nelkul.md', out.md], ['szokincs/sajat-mondatok.csv', out.ownCsv], ['szokincs/sajat-mondatok.md', out.ownMd]].forEach(([f, want]) =>
    r.check('szókincs:friss:' + f, read(f) === want, 'eltér a készítő kimenetétől → node szokincs/keszit.js'));

  const ids = V.map(w => w[0] + '|' + norm(w[1]) + (w[5] > 1 ? '|' + w[5] : '')), set = new Set(ids);
  r.check('szókincs:egyedi-azonosító', set.size === V.length, 'ismétlődő azonosító');
  // a haladás az azonosítóhoz kötődik: ami egyszer kikerült, nem tűnhet el
  const lock = read('tests/fixtures/szokincs-azonositok.txt').trim().split('\n');
  lock.forEach(id => r.check('szókincs:megmarad:' + id, set.has(id), 'kiadott azonosító tűnt el'));
  r.check('szókincs:rögzítve', ids.every(id => lock.includes(id)), 'új azonosító nincs a rögzített listán');

  const okOwn = x => !!x.own && x.own.state === 'jóváhagyva';
  const approved = new Map(made.review.filter(x => x.done || okOwn(x)).map(x => [x.w.id, x.done || { state: x.own.state, zh: x.own.text, hu: x.own.hu }]));
  // kártyánként egy bejegyzés, és mindegyik érvényes mondatindex; -1 csak olyan kártyán állhat, amelyhez nincs leckemondat és jóváhagyott mondat sem
  const none = new Set(made.review.map(x => x.w.id).filter(id => !approved.has(id))), stray = ids.filter((id, i) => none.has(id) ? E[i] !== -1 : !(Number.isInteger(E[i]) && E[i] >= 0 && E[i] < S.length));
  r.check('szókincs:mondatindex', E.length === V.length && !stray.length, `${V.length} kártya, ${E.length} bejegyzés; hibás index: ${stray.slice(0, 5)}`);
  V.forEach((w, i) => {
    const [zh, py, hu, lessons, pos] = w, bad = [];
    if (!hu || !lessons.length || lessons.some(n => !C.some(l => l.no === n))) bad.push('hiányzó jelentés vagy nem létező lecke');
    if (V.some((x, k) => k !== i && x[0] === zh) && !pos) bad.push('azonos írásjegy szófaj nélkül');
    if (E[i] >= 0 && approved.has(ids[i])) {        // nem gépi választás: csak a jóváhagyott mondat állhat itt, a jóváhagyott fordítással
      const s = S[E[i]] || ['', ''], c = approved.get(ids[i]);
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
  made.review.forEach(x => r.check('szókincs:jóváhagyás:' + x.w.id, (E[ids.indexOf(x.w.id)] >= 0) === (x.cand.some(c => c.state === 'jóváhagyva') || okOwn(x)), 'jóváhagyás nélkül került be mondat, vagy a jóváhagyott kimaradt'));
  C.forEach(L => {
    const miss = (L.words || []).flatMap(g => g.items).filter(x => { const m = /\{([^|]+)\|([^}]+)\}/.exec(x.zh); return !V.some(w => w[0] === m[1] && norm(w[1]) === norm(m[2]) && w[3].includes(L.no)); });
    r.check('szókincs:lecke:' + L.id, !miss.length, 'nincs a szókincsben: ' + miss.map(x => x.zh).join(', '));
  });

  // saját mondatok: ugyanaz a pinyin-ellenőrzés, mint a leckéknél; ami nincs jóváhagyva, annak a szövege sem szerepelhet az app adatai között
  const shipped = plain(['js/data/vocab.js', 'js/data/vocab-examples.js'].map(read).join('\n'));
  made.review.filter(x => x.own).forEach(({ w, own }) => {
    checkMarkup(own.zh, `saját.${w.id}.zh`, r, P); checkSandhi(own.zh, `saját.${w.id}`, r);
    r.check('szókincs:saját:' + w.id, shipped.includes(own.text) === (own.state === 'jóváhagyva'), 'jóváhagyás nélkül van az appban, vagy a jóváhagyott hiányzik: ' + own.text);
  });
  // a jóváhagyott saját mondat a sajat.js-ből közvetlenül: betűre ez áll a kártyáján, csak azon az egy kártyán, és más mondat szövegével sem egyezik
  Object.keys(SAJAT).filter(k => SAJAT[k][4] === 'jóváhagyva').forEach(k => {
    const at = E[ids.indexOf(k)], s = S[at], [zh, hu] = SAJAT[k];
    r.check('szókincs:saját-kártya:' + k, !!s && s[0] === zh && s[1] === hu && s[2] === 0 && E.filter(x => x === at).length === 1 && S.filter(x => plain(x[0]) === plain(zh)).length === 1, 'nem ez a mondat áll a kártyán, vagy kétszer szerepel: ' + plain(zh));
  });
  // jóváhagyott szóhasználat a kártyákon, a mondataikon és a Pinyin-táblán
  TERMS.forEach(([zh, wrong]) => {
    const said = V.filter(w => w[0] === zh).map(w => w[2]).concat(S.filter(s => plain(s[0]).includes(zh)).map(s => s[1]), read('js/data/pinyin-words.js').split('\n').filter(x => x.startsWith(`["${zh}"`)));
    r.check('szókincs:szóhasználat:' + zh, said.length > 2 && !said.some(x => wrong.test(x)), 'téves magyar megfelelő: ' + said.find(x => wrong.test(x)));
  });
  // önpróba: jóváhagyva bekerül, más állapotban nem; a rossz sort a készítő jelzi
  const [id, line] = Object.entries(SAJAT)[0];
  {
    const make = (change, key = id) => { const b = build(D, { [key]: Object.assign(line.slice(), change) }); return Object.assign(b, { app: plain(render(b).examples).includes(plain(line[0])) }); };
    const yes = make({ 4: 'jóváhagyva' });
    r.check('szókincs:saját-állapot', yes.app && !yes.errors.length && [undefined, 'átnézésre vár', 'elutasítva'].every(s => !make({ 4: s }).app), 'nem az állapot dönti el, hogy a saját mondat az appba kerül-e');
    [['más szó', { 0: '{你|nǐ}{好|hǎo}。' }], ['jelöletlen írásjegy', { 0: line[0].replace('。', '了。') }], ['nincs fordítás', { 1: '' }], ['ismeretlen állapot', { 4: 'kész' }], ['kártya nélkül', {}, 'nincs|ilyen']].forEach(([name, change, key]) =>
      r.check('szókincs:saját-hiba:' + name, make(change, key).errors.length, 'a készítő nem vette észre'));
  }

  // önpróba: azonos írású szóról döntés nélkül a készítő nem dönthet magától
  const copy = JSON.parse(JSON.stringify({ C })).C;
  copy[20].words[0].items.push({ zh: '{水|shuǐ}', pinyin: 'shuǐ', hu: 'próba' });
  r.check('szókincs:döntés-kötelező', build(Object.assign({}, D, { HANZIFLOW_COURSE: copy })).errors.some(e => e.startsWith('水|shuǐ')), 'a készítő szó nélkül összevont két azonos írású szót');
};
