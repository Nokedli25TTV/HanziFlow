// Nyomtatható A4-es lektori anyag a leckékből + a hivatkozások visszakereső táblája.
// Futtatás a repó gyökeréből:  cd lektoralas && npm install && cd .. && node lektoralas/keszit.js [első] [utolsó]
// Csak olvassa a leckéket (js/data/course-hsk6.js), az appot nem módosítja. Leírás: lektoralas/README.md
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const { ROOT, read, loadData } = require('../tests/lib/load');

const FIRST = +(process.argv[2] || 99), LAST = +(process.argv[3] || 110);
const LEVEL_START = 90;                       // az l91 a HSK 6 1. leckéje
const C = loadData().HANZIFLOW_COURSE.filter(l => l.no >= FIRST && l.no <= LAST);
const FILE = 'js/data/course-hsk6.js';           // a nyomtatott leckék szintfájlja
const SRC = read(FILE).split('\n');
const git = (...a) => execFileSync('git', a, { cwd: ROOT }).toString().trim();
const COMMIT = git('log', '-1', '--format=%h', '--', FILE);
if (git('status', '--porcelain', '--', FILE)) throw new Error('A ' + FILE + '-ben nem commitolt változás van: a nyomtatott anyagnak egy commithoz kell tartoznia.');
const DATE = new Date().toISOString().slice(0, 10);
const no6 = l => l.no - LEVEL_START;
const NAME = `hsk6-${String(FIRST - LEVEL_START).padStart(2, '0')}-${String(LAST - LEVEL_START).padStart(2, '0')}`;

