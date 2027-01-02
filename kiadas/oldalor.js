// ── Oldalőr ── Minden oldal fejlécének első scriptje; a recept (arculat.js) teszi be, megjegyzések nélkül. A változatőr (valtozator.js) párja a fordított esetre: ha az új
// oldalhoz a gyorstárból egy korábban kiadott app.js jön, abban nincs őr, ezért az oldalnak kell megállítania.
//   1. A régi app.js első utasítása a window.HanziFlowMotion beállítása (a main mind a 16 kiadott változatában). Itt elakad, így egyetlen további sora sem fut le.
//   2. A belépés és a szinkron a DOMContentLoaded eseményre indul. Ez alapból zárva van, és csak a lap saját változatú app.js-e nyitja ki; akkor sem indulnak el tehát, ha
//      az app.js hiányzik vagy hibás.
//   3. Adatfájlok: mindegyik a legutolsó sorában teszi ki az azonosítóját (kiadási szám és a tartalom lenyomata, pl. HANZIFLOW_ID_CORE), az oldal pedig a script data-id jelében írja
//      elő, melyiket várja. Ha egy is más vagy nincs meg (régi, hiányzó, félbeszakadt, hibás fájl), az app nem indul el. A régi adatot nem alakítjuk át és nem javítjuk.
// A lap egyszer magától újratölt. Előtte a saját fájljait a gyorstár megkerülésével lekéri (cache: 'reload'), mert a sima újratöltés a scriptet nem kérné le újra. A jel közös a
// változatőrével, így a kettő együtt is csak egyszer próbálkozik; törölni csak akkor szabad, ha az oldal, az app.js és minden adatfájl összeillik.
// Ha a sessionStorage nem használható, nincs automatikus újratöltés, csak a gomb.
(function () {
  const root = document.documentElement;
  let open = false;
  const same = () => typeof HANZIFLOW_PAGE_V !== 'undefined' && HANZIFLOW_PAGE_V === root.dataset.v;
  const wrong = () => [...document.querySelectorAll('script[data-id]')].filter(s => window['HANZIFLOW_ID_' + /(\w+)\.js\?/.exec(s.src)[1].toUpperCase()] !== s.dataset.id).map(s => /(\w+\.js)\?/.exec(s.src)[1]);
  function halt() {
    if (document.getElementById('staleMain')) return;
    const own = [...document.querySelectorAll('script[src], link[rel="stylesheet"]')].map(e => e.src || e.href).filter(u => u.startsWith(location.origin + '/'));
    const dark = root.classList.contains('theme-ink'), box = document.createElement('main');
    const put = (tag, text, css) => { const el = document.createElement(tag); el.textContent = text; el.style.cssText = css; box.appendChild(el); return el; };
    box.id = 'staleMain'; box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;box-sizing:border-box;margin:0;padding:18vh 24px 24px;text-align:center;font:500 16px/1.6 Onest,system-ui,sans-serif;' + (dark ? 'background:#0A1130;color:#F2F5FF' : 'background:#FFFFFF;color:#101A3D');
    put('h1', 'Töltsd újra az oldalt', 'margin:0 0 12px;font:700 24px/1.3 Onest,system-ui,sans-serif;color:inherit');
    put('p', 'Az oldal egy része nem töltődött be, vagy még a korábbi változatból való. Ezért az app nem indult el.', 'max-width:420px;margin:0 auto 20px;color:inherit');
    const button = put('button', 'Újratöltés', 'min-height:48px;padding:0 28px;border:0;border-radius:14px;background:' + (dark ? '#2C50DB' : '#1D3FBF') + ';color:#FFFFFF;font:600 16px/1.2 Onest,system-ui,sans-serif;cursor:pointer');
    put('p', 'Ha ezután is ezt látod, várj néhány percet, és próbáld újra. A mentett haladásod megvan.', 'max-width:420px;margin:20px auto 0;color:' + (dark ? '#B4BEE4' : '#4A5478'));
    const again = () => {
      const go = () => location.reload();
      button.disabled = true; button.textContent = 'Frissítés…';
      setTimeout(go, 20000);
      Promise.all(own.map(u => fetch(u, { cache: 'reload' }).then(r => r.blob()).catch(() => {}))).then(go);
    };
    button.type = 'button'; button.addEventListener('click', again);
    document.body.textContent = ''; document.body.appendChild(box);
    let once = false;
    try { const mark = root.dataset.v + ' ' + location.pathname + location.search; if (sessionStorage.getItem('hf_page_v') !== mark) { sessionStorage.setItem('hf_page_v', mark); once = sessionStorage.getItem('hf_page_v') === mark; } } catch (e) {}
    if (once) again();
  }
  Object.defineProperty(window, 'HanziFlowMotion', { configurable: true, set(v) {
    if (!same()) { halt(); throw new Error('HanziFlow: az app.js régebbi, mint az oldal, az app nem indult el'); }
    const bad = wrong();
    if (bad.length) { halt(); throw new Error('HanziFlow: hiányzó vagy nem ehhez az oldalhoz való adatfájl, az app nem indult el: ' + bad.join(', ')); }
    open = true;
    try { sessionStorage.removeItem('hf_page_v'); } catch (e) {}
    Object.defineProperty(window, 'HanziFlowMotion', { value: v, writable: true, enumerable: true, configurable: true });
  } });
  window.addEventListener('DOMContentLoaded', e => { if (!open) { e.stopImmediatePropagation(); halt(); } }, true);
})();
