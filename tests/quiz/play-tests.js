// Dolgozatok és próbavizsgák: végig kitöltve, beadva, a pontszám, a jegy és az átnézés ellenőrzésével.
const { strip } = require('../lib/text');

module.exports = function (D, P, inScope) {
  const jobs = [];

  // ── Próbavizsga ── hibátlan és csupa rossz vizsga, majd a szint TELJES feladatbankja (minden elfogadott sorrenddel)
  Object.keys(D.HANZIFLOW_EXAM_LEVELS).forEach(id => {
    const L = D.HANZIFLOW_EXAM_LEVELS[id];
    jobs.push({ name: 'vizsga:' + id, async run(page, r, t) {
      const before = []; const chk = (i, ok, d) => { if (!r.check(i, ok, d)) before.push(i); };
      for (const plan of ['jo', 'rossz', 'bank']) {
        await t.go('pages/exam.html?fresh=1');
        const res = await page.evaluate(exam, { id, plan, items: D.HANZIFLOW_EXAM_ITEMS, L });
        r.count(res.asserts);
        chk(`vizsga-kérdések:${id}:${plan}`, !res.bad.length, res.bad.slice(0, 5).join(' | '));
        const want = L.sections.reduce((a, s) => a + Math.round(res.sec[s.id].c / res.sec[s.id].n * 100), 0), max = L.sections.length * 100;
        const pass = want >= Math.ceil(max * L.pass);
        chk(`vizsga-pont:${id}:${plan}`, res.total === `${want} / ${max}` && res.pass === pass && res.fail === !pass, `várt ${want}/${max} (${pass ? 'átment' : 'nem ment át'}), látszik: ${res.total}`);
        if (plan === 'jo') chk(`vizsga-max:${id}`, want === max, String(want));
        if (plan === 'rossz') chk(`vizsga-nulla:${id}`, want === 0, String(want));
        chk(`vizsga-napló:${id}:${plan}`, res.session.score === want && res.session.mode === id && res.profile.last[id] === want, JSON.stringify(res.session));
      }
      r.feature('Dolgozatok és próbavizsgák', L.name + ' próbavizsga (a teljes feladatbankkal)', before.length ? 'failed' : 'verified');
    } });
  });

  // ── Dolgozat ── hibátlan, csupa rossz, és egy-egy jegyhatár két oldala
  const grades = D.HANZIFLOW_TEST_GRADES;
  const gradeFor = pct => grades.find(g => pct >= g[0]);
  D.HANZIFLOW_TESTS.forEach((test, ti) => {
    const lessons = D.HANZIFLOW_COURSE.filter(l => test.lessons.includes(l.no));
    if (!lessons.some(inScope)) return;
    const key = {
      words: lessons.flatMap(l => l.words.flatMap(g => g.items.map(w => ({ zh: w.zh, hu: w.hu })))),
      sents: lessons.flatMap(l => l.points.flatMap(p => p.examples.map(e => ({ zh: e.zh, hu: e.hu })))),
      gram: lessons.flatMap(l => l.quiz.map((q, i) => ({ id: `lesson:${l.id}:${i}`, q: q.q, zh: q.zh || '', a: q.a, why: q.why }))),
      read: lessons.flatMap(l => ((l.reading || {}).questions || []).map(q => ({ text: l.reading.text.map(s => strip(s.zh)).join(''), q: q.q, a: q.a, why: q.why })))
    };
    jobs.push({ name: 'dolgozat:' + test.id, async run(page, r, t) {
      const fails = []; const chk = (i, ok, d) => { if (!r.check(i, ok, d)) fails.push(i); };
      const limit = grades[ti % (grades.length - 1)][0];
      for (const plan of ['jo', 'rossz', 'hatar', 'alatta']) {
        await t.go('pages/tests.html?fresh=1');
        const res = await page.evaluate(paper, { test, key, plan, limit });
        r.count(res.asserts);
        chk(`dolgozat-kérdések:${test.id}:${plan}`, !res.bad.length, res.bad.slice(0, 5).join(' | '));
        const pct = Math.round(res.right / res.n * 100), g = gradeFor(pct);
        chk(`dolgozat-jegy:${test.id}:${plan}`, res.grade === `${g[1]}` && res.verdict.includes(`${res.right} / ${res.n}`) && res.verdict.includes(pct + '%'), `várt: ${g[1]} (${pct}%), látszik: ${res.grade}, ${res.verdict}`);
        chk(`dolgozat-napló:${test.id}:${plan}`, res.session.correctCount === res.right && res.saved && res.saved.last === pct && res.saved.lastGrade === g[1], JSON.stringify(res.saved));
        const wantN = D.HANZIFLOW_TEST_PARTS.reduce((a, p) => a + (test.final ? p.final : p.normal), 0);
        chk(`dolgozat-hossz:${test.id}:${plan}`, res.n === wantN, `${res.n} kérdés ${wantN} helyett`);
        if (plan === 'hatar') chk(`dolgozat-határ:${test.id}`, g[0] === limit, `${pct}% → ${g[1]}`);
        if (plan === 'alatta') chk(`dolgozat-határ-alatt:${test.id}`, g[0] < limit, `${pct}% → ${g[1]}`);
      }
      r.feature('Dolgozatok és próbavizsgák', `HSK ${test.level} ${test.title}`, fails.length ? 'failed' : 'verified');
    } });
  });
  return jobs;
};

