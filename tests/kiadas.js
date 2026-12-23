#!/usr/bin/env node
// Kiadás előtti ellenőrzés: ha az app fájljai eltérnek a kiadott változattól, az sw.js CACHE_VERSION-jének is el kell térnie,
// különben a telepített app offline-tára a régi marad. Használat: node tests/kiadas.js [origin/main]
const { execFileSync } = require('child_process');
const { read, ROOT } = require('./lib/load');
const base = process.argv[2] || 'origin/main', git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 26 }).toString();
const version = s => (/CACHE_VERSION = CACHE_PREFIX \+ '([^']+)'/.exec(s) || [])[1];
const changed = git('diff', '--name-only', base, '--', 'index.html', 'pages', 'css', 'js', 'img', 'sw.js', 'manifest.webmanifest').trim().split('\n').filter(Boolean);
const now = version(read('sw.js')), was = version(git('show', base + ':sw.js'));
if (!now || !was) { console.error('Nem olvasható ki a CACHE_VERSION.'); process.exit(2); }
if (changed.length && now === was) { console.error(`${changed.length} app-fájl változott, de a CACHE_VERSION ugyanaz (${now}). Léptesd az sw.js-ben.`); process.exit(1); }
console.log(changed.length ? `Rendben: ${changed.length} fájl változott, a verzió ${was} → ${now}.` : 'Nincs változás a kiadott változathoz képest.');
