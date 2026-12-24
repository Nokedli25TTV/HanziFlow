#!/usr/bin/env node
// A fejlesztői központ pillanatképe: a négy kézi nyilvántartásból (data/*.json), a git-történetből és a repó adataiból.
//   node admin/keszit.js                  a pillanatkép újraírása (data/pillanatkep.js), hálózat nélkül
//   node admin/keszit.js --github         a GitHub Actions legutóbbi futásait is lekéri (gh paranccsal vagy nyilvános lekéréssel)
//   node admin/keszit.js --egyben=<fájl>  utána egyetlen, önállóan megnyitható HTML-fájl is készül
// Csak olvas az app fájljaiból; a tanulói adatokhoz és a Firebase-hez nem fér hozzá, kulcsot nem használ.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { ROOT, read, loadData } = require('../tests/lib/load');
const OUT = 'admin/data/pillanatkep.js', REPO = 'Nokedli25TTV/HanziFlow', DEV = ['admin/'];
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 27, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const json = name => JSON.parse(read(`admin/data/${name}.json`));

// a napok a magyar idő szerint értendők, bármilyen időzónájú gépen fut a készítő
const zone = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
const local = iso => { const [d, t] = zone.format(new Date(iso)).split(' '); return { d, t }; };

function sources() {
  const releases = json('releases');
  return { stages: json('roadmap').stages, tasks: json('tasks').tasks, days: json('worklog').days, releases };
}

function csv(text) {                              // pontosvesszővel tagolt, idézőjeles CSV (lektoralas/hibajegyzek.csv)
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ';' || c === '\n') { rows[rows.length - 1].push(cell); cell = ''; if (c === '\n') rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  if (cell || rows[rows.length - 1].length) rows[rows.length - 1].push(cell);
  return rows.filter(r => r.length > 1);
}
function errata() {
  const [head, ...rows] = csv(read('lektoralas/hibajegyzek.csv').replace(/^\uFEFF/, '')), col = n => head.indexOf(n);
  const open = rows.filter(r => !r[col('javító commit')]);
  return { total: rows.length, open: open.map(r => ({ no: r[col('sorszám')], where: r[col('lecke')], was: r[col('eredeti szöveg')], want: r[col('javasolt javítás')], why: r[col('indoklás')] })) };
}

const sum = (list, f) => list.reduce((n, x) => n + f(x), 0);
function content(D) {
  const V = D.HANZIFLOW_VOCAB, level = l => Number(/^HSK (\d)/.exec(l.kicker || '')?.[1] || 1);          // az előkészítő (l0) szavai a HSK 1-nél állnak
  const levels = [1, 2, 3, 4, 5, 6].map(n => {
    const all = D.HANZIFLOW_COURSE.filter(l => level(l) === n), nos = new Set(all.map(l => l.no));
    return { level: n, lessons: all.filter(l => l.no > 0).length, points: sum(all, l => (l.points || []).length), cards: V.filter(w => nos.has(w[3][0])).length,
      quiz: sum(all, l => l.quiz.length), exam: D.HANZIFLOW_EXAM_ITEMS.filter(x => x.lv === n).length };
  });
  return { levels, words: new Set(V.map(w => w[0])).size, cards: V.length, sentences: D.HANZIFLOW_VOCAB_SENTENCES.length,
    withSentence: D.HANZIFLOW_VOCAB_EXAMPLES.filter(i => i >= 0).length, tests: D.HANZIFLOW_TESTS.length, measures: D.HANZIFLOW_MEASURES.length };
}

const cacheVersion = s => (/CACHE_VERSION = CACHE_PREFIX \+ '([^']+)'/.exec(s) || [])[1] || null;
function history(releases) {
  const { base } = releases.next, main = 'origin/' + base;
  const released = new Set(git('rev-list', main).trim().split('\n'));
  const commits = git('log', '--no-merges', '--name-only', '--format=%x01%H%x02%aI%x02%s').split('\x01').slice(1).map(block => {
    const [head, ...files] = block.trim().split('\n'), [sha, iso, subject] = head.split('\x02'), { d, t } = local(iso), list = files.filter(Boolean);
    const c = { h: sha.slice(0, 7), d, t, s: subject, n: list.length };
    if (released.has(sha)) c.live = 1;
    if (list.length && list.every(f => DEV.some(p => f.startsWith(p)))) c.own = 1;            // csak ezt az oldalt érinti
    return c;
  });
  const [behind, ahead] = git('rev-list', '--left-right', '--count', main + '...HEAD').trim().split('\t').map(Number);
  const appFiles = git('diff', '--name-only', main, '--', 'index.html', 'pages', 'css', 'js', 'img', 'sw.js', 'manifest.webmanifest').trim().split('\n').filter(Boolean).length;
  return { head: git('rev-parse', 'HEAD').trim(), headAt: git('log', '-1', '--format=%cI').trim(), base: git('rev-parse', main).trim(), ahead, behind, appFiles, commits,
    cache: { base: cacheVersion(git('show', main + ':sw.js')), branch: cacheVersion(read('sw.js')) } };
}

