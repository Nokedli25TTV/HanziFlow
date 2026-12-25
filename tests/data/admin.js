// A fejlesztői központ (admin/) nyilvántartása: a feladatok, a napló és a kiadási lista összefügg-e egymással, a git-történettel és a repóval,
// friss-e a pillanatkép, és biztosan elkülönül-e a tanulói apptól.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { ROOT, read } = require('../lib/load');
const { derived, previous, single, csv, DEV } = require('../../admin/keszit');
const SET = { status: ['done', 'review', 'progress', 'planned', 'blocked', 'skipped'], type: ['fejlesztes', 'javitas', 'dokumentacio', 'ellenorzes', 'proba', 'dontes'],
  priority: ['magas', 'kozepes', 'alacsony'], owner: ['agent', 'user', 'both'], kind: ['content', 'feature', 'ui', 'fix', 'test', 'docs', 'infra'] };
const FIELDS = ['id', 'stage', 'title', 'type', 'status', 'priority', 'owner', 'why', 'commits', 'manual', 'blockedBy', 'blocker', 'doc', 'evidence', 'live'];
const zone = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' });
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 27 }).toString().trim();

// a nyilvántartás belső szabályai; önállóan hívható, hogy az önteszt szándékos hibákkal is kipróbálhassa. Visszaadja a hibák listáját.
function problems(d, commits) {
  const bad = [], say = (id, text) => bad.push(`${id}: ${text}`), byId = new Map(d.tasks.map(t => [t.id, t])), stages = new Set(d.stages.map(s => s.id)), day = new Map(commits.map(c => [c.h, c.d]));
  if (byId.size !== d.tasks.length) say('feladatok', 'ismétlődő azonosító');
  d.tasks.forEach(t => {
    ['status', 'type', 'priority', 'owner'].forEach(k => { if (!SET[k].includes(t[k])) say(t.id, `ismeretlen ${k}: ${t[k]}`); });
    Object.keys(t).forEach(k => { if (!FIELDS.includes(k)) say(t.id, 'ismeretlen mező: ' + k); });
    if (!stages.has(t.stage)) say(t.id, 'ismeretlen szakasz: ' + t.stage);
    if (!t.title || !t.why) say(t.id, 'hiányzik a cím vagy az indoklás');
    (t.commits || []).forEach(c => { if (!day.has(c)) say(t.id, 'nem létező commit: ' + c); });
    (t.manual || []).concat(t.blockedBy || []).forEach(x => { if (!byId.has(x) || x === t.id) say(t.id, 'nem létező feladatra mutat: ' + x); });
    if (t.doc && !fs.existsSync(path.join(ROOT, t.doc))) say(t.id, 'nincs ilyen leírás: ' + t.doc);
    // elkészült csak az, aminek van nyoma; blokkolt csak az, aminek van még élő akadálya
    if (t.status === 'done' && !(t.commits || []).length && !t.evidence) say(t.id, 'elkészült, de nincs commitja és bizonyítéka');
    const wait = (t.blockedBy || []).filter(x => byId.has(x) && byId.get(x).status !== 'done');
    (t.blockedBy || []).filter(x => byId.has(x) && !wait.includes(x)).forEach(x => say(t.id, 'már elkészült feladat az akadályok között: ' + x));
    if (t.status === 'blocked' && !wait.length && !t.blocker) say(t.id, 'blokkolt, de már nincs akadálya');
    if (t.status !== 'blocked' && wait.length) say(t.id, `${t.status}, de még ezekre vár: ${wait.join(', ')}`);
    if (t.live && t.type !== 'javitas') say(t.id, 'az élő oldalon meglévő hibaként csak hibajavítás jelölhető');
  });
  d.tasks.forEach(t => { const seen = new Set(), walk = id => { if (seen.has(id)) return; seen.add(id); ((byId.get(id) || {}).blockedBy || []).forEach(walk); }; ((t.blockedBy) || []).forEach(walk); if (seen.has(t.id)) say(t.id, 'körbe mutató akadály'); });
  const logged = new Map();
  d.days.forEach((x, i) => {
    if (!/^\d{4}-\d\d-\d\d$/.test(x.date) || (i && x.date >= d.days[i - 1].date)) say(x.date, 'a napok nem csökkenő sorrendben állnak');
    if (!x.summary || !x.entries.length) say(x.date, 'üres nap vagy hiányzó összefoglaló');
    x.entries.forEach(e => {
      if (!SET.kind.includes(e.kind) || !e.title) say(x.date, 'ismeretlen fajta vagy hiányzó cím: ' + e.title);
      (e.tasks || []).forEach(id => { if (!byId.has(id)) say(x.date, 'nem létező feladat: ' + id); });
      (e.commits || []).forEach(c => {
        if (!day.has(c)) say(x.date, 'nem létező commit: ' + c); else if (day.get(c) !== x.date) say(x.date, `a ${c} commit napja ${day.get(c)}`);
        if (logged.has(c)) say(x.date, `a ${c} commit kétszer szerepel`); logged.set(c, x.date);
      });
    });
  });
  // minden commit szerepel a naplóban; a legutolsó még nem ismerheti a saját azonosítóját, a csak ezt az oldalt érintők nem számítanak
  commits.filter((c, i) => i && !c.own && !logged.has(c.h)).forEach(c => say('napló', `hiányzik a ${c.h} commit (${c.s})`));
  const R = d.releases, stage = d.tasks.filter(t => t.stage === R.next.stage).map(t => t.id), listed = R.next.steps.flatMap(s => s.tasks);
  if (listed.slice().sort().join() !== stage.slice().sort().join()) say('kiadás', 'az ellenőrzőlista és a szakasz feladatai eltérnek: ' + stage.filter(x => !listed.includes(x)).concat(listed.filter(x => !stage.includes(x))).join(', '));
  if (R.history.filter(x => x.live).length !== 1) say('kiadás', 'pontosan egy élő változat lehet');
  R.history.forEach(x => { if (!day.has(x.commit)) say('kiadás', 'nem létező commit: ' + x.commit); });
  return bad;
}
function history() {
  return git('log', '--no-merges', '--name-only', '--format=%x01%H%x02%aI%x02%s').split('\x01').slice(1).map(b => {
    const [head, ...files] = b.trim().split('\n'), [sha, iso, s] = head.split('\x02'), list = files.filter(Boolean);
    return { h: sha.slice(0, 7), d: zone.format(new Date(iso)), s, own: list.length > 0 && list.every(f => DEV.some(p => f.startsWith(p))) };
  });
}

