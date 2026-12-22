// A {汉字|pinyin} jelölés közös segédei
const HANZI = /[\u3400-\u9fff〇]/;
const TOKEN = /\{([^|{}]+)\|([^{}]+)\}/g;
const strip = s => String(s == null ? '' : s).replace(TOKEN, '$1').replace(/<[^>]+>/g, '');
const norm = s => strip(s).replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
const tokens = s => [...String(s).matchAll(TOKEN)].map(m => ({ zh: m[1], py: m[2], start: m.index, end: m.index + m[0].length }));
const syllables = py => py.split(/[^\p{L}\p{M}]+/u).filter(Boolean);
const flat = py => py.replace(/[·\s'’]/g, '').toLowerCase();
const hanziOf = s => [...s].filter(c => HANZI.test(c));

// a szótag tónusa az ékezetéből (0 = semleges)
function toneOf(syl) {
  const d = syl.normalize('NFD');
  return /\u0304/.test(d) ? 1 : /\u0301/.test(d) ? 2 : /\u030c/.test(d) ? 3 : /\u0300/.test(d) ? 4 : 0;
}
const plain = syl => syl.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC').toLowerCase();

// minden szöveges mező bejárása: f(szöveg, útvonal)
function walk(o, p, f) {
  if (typeof o === 'string') f(o, p);
  else if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '[' + i + ']', f));
  else if (o && typeof o === 'object') Object.keys(o).forEach(k => walk(o[k], p + '.' + k, f));
}
module.exports = { HANZI, strip, norm, tokens, syllables, flat, hanziOf, toneOf, plain, walk };
