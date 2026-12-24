#!/usr/bin/env node
// A HanziFlow tesztváltozata: az app másolata, amely egy KÜLÖN Firebase-projektre mutat. Leírás: tesztkornyezet/README.md
//   node tesztkornyezet/keszit.js      a tesztkornyezet/beallitas.txt alapján a tesztkornyezet/ki/ mappába készít
//   … --regi                           ugyanez a kiadott (main) app-változattal, a git-történetből: a régi és az új lap közös próbájához (docs/szinkron-proba.md, 21. és 26. lépés)
// A repó app-fájljaihoz nem nyúl. Ha az éles projekt azonosítója bárhol megmaradna a másolatban, megáll.
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const table = require('../tests/lib/rule-table');
const ROOT = path.join(__dirname, '..');
const APP = ['index.html', 'manifest.webmanifest', 'sw.js', 'pages', 'css', 'js', 'img'];
const KEYS = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
const BLOCK = /const firebaseConfig = \{[^}]*\};/;

const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const field = (text, key) => (new RegExp(`["']?\\b${key}["']?\\s*:\\s*["']([^"'\\s]+)["']`).exec(text) || [])[1];
const live = () => { const c = BLOCK.exec(read('js/auth.js'))[0]; return { projectId: field(c, 'projectId'), messagingSenderId: field(c, 'messagingSenderId') }; };

// A Firebase-konzolból bemásolt részlet → ellenőrzött beállítás
function parse(text) {
  const c = {}, no = live();
  KEYS.forEach(k => { const v = field(text, k); if (v) c[k] = v; });
  const missing = ['apiKey', 'authDomain', 'projectId', 'appId'].filter(k => !c[k]);
  if (missing.length) throw new Error('Hiányzik a beállításból: ' + missing.join(', '));
  if (!/^[a-z0-9-]+$/.test(c.projectId)) throw new Error('A projectId formája hibás.');
  if (Object.values(c).some(v => v.includes(no.projectId) || v.includes(no.messagingSenderId))) throw new Error(`Ez az ÉLES projekt (${no.projectId}) beállítása. A próbához külön Firebase-projekt kell.`);
  return c;
}

// old: { fájl: szöveg }, a régi app (tests/lib/old-app.js); a képek a mostaniak
function build(config, out, rules, old) {
  const no = live(), now = execFileSync('git', ['-C', ROOT, 'ls-files', '-z', '--', ...APP]).toString().split('\0').filter(Boolean);
  const files = old ? Object.keys(old).concat(now.filter(f => f.startsWith('img/'))) : now;
  fs.rmSync(out, { recursive: true, force: true });
  for (const rel of files) {
    const to = path.join(out, 'app', rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (!/\.(html|js|css|webmanifest)$/.test(rel)) { fs.copyFileSync(path.join(ROOT, rel), to); continue; }
    let s = old ? old[rel] : read(rel);
    if (rel === 'js/auth.js') s = s.replace(BLOCK, () => 'const firebaseConfig = ' + JSON.stringify(config, null, 2) + ';');
    // jól látható jel, hogy ne lehessen összetéveszteni az élő oldallal
    if (rel.endsWith('.html')) s = s.replace('<title>', () => '<title>TESZT · ' + (old ? 'RÉGI · ' : ''));
    if (rel === 'manifest.webmanifest') { const m = JSON.parse(s); m.name = 'TESZT · ' + m.name; m.short_name = 'HF TESZT'; s = JSON.stringify(m, null, 2); }
    if (rel === 'css/style.css') s += '\n/* csak a tesztváltozatban */\nbody::after { content: "TESZT' + (old ? ' · RÉGI' : '') + '"; position: fixed; top: 0; left: 50%; z-index: 9999; transform: translateX(-50%); padding: 1px 10px; border-radius: 0 0 8px 8px; background: #D63B22; color: #FFFFFF; font-size: 12px; font-weight: 700; pointer-events: none; }\n';
    if (s.includes(no.projectId) || s.includes(no.messagingSenderId)) throw new Error('Az éles projekt azonosítója megmaradt: ' + rel);
    fs.writeFileSync(to, s);
  }
  const json = (name, v) => fs.writeFileSync(path.join(out, name), JSON.stringify(v, null, 2) + '\n');
  json('firebase.json', {
    hosting: { public: 'app', headers: [{ source: '**', headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] },
    firestore: { rules: 'firestore.rules' },
  });
  json('.firebaserc', { projects: { default: config.projectId } });
  // a teljes éles szabálykészlet másolata, ha megvan (README: „A szabályok"); hibás készlettel nem készül feltöltés
  const full = rules || path.join(__dirname, 'szabalyok-teljes.rules'), from = fs.existsSync(full) ? full : path.join(__dirname, 'firestore.rules');
  const bad = table(fs.readFileSync(from, 'utf8')).filter(r => r.got !== r.want);
  if (bad.length) throw new Error(`A szabálykészlet ${bad.length} ponton eltér a tervtől (részletek: node tests/szabalyok.js ${path.relative(process.cwd(), from)}). Az első: ${bad[0].name}`);
  fs.copyFileSync(from, path.join(out, 'firestore.rules'));
  return files.length;
}

module.exports = { parse, build, live };

if (require.main === module) {
  const src = path.join(__dirname, 'beallitas.txt'), out = path.join(__dirname, 'ki');
  try {
    if (!fs.existsSync(src)) throw new Error('Nincs meg a tesztkornyezet/beallitas.txt. Másold bele a tesztprojekt firebaseConfig részletét (README, 1. lépés).');
    const c = parse(fs.readFileSync(src, 'utf8')), old = process.argv.includes('--regi') && require('../tests/lib/old-app')(), n = build(c, out, null, old), full = fs.existsSync(path.join(__dirname, 'szabalyok-teljes.rules'));
    console.log(`Kész${old ? ' (a RÉGI, kiadott változat)' : ''}: ${n} fájl, projekt: ${c.projectId}\nSzabályok: ${full ? 'a teljes éles készlet másolata (szabalyok-teljes.rules)' : '🔴 csak a HanziFlow blokkja; a teljes éles készlet próbájához: README, „A szabályok”'}\nKövetkezik:\n  cd tesztkornyezet/ki\n  npx firebase-tools deploy --only hosting,firestore:rules\nCím a feltöltés után: https://${c.projectId}.web.app`);
  } catch (e) { console.error('Megállt: ' + e.message); process.exit(1); }
}
