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

module.exports = function (D, P, r, inScope) {
  const C = D.HANZIFLOW_COURSE;
  let unknown = 0;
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
