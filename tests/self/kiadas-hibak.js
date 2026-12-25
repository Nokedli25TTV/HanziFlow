// Önteszt a külön felületi kiadás két kapujához (data/hatar.js, regression/atmenet.js): a szándékosan elrontott változatot jelezniük kell.
const fs = require('fs'), path = require('path');
const { read, loadData, ROOT } = require('../lib/load'), { createReport } = require('../lib/report');
// az első változat őre (az app.js végén állt): másodszor is régi oldalnál és tároló nélkül elindította az appot. A próbáknak ezt jelezniük kell.
function firstGuard() {
  const s = read('js/app.js'), i = s.indexOf('if (document.documentElement.dataset.v !== HANZIFLOW_PAGE_V) {'), j = s.indexOf('\n}\n', i) + 3, k = s.lastIndexOf('\ninitCurrentPage();\n');
  if (i < 0 || j < i + 3 || k < j) throw new Error('js/app.js: nincs meg a változatőr');
  return { 'js/app.js': s.slice(0, i) + s.slice(j, k) + `
const HANZIFLOW_STALE = (function () {
  try {
    if (document.documentElement.dataset.v === HANZIFLOW_PAGE_V) { sessionStorage.removeItem('hf_page_v'); return false; }
    if (sessionStorage.getItem('hf_page_v') === HANZIFLOW_PAGE_V) return false;
    sessionStorage.setItem('hf_page_v', HANZIFLOW_PAGE_V); location.reload(); return true;
  } catch (e) { return false; }
})();
if (!HANZIFLOW_STALE) initCurrentPage();
` + s.slice(k + 20) };
}
const swap = (f, a, b) => { const s = read(f); if (s.split(a).length < 2) throw new Error(f + ': nincs meg: ' + a); return { [f]: s.replace(a, () => b) }; };

