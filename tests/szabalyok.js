#!/usr/bin/env node
// A teljes Firestore-szabálykészlet előzetes ellenőrzése: node tests/szabalyok.js [fájl]
// Fájl nélkül a repó tesztszabálya. Az éles készlethez: Firebase-konzol → Firestore → Rules, a TELJES szöveget egy fájlba másolva, a HanziFlow-blokkal kiegészítve.
// Csak olvas, hálózatot nem használ. A Google saját kiértékelőjét nem helyettesíti: a tesztprojektben ugyanezt valódi fiókokkal is végig kell próbálni.
const fs = require('fs'), path = require('path'), table = require('./lib/rule-table');
const file = process.argv[2] || path.join(__dirname, '../tesztkornyezet/firestore.rules');
let rows;
try { rows = table(fs.readFileSync(file, 'utf8')); } catch (e) { console.error('Nem ellenőrizhető: ' + e.message); process.exit(2); }
const bad = rows.filter(r => r.got !== r.want);
bad.forEach(r => console.log(`HIBA  ${r.name}: ${r.got ? 'engedélyezve, pedig tilos' : 'elutasítva, pedig kell'}`));
console.log(`${rows.length} művelet, ${bad.length} eltérés: ${file}`);
if (bad.some(r => r.got)) console.log('Tilos művelet megy át: valószínűleg egy másik, tágabb szabály engedi (a szabályok összeadódnak). Azt kell szűkíteni.');
process.exit(bad.length ? 1 : 0);
