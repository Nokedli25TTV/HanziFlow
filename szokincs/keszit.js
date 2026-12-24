#!/usr/bin/env node
// A szókincs adatainak készítője. Futtatás a repó gyökeréből: node szokincs/keszit.js   (leírás: szokincs/README.md)
// A leckék szólistáiból (js/data/course-hsk1…6.js) és a kézi döntésekből (dontesek.js) állítja elő:
//   js/data/vocab.js            a szavak · js/data/vocab-examples.js  a példamondatok
//   js/data/pinyin-words.js     a Pinyin-tábla szavai és hangpéldái (pinyin-lista.js)
//   szokincs/mondat-nelkul.md · .csv   a pontosan illő leckemondat nélküli kártyák és a mondatjelöltek (atnezes.js)
//   szokincs/sajat-mondatok.md · .csv  a saját mondatok (sajat.js) az állapotukkal
//   tests/fixtures/szokincs-azonositok.txt  a kiadott azonosítók (csak bővülhet)
const fs = require('fs'), path = require('path');
const { ROOT, loadData, loadPinyin } = require('../tests/lib/load');
const pinyinLista = require('./pinyin-lista');
const { AZONOS, TOBB_OLVASAT, MONDAT } = require('./dontesek');
const { SZOFAJ, JELOLTEK } = require('./atnezes'), SAJAT = require('./sajat');