// GitHub Actions: csak kérésre; egyébként az előző pillanatkép adata marad, a saját időpontjával
function github(branch) {
  const api = p => {
    try { return JSON.parse(execFileSync('gh', ['api', `repos/${REPO}/${p}`], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] })); }
    catch (e) { return JSON.parse(execFileSync('curl', ['-sSf', '-A', 'hanziflow-admin', `https://api.github.com/repos/${REPO}/${p}`], { maxBuffer: 1 << 26 })); }
  };
  const runs = api(`actions/runs?per_page=50&branch=${encodeURIComponent(branch)}`).workflow_runs.filter(r => r.name === 'Tesztek').map(shapeRun);
  if (runs[0]) runs[0].jobs = api(`actions/runs/${runs[0].id}/jobs`).jobs.map(shapeJob);
  return { at: new Date().toISOString(), runs };
}
const shapeRun = r => Object.assign({ id: r.id, h: r.head_sha.slice(0, 7), state: r.status === 'completed' ? r.conclusion : 'running', sec: Math.round((new Date(r.updated_at) - new Date(r.run_started_at)) / 1000) }, local(r.created_at));
const shapeJob = j => ({ name: j.name, state: j.status === 'completed' ? j.conclusion : 'running' });

// az utolsó TELJES helyi tesztfutás; a részleges jelentés nem írja felül
function testReport(old) {
  let rep; try { rep = JSON.parse(read('tests/report/report.json')); } catch (e) { return old; }
  if (!rep.meta.scope.startsWith('teljes')) return old;
  return { date: rep.meta.date, commit: rep.meta.commit, seconds: rep.meta.seconds, notCovered: rep.meta.notCovered,
    suites: Object.entries(rep.suites).map(([name, s]) => ({ name, checks: s.checks, known: s.known.length, failed: s.failed.length })) };
}

function previous() { try { const w = {}; new Function('window', read(OUT))(w); return w.HF_ADMIN || {}; } catch (e) { return {}; } }
const derived = () => Object.assign(sources(), { content: content(loadData()), errata: errata() });   // ami a repóból egyértelműen következik (a teszt ezt veti össze)
function build(opt) {
  const old = previous(), d = derived();
  return Object.assign({ made: new Date().toISOString(), repo: REPO }, d, { git: history(d.releases), ci: opt.github ? github(d.releases.next.branch) : old.ci || null, tests: testReport(old.tests) || null });
}
// legfelső szintenként új sor, a listákban tételenként egy sor: a git-különbség így olvasható marad
const line = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
const render = s => '// Készül: node admin/keszit.js — kézzel ne szerkeszd.\nwindow.HF_ADMIN = {\n' + Object.entries(s).map(([k, v]) => `"${k}": ` +
  (k === 'git' ? line(Object.assign({}, v, { commits: 0 })).replace('"commits":0', () => '"commits":[\n' + v.commits.map(line).join(',\n') + ']')
    : Array.isArray(v) ? '[\n' + v.map(line).join(',\n') + ']' : line(v))).join(',\n') + '\n};\n';

function single() {                                // minden egy fájlban: telefonon vagy más gépen is megnyitható
  return read('admin/index.html')
    .replace(/<link rel="stylesheet" href="css\/admin\.css"[^>]*>/, () => '<style>\n' + read('admin/css/admin.css') + '</style>')
    .replace(/<script src="([^"]+)"[^>]*><\/script>/g, (m, f) => '<script>\n' + read('admin/' + f).replace(/<\/script/gi, '<\\/script') + '</script>');
}

module.exports = { derived, previous, render, single, csv, OUT, DEV };
if (require.main === module) {
  if (git('rev-parse', '--is-shallow-repository').trim() === 'true') { console.error('Ez csonka klón: a napló hiányos lenne. Előbb: git fetch --unshallow'); process.exit(2); }
  const s = build({ github: process.argv.includes('--github') });
  fs.writeFileSync(path.join(ROOT, OUT), render(s));
  const logged = new Set(s.days.flatMap(d => d.entries.flatMap(e => e.commits || []))), missing = s.git.commits.filter(c => !c.own && !logged.has(c.h));
  console.log(`${s.git.commits.length} commit, ${s.tasks.length} feladat, ${s.days.length} munkanap → ${OUT}`);
  if (missing.length) console.log('Még nincs a naplóban: ' + missing.map(c => `${c.h} ${c.s}`).join(' · '));
  const one = process.argv.find(a => a.startsWith('--egyben='));
  if (one) { fs.writeFileSync(path.resolve(one.slice(9)), single()); console.log('Egyfájlos változat: ' + path.resolve(one.slice(9))); }
}
