// A külön felületi kiadás kapuja: a még nem jóváhagyott szinkron, adattörlés és szókincsmodul egyetlen darabja sem kerülhet a kiadási ágra.
// A viszonyítási alap a main kiadott változata (tests/lib/old-app.js), a git-történetből.
const fs = require('fs'), path = require('path'), vm = require('vm'), { ROOT, read } = require('../lib/load'), oldApp = require('../lib/old-app'), oldVersions = require('../lib/old-versions');
const LOCAL_ONLY = ['hanziflow_lesson_seen_v1'];       // új, de csak ezen az eszközön él: a szinkron nem ismeri
const BANNED = ['HanziFlowVocab', 'HanziFlowErase', 'HanziFlowToday', 'eraseAll', 'restoreBackup', 'sendPasswordResetEmail', 'resetPassword', 'runTransaction', 'sync_epoch', 'sync_v2', 'backup_v1',
  'hanziflow-szokincs', 'hanziflow-torles', 'hanziflow-g1', 'vocab_v1', 'vocab_settings', 'vocab.html', 'vocab-synced', 'CLOSE_OLD_TABS'];
const WRITERS = ['recordSession', 'clearSessions', 'recordReview', 'resetItem', 'clearScope', 'clearAll', 'saveAll', 'saveProfile', 'saveSettings', 'save', 'feedSrs', 'srsMark', 'flush', 'flushQuick'];

// egy név összes függvényének teljes szövege (a kapcsos zárójelek számolásával)
function bodies(src, name) {
  return [...src.matchAll(new RegExp('^[ \\t]*(?:async )?function ' + name + '\\s*\\(', 'gm'))].map(m => {
    let i = src.indexOf('{', src.indexOf(')', m.index)), depth = 0, j = i;
    for (; j < src.length; j++) { if (src[j] === '{') depth++; else if (src[j] === '}' && !--depth) break; }
    return src.slice(m.index, j + 1).trim();
  });
}
const keys = src => new Set((src.match(/hanziflow_[a-z0-9_]+/g) || []));

