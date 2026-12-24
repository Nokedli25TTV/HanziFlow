/* ====================================================
   HANZIFLOW — course.js: a leckék sémája és szintenkénti betöltése
   ----------------------------------------------------
   A leckék szövege szintenként külön fájlban áll: js/data/course-hsk1.js … course-hsk6.js.
   Egy oldal csak azt a szintet tölti be, amelyik kell neki (HanziFlowCourse).

   Saját leckék a HSK témáinak és nyelvtani sorrendjének nyomán. A magyarázatok, a párbeszédek, a példamondatok és a
   kérdések saját szövegek (könyvből nem másolunk).

   Kínai szöveg jelölése: {汉字|hàn·zì} → a képernyőn a hanzi fölött a
   pinyin, a felolvasás az írásjegyeket kapja. Egy jelölés = egy szó.
   A példák pinyin-sora a jelölésből áll össze (pinyin mező csak akkor
   kell, ha ettől eltérne). A lead és a cando sima szöveg (jelölés nélkül).

   Egy lecke mezői:
     id, no, badge?, kicker, label?, title, lead, cando[], ownOnly?
     intro[]                       a lecke elején: miről szól (HTML is lehet)
     dialogue { title, scene, lines: [{ who, zh, hu, note? }], notes[] }
     points[]  nyelvtani pontok: { title, sub, pattern, body, more[], tables[{ caption, head[], rows[][] }],
               notes[], examples[{ zh, hu, note? }], mistakes[{ bad, good, why }], tip }
     phrases[] { zh, hu }          kész fordulatok
     words[]   { title, note?, items: [{ zh, pinyin, hu }] }   — a szó-kártya pinyinje külön mezőben
     culture[] { title, text }
     reading   { title, titleHu, text: [{ zh, hu, par? }], words?: [{ zh, hu }], questions: [{ q, a, wrong[3], why }] }
     quiz[]    { q, zh?, a, wrong[3], why, point? }   — a `point` a nyelvtani pont sorszáma (1-től)
   🔴 A quiz tömb sorrendje azonosító (az ismétlés-ütemező kulcsa): új kérdés csak a végére,
      és a kérdések számát a core.js HANZIFLOW_QUIZ_COUNTS táblájában is növelni kell (teszt figyeli).
   ==================================================== */

const HANZIFLOW_COURSE = [];                      // a már betöltött leckék; a szintfájlok ide teszik be a sajátjaikat

const HanziFlowCourse = (function () {
  const LEVELS = HANZIFLOW_LEVEL_WORDS;           // core.js: a szintek első leckéje
  const DIR = typeof document !== 'undefined' && document.currentScript ? new URL('data/', document.currentScript.src).href : '';
  const wait = {};                                // szint → folyamatban lévő betöltés

  const total = LEVELS.reduce((n, l) => n + l.words.length, 0);
  const levelOf = no => no >= 0 && no < total ? LEVELS.filter(l => l.from <= no).length : 0;     // 1–6; 0 = nincs ilyen lecke
  const loaded = lv => HANZIFLOW_COURSE.some(l => levelOf(l.no) === lv);
  const byId = id => HANZIFLOW_COURSE.find(l => l.id === id);

  function load(lv) {
    if (loaded(lv)) return Promise.resolve();
    return wait[lv] = wait[lv] || new Promise((ok, fail) => {
      const s = document.createElement('script');
      const end = () => { delete wait[lv]; s.remove(); if (loaded(lv)) ok(); else fail(new Error('course-hsk' + lv)); };
      s.src = DIR + 'course-hsk' + lv + '.js';
      s.onload = s.onerror = end;
      document.head.appendChild(s);
    });
  }
  // a megadott leckék (sorszámok) szintjei; a már betöltött szintért nem megy ki kérés
  const levelsOf = nos => [...new Set(nos.map(levelOf))].filter(Boolean);
  const need = nos => Promise.all(levelsOf(nos).map(load));
  const ready = nos => levelsOf(nos).every(loaded);

  return { need, ready, levelOf, byId };
})();

// a leckeoldal saját szintje már a lap olvasása közben töltődni kezd (az app.js csak ezután fut le)
if (typeof document !== 'undefined' && document.getElementById('lessonMain')) {
  const m = /[?&]id=l(\d+)(&|$)/.exec(window.location.search);
  if (m) HanziFlowCourse.need([+m[1]]).catch(() => {});       // a hibát az oldal jelzi ki
}
