// HanziFlow — fejlesztői központ. A pillanatképet (data/pillanatkep.js) mutatja, és ha van hálózat, a GitHub nyilvános adataival frissíti.
// Csak olvas: nem ír tárolót, nem használ kulcsot, a tanulói adatokhoz nincs köze. Minden szöveg textContent-ként kerül a lapra.
(function () {
  'use strict';
  const S = window.HF_ADMIN, main = document.getElementById('main'), nav = document.getElementById('nav');
  if (!S) { main.textContent = 'Hiányzik a pillanatkép. Készítsd el: node admin/keszit.js'; return; }

  // ── segédek ──
  const NS = 'http://www.w3.org/2000/svg';
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'style') Object.entries(v).forEach(([p, x]) => el.style.setProperty(p, x)); else el.setAttribute(k, v === true ? '' : v);
    });
    kids.flat(3).forEach(c => { if (c !== null && c !== undefined && c !== false) typeof c === 'string' ? el.append(...zh(c)) : el.append(c); });
    return el;
  }
  // a kínai részek kapnak nyelvjelölést (különben japán betűalak jelenhet meg); a leckék {汉字|pinyin} jelöléséből „汉字 pinyin” lesz
  function zh(text) {
    return text.replace(/\{([^|{}]+)\|([^|{}]+)\}/g, (m, a, b) => `${a} ${b.replace(/·/g, '')}`).split(/([\u3400-\u9fff]+)/).filter(Boolean)
      .map(x => { if (!/^[\u3400-\u9fff]/.test(x)) return x; const e = document.createElement('span'); e.lang = 'zh-CN'; e.textContent = x; return e; });
  }
  const PATHS = {
    check: 'M5 12.5l4.5 4.5L19 7.5', cross: 'M7 7l10 10M17 7L7 17', dot: 'M12 12h.01', ring: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', half: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
    eye: 'M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z', dash: 'M7 12h10',
    book: 'M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5zM19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z', spark: 'M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2',
    layout: 'M4 5h16v14H4zM4 10h16M10 10v9', wrench: 'M15 5a4 4 0 0 0-3.8 5.3L5 16.5 7.5 19l6.2-6.2A4 4 0 0 0 19 9l-2.5 2L14 8.5z', flask: 'M10 4v6l-5 9h14l-5-9V4M9 4h6', page: 'M7 4h7l4 4v12H7zM10 12h5M10 16h5', gear: 'M5 8h14M5 16h14M9 6v4M15 14v4'
  };
  function icon(name) {
    const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    Object.entries({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }).forEach(([k, v]) => s.setAttribute(k, v));
    p.setAttribute('d', PATHS[name]); s.append(p); return s;
  }
  const STATUS = { done: ['Elkészült', 'check'], review: ['Ellenőrzés alatt', 'eye'], progress: ['Folyamatban', 'half'], planned: ['Tervezett', 'ring'], blocked: ['Blokkolt', 'lock'], skipped: ['Elhagyva', 'dash'] };
  const RUN = { success: ['Sikeres', 'check'], failure: ['Hibás', 'cross'], cancelled: ['Megszakítva', 'dash'], skipped: ['Kihagyva', 'dash'], running: ['Fut', 'half'] };
  const KIND = { content: ['Tananyag és adat', 'book'], feature: ['Új funkció', 'spark'], ui: ['Felület', 'layout'], fix: ['Javítás', 'wrench'], test: ['Teszt', 'flask'], docs: ['Dokumentáció', 'page'], infra: ['Háttér', 'gear'] };
  const TYPE = { fejlesztes: 'Fejlesztés', javitas: 'Hibajavítás', dokumentacio: 'Dokumentáció', ellenorzes: 'Ellenőrzés', proba: 'Kézi próba', dontes: 'Döntés' };
  const PRIO = { magas: 'Magas', kozepes: 'Közepes', alacsony: 'Alacsony' }, OWNER = { agent: 'Fejlesztői ügynök', user: 'Te', both: 'Közös' };
  const badge = (map, key) => { const m = map[key] || [key, 'dot']; return h('span', { class: 'st ' + key }, icon(m[1]), m[0]); };
  const group = (list, f) => list.reduce((o, x) => { (o[f(x)] = o[f(x)] || []).push(x); return o; }, {});
  const n = x => Number(x).toLocaleString('hu-HU');
  const date = (d, opt) => new Date(d + 'T12:00:00Z').toLocaleDateString('hu-HU', Object.assign({ timeZone: 'UTC' }, opt));
  const long = d => date(d, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }), short = d => date(d, { month: 'short', day: 'numeric' });
  const when = iso => new Date(iso).toLocaleString('hu-HU', { timeZone: 'Europe/Budapest', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const local = iso => { const p = new Date(iso).toLocaleString('sv-SE', { timeZone: 'Europe/Budapest' }).split(' '); return { d: p[0], t: p[1].slice(0, 5) }; };
  const GH = 'https://github.com/' + S.repo;
  const ext = (href, label, cls, text) => h('a', { href, class: cls, target: '_blank', rel: 'noopener noreferrer', 'aria-label': label }, text);
  const sha = c => ext(`${GH}/commit/${c}`, 'Commit a GitHubon: ' + c, 'sha', c);

  // ── a nyilvántartásból számolt adatok ──
  const byId = Object.fromEntries(S.tasks.map(t => [t.id, t])), REL = S.releases.next;
  const waits = t => (t.blockedBy || []).filter(id => byId[id].status !== 'done');
  const holds = id => S.tasks.filter(t => t.status !== 'done' && (t.blockedBy || []).includes(id));
  const share = list => { const all = list.filter(t => t.status !== 'skipped'), done = all.filter(t => t.status === 'done').length; return { done, all: all.length, pct: all.length ? Math.floor(done / all.length * 100) : 0 }; };
  const inStage = id => S.tasks.filter(t => t.stage === id);
  const rank = { magas: 0, kozepes: 1, alacsony: 2 }, order = ['progress', 'review', 'planned', 'blocked', 'done', 'skipped'];   // elöl, amivel most lehet haladni
  const open = t => t.status !== 'done' && t.status !== 'skipped';
  const mine = () => S.tasks.filter(t => open(t) && t.owner !== 'agent' && t.stage !== 'kesobb' && !waits(t).length).sort((a, b) => rank[a.priority] - rank[b.priority] || holds(b.id).length - holds(a.id).length);
  const nextStep = () => inStage(REL.stage).filter(t => open(t) && !waits(t).length).sort((a, b) => holds(b.id).length - holds(a.id).length || rank[a.priority] - rank[b.priority])[0];
  let commits, index, logged, live = { state: 'saved', at: S.made, note: '' };
  function reindex() {
    commits = S.git.commits; index = new Map(commits.map((c, i) => [c.h, i]));
    logged = new Set(S.days.flatMap(d => d.entries.flatMap(e => e.commits || [])));
  }
  reindex();
  const runs = () => (S.ci ? S.ci.runs : []);
  const lastRun = () => runs()[0];
  // a legutóbbi zöld futás mindent tartalmaz, ami a commitjáig elkészült (a lista a legújabbal kezdődik)
  const tested = t => { const g = runs().find(r => r.state === 'success'), at = g ? index.get(g.h) : undefined; return at !== undefined && t.commits.every(c => index.get(c) >= at); };
  const released = t => { const l = t.commits.filter(c => (commits[index.get(c)] || {}).live).length; return l === t.commits.length ? 'yes' : l ? 'part' : 'no'; };
  const waiting = () => S.tasks.filter(t => t.status === 'done' && (t.commits || []).length && released(t) !== 'yes');
  const jobs = run => { const js = (run.jobs || []).filter(j => j.state !== 'skipped'); return { all: js.length, ok: js.filter(j => j.state === 'success').length }; };
  const ready = () => share(inStage(REL.stage)).done === share(inStage(REL.stage)).all && (lastRun() || {}).state === 'success';
  const workDays = () => { const g = group(commits, c => c.d); S.days.forEach(d => { g[d.date] = g[d.date] || []; }); return Object.keys(g).sort().map(d => ({ d, commits: g[d], log: S.days.find(x => x.date === d) })); };

  // a naplóbejegyzések a legfrissebb commitjuk szerint; amelyiknek még nincs commitja, az a legújabb
  const recent = () => S.days.flatMap(d => d.entries.map(e => ({ e, d: d.date, at: Math.min(...(e.commits || []).map(c => index.get(c))) }))).map(x => Object.assign(x, { at: isFinite(x.at) ? x.at : -1 })).sort((a, b) => a.at - b.at);

  // ── közös darabok ──
  const taskLink = (id, cls) => h('a', { href: '#feladatok/' + id, class: cls }, h('span', { class: 'id' }, id), h('span', null, byId[id].title));
  const card = (title, more, ...kids) => h('section', { class: 'card' }, h('div', { class: 'head' }, h('h2', null, title), more), ...kids);
  const go = (href, text) => h('a', { href }, text);
  const ids = list => list.flatMap((id, i) => [i ? ', ' : '', h('span', { class: 'id' }, id)]);
  function commitList(list) {
    return h('ul', { class: 'commits' }, list.map(id => { const c = commits[index.get(id)]; return h('li', null, sha(id), h('span', null, c ? c.s : 'Ez a commit nincs a pillanatképben.', c ? h('span', { class: 'soft num' }, ' · ' + c.t) : null)); }));
  }
  function bar(p) { return h('span', { class: 'bar' + (p.pct === 100 ? ' full' : '') }, h('i', { style: { width: p.pct + '%' } })); }
  function dayChart() {
    const days = workDays().slice(-14), max = Math.max(1, ...days.map(x => x.commits.length)), out = [];
    days.forEach((x, i) => {
      const gap = i ? Math.round((Date.parse(x.d) - Date.parse(days[i - 1].d)) / 864e5) - 1 : 0;
      if (gap > 1) out.push(h('span', { class: 'gap' }, gap + ' nap szünet'));
      out.push(h('a', { href: '#naplo/' + x.d, 'aria-label': `${long(x.d)}: ${x.commits.length} commit, ${x.log ? x.log.entries.length : 0} naplóbejegyzés`, title: x.log ? x.log.summary : '' },
        h('span', { class: 'v' }, x.commits.length), h('span', { class: 'col', style: { height: Math.max(2, Math.round(x.commits.length / max * 120)) + 'px' } }), h('span', { class: 'lab' }, h('span', null, date(x.d, { month: 'short' })), ' ', h('span', null, Number(x.d.slice(8)) + '.'))));
    });
    return h('div', { class: 'days', 'data-chart': 'commits' }, out);
  }
  function statusChart() {
    const g = group(S.tasks.filter(t => t.status !== 'skipped'), t => t.status), keys = ['done', 'review', 'progress', 'planned', 'blocked'];
    const href = k => '#feladatok?allapot=' + k;
    return [h('div', { class: 'split', 'aria-hidden': 'true' }, keys.filter(k => g[k]).map(k => h('a', { class: k, href: href(k), tabindex: -1, title: `${STATUS[k][0]}: ${g[k].length}`, style: { flex: g[k].length + ' 1 0' } }))),
      h('ul', { class: 'legend' }, keys.map(k => h('li', null, h('a', { href: href(k) }, h('i', { class: k }), h('span', null, STATUS[k][0]), h('b', { class: 'num' }, (g[k] || []).length)))))];
  }
  function ciRow(r) {
    return h('li', null, h('div', { class: 'row pair' }, h('span', { class: 'meta' }, badge(RUN, r.state), h('span', { class: 'num' }, `${short(r.d)} ${r.t}`), sha(r.h)), ext(`${GH}/actions/runs/${r.id}`, 'A futás a GitHubon', 'small', 'Futás megnyitása')));
  }
  const why = { limit: 'a GitHub óránkénti kérésszáma elfogyott', net: 'a GitHub most nem érhető el', moved: 'a main ág a mentés óta változott' };
  function top(title) {
    const text = live.state === 'loading' ? 'GitHub-adatok lekérése…' : live.state === 'live' ? `Élő GitHub-adat · ${when(live.at)}` + (live.note ? ` · ${why[live.note]}` : '') : `Mentett adat · ${when(S.made)}` + (live.note ? ` · ${why[live.note]}` : '');
    return h('div', { class: 'top' }, h('h1', { tabindex: -1 }, title), h('p', { class: 'state' }, h('span', { role: 'status', 'data-live': live.state }, text), h('button', { class: 'btn', type: 'button', disabled: live.state === 'loading', onclick: refresh }, 'Frissítés')));
  }

  // ── Áttekintés ──
  function overview() {
    const p = share(inStage(REL.stage)), step = nextStep(), run = lastRun(), j = run && jobs(run), C = S.content, held = step ? holds(step.id).length : 0;
    const verdict = ready()
      ? h('section', { class: 'verdict ready' }, h('h2', null, 'Minden kiadási feltétel teljesült'), h('p', null, 'A nyilvántartott feladatok készek, a legutóbbi gépi futás zöld.'), h('div', { class: 'acts' }, h('a', { class: 'btn sun', href: '#kiadas' }, 'Kiadási központ')))
      : h('section', { class: 'verdict' }, h('h2', null, 'Még nem adható ki'),
        h('p', null, h('b', null, `${p.all} kiadási feladatból ${p.done} kész.`), step ? [' A következő lépés', step.owner === 'user' ? ' a tiéd' : '', ': ', h('b', null, step.title), held ? `. ${held} további feladat vár rá.` : '.'] : ''),
        h('div', { class: 'acts' }, h('a', { class: 'btn sun', href: '#kiadas' }, 'Kiadási központ'), step ? h('a', { class: 'btn ghost', href: '#feladatok/' + step.id }, 'A következő lépés') : null));
    return [top('Áttekintés'), verdict,
      h('dl', { class: 'tiles' },
        tile('Elkészült tananyag', n(C.levels.reduce((a, l) => a + l.lessons, 0)), 'lecke, HSK 1–6'),
        tile('Szókártyák', n(C.cards), C.withSentence === C.cards ? 'mind példamondattal' : `${n(C.withSentence)} példamondattal`),
        tile('A munkaág előnye', n(S.git.ahead), S.git.behind ? `commit; lemaradás: ${S.git.behind}` : 'commit; nincs lemaradás'),
        tile('Utolsó gépi teszt', run ? j.all ? `${j.ok}/${j.all}` : RUN[run.state][0] : '–', run ? `${run.state === 'running' ? 'még fut' : j.all ? 'feladat sikeres' : 'eredmény'} · ${short(run.d)} ${run.t}` : 'nincs adat')),
      h('div', { class: 'cols stacks' },
        h('div', { class: 'stack' },
          card('Fejlesztési szakaszok', go('#roadmap', 'Roadmap'), h('ul', { class: 'stages' }, S.stages.filter(s => s.id !== 'utana' && s.id !== 'kesobb').map(s => {
            const q = share(inStage(s.id)); return h('li', null, h('a', { href: '#roadmap/' + s.id }, h('b', null, s.name), h('span', { class: 'num soft' }, `${q.done}/${q.all} · ${q.pct}%`), bar(q))); })),
            h('p', { class: 'small soft' }, 'Kész feladat a nyilvántartott feladatok közül; az elhagyott nem számít.')),
          card('Fejlesztési aktivitás', go('#naplo', 'Munkanapló'), dayChart(), h('p', { class: 'small soft' }, 'Commitok naponta. Koppints egy napra a részletekért.'))),
        h('div', { class: 'stack side-stack' },
          card('Rád vár', null, taskRows(mine(), 'Most semmi nem vár rád.')),
          card('Feladatok állapota', go('#feladatok', 'Mind'), statusChart()))),
      card('Legutóbbi fejlesztések', go('#naplo', 'Munkanapló'), h('ul', { class: 'rows' }, recent().slice(0, 6).map(({ e, d }) => h('li', null, h('a', { class: 'row', href: '#naplo/' + d }, h('b', null, e.title), h('span', { class: 'small soft' }, `${short(d)} · ${KIND[e.kind][0]}${e.what ? ' · ' + e.what : ''}`))))))];
  }
  const tile = (label, value, note) => h('div', { class: 'tile' }, h('dt', null, label), h('dd', null, value), h('dd', null, note));
  const taskRows = (list, none) => list.length ? h('ul', { class: 'rows' }, list.map(t => h('li', null, h('a', { class: 'row', href: '#feladatok/' + t.id }, h('b', null, t.title), h('span', { class: 'meta' }, h('span', { class: 'id' }, t.id), h('span', null, `${PRIO[t.priority]} prioritás`), holds(t.id).length ? h('span', null, `${holds(t.id).length} feladat vár rá`) : null))))) : h('p', { class: 'empty' }, none);

  // ── Roadmap ──
  function roadmap(arg) {
    return [top('Roadmap'), S.stages.map(s => {
      const all = inStage(s.id), q = share(all), done = all.filter(t => t.status === 'done'), rest = all.filter(t => t.status !== 'done').sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
      return h('section', { class: 'stage-block', id: 'szakasz-' + s.id }, h('div', { class: 'head' }, h('h2', null, s.name), h('span', { class: 'num soft' }, `${q.done}/${q.all} kész · ${q.pct}%`)), bar(q), h('p', { class: 'soft lead' }, s.goal),
        rest.length ? h('ul', { class: 'rows' }, rest.map(t => h('li', null, h('a', { class: 'row pair', href: '#feladatok/' + t.id }, h('span', null, h('b', null, t.title), waits(t).length ? h('span', { class: 'small soft' }, ' · előbb kell: ', ids(waits(t))) : null), badge(STATUS, t.status))))) : null,
        done.length ? h('details', { open: arg === s.id }, h('summary', null, `${done.length} elkészült feladat`), h('ul', { class: 'rows' }, done.map(t => h('li', null, h('a', { class: 'row pair', href: '#feladatok/' + t.id }, h('b', null, t.title), badge(STATUS, 'done')))))) : null);
    })];
  }

  // ── Munkanapló ──
  function log(arg) {
    const days = workDays().reverse(), x = days.find(d => d.d === arg) || days[0];
    if (!x) return [top('Munkanapló'), h('p', { class: 'empty' }, 'Még nincs naplózott nap.')];
    const g = group(x.log ? x.log.entries : [], e => e.kind), stray = x.commits.filter(c => !logged.has(c.h)), dayRuns = runs().filter(r => r.d === x.d);
    return [top('Munkanapló'), h('div', { class: 'log' },
      h('nav', { class: 'daylist', 'aria-label': 'Napok' }, days.map(d => h('a', { href: '#naplo/' + d.d, 'aria-current': d === x ? 'date' : null }, h('b', null, date(d.d, { month: 'long', day: 'numeric' })), h('span', { class: 'num' }, `${d.commits.length} commit`)))),
      h('div', { class: 'day' }, h('h2', null, long(x.d)),
        x.log ? h('p', { class: 'lead' }, x.log.summary) : null,
        h('p', { class: 'soft small num' }, [`${x.log ? x.log.entries.length : 0} bejegyzés`, `${x.commits.length} commit`, dayRuns.length ? `${dayRuns.length} gépi tesztfutás` : ''].filter(Boolean).join(' · ')),
        Object.keys(KIND).filter(k => g[k]).map(k => h('section', { class: 'kind', 'data-kind': k }, h('h3', null, icon(KIND[k][1]), KIND[k][0]), h('ul', { class: 'rows' }, g[k].map(e => h('li', { class: 'entry' }, h('b', null, e.title), e.what ? h('p', { class: 'lead soft' }, e.what) : null,
          e.tasks ? h('p', { class: 'chips' }, e.tasks.map(id => taskLink(id))) : null,
          e.commits ? h('details', null, h('summary', null, `${e.commits.length} commit`), commitList(e.commits)) : null))))),
        stray.length ? h('section', { class: 'kind', 'data-kind': 'stray' }, h('h3', null, icon('dot'), 'Még nincs a naplóban'), commitList(stray.map(c => c.h))) : null,
        dayRuns.length ? h('section', { class: 'kind' }, h('h3', null, icon('flask'), 'Gépi tesztfutások a GitHubon'), dayRuns.length > 4 ? h('details', null, h('summary', null, `${dayRuns.length} futás, ebből ${dayRuns.filter(r => r.state === 'failure').length || 'egy sem'} hibás`), h('ul', { class: 'rows' }, dayRuns.map(ciRow))) : h('ul', { class: 'rows' }, dayRuns.map(ciRow))) : null))];
  }

  // ── Feladatok ──
  const filter = { q: '', allapot: '', szakasz: '', felelos: '', prioritas: '' };
  function tasks(arg, query) {
    if (query) { Object.keys(filter).forEach(k => { filter[k] = query.get(k) || ''; }); }
    if (arg && byId[arg]) Object.keys(filter).forEach(k => { filter[k] = ''; });
    const list = h('ul', { class: 'tasks' }), count = h('p', { class: 'soft small num', role: 'status' });
    const draw = () => {
      const q = filter.q.trim().toLocaleLowerCase('hu');
      const hit = S.tasks.slice().sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || (open(a) ? rank[a.priority] - rank[b.priority] : 0)).filter(t => (!filter.allapot || t.status === filter.allapot) && (!filter.szakasz || t.stage === filter.szakasz) && (!filter.felelos || t.owner === filter.felelos) && (!filter.prioritas || t.priority === filter.prioritas)
        && (!q || `${t.id} ${t.title} ${t.why || ''} ${(t.commits || []).join(' ')}`.toLocaleLowerCase('hu').includes(q)));
      count.textContent = hit.length === S.tasks.length ? `${hit.length} feladat` : `${hit.length} feladat, összesen ${S.tasks.length}`;
      list.replaceChildren(...hit.map(t => taskItem(t, t.id === arg)));
      if (!hit.length) list.append(h('li', { class: 'empty' }, 'Nincs ilyen feladat. Lazíts a szűrőn.'));
    };
    const pick = (key, label, options) => h('label', null, label, h('select', { 'data-filter': key, onchange: e => { filter[key] = e.target.value; draw(); } }, h('option', { value: '' }, 'Mind'), options.map(([v, text]) => h('option', { value: v, selected: filter[key] === v }, text))));
    draw();
    return [top('Feladatok'), h('div', { class: 'filters' },
      h('label', { class: 'wide' }, 'Keresés', h('input', { type: 'search', value: filter.q, 'data-filter': 'q', placeholder: 'Cím, azonosító vagy commit', oninput: e => { filter.q = e.target.value; draw(); } })),
      pick('allapot', 'Állapot', Object.entries(STATUS).map(([k, v]) => [k, v[0]])), pick('szakasz', 'Szakasz', S.stages.map(s => [s.id, s.name])),
      pick('felelos', 'Felelős', Object.entries(OWNER)), pick('prioritas', 'Prioritás', Object.entries(PRIO))), h('div', null, count, list)];
  }
  function taskItem(t, isOpen) {
    const w = waits(t), held = holds(t.id), st = S.stages.find(s => s.id === t.stage), field = (dt, ...dd) => h('div', null, h('dt', null, dt), h('dd', null, ...dd));
    const links = list => h('span', { class: 'chips' }, list.map(id => taskLink(id)));
    return h('li', { id: 'feladat-' + t.id }, h('details', { open: isOpen }, h('summary', null, h('span', { class: 't' }, h('span', { class: 'id' }, t.id), t.title), h('span', { class: 'meta' }, badgeCell(t), h('span', null, OWNER[t.owner]), h('span', null, PRIO[t.priority] + ' prioritás'))),
      h('dl', { class: 'more' }, t.why ? field('Miért', t.why) : null, field('Szakasz', `${st.name} · ${TYPE[t.type]}`),
        t.blocker ? field('Akadály', t.blocker) : null, w.length ? field('Előbb kell', links(w)) : null, held.length ? field('Erre várnak', links(held.map(x => x.id))) : null,
        t.evidence ? field('Hol látszik', t.evidence) : null,
        t.manual ? field('Kézi próba, amely még ellenőrzi', links(t.manual)) : null, t.doc ? field('Leírás', ext(`${GH}/blob/${encodeURI(REL.branch)}/${t.doc}`, null, null, t.doc)) : null,
        t.commits ? h('div', null, h('dt', null, { yes: 'Commitok · már az élő oldalon', part: 'Commitok · részben az élő oldalon', no: 'Commitok · kiadásra vár' }[released(t)]), h('dd', null, commitList(t.commits))) : null)));
  }
  const badgeCell = t => h('span', null, badge(STATUS, t.status));

  // ── Kiadási központ ──
  function release() {
    const p = share(inStage(REL.stage)), list = waiting(), bugs = S.tasks.filter(t => t.live && t.status === 'done' && released(t) !== 'yes'), blockers = S.tasks.filter(t => open(t) && t.stage === REL.stage && holds(t.id).length && !waits(t).length);
    const run = lastRun(), track = (state, text) => h('li', { class: state === 'yes' ? 'yes' : state === 'part' ? '' : 'no' }, icon(state === 'yes' ? 'check' : state === 'part' ? 'half' : 'ring'), text);
    const before = t => (t.manual || []).filter(id => open(byId[id]) && byId[id].stage !== 'utana'), after = t => (t.manual || []).filter(id => open(byId[id]) && byId[id].stage === 'utana');
    const row = t => { const m = before(t), l = after(t), r = released(t), ok = tested(t);
      return h('li', null, h('div', { class: 'row' }, h('a', { href: '#feladatok/' + t.id }, h('b', null, t.title)), h('ul', { class: 'track' }, track('yes', 'Elkészült'), track(ok ? 'yes' : 'no', ok ? 'Gépi teszt zöld' : 'Gépi tesztre vár'),
        track(m.length ? 'no' : 'yes', m.length ? 'Kézi próba: ' + m.join(', ') : l.length ? 'Kiadás után: ' + l.join(', ') : t.manual ? 'Kézi próba kész' : 'Kézi próba nem kell'), track(r, r === 'part' ? 'Részben él' : 'Még nem él')))); };
    const pend = list.filter(t => before(t).length), clear = list.filter(t => !pend.includes(t));
    return [top('Kiadási központ'),
      h('section', { class: 'verdict' + (ready() ? ' ready' : '') }, h('h2', null, ready() ? `${REL.name}: kiadható` : `${REL.name}: még nem adható ki`), h('p', null, h('b', null, `${p.done}/${p.all} feltétel kész.`), ' ', REL.rule)),
      h('div', { class: 'cols' },
        card('Ellenőrzőlista', null, h('ol', { class: 'steps' }, REL.steps.map(s => { const q = share(s.tasks.map(id => byId[id])); return h('li', { class: q.done === q.all ? 'full' : null }, h('h3', null, s.title), h('ul', { class: 'rows' }, s.tasks.map(id => h('li', null, h('a', { class: 'row', href: '#feladatok/' + id }, h('span', null, byId[id].title), badge(STATUS, byId[id].status)))))); }))),
        h('div', { class: 'card' }, h('h2', null, 'Mi tartja vissza'), blockers.length ? h('ul', { class: 'rows' }, blockers.map(t => h('li', { class: 'entry' }, h('a', { href: '#feladatok/' + t.id }, h('b', null, t.title)), h('p', { class: 'small soft' }, `Felelős: ${OWNER[t.owner].toLocaleLowerCase('hu')} · rá vár: `, ids(holds(t.id).map(x => x.id)))))) : h('p', { class: 'empty' }, 'Nincs akadály.'),
          h('h2', null, 'Mi változna'), h('dl', { class: 'more' }, fact('Commitok', `${n(S.git.ahead)} a main előtt, ${S.git.behind ? S.git.behind + ' lemaradás' : 'lemaradás nélkül'}`), fact('Az app fájljai', `${n(S.git.appFiles)} módosult`), fact('Offline-tár', S.git.cache.base === S.git.cache.branch ? 'a verzió még nem lépett' : `${S.git.cache.base} → ${S.git.cache.branch}`), fact('Gépi teszt', run ? [badge(RUN, run.state), ' ', sha(run.h)] : 'nincs adat')))),
      card('Hibák, amelyek az élő oldalon ma is megvannak', null, h('p', { class: 'soft lead' }, 'A munkaágon mind javítva; a tanulókhoz a kiadással jutnak el.'), h('ul', { class: 'rows', 'data-list': 'live-bugs' }, bugs.map(t => h('li', { class: 'entry' }, h('b', null, t.live), h('p', { class: 'small' }, 'Javítás: ', taskLink(t.id)))))),
      card('Kiadásra váró módosítások', h('span', { class: 'num soft' }, `${list.length} feladat`), h('p', { class: 'soft lead' }, 'Egyetlen olvasztással, együtt mennének ki; külön-külön nem adhatók ki.'),
        h('details', { open: true }, h('summary', null, `${pend.length} még kézi próbára vár`), h('ul', { class: 'rows' }, pend.map(row))), h('details', null, h('summary', null, `${clear.length} a kiadás előtt nem igényel kézi próbát`), h('ul', { class: 'rows' }, clear.map(row)))),
      card('Kiadási előzmények', null, h('ul', { class: 'rows' }, S.releases.history.map(x => h('li', { class: 'entry' }, h('div', { class: 'pair' }, h('b', null, x.title), x.live ? badge({ success: ['Ez él most', 'check'] }, 'success') : null), h('p', { class: 'meta' }, h('span', { class: 'num' }, long(x.date)), h('span', null, `${x.deploys} telepítés`), h('span', null, x.version), sha(x.commit)), h('p', { class: 'small soft lead' }, x.what)))))];
  }
  const fact = (dt, dd) => h('div', null, h('dt', null, dt), h('dd', null, dd));

  // ── Statisztikák ──
  function stats() {
    const done = S.tasks.filter(t => t.status === 'done'), days = workDays(), C = S.content, T = S.tests, kinds = Object.keys(KIND), byType = Object.entries(group(done, t => t.type)).sort((a, b) => b[1].length - a[1].length), most = Math.max(...byType.map(x => x[1].length));
    const cell = (d, k) => (d.log ? d.log.entries : []).filter(e => e.kind === k).length, max = Math.max(1, ...days.flatMap(d => kinds.map(k => cell(d, k))));
    const cols = [['lessons', 'Lecke'], ['points', 'Nyelvtan'], ['cards', 'Kártya'], ['quiz', 'Kvíz'], ['exam', 'Vizsga']], total = k => C.levels.reduce((a, l) => a + l[k], 0), R = runs(), green = R.filter(r => r.state === 'success').length, ended = R.filter(r => r.state === 'success' || r.state === 'failure').length;
    return [top('Statisztikák'),
      h('dl', { class: 'tiles' }, tile('Lezárt feladat', n(done.length), `összesen ${S.tasks.length}`), tile('Hibajavítás', n(done.filter(t => t.type === 'javitas').length), 'lezárt feladat'), tile('Commit', n(commits.length), `${days.length} munkanapon`), tile('Zöld tesztfutás', ended ? `${green}/${ended}` : '–', 'a GitHubon, a munkaágon')),
      h('div', { class: 'cols even' },
        card('Commitok naponta', null, dayChart()),
        card('Lezárt feladatok fajtánként', null, h('div', null, byType.map(([k, l]) => h('div', { class: 'hbar' }, h('span', null, TYPE[k]), h('i', { style: { width: Math.max(1, l.length / most * 100) + '%' } }), h('b', { class: 'num' }, l.length)))))),
      card('Mivel telt egy-egy nap', go('#naplo', 'Munkanapló'), h('div', { class: 'scroll' }, h('table', { class: 'matrix' }, h('caption', null, 'Naplóbejegyzések száma naponként és munkafajtánként'), h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Nap'), kinds.map(k => h('th', { scope: 'col' }, h('span', null, { content: 'Tananyag', docs: 'Leírás' }[k] || KIND[k][0]))))),
        h('tbody', null, days.slice().reverse().map(d => h('tr', null, h('th', { scope: 'row' }, go('#naplo/' + d.d, short(d.d))), kinds.map(k => { const v = cell(d, k); return h('td', { class: v ? null : 'zero', style: { '--v': v / max * 2 } }, v || '–'); }))))))),
      h('div', { class: 'cols even' },
        card('Gépi tesztfutások', null, R.length ? [h('p', { class: 'small soft' }, `A legutóbbi ${R.length} futás, a legfrissebb elöl · lekérve: ${when(S.ci.at)}`), h('div', { class: 'runs' }, R.map(r => ext(`${GH}/actions/runs/${r.id}`, `${short(r.d)} ${r.t}: ${RUN[r.state][0]}, ${r.h}`, r.state, icon(RUN[r.state][1]))))] : h('p', { class: 'empty' }, 'Még nincs adat a futásokról.')),
        card('Teljes helyi tesztcsomag', null, T ? [h('p', null, h('b', { class: 'num' }, `${n(T.suites.reduce((a, s) => a + s.checks, 0))} ellenőrzés, ${T.suites.reduce((a, s) => a + s.failed, 0) || 'nincs'} hiba`)), h('p', { class: 'small soft' }, `${T.date} · ${T.commit} · ${T.seconds} mp · ${T.suites.reduce((a, s) => a + s.known, 0)} indokolt, ismert eltérés`),
          h('details', null, h('summary', null, `${T.suites.length} csomag`), h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Csomag'), h('th', { scope: 'col', class: 'n' }, 'Ellenőrzés'))), h('tbody', null, T.suites.map(s => h('tr', null, h('td', null, s.name), h('td', { class: 'n' }, n(s.checks)))))))),
          h('details', null, h('summary', null, 'Amit a gép nem tud ellenőrizni'), h('ul', { class: 'rows' }, T.notCovered.map(x => h('li', { class: 'entry small' }, x))))] : h('p', { class: 'empty' }, 'Nincs mentett teljes futás.'))),
      card('Tananyag szintenként', null, h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Szint'), cols.map(c => h('th', { scope: 'col', class: 'n' }, c[1])))), h('tbody', null, C.levels.map(l => h('tr', null, h('th', { scope: 'row' }, 'HSK\u00a0' + l.level), cols.map(c => h('td', { class: 'n' }, n(l[c[0]])))))), h('tfoot', null, h('tr', null, h('th', { scope: 'row' }, 'Összesen'), cols.map(c => h('td', { class: 'n' }, n(total(c[0])))))))),
        h('p', { class: 'small soft lead' }, `${n(C.words)} szó, ${n(C.cards)} kártya, ${n(C.sentences)} különböző példamondat. ${C.tests} dolgozat, ${C.measures} mérőszó. Nyelvtan: nyelvtani pontok; Kártya: szókártyák; Kvíz és Vizsga: kérdések. A leckék számában az előkészítő nincs benne, a többi oszlopban a HSK 1-nél szerepel.`)),
      card('Nyelvi hibajegyzék', ext(`${GH}/blob/${encodeURI(REL.branch)}/lektoralas/hibajegyzek.csv`, null, 'small', 'A teljes lista'), h('p', null, `${S.errata.total} tételből ${S.errata.total - S.errata.open.length} lezárva.`), S.errata.open.length > 0 && h('ul', { class: 'rows' }, S.errata.open.map(e => h('li', { class: 'entry' }, h('b', null, `${e.no}. tétel · ${e.where}`), h('p', { class: 'small lead' }, 'Most: ', e.was), h('p', { class: 'small lead' }, 'Javaslat: ', e.want)))), h('p', { class: 'small soft lead' }, 'A kínai szöveget anyanyelvi beszélő nem ellenőrizte.'))];
  }

  // ── útvonal: #resz/elem?szuro=… ──
  const VIEWS = { attekintes: ['Áttekintés', overview], roadmap: ['Roadmap', roadmap], naplo: ['Munkanapló', log], feladatok: ['Feladatok', tasks], kiadas: ['Kiadási központ', release], statisztika: ['Statisztikák', stats] };
  let shown = '';
  function show(focus) {
    const [route, q] = location.hash.slice(1).split('?'), [view, arg] = route.split('/'), key = VIEWS[view] ? view : 'attekintes';
    nav.replaceChildren(h('ul', null, Object.entries(VIEWS).map(([k, v]) => h('li', null, h('a', { href: '#' + k, 'aria-current': k === key ? 'page' : null }, v[0])))));
    const here = nav.querySelector('[aria-current]'); nav.scrollLeft = here.offsetLeft - 48;
    main.replaceChildren(...VIEWS[key][1](arg, q ? new URLSearchParams(q) : null).flat(3).filter(Boolean));
    main.querySelectorAll('.days').forEach(d => { d.scrollLeft = d.scrollWidth; });            // a legfrissebb nap mindig látszik
    document.title = `${VIEWS[key][0]} · HanziFlow fejlesztői központ`;
    shown = key;
    if (!focus) return;
    const target = key === 'roadmap' && arg ? document.getElementById('szakasz-' + arg) : key === 'feladatok' && arg ? document.getElementById('feladat-' + arg) : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    (target && target.querySelector('summary, h2') || main.querySelector('h1')).focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', () => show(true));
  document.querySelector('[data-skip]').addEventListener('click', e => { e.preventDefault(); main.focus(); });

  // ── élő GitHub-adat: nyilvános lekérések, kulcs nélkül (óránként 60 engedélyezett) ──
  const SHA = /^[0-9a-f]{40}$/;
  async function get(path) {
    const r = await fetch(`https://api.github.com/repos/${S.repo}/${path}`, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit', signal: AbortSignal.timeout(12000) });
    if (r.status === 403 || r.status === 429) throw new Error('limit');
    if (!r.ok) throw new Error('net');
    return r.json();
  }
  async function refresh() {
    live = { state: 'loading' }; repaint();
    try {
      const b = encodeURIComponent(REL.branch);
      const [base, fresh, act] = await Promise.all([get('branches/' + encodeURIComponent(REL.base)), get(`commits?per_page=100&sha=${b}&since=${encodeURIComponent(S.git.headAt)}`), get(`actions/runs?per_page=50&branch=${b}`)]);
      const add = fresh.filter(c => SHA.test(c.sha) && !index.has(c.sha.slice(0, 7)) && c.parents.length < 2).map(c => Object.assign({ h: c.sha.slice(0, 7), s: String(c.commit.message).split('\n')[0] }, local(c.commit.author.date)));
      S.git.commits = add.concat(S.git.commits); S.git.ahead += add.length;
      if (fresh[0] && SHA.test(fresh[0].sha)) S.git.headAt = fresh[0].commit.committer.date;
      const list = act.workflow_runs.filter(r => r.name === 'Tesztek' && SHA.test(r.head_sha)).map(r => Object.assign({ id: Number(r.id), h: r.head_sha.slice(0, 7), state: r.status === 'completed' ? r.conclusion : 'running' }, local(r.created_at)));
      if (list[0]) { const js = await get(`actions/runs/${list[0].id}/jobs`); list[0].jobs = js.jobs.map(j => ({ name: j.name, state: j.status === 'completed' ? j.conclusion : 'running' })); }
      if (list.length) S.ci = { at: new Date().toISOString(), runs: list };
      reindex();
      live = { state: 'live', at: new Date().toISOString(), note: base.commit.sha === S.git.base ? '' : 'moved' };
    } catch (e) { live = { state: 'saved', note: e.message === 'limit' ? 'limit' : 'net' }; }
    repaint();
  }
  // frissítés közben az olvasó helye, a nyitott részek és a szűrőmezők maradnak
  function repaint() {
    const opened = [...main.querySelectorAll('details')].map(d => d.open), y = window.scrollY, act = document.activeElement, key = act && act.dataset && act.dataset.filter;
    if (key) { const t = main.querySelector('.top'); t.replaceWith(top(VIEWS[shown][0])); return; }
    show(false);
    const now = [...main.querySelectorAll('details')]; if (now.length === opened.length) now.forEach((d, i) => { d.open = opened[i]; });
    window.scrollTo(0, y);
  }
  show(!!location.hash);
  refresh();
})();
