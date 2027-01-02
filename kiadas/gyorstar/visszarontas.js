#!/usr/bin/env node
// A próba próbája: node kiadas/gyorstar/visszarontas.js   (kb. két perc; egy része: … visszarontas.js mérő | igmp | megfigyelő; a mérő és az igmp részhez a typescript csomag is kell)
// 1. mérő: a meres.js hálózati részének (sockets, names, network és segédeik) minden feltételét gépileg, válogatás nélkül elrontjuk, és megnézzük, hogy a proba.js jelzi-e. Ugyanazt a friss böngészőfelvételt értékeli ki minden elrontott mérő.
//    A viszonyítási alap a c64895d állapota (visszarontas-alap.json): 305 elrontásból 234-et jelzett; 12 bizonyítottan hiányzó próba volt, 59 pedig bizonytalan: ezeknél senki nem igazolta, hogy az elrontott feltétel számít-e.
//    A bizonytalan eset itt sem lesz megoldott attól, hogy a többi zöld: külön, tételesen áll a jelentésben, és csak az kerül ki közülük, amelyiket már egy próba jelzi.
// 2. igmp: az igmp.js (az egyetlen megengedett csomag szabálya) minden feltétele ugyanígy elrontva; itt nincs bizonytalan eset, mindegyiket jeleznie kell valamelyik szerkesztett csomagnak.
// 3. megfigyelő: az utanzat.c minden elfogott függvényét egyenként kivesszük, és a megfigyelo-proba.c-nek ezt észre kell vennie.
// Hiba (piros kilépés): ha egy korábban jelzett elrontást, a 12 eset valamelyikét, az igmp.js egy elrontását vagy egy kivett függvényt a próba nem jelez, vagy ha a 12 eset valamelyikét nem a neki szánt próba fogja meg.
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process'), { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const { compile, build, enter, inside, prove } = require('./nevter'), METER = path.join(__dirname, 'meres.js'), PARTS = /^(seq|of|dep|hostOf|nameOf|sockets|names|network)$/, ADDS = /^(add|bad\.add|used\.add|paired\.add|made\.set|found\.set|servers\.add)$/, RULES = path.join(__dirname, 'igmp.js');

// minden elrontás a program szerkezetéből: és/vagy egyik oldala, összehasonlítás megfordítva és a határán, feltételes kifejezés egyik ága, jegyzés kihagyva, every ↔ some, tagadás elhagyva → [{ n, a, b, to, hol, mi }]
function mutants(src, parts = PARTS, adds = ADDS) {
  let ts; try { ts = require('typescript'); } catch (e) { throw new Error('a mérő visszarontásához a typescript csomag kell (npm i -g typescript, és NODE_PATH=$(npm root -g))'); }
  const sf = ts.createSourceFile('meres.js', src, 99, true), K = ts.SyntaxKind, all = [], T = n => n.getText(sf), line = n => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, add = (n, to, mi, fn) => all.push({ n: all.length + 1, a: n.getStart(sf), b: n.getEnd(), to, hol: `${fn}:${line(n)}`, mi: mi.replace(/\s+/g, ' ') });
  const walk = (n, fn) => {
    const op = ts.isBinaryExpression(n) && n.operatorToken.kind, and = op === K.AmpersandAmpersandToken;
    if (and || op === K.BarBarToken) { const o = and ? '&&' : '||'; add(n, `(${T(n.left)})`, `${o} jobb oldala ki: ${T(n.right)}`, fn); add(n, `(${T(n.right)})`, `${o} bal oldala ki: ${T(n.left)}`, fn); }
    const flip = { [K.EqualsEqualsEqualsToken]: '!==', [K.ExclamationEqualsEqualsToken]: '===', [K.LessThanToken]: '>=', [K.GreaterThanToken]: '<=', [K.GreaterThanEqualsToken]: '<' }[op], edge = { [K.LessThanToken]: '<=', [K.GreaterThanToken]: '>=', [K.GreaterThanEqualsToken]: '>' }[op];
    if (flip) add(n, `${T(n.left)} ${flip} ${T(n.right)}`, `megfordítva: ${T(n)}`, fn); if (edge) add(n, `${T(n.left)} ${edge} ${T(n.right)}`, `határ: ${T(n)} → ${edge}`, fn);
    if (ts.isConditionalExpression(n)) { add(n, `(${T(n.whenTrue)})`, `?: mindig az első: ${T(n)}`, fn); add(n, `(${T(n.whenFalse)})`, `?: mindig a második: ${T(n)}`, fn); }
    if (ts.isCallExpression(n) && adds.test(T(n.expression))) add(n, '0', `hívás ki: ${T(n)}`, fn);
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && /^(every|some)$/.test(n.expression.name.text)) add(n.expression.name, n.expression.name.text === 'every' ? 'some' : 'every', `${n.expression.name.text} helyett a másik: ${T(n)}`, fn);
    if (ts.isPrefixUnaryExpression(n) && n.operator === K.ExclamationToken) add(n, `!!(${T(n.operand)})`, `tagadás ki: ${T(n)}`, fn); ts.forEachChild(n, x => walk(x, fn));
  };
  sf.forEachChild(n => { if (ts.isFunctionDeclaration(n) && n.name && parts.test(n.name.text)) walk(n.body, n.name.text); if (ts.isVariableStatement(n)) n.declarationList.declarations.forEach(d => { if (d.initializer && parts.test(T(d.name))) walk(d.initializer, T(d.name)); }); }); return all;
}
// az elrontott fájl betöltése az eredeti helyén, hogy a saját fájljait megtalálja
const loaded = (file, text) => { const Module = require('module'), m = new Module(file); m.filename = file; m.paths = Module._nodeModulePaths(__dirname); m._compile(text, file); return m.exports; }, load = text => loaded(METER, text).network;
async function judge({ text, rec, box }) { const red = []; try { await require('./proba').sealTest(rec, load(text), (ok, name) => { if (!ok) red.push(name); }, box); return { red }; } catch (e) { return { red, threw: e.message }; } }
if (!isMainThread) { parentPort.on('message', async m => parentPort.postMessage(m ? Object.assign({ n: m.n }, await judge({ text: m.text, rec: workerData.rec, box: workerData.box })) : process.exit(0))); return; }

