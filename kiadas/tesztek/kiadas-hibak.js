// Önteszt a külön felületi kiadás két kapujához (data/hatar.js, regression/atmenet.js): a szándékosan elrontott változatot jelezniük kell.
const { read, loadData } = require('../lib/load'), { createReport } = require('../lib/report');
// az első változat őre (az app.js végén állt): másodszor is régi oldalnál és tároló nélkül elindította az appot. A próbáknak ezt jelezniük kell.
function firstGuard() {
  const s = read('js/app.js'), i = s.indexOf('if (document.documentElement.dataset.v !== HANZIFLOW_PAGE_V) {'), j = s.indexOf("try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}\n", i), k = s.lastIndexOf('\ninitCurrentPage();\n');
  if (i < 0 || j < i || k < j) throw new Error('js/app.js: nincs meg a változatőr');
  return { 'js/app.js': s.slice(0, i) + s.slice(j + 60, k) + `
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
  ['az új lap felülírja a régi lap körét', 'régi és új lap egyszerre', () => swap('js/app.js', 'initCurrentPage();', "window.addEventListener('blur', () => 0); setInterval(((v) => () => localStorage.setItem('hanziflow_sessions_v1', v))(localStorage.getItem('hanziflow_sessions_v1')), 5); initCurrentPage();"), 'átmenet:']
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
      const rep = createReport([]);
      try { await j.run(page, rep.scope('x'), t); } catch (e) { rep.scope('x').check('megszakadt', false, String(e && e.message)); }
      t.errors.length = 0;
      r.check('önteszt:átmenet:' + name, rep.failures().some(f => f.id.startsWith(expect)), 'nem jelzett: ' + expect + '; helyette: ' + rep.failures().map(f => f.id));
    } });
  });
};
