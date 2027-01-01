#!/usr/bin/env node
// A gyorstár valódi GitHub Pages-próbájának készítője (feladat: L-14; leírás: kiadas/gyorstar/README.md).
//   node kiadas/gyorstar/keszit.js <új mappa>
// Egy távoli nélküli git-mappát készít egy KÜLÖN, eldobható tesztrepóhoz. Nem tölt fel semmit; ehhez a repóhoz, a main-hez és az élő oldalhoz nem nyúl.
//   regi → uj → vissza   a tesztoldal három állapota egymásra épülő commitként: a main mostani változata, a kiadási ág, és a visszaállítás a main-re
//   meres                a mérő (meres.js) és a GitHub Actions munkafolyamata, külön ágon
// Az app fájljai betűre a valódi változatok, két szándékos kivétellel:
//   1. Emberzár: normál, nem automatizált böngészőben (navigator.webdriver) az app nem indul el; véletlen megnyitás ellen véd, nem biztonsági határ (README.md). A tesztoldal ugyanis az élő appal közös webcímen áll (nokedli25ttv.github.io), így egy
//      sima megnyitás a látogató VALÓDI haladásához és offline tárához férne hozzá.
//   2. Az auth.js-ben használhatatlan Firebase-beállítás áll: az éles projekt azonosítója sehol nem maradhat a másolatban.
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), MAIN = 'a4a368942f680782362a14f30af6ee1a899a1399', RELEASE = 'e9421e470e3a8eacffd910743adce902ebba6133';      // a kiadási ág fája (fd88e47)
const APP = ['index.html', 'manifest.webmanifest', 'sw.js', 'pages', 'css', 'js', 'img'], CONFIG = /const firebaseConfig = \{[^}]*\};/;
const LOCK = '<script>/* emberzár: kiadas/gyorstar/keszit.js */if(!navigator.webdriver){document.write(\'<title>Gépi próba</title><p style="max-width:34em;margin:20vh auto;padding:0 24px;font:18px/1.6 system-ui,sans-serif">'
  + 'Ez egy gépi próbaoldal, nem a HanziFlow. Itt semmi nem fut, és a böngésződben tárolt adatokhoz semmi nem nyúl.</p><plaintext hidden>\');}</script><meta name="robots" content="noindex">';
const NOBASE = 'const firebaseConfig = { apiKey: "proba", authDomain: "proba.invalid", projectId: "proba-nincs-ilyen", appId: "proba" };';

const run = (cwd, cmd, ...a) => execFileSync(cmd, a, { cwd, maxBuffer: 1 << 27, stdio: ['ignore', 'pipe', 'pipe'], env: Object.assign({}, process.env, { GIT_AUTHOR_DATE: '2026-12-27T00:00:00Z', GIT_COMMITTER_DATE: '2026-12-27T00:00:00Z' }) });
const swap = (s, from, to, where) => { const n = s.split(from).length - 1; if (n !== 1) throw new Error(`${where}: ${n} helyre illik egy helyett`); return s.replace(from, () => to); };

