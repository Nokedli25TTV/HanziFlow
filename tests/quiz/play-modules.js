// A gyakorló modulok: minden mondat, szócska, mérőszó és tónus-szó jó ÉS rossz válasszal, kattintással.
// Az elvárt válasz az adatfájlokból (js/data/*.js) számolódik, nem az app futásidejű állapotából.
const { strip, tokens } = require('../lib/text');
const toneOf = syl => { const m = syl.normalize('NFD').match(/[\u0304\u0301\u030C\u0300]/); return m ? '\u0304\u0301\u030C\u0300'.indexOf(m[0]) + 1 : 0; };
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

module.exports = function (D, P, inScope) {
  const jobs = [];
  // page: oldal · x: elemazonosító-előtag · mode: mód · plans: [{ find, … }] — mit keressen és mit válaszoljon
  function job(name, url, x, mode, level, plans, feature) {
    jobs.push({ name, async run(page, r, t) {
      await t.go(url + '?fresh=1');
      const res = await page.evaluate(play, { x, mode, level, plans });
      r.count(res.asserts);
      let ok = r.check('modul-kártyák:' + name, !res.bad.length, res.bad.slice(0, 5).join(' | '));
      ok = r.check('modul-pont:' + name, res.done && res.session && res.session.questionCount === res.total && res.session.correctCount === res.right && res.score === res.right * 10,
        `várt ${res.right}/${res.total}, napló: ${JSON.stringify(res.session)}, pont: ${res.score}`) && ok;
      ok = r.check('modul-összesítő:' + name, res.summary.includes(`${res.right} / ${res.total}`), res.summary.slice(0, 80)) && ok;
      r.feature('Gyakorló modulok', feature, ok ? 'verified' : 'failed');
    } });
  }

  // Mondat-Mester — sorba rakás: a fő sorrend és minden „más jó" sorrend elfogadva, egy rossz elutasítva
  const text = (b, o) => o.map(k => strip(b[1][k])).join('');
  const build = D.HANZIFLOW_SM_BUILD.flatMap((b, i) => {
    const orders = [b[1].map((_, k) => k)].concat((b[5] || []).map(a => a.split(' ').map(Number)));
    const good = orders.map(o => text(b, o));
    let wrong = null;                                        // két szomszédos kártya cseréje, ami nem elfogadott sorrend
    for (let k = 0; k + 1 < b[1].length && !wrong; k++) { const o = orders[0].slice(); [o[k], o[k + 1]] = [o[k + 1], o[k]]; if (!good.includes(text(b, o))) wrong = o; }
    return orders.map(o => ({ find: { hu: b[0] }, at: i, order: o, ok: true, zh: good[0] })).concat(wrong ? [{ find: { hu: b[0] }, at: i, order: wrong, ok: false, zh: good[0] }] : []);
  });
  job('mondat:build', 'pages/sentence.html', 'sm', 'build', 'hsk6', build, 'Mondat-Mester: sorba rakás (minden mondat, minden elfogadott sorrend)');
  // szócskák: a „más jó" szócska nem lehet a rossz válaszok közt
  const fill = D.HANZIFLOW_SM_FILL.flatMap((f, i) => [true, false].map(ok => ({ at: i, ok, a: f[1], never: f[3] || [], zh: strip(f[0]).replace('＿', f[1]) })));
  job('mondat:fill', 'pages/sentence.html', 'sm', 'fill', 'hsk6', fill, 'Mondat-Mester: szócskák (minden mondat)');

  // Mérőszavak: a főnévnél és a mondatnál felsorolt „más jó" mérőszó, illetve más mérőszó saját főneve nem lehet rossz válasz
  const nounMws = {};
  D.HANZIFLOW_MEASURES.forEach(m => (m.nouns || []).forEach(n => (nounMws[n[0]] = nounMws[n[0]] || []).push(m.mw)));
  const nouns = D.HANZIFLOW_MEASURES.flatMap(m => (m.nouns || []).map(n => ({ zh: n[0], mw: m.mw, also: n[3] || [] })));
  const pick = nouns.map((n, i) => ({ at: i, ok: i % 3 !== 2, a: n.mw, never: n.also.concat(nounMws[n.zh]).filter(x => x !== n.mw), zh: n.mw + n.zh }));
  job('mérőszó:pick', 'pages/measure.html', 'mw', 'pick', 'hsk6', pick, 'Mérőszavak: párosítás (minden főnév)');
  const sent = D.HANZIFLOW_MW_SENTENCES.flatMap((s, i) => [true, false].map(ok => ({ at: i, ok, a: s[1], never: s[3] || [], zh: strip(s[0]).replace('＿', s[1]) })));
  job('mérőszó:sentence', 'pages/measure.html', 'mw', 'sentence', 'hsk6', sent, 'Mérőszavak: mondatban (minden mondat)');
  const count = nouns.map((n, i) => ({ at: i, ok: i % 3 !== 2, count: n }));
  job('mérőszó:count', 'pages/measure.html', 'mw', 'count', 'hsk6', count, 'Mérőszavak: számolás (minden főnév)');

  // Tónus-tréner: a jó válasz a pinyin ékezetéből
  const syl = D.HANZIFLOW_TONE_SETS.flatMap(s => s.items.filter(Boolean).map(x => ({ zh: x[0], tone: toneOf(x[1]) })));
  ['hear', 'see'].forEach(m => job('tónus:' + m, 'pages/tones.html', 'tones', m, null, syl.map((s, i) => ({ at: i, ok: i % 3 !== 2, starts: s.tone + '. tónus', zh: s.zh })),
    'Tónus-tréner: ' + (m === 'hear' ? 'hallás után (a hang nélkül)' : 'jelölés')));
  const pairs = D.HANZIFLOW_TONE_WORDS.map((w, i) => ({ at: i, ok: i % 3 !== 2, starts: P.parse(w.pinyin).map(s => s.tone).join('. + ') + '. tónus', zh: w.zh }));
  job('tónus:pairs', 'pages/tones.html', 'tones', 'pairs', null, pairs, 'Tónus-tréner: szópárok (a hang nélkül)');

  // Pinyin-tábla: beírás és diktálás — jeles, számos, egybeírt alak jó; hiányzó vagy rossz tónus és rossz betű nem
  const words = {};
  D.HANZIFLOW_COURSE.filter(inScope).forEach(l => l.words.forEach(g => g.items.forEach(w => { const k = strip(w.zh); if (!words[k]) words[k] = w; })));
  const shape = {
    jeles: m => m, számos: m => P.toNumbered(m), egybe: m => m.replace(/\s/g, ''),
    'tónus nélkül': m => P.toNumbered(m).replace(/\d/g, ''),
    'rossz tónus': m => P.toNumbered(m).replace(/\d/, d => d === '1' ? '4' : '1'), 'rossz betű': m => 'x' + P.toNumbered(m)
  };
  const kinds = Object.keys(shape);
  // a csupa semleges tónusú szó (得 de) tónusjel nélkül is helyes
  const accept = it => kinds.indexOf(it.kind) < 3 || it.kind === 'tónus nélkül' && !/[1-4]/.test(P.toNumbered(it.py));
  const list = Object.keys(words).filter((k, i) => i % 7 === 0);
  ['write', 'dictate'].forEach(m => {
    const plans = list.map((zh, i) => ({ word: zh, kind: kinds[(i + (m === 'dictate' ? 3 : 0)) % kinds.length] }));
    jobs.push({ name: 'pinyin:' + m, async run(page, r, t) {
      await t.go('pages/pinyin.html?fresh=1');
      const res = await page.evaluate(typing, { mode: m, plans });
      const bad = [];
      for (const it of res.items) {
        const own = words[it.zh] && tokens(words[it.zh].zh).map(t => t.py).join(' ');       // a szó pinyinje a leckéből
        if (own && P.toNumbered(own).replace(/\W/g, '') !== P.toNumbered(it.py).replace(/\W/g, '')) bad.push(`${it.zh}: a modul mást vár (${it.py}), mint a lecke (${own})`);
        const typed = shape[it.kind](it.py), ok = accept(it);
        const got = await page.evaluate(typeOne, typed);
        if (got.ok !== ok) bad.push(`${it.zh}: „${typed}" (${it.kind}) → ${got.ok ? 'elfogadta' : 'elutasította'}`);
        if (!got.shown) bad.push(`${it.zh}: a visszajelzésben nincs ott a helyes szó`);
      }
      const end = await page.evaluate(() => ({ s: __T.last(__T.json('sessions_v1')), text: document.getElementById('pySummary').innerText }));
      const right = res.items.filter(accept).length;
      r.count(res.items.length * 2);
      let ok = r.check('modul-kártyák:pinyin:' + m, !bad.length, bad.slice(0, 5).join(' | '));
      ok = r.check('modul-pont:pinyin:' + m, end.s && end.s.correctCount === right && end.s.questionCount === res.items.length && end.text.includes(`${right} / ${res.items.length}`), JSON.stringify(end)) && ok;
      r.feature('Gyakorló modulok', m === 'write' ? 'Pinyin-tábla: beírás (minden hetedik szó, hatféle alakban)' : 'Pinyin-tábla: diktálás (a hang nélkül)', ok ? 'verified' : 'failed');
    } });
  });

  // A HSK 6 külön út-lépése valóban a 91–110. leckék szóanyagát nyissa meg.
  const words6 = {}, seenBefore = new Set();
  const addPinyinWords = (l, target) => l.words.forEach(g => g.items.forEach(w => {
    const k = strip(w.zh), expected = tokens(w.zh).map(x => x.py).join(' ');
    if (!k || target[k] || P.parse(expected).length !== [...k].length) return;
    target[k] = w;
  }));
  D.HANZIFLOW_COURSE.filter(l => l.no < 91).forEach(l => {
    const prior = {}; addPinyinWords(l, prior); Object.keys(prior).forEach(k => seenBefore.add(k));
  });
  D.HANZIFLOW_COURSE.filter(l => l.no >= 91 && l.no <= 110).forEach(l => {
    const current = {}; addPinyinWords(l, current);
    Object.keys(current).forEach(k => { if (!seenBefore.has(k)) { words6[k] = current[k]; seenBefore.add(k); } });
  });
  const list6 = Object.keys(words6).filter((k, i) => i % 6 === 0);
  jobs.push({ name: 'pinyin:write-h6', async run(page, r, t) {
    await t.go('pages/pinyin.html?fresh=1');
    const plans = list6.map(word => ({ word, kind: 'jeles' }));
    const res = await page.evaluate(typing, { mode: 'write', level: 'hsk6', plans });
    const bad = [];
    if (res.items.length !== plans.length + 1) bad.push(`A HSK 6 választékból csak ${res.items.length - 1} / ${plans.length} egyedi szó érhető el.`);
    for (const it of res.items) {
      const own = words6[it.zh] && tokens(words6[it.zh].zh).map(x => x.py).join(' ');
      if (!own) { bad.push(it.zh + ': nincs benne a HSK 6 leckék szóanyagában'); continue; }
      if (P.toNumbered(own).replace(/\\W/g, '') !== P.toNumbered(it.py).replace(/\\W/g, '')) bad.push(it.zh + ': eltérő elvárt Pinyin');
      const got = await page.evaluate(typeOne, it.py);
      if (!got.ok) bad.push(it.zh + ': a helyes HSK 6 Pinyint elutasította');
      if (!got.shown) bad.push(it.zh + ': hiányzik a visszajelzés');
    }
    const end = await page.evaluate(() => ({ s: __T.last(__T.json('sessions_v1')), text: document.getElementById('pySummary').innerText }));
    const right = res.items.length;
    r.count(res.items.length * 2);
    const ok = r.check('modul-kártyák:pinyin:write-h6', !bad.length, bad.slice(0, 5).join(' | '))
      && r.check('modul-pont:pinyin:write-h6', end.s && end.s.correctCount === right && end.s.questionCount === right && end.text.includes(`${right} / ${right}`), JSON.stringify(end));
    r.feature('Gyakorló modulok', 'Pinyin-beírás: HSK 6 (91–110. lecke)', ok ? 'verified' : 'failed');
  } });

  // Dátum, idő, pénz: a feladatot az app generátora állítja elő, független válaszkulcs nincs — csak azt nézzük, hogy végigvihető
  ['read', 'say', 'hear'].forEach(m => jobs.push({ name: 'számok:' + m, async run(page, r, t) {
    await t.go('pages/numbers.html?fresh=1');
    const res = await page.evaluate(async m => {
      const T = __T, N = window._numbers;
      document.querySelector(`#nmLobby [data-mode="${m}"]`).click(); document.getElementById('nmStart').click();
      const total = N.run.cards.length;
      for (let i = 0; i < total; i++) {
        document.querySelectorAll('#nmCard .cj-option')[i % 3].click();
        const nx = document.getElementById('nmNext'); if (nx) nx.click();
        if (!await T.until(() => N.run.cardIdx === i + 1, 1500)) return { stuck: i };
      }
      return { total, summary: T.seen(document.getElementById('nmSummary')), s: T.last(T.json('sessions_v1')) };
    }, m);
    const ok = r.check('modul-végig:számok:' + m, res.summary && res.s && res.s.questionCount === res.total, JSON.stringify(res));
    r.feature('Gyakorló modulok', 'Dátum, idő, pénz: ' + { read: 'olvasás', say: 'kimondás', hear: 'hallás után' }[m], ok ? 'started' : 'failed');
  } }));
  return jobs;
};

