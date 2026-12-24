/* ====================================================
   HanziFlow — szókincs-motor (HanziFlowVocab)
   ----------------------------------------------------
   Szavankénti ismétlés-ütemező és tároló. A leckék kérdéseinek ismétlésétől (HanziFlowSRS, 'hanziflow_srs_v1') független.

   Ütemező: FSRS-6, az alapértelmezett súlyokkal és 90%-os megtartási céllal, napokra kerekítve. A képletek a nyílt
     ts-fsrs 5.4.2 hosszú távú ütemezőjét követik (MIT, Copyright (c) Open Spaced Repetition); a tests/data/fsrs.js rögzített
     értékekkel ellenőrzi az egyezést. Válaszok: 1 Újra · 2 Nehéz · 3 Jó · 4 Könnyű.
     s = stabilitás (ennyi nap után 90% az esély a felidézésre) · d = nehézség (1–10)

   Tároló: 'hanziflow_vocab_v1' = { cards: { azonosító: kártya }, lessons: { sorszám: { a, m } } }
     kártya:  s, d · due (esedékes nap) · t (utolsó válasz ideje) · n (válaszok) · l (elrontások) · f (az első válasz napja)
              L (a szó első leckéje) · k (1: „már tudom") · a (1: kézzel felvéve) · m (a k és az a utolsó módosítása)
     lessons: a tanuló által kézzel felvett leckék (m: utolsó módosítás). A nap = helyi naptári nap sorszáma.
     r (csak nullázás után): eddig az időpontig minden törölve; a régebbi kártya másik eszközről sem tér vissza
     Az azonosító írásjegy|pinyin (a készítő rögzíti), ezért a szólista bővülése a meglévő haladást nem érinti.
   Beállítás: 'hanziflow_vocab_settings_v1' = { dir, perDay, size }

   A merge()-öt a sync.js is használja; ezt a fájlt a sync.js elé kell betölteni.
   ==================================================== */
