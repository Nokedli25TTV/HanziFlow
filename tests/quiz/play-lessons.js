// Minden lecke köreit végigjátssza, ahogy a tanuló tenné (kattintással), jó és rossz válaszokkal.
// A válaszkulcs a course.js nyers adataiból készül, NEM az app futásidejű állapotából: ha az app rossz
// választ fogadna el vagy rossz megoldást mutatna, az itt kiderül.
const { strip } = require('../lib/text');

module.exports = function (D, P, inScope) {
  return D.HANZIFLOW_COURSE.filter(inScope).map(l => {
    const examples = l.points.flatMap(p => p.examples).concat(l.phrases || []).map(e => ({ zh: e.zh, hu: e.hu }));
    const key = {
      id: l.id, examples,
      quiz: l.quiz.map(q => ({ q: q.q, zh: q.zh || '', a: q.a, why: q.why, n: 1 + q.wrong.length })),
      read: ((l.reading || {}).questions || []).map(q => ({ q: q.q, a: q.a, why: q.why, n: 1 + q.wrong.length }))
    };
    const steps = new Set(D.HANZIFLOW_PATH.map(s => s.id));
    const rounds = [['check', 'ellenőrző kör', '-lesson'], ['listen', 'hallás utáni kör', '-listen'], ['read', 'olvasás', '-read']]
      .filter(([k]) => k === 'check' || (k === 'listen' ? !l.ownOnly && examples.length >= 8 : key.read.length));
    return {
      name: 'kör:' + l.id,
      async run(page, r, t) {
        for (const [kind, name, suffix] of rounds) {
          let bad = false; const chk = (id, ok, d) => { if (!r.check(id, ok, d)) bad = true; };
          // jo: hibátlan · rossz: minden válasz rossz · hatar6/hatar5: 10-ből 6 / 5 jó (a 60%-os küszöb két oldala)
          // osszes: a lecke MINDEN saját kérdése, felváltva jó és rossz válasszal
          const plans = ['jo', 'rossz'].concat(kind === 'check' ? ['osszes', 'hatar6', 'hatar5'] : []);
          for (const plan of plans) {
            await t.go(`pages/lesson.html?id=${l.id}${kind === 'check' ? '' : '&round=' + kind}&fresh=1`);
            const res = await page.evaluate(play, { key, kind, plan });
            const id = `${l.id}:${kind}:${plan}`;
            chk('kör-kártyák:' + id, !res.bad.length, res.bad.slice(0, 4).join(' | '));
            r.count(res.asserts);
            if (res.dead) { bad = true; continue; }
            const pct = res.right / res.total, st = res.step[l.id + suffix];
            chk('kör-pont:' + id, res.session && res.session.questionCount === res.total && res.session.correctCount === res.right && res.score === res.right * 10,
              `várt ${res.right}/${res.total}, napló: ${JSON.stringify(res.session)}, pont: ${res.score}`);
            chk('kör-összesítő:' + id, res.summary.includes(`${res.right} / ${res.total}`), 'az összesítőben nem ez áll: ' + res.right + ' / ' + res.total);
            if (steps.has(l.id + suffix)) chk('kör-lépés:' + id, st && !!st.done === (pct >= 0.6) && Math.abs(st.best - pct) < 1e-9, `${Math.round(pct * 100)}% után: ${JSON.stringify(st)}`);
          }
          r.feature('Lecke-körök', `${l.id} ${name}`, bad ? 'failed' : 'verified');
        }
      }
    };
  });
};

