// Minden tesztelt oldalba bekerül, az app szkriptjei elé. Csak a teszt böngésző-környezetében él.
(function () {
  // ?fresh=1: a kör üres tárolóval indul (az eldobható teszt-környezetben)
  if (/[?&]fresh=1/.test(location.search)) localStorage.clear();

  // a jó válasz utáni automatikus továbblépés (0,7–1,9 mp) lerövidítve: az app logikája változatlan, csak nem várunk rá
  const later = window.setTimeout.bind(window);
  window.setTimeout = function (f, ms) { const rest = [].slice.call(arguments, 2); return later.apply(null, [f, ms >= 700 && ms <= 1900 ? 5 : ms].concat(rest)); };

  const strip = s => String(s == null ? '' : s).replace(/\{([^|{}]+)\|[^{}]*\}/g, '$1').replace(/<[^>]+>/g, '');
  // a kérdőjel megmarad: „Ő amerikai." és „Ő amerikai?" két különböző válasz
  const norm = s => strip(s).replace(/&\w+;/g, '').replace(/？/g, '?').replace(/[^\p{L}\p{N}?]/gu, '').toLowerCase();
  const T = window.__T = {
    strip, norm,
    sleep: ms => new Promise(r => later(r, ms)),
    // a látható szöveg a kínai fölé írt pinyin nélkül
    text: el => { if (!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('rt, rp').forEach(x => x.remove()); return norm(c.textContent); },
    seen: el => !!el && el.getClientRects().length > 0,     // a rögzített (fixed) helyzetű sáv is látható
    json: key => { try { return JSON.parse(localStorage.getItem('hanziflow_' + key)); } catch (e) { return null; } },
    until: async (cond, ms) => { const end = Date.now() + (ms || 4000); while (!cond()) { if (Date.now() > end) return false; await T.sleep(4); } return true; },
    last: list => list && list[list.length - 1]
  };
})();