window.HanziFlowVocab = (function () {
  const KEY = 'hanziflow_vocab_v1', SETTINGS_KEY = 'hanziflow_vocab_settings_v1';
  const KNOWN_DAYS = 21;                         // ennyi napos stabilitástól „Tudom"
  const HARD_LAPSES = 3;                         // ennyi elrontástól „Nehéz", amíg nem lesz stabil

  /* ── FSRS-6 ── */
  const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  const RETENTION = 0.9, MAX_IVL = 36500;
  const round8 = x => Math.round(x * 1e8) / 1e8;
  const clamp = (x, lo, hi) => Math.min(Math.max(x, lo), hi);
  const DECAY = -W[20], FACTOR = round8(Math.exp(Math.log(0.9) / DECAY) - 1);
  const IVL_MOD = round8((Math.pow(RETENTION, 1 / DECAY) - 1) / FACTOR);
  const recall = (days, s) => round8(Math.pow(1 + FACTOR * days / s, DECAY));
  const initD = g => round8(W[4] - Math.exp((g - 1) * W[5]) + 1);
  const ivlOf = s => Math.min(Math.max(1, Math.round(s * IVL_MOD)), MAX_IVL);

  function nextState(prev, days, g) {
    if (!prev) return { s: Math.max(W[g - 1], 0.1), d: clamp(initD(g), 1, 10) };
    const s = prev.s, d = prev.d, r = recall(days, s);
    let ns;
    if (g === 1) {
      const fail = round8(clamp(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]), 0.001, MAX_IVL));
      ns = clamp(round8(s), 0.001, fail);
    } else {
      ns = round8(clamp(s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1)), 0.001, MAX_IVL));
    }
    const nd = d + round8(-W[6] * (g - 3) * (10 - d) / 9);
    return { s: ns, d: clamp(round8(W[7] * initD(4) + (1 - W[7]) * nd), 1, 10) };
  }
  // mind a négy válasz következménye: [{ s, d, ivl }], a sorrendjük mindig Újra ≤ Nehéz < Jó < Könnyű
  function outcomes(prev, days) {
    const o = [1, 2, 3, 4].map(g => nextState(prev, days, g)), i = o.map(x => ivlOf(x.s));
    i[0] = Math.min(i[0], i[1]);
    i[1] = Math.max(i[1], i[0] + 1);
    i[2] = Math.max(i[2], i[1] + 1);
    i[3] = Math.max(i[3], i[2] + 1);
    return o.map((x, k) => ({ s: x.s, d: x.d, ivl: i[k] }));
  }

  /* ── Tároló ── */
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  function parse(raw) {
    let v = null;
    try { v = JSON.parse(raw || 'null'); } catch (e) {}
    const out = { cards: isObj(v) && isObj(v.cards) ? v.cards : {}, lessons: isObj(v) && isObj(v.lessons) ? v.lessons : {} };
    if (isObj(v) && v.r > 0) out.r = v.r;
    return out;
  }
  const load = () => parse(localStorage.getItem(KEY));
  function save(st) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { return false; }
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
    return true;
  }
  // Két állapot összefésülése. Egy kártyán az ütemezés a későbbi válaszé (t), a jelzők a későbbi átállításé (m): így ha az egyik
  // eszközön ismételték, a másikon megjelölték a szót, mindkettő megmarad.
  const SCHEDULE = ['s', 'd', 'due', 't', 'n', 'l', 'f'], FLAGS = ['k', 'a', 'm'];
  const copy = (from, keys, to) => { keys.forEach(k => { if (from[k] !== undefined) to[k] = from[k]; }); return to; };
  // Az ütemezés mezői együtt mozognak: s, d, due sosem keveredik két válaszból. Teljes döntetlennél a sorrendtől független választás.
  const pick = (p, q, keys, by) => { for (const k of by) if ((q[k] || 0) !== (p[k] || 0)) return (q[k] || 0) > (p[k] || 0) ? q : p; return JSON.stringify(copy(q, keys, {})) > JSON.stringify(copy(p, keys, {})) ? q : p; };
  function mergeCard(p, q) {
    const later = pick(p, q, SCHEDULE, ['t', 'n']);
    return copy(pick(p, q, FLAGS, ['m']), FLAGS, copy(p.L === undefined ? q : p, ['L'], copy(later, SCHEDULE, {})));
  }
  function merge(a, b) {
    const x = parse(a), y = parse(b), out = { cards: {}, lessons: {} }, r = Math.max(x.r || 0, y.r || 0);
    if (r) out.r = r;
    ['cards', 'lessons'].forEach(part => [x, y].forEach(side => Object.keys(side[part]).forEach(k => {
      const q = side[part][k], p = out[part][k];
      if (isObj(q) && (!r || Math.max(q.t || 0, q.m || 0) > r)) out[part][k] = !p ? q : part === 'cards' ? mergeCard(p, q) : (q.m || 0) > (p.m || 0) ? q : p;
    })));
    return JSON.stringify(out);
  }

  const dayOf = ts => { const d = new Date(ts); return Math.floor((ts - d.getTimezoneOffset() * 60000) / 86400000); };
  const today = () => dayOf(Date.now());
  // Kitűzött kártya: volt rá válasz, és van valódi, mentett következő napja. A hiányos vagy sérült bejegyzés nem esedékes és nem várható: a szó
  // újként kerül megint sorra, és az első válasz teljes ütemezést ment. (Különben sosem jönne elő, vagy kitalált napra kerülne.)
  const num = v => Number.isFinite(v) && v > 0 ? v : 0;
  const seen = c => !!c && c.n > 0 && Number.isFinite(c.due);
  // a szólista (js/data/vocab.js) egy sorából: a szó azonosítója és a kiírt pinyin (szótaghatár csak ott, ahol az írásmód kéri)
  const wordId = w => w[0] + '|' + w[1].replace(/[\s·'’]/g, '') + (w[5] > 1 ? '|' + w[5] : '');
  const pinyin = raw => raw.replace(/·(?=[aeoāáǎàēéěèōóǒò])/gi, '’').replace(/·/g, '');
  const after = ts => Math.max(Date.now(), (ts || 0) + 1);        // visszaállított óra mellett is későbbi, mint az előző

  // new: még nem került sorra · learn: Tanulom · hard: Nehéz · known: Tudom
  function status(c) {
    if (c && c.k) return 'known';
    if (!seen(c)) return 'new';
    if (c.s >= KNOWN_DAYS) return 'known';
    return c.l >= HARD_LAPSES ? 'hard' : 'learn';
  }
  const isDue = (c, day) => seen(c) && !c.k && c.due <= day;
  const prevOf = c => seen(c) && num(c.s) && num(c.d) ? { s: c.s, d: c.d } : null;
  const preview = c => outcomes(prevOf(c), prevOf(c) && num(c.t) ? Math.max(0, today() - dayOf(c.t)) : 0);

  // egy válasz rögzítése; word: { id, lessons }
  function review(word, grade) {
    const st = load(), c = Object.assign({}, st.cards[word.id]), was = seen(c), o = preview(c)[grade - 1], day = today();
    c.s = o.s; c.d = o.d; c.due = day + o.ivl; c.t = after(Math.max(num(c.t), st.r || 0));
    c.n = num(c.n) + 1;
    c.l = num(c.l) + (was && grade === 1 ? 1 : 0);
    if (!was) c.f = day;
    c.L = word.lessons[0];
    st.cards[word.id] = c;
    save(st);
    return c;
  }
  // jelző be- vagy kikapcsolása: k = „már tudom", a = kézzel felvéve
  function flag(word, name, on) {
    const st = load(), c = Object.assign({}, st.cards[word.id]);
    if (on) c[name] = 1; else delete c[name];
    c.L = word.lessons[0]; c.m = after(Math.max(c.m || 0, st.r || 0));
    st.cards[word.id] = c;
    save(st);
    return c;
  }
  function addLesson(no, on) {
    const st = load();
    st.lessons[no] = { a: on ? 1 : 0, m: after(Math.max((st.lessons[no] || {}).m || 0, st.r || 0)) };
    save(st);
  }
  // teljes nullázás, törlési jellel
  function clear() {
    const st = load(), all = Object.values(st.cards).concat(Object.values(st.lessons));
    save({ cards: {}, lessons: {}, r: all.reduce((r, c) => Math.max(r, c.t || 0, c.m || 0), st.r || 0) });
  }

  /* ── Beállítások ── */
  const DIRS = ['zh', 'hu', 'audio'], PER_DAY = [0, 5, 10, 20], SIZES = [10, 20, 40];
  function settings() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null'); } catch (e) {}
    v = isObj(v) ? v : {};
    return { dir: DIRS.includes(v.dir) ? v.dir : 'zh', perDay: PER_DAY.includes(v.perDay) ? v.perDay : 10, size: SIZES.includes(v.size) ? v.size : 20 };
  }
  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }

  /* ── Összesítés ── */
  // A leckék, amelyek szavai sorra kerülhetnek: { sorszám: 'done' (elvégzett) | 'added' (kézzel felvett) }. Az átugrott előkészítő
  // (l0) szavai az első elvégzett leckével jönnek: a későbbi leckék is ezekre épülnek.
  function openLessons(st) {
    const out = {};
    st = st || load();
    Object.keys(st.lessons).forEach(no => { if (st.lessons[no] && st.lessons[no].a) out[no] = 'added'; });
    if (window.HanziFlowPath && HanziFlowPath.view) {
      let zero = false;
      HanziFlowPath.view().rows.forEach(r => {
        const m = /^l(\d+)-lesson$/.exec(r.step.id);
        if (m && r.done) out[m[1]] = 'done';
        if (m && m[1] === '0' && r.skipped) zero = true;
      });
      if (zero && Object.keys(out).length) out[0] = 'done';
    }
    return out;
  }
  // még nem tanult szó, amely már sorra kerülhet
  const isFresh = (word, c, open) => status(c) === 'new' && (!!(c && c.a) || word.lessons.some(no => open[no]));

  // A mai helyzet. A szólista nélkül is számol (a szavak első leckéje és a HANZIFLOW_LEVEL_WORDS szerint), így a kezdőlapnak nem kell
  // letöltenie; a words megadásával pontos akkor is, ha a tanuló a leckéket nem sorban végezte el.
  //   levels → szintenként { name, all, known, learn, hard, open } (open: nyitott lecke szava, még nem került sorra)
  function summary(levels, words) {
    const st = load(), day = today(), open = openLessons(st), cfg = settings();
    const taken = {}, count = {};
    let due = 0, today1 = 0, started = 0, waiting = 0, next = 0;
    Object.keys(st.cards).forEach(id => {
      const c = st.cards[id], s = status(c);
      if (isDue(c, day)) due++;
      else if (seen(c) && !c.k && (!next || c.due < next)) next = c.due;
      if (seen(c)) { started++; if (c.f === day) today1++; }
      if (s !== 'new') { taken[c.L] = (taken[c.L] || 0) + 1; count[c.L] = count[c.L] || {}; count[c.L][s] = (count[c.L][s] || 0) + 1; }
      else if (c && c.a && !open[c.L]) waiting++;   // sérült mentésben a bejegyzés üres is lehet
    });
    const rows = (levels || []).map(l => {
      const r = { name: l.name, from: l.from, all: 0, known: 0, learn: 0, hard: 0, open: 0 };
      l.words.forEach((n, i) => {
        const no = l.from + i, c = count[no] || {};
        r.all += n;
        ['known', 'learn', 'hard'].forEach(k => { r[k] += c[k] || 0; });
        if (open[no]) r.open += Math.max(0, n - (taken[no] || 0));
      });
      waiting += r.open;
      return r;
    });
    if (words) waiting = words.filter(w => isFresh(w, st.cards[w.id], open)).length;
    return { due: due, fresh: Math.min(Math.max(0, cfg.perDay - today1), waiting), waiting: waiting, started: started, learnedToday: today1, nextDays: next ? next - day : 0, levels: rows };
  }

  // Kitűzött ismétlések naponta: [ma, holnap, …], ma és a következő n nap. A lejárt szó a mai naphoz tartozik; minden szó egyszer
  // szerepel, a mentett következő időpontjánál.
  function ahead(n) {
    const out = Array(n + 1).fill(0), cards = load().cards, day = today();
    Object.keys(cards).forEach(id => { const c = cards[id], i = seen(c) && !c.k ? Math.max(0, c.due - day) : NaN; if (i <= n) out[i]++; });
    return out;
  }

  // A „Nehéz" szavak a mentett adatból, a szólista nélkül; elöl a legtöbbször elfelejtett, azonos számnál a hamarabb esedékes.
  function hard() {
    const cards = load().cards, day = today();
    return Object.keys(cards).filter(id => status(cards[id]) === 'hard').map(id => ({ id: id, zh: id.split('|')[0], lapses: cards[id].l, days: Math.max(0, cards[id].due - day) || 0 }))
      .sort((a, b) => b.lapses - a.lapses || a.days - b.days || (a.id < b.id ? -1 : 1));
  }

  return { KEY: KEY, SETTINGS_KEY: SETTINGS_KEY, KNOWN_DAYS: KNOWN_DAYS, PER_DAY: PER_DAY, SIZES: SIZES,
    outcomes: outcomes, load: load, merge: merge, status: status, isDue: isDue, seen: seen, preview: preview, review: review, flag: flag, addLesson: addLesson, clear: clear,
    settings: settings, saveSettings: saveSettings, openLessons: openLessons, isFresh: isFresh, summary: summary, ahead: ahead, hard: hard, wordId: wordId, pinyin: pinyin, today: today, dayOf: dayOf };
})();
