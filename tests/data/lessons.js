// Adatellenőrzés: a leckék mezői, azonosítói, a pinyin-jelölés, a szótagok és a 不 / 一 tónusváltása.
const { HANZI, strip, tokens, syllables, flat, hanziOf, toneOf, plain, walk } = require('../lib/text');

// ahol a 一 megtartja az első tónusát: sorszám, dátum, számjegy, 一来 … 二来, 万一, 之一; a hét napja (周一) és a 月 utáni 一日 külön feltétel
const YI_PREV = '第期之万五二三四六七八九十〇', YI_NEXT = '月号楼来二三四五六七八九十〇';
// a szándékosan hibás mondatokban a szavak sorrendje rossz: ott a tónusváltás nem vizsgálható
const JUMBLED = /\.(wrong|mistakes)\b/;

// Példában, szóban (.zh) minden szótag külön áll; a magyarázatokban a pinyin szavanként egybe van írva,
// ott a motor bontja szótagokra. Az erhua (儿) nem külön szótag.
function checkMarkup(text, where, r, P) {
  const isSyllable = s => P.isSyllable(s.replace(/ü/g, 'v'));
  const open = (text.match(/\{/g) || []).length, close = (text.match(/\}/g) || []).length;
  r.check('jelölés:' + where, open === close && open === tokens(text).length, 'hibás kapcsos jelölés: ' + text.slice(0, 80));
  tokens(text).forEach(t => {
    const n = hanziOf(t.zh).length, er = (t.zh.match(/儿/g) || []).length;
    const fits = k => k <= n && k >= n - er;
    let syl = syllables(t.py);
    if (syl.length !== n && !/\.zh$/.test(where)) syl = P.parse(t.py).map(s => s.base.replace(/v/g, 'ü'));
    r.check(`szótagszám:${where}:${t.zh}`, fits(syl.length), `${t.zh} = ${n} írásjegy, „${t.py}" = ${syl.length} szótag`);
    if (fits(syl.length)) syl.forEach(s => {
      const p = plain(s), noR = p.length > 2 && p.endsWith('r') ? p.slice(0, -1) : p;
      r.check(`szótag:${where}:${s}`, isSyllable(p) || isSyllable(noR), 'nincs ilyen pinyin-szótag');
    });
  });
}
function checkSandhi(text, where, r) {
  const seq = [];                              // [írásjegy, szótag, kezdet, vég]; a vég csak a szó utolsó jegyénél
  tokens(text).forEach(t => {
    const cs = [...t.zh], ys = syllables(t.py);
    if (cs.length !== ys.length) { seq.push([null]); return; }
    cs.forEach((c, i) => seq.push([c, ys[i], i === 0 ? t.start : null, i === cs.length - 1 ? t.end : null]));
  });
  seq.forEach((c, i) => {
    const n = seq[i + 1], prev = seq[i - 1];
    if (!c[0] || !n || !n[0]) return;
    if (c[3] !== null && c[3] !== n[2]) return;  // írásjel vagy magyar szöveg választja el
    const y = c[1].toLowerCase(), t = toneOf(n[1]);
    if (c[0] === '不' && y !== 'bu') r.check(`不:${where}`, y === (t === 4 ? 'bú' : 'bù'), `${strip(text).slice(0, 60)} — ${c[1]} + ${n[1]}`);
    if (c[0] === '一' && y !== 'yi' && t && !YI_NEXT.includes(n[0]) && !(prev && prev[0] && YI_PREV.includes(prev[0])) && !(n[0] === '日' && prev && prev[0] === '月') && !(prev && prev[0] === '周' && /\{[下上这]?周一\|/.test(text)))
      r.check(`一:${where}`, y === (t === 4 ? 'yí' : 'yì'), `${strip(text).slice(0, 60)} — ${c[1]} + ${n[1]}`);
  });
}

module.exports = function (D, P, r, inScope) {
  const C = D.HANZIFLOW_COURSE;
  r.check('lecke:azonosítók', new Set(C.map(l => l.id)).size === C.length, 'ismétlődő lecke-azonosító');
  C.forEach((l, i) => r.check('lecke:sorszám:' + l.id, l.no === i && l.id === 'l' + i, `no=${l.no}, helye=${i}`));

  C.filter(inScope).forEach(l => {
    // ezeket az oldal nyers szövegként írja ki: a {汉字|pinyin} jelölés kilátszana
    [['title', [l.title]], ['lead', [l.lead]], ['cando', l.cando || []]].forEach(([k, a]) =>
      r.check(`nyers-mező:${l.id}.${k}`, !a.some(x => /[{}]/.test(x || '')), 'itt nem lehet {汉字|pinyin} jelölés'));
    ['title', 'lead', 'kicker', 'cando', 'intro', 'points', 'phrases', 'words', 'culture', 'quiz', 'dialogue', 'reading']
      .forEach(k => r.check(`mező:${l.id}.${k}`, l[k] && (!Array.isArray(l[k]) || l[k].length), 'hiányzó mező'));
    const text = (v, w) => r.check('üres:' + w, typeof v === 'string' && v.trim(), 'üres vagy hiányzó szöveg');
    const pair = (e, w) => { text(e.zh, w + '.zh'); text(e.hu, w + '.hu'); };
    if (l.dialogue) l.dialogue.lines.forEach((e, i) => { pair(e, `${l.id}.dialogue[${i}]`); text(e.who, `${l.id}.dialogue[${i}].who`); });
    l.points.forEach((p, i) => {
      ['title', 'sub', 'pattern', 'body'].forEach(k => text(p[k], `${l.id}.points[${i}].${k}`));
      (p.examples || []).forEach((e, j) => pair(e, `${l.id}.points[${i}].examples[${j}]`));
      (p.mistakes || []).forEach((m, j) => ['bad', 'good', 'why'].forEach(k => text(m[k], `${l.id}.points[${i}].mistakes[${j}].${k}`)));
    });
    (l.phrases || []).forEach((e, i) => pair(e, `${l.id}.phrases[${i}]`));
    (l.words || []).forEach((g, gi) => g.items.forEach((w, i) => {
      const at = `${l.id}.words[${gi}][${i}]`;
      pair(w, at); text(w.pinyin, at + '.pinyin');
      r.check('szó-magyar:' + at, !/[{}]/.test(w.hu || ''), 'a szavak hu mezőjében nem lehet jelölés');
      const marked = tokens(w.zh).map(t => flat(t.py)).join('');
      if (marked) r.check('szó-pinyin:' + at, marked === flat(w.pinyin || '').replace(/[^\p{L}]/gu, ''), `${strip(w.zh)}: ${marked} ≠ ${w.pinyin}`);
    }));
    if (l.reading) l.reading.text.forEach((e, i) => pair(e, `${l.id}.reading[${i}]`));

    walk(l, l.id, (s, p) => {
      checkMarkup(s, p, r, P);
      if (!JUMBLED.test(p)) checkSandhi(s, p, r);
      const bare = s.replace(/\{[^{}|]+\|[^{}]+\}/g, '');
      if (!/\.(kicker|label|badge|lead)$|\.cando\[/.test(p)) r.check('jelöletlen:' + p, !HANZI.test(bare), 'pinyin nélküli írásjegy: ' + (bare.match(HANZI) || [''])[0]);
    });
  });
};
module.exports.checkMarkup = checkMarkup;
module.exports.checkSandhi = checkSandhi;
module.exports.checkSandhi = checkSandhi;