// ── az oldalban fut ──
async function exam({ id, plan, items, L }) {
  const T = window.__T, E = window._exam, run = E.run, bad = []; let asserts = 0;
  const ok = (c, m) => { asserts++; if (!c) bad.push(m); return c; };
  document.querySelector(`#exLobby [data-level="${id}"]`).click();
  document.getElementById('exStart').click();
  if (plan !== 'bank') L.sections.forEach(s => ok(run.qs.filter(q => q.sec.id === s.id).length === s.count, s.name + ': nem annyi kérdés van, amennyi kell'));
  let todo = run.qs.map(q => ({ i: E.ITEMS.indexOf(q.it), sec: q.sec }));
  if (plan === 'bank') {
    todo = [];
    E.LEVELS[id].sections.forEach(sec => items.forEach((it, i) => {
      if (it.lv !== L.lv || !sec.types.includes(it.t)) return;
      const n = 1 + (it.tiles ? (it.alts || []).length : 0);
      for (let k = 0; k < n; k++) todo.push({ i, sec, order: k, want: true });
      todo.push({ i, sec, want: false });
    }));
    run.qs = todo.map(x => E.makeQuestion(E.ITEMS[x.i], x.sec));
    E.go(0);
  }
  const sec = {}, expect = [];
  L.sections.forEach(s => { sec[s.id] = { c: 0, n: 0 }; });
  for (let n = 0; n < todo.length; n++) {
    const x = todo[n], it = items[x.i], card = document.getElementById('exCard');
    const want = plan === 'jo' ? true : plan === 'rossz' ? false : x.want, label = `${n + 1}. ${it.t} „${T.strip(it.zh || it.q || it.text || it.a || it.hu).slice(0, 30)}"`;
    ok(run.idx === n, label + ': nem ez a kérdés látszik');
    if (it.tiles) {
      const orders = [it.tiles.map((_, k) => k)].concat((it.alts || []).map(a => a.split(' ').map(Number)));
      const text = o => T.norm(o.map(k => it.tiles[k]).join('')), good = orders.map(text);
      let o = orders[x.order || 0];
      if (!want) for (let k = 0; k + 1 < o.length; k++) { const w = orders[0].slice(); [w[k], w[k + 1]] = [w[k + 1], w[k]]; if (!good.includes(text(w))) { o = w; break; } }
      // ha minden szomszédos csere is jó mondat, a fordított sorrend a rossz válasz
      if (!want && good.includes(text(o))) o = orders[0].slice().reverse();
      o.forEach(k => document.querySelector(`#exBank [data-k="${k}"]`).click());
      ok(document.querySelectorAll('#exAnswer .sm-tile').length === it.tiles.length, label + ': nem minden kártya került a helyére');
    } else {
      const btns = [...card.querySelectorAll('.ex-option')], opt = b => { const c = b.cloneNode(true); c.querySelectorAll('.ex-letter').forEach(e => e.remove()); return T.text(c); };
      const judge = 'ok' in it, answer = judge ? T.norm(it.ok ? 'Igaz · 对' : 'Hamis · 错') : T.norm(it.a);
      ok(btns.length === (judge ? 2 : it.w.length + 1), label + ': rossz a válaszok száma');
      const right = btns.filter(b => opt(b) === answer);
      if (!ok(right.length === 1, `${label}: ${right.length} helyes válasz`)) { btns[0].click(); }
      else (want ? right[0] : btns.find(b => b !== right[0])).click();
      ok(!card.querySelector('.correct, .wrong, .reveal-correct'), label + ': vizsga közben elárulja a megoldást');
    }
    sec[x.sec.id].n++; if (want) sec[x.sec.id].c++;
    expect.push(want);
    document.getElementById('exNext').click();
  }
  ok(run.finished, 'a beadás után nem zárult le a vizsga');
  document.getElementById('exReviewBtn').click();
  const rows = [...document.querySelectorAll('#exReview .ex-ritem')];
  ok(rows.length === expect.length, 'az átnézésben nincs ott minden kérdés');
  rows.forEach((row, n) => {
    const it = items[todo[n].i], right = T.text(row.querySelector('.pfe-correct .pfe-text'));
    ok(row.classList.contains(expect[n] ? 'is-ok' : 'is-bad'), `átnézés ${n + 1}. (${it.t}): ${expect[n] ? 'jó választ rossznak' : 'rossz választ jónak'} jelöl`);
    const a = it.tiles ? it.tiles.join('') : 'ok' in it ? (it.ok ? 'Igaz' : 'Hamis') : it.a;
    ok(right.includes(T.norm(a)), `átnézés ${n + 1}. (${it.t}): nem a helyes megoldást mutatja`);
    if (!expect[n]) ok(!!row.querySelector('.pfe-wrong'), `átnézés ${n + 1}.: hiányzik a tanuló válasza`);
  });
  const total = document.querySelector('#exResult .ex-total'), v = document.querySelector('#exResult .ex-verdict');
  // a kísérlet a kör azonosítójával is megvan: a két eszköz közti összefésülés ebből dolgozik
  const P = T.json('exam_profile_v1'), log = T.last(T.json('sessions_v1')), t = P && P.tries && P.tries[log.id], sum = t && Object.values(t.s).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
  ok(t && t.k === log.mode && t.ts === log.ts && t.p === log.score && sum.join() === [log.questionCount, log.correctCount].join(), 'a kísérlet mentése: ' + JSON.stringify(t));
  return { bad, asserts, sec, total: total.textContent.replace(/\s+/g, ' ').trim(), pass: v.classList.contains('is-pass'), fail: v.classList.contains('is-fail'),
           session: T.last(T.json('sessions_v1')), profile: T.json('exam_profile_v1') };
}