const MARK = /\{([^|{}]+)\|([^{}]+)\}/g;
const norm = py => py.replace(/[\s·'’]/g, '');
const bare = py => norm(py).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').toLowerCase();   // tónus nélkül (不, 一 változása miatt)
const plain = zh => zh.replace(MARK, '$1');

// egy jelölt szöveg részletének pinyinje a szöveg saját jelöléséből
const PUNCT = { '。': '.', '，': ',', '？': '?', '！': '!', '：': ':', '；': ';', '、': ',' };
function pinyinOf(marked, part) {
  const from = plain(marked).indexOf(part);
  let at = 0, out = '';
  marked.split(/(\{[^{}]+\})/).filter(Boolean).forEach(tok => {
    const m = /^\{([^|{}]+)\|([^{}]+)\}$/.exec(tok);
    (m ? [[m[1], m[2]]] : [...tok].map(c => [c])).forEach(([zh, py]) => {
      if (at >= from && at < from + part.length) out += py ? (/[\s“]$|^$/.test(out) ? '' : ' ') + py.replace(/·/g, '') : PUNCT[zh] || (zh === '“' ? ' “' : zh);
      at += zh.length;
    });
  });
  return out;
}

// egy hosszabb jelölt szövegből egy mondat, a jelöléseivel együtt (null, ha a határ egy jelölés közepére esne)
function cutOf(marked, part) {
  const from = plain(marked).indexOf(part), to = from + part.length;
  let at = 0, out = '', ok = true;
  marked.split(/(\{[^{}]+\})/).filter(Boolean).flatMap(t => t[0] === '{' ? [t] : [...t]).forEach(t => {
    const n = plain(t).length, a = at; at += n;
    if (a >= from && at <= to) out += t; else if (a < to && at > from) ok = false;
  });
  return ok ? out : null;
}

function build(D, sajat = SAJAT) {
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
    const best = pool.filter(s => s.text.includes(w.zh)).map(s => ({ s, t: hit(s, w) }))       // az előszűrés csak gyorsít
      .filter(c => c.t && c.s.text.length > w.zh.length + 1 && (!w.sense || own(c.s)) && (!forced || c.s.text === forced))
      .sort((a, b) => cost(a) - cost(b))[0];
    if (best) picked.set(w.id, best.s);
    else { missing.push(w); if (forced) errors.push(`${w.id}: a kézzel megadott mondat nincs a leckékben: ${forced}`); }
  });
  Object.keys(MONDAT).forEach(k => { if (!words.some(w => w.id === k)) errors.push(`${k}: mondatdöntés van róla, de nincs ilyen szó`); });

  // 4. a mondat nélküli kártyák: szófaj és mondatjelöltek (atnezes.js). A jelölt csak az app meglévő mondata lehet; az appba csak a jóváhagyott kerül.
  const loose = [];
  const put = (zh, hu, from) => typeof zh === 'string' && loose.push({ zh: zh.trim().replace(/^\{[男女]\|[^{}]+\}：/, ''), hu: hu || '', from });
  C.forEach(L => {
    const at = 'l' + L.no;
    (L.points || []).forEach(p => { (p.examples || []).forEach(s => put(s.zh, s.hu, at)); (p.mistakes || []).forEach(s => put(s.good, '', at + ', helyes alak')); });
    [...(L.phrases || []), ...((L.dialogue || {}).lines || []), ...((L.reading || {}).text || [])].forEach(s => put(s.zh, s.hu, at));
    (L.quiz || []).forEach(q => put(q.zh, q.a, at + ', kérdés'));
  });
  const mark = zh => { const w = D.HANZIFLOW_MEASURES.find(x => x.mw === zh) || words.find(x => x.zh === zh); return w && !zh.includes('{') ? `{${zh}|${w.py}}` : zh; };      // a kihagyott szó pinyinje
  D.HANZIFLOW_MW_SENTENCES.forEach(s => put(s[0].replace('＿', mark(s[1])), s[2], 'Mérőszavak'));
  D.HANZIFLOW_SM_BUILD.forEach(s => put(s[1].join('') + s[2], s[0], 'Mondat-Mester'));
  D.HANZIFLOW_SM_FILL.forEach(s => put(s[0].replace('＿', mark(s[1])), s[2], 'Mondat-Mester'));
  D.HANZIFLOW_EXAM_ITEMS.forEach(s => [s.zh, s.text, s.s, ...(s.lines || [])].forEach(z => put(z, s.hu, 'Próbavizsga HSK ' + s.lv)));
  const pos = {};
  Object.keys(SZOFAJ).forEach(p => SZOFAJ[p].split(' ').forEach(id => { if (pos[id]) errors.push(`${id}: két szófaj az atnezes.js-ben`); pos[id] = p; }));
  const review = missing.map(w => {
    if (!pos[w.id] || (w.pos && w.pos !== pos[w.id])) errors.push(`${w.id}: mondat nélküli kártya, de az atnezes.js-ben nincs (vagy eltérő) szófaja`);
    const cand = (JELOLTEK[w.id] || []).map(([zh, hu, view, note, state, fixed]) => {
      const src = loose.find(s => plain(s.zh).includes(zh) && s.hu.includes(hu) && (hu || !s.hu));
      if (!src) { errors.push(`${w.id}: a jelölt nem az app meglévő mondata, vagy más a fordítása: ${zh}`); return null; }
      if (!zh.includes(w.zh) || !note || !['megfelel', 'kérdéses', 'nem'].includes(view) || !['átnézésre vár', 'jóváhagyva', 'elutasítva', 'nem használt'].includes(state)) errors.push(`${w.id}: hibás jelöltsor: ${zh}`);
      const py = pinyinOf(src.zh, zh);
      if (/[\u3400-\u9fff]/.test(py)) errors.push(`${w.id}: a jelölt pinyinje hiányos: ${zh}`);
      const marked = cutOf(src.zh, zh);
      if (state === 'jóváhagyva' && (!marked || !(fixed || hu))) errors.push(`${w.id}: a jóváhagyott mondatnak nincs teljes jelölése vagy magyar fordítása: ${zh}`);
      return { zh, py, hu, view, note, state, fixed: fixed || '', from: src.from, marked };
    }).filter(Boolean);
    return { w, pos: pos[w.id] || '', cand };
  });
  [...Object.keys(pos), ...Object.keys(JELOLTEK)].forEach(id => { if (!missing.some(w => w.id === id)) errors.push(`${id}: az atnezes.js-ben szerepel, de van már mondata, vagy nincs ilyen kártya`); });
  // 5. a jóváhagyott jelölt a kártya példamondata lesz; ugyanaz a mondat csak egyszer kerül az adatokba
  const same = new Map();
  review.forEach(x => {
    const yes = x.cand.filter(c => c.state === 'jóváhagyva');
    if (yes.length > 1) errors.push(`${x.w.id}: több jóváhagyott mondat`);
    if (!yes.length) return;
    const c = yes[0], at = /^l(\d+)/.exec(c.from), s = { zh: c.marked, hu: c.fixed || c.hu, no: at ? +at[1] : 0 }, key = s.zh + '|' + s.hu;
    if (!same.has(key)) same.set(key, s);
    x.done = c; picked.set(x.w.id, same.get(key));
  });
  // 6. saját mondatok (sajat.js): az appba ezekből is csak a jóváhagyott kerül
  Object.keys(sajat).forEach(id => {
    const x = review.find(r => r.w.id === id), [zh, hu, view, note, state = 'átnézésre vár'] = sajat[id];
    if (!x || x.done) { errors.push(`${id}: saját mondata van a sajat.js-ben, de a kártyának már van mondata, vagy nincs ilyen kártya`); return; }
    const marks = [...zh.matchAll(MARK)].map(m => ({ at: m.index, end: m.index + m[0].length, zh: m[1], py: m[2] })), text = plain(zh);
    if (!hit({ marks }, x.w)) errors.push(`${id}: a saját mondatban nem önálló szóként, ezzel az ejtéssel áll: ${text}`);
    if (!/[。？！”]$/.test(text) || /[\u3400-\u9fff]/.test(zh.replace(MARK, ''))) errors.push(`${id}: a saját mondat nem teljes, vagy hiányos a jelölése: ${text}`);
    if (!hu || /[{}\u3400-\u9fff]/.test(hu) || !['megfelel', 'kérdéses'].includes(view) || (view === 'kérdéses' && !note) || !['átnézésre vár', 'jóváhagyva', 'elutasítva'].includes(state)) errors.push(`${id}: hibás sor a sajat.js-ben: ${text}`);
    x.own = { zh, text, py: pinyinOf(zh, text).trim(), hu, view, note: note || '', state };
    if (state === 'jóváhagyva') picked.set(id, { zh, hu, no: 0 });
  });
  return { errors, words, picked, review, pool };
}

