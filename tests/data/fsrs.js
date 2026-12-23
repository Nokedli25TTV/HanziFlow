// A szókincs ütemezője: egyezik-e a ts-fsrs 5.4.2 rögzített eredményeivel, és jól követi-e a kártyák állapotát napokon át.
const { read } = require('../lib/load'), box = require('../lib/vocab-box');
const DAY = 86400000, WORD = { id: '水|shuǐ', lessons: [12, 40] };

module.exports = function (D, P, r) {
  const clock = { now: new Date(2026, 0, 5, 20, 0).getTime() }, { V, data } = box(clock);
  // fixture: válaszsorok [eltelt nap, válasz, stabilitás, nehézség, következő időköz], a ts-fsrs hosszú távú ütemezőjével
  JSON.parse(read('tests/fixtures/fsrs-ts-5.4.2.json')).forEach((seq, k) => {
    let prev = null, bad = '';
    seq.forEach(([days, g, s, d, ivl], i) => {
      const o = V.outcomes(prev, days), x = o[g - 1];
      if (Math.abs(x.s - s) > 1e-5 * Math.max(1, s) || Math.abs(x.d - d) > 1e-5 || x.ivl !== ivl) bad = bad || `${i + 1}. válasz: ${JSON.stringify(x)}, várt: ${s}, ${d}, ${ivl}`;
      if (!(o[0].ivl <= o[1].ivl && o[1].ivl < o[2].ivl && o[2].ivl < o[3].ivl)) bad = bad || 'az időközök sorrendje rossz';
      prev = { s: x.s, d: x.d };
    });
    r.check('fsrs:sorozat:' + (k + 1), !bad, bad);
  });

  const card = () => V.load().cards[WORD.id];
  r.check('szókincs-motor:új', V.status(card()) === 'new', V.status(card()));
  V.review(WORD, 3);
  const first = card();
  r.check('szókincs-motor:első', V.status(first) === 'learn' && first.f === V.today() && first.l === 0 && first.L === 12 && first.due > V.today() && !V.isDue(first, V.today()), JSON.stringify(first));
  clock.now = new Date(2026, 0, 5 + (first.due - V.today()), 0, 5).getTime();       // az esedékes nap hajnala: a naptári nap számít, nem a 24 óra
  r.check('szókincs-motor:esedékes', V.isDue(card(), V.today()), 'éjfél után nem esedékes');
  for (let i = 0; i < 3; i++) { V.review(WORD, 1); clock.now += DAY; }
  r.check('szókincs-motor:nehéz', V.status(card()) === 'hard' && card().l === 3, JSON.stringify(card()));
  for (let i = 0; i < 12 && V.status(card()) !== 'known'; i++) { clock.now += Math.max(0, card().due - V.today()) * DAY; V.review(WORD, 4); }
  r.check('szókincs-motor:tudom', V.status(card()) === 'known' && card().s >= V.KNOWN_DAYS, JSON.stringify(card()));
  const before = JSON.stringify([card().s, card().d, card().due, card().n]);
  V.flag(WORD, 'k', true);
  r.check('szókincs-motor:megjelölt', V.status(card()) === 'known' && !V.isDue(card(), card().due + 9), 'a „már tudom" szó nem kerülhet sorra');
  V.flag(WORD, 'k', false);
  r.check('szókincs-motor:visszavont', JSON.stringify([card().s, card().d, card().due, card().n]) === before, 'a jelölés visszavonása megváltoztatta az ütemezést');

  // sérült vagy idegen tartalom nem állíthatja meg, és a régi ismétlés-tárolóhoz nem nyúl
  const srs = '{"lesson:l1:0":{"box":2}}';
  data.hanziflow_srs_v1 = srs;
  ['', 'nem json', '[]', '{"cards":5}'].forEach(x => { data[V.KEY] = x; V.review(WORD, 3); r.check('szókincs-motor:sérült:' + (x || 'üres'), V.status(card()) === 'learn', 'nem áll helyre'); });
  r.check('szókincs-motor:leckeismétlés-érintetlen', data.hanziflow_srs_v1 === srs, data.hanziflow_srs_v1);
};