// az oldalban fut
async function play({ key, kind, plan }) {
  const T = window.__T, L = window._lesson, bad = []; let asserts = 0;
  const ok = (cond, msg) => { asserts++; if (!cond) bad.push(msg); return cond; };
  const same = (a, b) => T.norm(a) === T.norm(b);
  const answerFor = (q, options) => {
    if (q.read) return key.read[q.no] && same(key.read[q.no].q, q.q) ? key.read[q.no] : null;
    if (q.listen) { const e = key.examples.find(e => e.zh === q.ex.zh && options.includes(e.hu)); return e && { a: e.hu, n: 4, others: rivals(e, true) }; }
    if (q.gen) {
      const e = key.examples.find(e => q.zh ? e.zh === q.zh && options.includes(e.hu) : q.q.includes(e.hu) && e.zh === q.a);
      return e && { a: q.zh ? e.hu : e.zh, n: 4, others: rivals(e, !!q.zh) };
    }
    const list = key.quiz.filter(x => x.q === q.q && x.zh === (q.zh || ''));      // „Melyik mondat helyes?" többször is lehet
    return list.find(x => options.includes(x.a)) || list[0];
  };
  // a lecke más példái, amelyek szintén helyes válaszok lennének: ezek nem kerülhetnek a rosszak közé
  function rivals(e, toHu) {
    return key.examples.filter(x => same(x.zh, e.zh) || same(x.hu, e.hu)).map(x => toHu ? x.hu : x.zh).filter(v => v !== (toHu ? e.hu : e.zh));
  }
  const judge = (box, options, truth, wantRight, label) => {
    const btns = [...box.querySelectorAll('.cj-option')];
    const at = options.map((o, i) => o === truth.a ? i : -1).filter(i => i >= 0);
    ok(btns.length === truth.n && options.length === truth.n, `${label}: ${btns.length} válasz látszik ${truth.n} helyett`);
    if (!ok(at.length === 1, `${label}: a helyes válasz ${at.length}-szer szerepel`)) return null;
    ok(btns.every((b, i) => T.text(b) === T.norm(options[i])), `${label}: a gombon más szöveg áll, mint a válasz`);
    (truth.others || []).forEach(o => ok(!options.includes(o), `${label}: a rossz válaszok közt is van helyes: ${T.strip(o)}`));
    const right = btns[at[0]], pick = wantRight ? right : btns.find(b => b !== right);
    pick.click();
    ok(pick.classList.contains(wantRight ? 'correct' : 'wrong'), `${label}: a ${wantRight ? 'jó' : 'rossz'} választ ${wantRight ? 'rossznak' : 'jónak'} vette`);
    if (!wantRight) ok(right.classList.contains('reveal-correct') && box.querySelectorAll('.reveal-correct').length === 1, `${label}: nem a helyes választ mutatja meg`);
    return right;
  };

  // 1. a lecke lapjai a gyors kérdésekkel (csak az első, hibátlan ellenőrző kör előtt)
  let quick = 0;
  if (kind === 'check' && plan === 'jo') {
    const next = document.getElementById('lsNext');
    for (let i = 0; i < 60 && L.steps.cur < L.steps.laps.length - 1; i++) {
      const lap = L.steps.laps[L.steps.cur];
      if (lap.kind === 'quick') {
        const box = lap.els[0], btns = [...box.querySelectorAll('.cj-option')];
        ok(next.disabled, 'gyors kérdés: válasz nélkül is tovább enged');
        // a kérdés szövegéből keressük meg a kulcsot
        const qText = T.text(box.querySelector('.lq-question')), zhText = T.text(box.querySelector('.lq-zh'));
        const cand = key.quiz.filter(x => T.norm(x.q) === qText && T.norm(x.zh) === zhText)
          .concat(key.examples.filter(e => zhText && T.norm(e.zh) === zhText).map(e => ({ a: e.hu, n: 4 })));
        const truth = cand.find(c => btns.some(b => T.text(b) === T.norm(c.a)));
        if (ok(truth, 'gyors kérdés: nincs a válaszok közt a helyes: ' + qText)) {
          const good = btns.find(b => T.text(b) === T.norm(truth.a)), wantRight = quick % 2 === 0, pick = wantRight ? good : btns.find(b => b !== good);
          pick.click(); quick++;
          ok(pick.classList.contains(wantRight ? 'correct' : 'wrong') && (wantRight || good.classList.contains('reveal-correct')), 'gyors kérdés: rosszul értékelt: ' + qText);
          ok(T.seen(box.querySelector('.lp-quick-fb')) && !next.disabled, 'gyors kérdés: nincs visszajelzés: ' + qText);
        } else btns[0] && btns[0].click();
      }
      next.click();
    }
  }
  if (L.steps.cur < L.steps.laps.length - 1) L.showLap(L.steps.laps.length - 1);

  // 2. a kör
  const start = document.getElementById({ check: 'lqStart', listen: 'lqListen', read: 'lqRead' }[kind]);
  if (!ok(T.seen(start), 'nincs indítógomb')) return { bad, asserts, dead: true };
  start.click();
  const run = L.run;
  if (plan === 'osszes') {          // a lecke összes saját kérdése, nem csak a körbe sorsolt hat
    // (az első kártya már ki van rajzolva, az marad; a többi lapozáskor rajzolódik)
    const first = run.cards[0].q;
    run.cards = [run.cards[0]].concat(L.lesson.quiz.filter(q => q !== first).map((q, i) => {
      const o = q.wrong.slice(); o.splice(i % 4, 0, q.a); return { q, options: o };
    }));
  }
  const total = run.cards.length; let right = 0; const wrongQuiz = [], rightQuiz = [];
  const want = i => plan === 'jo' ? true : plan === 'rossz' ? false : plan === 'osszes' ? i % 2 === 0 : i < Math.ceil(total * (plan === 'hatar6' ? 0.6 : 0.5));
  for (let i = 0; i < total; i++) {
    const card = run.cards[i], box = document.getElementById('lqCard');
    const q = card.q, label = `${i + 1}. kérdés „${T.strip(q.q).slice(0, 50)}"`;
    const truth = answerFor(q, card.options);
    if (!ok(truth, label + ': nincs a lecke adataiban')) return { bad, asserts, dead: true };
    ok(T.text(box.querySelector('.lq-question')) === T.norm(q.q), label + ': más kérdés látszik');
    if (q.read) ok(T.seen(box.querySelector('.rd-passage')), label + ': nem látszik a szöveg');
    const w = want(i), good = judge(box, card.options, truth, w, label);
    if (!good) return { bad, asserts, dead: true };
    if (w) right++;
    if (!q.read && !q.gen && !q.listen) (w ? rightQuiz : wrongQuiz).push(key.quiz.indexOf(truth));
    const fb = document.getElementById('lqFeedback'), text = T.text(fb);
    ok(T.seen(fb), label + ': nincs visszajelzés');
    if (truth.why) ok(text.includes(T.norm(truth.why)), label + ': nem látszik az indoklás');
    if (!w) ok(text.includes(T.norm(truth.a)), label + ': a visszajelzésben nincs ott a helyes válasz');
    if (q.listen) ok(text.includes(T.norm(q.ex.zh)), label + ': válasz után nem látszik a hallott mondat');
    document.getElementById('lqNext').click();
    if (i + 1 < total) ok(await T.until(() => run.idx === i + 1, 1000), label + ': nem lép tovább');
  }
  wrongQuiz.concat(rightQuiz).forEach(k => {
    const s = HanziFlowSRS.getItemState(`lesson:${key.id}:${k}`), isWrong = wrongQuiz.includes(k);
    ok(s && (isWrong ? s.lapses >= 1 && s.box === 0 : s.box >= 1), `ismétlés: a(z) ${k}. kérdés ${isWrong ? 'rossz' : 'jó'} válasza nincs az ütemezőben (${JSON.stringify(s)})`);
  });
  return { bad, asserts, right, total, score: run.score, quick, session: T.last(T.json('sessions_v1')),
           step: (T.json('path_v1') || {}).steps || {}, summary: document.getElementById('lqSummary').innerText };
}