// ── kimenet ──
const level = no => [15, 30, 50, 70, 90].filter(last => no > last).length + 1;       // a lecke sorszámából a HSK-szint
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
   GÉPPEL KÉSZÜL: node szokincs/keszit.js — kézzel ne szerkeszd. A mondatok: leckemondatok változtatás nélkül, az app más
   mondatai a szokincs/atnezes.js jóváhagyásával (ezek magyar fordítása javított is lehet), és a szokincs/sajat.js jóváhagyott saját mondatai.
   HANZIFLOW_VOCAB_SENTENCES  [kínai jelöléssel, magyar, a forráslecke sorszáma; 0 = gyakorló modulból, próbavizsgából, vagy saját mondat]
   HANZIFLOW_VOCAB_EXAMPLES   a HANZIFLOW_VOCAB sorrendjében: a mondat sorszáma, vagy -1, ha a szónak nincs mondata
   ==================================================== */

const HANZIFLOW_VOCAB_SENTENCES = [
${list.map(s => js([s.zh, s.hu, s.no])).join(',\n')}
];

const HANZIFLOW_VOCAB_EXAMPLES = ${js(r.words.map(w => r.picked.has(w.id) ? index.get(r.picked.get(w.id)) : -1))};
`;
  const cell = v => /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  const best = c => c.view === 'megfelel' ? 0 : c.view === 'kérdéses' ? 1 : 2;
  const list127 = r.review.map((x, i) => ({ no: i + 1, zh: x.w.zh, py: x.w.py.replace(/·/g, ''), hu: x.w.hu, pos: x.pos, at: x.w.lessons.map(n => 'l' + n).join(' '), done: x.done, own: x.own, lv: level(x.w.lessons[0]), cand: x.cand.slice().sort((a, b) => (b === x.done) - (a === x.done) || best(a) - best(b)) }));
  const HEAD = ['sorszám', 'írásjegy', 'pinyin', 'magyar jelentés', 'szófaj', 'lecke', 'meglévő mondat', 'a mondat pinyinje', 'a mondat fordítása', 'javított fordítás', 'forrás', 'előzetes vélemény', 'megjegyzés', 'állapot'];
  const csv = '\ufeff' + [HEAD].concat(list127.flatMap(x => (x.cand.length ? x.cand : [null]).map(c => [String(x.no), x.zh, x.py, x.hu, x.pos, x.at].concat(c ? [c.zh, c.py, c.hu, c.fixed, c.from, c.view, c.note, c.state] : Array(8).fill('')))))
    .map(row => row.map(cell).join(';')).join('\n') + '\n';
  const row = a => '| ' + a.map(v => String(v).replace(/\|/g, '\\|')).join(' | ') + ' |';
  const mine = list127.filter(x => x.own), mineOk = mine.filter(x => x.own.state === 'jóváhagyva'), rest = list127.filter(x => !x.done && !mineOk.includes(x));
  const yes = list127.filter(x => x.done), refused = list127.filter(x => !x.done && x.cand.length);
  const table = rows => `${row(['#', 'Írásjegy', 'Pinyin', 'Jelentés', 'Szófaj', 'Lecke', 'Mondat', 'Forrás', 'Előzetes vélemény', 'Megjegyzés', 'Állapot'])}
