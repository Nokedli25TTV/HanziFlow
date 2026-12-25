// Az indítógomb elérhetősége: a gyakorlóoldalakon a legkisebb telefonon is, görgetés nélkül, teljes egészében látszik, nem takarja
// semmi (az alsó menü sem), és valódi érintésre elindul a kör. A legalsó beállítás a gomb alól kigörgethető.
const PAGES = [['tones', 'tones', '[data-mode]'], ['pinyin', 'py', '[data-level]'], ['measure', 'mw', '[data-level]'], ['sentence', 'sm', '[data-level]'],
  ['numbers', 'nm', '[data-topic]'], ['exam', 'ex', '[data-level]']];
const VIEWS = [[320, 568], [360, 640], [375, 667], [390, 844], [844, 390], [820, 1100], [1280, 800]];

// a gomb öt pontja a képernyőn van-e, és tényleg a gomb áll-e legfelül
const covered = sel => {
  const el = document.querySelector(sel), b = el.getBoundingClientRect(), bad = [];
  [[.5, .5], [.03, .15], [.97, .15], [.03, .85], [.97, .85]].forEach(([x, y]) => {
    const px = b.left + b.width * x, py = b.top + b.height * y, top = document.elementFromPoint(px, py);
    if (!top || !(el === top || el.contains(top))) bad.push(`${Math.round(px)},${Math.round(py)}: ${top ? top.className || top.tagName : 'képernyőn kívül'}`);
  });
  return bad;
};

module.exports = () => VIEWS.map(([width, height]) => ({
  name: `indítógomb:${width}×${height}`, options: { viewport: { width, height }, hasTouch: true }, async run(page, r, t) {
    let ok = true;
    for (const [file, id, options] of PAGES) {
      const tag = `${file}:${width}×${height}`;
      await t.go(`pages/${file}.html`);
      const bad = await page.evaluate(covered, `#${id}Start`);
      ok = r.check('indítógomb:látszik:' + tag, !bad.length, bad.join(' | ')) && ok;
      // a legalsó választó a gomb és a menü közül kigörgethető, és kattintható
      const last = await page.evaluate(({ id, options }) => {
        const all = document.querySelectorAll(`#${id}Lobby ${options}`), el = all[all.length - 1];
        el.scrollIntoView({ block: 'center' });
        const b = el.getBoundingClientRect(), top = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        return top && (el === top || el.contains(top)) ? '' : 'takarja: ' + (top ? top.className || top.tagName : 'semmi');
      }, { id, options });
      ok = r.check('indítógomb:választó:' + tag, !last, last) && ok;
      await page.evaluate(() => window.scrollTo(0, 0));
      if (!bad.length) {
        const b = await page.locator(`#${id}Start`).boundingBox();
        await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
        const started = await page.waitForSelector(`#${id}Runtime:not(.hidden)`, { timeout: 3000 }).then(() => true, () => false);
        ok = r.check('indítógomb:indul:' + tag, started, 'az érintésre nem indult el') && ok;
      }
    }
    r.feature('Indítógomb', `${width}×${height}`, ok ? 'verified' : 'failed');
  }
}));
