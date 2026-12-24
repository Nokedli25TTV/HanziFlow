// Fej nélküli Chromium a repó fájljain, saját http:// eredeten. A fájlokat a böngésző kéréseit elfogva mi adjuk oda:
// szerver nem indul, port nem nyílik. (file:// alatt a Chromium oldalváltáskor néha elveszíti a frissen kiírt
// localStorage-értéket — ettől terhelés alatt véletlenszerűen elbukott a tanulási út próbája.)
// ELKÜLÖNÍTÉS: minden feladat új, üres böngésző-környezetben fut (saját localStorage, a végén megsemmisül),
// minden hálózati kérés le van tiltva, így a Firebase-fiókhoz és a felhőben tárolt haladáshoz nem férhet hozzá.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./load');
const HOST = 'hanziflow.test';                     // a .test végződés fenntartott: ilyen cím az interneten nem létezik
const BASE = `http://${HOST}/HanziFlow/`;          // ugyanaz az alkönyvtár, mint az élő oldalon
const EPOCH = 'hanziflow_sync_epoch';
const WITNESS = '__tanu.html';                     // üres lap ugyanazon az eredeten: innen olvassuk vissza a tárolót
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

// net (csak az offline próbáknál): { off: nincs hálózat, files: { út: tartalom | null = hiányzik }, other: a külső címek válasza }
function serve(route, errors, net) {
  const url = new URL(route.request().url());
  if (net && net.off) return route.abort('internetdisconnected');
  if (url.host !== HOST) return net && net.other ? net.other(route, url) : route.abort();
  const rel = decodeURIComponent(url.pathname).replace('/HanziFlow/', '') || 'index.html', file = path.resolve(ROOT, rel);
  if (rel === WITNESS) return route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<!DOCTYPE html><title>tanú</title>' });
  if (net && rel in net.files) return route.fulfill(net.files[rel] === null ? { status: 404, body: '' } : { contentType: TYPES[path.extname(file)] + '; charset=utf-8', body: net.files[rel] });
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    errors.push('hiányzó fájl: ' + rel);
    return route.fulfill({ status: 404, body: '' });
  }
  return route.fulfill({ contentType: (TYPES[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8', body: fs.readFileSync(file) });
}

// A tároló visszaolvasása és feltöltése az app oldalától független lapon.
//   stored()            minden kulcs, frissen betöltött lapról olvasva, ahogy fizikailag áll
//   view()              ugyanez az app szemével: teljes adattörlés után a tanulói kulcsok a lapjelhez kötött néven állnak (js/sync.js, „Lapjel"); itt a szokásos
//                       nevükön szerepelnek, a régi néven maradt kulcs pedig „…!régi" néven, hogy egy próba se nézze újnak
//   untilStored(k, f)   megvárja, amíg a k kulcs értékére f igaz: a mentés célba ért; ha nem, a határidő után ok: false
//   seed({ k: érték })  előkészített állapot, még az app első betöltése előtt; csak ellenőrzött írás után tér vissza (törlés után tanulói kulcsokhoz: az új nevükre ír)
function storageTools(ctx) {
  let page = null;
  async function stored() {
    page = page || await ctx.newPage();
    await page.goto(BASE + WITNESS);
    return page.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  }
  async function view() {
    const s = await stored(), e = s[EPOCH], out = {};
    Object.keys(s).forEach(k => { const own = e && k.endsWith('@' + e); out[own ? k.slice(0, -e.length - 1) : e && (k + '@' + e) in s ? k + '!régi' : k] = s[k]; });
    return out;
  }
  async function untilStored(key, want, ms) {
    const end = Date.now() + (ms || 3000);
    for (;;) {
      const raw = (await view())[key];
      let value = null; try { value = JSON.parse(raw); } catch (e) {}
      if (value && want(value)) return { ok: true, value };
      if (Date.now() > end) return { ok: false, value, detail: 'a mentés nem ért célba, a tárolóban: ' + String(raw).slice(0, 120) };
      await new Promise(f => setTimeout(f, 25));
    }
  }
  async function seed(values) {
    await stored();
    await page.evaluate(([v, name]) => { const e = localStorage.getItem(name); Object.keys(v).forEach(k => localStorage.setItem(e ? k + '@' + e : k, JSON.stringify(v[k]))); }, [values, EPOCH]);
    for (const k of Object.keys(values)) {
      const s = await untilStored(k, v => JSON.stringify(v) === JSON.stringify(values[k]));
      if (!s.ok) throw new Error(k + ': ' + s.detail);
    }
  }
  return { stored, view, untilStored, seed };
}

function playwright() {
  try { return require('playwright'); } catch (e) {}
  try { return require(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright')); } catch (e) {}
  throw new Error('Nincs Playwright. Telepítés: cd tests && npm install && npx playwright install chromium (lásd tests/README.md)');
}

// jobs: [{ name, r, options?, net?, run(page, r, tools) }]
async function withBrowser(jobs, parallel) {
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  // zárt porton lévő proxy: ami az elfogást kikerülné (pl. a böngésző előre nyitott kapcsolata), az sem juthat ki a gépről
  const browser = await playwright().chromium.launch({ executablePath, proxy: { server: 'http://127.0.0.1:9' } });
  const queue = jobs.slice();
  async function worker() {
    for (let job; (job = queue.shift());) {
      const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }, job.options));
      ctx.setDefaultTimeout(8000);
      const errors = [];
      await ctx.route(u => u.protocol !== 'file:', route => serve(route, errors, job.net));
      await ctx.routeWebSocket(/.*/, ws => ws.close());
      await ctx.addInitScript({ path: path.join(__dirname, 'in-page.js') });
      const page = await ctx.newPage();
      page.on('pageerror', e => errors.push(e.message));
      page.on('dialog', d => d.accept());
      page.on('requestfinished', q => { if (!job.net && !/^(file|data|blob):/.test(q.url()) && !q.url().startsWith(BASE)) errors.push('hálózati kérés ment ki: ' + q.url()); });
      const go = async (url, opt) => { await page.goto(BASE + url, Object.assign({ waitUntil: 'load' }, opt)); };
      try { await job.run(page, job.r, Object.assign({ go, errors }, storageTools(ctx))); }
      catch (e) { job.r.check('futás:' + job.name, false, 'megszakadt: ' + String(e && (e.message || e.code) || e).split('\n')[0]); }
      job.r.check('js-hiba:' + job.name, !errors.length, errors.join(' | '));
      await ctx.close();
    }
  }
  try { await Promise.all(Array.from({ length: Math.max(1, parallel) }, worker)); }
  finally { await browser.close(); }
}
module.exports = { withBrowser, BASE };
