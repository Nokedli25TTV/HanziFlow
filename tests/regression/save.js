// Az arculatváltás előtti változat (d7fb80e) mentésével nyitjuk meg a mostani appot: minden szinkronizált kulcs
// tartalma betűre ugyanaz marad-e minden oldal megnyitása után, és az app jól olvassa-e ki belőle a haladást.
// A tests/fixtures/regi-mentes.json-t a régi app írta, próbakörökkel; valódi tanulói adat nincs benne.
const { read } = require('../lib/load');
const { PAGES } = require('./pages');
const KEYS = read('js/sync.js').match(/EXACT_KEYS = \[([\s\S]*?)\];/)[1].match(/'hanziflow_\w+'/g).map(k => k.slice(1, -1));

module.exports = function (D, P, inScope) {
  const save = JSON.parse(read('tests/fixtures/regi-mentes.json')), held = KEYS.filter(k => k in save);
  const raw = k => JSON.stringify(save[k]);
  return [['mobil', { width: 390, height: 844 }], ['asztali', { width: 1280, height: 800 }]].map(([vn, viewport]) => ({
    name: 'régi-mentés:' + vn, options: { viewport }, async run(page, r, t) {
      await t.seed(save);
      let ok = r.check('régi-mentés:kulcsok:' + vn, held.length >= 11, 'kevés szinkronizált kulcs a mentésben: ' + held.length);
      for (const [url] of PAGES) {
        await t.go(url);
        const now = await t.stored(), bad = held.filter(k => now[k] !== raw(k));
        ok = r.check(`régi-mentés:változatlan:${url}:${vn}`, !bad.length, 'megváltozott: ' + bad.join(', ')) && ok;
      }
      await t.go('index.html');
      const g = await page.evaluate(() => ({
        done: HanziFlowPath.view().rows.filter(x => x.done).map(x => x.step.id), srs: HanziFlowSRS.dueInfo('lesson:').total,
        goal: document.querySelector('.day-ring-num').innerText.replace(/\s/g, ''), words: document.querySelector('.dash-levels li').innerText,
        sessions: HanziFlowStats.getDailyAggregates().reduce((a, d) => a + d.sessions, 0)
      }));
      const steps = save.hanziflow_path_v1.steps, done = Object.keys(steps).filter(k => steps[k].done);
      const srs = Object.keys(save.hanziflow_srs_v1).filter(k => k.startsWith('lesson:')).length;
      const words = done.reduce((a, id) => a + D.HANZIFLOW_LEVEL_WORDS[0].words[+id.match(/^l(\d+)-lesson$/)[1]], 0);
      ok = r.check('régi-mentés:lépések:' + vn, g.done.join() === done.join(), `várt: ${done}, kapott: ${g.done}`) && ok;
      ok = r.check('régi-mentés:ismétlés:' + vn, g.srs === srs, `várt: ${srs}, kapott: ${g.srs}`) && ok;
      ok = r.check('régi-mentés:napi-cél:' + vn, g.goal.endsWith('/' + save.hanziflow_goal_v1.daily), g.goal) && ok;
      ok = r.check('régi-mentés:szavak:' + vn, g.words.includes(`${words} / 212 szó`), `várt: ${words}, kapott: ${g.words}`) && ok;
      ok = r.check('régi-mentés:körök:' + vn, g.sessions === save.hanziflow_sessions_v1.length, `várt: ${save.hanziflow_sessions_v1.length}, kapott: ${g.sessions}`) && ok;
      r.feature('Korábbi mentés', `megnyitás után változatlan, a haladás látszik (${vn})`, ok ? 'verified' : 'failed');
    }
  }));
};