module.exports = function (D, P, r) {
  if (!r.check('admin:teljes-klón', git('rev-parse', '--is-shallow-repository') === 'false', 'csonka klón: git fetch --unshallow')) return;
  const d = derived(), snap = previous(), commits = history(), bad = problems(d, commits);
  r.count(d.tasks.length + commits.length);
  r.check('admin:nyilvántartás', !bad.length, bad.slice(0, 5).join(' | ') + (bad.length > 5 ? ` | és még ${bad.length - 5}` : ''));

  // a pillanatkép: a repóból levezethető részei szó szerint egyeznek, a git-részei valódiak
  Object.keys(d).forEach(k => r.check('admin:pillanatkép:' + k, JSON.stringify(d[k]) === JSON.stringify(snap[k]), 'elavult: node admin/keszit.js'));
  const known = new Set(commits.map(c => c.h)), lost = (snap.git ? snap.git.commits : [{ h: '?' }]).filter(c => !known.has(c.h));
  r.check('admin:pillanatkép:commitok', !lost.length, 'nem létező commit: ' + lost.map(c => c.h).join(', '));
  const L = d.content.levels, sum = k => L.reduce((a, l) => a + l[k], 0);
  r.check('admin:tananyagmutatók', sum('lessons') === D.HANZIFLOW_COURSE.filter(l => l.no > 0).length && sum('cards') === D.HANZIFLOW_VOCAB.length && sum('quiz') === D.HANZIFLOW_COURSE.reduce((a, l) => a + l.quiz.length, 0) && sum('exam') === D.HANZIFLOW_EXAM_ITEMS.length, JSON.stringify(L));

  // nyilvános repó: személyes adat, kulcs vagy jelszó nem kerülhet ide
  const files = ['admin/index.html', 'admin/js/admin.js', 'admin/keszit.js', 'admin/README.md'].concat(fs.readdirSync(path.join(ROOT, 'admin/data')).map(f => 'admin/data/' + f));
  const secret = /[\w.+-]+@[\w-]+\.[a-z]{2,}|AIza[\w-]{20,}|gh[pousr]_\w{20,}|github_pat_\w+|Bearer\s+\w{12,}/i, leak = files.filter(f => secret.test(read(f)));
  r.check('admin:nincs-kulcs-vagy-cím', !leak.length, leak.join(', '));
  const js = read('admin/js/admin.js');
  r.check('admin:nem-ír-tárolót', !/localStorage|sessionStorage|indexedDB|document\.cookie|innerHTML|insertAdjacentHTML|firebase/i.test(js), 'az oldal csak olvashat, és szöveget csak szövegként írhat ki');
  r.check('admin:csak-github', (js.match(/https?:\/\/[\w.-]+/g) || []).every(u => ['https://github.com', 'https://api.github.com', 'http://www.w3.org'].includes(u)) && /connect-src https:\/\/api\.github\.com;/.test(read('admin/index.html')), 'más cím is szerepel');

  // elkülönül a tanulói apptól, és nem kerül ki az élő oldalra
  const app = ['index.html', 'sw.js', 'manifest.webmanifest'].concat(...['js', 'pages', 'css'].map(function walk(x) { return fs.readdirSync(path.join(ROOT, x), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(x + '/' + e.name) : [x + '/' + e.name]); }));
  const links = app.filter(f => /admin\//.test(read(f)));
  r.check('admin:az-app-nem-hivatkozik-rá', !links.length, links.join(', '));
  const out = read('_config.yml').split('\n').filter(l => /^ {2}- /.test(l)).map(l => l.slice(4).trim()), dirs = git('ls-files').split('\n').concat('admin/x').filter(f => f.includes('/')).map(f => f.split('/')[0]);
  const APP = ['css', 'img', 'js', 'pages'], need = [...new Set(dirs)].filter(x => !x.startsWith('.') && !APP.includes(x));
  r.check('admin:kizárva-az-élő-oldalról', need.every(x => out.includes(x)) && !APP.some(x => out.includes(x)), 'a _config.yml exclude listája: ' + out.join(', ') + '; kellene: ' + need.join(', '));

  // a színek az app tokenjeinek másolatai: ha ott változnak, itt is kell
  const tokens = (css, from) => Object.fromEntries([...css.slice(css.indexOf(from)).split('}')[0].matchAll(/(--[\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(m => [m[1], m[2]]));
  const A = read('css/style.css'), B = read('admin/css/admin.css'), diff = [];
  [[tokens(A, ':root {'), tokens(B, ':root {')], [tokens(A, 'html.theme-ink {'), tokens(B.slice(B.indexOf('prefers-color-scheme')), ':root {')]].forEach(([a, b]) => Object.keys(b).forEach(k => { if (a[k] && a[k] !== b[k]) diff.push(`${k}: ${a[k]} ≠ ${b[k]}`); }));
  r.check('admin:színek', !diff.length, diff.join(', '));

  const one = single();
  r.check('admin:egyfájlos-változat', !/<script src=|<link rel="stylesheet" href="css/.test(one) && one.includes('window.HF_ADMIN = {') && one.includes('--card-bg'), 'külső fájlra hivatkozik');
  r.check('admin:hibajegyzék', csv(read('lektoralas/hibajegyzek.csv')).length === d.errata.total + 1 && d.errata.open.every(e => e.no && e.was && e.want), 'a hibajegyzék beolvasása hibás');
};
Object.assign(module.exports, { problems, history });
