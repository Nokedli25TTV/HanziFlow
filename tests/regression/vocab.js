// A Szókincs oldal: a kör és az ütemezés, a három irány, a szólap, a keresés és a teljes szólista. Az elvárás az adatokból jön:
// a mentett kártyákat ugyanazzal a motorral, külön dobozban (tests/lib/vocab-box.js) számoljuk újra.
const box = require('../lib/vocab-box'), SAJAT = require('../../szokincs/sajat');
const KEY = 'hanziflow_vocab_v1', norm = py => py.replace(/[\s·'’]/g, '');
const idOf = w => w[0] + '|' + norm(w[1]) + (w[5] > 1 ? '|' + w[5] : '');
const localDay = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000); };
const flip = async page => { await page.click('#vcFlip'); await page.waitForTimeout(290); };

module.exports = function (D) {
  const W = D.HANZIFLOW_VOCAB, S = D.HANZIFLOW_VOCAB_SENTENCES, E = D.HANZIFLOW_VOCAB_EXAMPLES;
  const word = id => W.find(w => idOf(w) === id), jobs = [];
  const card = (w, over) => Object.assign({ s: 5, d: 5, due: localDay() - 1, t: Date.now() - 6 * 86400000, n: 3, l: 0, f: localDay() - 20, L: w[3][0] }, over);
  const state = list => ({ cards: Object.fromEntries(list.map(([w, o]) => [idOf(w), card(w, o)])), lessons: {} });
  const path = { hanziflow_path_v1: { level: 'zero', steps: { 'l0-lesson': { done: true, best: 1, ts: 1 }, 'l1-lesson': { done: true, best: 1, ts: 1 } } } };

  // első használat: kézzel felvett lecke, új szavak, „Újra" szó visszatérése, napi adag, mentett ütemezés
  jobs.push({ name: 'szókincs:első-kör', async run(page, r, t) {
    const srs = { 'lesson:l1:0': { box: 2, reps: 1, lapses: 0, lastTs: 1, nextDueTs: 2 } };
    await t.seed({ hanziflow_srs_v1: srs });
    await t.go('pages/vocab.html?lesson=3');
    let ok = r.check('szókincs:üres:nincs-kör', !(await page.locator('#vcStart').count()), 'elvégzett lecke nélkül is indítható kör');
    await page.click('[data-add="3"]');
    const pool = W.filter(w => w[3].includes(3)), want = Math.min(10, pool.length), first = pool.slice(0, want).map(idOf);
    ok = r.check('szókincs:új-szavak', await page.innerText('#vcFresh') === String(want), await page.innerText('#vcFresh')) && ok;
    await page.click('#vcStart');
    const model = box({ now: Date.now() }).V, given = [1, 3, 4, 2], seenIds = []; let again = 0, guard = 0;
    while (await page.locator('#vcFlip').count() && guard++ < 40) {
      const cur = await page.evaluate(() => ({ id: _vocab.run.queue[0].w.id, again: _vocab.run.queue[0].again }));
      await flip(page);
      if (cur.again) { again++; await page.click('[data-grade="3"]'); continue; }
      const g = given[seenIds.length % 4]; seenIds.push(cur.id);
      const o = model.outcomes(null, 0)[g - 1], shown = await page.innerText(`[data-grade="${g}"] span`);
      ok = r.check('szókincs:időköz:' + cur.id, shown === o.ivl + ' nap', `kiírva: ${shown}, várt: ${o.ivl}`) && ok;
      await page.click(`[data-grade="${g}"]`);
      const s = await t.untilStored(KEY, v => v.cards[cur.id] && v.cards[cur.id].n === 1), c = s.ok && s.value.cards[cur.id];
      ok = r.check('szókincs:mentve:' + cur.id, c && c.s === o.s && c.d === o.d && c.due === localDay() + o.ivl && c.f === localDay(), s.detail || JSON.stringify(c)) && ok;
    }
    const missed = seenIds.filter((x, i) => given[i % 4] === 1).length;
    ok = r.check('szókincs:sor', seenIds.join() === first.join() && again === missed, `szavak: ${seenIds}; várt: ${first}; visszatérő: ${again}/${missed}`) && ok;
    const end = await t.stored(), log = JSON.parse(end.hanziflow_sessions_v1), cards = JSON.parse(end[KEY]).cards;
    ok = r.check('szókincs:napló', log.length === 1 && log[0].module === 'vocab' && log[0].questionCount === want && log[0].correctCount === want - missed && !log[0].partial, JSON.stringify(log)) && ok;
    ok = r.check('szókincs:egy-válasz', Object.values(cards).every(c => c.n === 1), 'a visszatérő szó újra beleszámított az ütemezésbe') && ok;
    ok = r.check('szókincs:leckeismétlés-érintetlen', end.hanziflow_srs_v1 === JSON.stringify(srs) && !end.hanziflow_path_v1, 'a szókincs-kör hozzányúlt a leckékhez vagy az úthoz') && ok;
    await page.click('#vcBackBtn');
    ok = r.check('szókincs:napi-adag', await page.innerText('#vcFresh') === '0' && !(await page.locator('#vcStart').count()), 'a napi adag után is maradt új szó') && ok;
    r.feature('Szókincs', 'első kör: új szavak, ütemezés, napi adag', ok ? 'verified' : 'failed');
  } });

  // ismétlés mindhárom irányban, csak billentyűzettel; a kártya az irány szerinti oldalt mutatja
  const due = ['水|shuǐ', '老师|lǎoshī', '长|cháng', '包|bāo|2'].map(word);
  [['zh', 'írásjegy → jelentés'], ['hu', 'jelentés → írásjegy'], ['audio', 'hang → jelentés']].forEach(([dir, label]) => jobs.push({ name: 'szókincs:irány:' + dir, options: { viewport: { width: 1280, height: 800 } }, async run(page, r, t) {
    const seed = state(due.map(w => [w]));
    await t.seed({ [KEY]: seed, hanziflow_vocab_settings_v1: { dir, perDay: 0, size: 10 } });
    await t.go('pages/vocab.html');
    let ok = r.check('szókincs:esedékes:' + dir, await page.innerText('#vcDue') === '4', await page.innerText('#vcDue'));
    await page.click('#vcStart');
    const got = {};
    for (let i = 0; i < 4; i++) {
      const id = await page.evaluate(() => _vocab.run.queue[0].w.id), w = word(id), front = await page.innerText('.vc-front'), ex = S[E[W.indexOf(w)]];
      const flat = front.replace(/\s/g, ''), twin = W.some(x => x !== w && x[0] === w[0]);
      const fine = dir === 'zh' ? flat.includes(w[0]) && !front.includes(w[2]) && !front.includes(norm(w[1])) && (!twin || (front.includes(w[4]) && flat.includes(ex[0].replace(/\{([^|]+)\|[^}]+\}/g, '$1').replace(/\s/g, ''))))
        : dir === 'hu' ? front.includes(w[2]) && !flat.includes(w[0]) : !flat.includes(w[0]) && !front.includes(w[2]);
      ok = r.check(`szókincs:előlap:${dir}:${id}`, fine, front) && ok;
      await page.keyboard.press(i % 2 ? ' ' : 'Enter');
      await page.waitForTimeout(290);
      const back = await page.innerText('#vcCard'), g = i + 1;
      ok = r.check(`szókincs:hátlap:${dir}:${id}`, back.includes(w[2]) && back.replace(/[\s’]/g, '').includes(norm(w[1])) && back.includes(ex[1]), back) && ok;
      await page.keyboard.press(String(g === 1 ? 4 : g));
      got[id] = g === 1 ? 4 : g;
    }
    const s = await t.untilStored(KEY, v => Object.values(v.cards).every(c => c.n === 4)), V = box({ now: Date.now() }).V;
    const bad = due.filter(w => { const o = V.outcomes({ s: 5, d: 5 }, 6)[got[idOf(w)] - 1], c = s.value.cards[idOf(w)]; return !c || Math.abs(c.s - o.s) > 1e-8 || c.due !== localDay() + o.ivl; });
    ok = r.check('szókincs:ütemezés:' + dir, s.ok && !bad.length, s.detail || bad.map(idOf).join()) && ok;
    r.feature('Szókincs', 'ismétlés billentyűzettel: ' + label, ok ? 'verified' : 'failed');
  } }));

  // a példamondat nélküli kártya ugyanúgy tanulható: sorra kerül, mindhárom irányban kérdezhető, menti az ütemezést, és nincs rajta üres mondatrész.
  // Most minden kártyának van mondata, új szónak viszont lehet, hogy nem lesz: a próba négy kártyáról leveszi a mondatot (az egyik azonos írású párja is van).
  const bare = ['妈|mā', '花|huā|2', '秘密|mìmì', '肚子|dùzi'].map(word);
  const bareNet = { off: false, files: { 'js/data/vocab-examples.js': `const HANZIFLOW_VOCAB_SENTENCES = ${JSON.stringify(S)}, HANZIFLOW_VOCAB_EXAMPLES = ${JSON.stringify(E.map((x, i) => bare.includes(W[i]) ? -1 : x))};` } };
  ['zh', 'hu', 'audio'].forEach(dir => jobs.push({ name: 'szókincs:mondat-nélkül:' + dir, net: bareNet, async run(page, r, t) {
    await t.seed({ [KEY]: state(bare.map(w => [w])), hanziflow_vocab_settings_v1: { dir, perDay: 0, size: 10 } });
    await t.go('pages/vocab.html');
    let ok = r.check('szókincs:mondat-nélkül:van-ilyen', await page.innerText('#vcDue') === '4' && await page.evaluate(ids => ids.every(id => _vocab.WORDS.find(w => w.id === id).ex === null), bare.map(idOf)), 'nincs esedékes, mondat nélküli kártya');
    await page.click('#vcStart');
    for (let i = 0; i < bare.length; i++) {
      const id = await page.evaluate(() => _vocab.run.queue[0].w.id), w = word(id), front = await page.innerText('.vc-front');
      const twin = W.some(x => x !== w && x[0] === w[0]), asked = dir === 'zh' ? front.replace(/\s/g, '').includes(w[0]) && (!twin || front.includes(w[4])) : dir === 'hu' ? front.includes(w[2]) : await page.locator('.vc-front [data-say]').count() === 1;
      await flip(page);
      const back = await page.innerText('#vcCard'), empty = await page.locator('.vc-ex, [data-say=""]').count();
      ok = r.check(`szókincs:mondat-nélkül:${dir}:${id}`, asked && back.includes(w[2]) && back.replace(/[\s’]/g, '').includes(norm(w[1])) && !empty, `előlap: ${front}; hátlap: ${back}; üres mondatrész: ${empty}`) && ok;
      await page.click('[data-grade="3"]');
    }
    const s = await t.untilStored(KEY, v => Object.values(v.cards).every(c => c.n === 4));
    ok = r.check('szókincs:mondat-nélkül:mentve:' + dir, s.ok && Object.values(s.value.cards).every(c => c.due > localDay()), s.detail) && ok;
    r.feature('Szókincs', 'mondat nélküli kártya ismétlése (' + dir + ')', ok ? 'verified' : 'failed');
  } }));

  // a jóváhagyott saját mondatok a legkisebb telefonon: mindegyik a saját szólapján, a fordításával, meghallgathatóan, és semmi nem lóg ki
  jobs.push({ name: 'szókincs:saját-mondatok', options: { viewport: { width: 320, height: 640 } }, async run(page, r, t) {
    const want = Object.keys(SAJAT).filter(id => SAJAT[id][4] === 'jóváhagyva').map(id => [id, SAJAT[id][0].replace(/\{([^|{}]+)\|[^{}]+\}/g, '$1'), SAJAT[id][1], word(id)[3][0]]);
    await t.go('pages/vocab.html');
    const got = await page.evaluate(async want => {
      const out = [], box = document.getElementById('vcSheet'), wait = async f => { for (let i = 0; i < 100 && !f(); i++) await new Promise(ok => setTimeout(ok, 10)); return f(); };
      const levels = HANZIFLOW_LEVEL_WORDS, row = id => [...document.querySelectorAll('.vc-word')].find(b => b.dataset.id === id);
      for (const [id, zh, hu, no] of want) {
        document.querySelectorAll('.vc-level')[levels.findIndex(l => no >= l.from && no < l.from + l.words.length)].click();
        const b = await wait(() => { document.querySelectorAll('.vc-lesson').forEach(d => { if (+d.dataset.no === no) d.open = true; }); return row(id); });
        if (!b) { out.push([id, 'nincs a listában']); continue; }
        b.click();
        const ex = box.querySelectorAll('.vc-ex'), e = ex[0], bare = e && e.querySelector('.vc-ex-zh').cloneNode(true);
        if (bare) bare.querySelectorAll('rt, rp').forEach(x => x.remove());
        const say = e && e.querySelector('[data-say]').dataset.say, small = e && [...e.querySelectorAll('*')].filter(x => x.getBoundingClientRect().right > innerWidth + 0.5).length;
        if (ex.length !== 1 || bare.textContent.replace(/\s/g, '') !== zh || e.querySelector('.vc-ex-hu').textContent !== hu || say.replace(/\s/g, '') !== zh || small || box.scrollWidth > box.clientWidth) out.push([id, ex.length, bare && bare.textContent, say, small, box.scrollWidth - box.clientWidth]);
        box.querySelector('[data-act="close"]').click();
        await wait(() => !box.open);
      }
      return out;
    }, want);
    const ok = r.check('szókincs:saját-mondatok', want.length === 95 && !got.length, want.length + ' mondatból hibás: ' + JSON.stringify(got.slice(0, 5)));
    r.feature('Szókincs', 'a jóváhagyott saját mondatok a szólapon', ok ? 'verified' : 'failed');
  } });

  // szólap és keresés
  jobs.push({ name: 'szókincs:szólap', async run(page, r, t) {
    await t.seed(path);
    await t.go('pages/vocab.html');
    const find = async q => { await page.fill('#vcSearch', q); await page.waitForTimeout(220); return page.$$eval('.vc-word', a => a.map(x => x.dataset.id)); };
    let ok = true;
    for (const [q, id] of [['老师', '老师|lǎoshī'], ['laoshi', '老师|lǎoshī'], ['zhang', '长|zhǎng'], ['anyos', null], ['viz', '水|shuǐ'], ['还', '还|huán']]) {
      const ids = await find(q), hu = q.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const bad = ids.filter(x => { const w = word(x), p = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return !(w[0].includes(q) || p(norm(w[1])).startsWith(hu) || p(w[2]).includes(hu)); });
      ok = r.check('szókincs:keresés:' + q, !bad.length && (!id || ids.includes(id)), JSON.stringify(ids.slice(0, 8))) && ok;
    }
    await find('长');
    await page.click('.vc-word[data-id="长|zhǎng"]');
    const w = word('长|zhǎng'), text = await page.innerText('#vcSheet');
    ok = r.check('szókincs:szólap-tartalom', text.includes(w[2]) && text.includes('zhǎng') && text.includes(S[E[W.indexOf(w)]][1]) && text.includes('cháng'), text) && ok;
    const links = await page.$$eval('.vc-sheet-ls a', a => a.map(x => new URL(x.href).searchParams.get('id')));
    ok = r.check('szókincs:leckehivatkozás', links.join() === w[3].map(n => 'l' + n).join(), links.join()) && ok;
    await page.click('[data-act="a"]');
    ok = r.check('szókincs:felvétel', (await t.untilStored(KEY, v => v.cards['长|zhǎng'] && v.cards['长|zhǎng'].a === 1)).ok, 'nem mentődött') && ok;
    await page.click('[data-act="k"]');
    ok = r.check('szókincs:már-tudom', (await t.untilStored(KEY, v => v.cards['长|zhǎng'].k === 1)).ok && (await page.innerText('.vc-sheet-s')).startsWith('Tudom'), 'nem mentődött') && ok;
    await page.click('[data-act="k"]');
    ok = r.check('szókincs:visszavonás', (await t.untilStored(KEY, v => !v.cards['长|zhǎng'].k)).ok, 'nem vonható vissza') && ok;
    await page.keyboard.press('Escape');
    ok = r.check('szókincs:bezárás', !(await page.locator('#vcSheet[open]').count()), 'Esc nem zárja be') && ok;
    r.feature('Szókincs', 'keresés, szólap, „Már tudom", felvétel', ok ? 'verified' : 'failed');
  } });

  // minden lecke szólistája, telefonon: a sorok száma és szövege az adatokból, túllógás nélkül
  jobs.push({ name: 'szókincs:szólista', options: { viewport: { width: 360, height: 760 } }, async run(page, r, t) {
    await t.go('pages/vocab.html');
    const rows = await page.evaluate(async () => {
      const out = {}; let over = 0;
      for (let i = 0; i < document.querySelectorAll('.vc-level').length; i++) {
        document.querySelectorAll('.vc-level')[i].click();
        for (const d of document.querySelectorAll('.vc-lesson')) d.open = true;
        await new Promise(f => setTimeout(f, 80));
        document.querySelectorAll('.vc-lesson').forEach(d => { out[d.dataset.no] = [d.querySelector('strong').textContent].concat([...d.querySelectorAll('.vc-word')].map(b => b.dataset.id + '=' + b.querySelector('.vc-word-hu').textContent)); });
        over = Math.max(over, document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('.vc-word')].map(b => b.scrollWidth - b.clientWidth));
      }
      return { out, over };
    });
    let ok = r.check('szókincs:szólista-túllógás', rows.over <= 1, rows.over + ' px');
    D.HANZIFLOW_COURSE.forEach(L => {
      const want = W.filter(w => w[3].includes(L.no)).map(w => idOf(w) + '=' + w[2]), got = rows.out[L.no] || [];
      ok = r.check('szókincs:szólista:' + L.id, got[0] && got.slice(1).join('\n') === want.join('\n'), `${got.length - 1} sor, várt: ${want.length}`) && ok;
    });
    r.feature('Szókincs', 'a 110 lecke és az előkészítő szólistája', ok ? 'verified' : 'failed');
  } });

  // kezdőlap: a „Ma esedékes" szókincssora és a szintenkénti sáv; a számok egyeznek a Szókincs oldallal (a közös kártya próbája: today.js)
  jobs.push({ name: 'szókincs:kezdőlap', async run(page, r, t) {
    const list = W.filter(w => w[3][0] <= 1), st = state([[list[0]], [list[1], { due: localDay() + 3 }], [list[2], { s: 40, due: localDay() + 9 }]]);
    st.cards[idOf(list[3])] = { k: 1, L: list[3][3][0], m: 5 };
    await t.seed(Object.assign({ [KEY]: st }, path));
    await t.go('index.html');
    const home = await page.evaluate(() => ({ n: document.querySelector('[data-kind="vocab"] strong').textContent, fresh: document.querySelector('[data-kind="vocab"] small').textContent, level: document.querySelector('.dash-levels li').innerText,
      bar: [...document.querySelectorAll('.dash-levels li')[0].querySelectorAll('.vc-bar span')].map(x => x.className + ':' + Math.round(parseFloat(x.style.width) * 2.12)) }));
    const all = list.length, open = all - 4, fresh = Math.min(10, open);
    let ok = r.check('szókincs:kezdőlap-szám', home.n === '1' && home.fresh === `+ ${fresh} új szó`, JSON.stringify(home));
    ok = r.check('szókincs:kezdőlap-sáv', home.bar.join() === `is-known:2,is-learn:2,is-open:${open}` && home.level.includes(all + ' / 212 szó'), JSON.stringify(home)) && ok;
    await page.click('#todayGo');
    await page.waitForURL(/vocab\.html/);
    ok = r.check('szókincs:azonos-szám', +(await page.innerText('#vcDue')) + +(await page.innerText('#vcFresh')) === 1 + fresh, 'a két oldal mást mutat') && ok;
    r.feature('Szókincs', 'kezdőlapi kártya és szintenkénti állapot', ok ? 'verified' : 'failed');
  } });
  return jobs;
};