// ugyanaz a rontás minden oldal fejlécében (oldalőr)
const TRAP = /<script>\s*\(function \(\) \{\s*const root = [\s\S]*?<\/script>\n/;
const everyPage = (a, b) => Object.assign({}, ...['index.html'].concat(fs.readdirSync(path.join(ROOT, 'pages')).map(f => 'pages/' + f)).map(f => a instanceof RegExp ? { [f]: read(f).replace(a, b) } : swap(f, a, b)));
const cut = f => { const s = read(f); if (!TRAP.test(s)) throw new Error(f + ': nincs oldalőr'); return { [f]: s.replace(TRAP, '') }; };

// [név, elrontott fájlok, adat, elvárt jelzés eleje]
const GATE = [
  ['a szinkron egy sora eltér', () => swap('js/sync.js', 'function schedulePush', '/* új */ function schedulePush'), null, 'határ:változatlan:js/sync.js'],
  ['adattörlés a felületen', () => swap('js/app.js', 'initCurrentPage();', 'initCurrentPage(); HanziFlowSync.eraseAll && 0;'), null, 'határ:tiltott:js/app.js:eraseAll'],
  ['hivatkozás a szókincs oldalára', () => swap('pages/modules.html', 'href="tones.html"', 'href="vocab.html"'), null, 'határ:tiltott:pages/modules.html:vocab.html'],
  ['a kiadott szinkronban nem létező hívás', () => swap('js/app.js', 'HanziFlowSync.syncNow()', 'HanziFlowSync.mergeNow()'), null, 'határ:hívás:HanziFlowSync.mergeNow'],
  ['más alakú mentés', () => swap('js/app.js', 'function recordReview(itemId, quality) {', 'function recordReview(itemId, quality) { quality = +quality;'), null, 'határ:mentés:recordReview'],
  ['új tárolási kulcs', () => swap('js/app.js', "'hanziflow_goal_v1'", "'hanziflow_goal_v2'"), null, 'határ:kulcs:hanziflow_goal_v2'],
  ['régi változatszám egy oldalon', () => swap('pages/tests.html', '?v=', '?w='), null, 'határ:változatszám:pages/tests.html'],
  ['a változatőr előtt már fut valami', () => swap('js/app.js', "const HANZIFLOW_PAGE_V = '", "window.korai = 1;\nconst HANZIFLOW_PAGE_V = '"), null, 'határ:változatőr'],
  ['az oldalőr hiányzik a próbavizsga oldaláról', () => cut('pages/exam.html'), null, 'határ:oldalőr:pages/exam.html'],
  ['az oldalőr előtt már fut egy script', () => swap('pages/tests.html', '<meta charset="UTF-8" />', '<script>window.korai = 1;</script><meta charset="UTF-8" />'), null, 'határ:oldalőr:pages/tests.html'],
  ['egy oldalon más az oldalőr', () => swap('pages/lesson.html', "cache: 'reload'", "cache: 'default'"), null, 'határ:oldalőr:azonos'],
  ['az app.js az őr után mással kezd', () => swap('js/app.js', 'window.HanziFlowMotion = (function () {', 'window.korai = 1;\nwindow.HanziFlowMotion = (function () {'), null, 'határ:oldalőr:új-app'],
  ['az adatfájl változott, az azonosítója nem', () => swap('js/data/core.js', "name: 'HSK 6', from: 91", "name: 'HSK 6', from: 92"), null, 'határ:azonosító:js/data/core.js'],
  ['az azonosító nem a fájl végén áll', () => { const f = 'js/data/course.js', s = read(f), i = s.lastIndexOf('\nvar HANZIFLOW_ID_') + 1; return { [f]: s.slice(i) + s.slice(0, i) }; }, null, 'határ:azonosító:js/data/course.js'],
  ['az azonosítóban más kiadási szám áll', () => swap('js/data/exam.js', "HANZIFLOW_ID_EXAM = '", "HANZIFLOW_ID_EXAM = '1"), null, 'határ:azonosító:js/data/exam.js'],
  ['egy adatfájlnak nincs azonosítója', () => { const f = 'js/pinyin.js', s = read(f); return { [f]: s.slice(0, s.lastIndexOf('\nvar HANZIFLOW_ID_') + 1) }; }, null, 'határ:azonosító:js/pinyin.js'],
  ['egy oldal más azonosítót vár', () => swap('pages/stats.html', 'data-id="', 'data-id="x'), null, 'határ:azonosító:pages/stats.html'],
  ['egy oldal nem írja elő az adatfájlját', () => ({ 'pages/lesson.html': read('pages/lesson.html').replace(/(course\.js[^>]*") data-id="[^"]*"/, '$1') }), null, 'határ:azonosító:pages/lesson.html'],
  ['egy adatfájl az app.js után is megjöhet', () => swap('pages/tests.html', '<script src="../js/data/tests.js', '<script defer src="../js/data/tests.js'), null, 'határ:azonosító:pages/tests.html'],
  ['az őr egy oldalon nem nézi az adatfájlokat', () => swap('pages/exam.html', 'const bad = wrong();', 'const bad = [];'), null, 'határ:oldalőr:pages/exam.html'],
  ['az app.js törli az újratöltés jelét', () => swap('js/app.js', 'window.HanziFlowMotion = (function () {', "try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}\nwindow.HanziFlowMotion = (function () {"), null, 'határ:oldalőr:jel'],
  ['átrendezett kérdéssor', () => ({}), d => { d.HANZIFLOW_COURSE[20].quiz.reverse(); }, 'határ:kérdéssor:l20']
];
const MOVE = [
  ['a régi oldal nem tölt újra', 'kevert gyorstár', () => swap('js/app.js', 'if (once) location.reload();', ''), 'átmenet:kevert:újratölt'],
  ['az első őr: másodszorra elindul', 'kevert gyorstár: ismételten régi oldal', firstGuard, 'átmenet:mindig-régi:nem-indul'],
  ['az első őr: tároló nélkül elindul', 'kevert gyorstár: nincs sessionStorage', firstGuard, 'átmenet:tároló:nem-indul'],
  ['végtelen újratöltés', 'kevert gyorstár: ismételten régi oldal', () => swap('js/app.js', "if (sessionStorage.getItem('hf_page_v') !== mark) {", 'if (mark) {'), 'átmenet:mindig-régi:egy-újratöltés'],
  ['végtelen újratöltés, ha a tároló elnyeli az írást', 'kevert gyorstár: nincs sessionStorage', () => swap('js/app.js', "once = sessionStorage.getItem('hf_page_v') === mark;", 'once = true;'), 'átmenet:tároló:nem-tölt-újra:az írás elvész'],
  ['a leállított lapon nincs üzenet', 'kevert gyorstár: ismételten régi oldal', () => swap('js/app.js', 'document.body.appendChild(box);', ''), 'átmenet:mindig-régi:üzenet'],
  ['a leállított lapon elindul a szinkron', 'kevert gyorstár: ismételten régi oldal', () => swap('js/app.js', "window.addEventListener('DOMContentLoaded', e => e.stopImmediatePropagation(), true);", ''), 'átmenet:mindig-régi:szinkron'],
  ['a kiadás átírja a naplót', 'frissítés és visszaállítás', () => swap('js/app.js', 'initCurrentPage();', "localStorage.setItem('hanziflow_sessions_v1', '[]'); initCurrentPage();"), 'átmenet:adat-betűre-azonos'],
  ['a Service Worker a NihonCore tárát is törli', 'frissítés és visszaállítás', () => swap('sw.js', 'k.startsWith(CACHE_PREFIX) && ', ''), 'átmenet:sw:tárak'],
  ['az új lap felülírja a régi lap körét', 'régi és új lap egyszerre', () => swap('js/app.js', 'initCurrentPage();', "window.addEventListener('blur', () => 0); setInterval(((v) => () => localStorage.setItem('hanziflow_sessions_v1', v))(localStorage.getItem('hanziflow_sessions_v1')), 5); initCurrentPage();"), 'átmenet:'],
  ['nincs oldalőr: a régi app elindul', 'régi app.js: nem indul', () => everyPage(TRAP, ''), 'átmenet:régi-app:'],
  ['az oldalőr nem fogja meg a régi app.js-t', 'régi app.js: nem indul', () => everyPage("Object.defineProperty(window, 'HanziFlowMotion', { configurable: true, set(v) {", "Object.defineProperty(window, 'HanziFlowMotionX', { configurable: true, set(v) {"), 'átmenet:régi-app:nem-indul'],
  ['az oldalőr a belépést és a szinkront elengedi', 'régi app.js: nem indul', () => everyPage('e.stopImmediatePropagation(); halt();', 'halt();'), 'átmenet:régi-app:belépés-szinkron'],
  ['hiányzó app.js mellett elindul a belépés', 'minden kiadott, hiányzó vagy hibás app.js', () => everyPage('if (!open) { e.stopImmediatePropagation(); halt(); }', ''), 'átmenet:bármely-app:nem-indul:hiányzik'],
  ['az oldalőr nem tölt újra magától', 'régi app.js a gyorstárból: magától helyreáll', () => everyPage('if (once) again();', ''), 'átmenet:helyreáll:'],
  ['az újratöltés nem frissíti a gyorstárat', 'régi app.js a gyorstárból: magától helyreáll', () => everyPage("{ cache: 'reload' }", '{}'), 'átmenet:helyreáll:'],
  ['az oldalőr végtelenül újratölt', 'régi app.js: nem indul', () => everyPage("if (sessionStorage.getItem('hf_page_v') !== mark) {", 'if (mark) {'), 'átmenet:régi-app:egy-újratöltés'],
  ['az oldalőr elhiszi az elveszett írást', 'régi app.js: nincs sessionStorage, kis telefon, sötét téma', () => everyPage("once = sessionStorage.getItem('hf_page_v') === mark;", 'once = true;'), 'átmenet:régi-app-tároló:nem-tölt-újra:az írás elvész'],
  ['a két őr külön jelet használ', 'váltakozó oldal és app.js', () => everyPage("sessionStorage.getItem('hf_page_v') !== mark) { sessionStorage.setItem('hf_page_v', mark); once = sessionStorage.getItem('hf_page_v') === mark; }", "sessionStorage.getItem('hf_x') !== mark) { sessionStorage.setItem('hf_x', mark); once = sessionStorage.getItem('hf_x') === mark; }"), 'átmenet:váltakozó:egy-újratöltés'],
  ['az oldalőr a helyes app.js-t sem engedi', 'összeillő oldal és app.js', () => everyPage('open = true;', ''), 'átmenet:összeillő:indul'],
  // adatfájlok azonosítója
  ['az őr nem nézi az adatfájlokat', 'adatfájl: régi core.js és course.js', () => everyPage('const bad = wrong();', 'const bad = [];'), 'átmenet:adat:régi core.js, új course.js:'],
  ['az őr a régi core.js-t nem veszi észre', 'adatfájl: régi core.js és course.js', () => everyPage("querySelectorAll('script[data-id]')", "querySelectorAll('script[data-id]:not([src*=\"core\"])')"), 'átmenet:adat:régi core.js, új course.js:'],
  ['az őr a régi course.js-t nem veszi észre', 'adatfájl: régi core.js és course.js', () => everyPage("querySelectorAll('script[data-id]')", "querySelectorAll('script[data-id]:not([src*=\"course\"])')"), 'átmenet:adat:új core.js, régi course.js:'],
  ['hibás adatfájl mellett elindul a belépés', 'adatfájl: régi core.js és course.js', () => everyPage('if (bad.length) { halt();', 'if (bad.length) { open = true; halt();'), 'átmenet:adat:régi core.js, új course.js:nincs-Firebase'],
  ['hibás adatfájl mellett elindul a Firebase letöltése', 'adatfájl: a valódi Firebase-letöltés sem indul el', () => everyPage('if (bad.length) { halt();', 'if (bad.length) { open = true; halt();'), 'átmenet:adat-letöltés:'],
  ['a leállított lap átírja a helyi haladást', 'adatfájl: régi core.js és course.js', () => everyPage("if (document.getElementById('staleMain')) return;", "if (document.getElementById('staleMain')) return; localStorage.setItem('hanziflow_path_v1', '{}');"), 'átmenet:adat:régi:helyi-adat'],
  ['a leállított lap a felhőbe ír', 'adatfájl: régi core.js és course.js', () => everyPage("if (document.getElementById('staleMain')) return;", "if (document.getElementById('staleMain')) return; if (window.firebase) firebase.firestore().collection('users').doc('u1').collection('apps').doc('hanziflow').set({ data: {}, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });"), 'átmenet:adat:régi:távoli-adat'],
  ['végtelen újratöltés: az app.js törli a jelet', 'adatfájl: régi core.js és course.js', () => swap('js/app.js', 'window.HanziFlowMotion = (function () {', "try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}\nwindow.HanziFlowMotion = (function () {"), 'átmenet:adat:régi core.js, új course.js:egy-újratöltés'],
  ['az őr csak az azonosító meglétét nézi', 'adatfájl: hiányzó vagy hibás core.js', () => everyPage('!== s.dataset.id)', '=== undefined)'), 'átmenet:adat:core.js:későbbi kiadás'],
  ['az őr csak a kiadási számot veti össze', 'adatfájl: hiányzó vagy hibás course.js', () => everyPage(".toUpperCase()] !== s.dataset.id)", ".toUpperCase()]?.split('-')[0] !== s.dataset.id.split('-')[0])"), 'átmenet:adat:course.js:azonos szám, más tartalom'],
  ['a próbavizsga oldala nem írja elő az exam.js-t', 'adatfájl: a többi adatfájl', () => ({ 'pages/exam.html': read('pages/exam.html').replace(/(exam\.js[^>]*") data-id="[^"]*"/, '$1') }), 'átmenet:adat:exam.js:'],
  ['régi adatfájlnál az őr nem tölt újra magától', 'adatfájl: a gyorstárból magától helyreáll', () => everyPage('if (once) again();', ''), 'átmenet:adat-helyreáll:'],
  ['az újratöltés nem frissíti az adatfájlt', 'adatfájl: a gyorstárból magától helyreáll', () => everyPage("{ cache: 'reload' }", '{}'), 'átmenet:adat-helyreáll:'],
  ['régi adatfájlnál az őr elhiszi az elveszett írást', 'adatfájl: nincs sessionStorage, kis telefon, sötét téma', () => everyPage("once = sessionStorage.getItem('hf_page_v') === mark;", 'once = true;'), 'átmenet:adat-tároló:nem-tölt-újra:az írás elvész'],
  ['a Service Worker mögött a régi adatfájl átmegy', 'adatfájl: Service Worker mögött', () => everyPage('const bad = wrong();', 'const bad = [];'), 'átmenet:adat-sw:régi:nem-indul'],
  ['az őr olyan oldalt is megállít, amelynek nem kell az adatfájl', 'összeillő oldal és app.js', () => everyPage('const bad = wrong();', "const bad = window.HANZIFLOW_ID_COURSE ? [] : ['course.js'];"), 'átmenet:összeillő:indul'],
  ['az azonosító sora elrontja a régi lapot', 'adatfájl: régi oldal és régi app.js új adatfájlokkal', () => swap('js/data/core.js', 'var HANZIFLOW_ID_CORE', "document.getElementById('homeMain').remove();\nvar HANZIFLOW_ID_CORE"), 'átmenet:régi-lap-új-adat:']
];
module.exports = (D, P, r) => {
  if (r && r.check) return GATE.forEach(([name, files, spoil, expect]) => {                       // Node-os rész
    const d = loadData(), rep = createReport([]); if (spoil) spoil(d);
    require('../data/hatar')(d, P, rep.scope('x'), () => true, files());
    r.check('önteszt:határ:' + name, rep.failures().some(f => f.id.startsWith(expect)), 'nem jelzett: ' + expect + '; helyette: ' + rep.failures().slice(0, 4).map(f => f.id));
  });
  return MOVE.map(([name, job, files, expect]) => {                                               // böngészős rész
    const j = require('../regression/atmenet')(D, P, () => true, files()).find(x => x.name === 'átmenet:' + job);
    return Object.assign({}, j, { name: 'önteszt:átmenet:' + name, async run(page, r, t) {
      const rep = createReport([]), own = rep.scope('x');
      const first = Object.assign(Object.create(own), { check(id, ok, detail) { const v = own.check(id, ok, detail); if (!ok && id.startsWith(expect)) throw new Error('megvan'); return v; } });      // az elvárt jelzés után nincs mit tovább futtatni
      try { await j.run(page, first, t); } catch (e) { rep.scope('x').check('megszakadt', false, String(e && e.message)); }
      t.errors.length = 0;
      r.check('önteszt:átmenet:' + name, rep.failures().some(f => f.id.startsWith(expect)), 'nem jelzett: ' + expect + '; helyette: ' + rep.failures().map(f => f.id));
    } });
  });
};
