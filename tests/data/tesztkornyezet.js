// A tesztváltozat készítője (tesztkornyezet/): az éles Firebase-projektre soha nem mutathat, és az app fájljait nem módosíthatja.
const fs = require('fs'), os = require('os'), path = require('path');
const { ROOT } = require('../lib/load');
const { parse, build, live } = require('../../tesztkornyezet/keszit');
module.exports = function (D, P, r) {
  const no = live(), fails = text => { try { parse(text); return ''; } catch (e) { return e.message; } };
  const conf = (id, sender) => `const firebaseConfig = {\n  apiKey: "proba-kulcs",\n  authDomain: "${id}.firebaseapp.com",\n  projectId: "${id}",\n  messagingSenderId: '${sender}',\n  appId: "1:${sender}:web:abc"\n};`;
  r.check('tesztkörnyezet:éles-projekt', !!no.projectId && fails(conf(no.projectId, '1')).includes('ÉLES'), 'az éles projekt beállítását elfogadja');
  r.check('tesztkörnyezet:éles-küldő', fails(conf('hf-proba', no.messagingSenderId)).includes('ÉLES'), 'az éles projekt számát elfogadja');
  r.check('tesztkörnyezet:hiányos', fails('projectId: "hf-proba"').startsWith('Hiányzik'), 'hiányos beállítást elfogad');

  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-teszt-')), before = fs.readFileSync(path.join(ROOT, 'js/auth.js'), 'utf8');
  try {
    build(parse(conf('hf-proba', '12345')), out);
    const get = rel => fs.readFileSync(path.join(out, rel), 'utf8');
    const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
    const all = walk(out), bad = all.filter(f => fs.readFileSync(f).includes(no.projectId));
    r.check('tesztkörnyezet:nincs-éles-azonosító', !bad.length, bad.join(', '));
    r.check('tesztkörnyezet:beállítás', get('app/js/auth.js').includes('"projectId": "hf-proba"') && JSON.parse(get('.firebaserc')).projects.default === 'hf-proba', 'nem a tesztprojekt áll benne');
    const shell = /const APP_SHELL = \[([\s\S]*?)\];/.exec(get('app/sw.js'))[1].match(/'[^']+'/g).map(x => x.slice(1, -1)).filter(x => !x.endsWith('/'));
    const missing = shell.filter(x => !fs.existsSync(path.join(out, 'app', x)));
    r.check('tesztkörnyezet:teljes', shell.length > 20 && !missing.length, missing.join(', '));
    r.check('tesztkörnyezet:jelölve', get('app/index.html').includes('<title>TESZT') && JSON.parse(get('app/manifest.webmanifest')).short_name === 'HF TESZT', 'nem különböztethető meg az élő oldaltól');
    const extra = fs.readdirSync(path.join(out, 'app')).filter(x => !['index.html', 'manifest.webmanifest', 'sw.js', 'pages', 'css', 'js', 'img'].includes(x));
    r.check('tesztkörnyezet:csak-az-app', !extra.length, extra.join(', '));
    // a teljes éles szabálykészlet másolata kerül át, de csak ha megfelel; hibás készlettel a készítő megáll
    const mine = out + '.rules', rules = fs.readFileSync(path.join(ROOT, 'tesztkornyezet/firestore.rules'), 'utf8'), end = rules.lastIndexOf('  }\n}');
    const attempt = block => { fs.writeFileSync(mine, rules.slice(0, end) + block + rules.slice(end)); try { build(parse(conf('hf-proba', '12345')), out, mine); return ''; } catch (e) { return e.message; } };
    r.check('tesztkörnyezet:teljes-szabálykészlet', attempt('    match /users/{uid} { allow read, write: if request.auth.uid == uid; }\n') === '' && get('firestore.rules').includes('match /users/{uid} {'), 'nem a megadott készlet került át');
    r.check('tesztkörnyezet:tág-szabálynál-megáll', attempt('    match /users/{uid}/{doc=**} { allow read, write: if request.auth.uid == uid; }\n').includes('eltér a tervtől'), 'a túl tág készletet is feltöltené');
    // --regi: a kiadott változat ugyanarra a címre, a régi és az új lap közös próbájához
    build(parse(conf('hf-proba', '12345')), out, null, require('../lib/old-app')());
    const lost = /const APP_SHELL = \[([\s\S]*?)\];/.exec(get('app/sw.js'))[1].match(/'[^']+'/g).map(x => x.slice(1, -1)).filter(x => !x.endsWith('/') && !fs.existsSync(path.join(out, 'app', x)));
    r.check('tesztkörnyezet:régi-változat', !lost.length && !get('app/js/sync.js').includes('hanziflow_sync_epoch') && get('app/index.html').includes('<title>TESZT · RÉGI') && get('app/js/auth.js').includes('"projectId": "hf-proba"')
      && !walk(out).some(f => fs.readFileSync(f).includes(no.projectId)), 'hiányzik: ' + lost.join(', ') + ' (vagy nem a régi változat, vagy az éles projektre mutat)');
    r.check('tesztkörnyezet:eredeti-érintetlen', fs.readFileSync(path.join(ROOT, 'js/auth.js'), 'utf8') === before, 'a készítő módosította az app fájlját');
  } finally { fs.rmSync(out, { recursive: true, force: true }); fs.rmSync(out + '.rules', { force: true }); }
};
