// Belépés és regisztráció: az auth.js és a sync.js változatlanul fut, csak a Firebase SDK hamis (a kiszolgálót a lap sessionStorage-e játssza).
// Mit hív az oldal, mit mond hibánál, hová visz, és megmarad-e a tanulói adat — régi mentéssel és új felhasználóval. Valódi Firebase-t nem próbál.
const { read } = require('../lib/load');
const KEYS = read('js/sync.js').match(/EXACT_KEYS = \[([\s\S]*?)\];/)[1].match(/'hanziflow_\w+'/g).map(k => k.slice(1, -1));
const old = () => JSON.parse(read('tests/fixtures/regi-mentes.json'));
const DOC = 'users/u1/apps/hanziflow';

function sdk(init) {                                        // a böngészőben fut, az oldal scriptjei előtt
  const get = () => JSON.parse(sessionStorage.getItem('sdk') || JSON.stringify(Object.assign({ user: null, docs: {}, calls: [] }, init)));
  const put = f => { const s = get(); f(s); sessionStorage.setItem('sdk', JSON.stringify(s)); };
  const deep = (a, b) => { const o = Object.assign({}, a); Object.keys(b).forEach(k => { o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? deep(o[k] || {}, b[k]) : b[k]; }); return o; };
  const ref = p => ({ path: p, collection: n => ({ doc: d => ref(p + '/' + n + '/' + d) }), get: async () => { if (get().deny) throw { code: 'permission-denied' }; return snap(p); }, set: async (v, o) => put(s => { s.docs[p] = o && o.merge ? deep(s.docs[p] || {}, v) : v; }) });
  const snap = p => { const d = get().docs[p]; return { exists: !!d, data: () => Object.assign({}, d, { updatedAt: { toMillis: () => d.updatedAt } }) }; };
  const wrap = u => u && Object.assign({ updateProfile: async x => { put(s => { s.calls.push(['profil', x.displayName]); s.user.displayName = x.displayName; }); } }, u);
  let cb = () => {};
  const enter = (call, email, name) => { put(s => { s.calls.push(call); if (!init.fail) s.user = { uid: /^bela@/.test(email) ? 'u2' : 'u1', email, displayName: name || null }; }); if (init.fail) throw { code: init.fail }; cb(wrap(get().user)); return { user: wrap(get().user) }; };
  const auth = { get currentUser() { return wrap(get().user); }, setPersistence() {}, onAuthStateChanged: f => { cb = f; setTimeout(() => f(wrap(get().user)), 0); },
    signInWithEmailAndPassword: async (e, p) => enter(['belépés', e, p], e, 'Kovács Éva'), createUserWithEmailAndPassword: async (e, p) => enter(['regisztráció', e, p], e),
    sendPasswordResetEmail: async function (e) { put(s => { s.calls.push(['jelszó', e, this.languageCode]); }); if (init.reset) throw { code: init.reset, message: 'raw english' }; },
    signInWithPopup: async p => enter(['google', p.id], 'g@pelda.hu', 'Google Éva'), signOut: async () => { put(s => { s.calls.push(['ki']); s.user = null; }); cb(null); } };
  const A = () => auth; A.Auth = { Persistence: { LOCAL: 'local' } }; A.GoogleAuthProvider = function () { this.id = 'google.com'; };
  const F = () => ({ collection: n => ({ doc: d => ref(n + '/' + d) }), runTransaction: async f => f({ get: async r => { if (get().deny) throw { code: 'permission-denied' }; return snap(r.path); }, set: (r, v, o) => put(s => { s.docs[r.path] = o && o.merge ? deep(s.docs[r.path] || {}, v) : v; }) }) });
  F.FieldValue = { serverTimestamp: () => Date.now() };
  if (init.off) return;
  window.firebase = { apps: [], initializeApp() {}, auth: A, firestore: F };
  document.addEventListener('DOMContentLoaded', () => ['app', 'auth', 'firestore'].forEach(n => { const s = document.createElement('script'); s.type = 'text/plain'; s.dataset.fb = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-' + n + '-compat.js'; document.head.appendChild(s); }), { capture: true, once: true });
}
const ready = page => page.waitForFunction(() => HanziFlowAuth.isEnabled());
const server = page => page.evaluate(() => JSON.parse(sessionStorage.getItem('sdk') || '{"calls":[],"docs":{}}'));
const until = async (page, f) => { for (let i = 0; i < 60; i++) { const s = await server(page); if (f(s)) return s; await page.waitForTimeout(50); } return server(page); };
const home = page => page.waitForURL(u => u.pathname.endsWith('/HanziFlow/index.html'), { timeout: 4000 }).then(() => true, () => false);
const error = async page => (await page.locator('.auth-error-box.visible').count()) ? page.innerText('.auth-error-box') : '';
const same = (now, was, keys) => (keys || Object.keys(was)).filter(k => k in was && now[k] !== JSON.stringify(was[k]));

module.exports = () => {
  const jobs = [], add = (name, init, seed, run) => jobs.push({ name: 'belépés:' + name, async run(page, r, t) {
    if (seed) await t.seed(seed);
    await page.addInitScript(sdk, init);
    const ok = await run(page, r, t);
    r.feature('Belépés (hamis Firebase)', name, ok ? 'verified' : 'failed');
  } });

  add('regisztráció régi mentéssel', {}, old(), async (page, r, t) => {
    const was = old();
    await t.go('pages/register.html'); await ready(page);
    let ok = r.check('belépés:régi:megnyitás', !same(await t.stored(), was).length, 'az oldal megnyitása adatot változtatott');
    await page.fill('#firstname', ' Éva '); await page.fill('#lastname', 'Kovács'); await page.fill('#email', ' eva@pelda.hu '); await page.fill('#password', 'Titkos-123'); await page.fill('#passwordConfirm', 'Titkos-123');
    await page.check('#terms'); await page.click('#registerBtn');
    ok = r.check('belépés:régi:átirányítás', await home(page), page.url()) && ok;
    const s = await until(page, x => x.docs[DOC]);
    ok = r.check('belépés:régi:hívás', JSON.stringify(s.calls) === JSON.stringify([['regisztráció', 'eva@pelda.hu', 'Titkos-123'], ['profil', 'Éva Kovács']]), JSON.stringify(s.calls)) && ok;
    const bad = same(await t.stored(), was);
    ok = r.check('belépés:régi:helyi-adat', !bad.length, 'megváltozott: ' + bad) && ok;
    const up = (s.docs[DOC] || { data: {} }).data, miss = KEYS.filter(k => k in was && up[k] !== JSON.stringify(was[k]));
    ok = r.check('belépés:régi:felhő', !miss.length && Object.keys(up).length >= 11, 'nem (vagy másként) ment fel: ' + miss) && ok;
    ok = r.check('belépés:régi:jelszó-nem-tárolt', !JSON.stringify(await t.stored()).includes('Titkos-123') && !page.url().includes('Titkos'), 'a jelszó bekerült a tárolóba vagy a címbe') && ok;
    return ok;
  });

  const cloud = { [DOC]: { data: Object.fromEntries(KEYS.filter(k => k in old()).map(k => [k, JSON.stringify(old()[k])])), updatedAt: 5 } };
  add('új eszköz, meglévő fiók (Enterrel)', { docs: cloud }, null, async (page, r, t) => {
    await t.go('pages/login.html'); await ready(page);
    await page.fill('#email', 'eva@pelda.hu'); await page.fill('#password', 'Titkos-123'); await page.press('#password', 'Enter');
    let ok = r.check('belépés:új:átirányítás', await home(page), page.url());
    const s = await server(page), was = old(), keys = KEYS.filter(k => k in was);
    ok = r.check('belépés:új:hívás', JSON.stringify(s.calls) === '[["belépés","eva@pelda.hu","Titkos-123"]]', JSON.stringify(s.calls)) && ok;
    const got = await t.untilStored('hanziflow_path_v1', v => Object.keys(v.steps).length === 4);
    ok = r.check('belépés:új:letöltés', got.ok && !same(await t.stored(), was, keys).length, 'hiányzik: ' + same(await t.stored(), was, keys)) && ok;
    await t.go('pages/stats.html');
    ok = r.check('belépés:új:statisztika', (await page.innerText('.st-row-top')).includes('4 / 16'), 'a letöltött haladás nem látszik') && ok;
    // előzmények törlése belépve: a kérdés megmondja, hogy a fiókból is törlődik, és szinkron után sem jön vissza
    await page.click('[data-tab="history"]'); await page.click('#shClear');
    const ask = await page.innerText('.hf-exit-text');
    await page.locator('button:visible', { hasText: /^Törlés$/ }).click(); await page.locator('.st-empty').waitFor();
    await page.evaluate(() => HanziFlowSync.syncNow());
    const left = JSON.parse((await server(page)).docs[DOC].data.hanziflow_sessions_v1);
    ok = r.check('belépés:előzmény-törlés', /fiókodból és a többi eszközödről/.test(ask) && !left.length && !JSON.parse((await t.stored()).hanziflow_sessions_v1 || '[]').length, ask + ' | felhőben: ' + left.length) && ok;
    keys.splice(keys.indexOf('hanziflow_sessions_v1'), 1);
    // már bejelentkezve a belépő oldal a fiókot mutatja; kijelentkezés után a helyi haladás megmarad
    await t.go('pages/login.html'); await ready(page);
    ok = r.check('belépés:fiók-lap', (await page.innerText('.auth-card')).includes('eva@pelda.hu') && !(await page.isVisible('#authForm')), await page.innerText('.auth-card')) && ok;
    await page.click('.auth-account button'); await page.locator('#authForm').waitFor();
    const after = await t.stored();
    ok = r.check('belépés:kijelentkezés', !same(after, was, keys).length && !after.hanziflow_cached_user && (await server(page)).calls.pop()[0] === 'ki', 'a kijelentkezés adatot vitt magával') && ok;
    return ok;
  });

  // a teljes kör egy böngészőben: vendég haladás → regisztráció → kijelentkezés → új jelszó → belépés → másik fiók → vissza
  add('végigjárt fiók: statisztika, regisztráció, jelszó, belépés, másik fiók', {}, old(), async (page, r, t) => {
    const stats = async () => {
      await t.go('pages/stats.html'); await ready(page); const out = [];
      if (await page.evaluate(() => !!HanziFlowAuth.getUser())) await page.evaluate(() => HanziFlowSync.syncNow());
      for (const tab of await page.$$eval('.stats-tab', b => b.map(x => x.dataset.tab))) { await page.click(`.stats-tab[data-tab="${tab}"]`); out.push(tab + ': ' + await page.innerText('#statsMain')); }
      return out.join('\n');
    };
    const out = async () => { await t.go('pages/login.html'); await ready(page); await page.click('.auth-account button'); await page.locator('#authForm').waitFor(); };
    const signup = async mail => { await t.go('pages/register.html'); await ready(page); await page.fill('#email', mail); await page.fill('#password', 'Titkos-123'); await page.fill('#passwordConfirm', 'Titkos-123'); await page.check('#terms'); await page.click('#registerBtn'); return home(page); };
    const guest = await stats();
    let ok = r.check('végigjárt:regisztráció', await signup('eva@pelda.hu') && (await stats()) === guest, 'a regisztráció után más a statisztika');
    const mine = (await until(page, x => x.docs[DOC])).docs[DOC].data;
    await out();
    ok = r.check('végigjárt:kijelentkezve', (await stats()) === guest, 'a kijelentkezés után más a statisztika') && ok;
    await t.go('pages/login.html'); await ready(page); await page.click('#forgotBtn'); await page.fill('#resetEmail', 'eva@pelda.hu'); await page.click('#resetBtn'); await page.locator('#resetSent').waitFor();
    await page.click('#resetBack'); await page.fill('#password', 'Uj-Titkos-1'); await page.click('#loginBtn');
    ok = r.check('végigjárt:új-jelszóval', await home(page) && JSON.stringify((await server(page)).calls.slice(-2)) === '[["jelszó","eva@pelda.hu","hu"],["belépés","eva@pelda.hu","Uj-Titkos-1"]]' && (await stats()) === guest, 'új jelszóval belépve más a statisztika') && ok;
    await out();
    ok = r.check('végigjárt:másik-fiók', await signup('bela@pelda.hu'), page.url()) && ok;
    const other = await stats(), now = await t.stored();
    ok = r.check('végigjárt:másik-fiók-üres', other !== guest && !/\b4 \/ 16/.test(other) && !['hanziflow_path_v1', 'hanziflow_sessions_v1', 'hanziflow_srs_v1'].some(k => k in now), 'az előző fiók haladása látszik: ' + other.slice(0, 300)) && ok;
    const docs = (await server(page)).docs;
    ok = r.check('végigjárt:felhő-külön', !Object.keys((docs['users/u2/apps/hanziflow'] || { data: {} }).data).length && JSON.stringify(docs[DOC].data) === JSON.stringify(mine), 'a két fiók felhős adata keveredett') && ok;
    await out(); await page.fill('#email', 'eva@pelda.hu'); await page.fill('#password', 'Uj-Titkos-1'); await page.click('#loginBtn');
    return r.check('végigjárt:vissza', await home(page) && (await stats()) === guest, 'az első fiók nem kapta vissza a haladását') && ok;
  });

  add('új felhasználó, Google-lel', {}, null, async (page, r, t) => {
    await t.go('pages/register.html'); await ready(page); await page.click('#googleBtn');
    let ok = r.check('belépés:google', await home(page) && JSON.stringify((await server(page)).calls) === '[["google","google.com"]]', page.url());
    const now = await t.stored(), made = KEYS.filter(k => k in now);
    ok = r.check('belépés:új:üres', !made.length, 'adat jött létre: ' + made) && ok;
    await page.click('.hf-user-btn');                      // a Firebase betöltése közben is nyitva marad, és a végén a valódi állapotot írja ki
    await page.locator('.hf-sync-status', { hasText: 'Szinkronizálva' }).waitFor();
    const menu = await page.innerText('.hf-user-menu');
    ok = r.check('belépés:fiókmenü', menu.includes('Google Éva') && menu.includes('g@pelda.hu') && !/\p{Extended_Pictographic}/u.test(menu), menu) && ok;
    // a gomb feliratai sorban (az időzítőket a tesztkörnyezet gyorsítja): „Kész" csak akkor, ha a felhő tényleg elfogadta
    const labels = async deny => { await page.evaluate(d => { const s = JSON.parse(sessionStorage.sdk); s.deny = d; sessionStorage.sdk = JSON.stringify(s); const b = document.querySelector('.hf-sync-now');
        window.said = []; if (window.watch) window.watch.disconnect(); window.watch = new MutationObserver(() => window.said.push(b.textContent)); window.watch.observe(b, { childList: true }); }, deny);
      await page.click('.hf-sync-now'); await page.waitForFunction(() => window.said.includes('Szinkronizálás most')); return page.evaluate(() => window.said[1]); };
    const good = await labels(false), bad = await labels(true);
    ok = r.check('belépés:szinkron-visszajelzés', good === 'Kész' && bad === 'Nem sikerült', good + ' / ' + bad) && ok;
    return ok;
  });

  add('hibás adatok', { fail: 'auth/invalid-credential' }, old(), async (page, r, t) => {
    const calls = async () => (await server(page)).calls.length;
    await t.go('pages/login.html'); await ready(page); await page.click('#loginBtn');
    let ok = r.check('belépés:hiányzó', /Add meg/.test(await error(page)) && !(await calls()), await error(page));
    await page.fill('#email', 'eva@pelda.hu'); await page.fill('#password', 'rossz'); await page.click('#loginBtn');
    await page.locator('.auth-error-box', { hasText: 'Hibás' }).waitFor();
    ok = r.check('belépés:hibás-jelszó', (await error(page)) === 'Hibás e-mail vagy jelszó.' && page.url().endsWith('login.html') && await page.isEnabled('#loginBtn') && (await page.innerText('#loginBtn')) === 'Bejelentkezés', await error(page)) && ok;
    await page.click('#togglePw');
    ok = r.check('belépés:jelszó-látszik', (await page.getAttribute('#password', 'type')) === 'text' && (await page.inputValue('#password')) === 'rossz', 'a szem gomb nem működik') && ok;
    await t.go('pages/register.html'); await ready(page);
    const n = await calls();
    await page.fill('#email', 'eva@pelda.hu'); await page.fill('#password', 'Titkos-123'); await page.fill('#passwordConfirm', 'Titkos-124');
    await page.click('#registerBtn');
    ok = r.check('belépés:feltételek', /feltétel/.test(await error(page)) && (await calls()) === n, await error(page)) && ok;
    await page.check('#terms'); await page.click('#registerBtn');
    ok = r.check('belépés:eltérő-jelszó', await page.isVisible('#pwMatchError') && (await calls()) === n, 'eltérő jelszóval is küldött') && ok;
    const bad = same(await t.stored(), old());
    return r.check('belépés:hiba:helyi-adat', !bad.length, 'megváltozott: ' + bad) && ok;
  });

  // jelszó-visszaállítás: ugyanaz a válasz létező és nem létező fióknál; a hibák érthetők; a tanulói adat és a belépés érintetlen
  const said = {}, ask = async (page, t, mail) => { await t.go('pages/login.html'); await ready(page); await page.fill('#email', mail); await page.click('#forgotBtn'); await page.press('#resetEmail', 'Enter'); };
  [['létező fiók', null], ['nem létező fiók', 'auth/user-not-found'], ['letiltott fiók', 'auth/user-disabled']].forEach(([n, code]) => add('jelszó: ' + n, { reset: code }, old(), async (page, r, t) => {
    await ask(page, t, ' eva@pelda.hu ');
    await page.locator('#resetSent').waitFor();
    const text = said[n] = await page.innerText('#resetView');
    let ok = r.check('jelszó:válasz:' + n, /Ha ehhez a címhez tartozik fiók/.test(text) && text.includes('eva@pelda.hu') && !(await page.isVisible('#resetBtn')) && !(await error(page)) && Object.values(said).every(x => x === text), text);
    ok = r.check('jelszó:hívás:' + n, JSON.stringify((await server(page)).calls) === '[["jelszó","eva@pelda.hu","hu"]]', JSON.stringify((await server(page)).calls)) && ok;
    await page.click('#resetBack');
    ok = r.check('jelszó:vissza:' + n, await page.isVisible('#loginBtn') && !(await page.isVisible('#resetView')) && (await page.inputValue('#email')) === 'eva@pelda.hu', 'nem a belépő űrlap jött vissza') && ok;
    await page.click('#forgotBtn');
    ok = r.check('jelszó:újra:' + n, await page.isVisible('#resetBtn') && !(await page.isVisible('#resetSent')), 'nem kérhető újra levél') && ok;
    return r.check('jelszó:helyi-adat:' + n, !same(await t.stored(), old()).length, 'adat változott') && ok;
  }));
  [['auth/invalid-email', /^Érvénytelen e-mail-cím/], ['auth/network-request-failed', /^Nincs kapcsolat/], ['auth/too-many-requests', /^Túl sok próbálkozás/], ['auth/internal-error', /^A levelet most nem sikerült/]].forEach(([code, want]) => add('jelszó: ' + code, { reset: code }, null, async (page, r, t) => {
    await ask(page, t, 'eva@pelda.hu'); await page.locator('#resetView .auth-error-box.visible').waitFor();
    return r.check('jelszó:hiba:' + code, want.test(await error(page)) && await page.isEnabled('#resetBtn') && (await page.innerText('#resetBtn')) === 'Levél küldése' && !(await page.isVisible('#resetSent')), await error(page));
  }));
  add('jelszó: hiányos cím', {}, null, async (page, r, t) => {
    await ask(page, t, ''); let ok = r.check('jelszó:üres', /Add meg/.test(await error(page)), await error(page));
    await page.fill('#resetEmail', 'eva@'); await page.click('#resetBtn');
    ok = r.check('jelszó:formátum', /Érvénytelen/.test(await error(page)) && !(await server(page)).calls.length, await error(page)) && ok;
    await page.click('#resetBack'); await page.fill('#email', 'eva@pelda.hu'); await page.click('#loginBtn');      // a hibadoboz a látható űrlapba kerül
    return r.check('jelszó:belépés-hiba', await page.isVisible('#authForm .auth-error-box'), 'a belépés hibája nem látszik') && ok;
  });

  add('nincs kapcsolat', { off: true }, old(), async (page, r, t) => {
    await t.go('pages/login.html'); await page.fill('#email', 'eva@pelda.hu'); await page.fill('#password', 'Titkos-123'); await page.click('#loginBtn');
    const ok = r.check('belépés:nem-érhető-el', /most nem érhető el/.test(await error(page)) && page.url().endsWith('login.html'), await error(page));
    return r.check('belépés:offline:helyi-adat', !same(await t.stored(), old()).length, 'adat változott') && ok;
  });

  [['mobil', { width: 320, height: 640 }], ['tablet', { width: 820, height: 1100 }], ['asztali', { width: 1280, height: 800 }]].forEach(([vn, viewport]) => jobs.push({ name: 'belépés:elrendezés:' + vn, options: { viewport }, async run(page, r, t) {
    for (const p of ['login', 'register', 'jelszó', 'elküldve']) {
      if (p.length < 7 || p === 'register') await t.go(`pages/${p === 'jelszó' ? 'login' : p}.html`);
      if (p === 'jelszó') await page.click('#forgotBtn');
      if (p === 'elküldve') { await page.evaluate(() => { HanziFlowAuth.isEnabled = () => true; HanziFlowAuth.resetPassword = async () => {}; }); await page.fill('#resetEmail', 'nagyon.hosszu.nevu.tanulo.valaki@peldaszolgaltato.example.hu'); await page.click('#resetBtn'); await page.locator('#resetSent').waitFor(); }
      const s = await page.evaluate(() => {
        const see = n => n.getClientRects().length, m = document.querySelector('main'), box = n => n.getBoundingClientRect();
        return { over: document.documentElement.scrollWidth - innerWidth, h1: [...document.querySelectorAll('h1')].filter(see).length, dead: document.querySelectorAll('a[href="#"]').length,
          low: [...m.querySelectorAll('button, a, input:not([type=checkbox]), label.form-check')].filter(n => see(n) && box(n).height < 43.5).map(n => n.id || n.textContent.trim()),
          small: [...m.querySelectorAll('*')].filter(n => see(n) && [...n.childNodes].some(c => c.nodeType === 3 && c.data.trim()) && parseFloat(getComputedStyle(n).fontSize) < 12).length,
          names: m.querySelectorAll('input[name]').length, unlabelled: [...m.querySelectorAll('input')].filter(i => !i.labels.length).length, emoji: /\p{Extended_Pictographic}/u.test(m.innerText) };
      });
      const ok = r.check(`belépés:elrendezés:${p}:${vn}`, s.over <= 0 && s.h1 === 1 && !s.dead && !s.low.length && !s.small && !s.names && !s.unlabelled && !s.emoji, JSON.stringify(s));
      r.feature('Belépés (hamis Firebase)', `${p} elrendezése (${vn})`, ok ? 'verified' : 'failed');
    }
  } }));
  return jobs;
};
