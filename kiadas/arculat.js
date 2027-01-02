#!/usr/bin/env node
// Az arculat külön kiadásának receptje: a main-ből és rögzített commitokból felépíti a kiadási ágat egy ÚJ mappában lévő, távoli nélküli másolatban.
//   node kiadas/arculat.js <új mappa>
// Nem tölt fel semmit, a main-hez és ehhez a repóhoz nem nyúl. A terv: docs/arculat-kiadas-terv.md. Minden csere pontosan egy helyre illik, különben megáll.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const MAIN = 'a4a368942f680782362a14f30af6ee1a899a1399';   // az élő változat: innen indul az ág, és ennek a sync.js-e és auth.js-e marad érvényben
const CORE = 'e6c8c48';                                     // idáig a munkaág commitjai változatlanul: tananyag, tokenek, navigáció, kezdőlap, leckeoldal
const LOOK = '9ce2b19';                                     // az utolsó arculati commit; az első szinkronmódosítás ez után jön
const WORK = '8787480';                                     // a munkaág, ahonnan a később készült javítások és a tesztkeret átjön
const FIX = 'ee94d53';                                      // a kiadási ág első GitHub-futása után készült javítás: külön, ötödik commit (az első négy fája: 175167ff)
const GUARD = 'f237674';                                    // a változatőr és a három tesztkapu abban az állapotban, ahogy a feltöltött változatba került
const KEEPER = '0fd2efb';                                   // az oldalőr első változata és a próbái: ahogy a feltöltött hatodik commitba kerültek
const LESSONS = '7eb58dc';                                  // a 19 jóváhagyott HSK 6-os javítás (hibajegyzék 22–40. sor): ahogy a feltöltött nyolcadik commitba kerültek
const POLISH = 'acc3a62';                                   // erősebb modulkártyák és a „Folytatás” jel helye: a feltöltött kilencedik commit
const BRANCH = 'arculat-proba', VERSION = 'v65-2026-12-25-arculat';
const FOOT = '\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_014dSCRxKXvYz8K6x6eqSbBS';