// egy állapot fájljai: { út: Buffer } a megadott repóból és commitból
function tree(repo, rev) {
  const o = {};
  run(repo, 'git', 'ls-tree', '-r', '-z', '--name-only', rev, '--', ...APP).toString().split('\0').filter(Boolean).forEach(f => { o[f] = run(repo, 'git', 'show', `${rev}:${f}`); });
  return o;
}
function prepare(files) {
  const o = {};
  for (const f in files) {
    let s = files[f];
    if (f.endsWith('.html')) { const t = s.toString(); if ((t.match(/<head>/g) || []).length !== 1) throw new Error(f + ': nem egy <head> van benne'); s = Buffer.from(t.replace('<head>', () => '<head>\n  ' + LOCK)); }
    if (f === 'js/auth.js') { const t = s.toString(), m = t.match(new RegExp(CONFIG, 'g')) || []; if (m.length !== 1) throw new Error('auth.js: nem egy Firebase-beállítás van benne'); s = Buffer.from(t.replace(CONFIG, () => NOBASE)); }
    o[f] = s;
  }
  return o;
}
// az éles projekt azonosítói (a mostani auth.js-ből) egyetlen fájlban sem maradhatnak
function live() {
  const c = CONFIG.exec(fs.readFileSync(path.join(ROOT, 'js/auth.js'), 'utf8'))[0], f = k => new RegExp(k + '\\s*:\\s*"([^"]+)"').exec(c)[1];
  return ['apiKey', 'projectId', 'messagingSenderId', 'appId', 'measurementId'].map(f);
}
function states() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-gyorstar-')), built = path.join(tmp, 'kiadas');
  try {
    run(ROOT, process.execPath, path.join(ROOT, 'kiadas/arculat.js'), built);
    const got = run(built, 'git', 'rev-parse', 'HEAD^{tree}').toString().trim();
    if (got !== RELEASE) throw new Error('a recept nem a feltöltött kiadási fát adta: ' + got);
    const source = { regi: tree(ROOT, MAIN), uj: tree(built, 'HEAD') }, out = { regi: prepare(source.regi), uj: prepare(source.uj) };
    out.vissza = Object.assign({}, out.regi, { 'sw.js': Buffer.from(swap(out.regi['sw.js'].toString(), "'v57-2026-10-19-hsk6-l97-98'", "'v66-proba-vissza'", 'sw.js')) });      // ahogy a terv írja: vissza a régire, de új verziószámmal
    const ids = live();
    for (const k in out) for (const f in out[k]) { const s = out[k][f].toString('latin1'), bad = ids.find(x => s.includes(x)); if (bad) throw new Error(`az éles Firebase-projekt azonosítója megmaradt: ${k}/${f}`); }
    return { source, out };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
// a mért fájlok lenyomata állapotonként: a mérő ebből tudja, melyik változatot adta a kiszolgáló
const prints = out => Object.fromEntries(Object.keys(out).map(k => [k, Object.fromEntries(Object.keys(out[k]).map(f => [f, crypto.createHash('sha256').update(out[k][f]).digest('hex')]))]));
module.exports = { states, prints, LOCK };

if (require.main === module) {
  const dir = process.argv[2] && path.resolve(process.argv[2]);
  if (!dir || fs.existsSync(dir) || dir.startsWith(ROOT + path.sep)) { console.error('Használat: node kiadas/gyorstar/keszit.js <még nem létező mappa a repón kívül>'); process.exit(2); }
  const { out } = states(), git = (...a) => run(dir, 'git', '-c', 'user.name=HanziFlow proba', '-c', 'user.email=noreply@anthropic.com', '-c', 'commit.gpgsign=false', ...a).toString().trim();
  const fill = files => { fs.readdirSync(dir).filter(f => f !== '.git').forEach(f => fs.rmSync(path.join(dir, f), { recursive: true })); for (const f in files) { const to = path.join(dir, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, files[f]); } };
  const save = (branch, files, msg) => { fill(files); git('add', '-A'); git('commit', '-q', '-m', msg); if (git('symbolic-ref', '--short', 'HEAD') !== branch) git('branch', branch); return `${branch.padEnd(7)} ${git('rev-parse', 'HEAD')}  fa ${git('rev-parse', 'HEAD^{tree}')}`; };
  fs.mkdirSync(dir, { recursive: true }); git('init', '-q', '-b', 'oldal');
  const lines = [save('regi', out.regi, 'Gyorstár-próba 1: a main mostani változata'), save('uj', out.uj, 'Gyorstár-próba 2: a kiadási ág (fa e9421e47)'), save('vissza', out.vissza, 'Gyorstár-próba 3: visszaállítás a main-re, új verziószámmal')];
  const own = f => fs.readFileSync(path.join(__dirname, f));
  git('checkout', '-q', '--orphan', 'meres'); lines.push(save('meres', { 'meres.js': own('meres.js'), 'README.md': own('README.md'), 'lenyomat.json': Buffer.from(JSON.stringify(prints(out), null, 1) + '\n'), 'mentes.json': fs.readFileSync(path.join(ROOT, 'tests/fixtures/regi-mentes.json')), 'package.json': Buffer.from('{ "private": true, "dependencies": { "playwright": "1.63.0" } }\n'), '.github/workflows/meres.yml': own('futas.yml') }, 'Gyorstár-próba: a mérő'));
  git('branch', '-q', '-D', 'oldal');
  if (git('remote')) throw new Error('a próbamappának nem lehet távoli tára');
  console.log(lines.join('\n') + `\nKész: ${dir} (távoli nélkül, feltöltve nincs semmi). A következő lépések: kiadas/gyorstar/README.md`);
}
