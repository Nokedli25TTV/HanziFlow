// Minden oldal megnyitása mobil és asztali méretben, világos és sötét témában: betöltődik-e, van-e JS-hiba,
// kilátszó {汉字|pinyin} jelölés, „undefined" vagy vízszintes túllógás. Ez CSAK betöltés: a működést a kvíztesztek nézik.
const { read } = require('../lib/load');
const VIEWS = [['mobil', { width: 360, height: 760 }], ['asztali', { width: 1280, height: 800 }]];
const PAGES = [['index.html', 'homeMain'], ['pages/path.html', 'pathMain'], ['pages/lesson.html?id=l1', 'lessonMain'], ['pages/vocab.html', 'vocabMain'], ['pages/tones.html', 'tonesMain'], ['pages/pinyin.html', 'pinyinMain'],
  ['pages/measure.html', 'measureMain'], ['pages/sentence.html', 'sentenceMain'], ['pages/numbers.html', 'numbersMain'], ['pages/exam.html', 'examMain'],
  ['pages/tests.html', 'testsMain'], ['pages/stats.html', 'statsMain'], ['pages/modules.html', null], ['pages/login.html', null], ['pages/register.html', null]];

module.exports = function (D, P, inScope) {
  const jobs = [];
  VIEWS.forEach(([vn, viewport]) => ['light', 'ink'].forEach(theme => jobs.push({
    name: `oldalak:${vn}:${theme}`, options: { viewport },
    async run(page, r, t) {
      await page.addInitScript(th => localStorage.setItem('hanziflow_theme', th), theme);
      for (const [url, main] of PAGES) {
        await t.go(url);
        const s = await page.evaluate(look, main);
        const id = `${url}:${vn}:${theme}`;
        const ok = [r.check('oldal-tartalom:' + id, s.main && s.chars > 60, `${s.chars} betű, fő rész: ${s.main}`),
          r.check('oldal-jelölés:' + id, !s.raw, s.raw), r.check('oldal-túllógás:' + id, s.over <= 1, s.over + ' px'),
          r.check('oldal-téma:' + id, s.ink === (theme === 'ink'), 'nem a kért téma látszik')].every(Boolean);
        r.feature('Oldalak', `${url.split('?')[0]} (${vn}, ${theme === 'ink' ? 'sötét' : 'világos'})`, ok ? 'loaded' : 'failed');
      }
    }
  })));

  // A legkisebb telefon, a saját betűnkkel és a tartalék betűvel is. A tesztek hálózat nélkül futnak, így a készülék betűje látszik, és az gépenként más széles:
  // a megnyújtott betűköz (kb. 20%) ezt géptől függetlenül utánozza.
  jobs.push({ name: 'oldalak:legkisebb', options: { viewport: { width: 320, height: 640 } }, async run(page, r, t) {
    const done = { best: 0.9, done: true, ts: 1 };                       // az út elején jár: itt nyitva van a teljes szélességű kanyar
    await t.seed(Object.assign(JSON.parse(read('tests/fixtures/regi-mentes.json')), { hanziflow_path_v1: { level: 'zero', steps: { 'l0-lesson': done, 'l1-lesson': done } } }));
    const width = () => page.evaluate(() => { document.getAnimations().forEach(x => { try { x.finish(); } catch (e) {} });       // a beúszás alatt a kanyarok még nincsenek a helyükön
      const over = document.documentElement.scrollWidth - innerWidth; return { over, who: over <= 0 ? '' : [...document.querySelectorAll('main *')].filter(n => n.getBoundingClientRect().right > innerWidth + 0.5).slice(0, 3).map(n => n.tagName + '.' + n.className).join(' | ') }; });
    for (const [url] of PAGES) {
      await t.go(url);
      const own = await width();
      await page.addStyleTag({ content: '* { letter-spacing: 0.12em !important; }' });
      const wide = await width();
      r.check('oldal-legkisebb:' + url, own.over <= 0, `${own.over} px: ${own.who}`); r.check('oldal-legkisebb-széles-betű:' + url, wide.over <= 0, `${wide.over} px: ${wide.who}`);
    }
  } });

  // a leckék minden lapja, mobil méretben: látszik-e, és nem lóg-e túl
  D.HANZIFLOW_COURSE.filter(inScope).forEach((l, i) => jobs.push({
    name: 'leckelapok:' + l.id, options: { viewport: i % 2 ? VIEWS[0][1] : { width: 390, height: 844 } },
    async run(page, r, t) {
      await t.go('pages/lesson.html?id=' + l.id);
      const s = await page.evaluate(async () => {
        const L = window._lesson, bad = [], reading = n => (n.parentElement.closest('p, li, div') || n.parentElement).textContent.trim().slice(0, 30);
        for (let i = 0; i < L.steps.laps.length; i++) {
          L.showLap(i);
          const els = L.steps.laps[i].els, text = els.map(e => e.innerText).join(' ');
          if (!els.every(e => e.getClientRects().length)) bad.push(`${i + 1}. lap nem látszik`);
          if (text.trim().length < 15) bad.push(`${i + 1}. lap üres`);
          if (/\{[^}]*\||\|[^{]*\}|undefined|NaN|\[object/.test(text)) bad.push(`${i + 1}. lap: kilátszó jelölés: ` + text.match(/.{0,20}(\{[^}]*\||undefined|NaN|\[object).{0,20}/));
          const over = document.documentElement.scrollWidth - innerWidth;
          if (over > 1) bad.push(`${i + 1}. lap ${over} px-szel túllóg`);
          // egy szó (jelölés) nem törhet ketté a sor végén
          els.forEach(el => el.querySelectorAll('.zh-w').forEach(w => {
            const tops = [...w.querySelectorAll('ruby')].map(x => Math.round(x.getBoundingClientRect().bottom));
            if (tops.length > 1 && Math.max(...tops) - Math.min(...tops) > 12) bad.push(`${i + 1}. lap: kettétört szó: ` + w.textContent);
          }));
          // kerül-e írásjel egyedül a sor elejére (a ruby után a böngésző engedné a törést)
          els.forEach(el => {
            const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
            while ((n = tw.nextNode())) {
              const before = n.previousSibling || n.parentElement.previousSibling;
              if (!/^[，。！？、；：”]/.test(n.data) || !before || before.nodeType !== 1 || !n.parentElement.getClientRects().length) continue;
              const range = document.createRange(); range.setStart(n, 0); range.setEnd(n, 1);
              const mark = range.getBoundingClientRect();
              if (mark.width && mark.top > before.getBoundingClientRect().bottom - 4) bad.push(`${i + 1}. lap: írásjel a sor elején: ` + reading(n));
            }
          });
        }
        return { laps: L.steps.laps.length, bad };
      });
      r.count(s.laps * 5);
      const ok = r.check('leckelapok:' + l.id, s.laps >= 10 && !s.bad.length, `${s.laps} lap; ` + s.bad.slice(0, 4).join(' | '));
      r.feature('Leckék lapjai (minden lap, mobil)', l.id, ok ? 'loaded' : 'failed');
    }
  }));

  // a Service Worker futását nem próbáljuk, csak azt, hogy a gyorsítótárba szánt fájlok léteznek-e
  jobs.push({ name: 'sw-lista', async run(page, r) {
    const src = read('sw.js'), list = (src.match(/['"](?:\.\/)?((?:pages|js|css|img)\/[\w./-]+|index\.html|manifest\.webmanifest)['"]/g) || []).map(x => x.slice(1, -1).replace(/^\.\//, ''));
    r.check('sw:lista', list.length > 10, 'nem találtam fájllistát a sw.js-ben');
    list.forEach(f => { let ok = true; try { read(f); } catch (e) { ok = false; } r.check('sw:fájl:' + f, ok, 'nincs ilyen fájl'); });
  } });
  return jobs;
};
function look(main) {
  const m = main ? document.getElementById(main) : document.querySelector('main, .auth-card');
  const text = document.body.innerText, raw = text.match(/.{0,20}(\{[^}\n]*\|[^}\n]*\}|undefined|\bNaN\b|\[object).{0,20}/);
  return { main: !!m && m.getClientRects().length > 0, chars: text.trim().length, raw: raw ? raw[0] : '', over: document.documentElement.scrollWidth - innerWidth, ink: document.documentElement.classList.contains('theme-ink') };
}
module.exports.PAGES = PAGES;