const dir = process.argv[2] && path.resolve(process.argv[2]);
if (!dir || fs.existsSync(dir) || dir.startsWith(ROOT + path.sep)) { console.error('Használat: node kiadas/arculat.js <még nem létező mappa a repón kívül>'); process.exit(2); }
const run = (cmd, args, input) => execFileSync(cmd, args, { cwd: fs.existsSync(dir) ? dir : ROOT, input, maxBuffer: 1 << 27, stdio: ['pipe', 'pipe', 'pipe'] }).toString();
const git = (...a) => run('git', a), show = (rev, f) => git('show', `${rev}:${f}`);
const file = f => path.join(dir, f), read = f => fs.readFileSync(file(f), 'utf8'), write = (f, s) => { fs.mkdirSync(path.dirname(file(f)), { recursive: true }); fs.writeFileSync(file(f), s); };
let edits = 0;
const once = (f, s, a) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${f}: ${n} helyre illik egy helyett: ${a.slice(0, 90)}`); };
// [régi, új] párok; a [tól, ig, új] hármas a két jel közti részt cseréli (az „ig” marad)
function edit(f, list) {
  let s = read(f);
  list.forEach(([a, b, c]) => {
    once(f, s, a); edits++;
    if (c === undefined) { s = s.replace(a, () => b); return; }
    const i = s.indexOf(a), j = s.indexOf(b, i + 1);
    if (j < 0) throw new Error(`${f}: nincs vége: ${b}`);
    s = s.slice(0, i) + c + s.slice(j);
  });
  write(f, s);
}
const between = (rev, f, a, b) => { const s = show(rev, f), i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error(`${rev}:${f}: ${a}`); return s.slice(i, j); };
// egy commit egy fájlra eső változása egy másik fájlra (a tananyag itt még egyetlen course.js); eltérő környezetre nem illeszt
const port = (rev, from, to) => { run('patch', ['-p1', '--fuzz=0', '--no-backup-if-mismatch', to], git('show', '--format=', '-U4', rev, '--', from)); edits++; };
const commit = (title, body) => { git('add', '-A'); git('commit', '-q', '-m', title, '-m', body + FOOT); };

git('clone', '-q', '--no-local', ROOT, dir);
git('remote', 'remove', 'origin');                          // innen véletlenül sem mehet fel semmi
['user.name', 'user.email'].forEach(k => { let v = ''; try { v = execFileSync('git', ['-C', ROOT, 'config', k]).toString().trim(); } catch (e) {} if (v) git('config', k, v); });
git('checkout', '-q', '-B', BRANCH, MAIN);
git('merge', '-q', '--ff-only', CORE);                      // egyenes folytatás: ezek ugyanazok a commitok, mint a munkaágon

// ── 1. A felület hátralévő része, a szókincsmodul nélkül ──
const APP = ['index.html', 'css', 'js', 'pages', 'img', 'sw.js', 'manifest.webmanifest'], J = 'js/app.js', C = 'css/style.css';
git('checkout', LOOK, '--', ...APP);
git('rm', '-q', '-f', 'js/vocab.js', 'js/data/vocab.js', 'js/data/vocab-examples.js', 'pages/vocab.html');
git('checkout', MAIN, '--', 'js/sync.js', 'js/auth.js');
['index.html'].concat(fs.readdirSync(file('pages')).map(p => 'pages/' + p)).forEach(p => {
  const s = read(p), t = s.replace(/\n\s*<script src="(\.\.\/)?js\/vocab\.js"><\/script>/, '');
  if (s !== t) { write(p, t); edits++; }
});
write('sw.js', read('sw.js').replace(/\n {2}'\.\/(pages\/vocab\.html|js\/vocab\.js|js\/data\/vocab(-examples)?\.js)',/g, '')); edits++;
{ const s = read('pages/modules.html'), m = /\n\s*<a class="module-card[^"]*" href="vocab\.html">[\s\S]*?<\/a>/.exec(s); write('pages/modules.html', s.replace(m[0], '')); edits++; }

edit(J, [
  ['// ── Szókincs-állapotsáv ──', '// ── HanziFlowRead ──', ''],
  // navigáció: a Szókincs helyén telefonon újra a Statisztika áll
  ['    vocab:   svg(', '    modules: svg(', ''],
  ["    { id: 'vocab',   side:", "    { id: 'modules', side:", ''],
  ["side: 'Statisztika',                    file:", "side: 'Statisztika', tab: 'Statisztika', file:"],
  ["if (p === 'path' || p === 'stats' || p === 'vocab') return p;", "if (p === 'path' || p === 'stats') return p;"],
  ['    // ami az alsó sávban nem fér el:', "    bar.innerHTML = ITEMS.filter", "    // a Vizsgák az alsó sávban nem fér el: telefonon a Gyakorlás oldalról nyílik\n    const tabCur = cur === 'exams' ? 'modules' : cur;\n"],
  // kezdőlap: szókincsismétlés nélkül, a szintenkénti szószám az elvégzett leckékből (mint a szókincsmodul előtt)
  ['  // „Mai szókincsismétlés"', '  // ── Mai cél ──', ''],
  ["    const words = vocabInfo();\n    if (words.started) tasks.push({ done: !words.due, text: 'Az esedékes szavak ismétlése' });\n", ''],
  ['${vocabCardHtml()}${reviewCardHtml(v)}${goalCardHtml(v)}${streakCardHtml()}${wordsCardHtml()}', '${reviewCardHtml(v)}${goalCardHtml(v)}${wordsCardHtml(v)}${streakCardHtml()}'],
  ["  if (document.getElementById('homeTop')) window.addEventListener('hanziflow:vocab-synced', renderHomeTop);\n", ''],
  ['  // ── Szókincs szintenként:', '  function streakCardHtml()', '  // ── Szókincs szintenként: az elvégzett leckék új szavai ──\n' + between(CORE, J, '  function wordsCardHtml(v)', '  function streakCardHtml()')],
  // statisztika
  ['             HanziFlowVocab (szókincs) · a modulok profiljai (PROFILE_CONFIG).', '             a modulok profiljai (PROFILE_CONFIG).'],
  ['   a szókincs, a gyakorló modulok és a vizsgák eredménye sehol nem adódik össze: a szókincsnél a tanuló maga ítél, a leckében az app.', '   a gyakorló modulok és a vizsgák eredménye sehol nem adódik össze.'],
  [" vocab: ['Szókincs', 'vocab.html'],", ''],
  [",\n    zh: 'Írásjegy → jelentés', hu: 'Jelentés → írásjegy', audio: 'Hang → jelentés'", ''],
  ["    { id: 'vocab', name: 'Szókincs', mods: ['vocab'] },\n", ''],
  ['négy külön csoportja', 'három külön csoportja'],
  ["  // A szókincsnél a tanuló mondja meg, tudta-e; a többiben az app ellenőrzi a választ.\n  const okWord = m => m === 'vocab' ? 'tudtad' : 'helyes';", "  const okWord = () => 'helyes';"],
  ['  const vocab = () => HanziFlowVocab.summary(', '  // megírt dolgozatok és próbavizsgák', ''],
  ["srs = HanziFlowSRS.dueInfo('lesson:'), v = vocab(), t = vocabCounts(v), p = papers();\n    const met = t.known + t.learn + t.hard;\n", "srs = HanziFlowSRS.dueInfo('lesson:'), p = papers();\n"],
  ["    <div class=\"st-pair\">\n      ${card('Leckekérdések ismétlése'", "    ${card('Leckekérdések ismétlése'"],
  ["      ${card('Szókincs', met + t.open", '`;\n  }\n\n  // Az elmúlt egy év', ''],
  ["srs = HanziFlowSRS.dueInfo('lesson:'), v = vocab(), now =", "srs = HanziFlowSRS.dueInfo('lesson:'), now ="],
  ["    if (v.due) out.push(['Szókincsismétlés', v.due + ' szó esedékes.', 'vocab.html']);\n", ''],
  ['GROUPS[2].mods.forEach', 'GROUPS[1].mods.forEach'], ['GROUPS[2].mods.map', 'GROUPS[1].mods.map'],
  [' || Object.keys(HanziFlowVocab.load().cards).length', ''],
  ['az elvégzett leckéidet és a szókincsedet.', 'és az elvégzett leckéidet.'],
  ["        + (m === 'vocab' ? '<p class=\"st-note\">A szókincsnél te mondod meg, tudtad-e a szót.</p>' : '') +", '        +'],
  [" + (g.id === 'vocab' ? '<p class=\"st-note\">A szókincsnél te mondod meg, tudtad-e a szót.</p>' : '')", ''],
  ["${g.id === 'vocab' ? 'Tudott szavak aránya (%)' : 'Helyes válaszok aránya (%)'}", 'Helyes válaszok aránya (%)'],
  ["${g.id === 'vocab' ? 'Tudtad' : 'Helyes'}", 'Helyes'],
  ["top && s.module !== 'vocab' ?", 'top ?'],
  ['Az elvégzett leckéid, a szókincsed, a jegyeid', 'Az elvégzett leckéid, a jegyeid'],
  ["'hanziflow_srs_v1', HanziFlowVocab.KEY]", "'hanziflow_srs_v1']"],
  ["  window.addEventListener('hanziflow:vocab-synced', refresh);\n", ''],
  // lecke, oldal-felismerő
  [' A lecke után ezek a szavak a <a class="lp-inline-link" href="vocab.html?lesson=${lesson.no}">Szókincsben</a> térnek vissza.', ''],
  ["  } else if (document.getElementById('vocabMain')) {\n    initVocabPage();\n", '']
]);
{ // a Szókincs oldal kódja
  const s = read(J), at = s.indexOf('   9c5. SZÓKINCS (pages/vocab.html)'), i = s.lastIndexOf('/* ====', at), j = s.indexOf('/* ====', s.indexOf('window._vocab =', at));
  if (at < 0 || j < 0) throw new Error('nincs meg a Szókincs oldal kódja'); write(J, s.slice(0, i) + s.slice(j)); edits++;
}
// a szószámok táblája a szókártyák előtti: szavakat számol, nem kártyákat
edit('js/data/core.js', [
  ['   HANZIFLOW_LEVEL_WORDS — hány szókártya', '\n   HANZIFLOW_PATH_UNITS —', between(CORE, 'js/data/core.js', '   HANZIFLOW_LEVEL_WORDS — ', '\n   HANZIFLOW_PATH_UNITS —')],
  ['const HANZIFLOW_LEVEL_WORDS = [', '\n];', between(CORE, 'js/data/core.js', 'const HANZIFLOW_LEVEL_WORDS = [', '\n];')]
]);
edit(C, [
  ['  .home-head, .continue, .dash-words, .home-top.is-new > * { grid-column: 1 / -1; }', '  .home-head, .continue, .home-top.is-new > * { grid-column: 1 / -1; }'],
  ['  .dash-vocab, .dash-review { grid-column: span 4; }', '  .dash-words { grid-column: span 4; }\n  .dash-review { grid-column: span 4; }'],
  ['.dash-levels a { display: block;', '\n/* 5. Tanulási sorozat', between(CORE, C, '.dash-bar { display: block;', '\n\n') + '\n'],
  ['/* ═══ SZÓKINCS (pages/vocab.html)', '\n/* ═══', '']
]);
write(C, read(C).replace(/\.vc-hero(::before)?, /g, '').replace(/ {2}--st-open:[^\n]*\n/g, '')); edits++;
git('add', '-A');
commit('Felület: gyakorlómodulok, vizsgák, statisztika és belépés új megjelenése', 'A munkaág 1a34f6d…9ce2b19 arculati munkája a szókincsmodul nélkül (2e2191b, ade0231, 12dd1cd kimaradt).\nA js/sync.js és a js/auth.js betűre a main változata.');

