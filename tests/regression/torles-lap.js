// „HanziFlow-adataim törlése" a felületen: a két lap, a hibaüzenetek, a nyitva maradt lapok (P6), a Vissza gomb, a másik eszköz értesítése, a külön maradó
// haladás. Hamis Firebase a valódi szabályfájllal (tests/lib/fb-page.js); a protokoll részletes próbái: tests/regression/torles.js.
const { read } = require('../lib/load'), cloud = require('../lib/cloud'), attach = require('../lib/fb-page'), { BASE } = require('../lib/browser');
const APPS = 'users/u1/apps/', MARK = APPS + 'hanziflow-torles', WORD = 'TÖRLÉS';
const old = () => JSON.parse(read('tests/fixtures/regi-mentes.json'));
const OTHERS = { nihoncore_path_v1: '{"steps":{"n5":1}}', nihoncore_sessions_v1: '[1]', nc_theme: 'ink', hanziflow_theme: 'ink', hanziflow_audio_on: '1', hanziflow_helpers_pinyin_off: '1', hanziflow_account_u7: '{"hanziflow_goal_v1":"1"}' };
const SES = 'hanziflow_sessions_v1', PATH = 'hanziflow_path_v1';
const PRESERVED = /^hanziflow_(theme|audio_on|helpers_(pinyin|tones|hu)_off|dlg_zhonly|timer|toc_v1|lobby_custom_open|pwa_install_dismissed_ts|cached_user|account_.*|sync_epoch|sync_off|sync_v2|sync_updatedAt)$/;

