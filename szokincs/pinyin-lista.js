// A Pinyin-tábla adatai a leckékből (js/data/pinyin-words.js), hogy az oldalnak ne kelljen a teljes tananyagot betöltenie.
// A keszit.js hívja; a tests/data/vocab.js ellenőrzi, hogy a kiadott fájl friss-e.
const isHanzi = ch => { const c = ch.codePointAt(0); return c >= 0x3400 && c <= 0x9fff; };
const MARK = /\{([^|{}]+)\|([^{}]+)\}/g;
const tokens = s => [...s.matchAll(MARK)].map(m => ({ zh: m[1], py: m[2] }));
const eachString = (v, fn) => { if (typeof v === 'string') fn(v); else if (v && typeof v === 'object') Object.values(v).forEach(x => eachString(x, fn)); };

// A gyakorlás szavai: csak ahol a pinyin szótagszáma = az írásjegyek száma (az erhuás 玩儿 és a tulajdonnevek egy része kimarad).
// Egy írásalak egyszer szerepel, az első leckéjénél.
function words(C, P) {
  const seen = new Set(), out = [];
  C.forEach(l => (l.words || []).forEach(g => g.items.forEach(it => {
    const tk = tokens(it.zh), zh = tk.map(t => t.zh).join(''), py = tk.map(t => t.py).join(' ');
    if (!zh || seen.has(zh) || [...zh].some(ch => !isHanzi(ch)) || P.parse(py).length !== [...zh].length) return;
    seen.add(zh); out.push([zh, py, it.pinyin, it.hu, l.no]);
  })));
  return out;
}

// Szótag + tónus → egy írásjegy a leckékből, hogy a táblában meg is szólaljon: 'ma3' → '马'.
// A felolvasó egy magányos írásjegyet az alapolvasatával mond ki, ezért minden írásjegy csak a leckékben leggyakoribb olvasatához
// lehet példa (长 = cháng, nem zhǎng), a hangot váltó 不 és 一 pedig csak alaptónusban (bù, yī). A többszótagú jelölések is
// számítanak (觉得 jué·de → 觉 = jue2), ha a szótagszám egyezik az írásjegyekével.
function sayIndex(C, P) {
  const counts = {}, best = {};
  eachString(C, s => tokens(s).forEach(t => {
    const chars = [...t.zh]; if (chars.some(ch => !isHanzi(ch))) return;
    const syl = P.parse(t.py); if (syl.length !== chars.length) return;
    chars.forEach((ch, i) => { const k = syl[i].base + syl[i].tone, c = counts[ch] = counts[ch] || {}; c[k] = (c[k] || 0) + 1; });
  }));
  Object.keys(counts).forEach(ch => {
    const c = counts[ch];
    let top = Object.keys(c).reduce((a, k) => c[k] > c[a] ? k : a);
    if (ch === '不') top = c.bu4 ? 'bu4' : null;
    if (ch === '一') top = c.yi1 ? 'yi1' : null;
    if (!top || top.slice(-1) === '0') return;             // semleges tónus: nem jó hangpélda
    if (!best[top] || c[top] > best[top].n) best[top] = { ch, n: c[top] };
  });
  return Object.fromEntries(Object.keys(best).sort().map(k => [k, best[k].ch]));
}

module.exports = (C, P) => `/* ====================================================
   HanziFlow — a Pinyin-tábla szavai és hangpéldái (pages/pinyin.html)
   ----------------------------------------------------
   GÉPPEL KÉSZÜL: node szokincs/keszit.js — kézzel ne szerkeszd (a leckékből; a szabályok: szokincs/pinyin-lista.js).
   HANZIFLOW_PINYIN_WORDS  [írásjegy, elvárt pinyin szótagonként, kiírt pinyin, jelentés, lecke sorszáma]
   HANZIFLOW_PINYIN_SAY    szótag + tónus → az írásjegy, amelyet a felolvasó kimond
   ==================================================== */

const HANZIFLOW_PINYIN_WORDS = [
${words(C, P).map(w => JSON.stringify(w)).join(',\n')}
];

const HANZIFLOW_PINYIN_SAY = ${JSON.stringify(sayIndex(C, P))};
`;