// ── 2. Későbbi javítások, amelyek a felülethez tartoznak ──
run('git', ['apply', '-C1'], git('diff', 'b8a80b5~1', 'b8a80b5', '--', 'sw.js')); edits++;        // offline mód: a paraméteres címek és a félrevezető tárolás
edit(J, [['            // A SW activate után controllerchange — automatikus reload\n', "            // Az új változat magától átveszi az irányítást (sw.js: skipWaiting), a kattintásig rendszerint már át is vette\n            if (worker.state === 'activating' || worker.state === 'activated') { window.location.reload(); return; }\n"]]);
edit(C, [                                                                                            // 628d64c: 320 px-es telefon
  ['  width: 168px; padding: 22px 0 0;', '  width: min(168px, 100vw - 156px); padding: 22px 0 0;      /* a kanyar szélén (78 px) a legkisebb telefonon se lógjon ki */'],
  ['.stats-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;', '/* egyforma széles fülek; ha a készülék szélesebb betűjével nem férnek ki egy sorba, az utolsó új sorba kerül */\n.stats-tabs { display: flex; flex-wrap: wrap; gap: 4px;'],
  ['.stats-tab { min-height: var(--touch);', '.stats-tab { flex: 1 1 0; min-height: var(--touch);']
]);
write('_config.yml', show(WORK, '_config.yml'));
// Kevert gyorstár: a GitHub Pages fájljai pár percig a böngésző gyorstárában maradnak, így kiadás után régi oldal és új script kerülhet össze (vagy fordítva).
//   új oldal: a saját változatú css/js-t kéri (?v=) · régi oldal új scripttel: az app el sem indul (kiadas/valtozator.js) · az új Service Worker: minden saját fájlt visszaellenőriztet
const V = /^v(\d+)/.exec(VERSION)[1];
['index.html'].concat(fs.readdirSync(file('pages')).map(p => 'pages/' + p)).forEach(p => {
  edit(p, [['<html lang="hu">', `<html lang="hu" data-v="${V}">`]]);
  write(p, read(p).replace(/((?:src|href)="(?:\.\.\/)?(?:js|css)\/[^"?#]+)"/g, (m, a) => a + '?v=' + V + '"'));
});
edit(J, [['// ── HanziFlowMotion ── Zen-polish animation motor ──\n', show(GUARD, 'kiadas/valtozator.js').replace('@V@', V) + '// ── HanziFlowMotion ── Zen-polish animation motor ──\n']]);
edit('sw.js', [['    const fresh = await fetch(req);\n    if (fresh && fresh.status === 200 && fresh.type', "    const fresh = await fetch(req, { cache: 'no-cache' });      // a böngésző gyorstárát mindig visszaellenőrizteti: az oldal és a scriptje egy változatból jön\n    if (fresh && fresh.status === 200 && fresh.type"]]);
commit('Offline mód, legkisebb telefon, kevert gyorstár, fejlesztői mappák kizárása', 'Átvéve a munkaágról: b8a80b5 (sw.js, frissítés gomb), 628d64c (320 px-es kijelző), d046595 (_config.yml).\nÚj: ha az oldal és az app.js nem egy változat (gyorstár), az app nem indul el: egyszer újratölt, utána kézi újratöltést kér; az új oldalak a saját változatú css/js-t kérik.');

// ── 3. A jóváhagyott fordításjavítások (lektoralas/hibajegyzek.csv 17–21. sor) ──
port('7cfeec0', 'js/data/course-hsk5.js', 'js/data/course.js'); port('7cfeec0', 'js/data/course-hsk6.js', 'js/data/course.js'); port('7cfeec0', 'js/data/core.js', 'js/data/core.js');
port('4b5bda3', 'js/data/course-hsk2.js', 'js/data/course.js');
port('d7a405d', 'js/data/course.js', 'js/data/course.js');                                      // a 以上 második jelentése (jóváhagyott mondatdöntések)
write('lektoralas/hibajegyzek.csv', show(WORK, 'lektoralas/hibajegyzek.csv'));
commit('Jóváhagyott fordításjavítások (hibajegyzék 17–21. sor)', 'Átvéve: 7cfeec0, 4b5bda3, d7a405d (以上); a tananyag itt még egyetlen course.js. Kvízsorrend, azonosítók és szerkezet változatlan.');

// ── 4. Tesztek, leírás, kiadási verzió ──
fs.readdirSync(file('tests'));
git('checkout', LOOK, '--', 'tests');
git('rm', '-q', '-f', 'tests/data/vocab.js', 'tests/data/fsrs.js', 'tests/regression/vocab.js', 'tests/regression/vocab-sync.js', 'tests/lib/vocab-box.js', 'tests/fixtures/fsrs-ts-5.4.2.json', 'tests/fixtures/szokincs-azonositok.txt');
git('checkout', WORK, '--', 'tests/lib/browser.js', 'tests/lib/old-app.js', 'tests/lib/cloud.js', 'tests/lib/rules.js', 'tests/lib/fb-page.js', 'tests/lib/wide-font.js', 'tests/content/structures.js', 'tests/regression/offline.js',
  'tests/kiadas.js', 'tests/package-lock.json', 'tesztkornyezet/firestore.rules', '.github/workflows/tesztek.yml');
const GATES = [['atmenet', 'tests/regression/atmenet.js'], ['hatar', 'tests/data/hatar.js'], ['kiadas-hibak', 'tests/self/kiadas-hibak.js']];
GATES.forEach(([n, to]) => write(to, show(GUARD, `kiadas/tesztek/${n}.js`)));
edit('tests/run.js', [
  ["  self: [['Önteszt: jeleznek-e az ellenőrzések', './self/self']]", "  self: [['Önteszt: jeleznek-e az ellenőrzések', './self/self'], ['Önteszt: a kiadás szinkronhatára', './self/kiadas-hibak']]"],
  ["'./self/self-browser']],", "'./self/self-browser'], ['Önteszt: a kiadás átmenete', './self/kiadas-hibak']],"],
  ["\n         ['Adat: szókincs', './data/vocab'], ['Szókincs: ütemező', './data/fsrs']],", "\n         ['Kiadás: szinkronhatár', './data/hatar']],"],
  ["  regression: [['Regresszió: szókincs-szinkron', './regression/vocab-sync']],\n", ''],
  [", ['Regresszió: szókincs', './regression/vocab']", ", ['Regresszió: offline', './regression/offline'], ['Kiadás: átmenet', './regression/atmenet']"],
  ['(az oldalakat és a szókincs összefésülését hamis Firebase-zel próbáljuk), a Service Worker és az offline működés.', '(ezt hamis Firebase-zel próbáljuk).']
]);
edit('tests/data/path.js', [['  // a kezdőlap szószámai:', '  const listed =', between(CORE, 'tests/data/path.js', '  // a kezdőlap szószámai:', '  const listed =')], ['a vocab.js szerint', 'a course.js szerint']]);
edit('tests/regression/exit.js', [["'#nmExit'],\n  ['szókincs'", '\n];', "'#nmExit']"]]);
edit('tests/regression/nav.js', [["  'pages/vocab.html': 'vocab', ", '  '], [" if (!wide && want === 'stats') want = 'home';", '']]);
edit('tests/regression/pages.js', [["['pages/vocab.html', 'vocabMain'], ", ''], ["const { read } = require('../lib/load');", "const { read } = require('../lib/load'), widen = require('../lib/wide-font');"]]);
{ const s = show(WORK, 'tests/regression/pages.js'), i = s.indexOf('  // A legkisebb telefon'), j = s.indexOf('\n  } });\n', i) + 9; edit('tests/regression/pages.js', [['  // a leckék minden lapja,', s.slice(i, j) + '\n  // a leckék minden lapja,']]); }
edit('tests/regression/stats.js', [
  ["const idOf = w => w[0] + '|' + w[1] + (w[4] ? '|' + w[4] : ''), day =", 'const day ='], [", vocab: ['vocab'], drill", ', drill'],
  ["(g === 'vocab' ? 'tudtad' : 'helyes')", "'helyes'"], ["const W = D.HANZIFLOW_VOCAB, old =", 'const old ='], ["m === 'vocab' ? 2 : m === 'lesson'", "m === 'lesson'"],
  ['  const pick = W.filter', '  const srs = {};', ''], [' hanziflow_vocab_v1: { v: 1, cards, lessons: {} },', ''],
  ["    const words = D.HANZIFLOW_LEVEL_WORDS[0]", "    const vc = await cardText('Szókincs'), ", ''], ["const vc = await cardText('Szókincs'), lq", 'const lq'],
  ["    ok = r.check('statisztika:szókincs:' + vn", "    ok = r.check('statisztika:leckekérdések:'", ''], ['4 kérdés esedékes.*2 szó esedékes.*个', '4 kérdés esedékes.*个']
]);
edit('tests/self/self.js', [["                 vocab: require('../data/vocab'), structures", '                 structures'], ["  ['új leckeszó a szókincs frissítése nélkül'", "  ['hibás más-sorrend'", '']]);
{ // a szóhasználat-ellenőrzés önteszt-esetei a munkaágról
  const own = show(WORK, 'tests/self/self.js').split('\n').filter(x => /'(szóhasználat|szóhasználat-mező)/.test(x)); if (!own.length) throw new Error('nincs szóhasználat-önteszt');
  edit('tests/self/self.js', [["  ['hibás más-sorrend'", own.map(x => x.replace(/,?$/, ',')).join('\n') + "\n  ['hibás más-sorrend'"]]);
}
edit('tests/lib/load.js', [["    fs.existsSync(path.join(ROOT, 'js/data/vocab-examples.js'))", "    evalData(['js/data/tests.js']", '']]);
edit('tests/regression/offline.js', [
  ['read, ROOT, COURSE_FILES }', 'read, ROOT }'], ["concat('manifest.webmanifest', COURSE_FILES)", "concat('manifest.webmanifest')"], ['meg nem nyitott lecke és szűrt szókincs:', 'meg nem nyitott lecke:'],
  ["    await t.go('pages/vocab.html?level=3');", '    // ismeretlen cím:', ''], ["await t.go('pages/vocab.html');\n    await page.evaluate(() => { HanziFlowVocab", 'HanziFlowStats', "await t.go('pages/tones.html');\n    await page.evaluate(() => { "],
  ["was.includes('hanziflow_vocab_v1')", "was.includes('hanziflow_sessions_v1')"]
]);
// leírás: mi ez a változat, és hol folyik a fejlesztés
edit('CLAUDE.md', [["A `main`-en még a HSK 6 előtti változat él.", "Ez a **külön felületi kiadás**: új arculat a `main` régi szinkronjával (`js/sync.js`, `js/auth.js` változatlan).\n  Szókincsmodul, új szinkron és adattörlés nincs benne; a fejlesztés a munkaágon folyik, terve ott: `docs/arculat-kiadas-terv.md`."]]);
write('tests/README.md', read('tests/README.md').trimEnd() + `

## Külön felületi kiadás

Ezen az ágon nincs szókincsmodul, így a rá vonatkozó csomagok (\`data/vocab\`, \`data/fsrs\`, \`regression/vocab\`, \`regression/vocab-sync\`) sem szerepelnek. Három új van:
\`data/hatar.js\` (a szinkron, a belépés és a mentés a \`main\` kiadott változatával azonos), \`regression/atmenet.js\` (frissítés és visszaállítás a kiadott változat valódi kódjával) és
\`self/kiadas-hibak.js\` (a két kapu szándékos hibákkal). A teljes git-történet kell hozzájuk.
`);
edit('sw.js', [[/CACHE_PREFIX \+ '([^']+)'/.exec(read('sw.js'))[1], VERSION]]);
commit('Kiadás: tesztek, szinkronhatár-kapu, verzió', 'A munkaág tesztjei a szókincs nélkül, offline és átmenet-próbával. CACHE_VERSION: ' + VERSION + '.');

// ── 5. Javítás az ág első GitHub-futása után ── (az első négy commit a feltöltött változat, ahhoz nem nyúl)
const FOUR = git('rev-parse', 'HEAD^{tree}').trim();
if (FOUR !== '175167ffb9568b14c4bb210669008b85e7d77d20') throw new Error('az első négy commit fája nem a feltöltött változat: ' + FOUR);
port(FIX, 'js/data/course-hsk6.js', 'js/data/course.js'); port(FIX, 'css/style.css', 'css/style.css');
git('checkout', FIX, '--', 'tests/regression/paper.js');
commit('Dolgozat: hosszú kínai mondat telefonon nem lóg ki, és szó közepén nem törik', 'Átvéve a munkaágról: ' + FIX + '. A próba mostantól minden kérdést végigmér, nem csak a sorsoltakat.');

// ── 6. Oldalőr: az új oldal megállítja a hozzá kerülő régi app.js-t ── (a feltöltött hatodik commit: d0b1f9c)
const FIVE = git('rev-parse', 'HEAD^{tree}').trim();
if (FIVE !== '872f4aff9913c8fc43ff715d393f2246d01429a3') throw new Error('az első öt commit fája nem a feltöltött változat: ' + FIVE);
const trap = s => '  <script>\n' + s.split('\n').filter(x => x && !x.startsWith('//')).map(x => '  ' + x).join('\n') + '\n  </script>\n', TRAP = trap(show(KEEPER, 'kiadas/oldalor.js'));
['index.html'].concat(fs.readdirSync(file('pages')).map(p => 'pages/' + p)).forEach(p => edit(p, [['  <meta charset="UTF-8" />\n', '  <meta charset="UTF-8" />\n  <!-- Oldalőr: régi vagy hiányzó app.js mellett az app, a belépés és a szinkron sem indul el. Minden oldalon ugyanez, a legelső script (tests/data/hatar.js) -->\n' + TRAP]]));
GATES.concat([['old-versions', 'tests/lib/old-versions.js']]).forEach(([n, to]) => write(to, show(KEEPER, `kiadas/tesztek/${n}.js`)));
edit('tests/README.md', [['A teljes git-történet kell hozzájuk.', `A teljes git-történet kell hozzájuk.

**Oldalőr:** minden oldal fejlécének első scriptje. Ha az új oldalhoz a gyorstárból egy korábban kiadott \`app.js\` jön, megállítja, mielőtt bármi lefutna; a belépés és a szinkron
csak a lap saját változatú \`app.js\`-ével indul. Új oldalba is be kell tenni, betűre ugyanígy (\`data/hatar.js\` figyeli). A próbák a \`main\` valaha kiadott összes \`app.js\`-ével futnak
(\`lib/old-versions.js\`). A böngésző gyorstárát a próba utánozza: a valódi GitHub Pages gyorstárával ezt nem próbáltuk.`]]);
commit('Oldalőr: régi app.js az új oldallal nem indul el', 'Ha a gyorstárból egy korábban kiadott app.js kerül az új oldal mellé, az oldal megállítja, mielőtt bármi lefutna. A belépés és a szinkron\ncsak a lap saját változatú app.js-ével indul. Egy automatikus újratöltés a gyorstár megkerülésével, utána kézi újratöltést kérő üzenet.');

// ── 7. Adatfájlok azonosítója: régi, hiányzó vagy hibás adatfájl mellett sem indul el az app ── (a feltöltött hetedik commit: fd88e47)
const SIX = git('rev-parse', 'HEAD^{tree}').trim();
if (SIX !== '15b37b37127dae8c5fdbaab9e0116533e4ab7125') throw new Error('az első hat commit fája nem a feltöltött változat: ' + SIX);
const DATA = fs.readdirSync(file('js/data')).map(f => 'js/data/' + f).concat('js/pinyin.js'), ids = {}, nameOf = f => path.basename(f, '.js');      // minden saját script az auth.js, a sync.js (betűre a main-é) és az app.js (saját változatszáma van) kivételével
DATA.forEach(f => {                                          // az azonosító a fájl legutolsó sora: ami félbeszakadt vagy hibára futott, abban nincs meg
  const body = read(f).trimEnd() + '\n'; ids[f] = V + '-' + crypto.createHash('sha256').update(body).digest('hex').slice(0, 12);
  write(f, body + `var HANZIFLOW_ID_${nameOf(f).toUpperCase()} = '${ids[f]}';      // kiadási szám + a fenti tartalom lenyomata; az oldalak ezt várják (data-id, tests/README.md)\n`); edits++;
});
edit(J, [[show(GUARD, 'kiadas/valtozator.js').replace('@V@', V), fs.readFileSync(path.join(ROOT, 'kiadas/valtozator.js'), 'utf8').replace('@V@', V)]]);      // az „egyszer már újratöltött” jelet innentől az oldalőr törli, amikor minden fájl összeillik
const TRAP2 = trap(fs.readFileSync(path.join(ROOT, 'kiadas/oldalor.js'), 'utf8'));
['index.html'].concat(fs.readdirSync(file('pages')).map(p => 'pages/' + p)).forEach(p => {
  edit(p, [[TRAP, TRAP2], ['<!-- Oldalőr: régi vagy hiányzó app.js mellett az app,', '<!-- Oldalőr: régi vagy hiányzó app.js vagy adatfájl mellett az app,']]);
  DATA.forEach(f => { const s = read(p), tag = new RegExp(`(<script src="(?:\\.\\./)?${f.replace(/\./g, '\\.')}\\?v=${V}")>`, 'g'); if ((s.match(tag) || []).length !== (s.includes(f) ? 1 : 0)) throw new Error(`${p}: ${f} hivatkozása`); if (s.includes(f)) { write(p, s.replace(tag, `$1 data-id="${ids[f]}">`)); edits++; } });
});
GATES.concat([['old-versions', 'tests/lib/old-versions.js']]).forEach(([n, to]) => fs.copyFileSync(path.join(ROOT, `kiadas/tesztek/${n}.js`), file(to)));
edit('tests/README.md', [['a valódi GitHub Pages gyorstárával ezt nem próbáltuk.', `a valódi GitHub Pages gyorstárával ezt nem próbáltuk.

**Adatfájlok azonosítója:** a \`js/data/\` minden fájljának és a \`js/pinyin.js\`-nek a legutolsó sora egy azonosító: a kiadási szám és a fölötte álló tartalom SHA-256 lenyomatának első 12 jegye
(\`var HANZIFLOW_ID_CORE = '…'\`). Az oldal a script \`data-id\` jelében ugyanezt írja elő. Ha egy fájl régi, hiányzik, félbeszakadt vagy hibás, az oldalőr nem engedi elindulni az appot. Adatfájl
módosítása után az azonosítót a fájlban és minden rá hivatkozó oldalon frissíteni kell; ha elmarad, a \`data/hatar.js\` jelzi, és kiírja a helyes értéket.`]]);
commit('Adatfájlok azonosítója: régi vagy hibás adatfájllal az app nem indul el', 'Minden adatfájl utolsó sora egy azonosító (kiadási szám és tartalmi lenyomat), az oldal a script data-id jelében írja elő, melyiket várja.\nEltérésnél az app, a belépés és a szinkron sem indul el: egy automatikus újratöltés, utána kézi. A régi adatot az app nem alakítja át.');
// a hetedik lépés fája is csak a tesztelt lehet: ha az őr, egy próba vagy egy adatfájl közben változott, a recept itt megáll
const SEVEN = git('rev-parse', 'HEAD^{tree}').trim();
if (SEVEN !== 'e9421e470e3a8eacffd910743adce902ebba6133') throw new Error('a hetedik lépés fája nem a tesztelt változat: ' + SEVEN);

// ── 8. A 12 új HSK 6-os lecke jóváhagyott javításai ── (a feltöltött nyolcadik commit: bff2b9d)
port(LESSONS, 'js/data/course-hsk6.js', 'js/data/course.js');
write('lektoralas/hibajegyzek.csv', show('78047a4', 'lektoralas/hibajegyzek.csv'));          // itt már a javító commit azonosítója is benne áll
{ // a tartalom változott, ezért az azonosítója is: a fájl utolsó sorában és minden oldalon, amely a fájlt betölti
  const f = 'js/data/course.js', s = read(f), at = s.lastIndexOf('var HANZIFLOW_ID_COURSE'), id = V + '-' + crypto.createHash('sha256').update(s.slice(0, at)).digest('hex').slice(0, 12);
  if (at < 0 || id === ids[f]) throw new Error('a course.js azonosítója nem változott');
  write(f, s.slice(0, at) + s.slice(at).replace(ids[f], id)); edits++;
  ['index.html'].concat(fs.readdirSync(file('pages')).map(p => 'pages/' + p)).filter(p => read(p).includes(ids[f])).forEach(p => edit(p, [[ids[f], id]]));
}
commit('HSK 6 9–20. lecke: 19 jóváhagyott javítás (hibajegyzék 22–40. sor)', 'Átvéve a munkaágról: ' + LESSONS + '; a tananyag itt még egyetlen course.js, ezért az adatfájl azonosítója és a rá hivatkozó oldalak is frissültek.\nKvízsorrend, azonosítók és szerkezet változatlan.');
const EIGHT = git('rev-parse', 'HEAD^{tree}').trim();
if (EIGHT !== 'd9d30894eaa436750844589586ccb514c843db95') throw new Error('a nyolcadik lépés fája nem a tesztelt változat: ' + EIGHT);

// ── 9. Az átnézés két módosítása: erősebb modulkártyák, a „Folytatás” jel a kocka mellett ──
['css/style.css', J, 'tests/regression/path.js'].forEach(f => port(POLISH, f, f));
commit('Arculat: erősebb modulkártyák, a „Folytatás” jel nem takar feliratot', 'Átvéve a munkaágról: ' + POLISH + '. A négy-öt soros lépésnevek a térképen három sorra rövidülnek, a teljes név koppintásra látszik.\nÚj próba méri végig az összes kötelező lépést három kijelzőn.');
const NINE = git('rev-parse', 'HEAD^{tree}').trim();
if (NINE !== 'e12f5d495ff932f44e42ac4944ccb2a6cfd3ae1a') throw new Error('a kilencedik lépés fája nem a tesztelt változat: ' + NINE);

console.log(`Kész: ${dir}\n  ág: ${BRANCH} (nincs távoli, semmi nem került fel)\n  ${edits} szerkesztési hely\n` + git('log', '--oneline', `${CORE}..HEAD`) + git('diff', '--shortstat', MAIN, 'HEAD', '--', ...APP));
