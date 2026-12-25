// A dolgozat és a próbavizsga közös kerete (HanziFlowPaper): kérdések áttekintése, beadás üres kérdésekkel, lejáró idő, kilépés, szűrő.
// A pontszám és a jegy helyességét a quiz/play-tests.js nézi; itt a menet és a válaszok megmaradása a kérdés.
const KIND = [['dolgozat', 'tests', 'ts', '_tests', '#tsLobby [data-test]'], ['próbavizsga', 'exam', 'ex', '_exam', '#exStart']];

// minden jelölt kínai szöveg a vizsga- és modulkészletből, telefonnyi hasábban: sehol nem fut ki, és írásjel nem kerül sor elejére
const texts = D => {
  const out = new Set(), walk = v => { if (typeof v === 'string') { if (/\{[^|{}]+\|/.test(v)) out.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  Object.keys(D).filter(k => /EXAM|MEASURE|SENTENCE|NUMBERS/.test(k)).forEach(k => walk(D[k]));
  return [...out];
};
const wrapJob = D => ({ name: 'kínai szöveg tördelése', async run(page, r, t) {
  await t.go('pages/exam.html');
  const all = texts(D);
  const res = await page.evaluate(list => {
    const box = document.createElement('div'), wide = [], head = [];
    box.style.cssText = 'position:absolute;left:0;top:0;width:270px;font-size:20px;line-height:2.2'; document.body.appendChild(box);
    list.forEach(s => {
      box.innerHTML = HanziFlowZh.rich(s);
      const R = box.getBoundingClientRect().right + 1;
      if ([...box.querySelectorAll('ruby')].some(e => e.getBoundingClientRect().right > R)) wide.push(s.slice(0, 40));
      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) if (/[，。！？、；：”’）]/.test(n.data[i])) {
        const g = document.createRange(); g.setStart(n, i); g.setEnd(n, i + 1);
        const b = g.getBoundingClientRect(); if (b.left < 2 && b.top > 30) head.push(s.slice(0, 40));
      }
    });
    box.remove(); return { wide, head };
  }, all);
  r.count(all.length * 2);
  const a = r.check('szöveg:elfér', all.length > 500 && !res.wide.length, `${res.wide.length} / ${all.length}, pl. ${res.wide.slice(0, 3).join(' | ')}`);
  const b = r.check('szöveg:írásjel nem sor elején', !res.head.length, `${res.head.length}, pl. ${res.head.slice(0, 3).join(' | ')}`);
  r.feature('Vizsgakeret', 'a kínai szöveg tördelése telefonon', a && b ? 'verified' : 'failed');
} });

module.exports = D => [wrapJob(D)].concat(KIND.flatMap(([name, file, id, api, start]) => {
  const sheet = '.paper-sheet', state = page => page.evaluate(a => { const r = window[a].run; return { idx: r.idx, n: r.qs.length, done: r.finished, answers: r.qs.map(q => q.answer) }; }, api);
  const open = async (page, t) => { await t.go(`pages/${file}.html`); await page.locator(start).first().click(); await page.waitForSelector(`#${id}Card .ex-option`); };
  const log = page => page.evaluate(() => JSON.parse(localStorage.getItem('hanziflow_sessions_v1') || '[]').map(s => [s.questionCount, !!s.partial]));
  const job = (what, run) => ({ name: `${name}:${what}`, options: { viewport: { width: 360, height: 740 } }, async run(page, r, t) {
    let ok = true; const chk = (i, c, d) => { ok = r.check(`${name}:${what}:${i}`, c, typeof d === 'string' ? d : JSON.stringify(d)) && ok; };
    await open(page, t); await run(page, chk, t);
    r.feature('Vizsgakeret', `${name}: ${what}`, ok ? 'verified' : 'failed');
  } });
  return [
    job('áttekintő és beadás', async (page, chk) => {
      await page.locator(`#${id}Card .ex-option`).nth(1).click();
      await page.click(`#${id}Map`);
      const nums = page.locator(sheet + ' .paper-num'), n = (await state(page)).n;
      chk('minden kérdés ott van', await nums.count() === n, `${await nums.count()} / ${n}`);
      chk('a megválaszolt jelölve', await page.locator(sheet + ' .is-done').count() === 1);
      chk('menet közben nincs beadás', await page.locator('#paperSubmit').count() === 0);
      await nums.nth(4).click();
      let s = await state(page);
      chk('ugrás a kérdésre', s.idx === 4 && s.answers[0] === 1 && await page.locator(sheet).count() === 0, s);
      await page.click(`#${id}Map`); await page.keyboard.press('Escape');
      await page.waitForSelector(sheet, { state: 'detached', timeout: 2000 }).catch(() => {});
      chk('Esc bezárja', await page.locator(sheet + ', .hf-exit-backdrop').count() === 0 && (await state(page)).idx === 4);
      await page.click(`#${id}Map`); await nums.nth(n - 1).click();
      await page.click(`#${id}Next`);
      chk('üres kérdésekre rákérdez', (await page.locator('#paperSheetT').textContent()).startsWith(`${n - 1} kérdésre`) && !(await state(page)).done);
      await page.click('#paperBack');
      chk('a Folytatom nem ad be', !(await state(page)).done && await page.locator(sheet).count() === 0);
      await page.click(`#${id}Next`); await page.click('#paperSubmit');
      s = await state(page);
      chk('beadva', s.done && await page.locator(`#${id}Result .ex-verdict`).isVisible());
      chk('napló', JSON.stringify(await log(page)) === `[[${n},false]]`, await log(page));
    }),
    job('minden kérdés elfér', async (page, chk) => {        // pinyin nélkül és pinyinnel, telefonon: semmi nem lóg ki a kártyából
      const bad = await page.evaluate(a => {
        const A = window[a], pre = a === '_exam' ? 'ex' : 'ts', out = [], rt = document.getElementById(pre + 'Runtime');
        [1, 3, 6].forEach(lv => [true, false].forEach(py => {
          document.getElementById(pre + 'Back')?.click();
          A.settings.level = a === '_exam' ? 'hsk' + lv : lv;
          if (a === '_exam') A.startExam(); else A.startTest(A.TESTS.find(t => t.level === lv && t.final).id);
          rt.classList.toggle('ex-nopy', !py);
          A.run.qs.forEach((q, i) => {
            A.go(i - A.run.idx);
            const card = document.getElementById(pre + 'Card'), R = card.getBoundingClientRect().right - 8;
            document.getElementById('exTranscript')?.classList.remove('hidden');
            const wide = [...card.querySelectorAll('*')].find(e => e.getBoundingClientRect().right > R);
            if (wide) out.push(`HSK ${lv}, pinyin ${py ? 'van' : 'nincs'}, ${i + 1}.: ${wide.className || wide.tagName}`);
          });
        }));
        return out;
      }, api);
      chk('telefonon', !bad.length, bad.length + ' helyen, pl. ' + bad.slice(0, 4).join(' | '));
    }),
    job('átnézés szűrője', async (page, chk) => {
      const right = await page.evaluate(a => { const r = window[a].run; r.qs.forEach((q, i) => { if (!q.options || !q.options.length) return; q.answer = i % 2 ? q.right : (q.right + 1) % q.options.length; }); window[a][a === '_exam' ? 'finishExam' : 'finishTest'](); return r.qs.filter(q => q.options && q.answer === q.right).length; }, api);
      await page.click(`#${id}ReviewBtn`);
      const vis = () => page.locator(`#${id}Review .ex-ritem:visible`).count(), n = (await state(page)).n;
      chk('először csak a hibás', await vis() === n - right, `${await vis()} látszik, ${n - right} hibás`);
      await page.locator(`#${id}Review [data-only=""]`).click();
      chk('mind', await vis() === n, `${await vis()} / ${n}`);
    }),
    job('lejáró idő', async (page, chk) => {
      await page.locator(`#${id}Card .ex-option`).first().click();
      await page.click(`#${id}Exit`);                       // közben nyitva a kilépés-kérdés: a lejárat ezt is bezárja
      await page.evaluate(a => { window[a].run.deadline = Date.now() - 1; }, api);
      await page.waitForSelector(`#${id}Result .ex-verdict`, { timeout: 4000 }).catch(() => {});
      const s = await state(page);
      chk('magától beadja', s.done && (await page.locator(`#${id}Result`).textContent()).includes('Lejárt az idő'), s);
      chk('nem marad nyitott lap', await page.locator('.hf-exit-backdrop, ' + sheet).count() === 0);
      chk('napló', JSON.stringify(await log(page)) === `[[${s.n},false]]`, await log(page));
    }),
    job('kilépés', async (page, chk) => {
      await page.locator(`#${id}Card .ex-option`).first().click();
      await page.click(`#${id}Exit`);
      chk('saját szöveg', /próbavizsgából|dolgozatból/.test(await page.locator('.hf-exit-title').textContent()));
      await page.click('.hf-exit-no');
      chk('Folytatom', !(await state(page)).done && await page.locator(`#${id}Card`).isVisible());
      await page.click(`#${id}Exit`); await page.click('.hf-exit-yes');
      await page.waitForTimeout(100);
      chk('vissza a listához', await page.locator(`#${id}Lobby`).isVisible() && !(await page.evaluate(() => document.body.classList.contains('round-active'))));
      chk('részeredmény a naplóban, eredmény nélkül', JSON.stringify(await log(page)) === '[[1,true]]' && !(await page.evaluate(f => localStorage.getItem(`hanziflow_${f}_profile_v1`), file)), await log(page));
    })
  ];
}));
