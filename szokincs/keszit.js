#!/usr/bin/env node
// A szókincs adatainak készítője. Futtatás a repó gyökeréből: node szokincs/keszit.js   (leírás: szokincs/README.md)
// A leckék szólistáiból (js/data/course.js) és a kézi döntésekből (dontesek.js) állítja elő:
//   js/data/vocab.js            a szavak · js/data/vocab-examples.js  a példamondatok
//   szokincs/mondat-nelkul.csv  a példamondat nélküli szavak listája, átnézésre
//   tests/fixtures/szokincs-azonositok.txt  a kiadott azonosítók (csak bővülhet)
const fs = require('fs'), path = require('path');
const { ROOT, loadData } = require('../tests/lib/load');
const { AZONOS, TOBB_OLVASAT, MONDAT } = require('./dontesek');

const MARK = /\{([^|{}]+)\|([^{}]+)\}/g;
const norm = py => py.replace(/[\s·'’]/g, '');
const bare = py => norm(py).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').toLowerCase();   // tónus nélkül (不, 一 változása miatt)
const plain = zh => zh.replace(MARK, '$1');

function build(D) {
  const errors = [], C = D.HANZIFLOW_COURSE;

  // 1. szó-előfordulások írásjegy + pinyin szerint
  const seen = new Map();
  C.forEach(L => (L.words || []).forEach(g => g.items.forEach(w => {
    const m = /^\{([^|{}]+)\|([^{}]+)\}$/.exec(w.zh.trim());
    if (!m) { errors.push(`l${L.no}: a szó jelölése nem egyetlen {írásjegy|pinyin}: ${w.zh}`); return; }
    if (norm(m[2]) !== norm(w.pinyin)) errors.push(`l${L.no}: ${m[1]}: a jelölés (${m[2]}) és a pinyin mező (${w.pinyin}) eltér`);
    const key = m[1] + '|' + norm(m[2]);
    if (!seen.has(key)) seen.set(key, { key, zh: m[1], py: /\s/.test(w.pinyin.trim()) ? m[2] : m[2].replace(/\s+/g, '·'), at: [] });
    seen.get(key).at.push({ no: L.no, hu: w.hu });
  })));

  // 2. kártyák: több leckében szereplő szónál csak kézi döntés alapján
  const words = [];
  seen.forEach(x => {
    const d = AZONOS[x.key], lessons = [...new Set(x.at.map(a => a.no))];
    if (x.at.length === 1) {
      if (d) errors.push(`${x.key}: döntés van róla, de csak egyszer szerepel`);
      words.push({ id: x.key, zh: x.zh, py: x.py, hu: x.at[0].hu, lessons, pos: TOBB_OLVASAT[x.key] || '' });
    } else if (!d) {
      errors.push(`${x.key}: több leckében szerepel, de nincs róla döntés → ${x.at.map(a => `l${a.no} „${a.hu}"`).join(' | ')}`);
    } else if (typeof d[0] === 'string') {
      words.push({ id: x.key, zh: x.zh, py: x.py, hu: d[1], lessons, pos: TOBB_OLVASAT[x.key] || '' });
    } else {
      if (d.flatMap(s => s.l).sort().join() !== lessons.slice().sort().join()) errors.push(`${x.key}: a jelentések leckéi nem egyeznek a tényleges leckékkel (${lessons})`);
      d.forEach((s, i) => words.push({ id: x.key + (i ? '|' + (i + 1) : ''), zh: x.zh, py: x.py, hu: s.hu, lessons: s.l, pos: s.pos, sense: i + 1 }));
    }
  });
  Object.keys(AZONOS).concat(Object.keys(TOBB_OLVASAT)).forEach(k => { if (!seen.has(k)) errors.push(`${k}: döntés van róla, de nincs a leckékben`); });
  const byZh = {};
  seen.forEach(x => (byZh[x.zh] = byZh[x.zh] || []).push(x.key));
  Object.values(byZh).filter(k => k.length > 1).flat().forEach(k => { if (!TOBB_OLVASAT[k]) errors.push(`${k}: ugyanez az írásjegy más ejtéssel is szerepel, de nincs a TOBB_OLVASAT táblában`); });
  words.sort((a, b) => a.lessons[0] - b.lessons[0]);        // tanítási sorrend (a rendezés stabil)

  // 3. mondatok: csak teljes, legalább két szóból álló leckemondat
  const pool = [];
  C.forEach(L => {
    const add = (kind, rows) => (rows || []).forEach(s => {
      if (!s.zh) return;
      const zh = s.zh.trim(), marks = [...zh.matchAll(MARK)].map(m => ({ at: m.index, end: m.index + m[0].length, zh: m[1], py: m[2] }));
      if (marks.length >= 2 && /[。？！”]$/.test(zh)) pool.push({ no: L.no, kind, zh, hu: s.hu, marks, text: plain(zh) });
    });
    add('p', (L.points || []).flatMap(p => p.examples || [])); add('f', L.phrases);
    add('d', L.dialogue && L.dialogue.lines); add('r', L.reading && L.reading.text);
  });
  // 1 = pontosan ez a jelölt szó · 2 = egymás melletti jelölések pontos összege · 0 = nincs benne (szórészlet nem számít)
  function hit(s, w) {
    for (let i = 0; i < s.marks.length; i++) {
      let zh = '', py = '';
      for (let j = i; j < s.marks.length && zh.length < w.zh.length; j++) {
        if (j > i && s.marks[j].at !== s.marks[j - 1].end) break;
        zh += s.marks[j].zh; py += s.marks[j].py;
        if (zh === w.zh && bare(py) === bare(w.py)) return j === i ? 1 : 2;
      }
    }
    return 0;
  }
  const picked = new Map(), missing = [];
  words.forEach(w => {
    const forced = MONDAT[w.id];
    if (forced === null) { missing.push(w); return; }
    const own = s => w.lessons.includes(s.no);
    const cost = c => (own(c.s) ? 0 : 100 + Math.abs(c.s.no - w.lessons[0]) / 2) + Math.max(0, c.s.text.length - 14) * 1.5 + { p: 0, f: 1, d: 3, r: 3 }[c.s.kind] + (c.t === 2 ? 2 : 0);
    const best = pool.map(s => ({ s, t: hit(s, w) }))
      .filter(c => c.t && c.s.text.length > w.zh.length + 1 && (!w.sense || own(c.s)) && (!forced || c.s.text === forced))
      .sort((a, b) => cost(a) - cost(b))[0];
    if (best) picked.set(w.id, best.s);
    else { missing.push(w); if (forced) errors.push(`${w.id}: a kézzel megadott mondat nincs a leckékben: ${forced}`); }
  });
  Object.keys(MONDAT).forEach(k => { if (!words.some(w => w.id === k)) errors.push(`${k}: mondatdöntés van róla, de nincs ilyen szó`); });

  // 4. jelöltek a mondat nélküli szavakhoz: meglévő szövegrészek, csak átnézésre. Kimarad, ahol a találat egy másik tanult szó része (漂亮 ≠ 亮).
  const loose = [], known = new Set(words.map(w => w.zh));
  const put = (zh, hu, from) => loose.push({ zh: plain(zh), hu: hu || '', from, marks: [...zh.matchAll(MARK)].map(m => m[1]) });
  C.forEach(L => [...(L.points || []).flatMap(p => p.examples || []), ...(L.phrases || []), ...((L.dialogue || {}).lines || []), ...((L.reading || {}).text || [])].forEach(s => s.zh && put(s.zh, s.hu, 'l' + L.no)));
  D.HANZIFLOW_MW_SENTENCES.forEach(s => put(s[0].replace('＿', s[1]), s[2], 'Mérőszavak'));
  D.HANZIFLOW_SM_BUILD.forEach(s => put(s[1].join('') + s[2], s[0], 'Mondat-Mester'));
  D.HANZIFLOW_SM_FILL.forEach(s => put(s[0].replace('＿', s[1]), s[2], 'Mondat-Mester'));
  D.HANZIFLOW_EXAM_ITEMS.forEach(s => ['zh', 'text'].forEach(k => typeof s[k] === 'string' && put(s[k].replace('＿', typeof s.a === 'string' ? s.a : '＿'), s.hu, 'Próbavizsga HSK ' + s.lv)));
  const fits = (s, w) => s.zh.length > w.zh.length + 1 && s.marks.filter(m => m === w.zh || !known.has(m)).concat(s.marks.some(m => m.includes(w.zh)) ? [] : [s.zh]).some(m => m.includes(w.zh));
  const review = missing.map(w => ({ w, cand: loose.filter(s => fits(s, w)).sort((a, b) => a.zh.length - b.zh.length).filter((s, i, all) => all.findIndex(x => x.zh === s.zh) === i).slice(0, 2) }));
  return { errors, words, picked, review, pool };
}

// ── kimenet ──
const js = v => JSON.stringify(v);
function render(r) {
  const vocab = `/* ====================================================
   HanziFlow — a szókincs szavai (pages/vocab.html)
   ----------------------------------------------------
   GÉPPEL KÉSZÜL: node szokincs/keszit.js — kézzel ne szerkeszd (a leckék szólistáiból és a szokincs/dontesek.js döntéseiből).
   Egy sor: [írásjegy, pinyin szótagonként, jelentés, leckék sorszáma, szófaj?, hányadik jelentés?]
     azonosító = írásjegy|pinyin, a második jelentéstől |2, |3 utótaggal (HanziFlowVocab) — ehhez kötődik a tanuló haladása
     szófaj csak azoknál a szavaknál áll, amelyeket az írásjegy egymagában nem különböztet meg
   ==================================================== */

const HANZIFLOW_VOCAB = [
${r.words.map(w => js(w.sense ? [w.zh, w.py, w.hu, w.lessons, w.pos, w.sense] : w.pos ? [w.zh, w.py, w.hu, w.lessons, w.pos] : [w.zh, w.py, w.hu, w.lessons])).join(',\n')}
];
`;
  const list = [...new Set(r.picked.values())], index = new Map(list.map((s, i) => [s, i]));
  const examples = `/* ====================================================
   HanziFlow — példamondatok a szókincshez (pages/vocab.html)
   ----------------------------------------------------
   GÉPPEL KÉSZÜL: node szokincs/keszit.js — kézzel ne szerkeszd. Minden mondat egy lecke meglévő mondata, változtatás nélkül.
   HANZIFLOW_VOCAB_SENTENCES  [kínai jelöléssel, magyar, a forráslecke sorszáma]
   HANZIFLOW_VOCAB_EXAMPLES   a HANZIFLOW_VOCAB sorrendjében: a mondat sorszáma, vagy -1, ha a szónak nincs mondata
   ==================================================== */

const HANZIFLOW_VOCAB_SENTENCES = [
${list.map(s => js([s.zh, s.hu, s.no])).join(',\n')}
];

const HANZIFLOW_VOCAB_EXAMPLES = ${js(r.words.map(w => r.picked.has(w.id) ? index.get(r.picked.get(w.id)) : -1))};
`;
  const cell = v => /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  const csv = '\ufeff' + [['szó', 'pinyin', 'jelentés', 'lecke', '1. jelölt', '1. fordítás', '1. forrás', '2. jelölt', '2. fordítás', '2. forrás']]
    .concat(r.review.map(({ w, cand }) => [w.zh, w.py.replace(/·/g, ''), w.hu, w.lessons.map(n => 'l' + n).join(' ')].concat([0, 1].flatMap(i => cand[i] ? [cand[i].zh, cand[i].hu, cand[i].from] : ['', '', '']))))
    .map(row => row.map(cell).join(';')).join('\n') + '\n';
  return { vocab, examples, csv };
}
module.exports = { build, render };

if (require.main === module) {
  const r = build(loadData());
  const lockFile = path.join(ROOT, 'tests/fixtures/szokincs-azonositok.txt');
  const locked = fs.existsSync(lockFile) ? fs.readFileSync(lockFile, 'utf8').trim().split('\n') : [];
  const ids = new Set(r.words.map(w => w.id));
  if (ids.size !== r.words.length) r.errors.push('ismétlődő azonosító');
  locked.filter(id => !ids.has(id)).forEach(id => r.errors.push(`${id}: kiadott azonosító eltűnne — a tanulók haladása elveszne`));
  if (r.errors.length) { console.error('A készítés megállt, semmi nem íródott ki:\n  ' + r.errors.join('\n  ')); process.exit(1); }
  const out = render(r);
  fs.writeFileSync(path.join(ROOT, 'js/data/vocab.js'), out.vocab);
  fs.writeFileSync(path.join(ROOT, 'js/data/vocab-examples.js'), out.examples);
  fs.writeFileSync(path.join(__dirname, 'mondat-nelkul.csv'), out.csv);
  fs.writeFileSync(lockFile, locked.concat([...ids].filter(id => !locked.includes(id))).join('\n') + '\n');
  console.log(`${r.words.length} szó · ${r.picked.size} mondattal (${new Set(r.picked.values()).size} különböző mondat) · ${r.review.length} mondat nélkül, ebből ${r.review.filter(x => x.cand.length).length} jelölttel`);
}