async function paper({ test, key, plan, limit }) {
  const T = window.__T, E = window._tests, run = E.run, bad = []; let asserts = 0;
  const ok = (c, m) => { asserts++; if (!c) bad.push(m); return c; };
  document.querySelector(`#tsLobby .py-tab[data-level="${test.level}"]`).click();
  document.querySelector(`#tsLobby [data-test="${test.id}"]`).click();
  await T.until(() => run.qs.length);                  // a szint leckéi ekkor töltődnek be
  const n = run.qs.length;
  // ennyi jó válasz kell: a határ felett éppen annyi, amennyivel a kerekített százalék eléri; alatta eggyel kevesebb
  let need = 0; while (Math.round(need / n * 100) < limit) need++;
  const goal = plan === 'jo' ? n : plan === 'rossz' ? 0 : plan === 'hatar' ? need : need - 1;
  const expect = [], srs = []; let right = 0;
  const same = (a, b) => T.norm(a) === T.norm(b);
  for (let i = 0; i < n; i++) {
    const q = run.qs[i], card = document.getElementById('tsCard'), kind = q.kind;
    const btns = [...card.querySelectorAll('.ex-option')], opt = b => { const c = b.cloneNode(true); c.querySelectorAll('.ex-letter').forEach(e => e.remove()); return T.text(c); };
    const opts = btns.map(opt), seen = s => T.text(card.querySelector(s));
    // a látható feladat alapján, a dolgozat SAJÁT leckéinek adataiból: mely válaszok helyesek?
    let good = [], src = null;
    if (kind === 'w2h') good = key.words.filter(w => T.norm(w.zh) === seen('.ts-word')).map(w => w.hu);
    else if (kind === 'h2w') good = key.words.filter(w => T.norm(w.hu) === seen('.mw-count-hu')).map(w => w.zh);
    else if (kind === 'sent') good = key.sents.filter(s => T.norm(s.zh) === seen('.ex-q')).map(s => s.hu);
    else {
      const qText = T.text([...card.querySelectorAll('.ts-gq')].pop());
      const list = kind === 'gram' ? key.gram.filter(g => T.norm(g.q) === qText && T.norm(g.zh) === seen('.ex-q'))
                                   : key.read.filter(g => T.norm(g.q) === qText && seen('.ex-text').includes(T.norm(g.text)));
      src = list.find(g => opts.includes(T.norm(g.a))); good = src ? [src.a] : [];
    }
    const label = `${i + 1}. (${kind}) „${(seen('.cj-prompt') || '').slice(-30)}"`;
    const hit = btns.filter((b, k) => good.some(g => T.norm(g) === opts[k]));
    ok(btns.length === 4 && new Set(opts).size === 4, label + ': nem négy különböző válasz');
    const want = i < goal;
    if (!ok(hit.length === 1, `${label}: ${hit.length} helyes válasz van a négy közt (${opts.join(' / ').slice(0, 120)})`)) btns[0].click();
    else (want ? hit[0] : btns.find(b => b !== hit[0])).click();
    ok(!card.querySelector('.correct, .wrong, .reveal-correct'), label + ': dolgozat közben elárulja a megoldást');
    if (kind === 'gram' && src) srs.push([src.id, want]);
    expect.push({ want, good, why: src && src.why }); if (want) right++;
    document.getElementById('tsNext').click();
  }
  ok(run.finished, 'a beadás után nem zárult le a dolgozat');
  document.getElementById('tsReviewBtn').click();
  const rows = [...document.querySelectorAll('#tsReview .ex-ritem')];
  ok(rows.length === n, 'az átnézésben nincs ott minden kérdés');
  rows.forEach((row, i) => {
    const e = expect[i];
    ok(row.classList.contains(e.want ? 'is-ok' : 'is-bad'), `átnézés ${i + 1}.: ${e.want ? 'jó választ rossznak' : 'rossz választ jónak'} jelöl`);
    ok(e.good.some(g => T.text(row.querySelector('.pfe-correct .pfe-text')).includes(T.norm(g))), `átnézés ${i + 1}.: nem a helyes megoldást mutatja`);
    if (e.why) { const hu = [...row.querySelectorAll('.ex-hu')].pop(); hu && hu.querySelectorAll('.zh-pyi').forEach(x => x.remove()); ok(hu && T.norm(hu.textContent) === T.norm(e.why), `átnézés ${i + 1}.: nem a kérdés indoklása áll ott`); }
  });
  // a rossz nyelvtani válasz bekerül a napi ismétlésbe, a jó nem
  srs.forEach(([id, want]) => { const s = HanziFlowSRS.getItemState(id); ok(want ? !s : s && s.lapses === 1 && s.box === 0, `ismétlés: ${id} ${want ? 'jó' : 'rossz'} válasz után: ${JSON.stringify(s)}`); });
  const saved = (T.json('tests_profile_v1') || { tests: {} }).tests[test.id];
  const log = T.last(T.json('sessions_v1')), t = ((T.json('tests_profile_v1') || {}).tries || {})[log.id], sum = t && Object.values(t.s).reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
  ok(t && t.k === test.id && t.ts === saved.lastTs && t.p === saved.last && t.g === saved.lastGrade && sum.join() === [n, right].join(), 'a kísérlet mentése: ' + JSON.stringify(t));
  return { bad, asserts, n, right, grade: document.querySelector('.ts-bigrade-n').textContent, verdict: document.querySelector('#tsResult .ex-verdict').textContent, saved, session: T.last(T.json('sessions_v1')) };
}