${row(Array(11).fill('---'))}
${rows.flatMap(x => x.cand.map(c => row([x.no, x.zh, x.py, x.hu, x.pos, x.at, `${c.zh}<br>${c.py}<br>${c.fixed ? c.fixed + ' _(javított fordítás)_' : c.hu || '(nincs magyar fordítása)'}`, c.from, c.view, c.note, c.state]))).join('\n')}`;
  const part = (title, body, rows) => rows.length ? `\n## ${title} (${rows.length})\n\n${body(rows)}\n` : '';        // üres rész nem kerül a listába
  const short = rows => `${row(['#', 'Írásjegy', 'Pinyin', 'Jelentés', 'Szófaj', 'Lecke', 'Saját mondat'])}
${row(Array(7).fill('---'))}
${rows.map(x => row([x.no, x.zh, x.py, x.hu, x.pos, x.at, x.own ? `${x.own.text} (${x.own.state})` : 'nincs'])).join('\n')}`;
  const md = `# Kártyák pontosan illő leckemondat nélkül, és a mondatjelöltek

Géppel készül: \`node szokincs/keszit.js\` (forrás: \`atnezes.js\`, a saját mondatoké \`sajat.js\`). Kézzel ne szerkeszd.

- ${list127.length} kártyának nem volt a leckékben pontosan illő mondata; a sorszámok erre a listára vonatkoznak.
- Közülük **${yes.length} kapott jóváhagyott mondatot** az app meglévő mondatai közül, **${mineOk.length} jóváhagyott saját mondatot** (pinyinnel és fordítással: \`sajat-mondatok.md\`). **Mondat nélkül maradt: ${rest.length} kártya.**
- A jóváhagyás a user döntése, az előzetes vélemény első szűrés; **egyik sem anyanyelvi lektorálás**. Jóváhagyás nélkül egyik mondat sem kerül az appba.
${part('Jóváhagyva az app meglévő mondatai közül', table, yes)}${part('Jóváhagyott saját mondat', short, mineOk)}${part('Mondat nélkül maradt', short, rest)}${part('A meglévő mondat nem kapott jóváhagyást', table, refused)}`;
  const state = s => mine.filter(x => x.own.state === s).length;
  const ownCsv = '\ufeff' + [['sorszám', 'írásjegy', 'pinyin', 'magyar jelentés', 'szófaj', 'lecke', 'saját mondat', 'a mondat pinyinje', 'a mondat fordítása', 'előzetes vélemény', 'megjegyzés', 'állapot']]
    .concat(mine.map(x => [String(x.no), x.zh, x.py, x.hu, x.pos, x.at, x.own.text, x.own.py, x.own.hu, x.own.view, x.own.note, x.own.state])).map(r => r.map(cell).join(';')).join('\n') + '\n';
  const ownMd = `# Saját példamondatok

Géppel készül: \`node szokincs/keszit.js\` (forrás: \`sajat.js\`). Kézzel ne szerkeszd.

- ${mine.length} saját mondat, kártyánként egy: ${state('átnézésre vár')} átnézésre vár, ${state('jóváhagyva')} jóváhagyva, ${state('elutasítva')} elutasítva. A sorszámok a \`mondat-nelkul.md\` számai.
- **Az appban csak a jóváhagyott mondat jelenik meg**; jóváhagyott mondat nélkül a kártya mondat nélkül tanulható.
- A mondatokat mesterséges intelligencia írta, **anyanyelvi beszélő nem ellenőrizte őket**. A jóváhagyás a user döntése, nem anyanyelvi lektorálás. Az előzetes vélemény első szűrés volt: „kérdéses" az, amelyiknél a jelentés vagy a szóhasználat külön figyelmet kért (${mine.filter(x => x.own.view === 'kérdéses').length} ilyen van).
- Öt szempont soronként: a jelentés a kártyáé · a szófaj egyezik · a kínai mondat természetes · a pinyin és a tónusok helyesek · a magyar fordítás pontos.
${[1, 2, 3, 4, 5, 6].map(lv => [lv, mine.filter(x => x.lv === lv)]).filter(g => g[1].length).map(([lv, rows]) => `
## HSK ${lv} (${rows.length})

