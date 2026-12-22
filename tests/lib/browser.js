// Fej nélküli Chromium a helyi fájlokon (file://), szerver nélkül.
// ELKÜLÖNÍTÉS: minden feladat új, üres böngésző-környezetben fut (saját localStorage, a végén megsemmisül),
// minden hálózati kérés le van tiltva, így a Firebase-fiókhoz és a felhőben tárolt haladáshoz nem férhet hozzá.
const { execFileSync } = require('child_process');
const path = require('path');
const { ROOT } = require('./load');
const BASE = 'file://' + ROOT.split(path.sep).map(encodeURIComponent).join('/') + '/';

function playwright() {
  try { return require('playwright'); } catch (e) {}
  try { return require(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright')); } catch (e) {}
  throw new Error('Nincs Playwright. Telepítés: cd tests && npm install && npx playwright install chromium (lásd tests/README.md)');
}

// jobs: [{ name, r, options?, run(page, r, tools) }]
async function withBrowser(jobs, parallel) {
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  const browser = await playwright().chromium.launch({ executablePath });
  const queue = jobs.slice();
  async function worker() {
    for (let job; (job = queue.shift());) {
      const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }, job.options));
      ctx.setDefaultTimeout(8000);
      await ctx.route(u => u.protocol !== 'file:', route => route.abort());
      await ctx.routeWebSocket(/.*/, ws => ws.close());
      await ctx.addInitScript({ path: path.join(__dirname, 'in-page.js') });
      const page = await ctx.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('dialog', d => d.accept());
      page.on('requestfinished', q => { if (!/^(file|data|blob):/.test(q.url())) errors.push('hálózati kérés ment ki: ' + q.url()); });
      const go = async (url, opt) => { await page.goto(BASE + url, Object.assign({ waitUntil: 'load' }, opt)); };
      try { await job.run(page, job.r, { go, errors }); }
      catch (e) { job.r.check('futás:' + job.name, false, 'megszakadt: ' + e.message.split('\n')[0]); }
      job.r.check('js-hiba:' + job.name, !errors.length, errors.join(' | '));
      await ctx.close();
    }
  }
  try { await Promise.all(Array.from({ length: Math.max(1, parallel) }, worker)); }
  finally { await browser.close(); }
}
module.exports = { withBrowser, BASE };
