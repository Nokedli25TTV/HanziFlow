// Kvízteszt: a pinyin-válasz ellenőrzése — mit fogad el, és mit utasít el a motor.
const { strip, tokens, syllables } = require('../lib/text');
module.exports = function (D, P, r, inScope) {
  const is = (given, want, status) => { const got = P.check(given, want).status; r.check(`pinyin:${want}←${given}`, got === status, `${got} ≠ ${status}`); };
  // elfogadott alternatív írásmódok
  [['nǐ hǎo', 'nǐ hǎo'], ['ni3 hao3', 'nǐ hǎo'], ['ni3hao3', 'nǐ hǎo'], ['NI3 HAO3', 'nǐ hǎo'], ['nǐhǎo', 'nǐ hǎo'],
   ['nv3', 'nǚ'], ['nü3', 'nǚ'], ['xue2sheng', 'xué sheng'], ['xue2sheng5', 'xué sheng'], ['xi1an1', "xī'ān"],
   // egybeírva, ahol a szótaghatár kétértelmű (korábban elutasította)
   ['kěnéng', 'kě néng'], ['bàngōngshì', 'bàn gōng shì'], ['píngān', 'píng ān'], ['nǚér', 'nǚ ér']].forEach(x => is(x[0], x[1], 'correct'));
  // részben jó és hibás válaszok
  is('kènéng', 'kě néng', 'tone'); is('keneng', 'kě néng', 'notone'); is('kěnén', 'kě néng', 'wrong');
  is('ni2 hao3', 'nǐ hǎo', 'tone'); is('ni hao', 'nǐ hǎo', 'notone'); is('li3 hao3', 'nǐ hǎo', 'wrong'); is('ni3', 'nǐ hǎo', 'wrong'); is('nu3', 'nǚ', 'wrong');
  // a leckék minden szava elfogadja a saját alakját számmal és egybeírva is
  D.HANZIFLOW_COURSE.filter(inScope).forEach(l => (l.words || []).forEach(g => g.items.forEach(w => {
    const want = tokens(w.zh).map(t => t.py.replace(/·/g, ' ')).join(' ');
    if (!want) return;
    r.check(`pinyin-szó:${l.id}:${strip(w.zh)}`, P.check(P.toNumbered(want), want).status === 'correct', `${want} → ${P.toNumbered(want)}`);
    const joined = syllables(want).join('');
    r.check(`pinyin-egybe:${l.id}:${strip(w.zh)}`, P.check(joined, want).status === 'correct', `${joined} → ${P.parse(joined).map(s => s.base).join('-')}`);
  })));
};