${row(['#', 'Írásjegy', 'Pinyin', 'Jelentés', 'Szófaj', 'Mondat', 'Előzetes vélemény', 'Megjegyzés', 'Állapot'])}
${row(Array(9).fill('---'))}
${rows.map(x => row([x.no, x.zh, x.py, x.hu, x.pos, `${x.own.text}<br>${x.own.py}<br>${x.own.hu}`, x.own.view, x.own.note, x.own.state])).join('\n')}
`).join('')}`;
  return { vocab, examples, csv, md, ownCsv, ownMd };
}
module.exports = { build, render };

if (require.main === module) {
  const D = loadData(), r = build(D);
  const lockFile = path.join(ROOT, 'tests/fixtures/szokincs-azonositok.txt');
  const locked = fs.existsSync(lockFile) ? fs.readFileSync(lockFile, 'utf8').trim().split('\n') : [];
  const ids = new Set(r.words.map(w => w.id));
  if (ids.size !== r.words.length) r.errors.push('ismétlődő azonosító');
  locked.filter(id => !ids.has(id)).forEach(id => r.errors.push(`${id}: kiadott azonosító eltűnne — a tanulók haladása elveszne`));
  if (r.errors.length) { console.error('A készítés megállt, semmi nem íródott ki:\n  ' + r.errors.join('\n  ')); process.exit(1); }
  const out = render(r);
  fs.writeFileSync(path.join(ROOT, 'js/data/vocab.js'), out.vocab);
  fs.writeFileSync(path.join(ROOT, 'js/data/vocab-examples.js'), out.examples);
  fs.writeFileSync(path.join(ROOT, 'js/data/pinyin-words.js'), pinyinLista(D.HANZIFLOW_COURSE, loadPinyin()));
  fs.writeFileSync(path.join(__dirname, 'mondat-nelkul.csv'), out.csv);
  fs.writeFileSync(path.join(__dirname, 'mondat-nelkul.md'), out.md);
  fs.writeFileSync(path.join(__dirname, 'sajat-mondatok.csv'), out.ownCsv);
  fs.writeFileSync(path.join(__dirname, 'sajat-mondatok.md'), out.ownMd);
  fs.writeFileSync(lockFile, locked.concat([...ids].filter(id => !locked.includes(id))).join('\n') + '\n');
  console.log(`${new Set(r.words.map(w => w.zh)).size} szó, ${r.words.length} kártya · ${r.picked.size} mondattal (${new Set(r.picked.values()).size} különböző mondat) ebből ${r.review.filter(x => x.done).length} külön jóváhagyva · ${r.review.filter(x => x.own && x.own.state === 'átnézésre vár').length} saját tervezet átnézésre vár · ${r.words.length - r.picked.size} mondat nélkül`);
}
