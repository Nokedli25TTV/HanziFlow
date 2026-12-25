// ── Változatőr ── Kiadás után a böngésző gyorstára pár percig a régi oldalt adhatja az új script mellé. Ha a kettő nem egy változat, az app semmilyen körülmények
// között nem indul el: ez a fájl itt megáll (a konzolon látszó hiba szándékos), és a belépés meg a szinkron sem indul. A lap egyszer magától újratölt; ha az nem
// segít, vagy a sessionStorage nem használható (nem tudná megjegyezni, hogy már próbálta), a kézi újratöltést kérő üzenet marad. A színek és méretek azért
// állnak itt, mert ilyenkor a stíluslap változata sem biztos.
const HANZIFLOW_PAGE_V = '@V@';                          // = az oldalak data-v jele és a css/js hivatkozások ?v= száma (sw.js CACHE_VERSION; teszt figyeli)
if (document.documentElement.dataset.v !== HANZIFLOW_PAGE_V) {
  window.addEventListener('DOMContentLoaded', e => e.stopImmediatePropagation(), true);       // az auth.js és a sync.js erre vár az induláshoz
  const dark = document.documentElement.classList.contains('theme-ink'), box = document.createElement('main');
  const put = (tag, text, css) => { const el = document.createElement(tag); el.textContent = text; el.style.cssText = css; box.appendChild(el); return el; };
  box.id = 'staleMain'; box.setAttribute('role', 'alert');
  box.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;box-sizing:border-box;margin:0;padding:18vh 24px 24px;text-align:center;font:500 16px/1.6 Onest,system-ui,sans-serif;'
    + (dark ? 'background:#0A1130;color:#F2F5FF' : 'background:#FFFFFF;color:#101A3D');
  put('h1', 'Töltsd újra az oldalt', 'margin:0 0 12px;font:700 24px/1.3 Onest,system-ui,sans-serif;color:inherit');
  put('p', 'A HanziFlow frissült, és az oldal egy része még a korábbi változatból töltődött be. Ezért az app nem indult el.', 'max-width:420px;margin:0 auto 20px;color:inherit');
  const again = put('button', 'Újratöltés', 'min-height:48px;padding:0 28px;border:0;border-radius:14px;background:' + (dark ? '#2C50DB' : '#1D3FBF') + ';color:#FFFFFF;font:600 16px/1.2 Onest,system-ui,sans-serif;cursor:pointer');
  again.type = 'button'; again.addEventListener('click', () => location.reload());
  put('p', 'Ha ezután is ezt látod, várj néhány percet, és próbáld újra. A mentett haladásod megvan.', 'max-width:420px;margin:20px auto 0;color:' + (dark ? '#B4BEE4' : '#4A5478'));
  document.body.textContent = ''; document.body.appendChild(box);
  let once = false;
  try { const mark = HANZIFLOW_PAGE_V + ' ' + location.pathname + location.search; if (sessionStorage.getItem('hf_page_v') !== mark) { sessionStorage.setItem('hf_page_v', mark); once = sessionStorage.getItem('hf_page_v') === mark; } } catch (e) {}
  if (once) location.reload();
  throw new Error('HanziFlow: az oldal és az app.js nem egy változat, az app nem indult el');
}
try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}

