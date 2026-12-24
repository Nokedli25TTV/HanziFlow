// Tartalmi ellenőrzés: a példamondatokban benne van-e a tanított szerkezet, és a kereszthivatkozások jó leckére mutatnak-e.
// A teszt csak a szerkezet JELENLÉTÉT látja. Hogy a mondat természetes és helyes-e, azt nem tudja eldönteni.
const { HANZI, strip, walk } = require('../lib/text');
const BASE = { 1: 0, 2: 15, 3: 30, 4: 50, 5: 70, 6: 90 };

// „为 … 起见" → [['为','起见']] (mind kell) · „加以 · 予以" → [['加以'],['予以']] (egyik elég) · a zárójeles rész elhagyható
function patternsOf(title) {
  return strip(title).replace(/\([^)]*\)/g, '').split(/[·\/,;—–+→]| és | vagy /)
    .map(v => v.split(/[…\s]+/).map(x => [...x].filter(c => HANZI.test(c)).join('')).filter(Boolean)).filter(v => v.length);
}
// a szétválasztható szavak (帮忙 → 帮我的忙) és a kettőzések miatt elég, ha a rész jegyei sorrendben megvannak
function inOrder(part, text) { let i = 0; for (const c of text) if (c === part[i]) i++; return i >= part.length; }
const has = (patterns, text) => patterns.some(parts => { let from = 0; return parts.every(p => {
  const at = text.indexOf(p, from); if (at >= 0) { from = at + p.length; return true; }
  return p.length > 1 && inOrder(p, text.slice(from)); }); });

// jóváhagyott szóhasználat (user-döntés, 2026-12-24; lektoralas/hibajegyzek.csv, 17–21. sor). Két ellenőrzés: a szót tanító lecke egészében és az út lépésein
// nem állhat a téves magyar megfelelő; és bárhol az app adataiban, ahol a szó előfordul, a mellette álló szövegben sem. A kártyákat és a példamondatokat a data/vocab.js is nézi
const TERMS = [['除夕', /szilveszt|óév/i], ['年夜饭', /szilveszt|óév/i], ['守岁', /szilveszt|óév/i], ['分公司', /leányváll/i], ['新能源', /megújuló/i]];

// az összetartozó szövegek (egy objektum vagy sor saját szövegmezői: zh + hu, title + text) együtt: [hely, szöveg]
function* units(o, at) {
  if (!o || typeof o !== 'object') return;
  const own = Object.values(o).filter(x => typeof x === 'string');
  if (own.length) yield [at, own.join(' ')];
  for (const k of Object.keys(o)) yield* units(o[k], Array.isArray(o) ? `${at}[${k}]` : at + '.' + k);
}

module.exports = function (D, P, r, inScope) {
  const C = D.HANZIFLOW_COURSE;
  let unknown = 0;
  C.filter(inScope).forEach(l => TERMS.forEach(([zh, wrong]) => {
    const item = l.words.flatMap(g => g.items).find(x => strip(x.zh) === zh);
    if (!item) return;
    // a 新能源 leckéje megjegyzésben kimondja, hogy a fogalom tágabb a megújuló energiánál: ott csak a szó jelentését nézzük
    const text = zh === '新能源' ? item.hu : JSON.stringify([l, D.HANZIFLOW_PATH.filter(s => s.id.startsWith(l.id + '-'))]), bad = text.match(wrong);
    r.check(`szóhasználat:${l.id}:${zh}`, !bad, `téves magyar megfelelő: „${bad && text.slice(Math.max(0, bad.index - 40), bad.index + 40)}"`);
    if (zh === '新能源') r.check(`szóhasználat:${l.id}:tágabb-fogalom`, l.words.some(g => g.note && strip(g.note).includes(zh) && /tágabb/.test(g.note)), 'a leckéből eltűnt a magyarázat, hogy a fogalom tágabb a megújuló energiánál');
  }));
  const places = C.filter(inScope).map(l => [l, l.id]).concat(Object.keys(D).filter(k => k !== 'HANZIFLOW_COURSE').map(k => [D[k], k]));
  for (const [data, id] of places) for (const [at, raw] of units(data, id)) {
    const text = strip(raw);
    // a „tágabb fogalom, mint a megújuló energia" magyarázat jó: ott a szó épp a különbséget mutatja
    TERMS.filter(([zh]) => text.includes(zh) && !(zh === '新能源' && /tágabb/.test(text))).forEach(([zh, wrong]) =>
      r.check(`szóhasználat-mező:${at}:${zh}`, !wrong.test(text), `téves magyar megfelelő a szó mellett: „${text.slice(0, 160)}"`));
  }
  // hibajegyzék, 21. sor: a HSK 2 15. lecke nem tanítja a 年夜饭 szót, csak a kulturális része említi
  const l30 = C.find(l => l.id === 'l30');
  if (inScope(l30)) {
    const text = strip(l30.culture[0].text);
    r.check('szóhasználat:l30.culture[0].text', /a holdújév előestéjén közös vacsorát esznek \(年夜饭\)/.test(text) && !/szilveszt|óév/i.test(text), 'nem a jóváhagyott mondat áll itt: ' + text);
  }
  C.filter(inScope).forEach(l => {
    l.points.forEach((p, i) => {
      const at = `${l.id}.p${i + 1}`;
      r.check('példa-szám:' + at, (p.examples || []).length >= 2, `${(p.examples || []).length} példa`);
      const pats = patternsOf(p.title);
      if (!pats.length) { unknown++; return; }
      (p.examples || []).forEach((e, j) => r.check(`szerkezet:${at}.${j + 1}`, has(pats, strip(e.zh)), `„${strip(p.title)}" nincs ebben: ${strip(e.zh)}`));
      const body = (l.dialogue ? l.dialogue.lines : []).concat(l.reading ? l.reading.text : []).map(x => strip(x.zh)).join('\n');
      if (l.no > 90) r.check('szövegben:' + at, body.split('\n').some(s => has(pats, s)), `„${strip(p.title)}" sem a párbeszédben, sem az olvasmányban`);
    });
    walk(l, l.id, (s, p) => {
      if (/\.(kicker|label)$/.test(p)) return;
      const t = strip(s);
      for (const m of t.matchAll(/HSK (\d) (\d+)\. leck/g)) {
        const target = C.find(x => x.no === BASE[m[1]] + Number(m[2]));
        const near = t.slice(Math.max(0, m.index - 90), m.index + 70).match(/[\u4e00-\u9fff]+/g) || [];
        const all = target ? strip(JSON.stringify(target)) : '';
        r.check(`hivatkozás:${p}:${m[1]}/${m[2]}`, target && (!near.length || near.some(z => all.includes(z))), `${m[0]}e: a hivatkozott leckében nincs meg: ${near.join(', ')}`);
      }
    });
  });
  if (unknown) r.note(`${unknown} nyelvtani pontnak nincs kínai szerkezet a címében (pl. „Tagadás és segédige"): ott a példák tartalmát a teszt nem tudja ellenőrizni.`);
};
module.exports.patternsOf = patternsOf;
module.exports.has = has;
module.exports.TERMS = TERMS;