module.exports = () => {
  const jobs = [], add = (name, f, options) => jobs.push({ name: 'törlés-lap:' + name, options, async run(page, r, t) {
    let ok = true;
    const check = (id, good, detail) => { ok = r.check('törlés-lap:' + id, good, typeof detail === 'string' ? detail : JSON.stringify(detail)) && ok; };
    const net = cloud(), T = {
      net, check, t, page,
      raw: v => t.stored().then(async () => { const w = await page.context().newPage(); await w.goto(BASE + '__tanu.html'); await w.evaluate(x => Object.keys(x).forEach(k => localStorage.setItem(k, x[k])), v); await w.close(); }),
      synced: p => p.waitForFunction(() => { const m = JSON.parse(localStorage.getItem('hanziflow_sync_v2') || 'null'); return m && m.uid && HanziFlowSync.linked() && !m.guest; }),
      title: p => p.innerText('.hf-exit-title'), learner: s => Object.keys(s).filter(k => k.startsWith('hanziflow_') && !PRESERVED.test(k)),
      wait: async (f, what) => { for (let i = 0; i < 100; i++) { if (await f()) return true; await page.waitForTimeout(40); } check(what + ':megtörtént', false, 'négy másodperc alatt sem'); return false; },
      async step1(p) { await p.click('.hf-exit-yes'); await p.waitForSelector('#hfEraseWord'); },
      async erase(p) { await this.step1(p); await p.fill('#hfEraseWord', WORD); await p.click('.hf-exit-yes'); await p.waitForURL(u => u.pathname.endsWith('/HanziFlow/index.html')); await p.waitForSelector('.hf-exit-backdrop'); }
    };
    await f(T, page, t, check);
    r.feature('HanziFlow-adatok törlése (felület, hamis Firebase)', name, ok ? 'verified' : 'failed');
  } });

  // a fiókmenüből, régi (0. generációs) mentéssel, mobilon és asztalon
  for (const [view, options] of [['mobil', {}], ['kis telefon', { viewport: { width: 320, height: 568 } }], ['asztal', { viewport: { width: 1366, height: 800 } }]]) add('a fiókmenüből, ' + view, async (T, page, t, check) => {
    await attach(page.context(), T.net, { user: 'u1' });
    await t.seed(old()); await T.raw(OTHERS);
    await t.go('index.html'); await T.wait(() => T.net.docs[APPS + 'hanziflow'], 'menü:feltöltés'); await T.synced(page);
    T.net.docs['users/u1'] = { data: { nihoncore_path_v1: 'x' } };
    await page.click('.hf-user-btn'); await page.click('.hf-user-erase');
    const text = await page.innerText('.hf-exit-sheet');
    check(view + ':következmények', ['Ez végleges', 'nem állítható vissza', 'a szókincsed', 'a tanulási út', 'többi eszközödről', 'a fiókod', 'NihonCore'].every(x => text.includes(x)), text);
    check(view + ':biztonságos-fókusz', await page.evaluate(() => document.activeElement.classList.contains('hf-exit-no')), 'nem a Mégsem gomb kapta a fókuszt');
    await page.waitForFunction(() => document.querySelector('.hf-exit-sheet').getAnimations().every(a => a.playState === 'finished'));
    const fit = await page.evaluate(() => { const b = document.querySelector('.hf-exit-sheet').getBoundingClientRect(), a = [...document.querySelectorAll('.hf-exit-actions .btn')].map(x => x.getBoundingClientRect()); return b.top >= 0 && b.bottom <= innerHeight && b.left >= 0 && b.right <= innerWidth && document.querySelector('.hf-exit-sheet').scrollTop === 0 && a.every(x => x.height >= 44 && x.bottom <= innerHeight); });
    check(view + ':elfér', fit, 'a lap nem fér el a képernyőn');
    await page.keyboard.press('Escape'); check(view + ':mégsem', !(await page.locator('.hf-exit-backdrop').count()) && !T.net.docs[MARK] && !!(await t.view())[PATH], 'az Esc nem zárta be, vagy törölt');
    await page.click('.hf-user-btn'); await page.click('.hf-user-erase'); await T.step1(page);
    const btn = page.locator('.hf-exit-yes');
    check(view + ':tiltva', await btn.isDisabled(), 'a szó beírása nélkül is törölhető');
    for (const [v, want] of [['törlé', false], ['torles', false], ['törlés', true], [' TÖRLÉS ', true]]) { await page.fill('#hfEraseWord', v); check(view + ':szó:' + v, await btn.isEnabled() === want, 'a gomb állapota rossz'); }
    await page.fill('#hfEraseWord', 'nem'); await page.keyboard.press('Enter'); check(view + ':enter-rossz-szóval', !T.net.docs[MARK], 'törölt');
    await page.fill('#hfEraseWord', WORD); await page.keyboard.press('Enter');
    await page.waitForURL(u => u.pathname.endsWith('/HanziFlow/index.html')); await page.waitForSelector('.hf-exit-backdrop');
    check(view + ':értesítés', /törlődtek/.test(await T.title(page)) && /Tiszta lappal/.test(await page.innerText('.hf-exit-text')), await page.innerText('.hf-exit-sheet'));
    await page.click('.hf-exit-no'); await T.wait(() => page.evaluate(() => !HanziFlowSync.told()), view + ':értesítés-lezárva');
    const s = await t.view();
    check(view + ':eszköz', !T.learner(s).filter(k => ![PATH, SES].includes(k)).length && !JSON.parse(s[PATH] || '{}').level && !JSON.parse(s[SES] || '[]').length, T.learner(s));
    check(view + ':megmarad', Object.keys(OTHERS).every(k => s[k] === OTHERS[k]) && !!s.hanziflow_cached_user && !!T.net.docs['users/u1'].data.nihoncore_path_v1, s);
    check(view + ':felhő', JSON.stringify(Object.keys(T.net.docs).sort()) === JSON.stringify(['users/u1', MARK]) && T.net.docs[MARK].gen === 1, T.net.docs);
    check(view + ':belépve-marad', await page.evaluate(() => !!HanziFlowAuth.getUser() || !!HanziFlowAuth.getCachedUser()) && await page.locator('#welcomeLevels, .hf-levels, [data-level]').count() > 0, 'kijelentkezett, vagy nem a szintválasztó látszik');
    await t.go('index.html'); await page.waitForTimeout(300); check(view + ':értesítés-egyszer', !(await page.locator('.hf-exit-backdrop').count()), 'másodszor is megjelent');
  }, options);

  // P6: félbehagyott kör a törlő lapon és egy másik lapon; Vissza gomb
  add('félbehagyott kör két lapon', async (T, page, t, check) => {
    await attach(page.context(), T.net, { user: 'u1' });
    await t.seed(old()); await t.go('index.html'); await T.synced(page); await T.wait(() => T.net.docs[APPS + 'hanziflow'], 'kör:feltöltés');
    const round = async p => { await p.goto(BASE + 'pages/tones.html'); await p.locator('#tonesStart').first().click(); await p.locator('.dont-know-btn').first().click(); return p.evaluate(() => HanziFlowRound.isActive()); };
    const other = await page.context().newPage(), late = await page.context().newPage(); [other, late].forEach(p => p.on('dialog', d => d.accept()));
    // late: hozzá nem jut el időben, hogy a tároló változott; csak az írás pillanatában derülhet ki
    await late.addInitScript(() => { const on = window.addEventListener; window.addEventListener = function (type) { if (type !== 'storage') return on.apply(this, arguments); }; });
    check('kör:fut', await round(other) && await round(late) && await round(page), 'nem indult el a kör');
    await page.evaluate(() => HanziFlowErase.open()); await T.erase(page);
    // a másik lap magától újraindul, kör nélkül, és onnan se mentődik a félbehagyott kör
    await T.wait(() => other.evaluate(() => !HanziFlowRound.isActive() && !HanziFlowSync.locked()).catch(() => false), 'kör:másik-lap');
    check('kör:késő-lap-fut', await late.evaluate(() => HanziFlowRound.isActive()), 'a próba nem azt vizsgálja, amit kell');
    await late.goto(BASE + 'pages/stats.html'); await other.goto(BASE + 'pages/stats.html'); await page.waitForTimeout(200);
    const s = await t.view();
    check('kör:nem-ír-vissza', !JSON.parse(s[SES] || '[]').length && !s.hanziflow_tones_profile_v1 && !(JSON.parse(s[PATH] || '{}').level), T.learner(s));
    await page.goBack().catch(() => {}); await page.waitForTimeout(400); const back = await t.view();
    check('kör:vissza-gomb', !JSON.parse(back[SES] || '[]').length && !back.hanziflow_tones_profile_v1, T.learner(back));
    check('kör:felhő', !JSON.stringify(T.net.docs).includes('"mode'), Object.keys(T.net.docs));
    await other.goto(BASE + 'index.html'); await other.waitForTimeout(400);
    check('kör:új-kör-ment', await (async () => { await other.goto(BASE + 'pages/tones.html'); if (await other.locator('.hf-exit-backdrop .hf-exit-no').count()) await other.click('.hf-exit-no'); await other.locator('#tonesStart').first().click(); await other.locator('.dont-know-btn').first().click(); await other.locator('#tonesExit').click(); await other.locator('.hf-exit-yes').click(); return (await t.untilStored(SES, v => v.length === 1)).ok; })(), 'a törlés utáni kör nem mentődött el');
  });

  // a másik eszköz: a következő megnyitáskor törlődik, és megmondja, miért
  add('a másik eszköz értesítése', async (T, page, t, check) => {
    await attach(page.context(), T.net, { user: 'u1' });
    await t.seed(old()); await t.go('index.html'); await T.synced(page); await T.wait(() => T.net.docs[APPS + 'hanziflow'], 'másik:feltöltés');
    T.net.commit('u1', {}, [{ path: MARK, data: { gen: 1, at: { __ido: 1 } } }, { path: APPS + 'hanziflow', del: true }, { path: APPS + 'hanziflow-szokincs', del: true }]);
    await t.go('pages/stats.html'); await page.waitForSelector('.hf-exit-backdrop');
    const text = await page.innerText('.hf-exit-text'), s = await t.view();
    check('másik:értesítés', /egy másik eszközödön kérted \(\d{4}\. /.test(text) && /NihonCore/.test(text), text);
    check('másik:törölve', !T.learner(s).length || !JSON.parse(s[SES] || '[]').length && !JSON.parse(s[PATH] || '{}').level, T.learner(s));
    await page.click('.hf-exit-no'); check('másik:üres-statisztika', !(await page.locator('.hf-exit-backdrop').count()), 'a lap nem zárható be');
  });

  // hibák: semmi nem törlődik, és az üzenet megmondja, mi a teendő
  add('hálózat nélkül és elutasítva', async (T, page, t, check) => {
    const st = await attach(page.context(), T.net, { user: 'u1' });
    await t.seed(old()); await t.go('pages/stats.html'); await T.synced(page); await T.wait(() => T.net.docs[APPS + 'hanziflow'], 'hiba:feltöltés'); await page.waitForTimeout(200);
    const was = (await t.view())[PATH], cloudWas = JSON.stringify(T.net.docs);
    await page.click('[data-tab="history"].stats-tab'); await page.click('#shErase');
    await page.context().setOffline(true); await page.click('.hf-exit-yes');
    check('hiba:offline', /nem érhető el/.test(await page.innerText('.hf-erase-err')) && !(await page.locator('#hfEraseWord').count()), 'nem jelezte az első lapon');
    await page.context().setOffline(false); await T.step1(page); await page.fill('#hfEraseWord', WORD);
    for (const [code, want] of [['permission-denied', /elutasította/], ['unavailable', /Nem érkezett válasz/]]) {
      T.net.hooks.fail = code; await page.click('.hf-exit-yes'); await page.waitForFunction(w => new RegExp(w).test(document.querySelector('.hf-erase-err').textContent), want.source);
      check('hiba:' + code, await page.locator('.hf-exit-yes').isEnabled(), 'nem próbálható újra');
    }
    T.net.hooks.fail = null;
    check('hiba:semmi-nem-törlődött', (await t.view())[PATH] === was && JSON.stringify(T.net.docs) === cloudWas, 'változott az adat');
    // lassú hálózat: közben a lap nem zárható be, és kétszer nem indítható
    st.delay = 250; await page.click('.hf-exit-yes'); await page.keyboard.press('Escape');
    check('hiba:közben-zárolva', await page.locator('.hf-exit-backdrop').count() === 1 && await page.locator('.hf-exit-yes').isDisabled() && await page.locator('.hf-exit-no').isDisabled(), 'törlés közben bezárható');
    await page.waitForURL(u => u.pathname.endsWith('/HanziFlow/index.html')); check('hiba:utána-sikerül', T.net.docs[MARK].gen === 1, T.net.docs[MARK]);
  });

  // fiók nélkül: csak helyben, felhő nélkül; kijelentkezett, de fiókhoz kötött eszközön belépést kér
  add('fiók nélkül és kijelentkezve', async (T, page, t, check) => {
    const st = await attach(page.context(), T.net, { user: null });
    await t.seed(old()); await T.raw(OTHERS); await t.go('pages/stats.html'); await page.click('[data-tab="history"].stats-tab'); await page.click('#shErase');
    check('vendég:szöveg', !/felhőből/.test(await page.innerText('.hf-exit-text')), 'felhőt említ, pedig nincs fiók');
    await T.erase(page); let s = await t.view();
    check('vendég:törölve', !JSON.parse(s[SES] || '[]').length && !T.net.log.length && ['nihoncore_path_v1', 'nc_theme', 'hanziflow_theme'].every(k => s[k] === OTHERS[k]), T.learner(s));
    await page.click('.hf-exit-no'); await t.seed(old()); st.user = 'u1'; await t.go('index.html'); await T.synced(page); await T.wait(() => T.net.docs[APPS + 'hanziflow'], 'ki:feltöltés'); await page.waitForTimeout(200);
    await page.click('.hf-user-btn'); await page.click('.hf-user-logout'); await T.wait(() => page.evaluate(() => !HanziFlowAuth.getCachedUser()), 'ki:kijelentkezés');
    await t.go('pages/stats.html'); await page.waitForFunction(() => HanziFlowAuth.isEnabled()); await page.waitForTimeout(150);
    await page.click('[data-tab="history"].stats-tab'); await page.click('#shErase'); await page.click('.hf-exit-yes');
    check('ki:belépést-kér', /Jelentkezz be/.test(await page.innerText('.hf-erase-err')) && !!(await t.view())[SES] && !T.net.docs[MARK], await page.innerText('.hf-exit-sheet'));
  });

  // fiók nélküli haladás olyan fiókban, ahol már volt törlés
  add('a külön maradó haladás', async (T, page, t, check) => {
    T.net.docs[MARK] = { gen: 1, at: 5 }; T.net.docs[APPS + 'hanziflow-g1'] = { data: { [PATH]: JSON.stringify({ level: 'zero', steps: { 'fiok-lepes': { best: 1, done: true, ts: 5 } } }) }, updatedAt: 6 };
    await attach(page.context(), T.net, { user: 'u1' });
    await t.seed(old()); await t.go('index.html'); await page.waitForSelector('.hf-exit-backdrop');
    check('külön:kérdez', /itteni haladással/.test(await T.title(page)) && T.net.log.length === 0, await T.title(page));
    await page.click('.hf-exit-no'); await t.go('index.html'); await page.waitForTimeout(500);
    let s = await t.view();
    check('külön:marad', !(await page.locator('.hf-exit-backdrop').count()) && Object.keys(JSON.parse(s[PATH]).steps).length > 0 && !s[PATH].includes('fiok-lepes') && !T.net.log.length, 'újra kérdez, eltűnt, vagy a felhőbe írt');
    await page.click('.hf-user-btn'); check('külön:állapot', /nem szinkronizálódik/.test(await page.innerText('#ncSyncStatus')), await page.innerText('#ncSyncStatus'));
    await page.click('.hf-sync-now'); await page.waitForSelector('.hf-exit-backdrop'); await page.click('.hf-exit-yes');
    check('külön:rákérdez', /Törlöd az itteni haladást/.test(await T.title(page)), await T.title(page));
    await page.click('.hf-exit-yes'); await T.wait(async () => ((await t.view())[PATH] || '').includes('fiok-lepes'), 'külön:tiszta-kezdés');
    s = await t.view(); check('külön:a-fióké-látszik', Object.keys(JSON.parse(s[PATH]).steps).join() === 'fiok-lepes' && !JSON.parse(s[SES] || '[]').length, s[PATH]);
  });

  // minden hanziflow_ kulcs, amelyet az app fájljai említenek, vagy törlődik, vagy tudottan megmarad; a régi app (main) kulcsai is, mert azokat egy régi eszköz hozza magával
  jobs.push({ name: 'törlés-lap:kulcsok', async run(page, r) {
    const src = ['js/app.js', 'js/auth.js', 'js/vocab.js', 'js/course.js', 'js/pinyin.js', 'index.html'].map(read).join('\n'), S = read('js/sync.js'), OLD = require('../lib/old-app')(), before = Object.keys(OLD).filter(f => /^(js\/[^/]+\.js|index\.html|pages\/)/.test(f)).map(f => OLD[f]).join('\n');
    const names = x => [...new Set(x.match(/hanziflow_[A-Za-z0-9_]+/g))], wiped = names(S.match(/EXACT_KEYS = \[([\s\S]*?)\];/)[1] + S.match(/DEVICE_KEYS = \[.*\];/)[0] + S.match(/LEGACY = \[.*\];/)[0] + S.match(/VOCAB_KEY = '\w+'/)[0] + S.match(/BACKUP_KEY = '\w+'/)[0]);
    const loose = names(src + before).filter(k => !wiped.includes(k) && !PRESERVED.test(k) && !['hanziflow_map_open', 'hanziflow_account_'].includes(k));     // map_open: csak a lap munkamenetében él
    r.check('törlés-lap:kulcsok', wiped.length >= 26 && !loose.length, 'nincs eldöntve, hogy törlődik-e: ' + loose);
    const pages = require('fs').readdirSync(require('path').join(__dirname, '../../pages')).map(f => 'pages/' + f).concat('index.html').filter(f => /js\/app\.js/.test(read(f)));
    const late = pages.filter(f => { const h = read(f), a = h.indexOf('js/sync.js'); return a < 0 || a > h.indexOf('js/app.js'); });
    r.check('törlés-lap:lapzár-minden-oldalon', pages.length > 12 && !late.length, 'a sync.js nem előzi meg az app.js-t: ' + late);
  } });
  return jobs;
};