// files: { út: szöveg }, csak az öntesztnek: elrontott változat
module.exports = function (D, P, rep, inScope, files) {
  let fine = true;
  const r = { check: (id, ok, detail) => { fine = rep.check(id, ok, detail) && fine; return ok; }, feature: (...a) => rep.feature(...a) };
  const old = oldApp(), get = f => files && f in files ? files[f] : read(f);
  const list = ['index.html', 'sw.js'].concat(...['js', 'js/data', 'css', 'pages'].map(d => fs.readdirSync(path.join(ROOT, d)).filter(f => /\.(js|css|html)$/.test(f)).map(f => d + '/' + f)));
  ['js/sync.js', 'js/auth.js'].forEach(f => r.check('határ:változatlan:' + f, get(f) === old[f], 'eltér a main kiadott fájljától'));
  list.forEach(f => BANNED.forEach(w => r.check(`határ:tiltott:${f}:${w}`, !get(f).includes(w), 'a külön kiadásban nem szerepelhet')));
  r.check('határ:fájlok', !list.some(f => /vocab/.test(f)), 'szókincsfájl a kiadásban: ' + list.filter(f => /vocab/.test(f)));
  // az app csak azt hívja, amit a kiadott sync.js és auth.js ténylegesen ad
  const app = get('js/app.js'), api = f => { const s = old[f]; return new Set([...s.slice(s.lastIndexOf('return {')).matchAll(/\b([a-zA-Z]+)\b(?=\s*[,:}(])/g)].map(m => m[1])); };
  [['HanziFlowSync', 'js/sync.js'], ['HanziFlowAuth', 'js/auth.js']].forEach(([n, f]) => { const have = api(f); [...new Set([...app.matchAll(new RegExp(n + '\\.(\\w+)', 'g'))].map(m => m[1]))].forEach(m => r.check(`határ:hívás:${n}.${m}`, have.has(m), 'a kiadott változatban nincs ilyen')); });
  // kiadási szám: az oldalak, a hivatkozásaik, az app.js és a Service Worker ugyanazt a változatot jelölik (kevert gyorstár elleni védelem)
  const v = (/CACHE_PREFIX \+ 'v(\d+)/.exec(get('sw.js')) || [])[1], oldV = +/CACHE_PREFIX \+ 'v(\d+)/.exec(old['sw.js'])[1];
  r.check('határ:változatszám', +v > oldV && app.includes(`HANZIFLOW_PAGE_V = '${v}'`) && get('sw.js').includes("fetch(req, { cache: 'no-cache' })"), `sw.js: v${v}, a main: v${oldV}`);
  // az őr az app.js első utasítása (előtte csak megjegyzés állhat), a belépés és a szinkron pedig csak a DOMContentLoaded után indul, amelyet az őr megállít
  const code = app.replace(/^(?:\s+|\/\*[\s\S]*?\*\/|\/\/[^\n]*)+/, '');
  r.check('határ:változatőr', /^const HANZIFLOW_PAGE_V = '\d+';[^\n]*\nif \(document\.documentElement\.dataset\.v !== HANZIFLOW_PAGE_V\) \{\n/.test(code) && app.split('HANZIFLOW_PAGE_V = ').length === 2, 'az app.js első utasítása: ' + code.slice(0, 80));
  ['js/sync.js', 'js/auth.js'].forEach(f => r.check('határ:változatőr:' + f, /if \(document\.readyState === 'loading'\) \{\s*document\.addEventListener\('DOMContentLoaded', init\);/.test(get(f)), 'nem a DOMContentLoaded indítja: az őr nem állítaná meg'));
  list.filter(f => f.endsWith('.html')).forEach(f => { const s = get(f), refs = [...s.matchAll(/(?:src|href)="((?:\.\.\/)?(?:js|css)\/[^"]+)"/g)].map(m => m[1]);
    r.check('határ:változatszám:' + f, s.includes(`data-v="${v}"`) && refs.length > 3 && refs.every(x => x.endsWith('?v=' + v)), refs.filter(x => !x.endsWith('?v=' + v)).join() || 'nincs data-v'); });
  // Oldalőr: minden oldalon ugyanaz a szöveg, a legelső script; az app.js az utolsó, a belépés és a szinkron előtte. A régi app.js-t az első utasításánál fogja meg, ezért
  // a main minden eddig kiadott változatának ezzel kell kezdődnie, az újnak pedig rögtön a változatőr után.
  const first = s => s.replace(/^(?:\s+|\/\*[\s\S]*?\*\/|\/\/[^\n]*)+/, ''), HOOK = 'window.HanziFlowMotion = (function () {', html = list.filter(f => f.endsWith('.html')), traps = new Set();
  html.forEach(f => { const s = get(f), m = /<meta charset="UTF-8" \/>\s*(?:<!--[^>]*-->\s*)?<script>\s*(\(function \(\) \{[\s\S]*?\}\)\(\);)\s*<\/script>/.exec(s), src = [...s.matchAll(/<script(?![^>]*\bdefer\b)[^>]*\bsrc="([^"?]+)/g)].map(x => x[1].replace('../', ''));
    const good = m && s.indexOf('<script') === s.indexOf('<script', m.index) && /set\(v\) \{\s*if \(!same\(\)\)/.test(m[1]) && /'DOMContentLoaded', e => \{ if \(!open\)/.test(m[1]); if (m) traps.add(m[1]);
    r.check('határ:oldalőr:' + f, good && src.slice(-3).join() === 'js/auth.js,js/sync.js,js/app.js' && s.lastIndexOf('<script') === s.lastIndexOf('<script', s.indexOf('js/app.js')), good ? 'scriptsorrend: ' + src.join() : 'az oldalőr nem a legelső script'); });
  r.check('határ:oldalőr:azonos', html.length >= 14 && traps.size === 1, `${html.length} oldal, ${traps.size} féle őr`);
  const past = oldVersions(); r.check('határ:oldalőr:kiadott-változatok', past.length >= 16 && past[0] === old['js/app.js'] && past.every(s => first(s).startsWith(HOOK)), `${past.length} kiadott app.js, más kezdetű: ${past.filter(s => !first(s).startsWith(HOOK)).length}`);
  r.check('határ:oldalőr:új-app', first(app.slice(app.indexOf("try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}\n") + 60)).startsWith(HOOK), 'az új app.js a változatőr után nem a HanziFlowMotion beállításával kezd: az oldalőr későn nyitna');
  // tárolási kulcsok: nincs új szinkronizált, és a régiek nem kaptak új nevet
  const was = keys(old['js/app.js'] + old['js/sync.js'] + old['js/auth.js']), now = keys(app + get('js/sync.js') + get('js/auth.js'));
  now.forEach(k => r.check('határ:kulcs:' + k, was.has(k) || LOCAL_ONLY.includes(k), 'új tárolási kulcs'));
  const synced = [...old['js/sync.js'].slice(old['js/sync.js'].indexOf('EXACT_KEYS = ['), old['js/sync.js'].indexOf(']', old['js/sync.js'].indexOf('EXACT_KEYS = ['))).matchAll(/'(hanziflow_[a-z0-9_]+)'/g)].map(m => m[1]);
  r.check('határ:szinkronkulcsok', synced.length > 10 && synced.every(k => now.has(k)) && !LOCAL_ONLY.some(k => synced.includes(k)), synced.join());
  // a haladást író függvények betűre a kiadott változatéi: a mentett adat alakja nem változhat
  WRITERS.forEach(n => { const a = bodies(old['js/app.js'], n), b = bodies(app, n); r.check('határ:mentés:' + n, a.length > 0 && JSON.stringify(a) === JSON.stringify(b), `${a.length} → ${b.length} függvény, eltérő szöveggel`); });
  // a kérdések sorrendje a mentett ismétlések azonosítója: a kiadott leckéké nem változhat
  const before = vm.runInNewContext(old['js/data/course.js'] + ';HANZIFLOW_COURSE'), after = {}; D.HANZIFLOW_COURSE.forEach(l => { after[l.id] = l; });
  before.forEach(l => { const l2 = after[l.id] || {}; r.check('határ:kérdéssor:' + l.id, (l.quiz || []).every((q, i) => l2.quiz && l2.quiz[i] && l2.quiz[i].a === q.a), 'egy kiadott lecke kérdéssora átrendeződött'); });
  const steps = vm.runInNewContext(old['js/data/core.js'] + ';HANZIFLOW_PATH').map(s => s.id), have = new Set(D.HANZIFLOW_PATH.map(s => s.id));
  r.check('határ:lépések', steps.every(id => have.has(id)), 'eltűnt lépés: ' + steps.filter(id => !have.has(id)));
  // a fejlesztői mappák az élő oldalra nem kerülhetnek ki
  const out = (get('_config.yml').match(/^ {2}- (\S+)/gm) || []).map(x => x.slice(4)), dev = fs.readdirSync(ROOT, { withFileTypes: true }).filter(e => e.isDirectory() && !e.name.startsWith('.') && !['css', 'img', 'js', 'pages'].includes(e.name)).map(e => e.name);
  r.check('határ:kizárt-mappák', dev.length > 0 && dev.every(x => out.includes(x)) && !['css', 'img', 'js', 'pages'].some(x => out.includes(x)), 'nincs kizárva: ' + dev.filter(x => !out.includes(x)));
  r.feature('Külön felületi kiadás', 'szinkron, belépés és mentés változatlan', fine ? 'verified' : 'failed');
};
