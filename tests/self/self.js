// Önteszt: szándékosan elrontott MÁSOLATON megnézi, hogy az ellenőrzések tényleg jeleznek-e.
const { loadData } = require('../lib/load');
const { createReport } = require('../lib/report');
const CHECKS = { lessons: require('../data/lessons'), path: require('../data/path'), banks: require('../data/banks'),
                 structures: require('../content/structures'), quiz: require('../quiz/static') };

const CASES = [
  ['ismétlődő lecke-azonosító', 'lessons', d => { d.HANZIFLOW_COURSE[5].id = 'l4'; }, 'lecke:azonosítók'],
  ['hiányzó fordítás', 'lessons', d => { d.HANZIFLOW_COURSE[20].points[0].examples[0].hu = ''; }, 'üres:l20.points[0].examples[0].hu'],
  ['nem létező szótag', 'lessons', d => { d.HANZIFLOW_COURSE[20].phrases[0].zh = '{我|wǒx}'; }, 'szótag:l20.phrases[0].zh'],
  ['kevesebb szótag, mint írásjegy', 'lessons', d => { d.HANZIFLOW_COURSE[20].phrases[0].zh = '{图书馆|tú shū}'; }, 'szótagszám:l20.phrases[0].zh'],
  ['lezáratlan jelölés', 'lessons', d => { d.HANZIFLOW_COURSE[20].phrases[0].zh = '{我|wǒ'; }, 'jelölés:l20.phrases[0].zh'],
  ['rossz 不-tónusváltás', 'lessons', d => { d.HANZIFLOW_COURSE[20].phrases[0].zh = '{不|bù}{是|shì}'; }, '不:l20.phrases[0].zh'],
  ['rossz 一-tónusváltás', 'lessons', d => { d.HANZIFLOW_COURSE[20].phrases[0].zh = '{一|yī}{次|cì}'; }, '一:l20.phrases[0].zh'],
  ['pinyin nélküli írásjegy', 'lessons', d => { d.HANZIFLOW_COURSE[20].points[0].body = 'Ez a 我 szó.'; }, 'jelöletlen:l20.points[0].body'],
  ['jelölés nyersen kiírt mezőben', 'lessons', d => { d.HANZIFLOW_COURSE[20].cando[0] = 'Használod: {我|wǒ}'; }, 'nyers-mező:l20.cando'],
  ['fejezet nélküli lépés', 'path', d => { d.HANZIFLOW_PATH_UNITS[3].steps.pop(); }, 'út:fejezetben:'],
  ['lépés nem létező leckére', 'path', d => { d.HANZIFLOW_PATH.find(s => s.module === 'lesson').href = 'pages/lesson.html?id=l999'; }, 'út:lecke:'],
  ['elavult szószám', 'path', d => { d.HANZIFLOW_LEVEL_WORDS[2].words[9]++; }, 'szószám:l40'],
  ['téves szóhasználat a leckében', 'structures', d => { d.HANZIFLOW_COURSE[77].culture[0].text += ' A szilveszteri lakoma.'; }, 'szóhasználat:l77:年夜饭'],
  ['a 21. sor régi szövege', 'structures', d => { const c = d.HANZIFLOW_COURSE[30].culture[0]; c.text = c.text.replace('a holdújév előestéjén', 'szilveszterkor'); }, 'szóhasználat:l30.culture[0].text'],
  ['téves szóhasználat olyan leckében, amely nem tanítja a szót', 'structures', d => { d.HANZIFLOW_COURSE[40].phrases[0] = { zh: '{除夕|chú xī}{快乐|kuài·lè}！', hu: 'Boldog szilvesztert!' }; }, 'szóhasználat-mező:l40.phrases[0]:除夕'],
  ['téves szóhasználat a vizsgafeladatban', 'structures', d => { Object.assign(d.HANZIFLOW_EXAM_ITEMS[5], { zh: '{分公司|fēn·gōng·sī}', hu: 'leányvállalat' }); }, 'szóhasználat-mező:HANZIFLOW_EXAM_ITEMS[5]:分公司'],
  ['hibás más-sorrend', 'banks', d => { d.HANZIFLOW_SM_BUILD.find(b => b[5] && b[5].length)[5][0] = '0 0 1'; }, 'sorba-rakás:'],
  ['példa a szerkezet nélkül', 'structures', d => { d.HANZIFLOW_COURSE[101].points[4].examples[0].zh = '{我|wǒ}{很|hěn}{好|hǎo}。'; }, 'szerkezet:l101.p5.1'],
  ['rossz kereszthivatkozás', 'structures', d => { d.HANZIFLOW_COURSE[101].points[4].body = 'A {只不过|zhǐ bú guò} (HSK 5 11. lecke).'; }, 'hivatkozás:l101.points[4].body'],
  ['azonos kvízválaszok', 'quiz', d => { const q = d.HANZIFLOW_COURSE[20].quiz[0]; q.wrong[1] = q.a; }, 'kvíz-egyedi:l20.quiz[0]'],
  ['két azonos fordítású példa', 'quiz', d => { const p = d.HANZIFLOW_COURSE[101].points[4]; p.examples[1].hu = p.examples[0].hu; }, 'azonos-fordítás:l101'],
  ['hiányzó indoklás', 'quiz', d => { d.HANZIFLOW_COURSE[20].quiz[0].why = ''; }, 'kvíz-indoklás:l20.quiz[0]']
];
module.exports = function (D, P, r) {
  CASES.forEach(([name, check, spoil, expectId]) => {
    const d = loadData(); spoil(d);
    const rep = createReport([]);
    CHECKS[check](d, P, rep.scope('x'), () => true);
    r.check('önteszt:' + name, rep.failures().some(f => f.id.startsWith(expectId)), 'az elrontott adatra nem jelzett: ' + expectId);
  });
};
