// Adatellenőrzés: a gyakorló modulok és a próbavizsga feladatbankja.
const { strip, walk, norm } = require('../lib/text');
const { checkMarkup } = require('./lessons');

const isPermutation = (s, n) => { const a = String(s).split(' ').map(Number); return a.length === n && new Set(a).size === n && a.every(x => x >= 0 && x < n); };
const oneBlank = zh => (zh.match(/＿/g) || []).length === 1;

module.exports = function (D, P, r) {
  [['mérőszó', D.HANZIFLOW_MEASURES], ['mérőszó-mondat', D.HANZIFLOW_MW_SENTENCES], ['szórend-szabály', D.HANZIFLOW_SM_RULES],
   ['sorba-rakás', D.HANZIFLOW_SM_BUILD], ['szócska', D.HANZIFLOW_SM_FILL], ['vizsga', D.HANZIFLOW_EXAM_ITEMS]]
    .forEach(([n, bank]) => walk(bank, n, (s, p) => { if (/[{}]/.test(s)) checkMarkup(s, p, r, P); }));

  const h6Measures = D.HANZIFLOW_MEASURES.filter(m => m.level === 6);
  const h6MwSentences = D.HANZIFLOW_MW_SENTENCES.filter(s => s[4] === 6);
  const h6SmRules = D.HANZIFLOW_SM_RULES.filter(x => x.level === 6);
  const h6SmBuild = D.HANZIFLOW_SM_BUILD.filter(x => x[4] === 6);
  const h6SmFill = D.HANZIFLOW_SM_FILL.filter(x => x[5] === 6);
  r.check('HSK 6 mérőszókészlet', h6Measures.length >= 8, String(h6Measures.length));
  r.check('HSK 6 mérőszó-mondatok', h6MwSentences.length >= 16, String(h6MwSentences.length));
  r.check('HSK 6 Mondat-Mester szabályok', h6SmRules.length >= 8, String(h6SmRules.length));
  r.check('HSK 6 Mondat-Mester sorba rakás', h6SmBuild.length >= 10, String(h6SmBuild.length));
  r.check('HSK 6 Mondat-Mester szócskák', h6SmFill.length >= 8, String(h6SmFill.length));

  // próbavizsga: minden rész készlete legalább kétszerese egy vizsgának (különben ismétlődik), és az igaz–hamis állítás nem mindig ugyanaz
  Object.keys(D.HANZIFLOW_EXAM_LEVELS).forEach(id => {
    const L = D.HANZIFLOW_EXAM_LEVELS[id], own = D.HANZIFLOW_EXAM_ITEMS.filter(x => x.lv === L.lv);
    L.sections.forEach(s => {
      const n = own.filter(x => s.types.includes(x.t)).length;
      r.check(`vizsga-készlet:${id}:${s.id}`, n >= 2 * s.count, `${n} feladat, egy vizsgán ${s.count}`);
    });
    const oks = own.filter(x => 'ok' in x).map(x => x.ok);
    if (oks.length) r.check(`vizsga-igaz-hamis:${id}`, oks.includes(true) && oks.includes(false), `${oks.length} állítás, mind ${oks[0]}`);
  });
  // a szócskás mondat rossz válaszai: a szócska családjából a „más jó" szócskák nélkül is maradjon elég
  D.HANZIFLOW_SM_FILL.filter(f => f[5] === 6).forEach((f, i) => {
    const fam = D.HANZIFLOW_SM_PARTICLES.filter(p => p.family === 'conn' && p.zh !== f[1] && !(f[3] || []).includes(p.zh));
    r.check(`szócska-HSK6:${i}`, fam.length >= 5, `${strip(f[0])}: csak ${fam.length} rossz válasz marad (a 4. mező a szintén HELYES szócskáké)`);
  });

  const mws = new Set(D.HANZIFLOW_MEASURES.map(m => m.mw));
  D.HANZIFLOW_MW_SENTENCES.forEach((s, i) => {
    r.check(`mérőszó-mondat:${i}:hely`, oneBlank(s[0]), strip(s[0]));
    r.check(`mérőszó-mondat:${i}:ismert`, mws.has(s[1]), s[1]);
    (s[3] || []).forEach(a => r.check(`mérőszó-mondat:${i}:más-jó:${a}`, mws.has(a) && a !== s[1], a));
  });
  D.HANZIFLOW_MEASURES.forEach(m => (m.nouns || []).forEach(n => (n[3] || []).forEach(a =>
    r.check(`mérőszó:${m.mw}:${n[0]}:más-jó:${a}`, mws.has(a) && a !== m.mw, a))));

  const rules = new Set(D.HANZIFLOW_SM_RULES.map(x => x.id)), parts = new Set(D.HANZIFLOW_SM_PARTICLES.map(x => x.zh));
  D.HANZIFLOW_SM_BUILD.forEach((b, i) => {
    r.check(`sorba-rakás:${i}:szabály`, rules.has(b[3]), b[3]);
    (b[5] || []).forEach(a => r.check(`sorba-rakás:${i}:más-sorrend`, isPermutation(a, b[1].length), a));
  });
  D.HANZIFLOW_SM_FILL.forEach((f, i) => {
    r.check(`szócska:${i}:hely`, oneBlank(f[0]), strip(f[0]));
    r.check(`szócska:${i}:ismert`, parts.has(f[1]) && rules.has(f[4]), f[1] + ' / ' + f[4]);
    (f[3] || []).forEach(a => r.check(`szócska:${i}:más-jó:${a}`, parts.has(a) && a !== f[1], a));
  });

  D.HANZIFLOW_EXAM_ITEMS.forEach((it, i) => {
    const at = `vizsga:${i}:${it.t}`;
    if (it.tiles) (it.alts || []).forEach(a => r.check(at + ':más-sorrend', isPermutation(a, it.tiles.length), a));
    else if ('ok' in it) r.check(at + ':állítás', typeof it.ok === 'boolean' && it.s && it.text, '');
    else {
      const need = it.lv >= 5 || it.t === 'hanzi' ? 3 : 2, opts = [it.a].concat(it.w || []);
      r.check(at + ':válaszok', opts.length === need + 1 && new Set(opts.map(norm)).size === opts.length, opts.map(strip).join(' / '));
    }
    if (it.zh && it.zh.includes('＿')) r.check(at + ':hely', oneBlank(it.zh), '');
  });
  Object.values(D.HANZIFLOW_EXAM_LEVELS).forEach(L => L.sections.forEach(s =>
    r.check(`vizsga:${L.name}:${s.id}:készlet`, D.HANZIFLOW_EXAM_ITEMS.filter(it => it.lv === L.lv && s.types.includes(it.t)).length >= s.count, 'kevés feladat')));
};