/* ── kínai szöveg ─────────────────────────────────── */
const MARK = /\{([^|{}]+)\|([^{}]*)\}/g;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const safe = s => esc(s).replace(/&lt;(\/?[bi])&gt;/g, '<$1>');
const zh = s => `<span lang="zh-CN" class="z">${esc(s)}</span>`;
const plain = s => String(s).replace(MARK, '$1').replace(/<\/?[bi]>/g, '');
const han = s => (s.match(/\p{Script=Han}/gu) || []).length;
// szótagok összeírása egy szóvá; a, e, o kezdetű szótag elé aposztróf (yuē'ér)
const joinSyl = a => a.reduce((o, x) => o + (o && /^[aāáǎàeēéěèoōóǒò]/.test(x) ? '’' : '') + x, '');
function word(h, p) {
  const syl = p.split(/[ ·]/).filter(Boolean);
  return syl.length > 1 && (syl.length === han(h) || p.includes('·')) && !(p.includes('·') && p.includes(' ') && syl.length !== han(h))
    ? joinSyl(syl) : p.replace(/·/g, '');
}
const PUNCT = { '，': ',', '。': '.', '？': '?', '！': '!', '：': ':', '；': ';', '、': ',', '（': '(', '）': ')', '《': '„', '》': '”' };
function pinyinLine(s) {
  let out = '', last = 0;
  const put = t => { for (const ch of t) out = /[“（《]/.test(ch) ? out + ' ' + (PUNCT[ch] || ch) + '\u0001' : out.trimEnd() + (PUNCT[ch] || ch) + (/\s/.test(ch) ? '' : ' '); };
  String(s).replace(MARK, (m, h, p, i) => { put(s.slice(last, i)); out += ' ' + word(h, p); last = i + m.length; });
  put(s.slice(last));
  return out.replace(/\u0001\s*/g, '').replace(/\s+/g, ' ').trim();
}
// egész kínai mondat-e (a jelöléseken kívül csak írásjel van), vagy magyar próza kínai szavakkal
const isZh = s => /\{/.test(s) && !/[\p{L}\d+]/u.test(String(s).replace(MARK, ''));
const prose = s => { let out = '', last = 0; s = String(s);
  s.replace(MARK, (m, h, p, i) => { out += safe(s.slice(last, i)) + `${zh(h)} <span class="pi">(${esc(p.replace(/·/g, ''))})</span>`; last = i + m.length; });
  return out + safe(s.slice(last)).replace(/(\p{Script=Han}[\p{Script=Han}，。！？…]*)/gu, m => zh(m)); };
const line = (tag, cls, html) => `<div class="ln ${cls}"><i>${tag}</i><div>${html}</div></div>`;
const three = (z, hu) => line('中', 'lz', zh(plain(z))) + line('PY', 'lp', esc(pinyinLine(z))) + (hu ? line('HU', 'lh', prose(hu)) : '');
const any = s => isZh(s) ? line('中', 'lz', zh(plain(s))) + line('PY', 'lp', esc(pinyinLine(s))) : `<div class="hu">${prose(s)}</div>`;

/* A cím, a lead és a cando az appban pinyin nélkül áll: a nyomtatott segéd-pinyin a lecke saját jelöléseiből készül. */
const guessed = [];
function helper(l) {
  const dict = new Map(), walk = o => { if (typeof o === 'string') scan(o); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  const scan = s => { let run = [], end = -1;
    const flush = () => { for (let i = 0; i < run.length; i++) { let h = '', p = []; for (let j = i; j < run.length && j < i + 8; j++) { h += run[j][0]; p.push(run[j][1]); if (!dict.has(h)) dict.set(h, p.join(' ')); } } run = []; };
    s.replace(MARK, (m, h, p, i) => { if (i !== end) flush(); run.push([h, isZh(s) ? word(h, p) : p.replace(/·/g, '')]); end = i + m.length; }); flush(); };
  walk([l.dialogue, l.points.map(p => p.examples), l.phrases, l.reading, l.points, l.words, l.quiz, l.culture]);
  return s => { const runs = plain(s).match(/\p{Script=Han}+/gu) || [], out = [];
    for (const r of runs) { const p = []; for (let i = 0; i < r.length;) { let n = r.length - i; while (n && !dict.has(r.slice(i, i + n))) n--; if (!n) { p.push('⟨' + r[i] + '?⟩'); i++; } else { p.push(dict.get(r.slice(i, i + n))); i += n; } }
      out.push([r, p.join(' ')]); guessed.push(`${l.id} ${r} = ${p.join(' ')}`); }
    return out; };
}

/* ── hivatkozások ─────────────────────────────────── */
const refs = [], seen = new Set();
let ptr = 0, end = 0;
const literal = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
function ref(id, field, value, hint) {
  if (seen.has(id)) throw new Error('kétszer kiadott hivatkozás: ' + id);
  seen.add(id);
  const t = literal(value), hit = from => { for (let i = from; i < end; i++) if (SRC[i].includes(t)) return i; return -1; };
  let n = hit(ptr); if (n < 0) n = hit(start);
  if (n < 0) throw new Error('nincs meg a forrásban: ' + id + ' ' + value);
  if (hint !== 'marad') ptr = n;
  refs.push([id, `HSK 6 ${cur - LEVEL_START}. lecke`, field, n + 1, value]);
  return id;
}
let start = 0, cur = 0;
const p2 = n => String(n).padStart(2, '0');
const box = t => `<span class="bx"></span>${t}`;
const row = (id, body, cls) => `<div class="row ${cls || ''}"><div class="id">${id}<div class="ok">${box('rendben')}<br>${box('javítandó')}</div></div><div class="c">${body}</div><div class="n"></div></div>`;
const sec = (t, note) => `<h3>${t}${note ? `<small>${note}</small>` : ''}</h3>`;
// állandó, a kérdés azonosítójából számolt keverés: a válaszok betűjele újranyomtatáskor sem változik
const shuffle = (id, a) => a.map((x, i) => [crypto.createHash('sha1').update(id + '/' + i).digest('hex'), x]).sort((x, y) => x[0] < y[0] ? -1 : 1).map(x => x[1]);

/* ── egy lecke ────────────────────────────────────── */
const keys = [];
function lesson(l) {
  cur = l.no; const L = 'L' + String(l.no).padStart(3, '0'), F = l.id, h = helper(l), kk = [];
  start = ptr = SRC.findIndex(x => new RegExp(`^\\s*id: '${l.id}'`).test(x));
  end = SRC.findIndex((x, i) => i > start && /^\s*id: 'l\d+'/.test(x)); if (end < 0) end = SRC.length;
  let o = `<section class="lesson" style="page:${l.id}"><h2><small>${L}</small>HSK 6 · ${no6(l)}. lecke</h2>`;
  const raw = (id, f, v, lab) => { const g = h(v);
    return row(ref(id, `${F}.${f}`, v), `<div class="lab">${lab}</div><div class="hu">${prose(v)}</div>` + (g.length ? line('PY', 'lp seg', g.map(([a, b]) => zh(a) + ' ' + esc(b)).join(' · ')) : '')); };
  o += sec('Bevezető', 'B — a kínai szó az appban itt pinyin nélkül áll; a PY sor nyomtatási segítség');
  o += raw(L + '-B01', 'title', l.title, 'Cím') + raw(L + '-B02', 'lead', l.lead, 'Összefoglaló');
  l.cando.forEach((x, i) => o += raw(`${L}-B${p2(3 + i)}`, `cando[${i}]`, x, 'Cél'));
  l.intro.forEach((x, i) => { const id = `${L}-B${p2(3 + l.cando.length + i)}`; o += row(ref(id, `${F}.intro[${i}]`, x), `<div class="lab">Bevezetés</div><div class="hu">${prose(x)}</div>`); });

  const d = l.dialogue;
  o += sec('Párbeszéd', 'P');
  o += row(ref(L + '-P00', F + '.dialogue.title', d.title), `<div class="lab">Cím és helyszín</div><div class="hu"><b>${prose(d.title)}</b><br>${prose(d.scene)}</div>`);
  d.lines.forEach((x, i) => o += row(ref(`${L}-P${p2(i + 1)}`, `${F}.dialogue.lines[${i}]`, x.zh), `<div class="lab">${esc(x.who)}</div>` + three(x.zh, x.hu)));
  d.notes.forEach((x, i) => o += row(ref(`${L}-PJ${i + 1}`, `${F}.dialogue.notes[${i}]`, x), `<div class="lab">Jegyzet a párbeszédhez</div><div class="hu">${prose(x)}</div>`));

  l.points.forEach((p, k) => { const N = `${L}-N${k + 1}`, f = `${F}.points[${k}]`;
    o += sec(`${k + 1}. nyelvtani szerkezet: ${zh(plain(p.title))}`, 'N');
    o += row(ref(N + '-0', f + '.title', p.title), `<div class="lab">Szerkezet és képlet</div><div class="hu"><b>${prose(p.title)}</b> — ${prose(p.sub)}<br>${prose(p.pattern)}</div>`);
    [p.body, ...(p.more || [])].forEach((x, i) => o += row(ref(`${N}-M${i + 1}`, f + (i ? `.more[${i - 1}]` : '.body'), x), `<div class="lab">Magyarázat</div><div class="hu">${prose(x)}</div>`));
    (p.tables || []).forEach((t, i) => o += row(ref(`${N}-T${i + 1}`, `${f}.tables[${i}]`, t.caption), `<div class="lab">Táblázat: ${prose(t.caption)}</div><table><tr>${t.head.map(x => `<th>${prose(x)}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map(x => `<td>${prose(x)}</td>`).join('')}</tr>`).join('')}</table>`));
    p.examples.forEach((x, i) => o += row(ref(`${N}-P${i + 1}`, `${f}.examples[${i}]`, x.zh), `<div class="lab">Példamondat</div>` + three(x.zh, x.hu)));
    (p.mistakes || []).forEach((x, i) => o += row(ref(`${N}-H${i + 1}`, `${f}.mistakes[${i}]`, x.bad), `<div class="lab">Gyakori hiba</div><div class="bad"><b>✗ Hibásnak szánt mondat</b> — valóban hibás?${any(x.bad)}</div><div class="good"><b>✓ Helyesnek szánt mondat</b>${any(x.good)}</div><div class="hu">${prose(x.why)}</div>`));
  });

  o += sec('Kész fordulatok', 'F');
  l.phrases.forEach((x, i) => o += row(ref(`${L}-F${i + 1}`, `${F}.phrases[${i}]`, x.zh), three(x.zh, x.hu)));
  o += sec('Szókincs', 'S'); let s = 0;
  l.words.forEach((g, gi) => g.items.forEach((x, i) => { s++;
    o += row(ref(`${L}-S${p2(s)}`, `${F}.words[${gi}].items[${i}]`, x.zh), `<div class="w">${zh(plain(x.zh))}<span class="py">${esc(x.pinyin)}</span><span>${prose(x.hu)}</span></div>`, 'sm'); }));
  o += sec('Kulturális megjegyzések', 'U');
  l.culture.forEach((x, i) => o += row(ref(`${L}-U${i + 1}`, `${F}.culture[${i}]`, x.text), `<div class="hu"><b>${prose(x.title)}</b><br>${prose(x.text)}</div>`));

  const r = l.reading;
  o += sec('Olvasmány', 'O');
  o += row(ref(L + '-O00', F + '.reading.title', r.title), `<div class="lab">Cím</div>` + three(r.title, r.titleHu));
  r.text.forEach((x, i) => o += row(ref(`${L}-O${p2(i + 1)}`, `${F}.reading.text[${i}]`, x.zh), three(x.zh, x.hu)));
  (r.words || []).forEach((x, i) => o += row(ref(`${L}-OS${i + 1}`, `${F}.reading.words[${i}]`, x.zh), `<div class="w">${zh(plain(x.zh))}<span class="py">${esc(pinyinLine(x.zh))}</span><span>${prose(x.hu)}</span></div>`, 'sm'));

  const ask = (q, id, f) => {
    ref(id, f, q.q);
    const opts = shuffle(id, [q.a, ...q.wrong].map((t, i) => ({ t, i }))), A = 'ABCD';
    opts.forEach((x, i) => refs.push([`${id}-${A[i]}`, `HSK 6 ${no6(l)}. lecke`, f + (x.i ? `.wrong[${x.i - 1}]` : '.a (helyes válasz)'), refLine(x.t), x.t]));
    refs.push([`${id}-I`, `HSK 6 ${no6(l)}. lecke`, f + '.why', refLine(q.why), q.why]);
    kk.push(`<div class="row key"><div class="id">${id}-I<div class="ok">${box('egyetértek')}<br>${box('nem')}</div></div><div class="c"><b class="let">${A[opts.findIndex(x => !x.i)]}</b> ${isZh(q.a) ? zh(plain(q.a)) + ` <span class="pi">${esc(pinyinLine(q.a))}</span>` : prose(q.a)}<div class="hu">${prose(q.why)}</div></div><div class="n"></div></div>`);
    return `<div class="row q"><div class="id">${id}<div class="ok">${box('kérdés jó')}<br>${box('javítandó')}</div></div><div class="c"><div class="hu"><b>${prose(q.q)}</b></div><div class="oh"><span>jó</span><span>rossz</span><span>vitatható</span></div>${opts.map((x, i) => `<div class="op"><b>${A[i]}</b><div>${any(x.t)}</div><span class="bx"></span><span class="bx"></span><span class="bx"></span></div>`).join('')}</div><div class="n"></div></div>`;
  };
  const refLine = v => { const t = literal(v); for (let i = ptr; i < end; i++) if (SRC[i].includes(t)) return i + 1; throw new Error('nincs meg: ' + v); };
  o += sec('Kérdések az olvasmányhoz', 'OK — minden válaszlehetőséget külön értékeljen');
  r.questions.forEach((q, i) => o += ask(q, `${L}-OK${i + 1}`, `${F}.reading.questions[${i}]`));
  o += sec('Lecke végi kvíz', 'K — minden válaszlehetőséget külön értékeljen');
  l.quiz.forEach((q, i) => o += ask(q, `${L}-K${p2(i + 1)}`, `${F}.quiz[${i}]`));
  o += `<div class="sum"><b>${L} — összkép a leckéről</b><div>${box('kiadható így')} &nbsp; ${box('kisebb javításokkal kiadható')} &nbsp; ${box('jelentős átdolgozás kell')}</div><p>A kínai szöveg természetessége, stílusa, a szint megfelelősége:</p></div></section>`;
  keys.push(`<section style="page:kulcs"><h3 id="k${l.id}">${L} · HSK 6 ${no6(l)}. lecke<small>válaszkulcs</small></h3>${kk.join('')}</section>`);
  return o;
}
const lessons = C.map(lesson);

/* ── a teljes dokumentum ──────────────────────────── */
const fontCss = f => read('lektoralas/node_modules/@fontsource/' + f).replace(/url\(\.\/files\//g, `url(file://${encodeURI(__dirname)}/node_modules/@fontsource/${f.split('/')[0]}/files/`);
const FONTS = ['noto-sans/400.css', 'noto-sans/700.css', 'noto-sans-sc/400.css', 'noto-sans-sc/500.css'].map(fontCss).join('\n');
const TITLE = 'HanziFlow – HSK 6 kínai nyelvi lektorálás';
const mb = (name, right) => `@page ${name}{@top-left{content:"${TITLE}"}@top-right{content:"${right}"}@bottom-left{content:"Forrás: ${path.basename(FILE)} · ${COMMIT} · ${DATE}"}@bottom-right{content:counter(page) " / " counter(pages)}}`;
const CSS = `${FONTS}
@page{size:A4;margin:17mm 13mm 15mm 15mm;font:7.5pt "Noto Sans";color:#555}
@page cim{margin:22mm 20mm}
${C.map(l => mb(l.id, `${'L' + String(l.no).padStart(3, '0')} · ${no6(l)}. lecke`)).join('\n')}
${mb('elo', 'Útmutató')}${mb('kulcs', 'II. rész · Válaszkulcs')}${mb('jegy', 'III. rész · Hibajegyzék')}
*{box-sizing:border-box}
body{margin:0;font:8.8pt/1.42 "Noto Sans","Noto Sans SC",sans-serif;color:#1c1c1c}
.z{font-family:"Noto Sans SC";font-weight:400}
section{break-before:page}section:first-child{break-before:auto}
h1{font-size:25pt;line-height:1.2;margin:0 0 4mm}
h2{font-size:17pt;margin:0 0 3mm;border-bottom:1.6pt solid #222;padding-bottom:1.5mm}h2 small{float:right;font-size:10pt;font-weight:400;padding-top:2.6mm}
h3{font-size:10.5pt;margin:5mm 0 0;padding:1.2mm 2mm;background:#e9e9e9;break-after:avoid}h3 small{font-weight:400;font-size:7.6pt;color:#444;margin-left:3mm}
.row{display:grid;grid-template-columns:22mm 1fr 52mm;border-bottom:.5pt solid #999;break-inside:avoid;min-height:15mm}
.row.sm{min-height:9.5mm}
.id{font:700 7.6pt "Noto Sans";padding:1.6mm 1mm 1mm 0}.ok{font-weight:400;font-size:6.8pt;line-height:1.65;margin-top:1mm;color:#444;white-space:nowrap}
.sm .ok{margin-top:0;line-height:1.45}.sm .id{padding-top:.8mm}
.c{padding:1.4mm 3mm 1.8mm 1mm}.n{border-left:.5pt solid #999}
.bx{display:inline-block;width:2.5mm;height:2.5mm;border:.6pt solid #333;margin-right:1mm;vertical-align:-.3mm;background:#fff}
.lab{font-size:7pt;color:#666;margin-bottom:.5mm}
.ln{display:grid;grid-template-columns:6mm 1fr;align-items:baseline}.ln>i{font:6pt "Noto Sans","Noto Sans SC";color:#888}
.lz .z{font-size:13pt;line-height:1.5}.lp{color:#0b5a48;font-size:9pt}.lh{color:#1c1c1c;border-top:.4pt dotted #bbb;margin-top:.6mm;padding-top:.6mm}
.hu .z{font-size:10.5pt}.pi,.py{color:#0b5a48}.seg .z{color:#1c1c1c;font-size:9pt}
.w{display:grid;grid-template-columns:27mm 33mm 1fr;align-items:baseline;gap:2mm}.w .z{font-size:12.5pt}
.bad,.good{border-left:2pt solid #999;padding-left:2mm;margin-bottom:1mm;font-size:8pt}.good{border-color:#222}
table{border-collapse:collapse;font-size:8pt}td,th{border:.4pt solid #999;padding:.8mm 1.4mm;text-align:left;vertical-align:top}
.oh{display:flex;justify-content:flex-end;font-size:6.5pt;color:#555}.oh span{width:12mm;text-align:center}
.op{display:grid;grid-template-columns:5mm 1fr 12mm 12mm 12mm;border-top:.4pt dotted #aaa;padding:.7mm 0;align-items:center}.op .bx{margin:0 auto}.op .lz .z{font-size:11.5pt}
.key{min-height:12mm}.let{display:inline-block;width:5mm;font-size:11pt}
.sum{border:1pt solid #222;margin-top:5mm;padding:3mm;height:38mm;break-inside:avoid}.sum p{margin:2mm 0 0;font-size:8pt;color:#444}
.txt p,.txt li{font-size:9.6pt;margin:0 0 1.7mm}.txt ul,.txt ol{margin:0 0 2mm;padding-left:5.5mm}.txt h3{margin-bottom:2mm}
.fld{display:grid;grid-template-columns:48mm 1fr;margin-top:5.5mm;font-size:9.5pt}.fld b{border-bottom:.6pt solid #333}
.toc{width:100%;font-size:9.6pt}.toc td{border:0;border-bottom:.4pt dotted #999;padding:1.1mm 0}.toc td:last-child{text-align:right}
.err{border:.9pt solid #222;margin-top:4mm;break-inside:avoid;font-size:7.6pt}.err>div{display:grid;border-bottom:.4pt solid #888}.err span{padding:1mm 1.5mm;color:#444;border-right:.4pt solid #888}.err>div>span:last-child{border-right:0}`;

const count = { mondat: refs.filter(r => /lines|examples|phrases|reading\.text/.test(r[2])).length, kerdes: refs.filter(r => /(OK|K)\d+$/.test(r[0])).length, valasz: refs.filter(r => /-[A-D]$/.test(r[0])).length };
const LEC = C.map(l => plain(l.title));
function front(pages) {
  const pg = k => pages ? pages[k] : '000';
  const EX = 'L' + String(FIRST).padStart(3, '0');
  return `<section style="page:cim"><div style="height:32mm"></div><h1>HanziFlow<br>HSK 6 kínai nyelvi lektorálás</h1>
<p style="font-size:13pt;margin:0 0 12mm">${no6(C[0])}–${no6(C[C.length - 1])}. lecke · ${C.length} lecke</p>
<p style="font-size:10pt">${count.mondat} mondat, ${count.kerdes} kérdés, ${count.valasz} válaszlehetőség.<br>Forrás: ${FILE}, ${COMMIT} változat. Készült: ${DATE}.</p>
<p style="font-size:10pt;border-left:2pt solid #222;padding-left:3mm;margin:8mm 0">A tananyagot anyanyelvi vagy külső lektor eddig nem ellenőrizte. A kínai mondatok és a pinyin a leckék saját, eredeti szövegei.</p>
<div style="margin-top:14mm">${['A lektor neve', 'Kínai nyelvi háttér (anyanyelvi / szint)', 'Magyar nyelvtudás', 'Átnézett leckék', 'Dátum, aláírás'].map(x => `<div class="fld"><span>${x}</span><b></b></div>`).join('')}</div></section>
<section class="txt" style="page:elo"><h2>Tartalom</h2><table class="toc"><tr><td>Útmutató a lektornak</td><td>3</td></tr><tr><td><b>I. rész · Tananyag és kérdések</b> (válaszok jelölése nélkül)</td><td></td></tr>
${C.map((l, i) => `<tr><td>${'L' + String(l.no).padStart(3, '0')} &nbsp; ${no6(l)}. lecke — ${prose(l.title)}</td><td>${pg(l.id)}</td></tr>`).join('')}
<tr><td><b>II. rész · Válaszkulcs és indoklások</b> — csak a kérdések önálló értékelése után</td><td>${pg('kulcs')}</td></tr><tr><td><b>III. rész · Hibajegyzék</b> (kitöltendő lapok)</td><td>${pg('jegy')}</td></tr></table></section>
<section class="txt" style="page:elo"><h2>Útmutató a lektornak</h2>
<p>A HanziFlow magyar anyanyelvűeknek készült kínai tananyag. Azt kérjük, ellenőrizze, hogy a kínai szöveg helyes és természetes-e, jó-e a pinyin, pontos-e a magyar fordítás és magyarázat, és egyértelműek-e a kérdések.</p>
<h3>Hogyan jelöljön?</h3><ul><li>Minden tétel bal szélén egyedi hivatkozás áll, alatta két négyzet: <b>rendben</b> vagy <b>javítandó</b>. A jobb oldali üres hasáb a megjegyzéseké.</li>
<li>Ha valami javítandó, írja be a III. részbe is: hivatkozás, eredeti, javasolt javítás, <b>indoklás</b>. Digitálisan is megadható, a hivatkozással együtt.</li>
<li>Írja oda, ha a mondat nem hibás, csak van természetesebb változata: ezt „stílus” súlyossággal kezeljük.</li></ul>
<h3>Mit nézzen különösen?</h3><ul><li>Természetes-e a mondat, így mondaná-e egy anyanyelvi beszélő az adott helyzetben (párbeszédben beszélt, olvasmányban írott stílusban)?</li>
<li>Helyes-e a tónus, főleg a többféle olvasatú írásjegyeknél (<span class="z">得 地 还 长 重 教 只 过</span>)?</li>
<li>Igaz-e a nyelvtani magyarázat és a „gyakori hiba”: <b>valóban hibás-e</b> a hibásnak szánt mondat?</li><li>Helytállók-e a kulturális megjegyzések?</li></ul>
<h3>A kvízek: a hibás válaszok is számítanak</h3><ol><li>Az I. részben a helyes válasz nincs megjelölve. Értékelje <b>mind a négy lehetőséget külön</b>: jó, rossz vagy vitatható. „Jó” az, ami <b>erre a kérdésre</b> helyes válasz; egy nyelvtanilag hibátlan, de mást jelentő mondat „rossz”.</li>
<li>Egy kérdésnél több „jó” is lehet. Épp ezeket keressük: ha egy válasz más értelmezésben, más szövegkörnyezetben elfogadható, jelölje „vitatható”-nak, és írja mellé, mikor.</li>
<li>Csak ezután lapozzon a II. részhez (${pg('kulcs')}. oldal), hasonlítsa össze az eredményt, és értékelje az indoklást is.</li></ol>
<h3>Hogyan épül fel egy hivatkozás?</h3><p><b>${EX}-N2-P1</b> = a tananyag ${FIRST}. leckéje (HSK 6 ${FIRST - LEVEL_START}. lecke), 2. nyelvtani szerkezet, 1. példamondat.</p>
<table style="margin-bottom:2mm"><tr><th>Jel</th><th>Mit jelöl</th><th>Jel</th><th>Mit jelöl</th></tr>
<tr><td>B</td><td>bevezető: cím, összefoglaló, célok</td><td>S</td><td>szókincs</td></tr><tr><td>P · PJ</td><td>párbeszéd sora · jegyzet hozzá</td><td>U</td><td>kulturális megjegyzés</td></tr>
<tr><td>N1–N5</td><td>nyelvtani szerkezet: 0 képlet, M magyarázat, T táblázat, P példa, H gyakori hiba</td><td>O · OS · OK</td><td>olvasmány mondata · szava · kérdése</td></tr><tr><td>F</td><td>kész fordulat</td><td>K · -A…-D · -I</td><td>kvízkérdés · válaszlehetőség · indoklás</td></tr></table>
<h3>Szándékos döntések, ezeket nem kell hibának jelölni</h3><ul><li>A <span class="z">不</span> és az <span class="z">一</span> pinyinje a ténylegesen ejtett tónust mutatja (bú kèqi, yí ge); a két harmadik tónus változását nem írjuk át (nǐ hǎo).</li>
<li>A PY sor szókezdő nagybetűt csak neveknél használ, a mondat elején nem. A szavak egybe- és különírása a nyomtatási képből adódik: a hangalakot és a tónust kérjük ellenőrizni.</li>
<li>A kvíz kínai válaszai mellett az appban sincs magyar fordítás: a jelentést a kérdés adja meg.</li><li>Ami az appban gépi keveréssel készül (szó–jelentés párosítás, hallás utáni kör), külön nincs kinyomtatva: ugyanezekből a szavakból és mondatokból áll.</li></ul></section>`;
}
const errBlock = `<div class="err"><div style="grid-template-columns:1.2fr 1.4fr 1.6fr"><span style="height:9mm">Hivatkozás</span><span>Típus: nyelvtan · szóhasználat · pinyin · fordítás · magyarázat · kvíz · kultúra</span><span>Súlyosság: ${box('hiba')} ${box('félreérthető')} ${box('stílus')}</span></div><div><span style="height:13mm">Eredeti szöveg</span></div><div><span style="height:13mm">Javasolt javítás</span></div><div><span style="height:15mm">Indoklás</span></div><div style="border:0;grid-template-columns:2fr 1fr"><span style="height:7mm">Döntés (a szerkesztő tölti ki): ${box('jóváhagyva')} ${box('elutasítva')} ${box('egyeztetni')}</span><span>Dátum</span></div></div>`;
const back = `<section class="txt" style="page:kulcs"><h2 id="kulcs">II. rész · Válaszkulcs és indoklások</h2><p><b>Kérjük, csak azután nézze meg, hogy az I. részben minden válaszlehetőséget önállóan értékelt.</b> A betűjel az I. rész sorrendje szerinti. Ha a kulcs eltér az Ön értékelésétől, vagy egy másik válasz is elfogadható, jelölje, és vegye fel a hibajegyzékbe.</p></section>${keys.join('').replace(/<section style/g, '<section class="cont" style')}
<section class="txt" style="page:jegy"><h2>III. rész · Hibajegyzék</h2><p>Egy blokk egy észrevétel. A lap szükség szerint másolható. A javítás <b>csak jóváhagyás után</b> kerül a tananyagba.</p>${errBlock.repeat(9)}</section>`;
const html = pages => `<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><title>${TITLE}</title><style>${CSS}.cont{break-before:auto}</style></head><body>${front(pages)}${lessons.join('')}${back}</body></html>`;

const { withBrowser } = require('../tests/lib/browser');
const OUT = path.join(__dirname, `HanziFlow-${NAME}-lektori-anyag.pdf`);
const csv = rows => '\ufeff' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(';')).join('\r\n') + '\r\n';
(async () => {
  const tmp = path.join(__dirname, 'node_modules', '.lektor.html');
  let failed = [];
  await withBrowser([{ name: 'pdf', r: { check: (id, ok, d) => ok || failed.push(id + ' ' + d) }, async run(page) {
    const render = async pages => { fs.writeFileSync(tmp, html(pages)); await page.goto('file://' + encodeURI(tmp), { timeout: 60000 }); await page.evaluate(() => document.fonts.ready);
      await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true, timeout: 120000 });
      return execFileSync('pdftotext', ['-layout', OUT, '-'], { maxBuffer: 1 << 28 }).toString().split('\f'); };
    let t = await render(null); const at = s => t.findIndex((x, i) => i > 2 && x.includes(s)) + 1;
    const find = () => { const o = { kulcs: at('II. rész · Válaszkulcs és indoklások'), jegy: at('III. rész · Hibajegyzék') }; C.forEach(l => o[l.id] = at('L' + String(l.no).padStart(3, '0') + '-B01')); return o; };
    const a = find(); t = await render(a); const b = find();
    if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('a tartalomjegyzék oldalszámai elcsúsztak');
    fs.writeFileSync(path.join(__dirname, 'node_modules', '.lektor.txt'), t.join('\f')); console.log('Oldalak:', t.length - 1, JSON.stringify(b));
  } }], 1);
  if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
  fs.writeFileSync(path.join(__dirname, NAME + '-hivatkozasok.csv'), csv([['hivatkozás', 'lecke', 'mező a ' + path.basename(FILE) + '-ben', `sor (${COMMIT})`, 'szöveg'], ...refs]));
  if (process.env.SEGED) console.log(guessed.join('\n'));
  console.log('Hivatkozások:', refs.length, JSON.stringify(count), '\n' + OUT);
})();