// ── az oldalban fut ──
async function play({ x, mode, level, plans }) {
  const T = window.__T, $ = id => document.getElementById(x + id), bad = []; let asserts = 0, right = 0;
  const ok = (c, m) => { asserts++; if (!c) bad.push(m); return c; };
  const M = { sm: window._sentence, mw: window._measure, tones: window._tones }[x], run = M.run;
  $('Lobby').querySelector(`[data-mode="${mode}"]`).click();
  if (level) $('Lobby').querySelector(`[data-level="${level}"]`).click();
  const NUM = { egy: '一', két: '两', három: '三', négy: '四', öt: '五', hat: '六', hét: '七', nyolc: '八', kilenc: '九', tíz: '十' };
  const pool = x === 'sm' ? (mode === 'build' ? M.BUILDS : M.FILLS) : x === 'tones' ? (mode === 'pairs' ? M.WORDS : M.SYLLABLES)
    : mode === 'sentence' ? M.SENTENCES : M.MW.flatMap(m => m.items);
  const zhOf = it => T.norm(it.zh && it.p ? it.zh.replace('＿', it.p.zh) : it.mw ? it.zh.replace('＿', it.mw) : it.zh);
  if (mode !== 'build') plans.forEach(p => { const z = zhOf(pool[p.at] || {}), w = T.norm(p.count ? p.count.zh : p.zh); ok(z && w.endsWith(z), `a készlet sorrendje eltér az adatokétól: ${w} / ${z}`); });
  $('Start').click();
  // a kör kártyáit a teljes készletre cseréljük; az első (már kirajzolt) kártyát jó válasszal zárjuk
  const first = run.cards[0], at = pool.indexOf(first.item);
  const todo = [Object.assign({}, plans.find(p => p.at === at && p.ok) || Object.assign({}, plans.find(p => p.at === at), { ok: true }))].concat(plans);
  run.cards = [first].concat(plans.map(p => ({ item: pool[p.at] })));
  for (let i = 0; i < todo.length; i++) {
    const p = todo[i], box = $('Card'), label = `${i}. ${p.zh || p.count && p.count.zh}`;
    if (p.order) {
      ok(T.text(box.querySelector('.sm-hu')) === T.norm(p.find.hu), label + ': más mondat látszik');
      ok($('Check').disabled, label + ': üresen is ellenőrizhető');
      p.order.forEach(k => $('Bank').querySelector(`[data-k="${k}"]`).click());
      $('Check').click();
      const got = T.last(run.results);
      ok(got.correct === p.ok, `${label}: a(z) [${p.order}] sorrendet ${got.correct ? 'elfogadta' : 'elutasította'}`);
    } else {
      const btns = [...box.querySelectorAll('.cj-option')];
      const label1 = b => { const e = b.querySelector('.mw-opt-zh'); return e ? e.textContent : T.text(b.querySelector('.mw-opt-phrase')) || (b.querySelector('.tone-opt-name') || {}).textContent || b.querySelector('.tone-opt-n').textContent; };
      const opts = btns.map(label1);
      ok(new Set(opts).size === opts.length && opts.length >= 3, label + ': ismétlődő vagy kevés válasz: ' + opts);
      let isRight;
      if (p.count) {                                         // „ez a két könyv" → 这两本书
        const hu = box.querySelector('.mw-count-hu').textContent.replace(/^(ez|az) a(z)? /, (_, d) => (p.dem = d === 'ez' ? '这' : '那', ''));
        const num = Object.keys(NUM).find(k => hu.startsWith(k + ' '));
        ok(num, label + ': ismeretlen számnév: ' + hu);
        const want = (p.dem || '') + NUM[num] + p.count.mw + p.count.zh; p.dem = '';
        isRight = o => o === want || (NUM[num] === '一' && o === want.replace('一', ''));
      } else isRight = o => p.starts ? o === p.starts : o === p.a;
      const good = btns.filter((b, k) => isRight(opts[k]));
      (p.never || []).forEach(a => ok(!opts.includes(a), `${label}: a szintén helyes „${a}" a rossz válaszok közt van`));
      if (!ok(good.length === 1, `${label}: ${good.length} helyes válasz (${opts})`)) { btns[0].click(); }
      else {
        const b = p.ok ? good[0] : btns.find(b => b !== good[0]);
        b.click();
        ok(b.classList.contains(p.ok ? 'correct' : 'wrong'), `${label}: a ${p.ok ? 'jó' : 'rossz'} választ rosszul értékelte`);
        if (!p.ok) ok(good[0].classList.contains('reveal-correct'), label + ': nem a helyes választ mutatja meg');
      }
    }
    if (p.ok) right++;
    else {
      const fb = $('Feedback');
      ok(T.seen(fb) && (!p.zh || T.text(fb).includes(T.norm(p.zh)) || x === 'mw' && T.text(fb).includes(T.norm(p.zh.slice(1)))), `${label}: a visszajelzésben nincs ott a helyes megoldás`);
      const nx = $('Next'); if (ok(nx, label + ': nincs Következő gomb')) nx.click();
    }
    if (!await T.until(() => run.cardIdx === i + 1, 2500)) { ok(false, label + ': nem lép tovább'); return { bad, asserts, summary: '' }; }
  }
  return { bad, asserts, done: T.seen($('Summary')), right, total: todo.length, score: run.score, session: T.last(T.json('sessions_v1')), summary: $('Summary').innerText };
}
function typing({ mode, level, plans }) {
  const M = window._pinyin, run = M.run;
  document.querySelector(`#pyLobby [data-mode="${mode}"]`).click();
  if (level) document.querySelector(`#pyLobby [data-level="${level}"]`).click();
  document.getElementById('pyStart').click();
  const items = plans.map(p => ({ p, w: M.WORDS.find(w => w.zh === p.word) })).filter(x => x.w);
  run.cards = [run.cards[0]].concat(items.map(x => ({ item: x.w })));
  return { missing: plans.length - items.length, items: [{ zh: run.cards[0].item.zh, kind: 'jeles', py: run.cards[0].item.expected }].concat(items.map(x => ({ zh: x.w.zh, kind: x.p.kind, py: x.w.expected }))) };
}
async function typeOne(typed) {
  const T = window.__T, run = window._pinyin.run, i = run.cardIdx, zh = run.cards[i].item.zh;
  const input = document.getElementById('pyInput');
  input.value = typed; input.dispatchEvent(new Event('input', { bubbles: true }));
  document.querySelector('#pyForm .py-submit').click();
  const ok = T.last(run.results).correct, shown = document.getElementById('pyFeedback').textContent.includes(zh);
  const nx = document.getElementById('pyNext'); if (nx) nx.click();
  await T.until(() => run.cardIdx === i + 1, 2500);
  return { ok, shown };
}