const clip = s => s.length > 170 ? s.slice(0, 170) + '…' : s, sha = b => crypto.createHash('sha256').update(b).digest('hex');
async function meter(witness) {
  const base = require('./visszarontas-alap.json'), src = fs.readFileSync(METER, 'utf8'), all = mutants(src), wrong = [], known = new Map(base.bizonytalan.map(x => [x.n, x])), twelve = new Map(base.hianyzo.map(x => [x.n, x]));
  if (sha(src) !== base.meres_js || all.length !== base.osszes) throw new Error(`az alapfájl más mérőhöz készült (${all.length} elrontás, az alap: ${base.osszes}): a 12 és az 59 eset így nem azonosítható`);
  [...known.values(), ...twelve.values()].forEach(x => { const m = all[x.n - 1]; if (m.hol !== x.hol || m.mi !== x.mi) throw new Error(`az alapfájl ${x.n}. sora nem ezt az elrontást nevezi meg: ${m.hol} · ${m.mi}`); });
  const rec = await require('./proba').record(witness), sound = await judge({ text: src, rec, box: witness.box }); if (sound.red.length || sound.threw) throw new Error('az ép mérővel sem hibátlan a próba, így a visszarontás semmit nem jelent: ' + (sound.threw || sound.red.join(' | ')));
  const todo = all.slice(), got = new Map(); await Promise.all(Array.from({ length: Math.max(1, Math.min(4, os.cpus().length)) }, () => new Promise((z, no) => {
    const w = new Worker(__filename, { workerData: { rec, box: witness.box } }), next = () => { const m = todo.shift(); if (m) w.postMessage({ n: m.n, text: src.slice(0, m.a) + m.to + src.slice(m.b) }); else w.postMessage(null); };
    w.on('message', r => { got.set(r.n, r); next(); }); w.on('error', no); w.on('exit', z); next();
  })));
  const caught = m => got.get(m.n).red.length > 0 || !!got.get(m.n).threw, old = all.filter(m => !known.has(m.n) && !twelve.has(m.n)), back = old.filter(m => !caught(m)), threw = all.filter(m => got.get(m.n).threw).length;
  console.log(`\nMÉRŐ · ${all.length} gépi elrontás a meres.js hálózati részén (${base.meres_js.slice(0, 12)}…), ${Object.keys(rec).length - 1} friss böngészőfelvétellel\n\nA) Az alapban (${base.commit.slice(0, 7)}) is jelzett ${old.length} elrontás: jelzi ${old.length - back.length}${back.length ? ', NEM JELZI ' + back.length : ''}`);
  back.forEach(m => { wrong.push(`visszaesés: ${m.n}`); console.log(`   ✗ ${m.n}. ${m.hol} · ${clip(m.mi)}`); });
  console.log(`\nB) A ${twelve.size} bizonyítottan hiányzó eset, mindegyik a neki szánt negatív próbával:`);
  base.hianyzo.forEach((x, i) => { const r = got.get(x.n), ok = r.red.includes(x.proba) && !r.threw; if (!ok) wrong.push('hiányzó eset: ' + x.n); console.log(`   ${ok ? '✔' : '✗'} ${i + 1}. [${x.n}.] ${x.hol} · ${clip(x.mi)}\n        próba: ${x.proba}${ok ? '' : ' · NEM EZ JELZI: ' + (r.threw || r.red.join(' | ') || 'semmi')}`); });
  const still = base.bizonytalan.filter(x => !caught(x)), now = base.bizonytalan.filter(caught);
  console.log(`\nC) Az ${known.size} bizonytalan eset: ${now.length} elrontást most már jelez egy próba, ${still.length} TOVÁBBRA IS BIZONYTALAN (nem megoldott: nincs igazolva, hogy az elrontott feltétel számít-e, vagy hogy nem)`);
  now.forEach(x => { const r = got.get(x.n); console.log(`   most már jelzi  ${x.n}. ${x.hol} · ${clip(x.mi)}\n        próba: ${r.red[0] || 'kivétel: ' + r.threw}`); }); still.forEach(x => console.log(`   bizonytalan     ${x.n}. ${x.hol} · ${clip(x.mi)}`));
  console.log(`\nMÉRŐ összesen: ${all.length} elrontás = ${all.filter(caught).length} jelzett${threw ? ` (ebből ${threw} kivétellel)` : ''} + ${all.filter(m => !caught(m)).length} nem jelzett`); return { wrong, unsure: still.length };
}
// az egyetlen megengedett csomag szabálya: szerkesztett csomagokkal, böngésző nélkül
function rules() {
  const src = fs.readFileSync(RULES, 'utf8'), all = mutants(src, /^(sum|parse|judge)$/, /^(say|no|bad\.push|records\.push)$/), red = text => { const list = []; try { require('./proba').igmpTest(loaded(RULES, text), (ok, name) => { if (!ok) list.push(name); }); } catch (e) { list.push('kivétel: ' + e.message); } return list; };
  const sound = red(src); if (sound.length) throw new Error('az ép igmp.js-sel sem hibátlan a próba: ' + sound.join(' | ')); const miss = all.filter(m => !red(src.slice(0, m.a) + m.to + src.slice(m.b)).length);
  console.log(`\nIGMP · ${all.length} gépi elrontás az igmp.js szabályain: jelzi ${all.length - miss.length}${miss.length ? ', NEM JELZI ' + miss.length : ''}`); miss.forEach(m => console.log(`   ✗ ${m.n}. ${m.hol} · ${clip(m.mi)}`)); return { wrong: miss.map(m => 'igmp: ' + m.n), unsure: 0 };
}
// az elfogott függvények egyenként kivéve: a függvény benne marad a könyvtárban, de kívülről nem látszik, így a program az eredetit hívja
async function monitor(box) {
  const { watcher } = require('./proba'), dir = fs.mkdtempSync(path.join(box, 'megf-')), src = path.join(__dirname, 'utanzat.c'), tool = compile(path.join(__dirname, 'megfigyelo-proba.c'), path.join(dir, 'proba'), '-lpthread', '-lresolv', '-ldl'), lib = compile(src, path.join(dir, 'ep.so'), '-shared', '-fPIC', '-ldl', '-lresolv'), obj = compile(src, path.join(dir, 'ep.o'), '-c', '-fPIC');
  const names = execFileSync('nm', ['-D', '--defined-only', lib]).toString().split('\n').map(x => x.split(' ')).filter(x => x[1] === 'T').map(x => x[2]), wrong = [], got = new Map(), todo = names.slice(), red = async file => (await watcher(dir, file, tool)).filter(x => !x.good).map(x => x.name);
  const sound = await red(lib); if (sound.length) throw new Error('az ép megfigyelővel sem hibátlan a próba: ' + sound.join(' | '));
  await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) { const f = todo.shift(), o = path.join(dir, f + '.o'), so = path.join(dir, f + '.so'); execFileSync('objcopy', ['-L', f, obj, o]); execFileSync(process.env.CC || 'cc', ['-shared', '-o', so, o, '-ldl', '-lresolv']); got.set(f, await red(so)); } }));
  console.log(`\nMEGFIGYELŐ · az utanzat.c ${names.length} elfogott függvénye, egyenként kivéve`); names.forEach(f => { const r = got.get(f); if (!r.length) wrong.push('megfigyelő: ' + f); console.log(`   ${r.length ? '✔' : '✗'} ${f} · ${r.length ? clip(r.join(' | ')) : 'NEM JELZI'}`); }); return { wrong, unsure: 0 };
}
function outside() {
  const box = fs.mkdtempSync(path.join(os.tmpdir(), 'hf-vissza-'));
  try { const r = enter(build(box), box, __filename, process.argv.slice(2)); if (r.code !== 0 && r.code !== 1) throw new Error('a zárt névtérben futó rész nem ért végig (kilépés: ' + r.code + ')'); return r.code; } finally { fs.rmSync(box, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 }); }
}
module.exports = { mutants };
if (require.main === module) (async () => {
  if (!inside()) return outside();
  const t = Date.now(), ONLY = new RegExp(process.argv[2] || ''), witness = await prove(), done = []; if (ONLY.test('megfigyelő')) done.push(await monitor(witness.box)); if (ONLY.test('igmp')) done.push(rules()); if (ONLY.test('mérő')) done.push(await meter(witness)); if (!done.length) throw new Error('nincs ilyen rész: ' + process.argv[2]);
  const wrong = done.flatMap(x => x.wrong), unsure = done.reduce((a, x) => a + x.unsure, 0); console.log(`\n${wrong.length ? '🔴 ' + wrong.length + ' hiba: ' + wrong.join(', ') : 'Nincs visszaesés'}${unsure ? ` · ${unsure} eset bizonytalan, nem megoldott` : ''} · ${Math.round((Date.now() - t) / 1000)} mp`); return wrong.length ? 1 : 0;
})().then(code => process.exit(code), e => { console.error(e); process.exit(3); });
