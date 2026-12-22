// Eredménygyűjtő és tesztjelentés.
//   check(id, ok, részlet)       egy állítás; az id állandó, erre hivatkozik a known.js
//   feature(csoport, név, szint) egy funkció TÉNYLEGESEN elért szintje — csak sikeres ellenőrzés után hívható
const KNOWN = require('../known');
const LEVELS = {
  loaded:   'csak betöltve',      // az oldal megnyílt, nincs JS-hiba, nyers jelölés vagy túllógás
  started:  'elindítva',          // a kör vagy a beállítás elindult, válasz nem ment be
  verified: 'ellenőrizve'         // válaszok bementek, és az eredmény egyezett az adatokból számolt elvárással
};
const ORDER = ['loaded', 'started', 'verified'];

function createReport(known) {
  known = known || KNOWN;
  const suites = {}, features = {}, notes = [], usedKnown = new Set();
  const suite = name => suites[name] = suites[name] || { checks: 0, failed: [], known: [] };

  function scope(suiteName) {
    const s = suite(suiteName);
    return {
      check(id, ok, detail) {
        s.checks++;
        if (ok) return true;
        const k = known.find(x => x.id === id);
        if (k) { usedKnown.add(k.id); s.known.push({ id, reason: k.reason }); return true; }
        s.failed.push({ id, detail: detail === undefined ? '' : String(detail).slice(0, 400) });
        return false;
      },
      feature(group, name, level) {
        const g = features[group] = features[group] || {};
        if (g[name] === 'failed') return;
        if (level === 'failed' || !g[name] || ORDER.indexOf(level) > ORDER.indexOf(g[name])) g[name] = level;
      },
      count(n) { s.checks += n; },             // az oldalon belül elvégzett, egy check-be összevont állítások száma
      note(text) { if (notes.indexOf(text) < 0) notes.push(text); }
    };
  }
  const failures = () => Object.keys(suites).flatMap(n => suites[n].failed.map(f => Object.assign({ suite: n }, f)));
  return { scope, suites, features, notes, failures,
           unusedKnown: () => known.filter(k => !usedKnown.has(k.id)) };
}

const short = (list, n) => list.length > n ? list.slice(0, n).join(', ') + ` … (+${list.length - n})` : list.join(', ');

function render(rep, meta) {
  const L = [];
  const fails = rep.failures();
  L.push('# HanziFlow — tesztjelentés', '');
  L.push(`- Futás: ${meta.date} · ${meta.seconds} mp · commit: ${meta.commit}`);
  L.push(`- Kör: ${meta.scope}`);
  L.push(`- **Eredmény: ${fails.length ? fails.length + ' hiba' : 'nincs hiba'}**`, '');

  L.push('## 1. Állítások csomagonként', '', '| Csomag | Állítás | Hiba | Ismert eltérés |', '|---|---:|---:|---:|');
  Object.keys(rep.suites).forEach(n => { const s = rep.suites[n]; L.push(`| ${n} | ${s.checks} | ${s.failed.length} | ${s.known.length} |`); });
  L.push('');

  const groups = Object.keys(rep.features);
  if (groups.length) {
    L.push('## 2. Mit ellenőriztünk ténylegesen a böngészőben?', '');
    L.push('- **ellenőrizve**: válaszok mentek be, és az eredmény egyezett az adatokból számolt elvárással');
    L.push('- **elindítva**: a kör vagy a beállítás elindult, de az értékelését nem vizsgáltuk');
    L.push('- **csak betöltve**: az oldal hiba nélkül megnyílt, a működését nem vizsgáltuk', '');
    L.push('| Funkció | Ellenőrizve | Elindítva | Csak betöltve | Hibás |', '|---|---:|---:|---:|---:|');
    const count = (g, l) => Object.values(rep.features[g]).filter(x => x === l).length;
    groups.forEach(g => L.push(`| ${g} | ${count(g, 'verified')} | ${count(g, 'started')} | ${count(g, 'loaded')} | ${count(g, 'failed')} |`));
    L.push('');
    ['started', 'loaded'].forEach(lv => {
      const rows = groups.map(g => [g, Object.keys(rep.features[g]).filter(n => rep.features[g][n] === lv)]).filter(r => r[1].length);
      if (rows.length) { L.push(`**${LEVELS[lv][0].toUpperCase() + LEVELS[lv].slice(1)} — az értékelés nem igazolt:**`, ''); rows.forEach(r => L.push(`- ${r[0]}: ${short(r[1], 12)}`)); L.push(''); }
    });
  }
  L.push('## 3. Amit ez a futás NEM igazol', '');
  rep.notes.concat(meta.notCovered).forEach(n => L.push('- ' + n));
  L.push('');
  if (fails.length) { L.push('## Hibák', ''); fails.forEach(f => L.push(`- \`${f.id}\` (${f.suite}) ${f.detail}`)); L.push(''); }
  const kn = Object.values(rep.suites).flatMap(s => s.known);
  if (kn.length) { L.push('## Ismert, elfogadott eltérések (tests/known.js)', ''); kn.forEach(k => L.push(`- \`${k.id}\`: ${k.reason}`)); L.push(''); }
  return L.join('\n');
}
module.exports = { createReport, render, LEVELS };
