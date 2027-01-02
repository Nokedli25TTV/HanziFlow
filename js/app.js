/* ====================================================
   HANZIFLOW — az app teljes logikája (egy fájl minden oldalhoz)
   ----------------------------------------------------
   Felül a közös részek (minden oldalon futnak), alattuk
   oldalanként egy init…Page(); a fájl végén az oldal-felismerő
   a <main> azonosítója szerint választ.
   Alap: a NihonCore váza (kör-keret, tanulási út, ismétlés,
   statisztika), a japán-specifikus részek nélkül.
   ==================================================== */

// ── HanziFlowMotion ── Zen-polish animation motor ──
//   Vékony anime.js wrapper, ami minden modulban újrahasznosítható.
//   Opcionális: ha az anime.js CDN nem töltődik be (offline első
//   indítás), a függvények csendben no-op-ot adnak vissza, és az
//   app működik animáció nélkül is.
//
//   API a `window.HanziFlowMotion`-on:
//     flashCorrect(el, opts)  — lágy zöld felvillanás (a „helyes" szín)
//     shakeWrong(el, opts)    — finom horizontális rázkódás
//     staggerIn(els, opts)    — listák lépcsős megjelenése
//     cardSlideIn(el, opts)   — új kártya alulról-fel (220ms)
//     tokenPop(el, opts)      — chip "pop" érzet (0.8→1.04→1)
//
//   Mind ease-out (Emil-szabály), gyors (120-220ms), opcionális.
window.HanziFlowMotion = (function () {
  const hasAnime = () => typeof window.anime === 'function';
  const reducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function flashCorrect(el, opts) {
    if (!el || reducedMotion()) return;
    opts = opts || {};
    // matcha-soft → transparent → matcha-soft pulzus (0.22s + 0.22s)
    if (hasAnime()) {
      anime.remove(el);
      anime({
        targets: el,
        backgroundColor: [
          { value: 'rgba(76, 154, 31, 0.22)', duration: 180, easing: 'easeOutQuad' },
          { value: 'rgba(76, 154, 31, 0.00)', duration: 320, easing: 'easeOutQuad' }
        ],
        complete: () => { el.style.backgroundColor = ''; }
      });
    } else {
      // CSS fallback — egyszeri class-toggle, 500ms
      el.classList.add('hfm-flash-correct');
      setTimeout(() => el.classList.remove('hfm-flash-correct'), 500);
    }
  }

  function shakeWrong(el, opts) {
    if (!el || reducedMotion()) return;
    opts = opts || {};
    const amp = opts.amplitude || 6;     // ±6px
    if (hasAnime()) {
      anime.remove(el);
      anime({
        targets: el,
        translateX: [
          { value: -amp,    duration: 70 },
          { value:  amp,    duration: 70 },
          { value: -amp*0.7,duration: 65 },
          { value:  amp*0.7,duration: 65 },
          { value: 0,       duration: 70 }
        ],
        easing: 'easeOutQuad',
        complete: () => { el.style.transform = ''; }
      });
    } else {
      el.classList.add('hfm-shake-wrong');
      setTimeout(() => el.classList.remove('hfm-shake-wrong'), 360);
    }
  }

  function staggerIn(els, opts) {
    if (!els || !els.length || reducedMotion()) return;
    opts = opts || {};
    const delay = opts.delay || 40;
    if (hasAnime()) {
      anime.remove(els);
      // kezdeti állapot
      Array.from(els).forEach(e => {
        e.style.opacity = '0';
        e.style.transform = 'translateY(8px)';
      });
      anime({
        targets: Array.from(els),
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 220,
        easing: 'easeOutCubic',
        delay: anime.stagger(delay),
        complete: () => {
          Array.from(els).forEach(e => {
            e.style.opacity = '';
            e.style.transform = '';
          });
        }
      });
    }
  }

  function cardSlideIn(el, opts) {
    if (!el || reducedMotion()) return;
    if (hasAnime()) {
      anime.remove(el);
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      anime({
        targets: el,
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 220,
        easing: 'easeOutCubic',
        complete: () => {
          el.style.opacity = '';
          el.style.transform = '';
        }
      });
    }
  }

  function tokenPop(el, opts) {
    if (!el || reducedMotion()) return;
    if (hasAnime()) {
      anime.remove(el);
      anime({
        targets: el,
        scale: [
          { value: 0.85, duration: 80, easing: 'easeOutQuad' },
          { value: 1.04, duration: 90, easing: 'easeOutQuad' },
          { value: 1.0,  duration: 70, easing: 'easeOutQuad' }
        ],
        complete: () => { el.style.transform = ''; }
      });
    }
  }

  // Ünneplés — hibátlan kör, szintlépés
  //   options: { message?: string, emojis?: string[], duration?: ms }
  //
  //   Egy fixed overlay-t hoz létre, ami a viewport tetején lebeg.
  //   5-7 sakura/celebráció-emoji szétfut radiális mintázatban + szétpattan
  //   + elhalvány. Plusz egy "üdvözlő kártya" jelenik meg a közepén
  //   (szülőjével megadható: pl. "Új szint elérve!").
  //   ~1500ms total. NEM blokkoló, ÚJ overlay (nem nyúl a DOM-hoz).
  function celebrate(opts) {
    if (reducedMotion()) return;
    opts = opts || {};
    const emojis    = opts.emojis  || ['🏮', '✨', '🎉', '🧧', '✨', '🏮'];
    const message   = opts.message || opts.title || 'Új szint elérve!';
    const subtitle  = opts.subtitle || opts.sub || '';

    // Overlay + emoji-konténer + üdvözlő kártya
    const overlay = document.createElement('div');
    overlay.className = 'hfm-celebrate-overlay';
    overlay.innerHTML = `
      <div class="hfm-celebrate-card">
        <div class="hfm-celebrate-title">${message}</div>
        ${subtitle ? `<div class="hfm-celebrate-sub">${subtitle}</div>` : ''}
      </div>
      <div class="hfm-celebrate-particles"></div>`;
    document.body.appendChild(overlay);

    const card      = overlay.querySelector('.hfm-celebrate-card');
    const particles = overlay.querySelector('.hfm-celebrate-particles');

    // Részecskék generálása
    const N = 8;
    for (let i = 0; i < N; i++) {
      const span = document.createElement('span');
      span.className = 'hfm-celebrate-particle';
      span.textContent = emojis[i % emojis.length];
      particles.appendChild(span);
    }
    const particleEls = particles.querySelectorAll('.hfm-celebrate-particle');

    if (hasAnime()) {
      // Card: scale-pop + opacity fade-in/out
      anime({
        targets: card,
        scale: [
          { value: [0.6, 1.06], duration: 240, easing: 'easeOutCubic' },
          { value: 1.0,          duration: 120, easing: 'easeOutQuad' }
        ],
        opacity: [
          { value: [0, 1], duration: 200, easing: 'easeOutQuad' },
          { value: 1,      duration: 700, easing: 'linear' },
          { value: 0,      duration: 360, easing: 'easeOutQuad' }
        ]
      });
      // Particles: radiálisan szétfutnak
      particleEls.forEach((p, i) => {
        const angle = (Math.PI * 2 * i) / particleEls.length + (Math.random() - 0.5) * 0.4;
        const dist  = 140 + Math.random() * 80;
        const tx    = Math.cos(angle) * dist;
        const ty    = Math.sin(angle) * dist;
        const rot   = (Math.random() - 0.5) * 90;
        anime({
          targets: p,
          translateX: [0, tx],
          translateY: [0, ty],
          rotate:     [0, rot],
          scale:      [0.4, 1.2, 0.8],
          opacity:    [0, 1, 0],
          duration:   1300 + Math.random() * 300,
          delay:      i * 35,
          easing:     'easeOutCubic'
        });
      });
    }

    // Auto-cleanup
    const dur = opts.duration || 1500;
    setTimeout(() => { overlay.remove(); }, dur);
  }

  return { flashCorrect, shakeWrong, staggerIn, cardSlideIn, tokenPop, celebrate };
})();

// CSS fallback osztályok (ha anime.js nincs)
(function injectMotionFallbackCSS() {
  if (document.getElementById('hfm-fallback-styles')) return;
  const css = `
    @keyframes hfm-flash-correct-kf {
      0%   { background-color: rgba(76, 154, 31, 0.22); }
      100% { background-color: transparent; }
    }
    @keyframes hfm-shake-wrong-kf {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      75% { transform: translateX(6px); }
    }
    .hfm-flash-correct { animation: hfm-flash-correct-kf 500ms ease-out; }
    .hfm-shake-wrong   { animation: hfm-shake-wrong-kf 320ms ease-out; }
  `;
  const style = document.createElement('style');
  style.id = 'hfm-fallback-styles';
  style.textContent = css;
  document.head.appendChild(style);
})();

// Oldalváltás: sima többoldalas navigáció. Az áttűnést a böngésző natív
// cross-document view-transition-je adja (style.css: @view-transition) —
// nincs SPA-réteg, így minden oldal a saját fejlécével és adataival tölt be.


// ── HanziFlowRound ── Univerzális kör-őr + modul-név (V18) ────────────
//   Req 1: aktív kör közben BÁRMILYEN kilépés (logo / 🏠 / böngésző-vissza /
//          user-menü link) megerősítést kér — nem csak a „Kilépés" gomb.
//   Req 2: a modul neve MINDIG látszik a fejlécben (lobby ÉS kör közben),
//          a .module-page-title-ből a .module-page-nav-ba tükrözve.
//   Req 3: ha kör közben kilépsz (bárhogy), az eddigi válaszaid (helyes/
//          hibás) elmentődnek a statisztikába — nem csak a befejezett körök.
//
//   Egy kör életciklusa:
//     begin(snapshotFn)  — a modul a kör indításakor regisztrál egy
//        pillanatkép-fn-t, ami { module, mode, results, score, startTs }-t ad.
//     recordSession (kör vége) → markComplete() → a kör inaktív lesz.
//     Kilépés kör közben → flush() → ha van eredmény, recordSession(pillanatkép).
//   A flush-t a hero újra-megjelenése (kör → lobby), a navigációs-őr és a
//   pagehide is meghívja; a markComplete + _recorded gátolja a dupla mentést.
window.HanziFlowRound = (function () {
  var _active = false;
  var _recorded = false;
  var _snapshot = null;
  var _heroObserver = null;
  var EXIT_MSG = 'Biztosan kilépsz a körből?\n\n' +
    'A megkezdett kört nem fejezed be, de az eddigi válaszaid (helyes/hibás) ' +
    'elmentődnek a statisztikába.';

  function begin(snapshotFn) {
    _active = true; _recorded = false;
    _snapshot = (typeof snapshotFn === 'function') ? snapshotFn : null;
    markBody();
    scrollToRound();
  }
  function isActive() { return _active; }

  // A futó kör tetejére görget: a Pont/Sorozat sor a fix fejléc alá kerül.
  // A lobby alján lévő „Indítás" gomb és a feedback alján lévő „Következő"
  // után a kártya teteje különben a képernyő fölött marad.
  // rAF: a hívó a begin() UTÁN váltja láthatóra a runtime-ot. A module.html
  // fázisainak nincs .pr-stats sora → ott no-op (saját scrollIntoView-juk van).
  // target (nem kötelező): a kártya egy eleme — a kör teteje helyett ahhoz görget (olvasásnál a kérdéshez,
  // ha a szöveget a tanuló már látta: a szöveg vége a kérdés fölött látszik, a többi egy mozdulattal elérhető)
  function scrollToRound(target) {
    requestAnimationFrame(function () {
      var header = document.getElementById('header');
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var go = function (el, lead) {
        var top = el.getBoundingClientRect().top + window.pageYOffset - (header ? header.offsetHeight : 0) - lead;
        window.scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
      };
      if (target && target.offsetParent !== null) { go(target, 88); return; }
      var rows = document.querySelectorAll('.pr-stats');
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].offsetParent === null) continue;
        go(rows[i], 16);
        return;
      }
    });
  }
  function markComplete() { _recorded = true; _active = false; markBody(); }

  // body.round-active: kör közben a fül-sáv és a lábléc helyet ad a kártyának
  function markBody() {
    if (document.body) document.body.classList.toggle('round-active', _active);
  }

  function flush() {
    if (!_active || _recorded || !_snapshot) { _active = false; markBody(); return; }
    try {
      var info = _snapshot();
      if (info && info.results && info.results.length > 0 &&
          window.HanziFlowStats && HanziFlowStats.recordSession) {
        _recorded = true;
        info.partial = true;                  // félbehagyott kör jelölése a statisztikában
        HanziFlowStats.recordSession(info);   // markComplete a recordSession-ben fut le
      }
    } catch (e) {}
    _active = false;
    markBody();
  }

  // ── Req 2 — modul-név a fejlécben ───────────────────
  function refreshBadge() {
    try {
      var nav = document.querySelector('.nav.module-page-nav');
      if (!nav) return;
      var titleEl = document.querySelector('.module-page-title');
      var name = titleEl ? (titleEl.textContent || '').trim() : '';
      if (!name) {   // pl. practice.html — nincs .module-page-title → a <title>-ből
        name = (document.title || '').replace(/\s*[—–-]\s*HanziFlow.*$/, '').trim();
      }
      nav.innerHTML = name ? '<span class="module-name-badge">' + name + '</span>' : '';
    } catch (e) {}
  }

  // ── Req 3 — hero újra-megjelenés (kör → lobby) → részeredmény mentés ──
  function attachHeroObserver() {
    if (!window.MutationObserver) return;
    if (_heroObserver) { _heroObserver.disconnect(); _heroObserver = null; }
    var hero = document.querySelector('.module-hero');
    if (!hero) return;
    _heroObserver = new MutationObserver(function () {
      if (_active && !hero.classList.contains('hidden')) flush();
    });
    _heroObserver.observe(hero, { attributes: true, attributeFilter: ['class'] });
  }

  // initCurrentPage hívja
  function refresh() { refreshBadge(); attachHeroObserver(); }

  // ── Kilépés-megerősítő lap (a natív confirm() helyett) ──
  var _sheet = null;
  function closeSheet() {
    if (!_sheet || _sheet._busy) return;
    var el = _sheet; _sheet = null;
    document.removeEventListener('keydown', el._onKey, true);
    el.remove();
    try { if (el._back && el._back.isConnected) el._back.focus({ preventScroll: true }); } catch (err) {}
    if (el._onClose) el._onClose();
  }
  // Közös lap. opts: { title, body: szöveg vagy elem, actions: [{ text, cls, on }], onClose, focus }
  //   on() === false: a lap nyitva marad. Az utolsó gomb a biztonságos: az kapja a fókuszt; Esc és a háttérre kattintás = mégsem.
  //   A visszaadott elem _busy jelzője alatt a lap nem zárható be (folyamatban lévő művelet).
  function openSheet(opts) {
    if (_sheet) { _sheet._busy = false; closeSheet(); }
    var el = document.createElement('div');
    el.className = 'hf-exit-backdrop';
    el.innerHTML =
      '<div class="hf-exit-sheet" role="alertdialog" aria-modal="true" aria-labelledby="ncExitTitle" aria-describedby="ncExitText">' +
        '<h2 class="hf-exit-title" id="ncExitTitle"></h2>' +
        '<div class="hf-exit-text" id="ncExitText"></div>' +
        '<div class="hf-exit-actions"></div>' +
      '</div>';
    el.querySelector('.hf-exit-title').textContent = opts.title;
    var text = el.querySelector('.hf-exit-text'), row = el.querySelector('.hf-exit-actions');
    if (typeof opts.body === 'string') text.textContent = opts.body; else text.appendChild(opts.body);
    row.classList.toggle('is-single', opts.actions.length === 1);
    opts.actions.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ' + a.cls; b.textContent = a.text;
      b.addEventListener('click', function () { if (a.on && a.on(b) === false) return; if (_sheet === el) closeSheet(); if (a.after) a.after(); });
      row.appendChild(b);
    });
    el._back = document.activeElement; el._onClose = opts.onClose;
    document.body.appendChild(el);
    _sheet = el;
    el._onKey = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSheet(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(el.querySelectorAll('button, input'), function (x) { return !x.disabled; }), i = f.indexOf(document.activeElement);
      if (!f.length) { e.preventDefault(); return; }
      if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    };
    document.addEventListener('keydown', el._onKey, true);
    el.addEventListener('click', function (e) { if (e.target === el) closeSheet(); });
    try { (opts.focus || row.lastElementChild).focus({ preventScroll: true }); } catch (err) {}
    return el;
  }
  // Megerősítő lap két gombbal. opts: { title, text, yes, no } — minden mező egyszerű szöveg.
  function confirmSheet(opts, onYes) {
    openSheet({ title: opts.title, body: opts.text, actions: [{ text: opts.yes, cls: 'btn-outline hf-exit-yes', after: onYes }, { text: opts.no || 'Mégsem', cls: 'btn-primary hf-exit-no' }] });
  }
  function confirmExit(onYes) {
    var own = document.querySelector('.round-exit[data-exit-title]');       // a vizsgaoldalak saját szövege
    confirmSheet({
      title: own ? own.dataset.exitTitle : 'Kilépsz a körből?',
      text: own ? own.dataset.exitText : 'A kört nem fejezed be, de az eddigi válaszaid elmentődnek a statisztikába.',
      yes: 'Kilépés', no: 'Folytatom'
    }, onYes);
  }
  // Törlés megerősítése (profil, ismétlés-ütemezés, előzmények)
  function confirmDelete(title, text, onYes) {
    confirmSheet({ title: title, text: text, yes: 'Törlés', no: 'Mégsem' }, onYes);
  }

  // ✕ gomb: a modul saját kezelője confirm()-ot hív — az újra-kattintás idejére igent adunk
  function onExitClick(e) {
    var btn = (e.target && e.target.closest) ? e.target.closest('.round-exit') : null;
    if (!btn || !_active) return;
    if (btn._ncConfirmed) { btn._ncConfirmed = false; return; }     // megerősítve: mehet a modul kezelője
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    confirmExit(function () {
      var orig = window.confirm;
      window.confirm = function () { return true; };
      btn._ncConfirmed = true;
      try { btn.click(); } finally { window.confirm = orig; btn._ncConfirmed = false; }
    });
  }

  // ── Req 1 — navigációs őr (capture fázisban) ──
  function onClick(e) {
    if (!_active) return;
    var a = (e.target && e.target.closest) ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.closest('.round-exit')) return;            // a ✕ gombot az onExitClick kezeli
    if (a.hasAttribute('data-no-guard')) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
    // Kör közben elnavigálna: megerősítés a saját lappal, igen esetén mentés + navigáció
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    confirmExit(function () {
      flush();
      window.location.href = a.href;
    });
  }

  function init() {
    document.addEventListener('click', onExitClick, true);
    document.addEventListener('click', onClick, true);
    window.addEventListener('beforeunload', function (e) {
      if (_active && !(window.HanziFlowSync && HanziFlowSync.locked && HanziFlowSync.locked())) { e.preventDefault(); e.returnValue = ''; return ''; }   // törölt adatnál nincs mit menteni
    });
    window.addEventListener('pagehide', function () { if (_active) flush(); });
    refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  return { begin: begin, isActive: isActive, markComplete: markComplete, flush: flush, refresh: refresh, scrollToRound: scrollToRound, confirmDelete: confirmDelete, openSheet: openSheet, closeSheet: closeSheet };
})();


// ── HanziFlowErase ── „HanziFlow-adataim törlése": következmények → a szó beírása → törlés; és a két ritka lap, amelyet a szinkron kér: értesítés egy
//   megtörtént törlésről, és döntés olyan haladásról, amely nem tartozik a fiókhoz. A törlést a HanziFlowSync végzi. Terv: docs/adattorles-terv.md
window.HanziFlowErase = (function () {
  const S = window.HanziFlowSync, WORD = 'TÖRLÉS';
  const WHY = {
    offline: 'A felhő most nem érhető el, ezért semmi nem törlődött. Próbáld újra, ha van internetkapcsolatod.',
    login: 'Az itteni haladás egy fiókhoz tartozik. Jelentkezz be, és utána töröld: így a felhőből is eltűnik. Most semmi nem törlődött.',
    off: 'Ezen az eszközön szünetel a szinkronizálás, ezért most semmi nem törlődött.',
    denied: 'A felhő elutasította a kérést, ezért semmi nem törlődött. Próbáld újra később.',
    failed: 'A törlés nem sikerült, semmi nem törlődött. Próbáld újra.',
    unsure: 'Nem érkezett válasz a felhőtől, ezért nem tudjuk, hogy a törlés megtörtént-e. Ha újra van kapcsolat, a következő szinkronizáláskor kiderül. Addig itt minden megmarad.',
    busy: 'Az adataid épp most változtak egy másik lapon. Frissítsd az oldalt, és nézd meg, mi látszik.'
  };
  const node = html => { const d = document.createElement('div'); d.innerHTML = html; return d; };
  const cancel = { text: 'Mégsem', cls: 'btn-primary hf-exit-no' };
  const list = items => '<ul class="hf-erase-list">' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const ERR = '<p class="hf-erase-err" role="alert" hidden></p>';
  const say = (body, why) => { const e = body.querySelector('.hf-erase-err'); e.textContent = WHY[why] || WHY.failed; e.hidden = false; };
  const home = () => { window.location.replace(window.location.pathname.includes('/pages/') ? '../index.html' : 'index.html'); };

  // 1. lap: mi törlődik, honnan, és mi marad
  function open() {
    const body = node('<p><strong>Ez végleges: a törölt haladás nem állítható vissza.</strong></p>'
      + '<h3>Törlődik</h3>' + list(['a tanulási út és az elvégzett leckéid', 'a szókincsed és az összes ismétlésed', 'a statisztika, a sorozat és az előzmények', 'a dolgozataid és a próbavizsgáid eredménye', 'a napi célod és a gyakorlók beállításai'])
      + (S.linked() ? '<p>Innen és a felhőből azonnal, a többi eszközödről akkor, amikor legközelebb szinkronizálnak. Amit azokon közben internet nélkül tanultál, az is elvész.</p>' : '')
      + '<h3>Megmarad</h3>' + list(['a fiókod: továbbra is be tudsz lépni', 'a NihonCore minden adata', 'a téma, a hang és a segédletek beállítása']) + ERR);
    HanziFlowRound.openSheet({ title: 'Törlöd a HanziFlow-adataidat?', body: body, actions: [{ text: 'Tovább', cls: 'btn-outline hf-exit-yes', on: () => {
      const why = S.eraseBlock();
      if (why === 'apart') choose(); else if (why) say(body, why); else confirm();
      return false;
    } }, cancel] });
  }
  // 2. lap: a szó beírása, és maga a törlés
  function confirm() {
    const body = node('<label class="hf-erase-label" for="hfEraseWord">A végleges törléshez írd be ezt a szót: <strong>' + WORD + '</strong></label>'
      + '<input class="hf-erase-word" id="hfEraseWord" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false">' + ERR);
    const input = body.querySelector('input'), ok = () => input.value.trim().toLocaleUpperCase('hu') === WORD;
    let el = null;
    const run = btn => {
      if (!ok() || el._busy) return false;
      const buttons = [...el.querySelectorAll('button')];
      el._busy = true; input.disabled = true; buttons.forEach(b => { b.disabled = true; }); btn.textContent = 'Törlés…';
      S.eraseAll().catch(() => ({ ok: false, why: 'busy' })).then(r => {
        if (r.ok) { home(); return; }                      // a lap zárolva marad: ez az oldal már nem írhat
        el._busy = false; input.disabled = false; buttons.forEach(b => { b.disabled = false; }); btn.textContent = 'Végleges törlés';
        if (r.why === 'apart') choose(); else say(body, r.why);
      });
      return false;
    };
    el = HanziFlowRound.openSheet({ title: 'Biztosan törlöd?', body: body, focus: input, actions: [{ text: 'Végleges törlés', cls: 'btn-outline hf-exit-yes', on: run }, cancel] });
    const btn = el.querySelector('.hf-exit-yes');
    btn.disabled = true;
    input.addEventListener('input', () => { btn.disabled = !ok(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); run(btn); } });
  }

  // Az itteni haladás nem a fiókhoz tartozik (HanziFlowSync.apart): magától nem kerülhet oda, és kérdés nélkül el sem tűnhet
  function choose() {
    if (!S.apart()) return;
    HanziFlowRound.openSheet({ title: 'Mi legyen az itteni haladással?', body: node('<p>Ezen az eszközön olyan haladás van, amely nem a fiókodban keletkezett. A fiókod HanziFlow-adatait egyszer már törölted, és nem állapítható meg biztosan,'
      + ' hogy ez a haladás azóta született-e. Ezért nem kerül be a fiókodba.</p>' + list(['<strong>Maradjon külön:</strong> itt megmarad, de nem szinkronizálódik.', '<strong>Tiszta kezdés:</strong> az itteni haladás törlődik, és a fiókod haladása jelenik meg.'])),
      actions: [{ text: 'Tiszta kezdés', cls: 'btn-outline hf-exit-yes', after: () => HanziFlowRound.confirmDelete('Törlöd az itteni haladást?', 'Ami ezen az eszközön van, véglegesen törlődik. A fiókodban lévő haladáshoz nem nyúlunk: az jelenik meg helyette.', () => { if (S.startClean()) home(); }) },
        { text: 'Maradjon külön', cls: 'btn-primary hf-exit-no', after: () => S.keepApart() }] });
  }

  if (S) {
    const t = S.told(), day = t && new Date(t.at || Date.now()).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' });
    if (t) HanziFlowRound.openSheet({ title: 'A HanziFlow-adataid törlődtek', onClose: S.toldSeen, actions: [{ text: 'Rendben', cls: 'btn-primary hf-exit-no' }],
      body: (t.here === 1 ? 'Tiszta lappal indulsz.' : t.here === 2 ? 'Egy másik eszközödön már törölted őket (' + day + '), innen most tűnt el a régi haladás. Amit azóta máshol tanultál, megmaradt; ha azt is törölnéd, indítsd el újra a törlést.'
        : 'A törlést egy másik eszközödön kérted (' + day + '), ezért az adatok innen is eltűntek.') + ' A fiókod és a NihonCore adatai megmaradtak.' });
    S.onStatus(state => { const a = state === 'apart' && S.apart(); if (a && !a.kept && !HanziFlowRound.isActive() && !document.querySelector('.hf-exit-backdrop')) choose(); });
  }
  return { open: open, choose: choose };
})();


// ── HanziFlowState ── közös állapotjel: elvégzett · folyamatban · még nem kezdted el ──
//   Ugyanaz a jel áll a tanulási út térképén, a tartalomjegyzékében és a lecke oldalán: teli zöld kör pipával,
//   a haladás arányában töltődő kobalt gyűrű, üres gyűrű. A szöveges megfelelője: HanziFlowState.text.
window.HanziFlowState = {
  text: { done: 'elvégezve', part: 'folyamatban', none: 'még nem kezdted el' },
  mark(state, frac) {
    const C = 2 * Math.PI * 8, arc = Math.max(0.12, Math.min(0.94, frac || 0.5)) * C;
    return '<svg class="hf-state is-' + state + '" viewBox="0 0 22 22" width="22" height="22" aria-hidden="true" focusable="false">' +
      (state === 'done' ? '<circle class="hf-state-fill" cx="11" cy="11" r="10"/><path class="hf-state-check" d="m6.8 11.4 2.9 2.9 5.5-6"/>'
        : '<circle class="hf-state-ring" cx="11" cy="11" r="8"/>' + (state === 'part'
          ? '<circle class="hf-state-arc" cx="11" cy="11" r="8" stroke-dasharray="' + arc.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 11 11)"/>' : '')) + '</svg>';
  },
  // egy csoport (fejezet) állapota: hány kész, és van-e benne elkezdett
  ofGroup(rows) {
    const done = rows.filter(r => r.done).length;
    return done && done === rows.length ? 'done' : done || rows.some(r => r.started) ? 'part' : 'none';
  }
};

// ── Szókincs-állapotsáv ── tudom · tanulom · nehéz · leckéből ismert, még nem ismételt (HanziFlowVocab.summary egy szintje)
window.HanziFlowVocabBar = l => '<span class="vc-bar" aria-hidden="true">' + ['known', 'learn', 'hard', 'open'].map(k =>
  l[k] ? '<span class="is-' + k + '" style="width: ' + (l[k] / l.all * 100).toFixed(2) + '%"></span>' : '').join('') + '</span>';

// ── HanziFlowRead ── a leckék elolvasott lapjai (eszköz-helyi) ──
//   'hanziflow_lesson_seen_v1': { l52: [0, 1, 2] }. Amíg egy leckénél nincs bejegyzés, a régi „hol tartottál"
//   jelző (hanziflow_lesson_pos_v1) előtti lapok számítanak olvasottnak: a korábbi jelölések így megmaradnak.
window.HanziFlowRead = (function () {
  const KEY = 'hanziflow_lesson_seen_v1', POS = 'hanziflow_lesson_pos_v1';
  const load = k => { try { const v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } };
  function laps(id, seen, pos) {
    const own = (seen || load(KEY))[id];
    if (Array.isArray(own)) return own;
    return Array.from({ length: parseInt((pos || load(POS))[id], 10) || 0 }, (x, i) => i);
  }
  function add(id, i) {
    const all = load(KEY), list = laps(id, all);
    if (Array.isArray(all[id]) && list.indexOf(i) >= 0) return;
    all[id] = list.indexOf(i) >= 0 ? list : list.concat(i);
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
  }
  // a régi jelzőből átveszi a haladást, mielőtt az felülíródna (visszalapozás, ugrás a körökhöz)
  function keep(id) {
    const all = load(KEY);
    if (Array.isArray(all[id])) return;
    all[id] = laps(id, all);
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
  }
  // mely leckéket nyitotta már meg (legalább egy továbblapozással)
  function started() {
    const seen = load(KEY), pos = load(POS), out = {};
    Object.keys(seen).concat(Object.keys(pos)).forEach(id => { if (laps(id, seen, pos).length) out[id] = true; });
    return out;
  }
  return { laps: id => laps(id), add: add, keep: keep, started: started };
})();

// ── HanziFlowPath ── tanulási út (kezdőlap) ──
//   A lépések a HANZIFLOW_PATH-ban vannak (js/data/core.js). Itt:
//     · a haladás tárolása (localStorage 'hanziflow_path_v1', szinkronizálva):
//         { level: 'zero' | 'pinyin' | null, steps: { id: { best, done, ts } } }
//     · az aktív lépés: a modul-oldal ?step=<id> paramétere (nem tárolódik —
//       szabad gyakorlásnál nincs aktív lépés, így a kör nem számít az útba)
//     · apply(module, settings): a lépés előre beállított köre a modulra
//     · onSession(rec): befejezett kör → a lépés eredménye
window.HanziFlowPath = (function () {
  const KEY = 'hanziflow_path_v1';
  const PASS = 0.6;                        // ennyitől „kész" a lépés
  const STEPS = (typeof HANZIFLOW_PATH !== 'undefined') ? HANZIFLOW_PATH : [];

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') { s.steps = s.steps || {}; return s; }
    } catch (e) {}
    return { level: null, steps: {} };
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }

  function getStep(id) { return STEPS.find(s => s.id === id) || null; }
  const activeId = (function () {
    try { return new URLSearchParams(window.location.search).get('step'); } catch (e) { return null; }
  })();
  function activeStep() { return activeId ? getStep(activeId) : null; }

  function setLevel(level) { const st = load(); st.level = level; save(st); }

  // A lépések a tanuló szintje szerint: aki már olvassa a pinyint, annál az előkészítő lépések „átugorva"
  function view() {
    const st = load(), read = HanziFlowRead.started();
    const rows = STEPS.map((s, i) => {
      const r = st.steps[s.id] || {};
      const skipped = s.level === 'zero' && st.level === 'pinyin' && !r.done;
      return { step: s, index: i, done: !!r.done, best: typeof r.best === 'number' ? r.best : null, ts: r.ts || 0, skipped: skipped, optional: !!s.optional,
        // elkezdett: volt már köre, vagy a magyarázó leckéjében továbblapozott
        started: !r.done && (typeof r.best === 'number' || (s.module === 'lesson' && !s.mode && !!read[(/[?&]id=(\w+)/.exec(s.href) || [])[1]])) };
    });
    // a nem kötelező lépés (dolgozat) nem állítja meg az utat, és nem számít bele a haladásba
    const next = rows.find(r => !r.done && !r.skipped && !r.optional) || null;
    const total = rows.filter(r => !r.skipped && !r.optional).length;
    const doneCount = rows.filter(r => r.done && !r.skipped && !r.optional).length;
    return { level: st.level, rows: rows, next: next, total: total, doneCount: doneCount };
  }

  // A lépés előre beállított köre a modul beállításaira
  function apply(moduleKey, settings) {
    const step = activeStep();
    if (!step || step.module !== moduleKey || !step.preset || !settings) return false;
    const p = step.preset;
    if (p.only) {
      Object.keys(p.only).forEach(k => {
        const map = settings[k];
        if (!map || typeof map !== 'object') return;
        Object.keys(map).forEach(x => { map[x] = false; });
        p.only[k].forEach(x => { map[x] = true; });
      });
    }
    if (p.set) Object.keys(p.set).forEach(k => { settings[k] = p.set[k]; });
    return true;
  }

  // A lecke-oldalon kétféle kör fut (ellenőrző és hallás utáni): a kör azt a lépést teljesíti,
  // amelyik ehhez a leckéhez és ehhez a körfajtához tartozik, bármelyik lépésről nyílt az oldal.
  function lessonStep(rec) {
    let id = null;
    try { id = new URLSearchParams(window.location.search).get('id'); } catch (e) {}
    if (!id || !/^\w+$/.test(id)) return null;
    const re = new RegExp('[?&]id=' + id + '(&|$)');
    return STEPS.find(s => s.module === 'lesson' && (s.mode || 'check') === rec.mode && re.test(s.href)) || null;
  }

  // Befejezett kör → a lépés eredménye (HanziFlowStats.recordSession hívja)
  function onSession(rec) {
    const step = (rec && rec.module === 'lesson') ? lessonStep(rec) : activeStep();
    if (!step || !rec || rec.partial || rec.module !== step.module || !rec.questionCount) return;
    const presetMode = step.preset && step.preset.set && step.preset.set.mode;
    if (presetMode && rec.mode !== presetMode) return;
    const pct = rec.correctCount / rec.questionCount;
    const st = load();
    const prev = st.steps[step.id] || {};
    const wasDone = !!prev.done;
    st.steps[step.id] = {
      best: Math.max(typeof prev.best === 'number' ? prev.best : 0, pct),
      done: wasDone || pct >= PASS,
      ts: Date.now()
    };
    save(st);
    // A lecke-oldal összesítője maga vezet tovább a gyakorlásra: ott nem kell a lebegő jelzés.
    if (step.module !== 'lesson') showResult(step, pct, pct >= PASS, wasDone);
  }

  const homeHref = () => (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'path.html#itt';

  function showResult(step, pct, passed, wasDone) {
    const old = document.querySelector('.path-result');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'path-result ' + (passed ? 'path-result-ok' : 'path-result-retry');
    el.setAttribute('role', 'status');
    const p = Math.round(pct * 100);
    el.innerHTML =
      '<div class="path-result-text">' +
        '<strong>' + (passed ? (wasDone ? 'Újra megvan: ' : 'Lépés kész: ') + step.title
                             : step.title + ': most ' + p + '%') + '</strong>' +
        '<span>' + (passed ? p + '%-os kör. Mehet a következő lépés.'
                           : 'A lépéshez ' + Math.round(PASS * 100) + '% kell. Egy újabb körrel meglesz.') + '</span>' +
      '</div>' +
      '<a class="btn btn-primary" href="' + homeHref() + '">' + (passed ? 'Tovább az úton' : 'Vissza az útra') + '</a>' +
      '<button class="path-result-x" type="button" aria-label="Bezárás">✕</button>';
    document.body.appendChild(el);
    el.querySelector('.path-result-x').addEventListener('click', () => el.remove());
  }

  // Modul-oldalon: jelzés, hogy a kör a tanulási út lépéséhez van beállítva
  function banner() {
    const step = activeStep();
    const main = document.querySelector('.module-main');
    if (!step || !main || main.querySelector('.path-banner')) return;
    const b = document.createElement('a');
    b.className = 'path-banner';
    b.href = homeHref();
    b.innerHTML = '<span class="path-banner-glyph">' + step.glyph + '</span>' +
      '<span class="path-banner-text"><span class="path-banner-kicker">Tanulási út</span>' +
      '<strong>' + step.title + '</strong></span>';
    main.insertBefore(b, main.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
  else banner();

  return {
    steps: STEPS, view: view, setLevel: setLevel, apply: apply,
    activeStep: activeStep, onSession: onSession, PASS: PASS,
    stepHref: function (step, fromRoot) {
      const sep = step.href.indexOf('?') >= 0 ? '&' : '?';
      return (fromRoot === false ? '../' : '') + step.href + sep + 'step=' + step.id;
    }
  };
})();


// ── HanziFlowPrefs ── eszköz-szintű gyakorlási beállítások ──
//   timerOn(): kell-e időlimit a beírós (Mester / Kiegészítés) módokban.
//   Alapból KI: a kezdő nyugodtan gondolkodhat; aki reflexet edz, bekapcsolja
//   a lobbi „Testreszabás" részében.
window.HanziFlowPrefs = (function () {
  const TIMER_KEY = 'hanziflow_timer';
  function timerOn() {
    try { return localStorage.getItem(TIMER_KEY) === 'on'; } catch (e) { return false; }
  }
  function setTimer(on) {
    try { localStorage.setItem(TIMER_KEY, on ? 'on' : 'off'); } catch (e) {}
  }
  return { timerOn: timerOn, setTimer: setTimer };
})();


// ── Lobbi-átrendező ── „Gyors indítás" minden modulban ──
//   A modulok lobbija eredetileg beállítópanel volt: 4–5 szekció után jött
//   az Indítás. Itt egységesen átrendezzük:
//     fejléc → Mód (ha van) → Indítás → <details> Testreszabás (minden más)
//   A csomópontokat MOZGATJUK (nem újraírjuk), így a modulok eseménykezelői
//   élnek tovább. A lobbi teljes újra-renderelésekor a MutationObserver
//   újra lefut; a Testreszabás nyitott/zárt állapota megmarad.
(function initLobbyQuickStart() {
  const LOBBY_SEL = '.conj-lobby, .practice-lobby, .ms-lobby, .cnt-lobby';
  const OPEN_KEY = 'hanziflow_lobby_custom_open';
  const TIMED_LOBBIES = { pinyinLobby: 12 };   // mp / kártya
  const CHEVRON = '<svg class="lcs-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function isOpen() { try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (e) { return false; } }

  function timerRow(seconds) {
    const row = document.createElement('div');
    row.className = 'lobby-section cj-adaptive-section';
    row.innerHTML =
      '<label class="cj-adapt-switch">' +
        '<input type="checkbox" class="lobby-timer-toggle"' + (HanziFlowPrefs.timerOn() ? ' checked' : '') + ' />' +
        '<span class="cj-adapt-text"><strong>Időlimit a beírós módokban</strong>' +
        '<em>Bekapcsolva ' + seconds + ' másodperc jut egy kártyára. Kikapcsolva nyugodtan gondolkodhatsz.</em></span>' +
      '</label>';
    row.querySelector('input').addEventListener('change', e => HanziFlowPrefs.setTimer(e.target.checked));
    return row;
  }

  function enhance(lobby) {
    const sections = Array.prototype.filter.call(lobby.children, c => c.classList.contains('lobby-section'));
    if (!sections.length || lobby.querySelector(':scope > .lobby-custom')) return;

    const isMode = s => s.hasAttribute('data-lobby-keep') || !!s.querySelector('[class*="mode-row"]');
    const modeSections = sections.filter(isMode);
    const rest = sections.filter(s => !isMode(s));
    const start = Array.prototype.find.call(lobby.children, c => c.classList.contains('ml-start'));
    const stats = Array.prototype.find.call(lobby.children, c => c.classList.contains('lobby-stats'));
    if (!start || !rest.length) return;

    // a szekció-címkék sorszámai az új sorrendben már nem igazak
    lobby.querySelectorAll('.lobby-section-label').forEach(l => {
      const first = l.firstChild;
      if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^\s*\d+\s*·\s*/, '');
    });

    const details = document.createElement('details');
    details.className = 'lobby-custom';
    details.open = isOpen();
    details.innerHTML =
      '<summary class="lobby-custom-summary">' +
        '<span class="lcs-text"><span class="lcs-title">Testreszabás</span>' +
        '<span class="lcs-sub">' + (lobby.dataset.now || 'szűrők, kártyaszám, haladó beállítások') + '</span></span>' + CHEVRON +
      '</summary><div class="lobby-custom-body"></div>';
    details.addEventListener('toggle', () => {
      try { localStorage.setItem(OPEN_KEY, details.open ? '1' : '0'); } catch (e) {}
    });
    const body = details.querySelector('.lobby-custom-body');

    lobby.insertBefore(details, rest[0]);
    rest.forEach(s => body.appendChild(s));
    if (TIMED_LOBBIES[lobby.id]) body.appendChild(timerRow(TIMED_LOBBIES[lobby.id]));
    if (stats) body.appendChild(stats);

    // Indítás: a mód-szekció(k) után, a Testreszabás elé
    modeSections.forEach(s => lobby.insertBefore(s, details));
    const quick = document.createElement('div');
    quick.className = 'lobby-quick';
    lobby.insertBefore(quick, details);
    quick.appendChild(start);
    lobby.classList.add('lobby-enhanced');

    const title = lobby.querySelector('.lobby-title');
    if (title) title.textContent = lobby.dataset.title || (modeSections.length ? 'Mit gyakorolnál?' : 'Indulhat a kör');
  }

  function scan(root) {
    (root || document).querySelectorAll(LOBBY_SEL).forEach(enhance);
  }
  function start() {
    scan(document);
    if (!window.MutationObserver) return;
    new MutationObserver(() => scan(document))
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


// ── Kör-billentyűk + fókusz ──
//   Egységes billentyűzet-kezelés minden gyakorló körben:
//     1–9     a megfelelő válaszlehetőség
//     Enter   tovább (a visszajelzés fő gombja) — a gomb fókuszt is kap,
//             így a szóköz és az Enter natívan is működik
//     Esc     kilépés a körből (a megszokott megerősítéssel)
//   A visszajelzés megjelenésekor a fő gombja fókuszt kap; ha a visszajelzés
//   nem rögzített lap (module.html fázisai), a képernyőre is görgetjük.
(function initRoundKeys() {
  const OPTION_SEL = '.cj-option, .cnt-option, .sd-option, .mc-choice';
  const FEEDBACK_SEL = '.conj-feedback, .pr-feedback, .ms-feedback, .cnt-feedback, .sd-advance';
  const visible = el => !!el && el.offsetParent !== null;

  function primaryButton(fb) {
    return fb.querySelector('.btn-primary:not(:disabled)') || fb.querySelector('button:not(:disabled)');
  }
  function openFeedback() {
    const all = document.querySelectorAll(FEEDBACK_SEL);
    for (let i = 0; i < all.length; i++) {
      if (!all[i].classList.contains('hidden') && all[i].childElementCount > 0 &&
          (visible(all[i]) || getComputedStyle(all[i]).position === 'fixed')) return all[i];
    }
    return null;
  }

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!window.HanziFlowRound || !HanziFlowRound.isActive()) return;
    if (document.querySelector('dialog[open], .hf-exit-backdrop')) return;      // nyitott lap mögött a kör nem kap billentyűt
    const t = e.target;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);

    if (e.key === 'Escape') {
      const exit = Array.prototype.find.call(document.querySelectorAll('.round-exit'), visible);
      if (exit) { e.preventDefault(); exit.click(); }
      return;
    }
    if (typing) return;

    if (e.key === 'Enter') {
      // gombon/linken állva a böngésző maga kattint
      if (t && (t.tagName === 'BUTTON' || t.tagName === 'A')) return;
      const fb = openFeedback();
      const btn = fb && primaryButton(fb);
      if (btn) { e.preventDefault(); btn.click(); }
      return;
    }
    if (/^[1-9]$/.test(e.key)) {
      const opts = Array.prototype.filter.call(document.querySelectorAll(OPTION_SEL), o => visible(o) && !o.disabled);
      const pick = opts[parseInt(e.key, 10) - 1];
      if (pick) { e.preventDefault(); pick.click(); }
    }
  });

  // Visszajelzés megjelent → fókusz a fő gombra (+ görgetés, ha nem rögzített lap)
  function onFeedbackShown(fb) {
    if (fb.classList.contains('hidden') || fb.childElementCount === 0) return;
    requestAnimationFrame(() => {
      const btn = primaryButton(fb);
      if (getComputedStyle(fb).position !== 'fixed') {
        try { fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) {}
      }
      if (btn) { try { btn.focus({ preventScroll: true }); } catch (err) {} }
    });
  }
  function start() {
    if (!window.MutationObserver || !document.body) return;
    new MutationObserver(muts => {
      const seen = new Set();
      muts.forEach(m => {
        const el = m.target && m.target.closest ? m.target.closest(FEEDBACK_SEL) : null;
        if (el && !seen.has(el)) { seen.add(el); onFeedbackShown(el); }
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


// ── PWA install prompt + SW update banner (V8) ──
//   1) "Telepítsd a telefonra" toast a beforeinstallprompt eventen
//   2) "Új verzió elérhető — frissítés" toast amikor a SW új verziót talál
//   Mindkettő opt-in: a user "Mégsem"-mel elutasíthatja, és nem zaklatjuk újra
//   egy ideig (localStorage-szel tárolva).
(function initPWAToasts() {
  if (typeof document === 'undefined') return;
  const LS = {
    installDismissed: 'hanziflow_pwa_install_dismissed_ts'
  };
  const DISMISS_COOLDOWN_DAYS = 14;

  function showToast(opts) {
    // opts: { id, icon, title, sub, ctaLabel, onCta, onClose? }
    if (document.querySelector('#' + opts.id)) return; // ne dupla
    const el = document.createElement('div');
    el.className = 'hf-toast';
    el.id = opts.id;
    el.innerHTML = `
      <span class="hf-toast-icon">${opts.icon || '✨'}</span>
      <div class="hf-toast-body">
        <div class="hf-toast-title">${opts.title}</div>
        ${opts.sub ? `<div class="hf-toast-sub">${opts.sub}</div>` : ''}
      </div>
      <div class="hf-toast-actions">
        ${opts.ctaLabel ? `<button class="hf-toast-btn" type="button" data-act="cta">${opts.ctaLabel}</button>` : ''}
        <button class="hf-toast-close" type="button" data-act="close" aria-label="Bezárás">✕</button>
      </div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('visible'));

    function close() {
      el.classList.remove('visible');
      setTimeout(() => el.remove(), 280);
      if (typeof opts.onClose === 'function') opts.onClose();
    }
    el.querySelector('[data-act="cta"]')?.addEventListener('click', () => {
      if (typeof opts.onCta === 'function') opts.onCta();
      close();
    });
    el.querySelector('[data-act="close"]')?.addEventListener('click', close);
  }

  /* ── 1) PWA install prompt ────────────────────────── */
  let deferredInstallPrompt = null;
  function isRecentDismissal() {
    try {
      const ts = parseInt(localStorage.getItem(LS.installDismissed) || '0', 10);
      if (!ts) return false;
      const days = (Date.now() - ts) / (24 * 60 * 60 * 1000);
      return days < DISMISS_COOLDOWN_DAYS;
    } catch (e) { return false; }
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    // Ne villantsd ki azonnal — 4 másodperc late, hogy a user először az app-ot lássa
    if (isRecentDismissal()) return;
    setTimeout(() => {
      if (!deferredInstallPrompt) return;
      showToast({
        id: 'hf-toast-pwa-install',
        icon: '📲',
        title: 'Telepítsd a telefonra',
        sub: 'Offline elérhető, gyorsabb betöltés, főképernyő-ikon.',
        ctaLabel: 'Telepítés',
        onCta: async () => {
          try {
            deferredInstallPrompt.prompt();
            const choice = await deferredInstallPrompt.userChoice;
            // 'accepted' vagy 'dismissed'
            if (choice && choice.outcome === 'dismissed') {
              try { localStorage.setItem(LS.installDismissed, String(Date.now())); } catch (e) {}
            }
          } catch (err) { /* csendes */ }
          deferredInstallPrompt = null;
        },
        onClose: () => {
          try { localStorage.setItem(LS.installDismissed, String(Date.now())); } catch (e) {}
        }
      });
    }, 4000);
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    document.querySelector('#hf-toast-pwa-install')?.remove();
  });

  /* ── 2) SW új verzió banner ────────────────────────── */
  function watchSWUpdates() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.getRegistration().then(reg => {
      if (!reg) return;

      function offerReload(worker) {
        showToast({
          id: 'hf-toast-sw-update',
          icon: '✨',
          title: 'Új verzió elérhető',
          sub: 'Frissítsd az alkalmazást a legújabb tartalomért.',
          ctaLabel: 'Frissítés',
          onCta: () => {
            // Az új változat magától átveszi az irányítást (sw.js: skipWaiting), a kattintásig rendszerint már át is vette
            if (worker.state === 'activating' || worker.state === 'activated') { window.location.reload(); return; }
            navigator.serviceWorker.addEventListener('controllerchange', () => {
              window.location.reload();
            }, { once: true });
            worker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      }

      // Ha már létezik egy "waiting" SW (előző látogatás után)
      if (reg.waiting && navigator.serviceWorker.controller) {
        offerReload(reg.waiting);
      }

      // Új SW települ → várjuk az installed állapotot
      reg.addEventListener('updatefound', () => {
        const newSW = reg.installing;
        if (!newSW) return;
        newSW.addEventListener('statechange', () => {
          if (newSW.state === 'installed' && navigator.serviceWorker.controller) {
            offerReload(newSW);
          }
        });
      });
    }).catch(() => {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watchSWUpdates);
  } else {
    watchSWUpdates();
  }
})();


// ── HanziFlowTheme ── világos (papír) / sötét (tus) téma ──
//   A papír (világos) az alapértelmezett. A user toggle-eli a fejléc
//   közelében elhelyezett gombbal — localStorage perzisztálja.
//   Az inicializálás flicker-mentes: a HTML <head>-ben egy mini-IIFE
//   olvassa a localStorage-t és felteszi a class-t a CSS load előtt.
//   Ez az IIFE csak a toggle-eseményt és a dinamikus gomb-beillesztést kezeli.
(function initHanziFlowTheme() {
  const STORAGE_KEY = 'hanziflow_theme';
  const root = document.documentElement;

  function getTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'ink' ? 'ink' : 'paper';
    } catch (e) { return 'paper'; }
  }
  function setTheme(t) {
    try { localStorage.setItem(STORAGE_KEY, t); } catch (e) {}
    // Smooth-transition class — 220ms alatt átolvad
    root.classList.add('theme-transition');
    if (t === 'ink') root.classList.add('theme-ink');
    else              root.classList.remove('theme-ink');
    // Frissítsd a meta theme-color-t is (PWA telefonon)
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'ink' ? '#0A1130' : '#FFFFFF');
    // Frissítsd minden injektált toggle-gomb ikonját
    document.querySelectorAll('.ht-theme-btn').forEach(btn => paintButton(btn, t));
    // Eltávolítjuk a transition class-t a tranzíció után — különben minden mozgás 220ms lenne
    setTimeout(() => root.classList.remove('theme-transition'), 260);
  }
  function toggle() {
    setTheme(getTheme() === 'ink' ? 'paper' : 'ink');
  }

  const ICON_MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const ICON_SUN  = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function paintButton(btn, t) {
    btn.innerHTML = t === 'ink' ? ICON_SUN : ICON_MOON;
    const label = t === 'ink' ? 'Világos téma' : 'Sötét téma';
    btn.setAttribute('title', label);
    btn.setAttribute('aria-label', label);
  }

  // Egy téma-gomb a fejléc jobb oldalán, minden oldalon ugyanott.
  function injectThemeButton() {
    const authBtns = document.querySelector('.header .auth-buttons');
    if (!authBtns || authBtns.querySelector('.ht-theme-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'hf-icon-btn ht-theme-btn';
    btn.type = 'button';
    paintButton(btn, getTheme());
    btn.addEventListener('click', toggle);
    const home = authBtns.querySelector('.btn-home');
    if (home) authBtns.insertBefore(btn, home);
    else      authBtns.appendChild(btn);
  }

  function setup() {
    injectThemeButton();
    // a mentett téma szerint a böngésző-keret színe is (PWA telefonon)
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', getTheme() === 'ink' ? '#0A1130' : '#FFFFFF');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }

  window.HanziFlowTheme = { get: getTheme, set: setTheme, toggle: toggle, inject: setup };
})();


// ── Navigáció ──
//   1024 px fölött állandó bal oldalsáv (.hf-side), alatta lebegő alsó sáv (.hf-tabbar).
//   Minden oldalon ugyanaz, a body-ba injektálva. Az alsó sávot kör közben a
//   body.round-active rejti (style.css), hogy a kártyáé legyen a hely; az oldalsáv marad.
//   Új menüpont csak működő oldallal kerülhet a listába.
(function initAppNav() {
  const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const ICONS = {
    home:    svg('<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),
    path:    svg('<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>'),
    vocab:   svg('<rect x="8" y="3" width="13" height="15" rx="2"/><path d="M5 7H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1M11.5 8h6M14.5 6.5V8M12 14c2.5-1 4-3 4.3-6M13 10c.8 2 2.2 3.4 4.3 4.2"/>'),
    modules: svg('<path d="M4 9v6M7 6.5v11M17 6.5v11M20 9v6M7 12h10"/>'),
    exams:   svg('<path d="M6 3h9l4 4v14H6z"/><path d="m9 14 2 2 4-4.5"/>'),
    stats:   svg('<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>'),
    account: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    flame:   svg('<path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .3 1.5 1 2.3 2 2.5C11.5 9 10.5 6 12 3z"/>')
  };
  // side: a felirat az oldalsávban · tab: a felirat az alsó sávban (nélküle ott nem szerepel)
  const ITEMS = [
    { id: 'home',    side: 'Kezdőlap',    tab: 'Kezdőlap',    file: 'index.html' },
    { id: 'path',    side: 'Tanulási út', tab: 'Út',          file: 'pages/path.html' },
    { id: 'vocab',   side: 'Szókincs',    tab: 'Szókincs',    file: 'pages/vocab.html' },
    { id: 'modules', side: 'Gyakorlás',   tab: 'Gyakorlás',   file: 'pages/modules.html' },
    { id: 'exams',   side: 'Vizsgák',                         file: 'pages/tests.html' },
    { id: 'stats',   side: 'Statisztika',                    file: 'pages/stats.html' },
    { id: 'account', side: 'Bejelentkezés', tab: 'Fiók',      file: 'pages/login.html' }
  ];
  const page = () => (/\/pages\/([a-z]+)\.html$/.exec(window.location.pathname) || [])[1] || 'index';

  // A leckék a tanulási úthoz, a dolgozat és a próbavizsga a vizsgákhoz, a többi modul a gyakorláshoz tartozik.
  function current() {
    const p = page();
    if (p === 'index') return 'home';
    if (p === 'path' || p === 'stats' || p === 'vocab') return p;
    if (p === 'lesson') return /[?&]review=1/.test(window.location.search) ? 'modules' : 'path';
    if (p === 'tests' || p === 'exam') return 'exams';
    return p === 'login' || p === 'register' ? 'account' : 'modules';
  }

  function setup() {
    if (document.querySelector('.hf-tabbar') || !document.body) return;
    const root = page() === 'index' ? '' : '../', cur = current();
    const link = (it, cls, label, on) =>
      '<a class="' + cls + (on ? ' active' : '') + '" data-tab="' + it.id + '" href="' + root + it.file + '"' + (on ? ' aria-current="page"' : '') + '>' +
      ICONS[it.id] + '<span>' + label + '</span></a>';

    const side = document.createElement('aside');
    side.className = 'hf-side';
    side.innerHTML =
      '<a class="hf-side-logo" href="' + root + 'index.html" aria-label="HanziFlow kezdőlap"><span class="logo-mark" lang="zh-CN" aria-hidden="true">汉</span><span>HanziFlow</span></a>' +
      '<nav class="hf-side-nav" aria-label="Fő navigáció">' + ITEMS.map(it => link(it, 'hf-side-link', it.side, it.id === cur)).join('') + '</nav>';
    document.body.insertBefore(side, document.body.firstChild);

    const bar = document.createElement('nav');
    bar.className = 'hf-tabbar';
    bar.setAttribute('aria-label', 'Fő navigáció');
    // ami az alsó sávban nem fér el: a Vizsgák a Gyakorlás oldalról, a Statisztika a kezdőlapról és a sorozat-jelzőről nyílik
    const tabCur = cur === 'exams' ? 'modules' : cur === 'stats' ? 'home' : cur;
    bar.innerHTML = ITEMS.filter(it => it.tab).map(it => link(it, 'hf-tab', it.tab, it.id === tabCur)).join('');
    document.body.appendChild(bar);

    [side, bar].forEach(box => box.addEventListener('click', e => {
      const a = e.target.closest('[data-tab]');
      if (!a) return;
      // Fiók: bejelentkezve a fejléc fiók-menüjét nyitja (nincs külön profil-oldal); kijelentkezve a belépésre visz.
      if (a.dataset.tab === 'account') {
        const userBtn = document.querySelector('.hf-user-btn');
        if (userBtn) { e.preventDefault(); e.stopPropagation(); userBtn.click(); }
        return;
      }
      // Azon az oldalon, ahová a link vinne, nem tölt újra: a lap tetejére görget.
      if (new URL(a.href).pathname !== window.location.pathname.replace(/\/$/, '/index.html')) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (err) {}
    }));

    examSwitch();
    streakChip(root);
  }

  // Dolgozatok ↔ Próbavizsgák: a két vizsga-oldal közös váltója
  function examSwitch() {
    const p = page(), main = document.getElementById(p + 'Main');
    if (!main || (p !== 'tests' && p !== 'exam')) return;
    const nav = document.createElement('nav');
    nav.className = 'hf-switch';
    nav.setAttribute('aria-label', 'Vizsgák');
    nav.innerHTML = [['tests', 'Dolgozatok'], ['exam', 'Próbavizsgák']].map(x =>
      '<a href="' + x[0] + '.html"' + (x[0] === p ? ' class="active" aria-current="page"' : '') + '>' + x[1] + '</a>').join('');
    main.insertBefore(nav, main.firstChild);
  }

  // Tanulási sorozat a fejlécben, minden oldalon
  function streakChip(root) {
    const box = document.querySelector('.header .auth-buttons');
    if (!box || !window.HanziFlowStats || !HanziFlowStats.getStreak || box.querySelector('.hf-streak')) return;
    const st = HanziFlowStats.getStreak();
    if (!st.current) return;
    const a = document.createElement('a');
    a.className = 'hf-streak' + (st.today ? '' : ' is-wait');
    a.href = root + 'pages/stats.html';
    a.setAttribute('aria-label', st.current + ' napos sorozat' + (st.today ? '' : ', ma még nem gyakoroltál'));
    a.innerHTML = ICONS.flame + '<span>' + st.current + '</span>';
    box.insertBefore(a, box.firstChild);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setTimeout(setup, 0);                               // a HanziFlowStats ebben a fájlban később jön létre
})();


// ── Header login-state (V16) ──
//   A HanziFlowAuth.onChange-re figyel, és a fejléc "Bejelentkezés"
//   linkjét lecseréli a user nevére + kijelentkezés gombra.
//   Minden oldalon fut (univerzális). file:// alatt no-op (auth off).
(function initAuthHeaderState() {
  if (!window.HanziFlowAuth) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function displayName(user) {
    if (!user) return '';
    return user.displayName || (user.email ? user.email.split('@')[0] : 'Felhasználó');
  }
  // Path-detektálás: a stats.html / index.html a pages/ vagy a root felől
  function inPages() { return window.location.pathname.includes('/pages/'); }
  function statsHref() { return inPages() ? 'stats.html' : 'pages/stats.html'; }
  function homeHref()  { return inPages() ? '../index.html' : 'index.html'; }

  function render(user) {
    const authBtns = document.querySelector('.auth-buttons');
    if (!authBtns) return;

    const sideLabel = document.querySelector('.hf-side-link[data-tab="account"] span');
    if (sideLabel) sideLabel.textContent = user ? 'Fiók' : 'Bejelentkezés';

    // A "Bejelentkezés" + "Regisztráció" linkek
    const loginLink = authBtns.querySelector('a[href*="login"]');
    const regLink   = authBtns.querySelector('a[href*="register"]');

    // Ugyanaz a felhasználó (a gyorsítótárból már kirajzolva): a menü marad, különben kattintás közben becsukódna
    const old = authBtns.querySelector('.hf-user-chip'), who = user ? displayName(user) + '|' + (user.email || '') : '';
    if (old && user && old.dataset.who === who) return;
    old?.remove();

    if (user) {
      // Bejelentkezve — login/register linkek elrejtése + user-chip
      if (loginLink) loginLink.style.display = 'none';
      if (regLink)   regLink.style.display = 'none';

      const chip = document.createElement('div');
      chip.className = 'hf-user-chip';
      chip.dataset.who = who;
      chip.innerHTML = `
        <button class="hf-user-btn" type="button" title="Fiók">
          <span class="hf-user-avatar">${esc(displayName(user).charAt(0).toUpperCase())}</span>
          <span class="hf-user-name">${esc(displayName(user))}</span>
        </button>
        <div class="hf-user-menu" hidden>
          <div class="hf-user-menu-name">${esc(displayName(user))}</div>
          <div class="hf-user-menu-email">${esc(user.email || '')}</div>
          <a class="hf-user-menu-link" href="${statsHref()}">Statisztika</a>
          <a class="hf-user-menu-link" href="${homeHref()}">Kezdőlap</a>
          <div class="hf-sync-status" id="ncSyncStatus">Felhőmentés bekapcsolva</div>
          <button class="hf-sync-now" type="button">Szinkronizálás most</button>
          <button class="hf-user-logout" type="button">Kijelentkezés</button>
          <button class="hf-user-erase" type="button">HanziFlow-adataim törlése</button>
        </div>`;
      // A home-gomb ELÉ szúrjuk (ha van), egyébként a végére
      const home = authBtns.querySelector('.btn-home');
      if (home) authBtns.insertBefore(chip, home);
      else      authBtns.appendChild(chip);

      const btn  = chip.querySelector('.hf-user-btn');
      const menu = chip.querySelector('.hf-user-menu');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        menu.hidden = !menu.hidden;
      });
      document.addEventListener('click', () => { menu.hidden = true; });

      // A menü-linkek explicit JS-navigációval mennek, hogy a document
      // click-listener (menü bezárása) ne zavarjon be.
      chip.querySelectorAll('.hf-user-menu-link').forEach(link => {
        link.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          const href = link.getAttribute('href');
          if (href) window.location.href = href;
        });
      });

      chip.querySelector('.hf-user-logout').addEventListener('click', async () => {
        try { await window.HanziFlowAuth.logout(); } catch (e) {}
        // A render az onChange-ben automatikusan visszaáll
      });

      chip.querySelector('.hf-user-erase').addEventListener('click', () => HanziFlowErase.open());

      // V17: manuális szinkronizálás + státusz
      const syncBtn = chip.querySelector('.hf-sync-now');
      const syncStatusEl = chip.querySelector('#ncSyncStatus');
      let lastSync = '';                                   // egy szinkron több lépés: ha bármelyik hibás, az egész az
      if (syncBtn && window.HanziFlowSync) {
        syncBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          syncBtn.disabled = true;
          const orig = syncBtn.textContent;
          syncBtn.textContent = 'Szinkronizálás…';
          lastSync = '';
          try { await window.HanziFlowSync.syncNow(); } catch (err) { lastSync = 'error'; }
          if (lastSync === 'apart') { syncBtn.textContent = orig; syncBtn.disabled = false; HanziFlowErase.choose(); return; }
          syncBtn.textContent = lastSync === 'synced' ? 'Kész' : 'Nem sikerült';
          setTimeout(() => { syncBtn.textContent = orig; syncBtn.disabled = false; }, 1500);
        });
      }
      if (syncStatusEl && window.HanziFlowSync) {
        window.HanziFlowSync.onStatus((state, detail) => {
          if (lastSync !== 'error') lastSync = state;
          const el = document.getElementById('ncSyncStatus');
          if (!el) return;
          const map = {
            syncing: 'Szinkronizálás…',
            synced:  'Szinkronizálva',
            error:   'A szinkronizálás nem sikerült',
            offline: 'A felhő most nem érhető el',
            idle:    'Felhőmentés bekapcsolva',
            apart:   'Az itteni haladás nem a fiókodé, nem szinkronizálódik'
          };
          el.textContent = map[state] || el.textContent;
        });
      }
    } else {
      // Nincs bejelentkezve — linkek vissza
      if (loginLink) loginLink.style.display = '';
      if (regLink)   regLink.style.display = '';
    }
  }

  // V20: optimista render a cache-ből — AZONNAL mutatja a bejelentkezett
  // állapotot (nincs 1mp "Bejelentkezés" villanás a lazy Firebase SDK miatt).
  const cached = window.HanziFlowAuth.getCachedUser && window.HanziFlowAuth.getCachedUser();
  if (cached) render(cached);

  // A valós auth-state (a Firebase SDK betöltése után) felülírja a cache-eltet.
  window.HanziFlowAuth.onChange(render);
  // Barba afterEnter után újra-render (a header NEM cserélődik, de biztos ami biztos)
  window.HanziFlowAuthHeaderRender = () => render(window.HanziFlowAuth.getUser());
})();


// ── Univerzális Segítők kapcsoló (Pinyin · Tónusszín · Magyar · Hang) ─
// localStorage-ban perzisztált. body class-okat kapcsol.
(function initHelpersToggle() {
  // pinyin / tones / hu: "off"-kulcs (alapból AKTÍV) → body hide-class kapcsol.
  // audio: "on"-kulcs (alapból INAKTÍV, opt-in) → viselkedés-flag,
  //        a HanziFlowAudio.speakAnswer olvassa ki (V3 P2 F).
  const HIDE = {
    pinyin: { key: 'hanziflow_helpers_pinyin_off', cls: 'helpers-no-pinyin' },
    tones:  { key: 'hanziflow_helpers_tones_off',  cls: 'helpers-no-tones' },
    hu:     { key: 'hanziflow_helpers_hu_off',     cls: 'helpers-no-hu' }
  };
  const AUDIO_KEY = 'hanziflow_audio_on';

  // Body classok azonnali alkalmazása (flicker nélkül)
  Object.keys(HIDE).forEach(h => {
    if (localStorage.getItem(HIDE[h].key) === '1') {
      document.body.classList.add(HIDE[h].cls);
    }
  });

  // Gombok beállítása + kattintáskezelő (no-op ha nincs gomb az oldalon)
  document.querySelectorAll('.ht-btn').forEach(btn => {
    const helper = btn.dataset.helper;

    // 🔊 Hang — opt-in viselkedés-kapcsoló (nincs body hide-class)
    if (helper === 'audio') {
      btn.classList.toggle('active', localStorage.getItem(AUDIO_KEY) === '1');
      btn.addEventListener('click', () => {
        const willBeOn = !btn.classList.contains('active');
        btn.classList.toggle('active', willBeOn);
        if (willBeOn) localStorage.setItem(AUDIO_KEY, '1');
        else          localStorage.removeItem(AUDIO_KEY);
      });
      return;
    }

    const cfg = HIDE[helper];
    if (!cfg) return;
    const isOff = localStorage.getItem(cfg.key) === '1';
    btn.classList.toggle('active', !isOff);

    btn.addEventListener('click', () => {
      const willBeActive = !btn.classList.contains('active');
      btn.classList.toggle('active', willBeActive);
      document.body.classList.toggle(cfg.cls, !willBeActive);
      if (willBeActive) localStorage.removeItem(cfg.key);
      else              localStorage.setItem(cfg.key, '1');
    });
  });
})();

// ── Header scroll hatás (sötétebb lesz görgetéskor) ─
(function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return; // auth oldalak nem rendelkeznek header-rel
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) header.classList.add('scrolled');
    else                     header.classList.remove('scrolled');
  }, { passive: true });
})();

// ── PWA Service Worker registráció (V7-Nap3) ────
// 1 helyen regisztrálva minden HTML-re, mert mindegyik HTML
// behúzza az app.js-t. `file://` protokollon NEM regisztrál
// (csak HTTPS / localhost engedélyezi a SW-t).
//
// FONTOS — az app.js most a /js/ mappában van, sw.js pedig a ROOT-ban.
// A root-URL-t a script-src-ből számoljuk: az app.js src-jének SZÜLŐ
// mappája a /js/, annak szülője pedig a ROOT. Mind az index.html (root)
// mind a /pages/*.html abszolút URL-en hivatkozik az app.js-re, ezért
// `new URL(...)` mindkét esetben helyes ROOT-ot ad.
(function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' &&
      location.hostname !== '127.0.0.1') return;

  // A jelenleg futó script-src → /js/-en belül van → parent = ROOT
  const thisScript = document.currentScript ||
                     document.querySelector('script[src$="/js/app.js"]') ||
                     document.querySelector('script[src$="app.js"]');
  if (!thisScript || !thisScript.src) return;
  const scriptUrl = new URL(thisScript.src);          // /.../js/app.js
  const jsDirUrl  = new URL('./', scriptUrl);          // /.../js/
  const rootUrl   = new URL('../', jsDirUrl);          // /.../  (ROOT)
  const swUrl     = new URL('sw.js', rootUrl);         // /.../sw.js

  window.addEventListener('load', () => {
    navigator.serviceWorker.register(swUrl, { scope: rootUrl })
      .then(reg => {
        // Frissítés-figyelés: ha van új SW, a felhasználó következő
        // page-load-jakor aktívvá válik (skipWaiting + claim).
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              // console.log('SW frissítés letöltve — frissítsd az oldalt');
            }
          });
        });
      })
      .catch(err => {
        // Csendben — a SW opcionális, az app működik nélküle is.
        // console.warn('SW register fail:', err);
      });
  });
})();


/* ====================================================
   HANZIFLOW AUDIO ENGINE — V3 (globális, minden oldal)
   ----------------------------------------------------
   Kínai (mandarin, zh-CN) TTS a Google Translate (nem hivatalos) endpoint-
   járól. NEM window.speechSynthesis (iOS-inkompatibilis,
   robotikus, instabil).

   Lejátszás: <audio> elem (media-playback NEM CORS-köteles).
   Cache: Map<text, HTMLAudioElement> — első lejátszás után
   instant replay. Védekező: ha az audio hibázik, az
   onErrorCb meghívódik (a hívó modul szöveg-fallbackre vált).

   API:  HanziFlowAudio.play(text, { speed, onError })
         HanziFlowAudio.preload(text)
         HanziFlowAudio.stop()
   ==================================================== */
const HanziFlowAudio = (function () {
  const cache = new Map();         // text → HTMLAudioElement
  let current = null;              // épp játszó elem

  function buildUrl(text) {
    const q = encodeURIComponent(text);
    return 'https://translate.google.com/translate_tts'
         + '?ie=UTF-8&tl=zh-CN&client=tw-ob&q=' + q;
  }

  function getAudio(text) {
    if (cache.has(text)) return cache.get(text);
    const audio = new Audio();
    audio.preload = 'auto';
    audio.src = buildUrl(text);
    cache.set(text, audio);
    return audio;
  }

  let speechOnly = false;          // a TTS-végpont hibázott → innentől a böngésző felolvasója
  function canSpeak() {
    return typeof window.speechSynthesis !== 'undefined' &&
           typeof window.SpeechSynthesisUtterance !== 'undefined';
  }
  // Felolvasás a böngésző kínai hangjával. false, ha nincs rá mód.
  function speak(text, options) {
    if (!canSpeak()) return false;
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      const zh = voices.find(v => /^zh[-_]CN/i.test(v.lang)) || voices.find(v => /^(zh|cmn)/i.test(v.lang) && !/HK|yue/i.test(v.lang));
      if (voices.length && !zh) return false;          // van hanglista, de nincs benne mandarin
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      if (zh) u.voice = zh;
      u.rate = Math.max(0.5, Math.min(1.2, options.speed || 1.0));
      u.onerror = function () { if (typeof options.onError === 'function') options.onError(); };
      if (typeof options.onEnd === 'function') u.onend = function () { options.onEnd(); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  function stop() {
    if (current) {
      try { current.pause(); current.currentTime = 0; } catch (e) {}
      current = null;
    }
    if (canSpeak()) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  // Lejátszás. Promise-t ad vissza; hiba esetén onError() hívódik
  // (de a Promise nem dob — a hívó UI-ja nem törik el).
  // options.onEnd: a hang végén hívódik — így több szöveg egymás után játszható le (pl. párbeszéd).
  function play(text, options) {
    options = options || {};
    stop();
    if (speechOnly) {
      if (!speak(text, options) && typeof options.onError === 'function') options.onError();
      return Promise.resolve();
    }
    const audio = getAudio(text);
    audio.playbackRate = options.speed || 1.0;
    try { audio.currentTime = 0; } catch (e) {}
    current = audio;

    let errored = false;
    const onErr = () => {
      if (errored) return;
      errored = true;
      // tartalék: a böngésző felolvasója; csak ha az sincs, szólunk a hívónak
      if (speak(text, options)) { speechOnly = true; return; }
      if (typeof options.onError === 'function') options.onError();
    };
    audio.addEventListener('error', onErr, { once: true });
    // az elem gyorsítótárazott: egy korábbi, félbeszakított lejátszás „vége" figyelője ne maradjon rajta
    if (audio._ncEnd) audio.removeEventListener('ended', audio._ncEnd);
    audio._ncEnd = typeof options.onEnd === 'function' ? function () { options.onEnd(); } : null;
    if (audio._ncEnd) audio.addEventListener('ended', audio._ncEnd, { once: true });

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      return p.catch(() => { onErr(); });
    }
    return Promise.resolve();
  }

  // Előtöltés (Audio elem létrehozása — a böngésző bufferelhet)
  function preload(text) {
    if (!text) return;
    getAudio(text);
  }

  // V3 P2 F — globális "helyes válasz felolvasása". Opt-in (helpers-bár
  // 🔊 Hang toggle, localStorage 'hanziflow_audio_on'). Debounce: ugyanaz
  // a szöveg 1.5 mp-en belül nem szólal meg újra (dupla-render védelem).
  //
  // A hanzi + pinyin duplázás (ruby-tartalmú elem → "你nǐ") elleni védelem a
  // `findAnswer`-ben van (initGlobalAnswerAudio), itt csak a már tiszta szöveg jön.
  let lastSpoke = { text: '', at: 0 };
  function speakAnswer(text) {
    if (!text) return;
    if (localStorage.getItem('hanziflow_audio_on') !== '1') return;
    // Csak az írásjegyek (és a mondat-írásjelek) maradnak — a pinyin / zárójel / ✓ kiesik.
    const zh = String(text).replace(/[^\u3400-\u9fff\uf900-\ufaff，。？！、]/g, '');
    if (!/[\u3400-\u9fff]/.test(zh)) return;
    const now = Date.now();
    if (zh === lastSpoke.text && now - lastSpoke.at < 1500) return;
    lastSpoke = { text: zh, at: now };
    play(zh, { speed: 0.9, onError: function () {} });
  }

  return { play, preload, stop, speakAnswer, buildUrl, _cache: cache };
})();


/* ====================================================
   GLOBÁLIS VÁLASZ-FELOLVASÁS (V3 P2 F) ─────────────
   ----------------------------------------------------
   MutationObserver figyeli a modul-feedback konténereket
   (.conj-feedback · .pr-feedback · #phaseContent). Amikor
   egy feedback renderelődik, a helyes kínai választ
   (első írásjegyet tartalmazó .pfe-zh-ok) felolvassa.
   Opt-in + debounce a HanziFlowAudio.speakAnswer-ben.
   ==================================================== */
(function initGlobalAnswerAudio() {
  const ZH = /[\u3400-\u9fff]/;   // van-e írásjegy

  // A válasz <ruby>汉<rt>hàn</rt></ruby> formában is állhat: a pinyin (rt) kimarad,
  // különben a felolvasó a latin betűket is megpróbálná kiejteni.
  function hanziText(el) {
    const clone = el.cloneNode(true);
    clone.querySelectorAll('rt, rp, .py-line').forEach(x => x.remove());
    return (clone.textContent || '').trim();
  }

  function findAnswer(node) {
    const hits = [];
    if (node.matches && node.matches('.pfe-zh-ok')) hits.push(node);
    if (node.querySelectorAll) {
      node.querySelectorAll('.pfe-zh-ok').forEach(e => hits.push(e));
    }
    for (const el of hits) {
      const t = hanziText(el);
      if (t && ZH.test(t)) return t;
    }
    return null;
  }

  const targets = [];
  document.querySelectorAll('.conj-feedback, .pr-feedback').forEach(el => targets.push(el));
  const phaseContent = document.getElementById('phaseContent');
  if (phaseContent) targets.push(phaseContent);
  if (targets.length === 0) return;   // index / auth oldalak

  const obs = new MutationObserver(muts => {
    let answer = null;
    for (const m of muts) {
      for (let i = 0; i < m.addedNodes.length && !answer; i++) {
        const node = m.addedNodes[i];
        if (node.nodeType === 1) answer = findAnswer(node);
      }
      if (answer) break;
    }
    if (answer) HanziFlowAudio.speakAnswer(answer);
  });
  targets.forEach(t => obs.observe(t, { childList: true, subtree: true }));
})();


/* ====================================================
   ZEN POLISH — Globális feedback animáció (Blokk 3)
   ----------------------------------------------------
   MutationObserver figyeli a modul-feedback konténereket
   és a body-t. Amikor egy feedback panel megkapja a
   pr-fb-correct / pr-fb-wrong / pr-fb-perfect / pr-fb-close /
   pr-fb-near class-t, automatikusan meghívja a HanziFlowMotion
   megfelelő animációját. Modul-specifikus kód-injekció NEM kell.
   ==================================================== */
(function initGlobalFeedbackMotion() {
  if (!window.HanziFlowMotion) return;

  const POSITIVE = new Set(['pr-fb-correct', 'pr-fb-perfect', 'pr-fb-close', 'pr-fb-near']);
  const NEGATIVE = new Set(['pr-fb-wrong']);
  // pr-fb-far és pr-fb-dontknow szándékosan KIMARAD — ezek "részben"
  // ill. "semleges" állapotok, ahol az animáció zavaró lenne.

  // Hogy ne triggereljen kétszer ugyanarra a class-add-ra
  const lastTrigger = new WeakMap();
  const DEBOUNCE_MS = 250;

  function maybeAnimate(el) {
    if (!el || el.nodeType !== 1) return;
    const cls = el.classList;
    let kind = null;
    if (cls.contains('pr-fb-wrong')) kind = 'wrong';
    else {
      for (const p of POSITIVE) { if (cls.contains(p)) { kind = 'correct'; break; } }
    }
    if (!kind) return;
    // A rögzített visszajelzés-lap saját becsúszó animációt kap; a háttér
    // villantása ott átlátszóvá tenné a lapot a tartalom fölött.
    if (getComputedStyle(el).position === 'fixed') return;
    const now = Date.now();
    const last = lastTrigger.get(el);
    if (last && (now - last.ts) < DEBOUNCE_MS && last.kind === kind) return;
    lastTrigger.set(el, { ts: now, kind });
    if (kind === 'correct') window.HanziFlowMotion.flashCorrect(el);
    else                    window.HanziFlowMotion.shakeWrong(el);
  }

  const obs = new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'attributes' && m.attributeName === 'class') {
        maybeAnimate(m.target);
      } else if (m.type === 'childList') {
        // Új gyermek-feedback elemek
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          maybeAnimate(node);
          if (node.querySelectorAll) {
            node.querySelectorAll('[class*="pr-fb-"]').forEach(maybeAnimate);
          }
        }
      }
    }
  });

  // Egy MutationObserver az egész body-n — a feedback panelek bármikor
  // megjelenhetnek (lobby → kör → új kör), kötött selector lassú lenne.
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
})();


/* ====================================================
   „NEM TUDOM" FEEDBACK-FEJLÉC (V3 P2) ──────────────
   ----------------------------------------------------
   Univerzális: minden modul feedback-panelje .pr-fb-mark
   + .pr-fb-title osztályt használ. A „Nem tudom" gomb
   után a feedback hibajelzés helyett semleges magyarázó.
   ==================================================== */
function markDontKnowFeedback(fbEl) {
  if (!fbEl) return;
  fbEl.classList.remove('pr-fb-wrong');
  fbEl.classList.add('pr-fb-dontknow');
  const mark  = fbEl.querySelector('.pr-fb-mark');
  const title = fbEl.querySelector('.pr-fb-title');
  if (mark)  mark.textContent  = '💡';
  if (title) title.textContent = 'Nem baj — nézd meg a megoldást';
}


/* ====================================================
   HANZIFLOW STATS — V4 statisztika adat-réteg ──────
   ----------------------------------------------------
   Layer 1: raw session-logok (localStorage).
   Layer 2: napi aggregát — a logokból SZÁMOLVA (nem tárolt).
   Layer 3: modul-profilok — a modulok saját profiljai (külön).
   Minden BEFEJEZETT kör egy session-rekordot ír (a félbehagyott
   kör — exit — nem mentődik, ahogy eddig is).
   ==================================================== */
const HanziFlowStats = (function () {
  const SESSIONS_KEY = 'hanziflow_sessions_v1';
  const MAX_SESSIONS = 1000;          // védő felső korlát

  function load() {
    try {
      const arr = JSON.parse(localStorage.getItem(SESSIONS_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function save(arr) {
    try { localStorage.setItem(SESSIONS_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  // Egy befejezett kör mentése. info: { module, mode, results, score, startTs }
  function recordSession(info) {
    if (!info || !Array.isArray(info.results) || info.results.length === 0) return null;
    const results = info.results;
    const isOk = r => !!(r && (r.correct || r.allCorrect));
    const correct = results.filter(isOk).length;
    const errorCodes = results
      .map(r => r && (r.errorCode || r.errorType))
      .filter(Boolean);
    const now = Date.now();
    const rec = {
      id: 's' + now + Math.random().toString(36).slice(2, 7),
      ts: now,
      module: info.module || 'unknown',
      mode: info.mode || '',
      questionCount: results.length,
      correctCount: correct,
      wrongCount: results.length - correct,
      durationMs: info.startTs ? Math.max(0, now - info.startTs) : 0,
      score: info.score || 0,
      errorCodes: errorCodes,
      partial: !!info.partial          // V18: félbehagyott (kör közben kilépett) kör?
    };
    const arr = load();
    arr.push(rec);
    if (arr.length > MAX_SESSIONS) arr.splice(0, arr.length - MAX_SESSIONS);
    save(arr);
    // V17: kör vége → felhő-sync ütemezése (ha be van jelentkezve)
    if (window.HanziFlowSync && window.HanziFlowSync.schedulePush) {
      window.HanziFlowSync.schedulePush();
    }
    // V18: a kör-őrnek jelezzük, hogy ez a kör elmentődött (nincs dupla részmentés)
    if (window.HanziFlowRound && HanziFlowRound.markComplete) HanziFlowRound.markComplete();
    // Tanulási út: ha a kör egy út-lépésből indult, itt dől el a lépés eredménye
    if (window.HanziFlowPath && !info.skipPath) HanziFlowPath.onSession(rec);
    return rec;
  }

  function getSessions() { return load(); }
  // szándékos törlés: a fiókhoz kötött eszközön törlési jel marad (sync.js), így másik eszközről sem jön vissza
  function clearSessions() { try { if (window.HanziFlowSync && HanziFlowSync.erase) HanziFlowSync.erase(SESSIONS_KEY); else localStorage.removeItem(SESSIONS_KEY); } catch (e) {} }

  // Layer 2 — napi aggregát a session-logokból számolva (nem tárolt).
  function getDailyAggregates() {
    const days = {};
    load().forEach(s => {
      const d = new Date(s.ts);
      const key = d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');
      const day = days[key] || (days[key] = {
        date: key, sessions: 0, questions: 0, correct: 0, durationMs: 0, modules: {}
      });
      day.sessions++;
      day.questions  += s.questionCount || 0;
      day.correct    += s.correctCount  || 0;
      day.durationMs += s.durationMs    || 0;
      if (s.module) day.modules[s.module] = true;
    });
    return Object.keys(days).sort().map(k => {
      const d = days[k];
      d.accuracy = d.questions > 0 ? Math.round((d.correct / d.questions) * 100) : 0;
      d.moduleCount = Object.keys(d.modules).length;
      return d;
    });
  }

  // A mai nap összesítője és a sorozat — a kezdőlap napi célja és a statisztika is ebből számol.
  const dayKeyOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function getToday() {
    const key = dayKeyOf(new Date());
    const today = load().filter(s => dayKeyOf(new Date(s.ts)) === key);
    const Q = today.reduce((a, s) => a + (s.questionCount || 0), 0);
    const C = today.reduce((a, s) => a + (s.correctCount || 0), 0);
    return {
      rounds: today.length, questions: Q, correct: C,
      accuracy: Q > 0 ? Math.round(C / Q * 100) : 0,
      durationMs: today.reduce((a, s) => a + (s.durationMs || 0), 0)
    };
  }
  // Egymást követő naptári napok. A sorozat él, ha tegnap volt gyakorlás (today: ma volt-e már).
  // A napok léptetése naptár szerint megy (nem 24 órával), így az óraátállítás nem szakítja meg.
  function getStreak() {
    const set = {};
    load().forEach(s => { set[dayKeyOf(new Date(s.ts))] = true; });
    const keys = Object.keys(set).sort();
    if (!keys.length) return { current: 0, longest: 0, today: false };
    const prevDay = d => { const p = new Date(d); p.setDate(p.getDate() - 1); return p; };
    let longest = 0, run = 0;
    keys.forEach(k => {
      const d = new Date(k + 'T12:00:00');
      run = set[dayKeyOf(prevDay(d))] ? run + 1 : 1;
      if (run > longest) longest = run;
    });
    let cursor = new Date(); cursor.setHours(12, 0, 0, 0);
    const today = !!set[dayKeyOf(cursor)];
    if (!today) cursor = prevDay(cursor);
    let current = 0;
    while (set[dayKeyOf(cursor)]) { current++; cursor = prevDay(cursor); }
    return { current: current, longest: longest, today: today };
  }

  return { recordSession, getSessions, getDailyAggregates, clearSessions, getToday, getStreak };
})();


/* ====================================================
   HANZIFLOW SRS — V5 P1 ítéletes ismétlési motor ───
   ----------------------------------------------------
   Univerzális item-szintű ütemező — Leitner-stílus.
   Box-ok (nap): 0 → 1 → 3 → 7 → 14 → 30. Sikertelen
   válasz visszaejt 0-ra; "easy" 2 boxot ugrik.

   itemId konvenció: '<scope>:<contentId>[:<subKey>]'
     pl. 'grammar:tara', 'grammar:tara:ex0'
   Scope-prefixre szűrhető; egyelőre csak a Grammar
   Patterns modul használja, de a forma univerzális,
   bármely modul ráköthető a saját item-térképére.

   API:
     recordReview(itemId, quality)    quality: 0=fail · 1=ok · 2=easy
     getItemState(itemId)             → null (nincs kitűzve) vagy { box, reps, lapses, lastTs, nextDueTs }
     getStateBatch(itemIds)           → { id: state|null }
     getDueItems(prefix, knownItemIds) → { due, seen, unseen }  (timestamp-szűrt)
     aggregateBoxes(prefix)           → [n0, n1, n2, n3, n4, n5]
     resetItem(itemId) / clearScope(prefix) / clearAll()

   localStorage: 'hanziflow_srs_v1'  (egyetlen objektum, id → state)
   ==================================================== */
const HanziFlowSRS = (function () {
  const STORE_KEY = 'hanziflow_srs_v1';
  const INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];  // box index → days until next due
  const MAX_BOX = INTERVALS_DAYS.length - 1;
  const DAY_MS = 86400000;

  function loadAll() {
    try {
      const obj = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return (obj && typeof obj === 'object' && !Array.isArray(obj)) ? obj : {};
    } catch (e) { return {}; }
  }
  // Kitűzött állapot csak az, amelynek valódi, mentett következő időpontja van. A hiányos vagy sérült bejegyzés (null, hiányzó vagy nem szám
  // időpont) sehol nem számít esedékesnek vagy várhatónak: a kérdés olyan, mint a még nem ütemezett. A tárban megmarad, és a következő válasz
  // teljes állapotot ment helyette.
  const LAST_TS = 8.64e15;                      // a legkésőbbi időpont, amelyből még dátum lesz
  const planned = s => s && Number.isFinite(s.nextDueTs) && s.nextDueTs > 0 && s.nextDueTs <= LAST_TS ? s : null;
  const num = v => Number.isFinite(v) && v > 0 ? v : 0;
  function saveAll(obj) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function getItemState(itemId) {
    if (!itemId) return null;
    return planned(loadAll()[itemId]);
  }
  function getStateBatch(itemIds) {
    const all = loadAll();
    const out = {};
    (itemIds || []).forEach(id => { out[id] = planned(all[id]); });
    return out;
  }

  function recordReview(itemId, quality) {
    if (!itemId) return null;
    const all = loadAll();
    const old = all[itemId] && typeof all[itemId] === 'object' ? all[itemId] : {};
    const now = Math.max(Date.now(), num(old.lastTs) + 1);   // eltérő órájú eszközök között is ez a későbbi
    const cur = Object.assign({}, old, { box: Math.min(MAX_BOX, Math.floor(num(old.box))), reps: num(old.reps) + 1, lapses: num(old.lapses), lastTs: 0, nextDueTs: 0 });
    if (quality === 0) {
      cur.lapses++;
      cur.box = 0;
      cur.nextDueTs = now;          // azonnal újra
    } else if (quality === 2) {
      cur.box = Math.min(MAX_BOX, cur.box + 2);
      cur.nextDueTs = now + INTERVALS_DAYS[cur.box] * DAY_MS;
    } else {
      cur.box = Math.min(MAX_BOX, cur.box + 1);
      cur.nextDueTs = now + INTERVALS_DAYS[cur.box] * DAY_MS;
    }
    cur.lastTs = now;
    all[itemId] = cur;
    saveAll(all);
    return cur;
  }

  function getDueItems(prefix, knownItemIds) {
    const all = loadAll();
    const now = Date.now();
    const due = [], seen = [], unseen = [];
    (knownItemIds || []).forEach(id => {
      if (prefix && !id.startsWith(prefix)) return;
      const s = planned(all[id]);
      if (!s) { unseen.push(id); return; }
      seen.push(id);
      if (s.nextDueTs <= now) due.push(id);
    });
    return { due, seen, unseen };
  }

  // Létezik-e a kérdés? Újabb app-változat vagy sérült mentés olyan azonosítót is hozhat, amelyhez itt nincs kérdés: feltenni nem
  // lehet, ezért nem is számít bele semmibe (a tárban megmarad).
  function exists(id) {
    const m = /^lesson:l(\d+):(\d+)$/.exec(id);
    return !id.startsWith('lesson:') || !!m && +m[2] < (HANZIFLOW_QUIZ_COUNTS[+m[1]] || 0);
  }
  // egy scope kitűzött állapotai; minden összesítő ezt olvassa, így ugyanaz a kérdés mindenhol ugyanúgy számít
  function plan(prefix) {
    const all = loadAll();
    return Object.keys(all).filter(k => (!prefix || k.startsWith(prefix)) && exists(k)).map(k => planned(all[k])).filter(Boolean);
  }
  // Egy scope összesítője a tárolt állapotból: hány elem van kitűzve, hány esedékes, mikor jön a következő.
  function dueInfo(prefix) {
    const now = Date.now();
    let total = 0, due = 0, nextTs = 0;
    plan(prefix).forEach(s => {
      total++;
      const t = s.nextDueTs;
      if (t <= now) due++;
      else if (!nextTs || t < nextTs) nextTs = t;
    });
    return { total: total, due: due, nextTs: nextTs };
  }

  // Esedékes kérdések naponta: [ma, holnap, …], ma és a következő n nap; a lejárt és a ma később esedékes is a mai naphoz tartozik.
  function ahead(prefix, n) {
    const out = Array(n + 1).fill(0), day = HanziFlowVocab.today();
    plan(prefix).forEach(s => {
      const i = Math.max(0, HanziFlowVocab.dayOf(s.nextDueTs) - day);
      if (i <= n) out[i]++;
    });
    return out;
  }

  function aggregateBoxes(prefix) {
    const boxes = INTERVALS_DAYS.map(() => 0);
    plan(prefix).forEach(s => { boxes[Math.min(MAX_BOX, Math.floor(num(s.box)))]++; });
    return boxes;
  }

  function resetItem(itemId) {
    if (!itemId) return;
    erase([itemId]);
  }
  function clearScope(prefix) {
    if (!prefix) return;
    erase(Object.keys(loadAll()).filter(k => k.startsWith(prefix)));
  }
  function clearAll() { erase(); }
  // törlés törlési jellel (sync.js), hogy a felhőből és másik eszközről se térjen vissza; ids nélkül mindent
  function erase(ids) {
    if (window.HanziFlowSync && HanziFlowSync.erase) { HanziFlowSync.erase(STORE_KEY, ids); return; }
    const all = ids ? loadAll() : {};
    (ids || []).forEach(id => { delete all[id]; });
    saveAll(all);
  }

  return {
    recordReview, getItemState, getStateBatch, getDueItems, dueInfo, ahead,
    aggregateBoxes, resetItem, clearScope, clearAll,
    INTERVALS_DAYS, MAX_BOX
  };
})();

// A három adat-/hang-modul a window-n is elérhető. Top-level `const`-ként
// nem kerülnének oda, pedig a fájl elején álló univerzális IIFE-k (kör-őr,
// párosító) `window.HanziFlowStats` / `window.HanziFlowAudio`
// formában hivatkoznak rájuk — e nélkül a félbehagyott körök részmentése
// (HanziFlowRound.flush) soha nem futott le.
window.HanziFlowAudio = HanziFlowAudio;
window.HanziFlowStats = HanziFlowStats;
window.HanziFlowSRS   = HanziFlowSRS;

/* ====================================================
   MA ESEDÉKES — a két ismétlő közös áttekintője
   ----------------------------------------------------
   Csak olvas: a szókincs a saját ütemezőjével (HanziFlowVocab, FSRS), a leckekérdések a magukéval (HanziFlowSRS) mennek tovább,
   egyik állapota sem kerül át a másikba. Az összeg az ESEDÉKES ismétléseké; az új szó nem esedékes, azt külön írjuk ki.
     info()        { words, fresh, questions, total, next, any }   next: hány nap múlva jön a következő ismétlés (0 = még ma, null = nincs)
     onward(kind)  a másik ismétlő gombja a kör végére, ha ott van esedékes ('vocab' | 'lesson' = amelyik most ért véget)
   ==================================================== */
const HanziFlowToday = (function () {
  function info() {
    const v = HanziFlowVocab.summary(HANZIFLOW_LEVEL_WORDS), l = HanziFlowSRS.dueInfo('lesson:');
    const next = [];
    if (v.nextDays) next.push(v.nextDays);
    if (l.nextTs) next.push(HanziFlowVocab.dayOf(l.nextTs) - HanziFlowVocab.today());
    return { words: v.due, fresh: v.fresh, questions: l.due, total: v.due + l.due, next: next.length ? Math.min.apply(null, next) : null, any: v.started + l.total > 0 };
  }
  function onward(kind) {
    const i = info(), n = kind === 'vocab' ? i.questions : i.words;
    return !n ? '' : kind === 'vocab' ? `<a class="btn btn-primary" id="todayOnward" href="lesson.html?review=1">Tovább: ${n} leckekérdés</a>`
      : `<a class="btn btn-primary" id="todayOnward" href="vocab.html">Tovább: ${n} szó ismétlése</a>`;
  }
  return { info, onward };
})();
window.HanziFlowToday = HanziFlowToday;


/* ====================================================
   2. KEZDŐLAP (index.html) ÉS TANULÁSI ÚT (pages/path.html)
   ==================================================== */

function initLanding() {
  // Régi horgony (könyvjelző, gyorsítótárazott link): a modulok külön oldalra költöztek
  const onHome = !!document.getElementById('homeMain');
  if (onHome && window.location.hash === '#modules') { window.location.replace('pages/modules.html'); return; }
  // …és a tanulási út is: a régi #path hivatkozások az új oldalára visznek
  if (onHome && window.location.hash === '#path') { window.location.replace('pages/path.html#itt'); return; }

  const Path = window.HanziFlowPath;
  const stepHref = st => Path.stepHref(st, onHome);       // a pages/path.html egy mappával lejjebb van
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pctText = v => Math.round(v * 100) + '%';
  const CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  // ── Kezdőlap: szintválasztó (első alkalom), utána öt blokk ──
  //   1. Folytatás · 2. Ma esedékes (szókincs + leckekérdések) · 3. Mai cél (feladatok, a hét napjai) · 4. Sorozat · 5. Szókincs szintenként
  //   Minden szám a tanuló saját adatából jön (út, a két ismétlés-ütemező, munkamenet-napló).
  const ICO = {
    go: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    flame: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .3 1.5 1 2.3 2 2.5C11.5 9 10.5 6 12 3z"/></svg>'
  };
  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  // „Ma esedékes": közös áttekintő és belépési pont; a két ismétlés külön oldalon, a saját ütemezőjével fut (HanziFlowToday)
  const LEVEL_WORDS = (typeof HANZIFLOW_LEVEL_WORDS !== 'undefined') ? HANZIFLOW_LEVEL_WORDS : [];
  const vocabInfo = () => HanziFlowVocab.summary(LEVEL_WORDS);
  const VOCAB = 'pages/vocab.html', REVIEW = 'pages/lesson.html?review=1';
  function todayCardHtml() {
    const i = HanziFlowToday.info();
    const when = i.next === null ? '' : ' A következő ismétlés ' + (i.next <= 0 ? 'még ma' : i.next === 1 ? 'holnap' : i.next + ' nap múlva') + ' jön.';
    const text = i.total ? (i.words && i.questions ? 'A szavakkal kezdődik, a kérdésekhez a kör végéről mehetsz tovább.' : 'Éppen most kezdenének halványulni.')
      : i.any ? 'Nincs esedékes ismétlésed.' + when
      : i.fresh ? 'Ismételnivalód még nincs. Kezdd a leckéid szavaival: napi pár perc, és megmaradnak.'
      : 'Az első elvégzett lecke szavai és kérdései itt várnak majd.';
    const go = i.words ? [VOCAB, i.questions ? 'Kezdés a szavakkal' : 'Szavak ismétlése'] : i.questions ? [REVIEW, 'Kérdések ismétlése'] : i.fresh ? [VOCAB, 'Új szavak tanulása'] : null;
    const row = (id, href, name, n, unit, extra) => `<li><a class="today-row" data-kind="${id}" href="${href}"><span class="today-name">${name}</span>
      <span class="today-n">${n ? `<strong>${n}</strong> ${unit}` : 'nincs esedékes'}${extra ? `<small>${extra}</small>` : ''}</span>${ARROW}</a></li>`;
    return `
      <section class="dash-card dash-today${i.total ? ' is-due' : ''}">
        <div class="today-head">
          <h2 class="dash-title">Ma esedékes</h2>
          ${i.total ? `<p class="dash-due"><strong>${i.total}</strong><span>feladat</span></p>` : ''}
          <p class="dash-text">${text}</p>
        </div>
        <ul class="today-rows">
          ${row('vocab', VOCAB, 'Szókincs', i.words, 'szó', i.fresh ? '+ ' + i.fresh + ' új szó' : '')}
          ${row('lesson', REVIEW, 'Leckekérdések', i.questions, 'kérdés', '')}
        </ul>
        ${go ? `<a class="btn ${i.total ? 'btn-primary' : 'btn-outline'}" id="todayGo" href="${go[0]}">${go[1]}</a>` : ''}
      </section>`;
  }

  // ── Mai cél ──
  //   A cél a naponta megválaszolt kérdések száma (a körök és a leckék gyors kérdései, a
  //   statisztika mai napjából). A gyűrűre koppintva három fokozat közül lehet választani.
  const GOAL_KEY = 'hanziflow_goal_v1';                    // { daily } — a fiókkal szinkronizálódik (sync.js)
  const GOALS = [{ n: 10, label: 'Könnyed' }, { n: 20, label: 'Rendes' }, { n: 40, label: 'Komoly' }];
  let goalOpen = false;
  function dailyGoal() {
    try {
      const g = JSON.parse(localStorage.getItem(GOAL_KEY) || '{}');
      if (GOALS.some(x => x.n === g.daily)) return g.daily;
    } catch (e) {}
    return 20;
  }

  // A hét napjai hétfőtől: melyiken volt gyakorlás
  function weekHtml() {
    const active = {};
    HanziFlowStats.getDailyAggregates().forEach(d => { active[d.date] = true; });
    const now = new Date(), today = dayKey(now);
    const names = [['H', 'hétfő'], ['K', 'kedd'], ['Sze', 'szerda'], ['Cs', 'csütörtök'], ['P', 'péntek'], ['Szo', 'szombat'], ['V', 'vasárnap']];
    return '<ul class="dash-week" aria-label="A hét napjai">' + names.map((n, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7 + i), k = dayKey(d);
      const cls = active[k] ? ' is-on' : '', isToday = k === today;
      return `<li class="dash-day${cls}${isToday ? ' is-today' : ''}"><span class="dash-day-dot" aria-hidden="true">${active[k] ? CHECK : ''}</span><span aria-hidden="true">${n[0]}</span><span class="sr-only">${n[1]}${isToday ? ' (ma)' : ''}: ${active[k] ? 'gyakoroltál' : k > today ? 'még hátravan' : 'nem volt gyakorlás'}</span></li>`;
    }).join('') + '</ul>';
  }

  function goalCardHtml(v) {
    const goal = dailyGoal(), t = HanziFlowStats.getToday(), info = HanziFlowSRS.dueInfo('lesson:');
    const met = t.questions >= goal, left = goal - t.questions;
    const R = 42, C = 2 * Math.PI * R, off = C * (1 - Math.min(1, t.questions / goal));
    const today = dayKey(new Date());
    const stepToday = v.rows.some(r => r.done && r.ts && dayKey(new Date(r.ts)) === today);
    const tasks = [{ done: stepToday, text: v.next || stepToday ? 'Egy lépés a tanulási úton' : '' }];
    if (info.total) tasks.push({ done: !info.due, text: 'Az esedékes kérdések ismétlése' });
    const words = vocabInfo();
    if (words.started) tasks.push({ done: !words.due, text: 'Az esedékes szavak ismétlése' });
    return `
      <section class="dash-card dash-goal${met ? ' is-met' : ''}">
        <h2 class="dash-title">Mai cél</h2>
        <button class="day-goal" id="dayGoalBtn" type="button" aria-expanded="${goalOpen ? 'true' : 'false'}" aria-controls="dayGoalPick"
                aria-label="${met ? 'Megvan a mai cél' : 'Mai cél'}: ${t.questions} / ${goal} kérdés. A cél módosítása">
          <span class="day-ring-box">
            <svg class="day-ring" viewBox="0 0 100 100" width="104" height="104" aria-hidden="true" focusable="false">
              <circle class="day-ring-bg" cx="50" cy="50" r="${R}"/>
              ${t.questions ? `<circle class="day-ring-fg" cx="50" cy="50" r="${R}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>` : ''}
            </svg>
            <span class="day-ring-num"><strong>${t.questions}</strong><span>/ ${goal}</span></span>
          </span>
          <span class="day-goal-text">
            <span class="day-goal-title">${met ? 'Megvan a mai cél' : t.questions ? 'Még ' + left + ' kérdés' : goal + ' kérdés mára'}</span>
            <span class="day-goal-sub">${met ? 'Szép munka, ami most jön, az ráadás.' : 'és megvan a mai adag.'}</span>
            <span class="day-goal-edit">Cél módosítása</span>
          </span>
        </button>
        <div class="day-pick" id="dayGoalPick"${goalOpen ? '' : ' hidden'}>
          <span class="day-pick-label">Hány kérdésre válaszolsz egy nap?</span>
          ${GOALS.map(g => `<button class="day-pick-btn${g.n === goal ? ' is-on' : ''}" type="button" data-goal="${g.n}" aria-pressed="${g.n === goal ? 'true' : 'false'}">${g.label}<span>${g.n} kérdés</span></button>`).join('')}
        </div>
        <ul class="dash-tasks">${tasks.filter(x => x.text).map(x => `<li class="${x.done ? 'is-done' : ''}"><span class="dash-task-box" aria-hidden="true">${x.done ? CHECK : ''}</span>${x.text}<span class="sr-only">: ${x.done ? 'kész' : 'még hátravan'}</span></li>`).join('')}</ul>
        ${weekHtml()}
      </section>`;
  }
  function bindGoal(top) {
    const btn = top.querySelector('#dayGoalBtn'), pick = top.querySelector('#dayGoalPick');
    if (!btn || !pick) return;
    btn.addEventListener('click', () => {
      goalOpen = !goalOpen;
      pick.hidden = !goalOpen;
      btn.setAttribute('aria-expanded', goalOpen ? 'true' : 'false');
    });
    pick.querySelectorAll('.day-pick-btn').forEach(b => b.addEventListener('click', () => {
      try { localStorage.setItem(GOAL_KEY, JSON.stringify({ daily: parseInt(b.dataset.goal, 10) })); } catch (e) {}
      if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();   // a cél a fiókkal együtt jár
      goalOpen = false;
      renderHomeTop();
      const again = document.getElementById('dayGoalBtn');
      if (again) try { again.focus(); } catch (e) {}
    }));
  }

  // ── Szókincs szintenként: a megismert szavak, és hogy hol tartanak ──
  function wordsCardHtml() {
    if (!LEVEL_WORDS.length) return '';
    return `
      <section class="dash-card dash-words">
        <h2 class="dash-title">Szókincs szintenként</h2>
        <p class="vc-legend"><span class="is-known">Tudom</span><span class="is-learn">Tanulom</span><span class="is-hard">Nehéz</span><span class="is-open">Leckéből ismert</span></p>
        <ul class="dash-levels">${vocabInfo().levels.map((l, i) => {
          const have = l.known + l.learn + l.hard + l.open;
          return `<li><a href="pages/vocab.html?level=${i + 1}"><span class="dash-level-top"><strong>${l.name}</strong><span>${have === l.all ? 'mind a ' + l.all + ' szó' : have ? have + ' / ' + l.all + ' szó' : l.all + ' szó vár'}</span></span>
            ${HanziFlowVocabBar(l)}<span class="sr-only">${l.known} szót tudsz, ${l.learn} tanulás alatt, ${l.hard} nehéz</span></a></li>`;
        }).join('')}</ul>
      </section>`;
  }

  function streakCardHtml() {
    const s = HanziFlowStats.getStreak();
    const text = !s.current ? 'Ma elindíthatod: egyetlen kör is számít.' : s.today ? 'Ma már gyakoroltál, a sorozat él.' : 'Ma még nem gyakoroltál. Egy kör, és folytatódik.';
    return `
      <section class="dash-card dash-streak${s.current ? '' : ' is-empty'}">
        <h2 class="dash-title">Tanulási sorozat</h2>
        <p class="dash-streak-num">${ICO.flame}<strong>${s.current}</strong><span>nap</span></p>
        <p class="dash-text">${text}</p>
        ${s.longest > 1 ? `<p class="dash-streak-best">Leghosszabb: ${s.longest} nap</p>` : ''}
        <a class="dash-streak-link" href="pages/stats.html">Statisztika</a>
      </section>`;
  }

  function renderHomeTop() {
    const top = document.getElementById('homeTop');
    if (!top || !Path) return;
    const v = Path.view();
    top.classList.toggle('is-new', !v.level);
    top.classList.toggle('is-settled', !!top.children.length);   // beúszás csak az első kirajzoláskor, a cél átállításakor nem

    if (!v.level) {
      top.innerHTML = `
        <div class="home-hero">
          <h1 class="hero-title">
            <span class="hero-zh" lang="zh-CN"><ruby>汉<rt>hàn</rt></ruby><ruby>语<rt>yǔ</rt></ruby></span>
            <span class="hero-sub">Kínai, lépésről lépésre, magyarul.</span>
          </h1>
          <p class="hero-desc">Kiejtés és tónusok, írásjegyek, mondatok.
            Előbb megérted, aztán gyakorlod, végül ismétléssel rögzíted.</p>
        </div>
        <div class="onboard glass-panel-heavy">
          <h2 class="onboard-title">Honnan indulsz?</h2>
          <p class="onboard-sub">Ehhez igazítjuk az első lépéseket. Később bármikor átállíthatod.</p>
          <div class="onboard-options">
            <button class="onboard-opt" type="button" data-level="zero">
              <span class="path-glyph" lang="zh-CN">音</span>
              <span class="onboard-opt-text"><strong>Nulláról kezdem</strong>
                <span>Még nem ismerem a pinyint és a négy tónust.</span></span>
            </button>
            <button class="onboard-opt" type="button" data-level="pinyin">
              <span class="path-glyph" lang="zh-CN">字</span>
              <span class="onboard-opt-text"><strong>A pinyint már ismerem</strong>
                <span>Jöhetnek a leckék: mondatok, szavak, írásjegyek.</span></span>
            </button>
          </div>
        </div>`;
      top.querySelectorAll('.onboard-opt').forEach(btn => btn.addEventListener('click', () => {
        Path.setLevel(btn.dataset.level);
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
      return;
    }

    const s = v.next ? v.next.step : null;
    const started = v.doneCount > 0 || (v.next && v.next.best !== null);
    const unit = s && UNITS ? UNITS.find(u => u.steps.indexOf(s.id) >= 0) : null;
    const date = new Date().toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' });
    const glyph = s ? s.glyph : '贺';
    top.innerHTML = `
      <header class="home-head"><h1>${started ? 'Szia, folytassuk!' : 'Szia, kezdjük el!'}</h1><p>${esc(date.charAt(0).toUpperCase() + date.slice(1))}</p></header>
      <section class="continue">
        <div class="continue-body">
          <p class="continue-kicker">${esc(unit ? unit.kicker : 'Tanulási út')}</p>
          <h2 class="continue-title">${s ? esc(unit && s.module === 'lesson' && !s.mode ? unit.title : s.title) : 'Végigértél az úton'}</h2>
          <p class="continue-desc">${s ? esc(s.desc) : 'Innen a szabad gyakorlás és a statisztika vakfoltjai visznek tovább.'}</p>
          <div class="continue-actions">
            ${s ? `<a class="btn btn-sun btn-lg continue-btn" href="${stepHref(s)}">${started ? 'Folytatás' : 'Kezdés'} ${ICO.go}</a>`
                : `<a class="btn btn-sun btn-lg" href="pages/modules.html">Szabad gyakorlás ${ICO.go}</a>`}
            <a class="continue-jump" href="pages/path.html#itt">Mutasd az úton</a>
          </div>
          <div class="continue-progress" role="img" aria-label="${v.doneCount} / ${v.total} lépés kész">
            <div class="continue-bar"><div class="continue-fill" style="width: ${v.total ? (v.doneCount / v.total) * 100 : 0}%"></div></div>
            <span class="continue-count">${v.doneCount} / ${v.total} lépés kész</span>
          </div>
        </div>
        <div class="continue-glyph" lang="zh-CN" aria-hidden="true"><span>${esc(glyph)}</span></div>
      </section>
      ${todayCardHtml()}${goalCardHtml(v)}${streakCardHtml()}${wordsCardHtml()}`;
    bindGoal(top);
  }
  if (document.getElementById('homeTop')) {
    ['hanziflow:vocab-synced', 'hanziflow:synced'].forEach(e => window.addEventListener(e, renderHomeTop));
    // a nyitva hagyott vagy a Vissza gombbal előhozott kezdőlapon is a friss számok álljanak (másik lapon ismételt, vagy új nap kezdődött)
    let shown = JSON.stringify(HanziFlowToday.info());
    const check = () => { const now = JSON.stringify(HanziFlowToday.info()); if (document.visibilityState === 'visible' && now !== shown) { shown = now; renderHomeTop(); } };
    window.addEventListener('pageshow', check);
    document.addEventListener('visibilitychange', check);
  }

  // ── A tanulási út térképe ──
  //   Fejezetek (HANZIFLOW_PATH_UNITS), bennük kanyargó ösvény. A geometria rögzített
  //   (a style.css „TANULÁSI ÚT — térkép" blokkjával egyezik), így az összekötő vonal
  //   mérés nélkül számolható.
  const UNITS = (typeof HANZIFLOW_PATH_UNITS !== 'undefined') ? HANZIFLOW_PATH_UNITS : null;
  const WAVE = [0, 52, 78, 52, 0, -52, -78, -52];          // vízszintes eltolás csomópontonként (px)
  const wide = window.matchMedia('(min-width: 600px)');
  const mapGeom = () => wide.matches ? { row: 150, disc: 80, top: 22 } : { row: 140, disc: 72, top: 22 };
  const SEEN_KEY = 'hanziflow_path_seen_v1';               // a „most lett kész" effekthez: mit láttunk már késznek
  let openPop = null;

  // Összecsukható fejezetek: a térkép hosszú, ezért alapból csak az a fejezet nyitott, ahol
  // tartasz, és az utána következő kettő; a többi egy sor. A fejezet fejléce a kapcsoló.
  const MAP_KEY = 'hanziflow_map_open';                    // munkamenet: amit kézzel kinyitottál / becsuktál
  const MAP_AHEAD = 2;
  let mapFold = {};
  try { mapFold = JSON.parse(sessionStorage.getItem(MAP_KEY) || '{}') || {}; } catch (e) {}
  const saveMapFold = () => { try { sessionStorage.setItem(MAP_KEY, JSON.stringify(mapFold)); } catch (e) {} };
  function updateFoldAll() {
    const b = document.getElementById('pathFoldAll');
    if (!b) return;
    const anyFolded = !!document.querySelector('#pathList .path-unit.is-folded');
    b.textContent = anyFolded ? 'Minden fejezet kinyitása' : 'Vissza a rövid nézethez';
    b.dataset.mode = anyFolded ? 'open' : 'auto';
  }
  function foldMapUnit(unit, open, remember) {
    if (!unit) return;
    if (!open && openPop && unit.contains(openPop.btn)) closePop();
    unit.classList.toggle('is-folded', !open);
    const map = unit.querySelector('.path-map'), b = unit.querySelector('.path-unit-fold');
    if (map) map.hidden = !open;
    if (b) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', b.dataset.title + ': a lépések ' + (open ? 'elrejtése' : 'megjelenítése'));
    }
    if (remember) { mapFold[unit.dataset.unit] = open; saveMapFold(); updateFoldAll(); }
  }

  function closePop() {
    if (!openPop) return;
    const { pop, btn, section } = openPop;
    openPop = null;
    pop.remove();
    btn.setAttribute('aria-expanded', 'false');
    if (section) section.classList.remove('has-pop');
    document.documentElement.classList.remove('has-path-pop');
  }

  const isTestStep = s => s.module === 'tests' || s.module === 'exam';
  const optionalState = s => isTestStep(s) ? 'nem kötelező dolgozat' : 'nem kötelező gyakorlás';
  function openNode(btn, row, v) {
    const same = openPop && openPop.btn === btn;
    closePop();
    if (same) return;
    const s = row.step;
    const isNext = v.next && v.next.step.id === s.id && !!v.level;
    const chips = [];
    if (row.done) chips.push('<span class="path-pop-chip is-ok">Elvégezve</span>');
    else if (row.skipped) chips.push('<span class="path-pop-chip">Átugorva: már ismered a pinyint</span>');
    else if (isNext) chips.push('<span class="path-pop-chip">Ez a következő lépés' + (row.started ? ', folyamatban' : '') + '</span>');
    else if (row.started) chips.push('<span class="path-pop-chip">Folyamatban</span>');
    else if (row.optional) chips.push('<span class="path-pop-chip">Nem kötelező: nélküle is mehetsz tovább</span>');
    if (row.best !== null) chips.push('<span class="path-pop-chip' + (row.done ? ' is-ok' : '') + '">Legjobb köröd: ' + pctText(row.best) + '</span>');
    else if (!row.skipped) chips.push('<span class="path-pop-chip">A lépéshez ' + Math.round(Path.PASS * 100) + '% kell</span>');
    const cta = row.optional ? (isTestStep(s) ? (row.best !== null ? 'Megírom újra' : 'Megnézem') : (row.best !== null ? 'Gyakorlás újra' : 'Kezdés')) : row.done ? 'Gyakorlás újra' : row.skipped ? 'Mégis megnézem' : (row.best !== null ? 'Folytatás' : 'Kezdés');

    const pop = document.createElement('div');
    pop.className = 'path-pop';
    pop.id = 'pathPop';
    pop.innerHTML =
      '<h4 class="path-pop-title">' + esc(s.title) + '</h4>' +
      '<p class="path-pop-desc">' + esc(s.desc) + '</p>' +
      (chips.length ? '<div class="path-pop-meta">' + chips.join('') + '</div>' : '') +
      '<a class="btn btn-primary" href="' + stepHref(s) + '">' + cta + '</a>';
    const li = btn.closest('.path-node');
    li.appendChild(pop);
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', 'pathPop');
    const section = li.closest('.path-section');
    if (section) section.classList.add('has-pop');
    document.documentElement.classList.add('has-path-pop');   // a tartalomjegyzék lebegő gombja ne takarja a buborékot
    openPop = { pop: pop, btn: btn, section: section };
    // a buborék a lebegő fejléc és az alsó fül-sáv között legyen
    const r = pop.getBoundingClientRect();
    const header = document.getElementById('header');
    const tabbar = document.querySelector('.hf-tabbar');
    const topLimit = (header ? header.getBoundingClientRect().bottom : 0) + 12;
    const tb = tabbar ? tabbar.getBoundingClientRect() : null;
    const bottomLimit = (tb && tb.width > 0 ? tb.top : window.innerHeight) - 16;
    let dy = 0;
    if (r.bottom > bottomLimit) dy = r.bottom - bottomLimit;
    if (r.top - dy < topLimit) dy = r.top - topLimit;
    if (Math.abs(dy) > 2) window.scrollBy({ top: dy, behavior: 'smooth' });
  }

  function renderPath() {
    const list = document.getElementById('pathList');
    const levelEl = document.getElementById('pathLevel');
    if (!list || !Path) return;
    closePop();
    const v = Path.view();
    const byId = {};
    v.rows.forEach(r => { byId[r.step.id] = r; });

    // fejezetek; ami egyik fejezetben sincs, a végére kerül
    let units = UNITS
      ? UNITS.map(u => ({ unit: u, rows: u.steps.map(id => byId[id]).filter(Boolean) })).filter(u => u.rows.length)
      : [];
    const placed = {};
    units.forEach(u => u.rows.forEach(r => { placed[r.step.id] = true; }));
    const rest = v.rows.filter(r => !placed[r.step.id]);
    if (rest.length) units.push({ unit: { id: 'u-rest', title: UNITS ? 'További lépések' : 'Lépések', sub: '' }, rows: rest });

    // mit láttunk már késznek (az első alkalommal minden kész lépés „látott")
    let seen = null;
    try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || 'null'); } catch (e) {}
    const doneIds = v.rows.filter(r => r.done).map(r => r.step.id);
    const fresh = Array.isArray(seen) ? doneIds.filter(id => seen.indexOf(id) < 0) : [];
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(doneIds)); } catch (e) {}

    // melyik fejezet nyitott: ahol tartasz + a következő MAP_AHEAD; ha az út kész, mind csukva
    const nextId = v.next && v.level ? v.next.step.id : null;
    const nextUnit = nextId ? units.findIndex(u => u.rows.some(r => r.step.id === nextId)) : -1;
    const cur = nextUnit >= 0 ? nextUnit : (v.next ? 0 : -99);

    const g = mapGeom();
    const cy = i => i * g.row + g.top + g.disc / 2;
    let gi = 0;                                           // csomópont-sorszám az egész úton (a kanyar folytonos)
    list.innerHTML = units.map((u, ui) => {
      const uid = u.unit.id || ('u' + ui);
      // a csak nem kötelező lépésekből (dolgozat, próbavizsga) álló fejezet a saját lépéseit számolja
      const req = u.rows.filter(r => !r.skipped && !r.optional);
      const live = req.length ? req : u.rows.filter(r => r.optional);
      const done = live.filter(r => r.done).length;
      const complete = live.length > 0 && done === live.length;
      // a frissen kész lépés fejezete ezen a megnyitáson még nyitva marad (hogy látsszon az animáció)
      const hasFresh = u.rows.some(r => fresh.indexOf(r.step.id) >= 0);
      const open = (uid in mapFold) ? !!mapFold[uid] : (hasFresh || (ui >= cur && ui <= cur + MAP_AHEAD));
      const xs = u.rows.map((r, i) => WAVE[(gi + i) % WAVE.length]);
      const segs = u.rows.slice(0, -1).map((r, i) => {
        const bothDone = r.done && u.rows[i + 1].done;
        const isFresh = bothDone && (fresh.indexOf(r.step.id) >= 0 || fresh.indexOf(u.rows[i + 1].step.id) >= 0);
        const y0 = cy(i), y1 = cy(i + 1), k = g.row * 0.5;
        return '<path class="path-seg' + (bothDone ? ' is-done' : '') + (isFresh ? ' just-done' : '') + '"' +
          (isFresh ? ' pathLength="1"' : '') +
          ' d="M ' + xs[i] + ' ' + y0 + ' C ' + xs[i] + ' ' + (y0 + k) + ', ' + xs[i + 1] + ' ' + (y1 - k) + ', ' + xs[i + 1] + ' ' + y1 + '"/>';
      }).join('');
      const h = u.rows.length * g.row;
      const nodes = u.rows.map((r, i) => {
        const s = r.step;
        const isNext = v.next && v.next.step.id === s.id && !!v.level;
        const cls = (r.done ? ' is-done' : r.skipped ? ' is-skipped' : isNext ? ' is-next' : '') +
                    (r.optional ? ' is-exam' : '') + (fresh.indexOf(s.id) >= 0 ? ' just-done' : '');
        const state = r.done ? 'kész' : r.skipped ? 'átugorva' : isNext ? 'következő lépés' + (r.started ? ', folyamatban' : '') : r.started ? 'folyamatban' : r.optional ? optionalState(s) : 'még nem kezdted el';
        const n = gi + i;
        return `
          <li class="path-node${cls}" style="--x: ${xs[i]}px">
            <button class="path-node-btn" type="button" data-step="${esc(s.id)}" style="--i: ${Math.min(n, 9)}"
                    aria-expanded="false" aria-label="${esc(s.title)}, ${state}">
              <span class="path-node-disc">
                <span lang="zh-CN" aria-hidden="true">${esc(s.glyph)}</span>
                ${r.done || r.started ? '<span class="path-node-check">' + HanziFlowState.mark(r.done ? 'done' : 'part', r.best) + '</span>' : ''}
                ${isNext ? '<span class="path-node-tag' + (xs[i] > 0 ? ' is-left' : '') + '">' + (r.best !== null || v.doneCount > 0 ? 'Folytatás' : 'Kezdés') + '</span>' : ''}
              </span>
              <span class="path-node-label">${esc(s.title)}</span>
            </button>
          </li>`;
      }).join('');
      gi += u.rows.length;
      return `
        <li class="path-unit${complete ? ' is-complete' : ''}${open ? '' : ' is-folded'}" data-unit="${esc(uid)}">
          <div class="path-unit-head">
            <span class="path-unit-no">${esc(u.unit.kicker || ((ui + 1) + '. fejezet'))}</span>
            <h3 class="path-unit-title">${esc(u.unit.title)}</h3>
            ${u.unit.sub ? '<span class="path-unit-sub">' + esc(u.unit.sub) + '</span>' : ''}
            <span class="path-unit-count" aria-label="${HanziFlowState.text[HanziFlowState.ofGroup(live)]}, ${done} / ${live.length} lépés kész">${HanziFlowState.mark(HanziFlowState.ofGroup(live), live.length ? done / live.length : 0)}${live.length ? done + ' / ' + live.length : '–'}</span>
            <button class="path-unit-fold" type="button" aria-expanded="${open ? 'true' : 'false'}" aria-controls="pathMap${ui}"
                    data-title="${esc(u.unit.title)}" aria-label="${esc(u.unit.title)}: a lépések ${open ? 'elrejtése' : 'megjelenítése'}">${FOLD}</button>
          </div>
          <ol class="path-map" id="pathMap${ui}"${open ? '' : ' hidden'}>
            <svg class="path-map-line" viewBox="-180 0 360 ${h}" width="360" height="${h}" aria-hidden="true" focusable="false">${segs}</svg>
            ${nodes}
          </ol>
        </li>`;
    }).join('');

    // a fejezet fejléce az egész szélességében kapcsoló (a nyíl a billentyűzetes vezérlő)
    list.querySelectorAll('.path-unit-head').forEach(head => head.addEventListener('click', e => {
      e.stopPropagation();
      const unit = head.closest('.path-unit');
      closePop();
      foldMapUnit(unit, unit.classList.contains('is-folded'), true);
    }));
    updateFoldAll();

    list.querySelectorAll('.path-node-btn').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      const row = byId[btn.dataset.step];
      if (row) openNode(btn, row, Path.view());
    }));

    if (levelEl) {
      levelEl.innerHTML = !v.level ? '' :
        (v.level === 'zero' ? 'Nulláról indulsz: az út a kiejtéssel és a tónusokkal kezdődik.' : 'A pinyint már ismered: az út rögtön a leckékkel kezdődik.') +
        ' <button class="path-level-btn" type="button">Módosítás</button>';
      const b = levelEl.querySelector('.path-level-btn');
      if (b) b.addEventListener('click', () => { Path.setLevel(v.level === 'zero' ? 'pinyin' : 'zero'); renderAll(); });
    }

    renderToc(units, v);
  }
  // a buborék bezárása: kattintás máshová, Esc
  document.addEventListener('click', e => { if (openPop && !openPop.pop.contains(e.target)) closePop(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openPop) { const b = openPop.btn; closePop(); try { b.focus(); } catch (err) {} }
  });
  // a töréspont átlépésekor a térkép geometriája változik
  if (wide.addEventListener) wide.addEventListener('change', () => renderPath());
  // „Minden fejezet kinyitása" ↔ „Vissza a rövid nézethez" (az utóbbi törli a kézi állapotot)
  const foldAllBtn = document.getElementById('pathFoldAll');
  if (foldAllBtn) foldAllBtn.addEventListener('click', () => {
    if (foldAllBtn.dataset.mode === 'open') {
      document.querySelectorAll('#pathList .path-unit').forEach(u => { mapFold[u.dataset.unit] = true; });
    } else mapFold = {};
    saveMapFold();
    renderPath();
  });

  // ── A tanulási út tartalomjegyzéke ──
  //   Ugyanazokból a fejezetekből épül, mint a térkép (renderPath hívja). Asztali gépen
  //   (≥ 1280 px) rögzített sáv a jobb szélen, a tartalom mellé tolva; keskenyebb kijelzőn balról
  //   kihúzható fiók. Egy fejezetre vagy lépésre kattintva a térkép odagördül.
  //   A stílusa: style.css „TANULÁSI ÚT — térkép" blokk, „Tartalomjegyzék" rész.
  const TOC_KEY = 'hanziflow_toc_v1';                      // eszköz-helyi: nyitva van-e a sáv, minden fejezet nyitva van-e
  const tocEl = document.getElementById('pathToc');
  const tocBody = document.getElementById('ptocBody');
  const tocToggle = document.getElementById('ptocToggle');
  const tocScrim = document.getElementById('ptocScrim');
  const tocClose = document.getElementById('ptocClose');
  const tocAll = document.getElementById('ptocAll');
  const tocDock = window.matchMedia('(min-width: 1280px)');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const FOLD = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const tocState = { open: null, all: false };
  try { Object.assign(tocState, JSON.parse(localStorage.getItem(TOC_KEY) || '{}')); } catch (e) {}
  const tocFolded = {};                                    // fejezet → nyitva van-e (erre a munkamenetre)
  let tocOpen = false, tocActive = null, tocSpy = null, locateTimer = 0;
  const saveToc = () => { try { localStorage.setItem(TOC_KEY, JSON.stringify(tocState)); } catch (e) {} };
  const scrollMode = () => calm.matches ? 'auto' : 'smooth';

  function renderToc(units, v) {
    if (!tocEl || !tocBody) return;
    const nextId = v.next && v.level ? v.next.step.id : null;
    const prog = document.getElementById('ptocProgress');
    if (prog) prog.textContent = v.doneCount + ' / ' + v.total + ' lépés kész';

    tocBody.innerHTML = units.map((u, ui) => {
      const uid = u.unit.id || ('u' + ui);
      // a csak nem kötelező lépésekből (dolgozat, próbavizsga) álló fejezet a saját lépéseit számolja
      const req = u.rows.filter(r => !r.skipped && !r.optional);
      const live = req.length ? req : u.rows.filter(r => r.optional);
      const done = live.filter(r => r.done).length;
      const complete = live.length > 0 && done === live.length;
      const hasNext = !!nextId && u.rows.some(r => r.step.id === nextId);
      if (!(uid in tocFolded)) tocFolded[uid] = hasNext || (!nextId && ui === 0);
      const isOpen = tocState.all || tocFolded[uid];
      const steps = u.rows.map(r => {
        const s = r.step;
        const isNext = s.id === nextId;
        const cls = (r.done ? ' is-done' : r.skipped ? ' is-skipped' : isNext ? ' is-next' : '') + (r.optional ? ' is-exam' : '');
        const state = r.done ? 'kész' : r.skipped ? 'átugorva' : isNext ? 'következő lépés' + (r.started ? ', folyamatban' : '') : r.started ? 'folyamatban' : r.optional ? optionalState(s) : 'még nem kezdted el';
        return `
          <li class="ptoc-step${cls}">
            <button class="ptoc-step-btn" type="button" data-step="${esc(s.id)}" aria-label="${esc(s.title)}, ${state}">
              <span class="ptoc-glyph" lang="zh-CN" aria-hidden="true">${esc(s.glyph)}</span>
              <span class="ptoc-step-title">${esc(s.title)}</span>
              ${isNext ? '<span class="ptoc-step-here">Itt tartasz</span>' : ''}<span class="ptoc-step-mark">${HanziFlowState.mark(r.done ? 'done' : r.started ? 'part' : 'none', r.best)}</span>
            </button>
          </li>`;
      }).join('');
      return `
        <section class="ptoc-unit${complete ? ' is-complete' : ''}${isOpen ? ' is-unfolded' : ''}" data-unit="${esc(uid)}">
          <div class="ptoc-unit-row">
            <button class="ptoc-unit-btn" type="button">
              <span class="ptoc-kicker">${esc(u.unit.kicker || ((ui + 1) + '. fejezet'))}</span>
              <span class="ptoc-unit-title">${esc(u.unit.title)}</span>
              ${u.unit.sub ? '<span class="ptoc-unit-sub">' + esc(u.unit.sub) + '</span>' : ''}
            </button>
            <span class="ptoc-count" aria-label="${HanziFlowState.text[HanziFlowState.ofGroup(live)]}, ${done} / ${live.length} lépés kész">${HanziFlowState.mark(HanziFlowState.ofGroup(live), live.length ? done / live.length : 0)}${live.length ? done + ' / ' + live.length : '–'}</span>
            <button class="ptoc-fold" type="button" aria-expanded="${isOpen ? 'true' : 'false'}" aria-controls="ptocSteps${ui}"
                    aria-label="${esc(u.unit.title)}: a lépések ${isOpen ? 'elrejtése' : 'megjelenítése'}">${FOLD}</button>
          </div>
          <ol class="ptoc-steps" id="ptocSteps${ui}"${isOpen ? '' : ' hidden'}>${steps}</ol>
        </section>`;
    }).join('');

    if (tocAll) {
      tocAll.textContent = tocState.all ? 'Mindet becsuk' : 'Mindet kinyit';
      tocAll.setAttribute('aria-pressed', tocState.all ? 'true' : 'false');
    }
    const keep = tocActive; tocActive = null;
    watchUnits();
    if (keep) markTocActive(keep);
    else if (tocOpen) {                                    // induláskor a sáv ott álljon, ahol tartasz
      const here = tocBody.querySelector('.ptoc-step.is-next');
      if (here) revealInToc(here.closest('.ptoc-unit'));
    }
  }

  // Egy fejezet lépéseinek kinyitása / becsukása a sávban
  function foldTocUnit(sec, open) {
    if (!sec) return;
    tocFolded[sec.dataset.unit] = open;
    sec.classList.toggle('is-unfolded', open);
    const list = sec.querySelector('.ptoc-steps');
    const fold = sec.querySelector('.ptoc-fold');
    if (list) list.hidden = !open;
    if (fold) {
      fold.setAttribute('aria-expanded', open ? 'true' : 'false');
      fold.setAttribute('aria-label', fold.getAttribute('aria-label').replace(open ? 'megjelenítése' : 'elrejtése', open ? 'elrejtése' : 'megjelenítése'));
    }
  }

  // Az a fejezet, amelyik éppen a képernyő felső sávjában van (görgetés-követés)
  function watchUnits() {
    if (tocSpy) { tocSpy.disconnect(); tocSpy = null; }
    if (!tocBody || !('IntersectionObserver' in window)) return;
    const els = Array.prototype.slice.call(document.querySelectorAll('#pathList .path-unit'));
    const header = document.getElementById('header');
    const cut = Math.round((header ? header.getBoundingClientRect().bottom : 0) + 16);
    const inView = new Set();
    tocSpy = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) inView.add(en.target); else inView.delete(en.target); });
      const first = els.find(el => inView.has(el));
      markTocActive(first ? first.dataset.unit : null);
    }, { rootMargin: '-' + cut + 'px 0px -55% 0px', threshold: 0 });
    els.forEach(el => tocSpy.observe(el));
  }

  function markTocActive(uid) {
    if (uid === tocActive || !tocBody) return;
    tocActive = uid;
    tocBody.querySelectorAll('.ptoc-unit.is-active').forEach(s => {
      s.classList.remove('is-active');
      const b = s.querySelector('.ptoc-unit-btn'); if (b) b.removeAttribute('aria-current');
    });
    if (!uid) return;
    const sec = tocBody.querySelector('.ptoc-unit[data-unit="' + uid + '"]');
    if (!sec) return;
    sec.classList.add('is-active');
    const b = sec.querySelector('.ptoc-unit-btn'); if (b) b.setAttribute('aria-current', 'true');
    if (tocOpen) revealInToc(sec);
  }

  // a sáv saját görgetése: az aktív fejezet maradjon látható (az oldal nem mozdul)
  function revealInToc(sec) {
    const b = tocBody.getBoundingClientRect();
    // ha a fejezet a lépéseivel együtt kifér, az egész látsszon; különben legalább a címsora
    const whole = sec.getBoundingClientRect();
    const r = whole.height <= b.height - 12 ? whole : (sec.querySelector('.ptoc-unit-row') || sec).getBoundingClientRect();
    if (r.top < b.top + 6) tocBody.scrollTop += r.top - b.top - 6;
    else if (r.bottom > b.bottom - 6) tocBody.scrollTop += r.bottom - b.bottom + 6;
  }

  function setTocOpen(open, focus) {
    if (!tocEl) return;
    tocOpen = open;
    const dock = tocDock.matches;
    tocEl.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('toc-docked', open && dock);
    if (tocScrim) tocScrim.classList.toggle('is-open', open && !dock);
    if (tocToggle) {
      tocToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      tocToggle.classList.toggle('is-away', open);
    }
    if (dock) { tocState.open = open; saveToc(); }       // a fiók (telefon) mindig csukva indul
    if (open) {
      const sec = tocActive && tocBody.querySelector('.ptoc-unit[data-unit="' + tocActive + '"]');
      const here = sec || tocBody.querySelector('.ptoc-step.is-next');
      if (here) revealInToc(here.closest('.ptoc-unit') || here);
      if (focus && tocClose) tocClose.focus();
    } else if (focus && tocToggle) tocToggle.focus();
  }

  // A térkép odagördül: a fejezet címe a lebegő fejléc alá, a lépés a képernyő közepére
  function locate(el) {
    if (!el) return;
    document.querySelectorAll('.is-located').forEach(x => x.classList.remove('is-located'));
    el.classList.add('is-located');
    clearTimeout(locateTimer);
    locateTimer = setTimeout(() => el.classList.remove('is-located'), 2400);
  }
  function goToUnit(uid) {
    const unit = document.querySelector('#pathList .path-unit[data-unit="' + uid + '"]');
    if (!unit) return;
    closePop();
    if (!tocDock.matches) setTocOpen(false);
    if (unit.classList.contains('is-folded')) foldMapUnit(unit, true, true);   // a csukott fejezet kinyílik
    const header = document.getElementById('header');
    const y = unit.getBoundingClientRect().top + window.scrollY - (header ? header.getBoundingClientRect().bottom : 0) - 4;
    window.scrollTo({ top: Math.max(0, y), behavior: scrollMode() });
    locate(unit);
  }
  function goToStep(id) {
    const btn = document.querySelector('#pathList .path-node-btn[data-step="' + id + '"]');
    if (!btn) return;
    closePop();
    if (!tocDock.matches) setTocOpen(false);
    const node = btn.closest('.path-node');
    const unit = node.closest('.path-unit');
    if (unit && unit.classList.contains('is-folded')) foldMapUnit(unit, true, true);
    node.scrollIntoView({ behavior: scrollMode(), block: 'center' });
    locate(node);
    try { btn.focus({ preventScroll: true }); } catch (e) {}
  }

  if (tocEl && tocBody) {
    tocBody.addEventListener('click', e => {
      const fold = e.target.closest('.ptoc-fold');
      if (fold) {
        const sec = fold.closest('.ptoc-unit'), open = !sec.classList.contains('is-unfolded');
        foldTocUnit(sec, open);
        if (open) revealInToc(sec);
        return;
      }
      const unitBtn = e.target.closest('.ptoc-unit-btn');
      if (unitBtn) {
        const sec = unitBtn.closest('.ptoc-unit');
        foldTocUnit(sec, true);
        if (tocDock.matches) revealInToc(sec);
        goToUnit(sec.dataset.unit);
        return;
      }
      const stepBtn = e.target.closest('.ptoc-step-btn');
      if (stepBtn) goToStep(stepBtn.dataset.step);
    });
    if (tocToggle) tocToggle.addEventListener('click', () => setTocOpen(true, true));
    if (tocClose) tocClose.addEventListener('click', () => setTocOpen(false, true));
    if (tocScrim) tocScrim.addEventListener('click', () => setTocOpen(false));
    if (tocAll) tocAll.addEventListener('click', () => {
      tocState.all = !tocState.all; saveToc();
      if (!tocState.all) Object.keys(tocFolded).forEach(k => { tocFolded[k] = false; });   // becsukáskor csak az marad nyitva, ahol tartasz
      const next = tocBody.querySelector('.ptoc-step.is-next');
      tocBody.querySelectorAll('.ptoc-unit').forEach(sec => foldTocUnit(sec, tocState.all || (!!next && sec.contains(next))));
      tocAll.textContent = tocState.all ? 'Mindet becsuk' : 'Mindet kinyit';
      tocAll.setAttribute('aria-pressed', tocState.all ? 'true' : 'false');
      const sec = tocActive && tocBody.querySelector('.ptoc-unit[data-unit="' + tocActive + '"]');
      if (sec) revealInToc(sec);
    });
    // fiók-módban: Esc bezár, a Tab a fiókon belül marad
    document.addEventListener('keydown', e => {
      if (!tocOpen || tocDock.matches) return;
      if (e.key === 'Escape') { setTocOpen(false, true); return; }
      if (e.key !== 'Tab') return;
      const items = Array.prototype.filter.call(tocEl.querySelectorAll('button'), b => b.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    // a töréspont átlépésekor: asztali gépen a mentett állapot, fiók-módban csukva
    const syncTocMode = () => setTocOpen(tocDock.matches ? tocState.open !== false : false);
    if (tocDock.addEventListener) tocDock.addEventListener('change', syncTocMode);
    syncTocMode();
  }

  function renderAll() { renderHomeTop(); renderPath(); }
  renderAll();

  // Fiók-blokk: bejelentkezve nincs rá szükség
  const account = document.getElementById('homeAccount');
  const hideAccount = user => { if (account) account.classList.toggle('hidden', !!user); };
  if (window.HanziFlowAuth) {
    try { hideAccount(HanziFlowAuth.getCachedUser && HanziFlowAuth.getCachedUser()); } catch (e) {}
    try { HanziFlowAuth.onChange && HanziFlowAuth.onChange(hideAccount); } catch (e) {}
  }

  // Oldalon belüli horgonyok: finom görgetés a lebegő fejléc alá
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const header = document.getElementById('header');
      const top = target.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0) - 24;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      try { history.replaceState(null, '', anchor.getAttribute('href')); } catch (err) {}
    });
  });
  // „Ahol tartok": a térkép a következő lépéshez gördül (gombról, vagy érkezéskor a #itt horgonnyal)
  const hereBtn = document.getElementById('pathHere');
  const goHere = smooth => {
    const node = document.querySelector('.path-node.is-next');
    if (!node) return;
    const unit = node.closest('.path-unit');
    if (unit && unit.classList.contains('is-folded')) foldMapUnit(unit, true, true);
    node.scrollIntoView({ behavior: smooth ? scrollMode() : 'auto', block: 'center' });
  };
  if (hereBtn) {
    hereBtn.hidden = !document.querySelector('.path-node.is-next');
    hereBtn.addEventListener('click', () => goHere(true));
  }
  if (window.location.hash === '#itt') requestAnimationFrame(() => goHere(false));
}


/* ====================================================
   5. AUTH PAGES (login.html + register.html) ──────
   ==================================================== */

function initAuthPages() {

  // Password visibility toggle
  const togglePw = document.getElementById('togglePw');
  const pwInput  = document.getElementById('password');
  const eyeIcon  = document.getElementById('eyeIcon');

  const eyeOpen   = `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>`;
  const eyeClosed = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`;

  if (togglePw && pwInput && eyeIcon) {
    togglePw.addEventListener('click', () => {
      const isPassword = pwInput.type === 'password';
      pwInput.type = isPassword ? 'text' : 'password';
      eyeIcon.innerHTML = isPassword ? eyeClosed : eyeOpen;
      togglePw.setAttribute('aria-pressed', isPassword);
    });
  }

  // Password strength (register only)
  const pwStrength = document.getElementById('pwStrength');
  const bars       = [
    document.getElementById('bar1'),
    document.getElementById('bar2'),
    document.getElementById('bar3'),
    document.getElementById('bar4'),
  ];
  const pwLabel = document.getElementById('pwLabel');

  function getStrength(pw) {
    let score = 0;
    if (pw.length >= 8)  score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return Math.min(4, score);
  }
  const strengthLabels  = ['Gyenge', 'Közepes', 'Erős', 'Nagyon erős'];
  const strengthClasses = ['weak', 'fair', 'good', 'strong'];

  if (pwInput && pwStrength && bars.length && bars[0]) {
    pwInput.addEventListener('input', () => {
      const val = pwInput.value;
      if (!val) {
        bars.forEach(b => { b.className = 'pw-bar'; });
        if (pwLabel) pwLabel.textContent = 'Jelszó erőssége';
        return;
      }
      const score = getStrength(val);
      bars.forEach((b, i) => {
        b.className = 'pw-bar' + (i < score ? ' ' + strengthClasses[score - 1] : '');
      });
      if (pwLabel) pwLabel.textContent = strengthLabels[score - 1] || 'Túl rövid';
    });
  }

  // Password confirm check (register only)
  const pwConfirm  = document.getElementById('passwordConfirm');
  const pwMatchErr = document.getElementById('pwMatchError');

  if (pwConfirm && pwMatchErr) {
    pwConfirm.addEventListener('input', () => {
      if (pwInput && pwConfirm.value && pwConfirm.value !== pwInput.value) {
        pwMatchErr.classList.remove('hidden');
        pwConfirm.classList.add('error');
      } else {
        pwMatchErr.classList.add('hidden');
        pwConfirm.classList.remove('error');
      }
    });
  }

  function shakeForm() {
    const card = document.querySelector('.auth-card');
    if (!card) return;
    card.classList.add('shake');
    setTimeout(() => card.classList.remove('shake'), 500);
  }

  // ── V16: Firebase auth integráció ────────────────────
  const AUTH = window.HanziFlowAuth;

  // Univerzális hiba-megjelenítő az auth-kártyán
  function showAuthError(msg) {
    let box = document.getElementById('authErrorBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'authErrorBox';
      box.className = 'auth-error-box';
      box.setAttribute('role', 'alert');
    }
    const form = [...document.querySelectorAll('.auth-form')].find(f => f.offsetParent);   // a látható űrlap elejére
    if (form && box.parentNode !== form) form.insertBefore(box, form.firstChild);
    box.textContent = msg;
    box.classList.add('visible');
    shakeForm();
  }
  function clearAuthError() {
    const box = document.getElementById('authErrorBox');
    if (box) box.classList.remove('visible');
  }
  const OFF = 'A bejelentkezés most nem érhető el. Ellenőrizd az internetkapcsolatot, és pár másodperc múlva próbáld újra.';
  const EMPTY = 'Add meg az e-mail-címedet és a jelszavadat.';
  // Sikeres belépés/regisztráció után — vissza az indexre
  function redirectAfterAuth() {
    window.location.href = '../index.html';
  }

  // Login gomb — valós Firebase
  const loginBtn    = document.getElementById('loginBtn');
  const loginLoader = document.getElementById('loginLoader');
  if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
      clearAuthError();
      const email = document.getElementById('email')?.value?.trim();
      const pw    = document.getElementById('password')?.value;
      if (!email || !pw) { showAuthError(EMPTY); return; }
      if (!AUTH || !AUTH.isEnabled()) {
        showAuthError(OFF);
        return;
      }
      const btnText = loginBtn.querySelector('.btn-text');
      const orig = btnText ? btnText.textContent : '';
      if (btnText) btnText.textContent = 'Bejelentkezés…';
      if (loginLoader) loginLoader.classList.remove('hidden');
      loginBtn.disabled = true; loginBtn.style.opacity = '0.8';
      try {
        await AUTH.login(email, pw);
        redirectAfterAuth();
      } catch (err) {
        showAuthError(AUTH.humanError(err));
      } finally {
        if (btnText) btnText.textContent = orig || 'Bejelentkezés';
        if (loginLoader) loginLoader.classList.add('hidden');
        loginBtn.disabled = false; loginBtn.style.opacity = '';
      }
    });
  }

  // Register gomb — valós Firebase
  const registerBtn    = document.getElementById('registerBtn');
  const registerLoader = document.getElementById('registerLoader');
  if (registerBtn) {
    registerBtn.addEventListener('click', async () => {
      clearAuthError();
      const terms = document.getElementById('terms');
      if (terms && !terms.checked) {
        terms.closest('.form-check')?.classList.add('shake');
        setTimeout(() => terms.closest('.form-check')?.classList.remove('shake'), 500);
        showAuthError('A regisztrációhoz el kell fogadnod a feltételeket.');
        return;
      }
      const email = document.getElementById('email')?.value?.trim();
      const pw  = document.getElementById('password')?.value;
      const pc  = document.getElementById('passwordConfirm')?.value;
      const fname = document.getElementById('firstname')?.value?.trim() || '';
      const lname = document.getElementById('lastname')?.value?.trim() || '';
      if (!email || !pw) { showAuthError(EMPTY); return; }
      if (pw && pc && pw !== pc) {
        if (pwMatchErr) pwMatchErr.classList.remove('hidden');
        return;
      }
      if (!AUTH || !AUTH.isEnabled()) {
        showAuthError(OFF);
        return;
      }
      const btnText = registerBtn.querySelector('.btn-text');
      const orig = btnText ? btnText.textContent : '';
      if (btnText) btnText.textContent = 'Regisztráció…';
      if (registerLoader) registerLoader.classList.remove('hidden');
      registerBtn.disabled = true; registerBtn.style.opacity = '0.8';
      try {
        const displayName = (fname + ' ' + lname).trim() || email.split('@')[0];
        await AUTH.register(email, pw, displayName);
        redirectAfterAuth();
      } catch (err) {
        showAuthError(AUTH.humanError(err));
      } finally {
        if (btnText) btnText.textContent = orig || 'Regisztráció';
        if (registerLoader) registerLoader.classList.add('hidden');
        registerBtn.disabled = false; registerBtn.style.opacity = '';
      }
    });
  }

  // Google gomb — valós Firebase popup
  document.querySelectorAll('#googleBtn').forEach(btn => {
    btn.addEventListener('click', async () => {
      clearAuthError();
      if (!AUTH || !AUTH.isEnabled()) {
        showAuthError(OFF);
        return;
      }
      btn.disabled = true; btn.style.opacity = '0.8';
      try {
        await AUTH.loginGoogle();
        redirectAfterAuth();
      } catch (err) {
        showAuthError(AUTH.humanError(err));
      } finally {
        btn.disabled = false; btn.style.opacity = '';
      }
    });
  });

  // Jelszó-visszaállítás (login.html)
  const resetView = document.getElementById('resetView');
  if (resetView) {
    const $ = id => document.getElementById(id), form = $('resetForm'), sent = $('resetSent'), field = $('resetEmail'), btn = $('resetBtn');
    const show = on => {
      clearAuthError();
      $('loginView').hidden = on; resetView.hidden = !on; form.hidden = false; sent.hidden = true;
      const from = $(on ? 'email' : 'resetEmail'), to = $(on ? 'resetEmail' : 'email');
      if (from.value.trim()) to.value = from.value.trim();
      to.focus();
    };
    $('forgotBtn').addEventListener('click', () => show(true));
    $('resetBack').addEventListener('click', () => show(false));
    btn.addEventListener('click', async () => {
      clearAuthError();
      const email = field.value.trim();
      if (!email) { showAuthError('Add meg az e-mail-címedet.'); return; }
      if (!field.checkValidity()) { showAuthError('Érvénytelen e-mail-cím.'); return; }
      if (!AUTH || !AUTH.isEnabled()) { showAuthError(OFF); return; }
      const text = btn.querySelector('.btn-text');
      text.textContent = 'Küldés…'; $('resetLoader').classList.remove('hidden'); btn.disabled = true;
      try {
        await AUTH.resetPassword(email);
        sent.innerHTML = '<p>Ha ehhez a címhez tartozik fiók, pár percen belül megérkezik a levél: <strong></strong></p><p>Nem jött meg? Nézd meg a levélszemét mappát, és ellenőrizd a címet.</p>';
        sent.querySelector('strong').textContent = email;
        form.hidden = true; sent.hidden = false; sent.focus();
      } catch (err) {
        const known = { 'auth/invalid-email': 'Érvénytelen e-mail-cím.', 'auth/network-request-failed': 'Nincs kapcsolat. Ellenőrizd az internetet, és próbáld újra.', 'auth/too-many-requests': 'Túl sok próbálkozás. Várj néhány percet, és próbáld újra.' };
        showAuthError(known[err && err.code] || 'A levelet most nem sikerült elküldeni. Próbáld újra később.');
      } finally { text.textContent = 'Levél küldése'; $('resetLoader').classList.add('hidden'); btn.disabled = false; }
    });
  }

  // Már bejelentkezve: űrlap helyett a fiók adatai. Folyamatban lévő belépésnél nem vált, mert az oldal úgyis a kezdőlapra megy.
  const card = document.querySelector('.auth-card');
  function account(user) {
    card.querySelector('.auth-account')?.remove();
    card.classList.toggle('is-signed', !!user);
    if (!user) return;
    const el = document.createElement('div');
    el.className = 'auth-account';
    el.innerHTML = '<h1>Be vagy jelentkezve</h1><p><strong></strong><span></span></p><a class="btn btn-primary" href="../index.html">Tovább a kezdőlapra</a><button class="btn btn-outline" type="button">Kijelentkezés</button>';
    el.querySelector('strong').textContent = user.displayName || '';
    el.querySelector('span').textContent = user.email || '';
    el.querySelector('button').addEventListener('click', async () => { try { await AUTH.logout(); } catch (e) {} });
    card.appendChild(el);
  }
  const busy = () => [...document.querySelectorAll('#loginBtn, #registerBtn, #googleBtn')].some(b => b.disabled);
  if (AUTH) {
    account(AUTH.getCachedUser());
    AUTH.onChange(user => { if (!busy()) account(user); });
  }
}


/* ====================================================
   9b. STATISZTIKA (pages/stats.html)
   ----------------------------------------------------
   Elv (user-döntés, 2026-12-23): csak ténylegesen mentett eredmény jelenik meg. Nincs összevont pontszám, és a leckekérdések,
   a szókincs, a gyakorló modulok és a vizsgák eredménye sehol nem adódik össze: a szókincsnél a tanuló maga ítél, a leckében az app.
   Együtt csak a gyakorlás ténye számolódik (sorozat, naptár, kör, kérdés, idő).
   Források: HanziFlowStats (köreid naplója) · HanziFlowPath (elvégzett leckék) · HanziFlowSRS (leckekérdések ismétlése) ·
             HanziFlowVocab (szókincs) · a modulok profiljai (PROFILE_CONFIG).
   Az oldal csak olvas: tárolóba egyedül az „Előzmények törlése" ír.
   ==================================================== */
function initStatsPage() {
  const esc = HanziFlowZh.esc;
  const el = document.getElementById('statsContent');
  const DAY_MS = 86400000, LOG_MAX = 1000, PAGE = 50, CHART_DAYS = 60;

  const MODULES = {
    lesson: ['Leckék', 'path.html'], vocab: ['Szókincs', 'vocab.html'], tones: ['Tónus-tréner', 'tones.html'], pinyin: ['Pinyin-tábla', 'pinyin.html'],
    measure: ['Mérőszavak', 'measure.html'], sentence: ['Mondat-Mester', 'sentence.html'], numbers: ['Dátum, idő, pénz', 'numbers.html'],
    tests: ['Dolgozatok', 'tests.html'], exam: ['Próbavizsgák', 'exam.html']
  };
  const name = m => MODULES[m] ? MODULES[m][0] : String(m);
  const MODES = {
    hear: 'Hallás után', see: 'Jelölés', pairs: 'Szópárok', match: 'Párosító',
    write: 'Beírás', dictate: 'Diktálás', pick: 'Párosítás', sentence: 'Mondatban', count: 'Számolás',
    build: 'Sorba rakás', fill: 'Szócskák', say: 'Kimondás', hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6',
    check: 'Ellenőrzés', listen: 'Hallás utáni kör', read: 'Olvasás', review: 'Ismétlés', retry: 'Hibák újra', quick: 'Gyors kérdések',
    zh: 'Írásjegy → jelentés', hu: 'Jelentés → írásjegy', audio: 'Hang → jelentés'
  };
  // Az eredmények négy külön csoportja: ezek között semmilyen arány nem átlagolódik.
  const GROUPS = [
    { id: 'lesson', name: 'Leckekérdések', mods: ['lesson'] },
    { id: 'vocab', name: 'Szókincs', mods: ['vocab'] },
    { id: 'drill', name: 'Gyakorló modulok', mods: ['tones', 'pinyin', 'measure', 'sentence', 'numbers'] },
    { id: 'exams', name: 'Vizsgák', mods: ['tests', 'exam'] }
  ];
  // A szókincsnél a tanuló mondja meg, tudta-e; a többiben az app ellenőrzi a választ.
  const okWord = m => m === 'vocab' ? 'tudtad' : 'helyes';
  const PROFILE_CONFIG = {
    tones: ['hanziflow_tones_profile_v1', 'toneStats', 'Tónusonként'], measure: ['hanziflow_measure_profile_v1', 'mwStats', 'Mérőszavanként'],
    sentence: ['hanziflow_sentence_profile_v1', 'ruleStats', 'Szabályonként'], numbers: ['hanziflow_numbers_profile_v1', 'topicStats', 'Témánként'],
    exam: ['hanziflow_exam_profile_v1', 'sectionStats', 'Részenként'], tests: ['hanziflow_tests_profile_v1', 'partStats', 'Részenként']
  };
  const EXAM_MAX = { hsk1: 200, hsk2: 200, hsk3: 300, hsk4: 300, hsk5: 300, hsk6: 300 };   // részenként 100 pont (js/data/exam.js; teszt figyeli)
  const ERROR_LABELS = {
    wrong_form: 'Rossz alak', wrong_choice: 'Rossz válasz', wrong_reading: 'Rossz olvasat',
    wrong_type: 'Rossz típus', wrong_category: 'Rossz kategória', wrong_order: 'Rossz sorrend',
    wrong_pattern: 'Másik minta', wrong_particle: 'Rossz partikula', wrong: 'Rossz válasz',
    empty: 'Üres válasz', dont_know: 'Nem tudtam', typo: 'Elgépelés', timeout: 'Lejárt az idő',
    partial_match: 'Részben jó', far: 'Messze járt', near: 'Közel járt', close: 'Majdnem jó',
    wrong_tone: 'Rossz tónus', tone_pair: 'Tónus-pár',
    wrong_mw: 'Rossz mérőszó', mw_missing: 'Hiányzó mérőszó', mw_er: '二 a 两 helyett',
    value: 'Más érték', num_zero: 'Hiányzó 零', num_digits: 'Számjegyenként olvasva', num_form: '一十 a 十 helyett',
    liang_er: '二 a 两 helyett', month_liang: '两月 a 二月 helyett', week_liang: '星期两', sunday: '星期七',
    year_digits: 'Évszám mennyiségként', ban: 'A 半 helye („fél négy")', period: 'Napszak', unit: '块 / 毛 csere', ke: '刻', cha: '差'
  };

  const TABS = [['overview', 'Áttekintés'], ['modules', 'Modulok'], ['analytics', 'Elemzés'], ['history', 'Előzmények']];
  const view = { tab: 'overview', module: null, group: null, shown: PAGE };

  /* ── Formázók ── */
  const pad = n => String(n).padStart(2, '0');
  const pct = (c, q) => q ? Math.round(c / q * 100) : 0;
  const zh = s => esc(s).replace(/[\u3400-\u9fff]+/g, m => '<span lang="zh-CN">' + m + '</span>');
  const errorLabel = code => ERROR_LABELS[code] || String(code || '').replace(/[_-]/g, ' ');
  const MONTHS = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'];
  const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const startOfDay = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const shortDay = ts => { const d = new Date(ts); return MONTHS[d.getMonth()] + ' ' + d.getDate() + '.'; };
  const fullDay = ts => new Date(ts).getFullYear() + '. ' + shortDay(ts);
  const clock = ts => { const d = new Date(ts); return d.getHours() + ':' + pad(d.getMinutes()); };
  function time(ms) {
    const s = Math.round((ms || 0) / 1000), m = Math.round(s / 60);
    return s < 60 ? s + ' mp' : m < 60 ? m + ' perc' : Math.floor(m / 60) + ' óra' + (m % 60 ? ' ' + m % 60 + ' perc' : '');
  }
  const readJson = key => { try { return JSON.parse(localStorage.getItem(key) || 'null') || null; } catch (e) { return null; } };

  /* ── Mentett adatok ── */
  const sessions = () => HanziFlowStats.getSessions().filter(s => s && s.ts);
  const of = mods => sessions().filter(s => mods.includes(s.module));
  function total(list) {
    const t = { rounds: list.length, partial: 0, q: 0, c: 0, ms: 0 };
    list.forEach(s => { t.q += s.questionCount || 0; t.c += s.correctCount || 0; t.ms += s.durationMs || 0; if (s.partial) t.partial++; });
    return t;
  }
  function byKey(list, key) {
    const out = {};
    list.forEach(s => { const k = key(s); (out[k] = out[k] || []).push(s); });
    return out;
  }
  function parts(module) {
    const cfg = PROFILE_CONFIG[module], p = cfg && readJson(cfg[0]), obj = p && p[cfg[1]];
    return Object.keys(obj || {}).map(k => ({ label: k.charAt(0).toUpperCase() + k.slice(1), q: (obj[k] || {}).attempts || 0, c: (obj[k] || {}).correct || 0 }))
      .filter(r => r.q).sort((a, b) => a.c / a.q - b.c / b.q || b.q - a.q);
  }
  // elvégzett leckék szintenként: a tanulási úton mentett jelölések (az átugrott előkészítő nem számít elvégzettnek)
  function lessonLevels() {
    const done = {};
    HanziFlowPath.view().rows.forEach(r => { const m = /^l(\d+)-lesson$/.exec(r.step.id); if (m && r.done) done[m[1]] = true; });
    return HANZIFLOW_LEVEL_WORDS.map(l => ({ name: l.name, all: l.words.length, done: l.words.filter((n, i) => done[l.from + i]).length }));
  }
  const vocab = () => HanziFlowVocab.summary(HANZIFLOW_LEVEL_WORDS);
  function vocabCounts(s) {
    const t = { known: 0, learn: 0, hard: 0, open: 0 };
    s.levels.forEach(l => Object.keys(t).forEach(k => { t[k] += l[k]; }));
    return t;
  }
  // megírt dolgozatok és próbavizsgák, a mentett jegyekkel és pontokkal; a címük a tanulási útból jön
  function papers() {
    const title = id => ((HANZIFLOW_PATH.find(s => s.id === id) || {}).title || '').replace(/^(Dolgozat|Próbavizsga): /, '');
    const t = (readJson(PROFILE_CONFIG.tests[0]) || {}).tests || {}, e = readJson(PROFILE_CONFIG.exam[0]) || {}, order = HANZIFLOW_PATH.map(s => s.id);
    return {
      tests: Object.keys(t).filter(id => t[id] && t[id].attempts).sort((a, b) => order.indexOf('test-' + a) - order.indexOf('test-' + b))
        .map(id => ({ title: title('test-' + id) || id, mark: t[id].grade, sub: 'legjobb: ' + t[id].best + '% · ' + t[id].attempts + ' megírás' })),
      exams: Object.keys(e.exams || {}).filter(id => e.exams[id]).sort()
        .map(id => ({ title: MODES[id] || id, points: (e.best || {})[id] || 0, max: EXAM_MAX[id], n: e.exams[id] }))
    };
  }

  /* ── Közös elemek ── */
  const bar = (part, all, cls) => `<span class="st-bar" aria-hidden="true"><span${cls ? ' class="' + cls + '"' : ''} style="width: ${all ? (part / all * 100).toFixed(2) : 0}%"></span></span>`;
  const card = (title, body, cls) => `<section class="st-card${cls ? ' ' + cls : ''}">${title ? `<h2 class="st-card-title">${title}</h2>` : ''}${body}</section>`;
  const empty = (title, text) => `<section class="st-card st-empty"><h2 class="st-card-title">${title}</h2><p class="st-note">${text}</p><a class="btn btn-primary" href="path.html#itt">Tanulási út megnyitása</a></section>`;
  const nums = list => `<dl class="st-nums">${list.map(x => `<div><dt>${x[1]}</dt><dd>${x[0]}</dd></div>`).join('')}</dl>`;
  const LEGEND = [['known', 'Tudom'], ['learn', 'Tanulom'], ['hard', 'Nehéz'], ['open', 'Leckéből ismert']];
  const logNote = () => sessions().length >= LOG_MAX ? `<p class="st-note">A napló a legutóbbi ${LOG_MAX} kört őrzi: az ennél régebbi körök itt már nem számítanak.</p>` : '';

  /* ── Áttekintés ── */
  const ICON = (d => ({
    flame: d('<path d="M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .3 1.5 1 2.3 2 2.5C11.5 9 10.5 6 12 3z"/>'),
    next: d('<path d="m9 6 6 6-6 6"/>'), back: d('<path d="m15 18-6-6 6-6"/>')
  }))(p => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>');

  function heroHtml() {
    const today = HanziFlowStats.getToday(), s = HanziFlowStats.getStreak();
    return `
      <section class="st-hero" aria-label="Sorozat és a mai nap">
        <div class="st-streak">
          <span class="st-streak-flame${s.current ? ' is-lit' : ''}">${ICON.flame}</span>
          <div class="st-streak-text"><span class="st-streak-num">${s.current}</span><span class="st-streak-label">napos sorozat</span></div>
          ${s.longest > s.current ? `<span class="st-streak-best">leghosszabb: ${s.longest} nap</span>` : ''}
        </div>
        <dl class="st-vitals">
          <div class="st-vital"><dd>${today.rounds}</dd><dt>mai kör</dt></div>
          <div class="st-vital"><dd>${today.questions}</dd><dt>mai kérdés</dt></div>
          <div class="st-vital"><dd>${today.rounds ? time(today.durationMs) : '–'}</dd><dt>mai idő</dt></div>
        </dl>
      </section>`;
  }

  function progressHtml() {
    const levels = lessonLevels(), done = levels.reduce((a, l) => a + l.done, 0), srs = HanziFlowSRS.dueInfo('lesson:'), v = vocab(), t = vocabCounts(v), p = papers();
    const met = t.known + t.learn + t.hard;
    return `<div class="st-pair">
      ${card('Elvégzett leckék', `<ul class="st-rows">${levels.map(l => `<li><span class="st-row-top"><strong>${l.name}</strong><span>${l.done} / ${l.all}</span></span>${bar(l.done, l.all, l.done === l.all ? 'is-ok' : '')}</li>`).join('')}</ul>
        <p class="st-note">${done ? `Összesen ${done} lecke. A HSK 1 az előkészítő leckét is tartalmazza.` : 'Még nincs elvégzett leckéd.'}</p>`)}
      ${card('Dolgozatok és próbavizsgák', p.tests.length || p.exams.length ? `<ul class="st-rows is-lined">
          ${p.tests.map(x => `<li class="st-paper"><span><strong>${zh(x.title)}</strong><span class="st-sub">${x.sub}</span></span><span class="st-mark" aria-label="jegy: ${x.mark}">${x.mark}</span></li>`).join('')}
          ${p.exams.map(x => `<li class="st-paper"><span><strong>Próbavizsga: ${esc(x.title)}</strong><span class="st-sub">${x.n} megírás</span></span><span class="st-points" aria-label="legjobb eredmény">${x.points}${x.max ? `<small> / ${x.max} pont</small>` : '<small> pont</small>'}</span></li>`).join('')}
        </ul><p class="st-note">A legjobb eredményeid. A félbehagyott dolgozat nem kap jegyet.</p>`
        : '<p class="st-note">Még nem írtál dolgozatot vagy próbavizsgát.</p><a class="btn btn-outline" href="tests.html">Dolgozatok megnyitása</a>')}
    </div>
    <div class="st-pair">
      ${card('Leckekérdések ismétlése', srs.total ? `${nums([[srs.due, 'most esedékes'], [srs.total, 'kérdés az ismétlésben']])}
        <p class="st-note">Azok a kérdések, amelyekre a leckékben és a dolgozatokban már válaszoltál.</p><a class="btn btn-outline" href="lesson.html?review=1">Leckeismétlés</a>`
        : '<p class="st-note">Az első elvégzett kérdéssor után innen látod, mi vár ismétlésre.</p>')}
      ${card('Szókincs', met + t.open ? `${nums([[v.due, 'ismétlés ma'], [met, 'szót vettél már sorra']])}
        <ul class="st-states">${LEGEND.map(([k, n]) => `<li class="is-${k}"><span>${n}</span><strong>${t[k]}</strong></li>`).join('')}</ul>
        <p class="st-note">Külön számoljuk a leckekérdésektől. Szó: egy tanulható jelentés vagy olvasat.</p><a class="btn btn-outline" href="vocab.html">Szókincs megnyitása</a>`
        : '<p class="st-note">Az első elvégzett lecke szavai után innen látod, hol tartasz.</p>')}
    </div>`;
  }

  // Az elmúlt egy év, hetenként egy oszlop (hétfőtől). A szín a napi kérdésszám a legaktívabb naphoz mérve.
  function heatmapHtml() {
    const map = {};
    let max = 1;
    HanziFlowStats.getDailyAggregates().forEach(d => { map[d.date] = d; if (d.questions > max) max = d.questions; });
    const now = startOfDay(Date.now()), WEEKS = 53, start = new Date(now);
    start.setDate(start.getDate() - (start.getDay() + 6) % 7 - (WEEKS - 1) * 7);
    const months = [];
    let cells = '', q = 0, days = 0, last = -1;
    for (let i = 0; i < WEEKS * 7; i++) {
      const dt = new Date(start); dt.setDate(start.getDate() + i);      // naptári lépés: az óraátállítás nem tolja el
      const ts = dt.getTime(), d = map[dayKey(ts)], n = d ? d.questions : 0;
      if (n && ts <= now) { q += n; days++; }
      const level = n ? Math.min(4, Math.floor(n / max * 4) + 1) : 0;
      const tip = ts > now ? '' : fullDay(ts) + ': ' + (d ? d.sessions + ' kör, ' + n + ' kérdés, ' + time(d.durationMs) : 'nem gyakoroltál');
      cells += `<i class="hm-c hm-l${level}${ts > now ? ' hm-future' : ''}${ts === now ? ' hm-today' : ''}"${tip ? ` data-tip="${tip}" title="${tip}"` : ''}></i>`;
      if (i % 7 === 0 && dt.getMonth() !== last) { last = dt.getMonth(); months.push({ week: i / 7, label: MONTHS[last] }); }
    }
    const text = q ? `${q} kérdés az elmúlt egy évben, ${days} aktív napon` : 'Az elmúlt egy évben még nincs mentett köröd';
    return `
      <div class="hm">
        <div class="hm-dows" aria-hidden="true"><span>H</span><span></span><span>Sze</span><span></span><span>P</span><span></span><span></span></div>
        <div class="hm-scroll" id="hmScroll" tabindex="0" role="img" aria-label="${text}">
          <div class="hm-months" style="grid-template-columns: repeat(${WEEKS}, var(--hm-cell))">${months.map((m, i) => months[i + 1] && months[i + 1].week - m.week < 3 ? ''
            : `<span style="grid-column: ${m.week + 1} / span ${Math.min(3, WEEKS - m.week)}">${m.label}</span>`).join('')}</div>
          <div class="hm-grid">${cells}</div>
        </div>
      </div>
      <div class="hm-foot"><span class="hm-caption" id="hmCaption" aria-live="polite">${text}</span>
        <span class="hm-legend" aria-hidden="true">kevesebb ${[0, 1, 2, 3, 4].map(n => `<i class="hm-c hm-l${n}"></i>`).join('')} több</span></div>`;
  }

  // Teendők a mentett adatokból: esedékes ismétlés, gyenge altéma (legalább 8 válasz, 60% alatt), rég nem nyitott modul
  function todoHtml() {
    const out = [], srs = HanziFlowSRS.dueInfo('lesson:'), v = vocab(), now = startOfDay(Date.now());
    if (srs.due) out.push(['Leckekérdések ismétlése', srs.due + ' kérdés esedékes.', 'lesson.html?review=1']);
    if (v.due) out.push(['Szókincsismétlés', v.due + ' szó esedékes.', 'vocab.html']);
    const weak = [];
    GROUPS[2].mods.forEach(m => parts(m).forEach(r => { if (r.q >= 8 && r.c / r.q < 0.6) weak.push([name(m) + ': ' + r.label, r.q + ' válaszból ' + r.c + ' volt helyes.', MODULES[m][1], r.c / r.q]); }));
    weak.sort((a, b) => a[3] - b[3]).slice(0, 3).forEach(w => out.push(w));
    const last = {};
    sessions().forEach(s => { last[s.module] = Math.max(last[s.module] || 0, s.ts); });
    GROUPS[2].mods.map(m => [m, last[m] ? Math.round((now - startOfDay(last[m])) / DAY_MS) : 0]).filter(x => x[1] >= 14).sort((a, b) => b[1] - a[1])
      .forEach(([m, d]) => out.push([name(m), d + ' napja gyakoroltad utoljára.', MODULES[m][1]]));
    return out.length ? `<ul class="st-rows is-lined">${out.slice(0, 5).map(x => `<li><a class="st-todo" href="${x[2]}"><span><strong>${zh(x[0])}</strong><span class="st-sub">${x[1]}</span></span>${ICON.next}</a></li>`).join('')}</ul>`
      : '<p class="st-note">Most nincs esedékes ismétlésed és kiugró gyenge pontod.</p>';
  }

  // Várható napi terhelés: a két ismétlő már kitűzött időpontjai külön oszlopban. Nem becslés: minden szó és kérdés egyszer szerepel,
  // a mentett következő időpontjánál.
  const DAYS = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'], AHEAD = 7;
  function aheadHtml() {
    const srs = HanziFlowSRS.dueInfo('lesson:'), info = HanziFlowToday.info(), w = HanziFlowVocab.ahead(AHEAD), q = HanziFlowSRS.ahead('lesson:', AHEAD);
    if (!info.any) return '';
    const sum = a => a.reduce((x, n) => x + n, 0), max = Math.max(...w, ...q), day = i => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; };
    if (!max) return card('Várható ismétlések', `<p class="st-note">A következő ${AHEAD} napra nincs kitűzött ismétlésed.${info.next ? ` A legközelebbi: ${fullDay(day(info.next))}` : ''}</p>`);
    const cell = n => `<td><span class="st-ahead-cell"><b${n ? '' : ' class="is-zero"'}>${n}</b><span class="st-ahead-bar" aria-hidden="true">${n ? `<span style="width: ${(n / max * 100).toFixed(2)}%"></span>` : ''}</span></span></td>`;
    const later = q[0] - srs.due;
    return card('Várható ismétlések', `<table class="st-ahead" style="--digits: ${String(max).length}"><caption class="sr-only">Kitűzött ismétlések ma és a következő ${AHEAD} napon</caption>
        <thead><tr><th scope="col">Nap</th><th scope="col">Szókincs</th><th scope="col">Lecke&shy;kérdés</th></tr></thead>
        <tbody>${w.map((n, i) => `<tr><th scope="row">${i ? i === 1 ? 'Holnap' : DAYS[day(i).getDay()] : 'Ma'} <small>${shortDay(day(i))}</small></th>${cell(n)}${cell(q[i])}</tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">Összesen</th><td><b>${sum(w)}</b></td><td><b>${sum(q)}</b></td></tr></tfoot></table>
      <p class="st-note">A lejárt ismétlések is a mai naphoz tartoznak.${!later ? '' : srs.due ? ` A mai ${q[0]} leckekérdésből ${srs.due} már most esedékes, ${later} a nap folyamán lesz az.` : ` A mai ${later} leckekérdés a nap folyamán lesz esedékes.`}</p>
      <p class="st-note">Csak a már kitűzött időpontok látszanak: minden válaszod új időpontot ad, az elrontott és az újonnan felvett szavak pedig növelhetik a számokat.</p>`);
  }

  // „Nehéz" szavak: a lista a mentett adatból áll össze. A szólista (kiejtés, jelentés) csak akkor töltődik le, ha a tanuló a megoldásra kíváncsi.
  const HARD_SHOWN = 10;
  let fetching = null;
  const hasWords = () => typeof HANZIFLOW_VOCAB !== 'undefined';
  const loadWords = () => hasWords() ? Promise.resolve() : fetching = fetching || new Promise((ok, fail) => {
    const s = document.createElement('script'), end = () => { fetching = null; s.remove(); if (hasWords()) ok(); else fail(new Error('vocab.js')); };
    s.src = '../js/data/vocab.js'; s.onload = s.onerror = end;
    document.head.appendChild(s);
  });
  function hardHtml() {
    const n = HanziFlowVocab.hard().length;
    return !n ? '' : card('Nehéz szavak', `<p class="st-note">${n} szó, amelyet legalább háromszor elfelejtettél, és még nem ismersz biztosan. Próbáld felidézni a kiejtését és a jelentését, aztán ellenőrizd.</p>
      <ul class="st-rows is-lined" id="stHard"></ul><div class="st-hard-acts"><button class="btn btn-primary" id="stAnswers" type="button"></button>${n > HARD_SHOWN ? `<button class="btn btn-outline" id="stAllHard" type="button">Mind a ${n} szó</button>` : ''}</div>`);
  }
  function drawHard() {
    const box = document.getElementById('stHard'), V = HanziFlowVocab, by = {};
    if (!box) return;
    if (view.answers) HANZIFLOW_VOCAB.forEach(w => { by[V.wordId(w)] = w; });
    box.innerHTML = V.hard().slice(0, view.allHard ? Infinity : HARD_SHOWN).map(x => {
      const w = by[x.id], next = !x.days ? 'ma' : x.days === 1 ? 'holnap' : x.days + ' nap múlva';
      const answer = !view.answers ? '' : w ? `<strong>${esc(V.pinyin(w[1]))}</strong><span class="st-hard-hu">${esc(w[2])}${w[4] ? ` <small>${esc(w[4])}</small>` : ''}</span>` : '<span class="st-hard-hu">Ez a szó nincs a szólistában.</span>';
      return `<li><a class="st-todo" href="vocab.html?word=${encodeURIComponent(x.id)}"><span class="st-hard-zh" lang="zh-CN">${esc(x.zh)}</span><span class="st-mod-main">${answer}<span class="st-sub st-hard-sub"><span>${x.lapses} elfelejtés ·</span> <span>ismétlés ${next}</span></span></span>${ICON.next}</a></li>`;
    }).join('');
    document.getElementById('stAnswers').textContent = view.answers ? 'Megoldás elrejtése' : 'Kiejtés és jelentés';
    const all = document.getElementById('stAllHard');
    if (all && view.allHard) all.remove();
  }
  function bindHard() {
    const b = document.getElementById('stAnswers'), all = document.getElementById('stAllHard');
    if (!b) return;
    drawHard();
    if (all) all.addEventListener('click', () => { view.allHard = true; drawHard(); const next = el.querySelectorAll('#stHard a')[HARD_SHOWN]; if (next) next.focus({ preventScroll: true }); });
    b.addEventListener('click', () => {
      const note = b.parentNode.nextElementSibling;
      if (note) note.remove();
      if (view.answers) { view.answers = false; drawHard(); return; }
      if (!hasWords()) { b.disabled = true; b.textContent = 'Betöltés…'; }
      loadWords().then(() => { view.answers = true; b.disabled = false; drawHard(); }, () => {
        b.disabled = false; drawHard();
        b.parentNode.insertAdjacentHTML('afterend', '<p class="load-note" role="alert">Nem sikerült betölteni a szólistát. Ellenőrizd az internetkapcsolatot, és próbáld újra.</p>');
      });
    });
  }

  function renderOverview() {
    const has = sessions().length || HanziFlowPath.view().rows.some(r => r.done) || HanziFlowSRS.dueInfo('lesson:').total || Object.keys(HanziFlowVocab.load().cards).length;
    el.innerHTML = has ? heroHtml() + progressHtml() + aheadHtml() + hardHtml() + card('Aktivitás', heatmapHtml() + logNote()) + card('Mit gyakorolj most?', todoHtml())
      : empty('Itt jelenik meg a haladásod', 'Még nincs mentett eredményed. Az első kör után itt látod a sorozatodat, az elvégzett leckéidet és a szókincsedet.');
    bindHard();
    const box = document.getElementById('hmScroll'), cap = document.getElementById('hmCaption');
    if (!box) return;
    box.scrollLeft = box.scrollWidth;                                   // a legfrissebb hét látszódjon
    const base = cap.textContent;
    box.addEventListener('click', e => {
      const c = e.target.closest('.hm-c[data-tip]');
      box.querySelectorAll('.is-picked').forEach(x => x.classList.remove('is-picked'));
      if (c) c.classList.add('is-picked');
      cap.textContent = c ? c.dataset.tip : base;
    });
  }

  /* ── Modulok ── */
  const rate = (label, c, q, m) => `<li><span class="st-row-top"><strong>${label}</strong><span>${pct(c, q)}% <small>(${c} / ${q})</small></span></span>${bar(c, q)}<span class="sr-only">${q} kérdésből ${c} ${okWord(m)}</span></li>`;
  function renderModules() {
    if (view.module) return renderModule(view.module);
    el.innerHTML = GROUPS.map(g => card(g.mods.length > 1 ? g.name : '', `<ul class="st-rows is-lined">${g.mods.map(m => {
      const t = total(of([m]));
      const body = `<span class="st-mod-main"><strong>${name(m)}</strong><span class="st-sub">${t.rounds ? `${t.rounds} kör · ${t.q} kérdés · ${time(t.ms)}` : parts(m).length ? 'A körök naplója üres, a részletek megvannak' : 'Még nincs mentett köröd'}</span></span>`;
      return t.rounds || parts(m).length ? `<li><button class="st-mod" type="button" data-mod="${m}">${body}${t.rounds ? `<span class="st-mod-pct">${pct(t.c, t.q)}%<small>${okWord(m)}</small></span>` : ''}${ICON.next}</button></li>`
        : `<li><a class="st-mod" href="${MODULES[m][1]}">${body}<span class="st-mod-open">Megnyitás</span>${ICON.next}</a></li>`;
    }).join('')}</ul>`)).join('') + (logNote() && card('', logNote()));
    el.querySelectorAll('[data-mod]').forEach(b => b.addEventListener('click', () => { view.module = b.dataset.mod; render(true); }));
  }

  function renderModule(m) {
    const list = of([m]), t = total(list), modes = byKey(list, s => s.mode), rows = parts(m);
    el.innerHTML = `
      <button class="btn btn-ghost st-back" id="stBack" type="button">${ICON.back}Minden modul</button>
      ${card(name(m), nums([[t.rounds, 'kör'], [t.q, 'kérdés'], [t.q ? pct(t.c, t.q) + '%' : '–', okWord(m)], [t.ms ? time(t.ms) : '–', 'gyakorlás']])
        + (m === 'vocab' ? '<p class="st-note">A szókincsnél te mondod meg, tudtad-e a szót.</p>' : '') + `<a class="btn btn-outline" href="${MODULES[m][1]}">Megnyitás</a>`)}
      ${t.rounds ? card('Gyakorlásmódok', `<ul class="st-rows">${Object.keys(modes).map(k => { const x = total(modes[k]); return rate(`${esc(MODES[k] || k)} <small>${x.rounds} kör</small>`, x.c, x.q, m); }).join('')}</ul>`) : ''}
      ${rows.length ? card(PROFILE_CONFIG[m][2], `<ul class="st-rows">${rows.map(r => rate(zh(r.label), r.c, r.q, m)).join('')}</ul><p class="st-note">Elöl a leggyengébb.</p>`) : ''}`;
    document.getElementById('stBack').addEventListener('click', () => { view.module = null; render(true); const b = el.querySelector(`[data-mod="${m}"]`); if (b) b.focus({ preventScroll: true }); });
  }

  /* ── Elemzés ── */
  // Rajz a gyakorlónapokról: a szélesség a dobozé (nem nagyítunk), így a feliratok telefonon is 12 px-esek.
  function chart(days, kind) {
    const W = Math.max(260, el.clientWidth - (innerWidth < 600 ? 32 : 48)), H = 190, L = 34, R = 10, T = 22, B = 26, iw = W - L - R, ih = H - T - B;
    const val = d => kind === 'rate' ? pct(d.c, d.q) : d.q, top = Math.max(...days.map(val));
    const step = [10, 20, 40, 50, 100, 200, 400, 500, 1000, 2000, 5000].find(s => s * 2 >= top) || top, max = kind === 'rate' ? 100 : step * 2;
    const slot = iw / days.length, x = i => L + slot * (i + 0.5), y = v => T + ih * (1 - v / max);
    const grid = [0, max / 2, max].map(v => `<line class="ch-grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ch-axis" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const bw = Math.min(24, Math.max(2, slot - 2)), n = days.length - 1;
    const marks = kind === 'rate'
      ? `<path class="ch-area" d="M${x(0)} ${y(0)}${days.map((d, i) => `L${x(i)} ${y(val(d))}`).join('')}L${x(n)} ${y(0)}Z"/><polyline class="ch-line" points="${days.map((d, i) => x(i) + ',' + y(val(d))).join(' ')}"/>`
        + days.map((d, i) => slot > 12 || i === n ? `<circle class="ch-dot" cx="${x(i)}" cy="${y(val(d))}" r="4"/>` : '').join('')
      : days.map((d, i) => { const h = Math.max(1, y(0) - y(val(d))), r = Math.min(4, h, bw / 2), l = x(i) - bw / 2; return `<path class="ch-bar" data-i="${i}" d="M${l} ${y(0)}v${r - h}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/>`; }).join('');
    return `<svg class="ch" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" data-l="${L}" data-slot="${slot}" data-kind="${kind}" aria-hidden="true">${grid}${marks}
      <line class="ch-cross" y1="${T}" y2="${T + ih}"/>
      <text class="ch-axis" x="${L}" y="${H - 6}">${shortDay(days[0].ts)}</text><text class="ch-axis" x="${W - R}" y="${H - 6}" text-anchor="end">${shortDay(days[n].ts)}</text></svg>`;
  }

  function renderAnalytics() {
    const all = sessions();
    if (!all.length) { el.innerHTML = empty('Még nincs mit elemezni', 'Az első befejezett kör után itt látod napokra bontva, hogyan haladsz.'); return; }
    const used = GROUPS.filter(g => all.some(s => g.mods.includes(s.module)));
    if (!used.length) { el.innerHTML = empty('Még nincs mit elemezni', 'A naplóban csak olyan kör van, amely egyik csoporthoz sem tartozik.'); return; }
    const g = used.find(x => x.id === view.group) || used[0], list = of(g.mods), t = total(list), word = okWord(g.id);
    const perDay = byKey(list, s => dayKey(s.ts)), days = Object.keys(perDay).sort().slice(-CHART_DAYS).map(k => Object.assign(total(perDay[k]), { ts: perDay[k][0].ts }));
    const line = d => `${d.q} kérdésből ${d.c} ${word} (${pct(d.c, d.q)}%)`;
    const TOD = [['Reggel', '5–11 óra', 5, 11], ['Délután', '12–17 óra', 12, 17], ['Este', '18–22 óra', 18, 22], ['Éjjel', '23–4 óra', 23, 28]];
    const tod = TOD.map(x => ({ x: x, t: total(list.filter(s => { const h = new Date(s.ts).getHours(); return (h >= x[2] && h <= x[3]) || (h + 24 <= x[3]); })) })), todMax = Math.max(...tod.map(x => x.t.rounds));
    const boxes = HanziFlowSRS.aggregateBoxes('lesson:'), boxAll = boxes.reduce((a, n) => a + n, 0), boxMax = Math.max(1, ...boxes);
    const col = (n, max, label, sub) => `<li><span class="st-col-n">${n}</span><span class="st-col-bar" style="height: ${max ? Math.round(n / max * 100) : 0}px"></span><strong>${label}</strong>${sub ? `<span class="st-sub">${sub}</span>` : ''}</li>`;
    el.innerHTML = `
      <div class="st-groups" role="group" aria-label="Melyik eredmények">${used.map(x => `<button type="button" data-group="${x.id}" aria-pressed="${x === g}">${x.name}</button>`).join('')}</div>
      ${card('', nums([[t.rounds, 'kör'], [t.q, 'kérdés'], [pct(t.c, t.q) + '%', word], [time(t.ms), 'gyakorlás']]) + (g.id === 'vocab' ? '<p class="st-note">A szókincsnél te mondod meg, tudtad-e a szót.</p>' : '') + logNote())}
      ${card('Naponta', days.length < 2 ? '<p class="st-note">Két gyakorlónap után jelenik meg a grafikon.</p>' : `
        <div class="ch-box" id="chBox" tabindex="0" role="group" aria-label="Napi eredmények. A nyilakkal napról napra lépkedhetsz.">
          <h3 class="ch-title">${g.id === 'vocab' ? 'Tudott szavak aránya (%)' : 'Helyes válaszok aránya (%)'}</h3>${chart(days, 'rate')}
          <h3 class="ch-title">Kérdések száma</h3>${chart(days, 'count')}
        </div>
        <p class="ch-read" id="chRead" aria-live="polite"></p>
        <p class="st-note">Csak azok a napok szerepelnek, amelyeken gyakoroltál${Object.keys(perDay).length > CHART_DAYS ? `, a legutóbbi ${CHART_DAYS}` : ''}.</p>
        <details class="st-table"><summary>Napok táblázatban (${days.length})</summary><div class="st-table-box"><table><thead><tr><th>Nap</th><th>Kör</th><th>Kérdés</th><th>${g.id === 'vocab' ? 'Tudtad' : 'Helyes'}</th><th>Arány</th></tr></thead>
        <tbody>${days.slice().reverse().map(d => `<tr><td>${fullDay(d.ts)}</td><td>${d.rounds}</td><td>${d.q}</td><td>${d.c}</td><td>${pct(d.c, d.q)}%</td></tr>`).join('')}</tbody></table></div></details>`)}
      ${card('Mikor gyakorolsz?', `<ul class="st-cols">${tod.map(x => col(x.t.rounds, todMax, x.x[0], x.x[1])).join('')}</ul><p class="st-note">Körök száma napszakonként.</p>`)}
      ${g.id === 'lesson' && boxAll ? card('Milyen sűrűn térnek vissza a kérdések?', `<ul class="st-cols is-six">${boxes.map((n, i) => col(n, boxMax, i ? HanziFlowSRS.INTERVALS_DAYS[i] + ' nap' : 'még ma')).join('')}</ul>
        <p class="st-note">${boxAll} leckekérdés aszerint, mennyi idő telik el két ismétlés között. Jó válasz után ritkábban, hiba után újra hamar jön.</p>`) : ''}`;
    el.querySelectorAll('[data-group]').forEach(b => b.addEventListener('click', () => { view.group = b.dataset.group; render(); el.querySelector('[data-group][aria-pressed="true"]').focus({ preventScroll: true }); }));

    // közös leolvasó a két rajzhoz: mutatóval, érintéssel vagy a nyilakkal
    const box = document.getElementById('chBox'), read = document.getElementById('chRead');
    if (!box) return;
    let at = days.length - 1;
    const show = i => {
      at = Math.max(0, Math.min(days.length - 1, i));
      box.querySelectorAll('.ch').forEach(svg => { const x = +svg.dataset.l + svg.dataset.slot * (at + 0.5), c = svg.querySelector('.ch-cross'); c.setAttribute('x1', x); c.setAttribute('x2', x); });
      read.innerHTML = `<strong>${fullDay(days[at].ts)}</strong> ${line(days[at])}`;
    };
    const point = e => { const svg = e.target.closest('.ch'); if (svg) show(Math.floor((e.clientX - svg.getBoundingClientRect().left - svg.dataset.l) / svg.dataset.slot)); };
    box.addEventListener('pointermove', point); box.addEventListener('click', point);
    box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at + d); } });
    show(at);
  }

  /* ── Előzmények ── */
  function renderHistory() {
    const list = sessions().sort((a, b) => b.ts - a.ts), t = total(list);
    const erase = '<button class="btn btn-ghost st-clear" id="shErase" type="button">HanziFlow-adataim törlése</button>', wire = () => document.getElementById('shErase').addEventListener('click', () => HanziFlowErase.open());
    if (!list.length) { el.innerHTML = empty('Még nincs előzményed', 'Minden kör magától ide kerül, a félbehagyott is, ha legalább egy kérdésre válaszoltál.') + erase; wire(); return; }
    let day = '';
    const rows = list.slice(0, view.shown).map(s => {
      const k = dayKey(s.ts), head = k !== day ? `<h2 class="st-day">${k === dayKey(Date.now()) ? 'Ma' : fullDay(s.ts)}</h2>` : '', freq = byKey(s.errorCodes || [], c => c);
      const top = Object.keys(freq).sort((a, b) => freq[b].length - freq[a].length)[0];
      day = k;
      return `${head}<div class="st-round"><span><strong>${esc(name(s.module))}</strong><span class="st-sub">${[MODES[s.mode] || s.mode, clock(s.ts), s.durationMs ? time(s.durationMs) : '', s.partial ? 'félbehagyva' : ''].filter(Boolean).map(esc).join(' · ')}</span>
        ${top && s.module !== 'vocab' ? `<span class="st-sub">Leggyakoribb hiba: ${zh(errorLabel(top))}${freq[top].length > 1 ? ' (' + freq[top].length + ')' : ''}</span>` : ''}</span>
        <span class="st-mod-pct">${s.correctCount || 0} / ${s.questionCount || 0}<small>${okWord(s.module)}</small></span></div>`;
    }).join('');
    el.innerHTML = card('', nums([[t.rounds - t.partial, 'befejezett kör'], [t.partial, 'félbehagyott kör'], [t.q, 'kérdés'], [time(t.ms), 'gyakorlás']]) + logNote())
      + card('', rows + (list.length > view.shown ? `<button class="btn btn-outline" id="stMore" type="button">Korábbi körök (${list.length - view.shown})</button>` : ''), 'st-history')
      + `<button class="btn btn-ghost st-clear" id="shClear" type="button">Előzmények törlése</button>` + erase;
    wire();
    const more = document.getElementById('stMore');
    if (more) more.addEventListener('click', () => { view.shown += PAGE; render(); });
    document.getElementById('shClear').addEventListener('click', () => HanziFlowRound.confirmDelete('Törlöd az előzményeket?',
      'A körök naplója, a sorozat és az aktivitás-naptár törlődik. Az elvégzett leckéid, a szókincsed, a jegyeid és az ismétléseid megmaradnak.'
      + (window.HanziFlowSync && HanziFlowSync.linked && HanziFlowSync.linked() ? ' A fiókodból és a többi eszközödről is törlődik a következő szinkronkor.' : ''),
      () => { HanziFlowStats.clearSessions(); render(); }));
  }

  /* ── Fülek ── */
  const RENDER = { overview: renderOverview, modules: renderModules, analytics: renderAnalytics, history: renderHistory };
  const tabs = document.getElementById('statsTabs');
  tabs.innerHTML = TABS.map(([id, n]) => `<button class="stats-tab" type="button" data-tab="${id}">${n}</button>`).join('');
  function render(top) {
    tabs.querySelectorAll('.stats-tab').forEach(b => { const on = b.dataset.tab === view.tab; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
    RENDER[view.tab]();
    if (top) window.scrollTo(0, Math.min(window.scrollY, tabs.offsetTop - 80));
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('.stats-tab'); if (b) { Object.assign(view, { tab: b.dataset.tab, module: null, shown: PAGE }); render(); } });
  render();

  // Ha közben a felhőből megérkezik a haladás vagy új nap kezdődött, az oldal frissül; változatlan adatnál nem rajzol újra.
  const KEYS = ['hanziflow_sessions_v1', 'hanziflow_path_v1', 'hanziflow_srs_v1', HanziFlowVocab.KEY].concat(Object.keys(PROFILE_CONFIG).map(m => PROFILE_CONFIG[m][0]));
  const sign = () => KEYS.map(k => localStorage.getItem(k) || '').concat(HanziFlowVocab.today(), HanziFlowSRS.dueInfo('lesson:').due).join('\n');
  let seen = sign(), width = innerWidth;
  const refresh = () => { const now = sign(); if (now !== seen) { seen = now; render(); } };
  window.addEventListener('hanziflow:vocab-synced', refresh);
  if (window.HanziFlowSync) HanziFlowSync.onStatus(state => { if (state === 'synced') refresh(); });
  // a nyitva hagyott oldalon is a mai nap álljon (éjfél után, vagy ha másik lapon közben ismételt)
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
  window.addEventListener('resize', () => { if (view.tab === 'analytics' && innerWidth !== width) { width = innerWidth; render(); } });
}


/* ====================================================
   9c. TÓNUS-TRÉNER (pages/tones.html)
   ----------------------------------------------------
   A négy tónus felismerése. Az adat: js/data/tones.js.

   Módok:
     hear   hallás után: egy szótag szól, melyik tónussal? (a válasz a pinyin-alak)
     see    jelölés: a pinyin ékezetéből melyik tónus? (válasz után meg is szólal)
     pairs  szópárok: egy kétszótagú szó szól, melyik a két tónus?
   Jó válasznál a kör magától lép tovább; hibánál megáll, és megmutatja,
   mit választottál és mi lett volna a helyes.

   Profil ('hanziflow_tones_profile_v1'): tónusonként { attempts, correct } —
   a statisztika „Tónusonként" bontása ebből jön.
   ==================================================== */
function initTonesPage() {
  const PROFILE_KEY  = 'hanziflow_tones_profile_v1';
  const SETTINGS_KEY = 'hanziflow_tones_settings_v1';
  const TONES = HANZIFLOW_TONES;
  const SETS  = HANZIFLOW_TONE_SETS;
  const WORDS = HANZIFLOW_TONE_WORDS;
  const AUTO_ADVANCE_MS = 750;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PLAY = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const curveSvg = (n, size) => {
    const t = TONES[n - 1];
    return '<svg class="tone-curve tone-c' + n + '" width="' + (size || 40) + '" height="' + Math.round((size || 40) * 0.92) + '" viewBox="0 0 40 37" aria-hidden="true">' +
      '<path class="tone-curve-grid" d="M2 4H38M2 11H38M2 18H38M2 25H38M2 32H38"/>' +
      '<path class="tone-curve-line" d="' + t.curve + '"/></svg>';
  };

  /* ── A) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const drillSettings = {
    mode: saved.mode || 'hear',
    cardCount: saved.cardCount || 10
  };
  HanziFlowPath.apply('tones', drillSettings);
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(drillSettings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.toneStats) ? p : { toneStats: {}, totalAttempts: 0, totalCorrect: 0, bestStreak: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }

  const run = {
    inLobby: true, cards: [], cardIdx: 0,
    score: 0, streak: 0, bestStreak: 0, results: [],
    submitted: false, roundStartTs: 0, advanceTimer: null
  };

  /* ── B) Készlet ────────────────────────────────── */
  // szótag: { id, zh, py, hu, tone, set }
  const SYLLABLES = [];
  SETS.forEach(set => set.items.forEach((it, i) => {
    if (it) SYLLABLES.push({ id: set.base + (i + 1), zh: it[0], py: it[1], hu: it[2], tone: i + 1, set: set });
  }));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // A sor: a gyengébb tónusok gyakrabban jönnek
  function weightOf(profile, tone) {
    const st = profile.toneStats[tone + '. tónus'];
    if (!st || !st.attempts) return 2;
    return st.correct / st.attempts >= 0.8 ? 1 : 3;
  }
  function buildQueue(count) {
    const profile = loadProfile();
    const pool = drillSettings.mode === 'pairs' ? WORDS : SYLLABLES;
    const keyed = pool.map(it => {
      const tones = it.tones || [it.tone];
      const w = Math.max.apply(null, tones.map(t => weightOf(profile, t)));
      return { it: it, key: Math.pow(Math.random(), 1 / w) };
    });
    keyed.sort((a, b) => b.key - a.key);
    let queue = keyed.map(k => k.it);
    while (queue.length < count) queue = queue.concat(shuffle(pool));
    return queue.slice(0, count);
  }
  // szópár-mód: a helyes minta + három másik (előbb az egyik tónusban egyezők)
  const PATTERNS = [];
  [1, 2, 3, 4].forEach(a => [1, 2, 3, 4].forEach(b => { if (!(a === 3 && b === 3)) PATTERNS.push([a, b]); }));
  function patternOptions(tones) {
    const same = p => p[0] === tones[0] && p[1] === tones[1];
    const near = shuffle(PATTERNS.filter(p => !same(p) && (p[0] === tones[0] || p[1] === tones[1])));
    const far = shuffle(PATTERNS.filter(p => !same(p) && p[0] !== tones[0] && p[1] !== tones[1]));
    return shuffle([tones].concat(near.slice(0, 2), far.slice(0, 1)));
  }
  const patternLabel = p => p[0] + '. + ' + p[1] + '. tónus';

  /* ── C) Fejléc-statisztika + tónus-tábla ───────── */
  function renderStatsBar() {
    const p = loadProfile(), n = p.totalAttempts;
    HanziFlowPractice.stats('tonesStatsBar', [[n, 'válasz'], [n && Math.round(p.totalCorrect / n * 100) + '%', 'pontosság'], [p.bestStreak, 'a leghosszabb hibátlan sorozat']]);
  }

  function renderChart() {
    const el = document.getElementById('tonesChart'), helpers = document.getElementById('helpersBar');
    if (!el) return;
    const p = loadProfile();
    const ma = SETS[0].items;
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">A négy tónus</h2>
        <p class="tone-chart-sub">Koppints egy példára, és meghallgatod. Ugyanaz a szótag négyféle dallammal négy különböző szó.</p>
      </div>
      <div class="tone-grid">
        ${TONES.map((t, i) => {
          const st = p.toneStats[t.n + '. tónus'];
          const pct = st && st.attempts ? Math.round(st.correct / st.attempts * 100) : null;
          return `
          <div class="tone-card tone-k${t.n}">
            <div class="tone-card-top">
              ${curveSvg(t.n, 44)}
              <div class="tone-card-titles">
                <span class="tone-card-name">${t.name}</span>
                <span class="tone-card-short">${t.short}</span>
              </div>
              ${pct !== null ? `<span class="tone-card-pct">${pct}%</span>` : ''}
            </div>
            <p class="tone-card-tip">${t.tip}</p>
            <button class="tone-card-ex" type="button" data-say="${ma[i][0]}">
              <span class="tone-card-zh" lang="zh-CN">${ma[i][0]}</span>
              <span class="tone-card-py">${ma[i][1]}</span>
              <span class="tone-card-hu">${ma[i][2]}</span>
            </button>
          </div>`;
        }).join('')}
      </div>
      <p class="tone-chart-note"><strong>Semleges tónus:</strong> egyes szótagok röviden, hangsúly nélkül hangzanak, ékezet nélkül írjuk őket (pl. <span lang="zh-CN">妈妈</span> māma, <span lang="zh-CN">吗</span> ma).</p>`;
    if (helpers) el.querySelector('.tone-chart-head').append(helpers);      // a „Magyar jelentés" kapcsoló a táblához tartozik
    el.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      btn.classList.add('is-playing');
      setTimeout(() => btn.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.8 });
    }));
  }

  /* ── D) Lobbi ──────────────────────────────────── */
  function renderLobby() {
    HanziFlowPractice.lobby(document.getElementById('tonesLobby'), {
      startId: 'tonesStart',
      count: drillSettings.cardCount, pickCount: n => { drillSettings.cardCount = n; }, save: saveSettings, start: startRound,
      groups: [{ attr: 'mode', label: 'Mód', kind: 'list', value: drillSettings.mode, pick: v => { drillSettings.mode = v; }, items: [
        { id: 'hear',  name: 'Hallás után', sub: 'egy szótag szól: melyik tónus?' },
        { id: 'see',   name: 'Jelölés',     sub: 'az ékezetből: melyik tónus?' },
        { id: 'pairs', name: 'Szópárok',    sub: 'kétszótagú szavak dallama' }] }]
    });
  }

  /* ── E) Kör ────────────────────────────────────── */
  function startRound() {
    run.cards = buildQueue(drillSettings.cardCount).map(it => ({ item: it }));
    run.cardIdx = 0; run.score = 0; run.streak = 0; run.bestStreak = 0; run.results = [];
    run.roundStartTs = Date.now();
    run.inLobby = false;
    HanziFlowRound.begin(function () {
      return { module: 'tones', mode: drillSettings.mode, results: run.results, score: run.score, startTs: run.roundStartTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    document.getElementById('tonesLobby').classList.add('hidden');
    document.getElementById('tonesChart').classList.add('hidden');
    document.getElementById('tonesRuntime').classList.remove('hidden');
    const sEl = document.getElementById('tonesSummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
  }

  function updateHeader() {
    const total = run.cards.length;
    document.getElementById('tonesScore').textContent  = run.score;
    document.getElementById('tonesStreak').textContent = run.streak;
    document.getElementById('tonesCardCount').textContent = `Kártya ${Math.min(run.cardIdx + 1, total)} / ${total}`;
    document.getElementById('tonesProgressFill').style.width = `${total ? (run.cardIdx / total) * 100 : 0}%`;
  }

  function play(text, speed, btn) {
    if (!window.HanziFlowAudio) return audioFailed();
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 1600); }
    try { HanziFlowAudio.play(text, { speed: speed, onError: audioFailed }); } catch (e) { audioFailed(); }
  }
  function audioFailed() {
    const el = document.getElementById('tonesNoAudio');
    if (el) el.classList.remove('hidden');
  }

  function renderCard() {
    run.submitted = false;
    updateHeader();
    const fb = document.getElementById('tonesFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.cardIdx];
    const it = card.item;
    const mode = drillSettings.mode;
    let prompt = '', options = [];

    if (mode === 'hear') {
      card.options = it.set.items.map((x, i) => x ? { tone: i + 1, label: x[1] } : null).filter(Boolean);
      card.right = card.options.findIndex(o => o.tone === it.tone);
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Hallás után</span><span class="cj-pe-dot">·</span>${esc(it.set.base)}</div>
        <div class="kana-task">Melyik tónust hallod?</div>
        <div class="lq-listen">
          <button class="lq-listen-btn" id="tonesPlay" type="button" aria-label="Lejátszás">${PLAY}</button>
          <button class="btn btn-ghost lq-listen-slow" id="tonesSlow" type="button">Lassabban</button>
        </div>`;
      options = card.options.map(o => `<span class="tone-opt-py">${esc(o.label)}</span><span class="tone-opt-n">${o.tone}. tónus</span>`);
    } else if (mode === 'see') {
      card.options = TONES.map(t => ({ tone: t.n }));
      card.right = it.tone - 1;
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Jelölés</span></div>
        <div class="tone-glyph-py">${esc(it.py)}</div>
        <div class="kana-task">Melyik tónus ez az ékezet?</div>`;
      options = TONES.map(t => `${curveSvg(t.n, 30)}<span class="tone-opt-name">${t.n}. tónus</span><span class="tone-opt-short">${t.short}</span>`);
    } else {
      card.options = patternOptions(it.tones).map(p => ({ pattern: p }));
      card.right = card.options.findIndex(o => o.pattern[0] === it.tones[0] && o.pattern[1] === it.tones[1]);
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Szópárok</span><span class="cj-pe-dot">·</span>${esc(it.hu)}</div>
        <div class="kana-task">Milyen tónusokkal szól ez a szó?</div>
        <div class="lq-listen">
          <button class="lq-listen-btn" id="tonesPlay" type="button" aria-label="Lejátszás">${PLAY}</button>
          <button class="btn btn-ghost lq-listen-slow" id="tonesSlow" type="button">Lassabban</button>
        </div>`;
      options = card.options.map(o => `<span class="tone-opt-pair">${curveSvg(o.pattern[0], 26)}${curveSvg(o.pattern[1], 26)}</span><span class="tone-opt-name">${patternLabel(o.pattern)}</span>`);
    }

    document.getElementById('tonesCard').innerHTML = `
      <div class="cj-prompt">${prompt}
        <p class="tone-noaudio hidden" id="tonesNoAudio">A hang most nem szól. Ezt a kártyát a „Nem tudom" gombbal átugorhatod, vagy válts a Jelölés módra.</p>
      </div>
      <div class="cj-options tone-options${mode === 'see' ? ' tone-options-see' : ''}">
        ${options.map((o, i) => `<button class="cj-option" type="button" data-idx="${i}">${o}</button>`).join('')}
      </div>
      <button class="dont-know-btn" type="button">Nem tudom</button>`;

    const say = mode === 'pairs' ? it.zh : it.zh;
    const playBtn = document.getElementById('tonesPlay');
    if (playBtn) {
      playBtn.addEventListener('click', () => play(say, 0.85, playBtn));
      document.getElementById('tonesSlow').addEventListener('click', () => play(say, 0.6, playBtn));
      play(say, 0.85, playBtn);
    }
    const buttons = document.querySelectorAll('#tonesCard .cj-option');
    const lock = () => document.querySelectorAll('#tonesCard .cj-option, #tonesCard .dont-know-btn').forEach(b => { b.disabled = true; });
    buttons.forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      const idx = parseInt(btn.dataset.idx, 10);
      const ok = idx === card.right;
      lock();
      btn.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) buttons[card.right].classList.add('reveal-correct');
      finalize(card, ok, { chosen: card.options[idx] });
    }));
    document.querySelector('#tonesCard .dont-know-btn').addEventListener('click', () => {
      if (run.submitted) return;
      lock();
      buttons[card.right].classList.add('reveal-correct');
      finalize(card, false, { dontKnow: true });
    });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    const it = card.item;
    if (ok) { run.score += 10; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); }
    else    { run.streak = 0; }
    run.results.push({ item: it.id || it.zh, tones: it.tones || [it.tone], correct: ok,
                       errorCode: ok ? null : (info.dontKnow ? 'dont_know' : 'wrong_tone') });
    document.getElementById('tonesScore').textContent  = run.score;
    document.getElementById('tonesStreak').textContent = run.streak;
    if (drillSettings.mode === 'see') play(it.zh, 0.85);       // a jelölés után meg is hallja
    if (ok) { run.advanceTimer = setTimeout(advance, AUTO_ADVANCE_MS + (drillSettings.mode === 'see' ? 500 : 0)); return; }
    renderFeedback(card, info);
  }

  function renderFeedback(card, info) {
    const it = card.item;
    const fb = document.getElementById('tonesFeedback');
    const isLast = run.cardIdx + 1 >= run.cards.length;
    const word = it.tones
      ? `<strong class="pfe-zh-ok" lang="zh-CN">${esc(it.zh)}</strong> ${esc(it.pinyin)} — ${esc(it.hu)}`
      : `<strong class="pfe-zh-ok" lang="zh-CN">${esc(it.zh)}</strong> ${esc(it.py)} — ${esc(it.hu)}`;
    const rightTxt = it.tones ? patternLabel(it.tones) : it.tone + '. tónus (' + TONES[it.tone - 1].short + ')';
    let mine = '';
    if (info.chosen) {
      if (info.chosen.pattern) mine = patternLabel(info.chosen.pattern);
      else if (info.chosen.label) mine = info.chosen.label + ' — ' + info.chosen.tone + '. tónus';
      else mine = info.chosen.tone + '. tónus';
    }
    const tip = it.tones
      ? it.tones.map((t, i) => (i ? 'utána ' : 'Az első szótag ') + TONES[t - 1].short).join(', ') + '.'
      : TONES[it.tone - 1].tip;
    fb.className = 'conj-feedback ' + (info.dontKnow ? 'pr-fb-dontknow' : 'pr-fb-wrong');
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${info.dontKnow ? '💡' : '🤔'}</span>
        <span class="pr-fb-title">${info.dontKnow ? 'Ez a helyes' : 'Nézzük meg együtt'}</span>
      </div>
      <div class="pr-fb-explain">
        <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text">${rightTxt}<br>${word}</span></div>
        ${mine ? `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text">${esc(mine)}</span></div>` : ''}
        <div class="pfe-row pfe-context"><span class="pfe-label">Figyeld</span><span class="pfe-text">${tip}</span></div>
      </div>
      <div class="tone-fb-actions"><button class="btn btn-outline" id="tonesAgain" type="button">${HanziFlowPractice.PLAY} Meghallgatom</button></div>
      <button class="btn btn-primary cj-next" id="tonesNext" type="button">${isLast ? 'Eredmények' : 'Következő'}</button>`;
    document.getElementById('tonesAgain').addEventListener('click', () => play(it.zh, 0.7));
    document.getElementById('tonesNext').addEventListener('click', advance);
  }

  function advance() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    run.cardIdx++;
    if (run.cardIdx >= run.cards.length) showSummary();
    else renderCard();
    HanziFlowRound.scrollToRound();
  }

  /* ── F) Összesítő ──────────────────────────────── */
  function showSummary() {
    HanziFlowStats.recordSession({
      module: 'tones', mode: drillSettings.mode,
      results: run.results, score: run.score, startTs: run.roundStartTs
    });
    const p = loadProfile();
    run.results.forEach(r => {
      r.tones.forEach(t => {
        const k = t + '. tónus';
        const st = p.toneStats[k] = p.toneStats[k] || { attempts: 0, correct: 0 };
        st.attempts++; if (r.correct) st.correct++;
      });
      p.totalAttempts++; if (r.correct) p.totalCorrect++;
    });
    p.bestStreak = Math.max(p.bestStreak || 0, run.bestStreak);
    saveProfile(p);

    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    // melyik tónus ment a legrosszabbul ebben a körben
    const per = {};
    run.results.forEach(r => r.tones.forEach(t => { const x = per[t] = per[t] || [0, 0]; x[1]++; if (r.correct) x[0]++; }));
    const weak = Object.keys(per).filter(t => per[t][1] >= 2 && per[t][0] / per[t][1] < 0.6).map(Number);
    document.getElementById('tonesCard').innerHTML = '';
    const fb = document.getElementById('tonesFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('tonesProgressFill').style.width = '100%';
    HanziFlowPractice.summary('tonesSummary', {
      correct: correct, total: total, pre: 'tones', back: 'Vissza a táblához', again: startRound, close: backToLobby,
      note: weak.length ? 'Ezt a tónust érdemes még hallgatni: ' + weak.map(t => '<strong>' + t + '. (' + TONES[t - 1].short + ')</strong>').join(', ') + '.' : '',
      missed: []
    });
    if (pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan kör!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLobby() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLobby = true; run.cards = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');   // → a kör-őr elmenti a részeredményt
    document.getElementById('tonesRuntime').classList.add('hidden');
    document.getElementById('tonesLobby').classList.remove('hidden');
    document.getElementById('tonesChart').classList.remove('hidden');
    renderStatsBar(); renderChart();
  }

  /* ── G) Init ───────────────────────────────────── */
  document.getElementById('tonesExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!confirm('Biztosan kilépsz a körből?')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderChart();

  window._tones = { SYLLABLES, WORDS, buildQueue, patternOptions, drillSettings, run };
}


/* ====================================================
   9c2. PINYIN-TÁBLA (pages/pinyin.html)
   ----------------------------------------------------
   A pinyin-motorra épül (js/pinyin.js, HanziFlowPinyin).
     · Tábla: kezdőhangok × véghangok, négy csoportban (a-, i-, u-, ü-).
       Egy cellára koppintva a szótag négy tónusa jelenik meg; ha a leckékben
       van rá írásjegy, meg is szólal (a felolvasó írásjegyet kap, nem pinyint).
     · Beírás ('write'): írásjegy + jelentés → a pinyin begépelése.
     · Diktálás ('dictate'): a szó elhangzik → a pinyin begépelése.
   Gépelés közben a mező jelzi, hogy a betűk jó irányba mennek-e (checkLive),
   alatta a beírás ékezetes alakja látszik (toMarked); beküldéskor a check()
   szótagonként megmondja, mi jó: a betű, a tónus.
   A szavak és a hangpéldák a leckékből készülnek előre: js/data/pinyin-words.js (szokincs/pinyin-lista.js).
   A beírt szöveg csak textContent-tel kerül az oldalra, innerHTML-lel soha.
   Beállítás: 'hanziflow_pinyin_settings_v1' (mód, szint, tónus, kártyák száma).
   ==================================================== */
function initPinyinPage() {
  const P = window.HanziFlowPinyin;
  if (!P) return;
  const SETTINGS_KEY = 'hanziflow_pinyin_settings_v1';
  const AUTO_ADVANCE_MS = 1100;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PLAY = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const marked = s => P.toMarked(s.base + (s.tone || 5));      // { base, tone } → jeles alak

  /* ── A) Beállítások ────────────────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const LEVELS = [
    { id: 'hsk1', name: 'HSK 1', sub: 'előkészítő + 1–15. lecke', from: 0, to: 15 },
    { id: 'hsk2', name: 'HSK 2', sub: '16–30. lecke', from: 16, to: 30 },
    { id: 'hsk3', name: 'HSK 3', sub: '31–50. lecke', from: 31, to: 50 },
    { id: 'hsk4', name: 'HSK 4', sub: '51–70. lecke', from: 51, to: 70 },
    { id: 'hsk5', name: 'HSK 5', sub: '71–90. lecke', from: 71, to: 90 },
    { id: 'hsk6', name: 'HSK 6', sub: '91–110. lecke', from: 91, to: 110 },
    { id: 'all',  name: 'Mind',  sub: 'minden lecke szavai', from: 0, to: 9999 }
  ];
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    mode: saved.mode === 'dictate' ? 'dictate' : 'write',
    level: LEVELS.some(l => l.id === saved.level) ? saved.level : 'hsk1',
    tones: saved.tones !== false,                 // a tónus is számít-e
    cardCount: [10, 20, 40].indexOf(saved.cardCount) >= 0 ? saved.cardCount : 10
  };
  HanziFlowPath.apply('pinyin', settings);
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  /* ── B) Adatok a leckékből ─────────────────────── */
  const WORDS = HANZIFLOW_PINYIN_WORDS.map(w => ({ zh: w[0], expected: w[1], py: w[2], hu: w[3], no: w[4] }));
  function poolFor(levelId) {
    const lv = LEVELS.find(l => l.id === levelId) || LEVELS[0];
    const pool = WORDS.filter(w => w.no >= lv.from && w.no <= lv.to);
    return pool.length >= 4 ? pool : WORDS;
  }

  /* ── C) A tábla ────────────────────────────────── */
  const INITIALS = ['', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's'];
  const GROUPS = [
    { id: 'a', name: 'a-, o-, e-', finals: ['a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er'] },
    { id: 'i', name: 'i-',         finals: ['i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong'] },
    { id: 'u', name: 'u-',         finals: ['u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng'] },
    { id: 'v', name: 'ü-',         finals: ['v', 've', 'van', 'vn'] }
  ];
  // kezdőhang + véghang → a leírt szótag (belső alak, ü = v).
  // Kezdőhang nélkül y / w kerül elé (yi, ya, wu, wa, yu); j, q, x után az ü-t u-nak írjuk.
  function spell(ini, fin) {
    if (!ini) {
      if (fin[0] === 'i') {
        if (fin === 'i' || fin === 'in' || fin === 'ing') return 'y' + fin;
        if (fin === 'iu') return 'you';
        return 'y' + fin.slice(1);
      }
      if (fin[0] === 'u') {
        if (fin === 'u') return 'wu';
        if (fin === 'ui') return 'wei';
        if (fin === 'un') return 'wen';
        if (fin === 'ueng') return 'weng';
        return 'w' + fin.slice(1);
      }
      if (fin[0] === 'v') return 'yu' + fin.slice(1);
      return fin;
    }
    if (fin[0] === 'v' && (ini === 'j' || ini === 'q' || ini === 'x')) return ini + 'u' + fin.slice(1);
    return ini + fin;
  }
  const chart = { group: 'a', sel: null };   // sel: { base, ini, fin }

  function renderChart() {
    const el = document.getElementById('pyChart');
    if (!el) return;
    const g = GROUPS.find(x => x.id === chart.group) || GROUPS[0];
    const tabs = GROUPS.map(x => `
      <button class="py-tab ${x.id === g.id ? 'active' : ''}" type="button" data-group="${x.id}" aria-pressed="${x.id === g.id}">${esc(x.name)}</button>`).join('');
    const head = g.finals.map(f => `<th scope="col">${esc(P.toMarked(f))}</th>`).join('');
    const rows = INITIALS.map(ini => {
      let any = false;
      const cells = g.finals.map(fin => {
        const base = spell(ini, fin);
        if (!P.isSyllable(base)) return '<td class="py-empty"></td>';
        any = true;
        const on = chart.sel && chart.sel.base === base ? ' is-selected' : '';
        return `<td><button class="py-cell${on}" type="button" data-syl="${esc(base)}" data-ini="${esc(ini)}" data-fin="${esc(fin)}">${esc(P.toMarked(base))}</button></td>`;
      }).join('');
      return any ? `<tr><th scope="row" class="py-ini">${ini ? esc(ini) : '–'}</th>${cells}</tr>` : '';
    }).join('');

    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">A pinyin-tábla</h2>
        <p class="tone-chart-sub">Sorban a kezdőhangok, oszlopban a véghangok. Koppints egy szótagra: megmutatom a négy tónusát.</p>
      </div>
      <div class="py-tabs" role="group" aria-label="Véghang-csoport">${tabs}</div>
      <div class="py-detail" id="pyDetail"></div>
      <div class="py-table-wrap">
        <table class="py-table">
          <thead><tr><th scope="col" class="py-corner"><span class="sr-only">Kezdőhang</span></th>${head}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    el.querySelectorAll('.py-tab').forEach(btn => btn.addEventListener('click', () => {
      chart.group = btn.dataset.group;
      renderChart();
    }));
    el.querySelectorAll('.py-cell').forEach(btn => btn.addEventListener('click', () => {
      chart.sel = { base: btn.dataset.syl, ini: btn.dataset.ini, fin: btn.dataset.fin };
      el.querySelectorAll('.py-cell.is-selected').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      renderDetail(true);
    }));
    renderDetail(false);
  }

  function detailNote(sel) {
    const { base, ini, fin } = sel;
    if (fin[0] === 'v' && (ini === 'j' || ini === 'q' || ini === 'x')) return 'A j, q, x után mindig ü áll, ezért a pontjait elhagyjuk: ' + P.toMarked(base) + ' = ' + ini + P.toMarked(fin) + '.';
    if (fin[0] === 'v' && !ini) return 'Kezdőhang nélkül az ü elé y kerül, a pontjai elmaradnak: yu, yue, yuan, yun.';
    if (fin[0] === 'v') return 'Az n és az l után az ü pontjai megmaradnak (nǚ, lǜ). Gépeléskor írd v-vel: ' + base + '3.';
    if (fin === 'i' && ['zh', 'ch', 'sh', 'r', 'z', 'c', 's'].indexOf(ini) >= 0) return 'Itt az i nem „i": a mássalhangzó zümmögő folytatása, a nyelv a helyén marad.';
    if (!ini && (fin[0] === 'i' || fin[0] === 'u')) return 'Kezdőhang nélkül az i- és u-kezdetű véghangok elé y vagy w kerül: ' + P.toMarked(base) + '.';
    if (fin === 'iu' || fin === 'ui' || fin === 'un') return 'Rövidített írás: ' + fin + ' = ' + ({ iu: 'iou', ui: 'uei', un: 'uen' }[fin]) + ' — a középső hangot halkan ejtjük.';
    return '';
  }

  function renderDetail(scroll) {
    const el = document.getElementById('pyDetail');
    if (!el) return;
    const sel = chart.sel;
    if (!sel) {
      el.innerHTML = '<p class="py-detail-hint">Válassz egy szótagot a táblából.</p>';
      return;
    }
    const say = HANZIFLOW_PINYIN_SAY;                      // 'ma3' → '马'
    const tones = [1, 2, 3, 4].map(t => {
      const zh = say[sel.base + t];
      return `
        <button class="py-tone tone-k${t}" type="button" ${zh ? `data-say="${esc(zh)}"` : 'disabled'} aria-label="${esc(P.toMarked(sel.base + t))}${zh ? ', ' + esc(zh) : ', nincs hangpélda'}">
          <span class="py-tone-py">${esc(P.toMarked(sel.base + t))}</span>
          <span class="py-tone-zh" lang="zh-CN">${zh ? esc(zh) : '—'}</span>
        </button>`;
    }).join('');
    const missing = [1, 2, 3, 4].some(t => !say[sel.base + t]);
    const note = detailNote(sel);
    el.innerHTML = `
      <div class="py-detail-top">
        <span class="py-detail-syl">${esc(P.toMarked(sel.base))}</span>
        <span class="py-detail-parts">kezdőhang: <strong>${sel.ini ? esc(sel.ini) : 'nincs'}</strong> · véghang: <strong>${esc(P.toMarked(sel.fin))}</strong></span>
      </div>
      <div class="py-tones">${tones}</div>
      ${note ? `<p class="py-detail-note">${esc(note)}</p>` : ''}
      ${missing ? '<p class="py-detail-small">A „—" jelű tónushoz a leckékben még nincs írásjegy, ezért nem szól.</p>' : ''}`;
    el.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      btn.classList.add('is-playing');
      setTimeout(() => btn.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.8 });
    }));
    if (scroll) {
      const header = document.getElementById('header');
      const top = el.getBoundingClientRect().top - (header ? header.offsetHeight : 0) - 12;
      if (top < 0 || top > window.innerHeight * 0.6) {
        const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(0, window.pageYOffset + top), behavior: calm ? 'auto' : 'smooth' });
      }
    }
  }

  function renderTips() {
    const el = document.getElementById('pyTips');
    if (!el) return;
    const tips = [
      ['zh · ch · sh · r', 'A nyelv hegye hátrahajlik a szájpadlás felé. zh ≈ kemény „dzs", ch ≈ kemény „cs" erős lehelettel, sh ≈ „s", r ≈ „zs"-szerű, gyenge hang.'],
      ['z · c · s', 'A nyelv a fogak mögött marad. z ≈ „dz", c ≈ magyar „c", de erős lehelettel, s ≈ „sz".'],
      ['j · q · x', 'A nyelv a szájpadlás közepéhez simul, az ajak kissé széthúzva. j ≈ lágy „dzs", q ≈ lágy „cs" lehelettel, x ≈ „sz" és „s" közötti hang. Csak i és ü előtt állnak.'],
      ['b · d · g — p · t · k', 'A b, d, g nem zöngés, mint a magyarban: inkább lehelet nélküli p, t, k. A p, t, k utána erős lehelettel szól — tartsd a szád elé a tenyered, és érezni fogod.'],
      ['ü', 'Mint a magyar ü. A j, q, x és y után a pontjai elmaradnak (ju, qu, xu, yu), az n és l után megmaradnak (nǚ, lǜ). Gépeléskor v-vel vagy u:-tal írd.'],
      ['zhi · chi · shi · ri · zi · ci · si', 'Az i itt nem „i": a mássalhangzó zümmögő, magánhangzószerű folytatása. A nyelv nem mozdul el.']
    ];
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">Figyelj ezekre</h2>
        <p class="tone-chart-sub">A magyar fülnek nehéz párok és a pinyin-írás buktatói.</p>
      </div>
      <dl class="py-tip-list">
        ${tips.map(t => `<div class="py-tip"><dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd></div>`).join('')}
      </dl>
      <p class="tone-chart-note"><strong>Hogyan gépelj?</strong> Számmal a szótag után (ni3 hao3; a semleges tónus 5 vagy semmi), vagy ékezettel (nǐ hǎo). Az ü helyett írhatsz v-t.</p>`;
  }

  /* ── D) Fejléc-statisztika + lobbi ─────────────── */
  function renderStatsBar() {
    if (!window.HanziFlowStats) return;
    const sess = HanziFlowStats.getSessions().filter(s => s.module === 'pinyin');
    const n = sess.reduce((k, s) => k + (s.questionCount || 0), 0), good = sess.reduce((k, s) => k + (s.correctCount || 0), 0);
    HanziFlowPractice.stats('pyStatsBar', [[n, 'beírás'], [n && Math.round(good / n * 100) + '%', 'pontosság']]);
  }

  function renderLobby() {
    HanziFlowPractice.lobby(document.getElementById('pyLobby'), {
      startId: 'pyStart',
      count: settings.cardCount, pickCount: n => { settings.cardCount = n; }, save: saveSettings, start: startRound,
      groups: [
        { attr: 'mode', label: 'Mód', kind: 'list', value: settings.mode, pick: v => { settings.mode = v; }, items: [
          { id: 'write',   name: 'Beírás',   sub: 'látod az írásjegyet: írd be a pinyint' },
          { id: 'dictate', name: 'Diktálás', sub: 'hallod a szót: írd le pinyinnel' }] },
        { attr: 'level', label: 'Szavak', kind: 'chips', value: settings.level, pick: v => { settings.level = v; },
          items: LEVELS.map(l => ({ id: l.id, name: l.name, sub: l.sub + ' · ' + poolFor(l.id).length + ' szó' })) },
        { attr: 'tones', label: 'Számítson a tónus?', kind: 'custom', value: settings.tones ? '1' : '0', pick: v => { settings.tones = v === '1'; }, items: [
          { id: '1', name: 'Tónussal' }, { id: '0', name: 'Tónus nélkül' }] }]
    });
  }

  /* ── E) Kör ────────────────────────────────────── */
  const run = {
    inLobby: true, cards: [], cardIdx: 0,
    score: 0, streak: 0, bestStreak: 0, results: [],
    submitted: false, roundStartTs: 0, advanceTimer: null
  };

  function startRound() {
    const pool = poolFor(settings.level);
    if (!pool.length) return;
    let queue = shuffle(pool);
    while (queue.length < settings.cardCount) queue = queue.concat(shuffle(pool));
    run.cards = queue.slice(0, settings.cardCount).map(w => ({ item: w }));
    run.cardIdx = 0; run.score = 0; run.streak = 0; run.bestStreak = 0; run.results = [];
    run.roundStartTs = Date.now();
    run.inLobby = false;
    HanziFlowRound.begin(function () {
      return { module: 'pinyin', mode: settings.mode, results: run.results, score: run.score, startTs: run.roundStartTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['pyLobby', 'pyChart', 'pyTips'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('pyRuntime').classList.remove('hidden');
    const sEl = document.getElementById('pySummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
  }

  function updateHeader() {
    const total = run.cards.length;
    document.getElementById('pyScore').textContent = run.score;
    document.getElementById('pyStreak').textContent = run.streak;
    document.getElementById('pyCardCount').textContent = `Kártya ${Math.min(run.cardIdx + 1, total)} / ${total}`;
    document.getElementById('pyProgressFill').style.width = `${total ? (run.cardIdx / total) * 100 : 0}%`;
  }

  function play(text, speed, btn) {
    if (!window.HanziFlowAudio) return audioFailed();
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 1600); }
    try { HanziFlowAudio.play(text, { speed: speed, onError: audioFailed }); } catch (e) { audioFailed(); }
  }
  function audioFailed() {
    if (settings.mode !== 'dictate') return;               // beírásnál a hang csak ráadás
    const el = document.getElementById('pyNoAudio');
    if (el) el.classList.remove('hidden');
  }

  function renderCard() {
    run.submitted = false;
    updateHeader();
    const fb = document.getElementById('pyFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.cardIdx];
    const it = card.item;
    const dictate = settings.mode === 'dictate';
    const level = LEVELS.find(l => l.id === settings.level) || LEVELS[0];
    const sylCount = P.parse(it.expected).length;
    const keys = [1, 2, 3, 4].map(t => `
      <button class="py-key tone-k${t}" type="button" data-ins="${t}" aria-label="${t}. tónus">${esc(P.toMarked('a' + t))}<small>${t}</small></button>`).join('') +
      '<button class="py-key" type="button" data-ins="v" aria-label="ü (v)">ü<small>v</small></button>';

    const prompt = dictate ? `
        <div class="kana-task">Írd le pinyinnel, amit hallasz!</div>
        <div class="lq-listen">
          <button class="lq-listen-btn" id="pyPlay" type="button" aria-label="Lejátszás">${PLAY}</button>
          <button class="btn btn-ghost lq-listen-slow" id="pySlow" type="button">Lassabban</button>
        </div>` : `
        <div class="py-zh" lang="zh-CN">${esc(it.zh)}</div>
        <div class="py-hu">${esc(it.hu)}</div>
        <div class="kana-task">Hogyan írjuk pinyinnel?</div>`;

    document.getElementById('pyCard').innerHTML = `
      <div class="cj-prompt">
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">${dictate ? 'Diktálás' : 'Beírás'}</span><span class="cj-pe-dot">·</span>${esc(level.name)}<span class="cj-pe-dot">·</span>${sylCount} szótag</div>
        ${prompt}
        <p class="tone-noaudio hidden" id="pyNoAudio">A hang most nem szól. Ezt a kártyát a „Nem tudom" gombbal átugorhatod, vagy válts a Beírás módra.</p>
      </div>
      <form class="py-answer" id="pyForm" novalidate>
        <label class="sr-only" for="pyInput">A szó pinyinje</label>
        <input class="py-input" id="pyInput" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"
               placeholder="${dictate ? 'pl. xue2sheng' : 'pl. ni3 hao3 vagy nǐ hǎo'}" />
        <div class="py-keys" aria-label="Tónus és ü beírása">${keys}</div>
        <div class="py-preview" id="pyPreview" aria-live="polite"></div>
        <button class="btn btn-primary py-submit" type="submit">Ellenőrzés</button>
      </form>
      <button class="dont-know-btn" type="button">Nem tudom</button>`;

    const input = document.getElementById('pyInput');
    const preview = document.getElementById('pyPreview');
    function onInput() {
      const v = input.value;
      if (!v.trim()) {
        preview.textContent = '';
        input.classList.remove('is-ok', 'is-off');
        return;
      }
      preview.textContent = P.toMarked(v);                 // csak textContent: a beírás nem HTML
      const st = P.checkLive(v, it.expected);
      input.classList.toggle('is-off', !st.ok);
      input.classList.toggle('is-ok', st.ok && st.done);
    }
    input.addEventListener('input', onInput);
    document.querySelectorAll('#pyCard .py-key').forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      const s = input.selectionStart == null ? input.value.length : input.selectionStart;
      const e = input.selectionEnd == null ? s : input.selectionEnd;
      input.setRangeText(btn.dataset.ins, s, e, 'end');
      input.focus();
      onInput();
    }));
    document.getElementById('pyForm').addEventListener('submit', ev => {
      ev.preventDefault();
      if (run.submitted) return;
      if (!input.value.trim()) { input.focus(); return; }
      submit(card, input.value);
    });
    document.querySelector('#pyCard .dont-know-btn').addEventListener('click', () => {
      if (run.submitted) return;
      lockCard();
      finalize(card, false, { dontKnow: true });
    });

    const playBtn = document.getElementById('pyPlay');
    if (playBtn) {
      playBtn.addEventListener('click', () => play(it.zh, 0.85, playBtn));
      document.getElementById('pySlow').addEventListener('click', () => play(it.zh, 0.6, playBtn));
      play(it.zh, 0.85, playBtn);
    }
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
  }

  function lockCard() {
    const input = document.getElementById('pyInput');
    if (input) { input.disabled = true; input.blur(); }
    document.querySelectorAll('#pyCard button').forEach(b => {
      if (b.id !== 'pyPlay' && b.id !== 'pySlow') b.disabled = true;
    });
  }

  function submit(card, value) {
    const res = P.check(value, card.item.expected);
    const ok = res.status === 'correct' ||
      (!settings.tones && (res.status === 'tone' || res.status === 'notone'));
    lockCard();
    const input = document.getElementById('pyInput');
    if (input) input.classList.add(ok ? 'is-right' : 'is-wrong');
    finalize(card, ok, { res: res, given: value });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    const it = card.item;
    if (ok) { run.score += 10; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); }
    else    { run.streak = 0; }
    const code = ok ? null : (info.dontKnow ? 'dont_know' : info.res.status);
    run.results.push({ item: it.zh, correct: ok, errorCode: code });
    document.getElementById('pyScore').textContent = run.score;
    document.getElementById('pyStreak').textContent = run.streak;
    play(it.zh, 0.85);                                     // a válasz után a szó meg is szól
    renderFeedback(card, ok, info);
    if (ok && info.res && info.res.status === 'correct') {
      run.advanceTimer = setTimeout(advance, AUTO_ADVANCE_MS);
    }
  }

  function renderFeedback(card, ok, info) {
    const it = card.item;
    const res = info.res;
    const fb = document.getElementById('pyFeedback');
    const isLast = run.cardIdx + 1 >= run.cards.length;
    const auto = ok && res && res.status === 'correct';

    let mark = '🤔', title = 'Nézzük meg együtt', cls = 'pr-fb-wrong';
    if (info.dontKnow) { mark = '💡'; title = 'Ez a helyes'; cls = 'pr-fb-dontknow'; }
    else if (res.status === 'correct') { mark = '✅'; title = 'Pontosan!'; cls = 'pr-fb-correct'; }
    else if (res.status === 'tone') { mark = '🎵'; title = ok ? 'Betűre jó — a tónus még nem pontos' : 'Betűre jó, de a tónus nem stimmel'; cls = ok ? 'pr-fb-correct' : 'pr-fb-dontknow'; }
    else if (res.status === 'notone') { mark = '🎵'; title = ok ? 'Betűre jó!' : 'Betűre jó — írd hozzá a tónusokat is'; cls = ok ? 'pr-fb-correct' : 'pr-fb-dontknow'; }

    // a helyes alak szótagonként: zöld = jó, borostyán = csak a tónus rossz, piros = a betűk rosszak
    const rows = info.dontKnow
      ? P.parse(it.expected).map(s => ({ expected: s, base: true, tone: true }))
      : res.syllables.filter(r => r.expected);
    const chips = rows.map(r => {
      const state = info.dontKnow ? '' : (r.base && r.tone ? ' is-ok' : r.base ? ' is-tone' : ' is-bad');
      return `<span class="py-chip${state}">${esc(marked(r.expected))}</span>`;
    }).join('');
    const toneTips = (!info.dontKnow && res.status !== 'wrong')
      ? res.syllables.filter(r => r.expected && r.base && !r.tone).map(r =>
          `${esc(marked(r.expected))}: ${r.expected.tone ? r.expected.tone + '. tónus' : 'semleges'} (nálad: ${r.given && r.given.tone ? r.given.tone + '.' : 'nincs'})`)
      : [];

    fb.className = 'conj-feedback ' + cls;
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${mark}</span>
        <span class="pr-fb-title">${title}</span>
      </div>
      <div class="pr-fb-explain">
        <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span>
          <span class="pfe-text"><span class="py-chips">${chips}</span><br><strong lang="zh-CN">${esc(it.zh)}</strong> — ${esc(it.hu)}</span></div>
        ${info.given !== undefined && res.status !== 'correct' ? `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text py-mine" id="pyMine"></span></div>` : ''}
        ${toneTips.length ? `<div class="pfe-row pfe-context"><span class="pfe-label">Tónus</span><span class="pfe-text">${toneTips.join('<br>')}</span></div>` : ''}
      </div>
      <div class="tone-fb-actions"><button class="btn btn-outline" id="pyAgain" type="button">${HanziFlowPractice.PLAY} Meghallgatom</button></div>
      ${auto ? '' : `<button class="btn btn-primary cj-next" id="pyNext" type="button">${isLast ? 'Eredmények' : 'Következő'}</button>`}`;
    const mine = document.getElementById('pyMine');
    if (mine) mine.textContent = P.toMarked(info.given);  // a beírás: csak textContent
    document.getElementById('pyAgain').addEventListener('click', () => play(it.zh, 0.7));
    const next = document.getElementById('pyNext');
    if (next) { next.addEventListener('click', advance); try { next.focus({ preventScroll: true }); } catch (e) {} }
    fb.classList.remove('hidden');
  }

  function advance() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    run.cardIdx++;
    if (run.cardIdx >= run.cards.length) showSummary();
    else renderCard();
    HanziFlowRound.scrollToRound();
  }

  /* ── F) Összesítő ──────────────────────────────── */
  function showSummary() {
    HanziFlowStats.recordSession({
      module: 'pinyin', mode: settings.mode,
      results: run.results, score: run.score, startTs: run.roundStartTs
    });
    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const toneMiss = run.results.filter(r => r.errorCode === 'tone' || r.errorCode === 'notone').length;
    const missed = run.cards.filter((c, i) => run.results[i] && !run.results[i].correct).map(c => c.item);
    const uniq = [];
    missed.forEach(w => { if (uniq.indexOf(w) < 0) uniq.push(w); });

    document.getElementById('pyCard').innerHTML = '';
    const fb = document.getElementById('pyFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('pyProgressFill').style.width = '100%';
    HanziFlowPractice.summary('pySummary', {
      correct: correct, total: total, pre: 'py', back: 'Vissza a táblához', again: startRound, close: backToLobby,
      note: toneMiss ? toneMiss + ' szónál a betűk jók voltak, csak a tónus nem — a Tónus-tréner segít.' : '',
      missed: uniq.slice(0, 8).map(w => ({ html: '<span lang="zh-CN">' + esc(w.zh) + '</span>', hu: P.toMarked(w.expected), say: w.zh }))
    });
    if (pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan kör!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLobby() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLobby = true; run.cards = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');   // → a kör-őr elmenti a részeredményt
    document.getElementById('pyRuntime').classList.add('hidden');
    ['pyLobby', 'pyChart', 'pyTips'].forEach(id => document.getElementById(id).classList.remove('hidden'));
    renderStatsBar(); renderLobby();
  }

  /* ── G) Init ───────────────────────────────────── */
  document.getElementById('pyExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!confirm('Biztosan kilépsz a körből?')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderChart();
  renderTips();

  window._pinyin = { WORDS, spell, poolFor, settings, run, startRound, submit: v => submit(run.cards[run.cardIdx], v) };
}



/* ====================================================
   9c3a. KÍNAI SZÖVEG A MODULOKBAN (HanziFlowZh)
   ----------------------------------------------------
   A {汉字|hàn·zì} jelölést alakítja HTML-lé, a lecke-oldal szabályai szerint:
     rich(s)     ruby: a pinyin az írásjegyek fölött (kártyák, példák)
     prose(s)    folyó szöveg: a pinyin a szó után, színezve (szabályok, magyarázatok)
     reading(s)  felolvasáshoz: csak az írásjegyek
   A jelöletlen írásjegyek is lang="zh-CN" alá kerülnek. A Mérőszavak és a Mondat-Mester használja.
   ==================================================== */
const HanziFlowZh = (function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // {汉字|hàn·zì} jelölés, mint a leckékben: ha a pinyin tagjai annyian vannak, ahány írásjegy, írásjegyenként áll fölötte
  const RB = /\{([^|{}]+)\|([^|{}]+)\}/g;
  const rubyWord = (zh, py) => {
    const chars = Array.from(zh), parts = py.trim().split(/[\s·]+/);
    const one = (z, p) => '<ruby>' + esc(z) + '<rt>' + esc(p.replace(/·/g, '')) + '</rt></ruby>';
    const words = chars.length > 1 && parts.length === chars.length ? null : splitWords(zh, py);
    const inner = (chars.length > 1 && parts.length === chars.length)
      ? chars.map((c, i) => one(c, parts[i])).join('')
      : words ? words.map(w => w.py ? one(w.zh, w.py).replace('<ruby>', '<wbr><ruby class="rb-w">') : esc(w.zh)).join('') : one(zh, py);
    return '<wbr><span lang="zh-CN"' + (chars.length <= 4 ? ' class="zh-w"' : '') + '>' + inner + '</span>';   // egy szó nem törik ketté a sor végén, de két szó közt törhet (<wbr>)
  };
  // Egész mondat egyetlen jelölésben ({我是学生|wǒ shì xuésheng}): szavakra bontjuk, hogy a sor a szavak közt
  // törhető legyen (egyetlen ruby nem törik, és telefonon kilógna). Egy pinyin-szó annyi írásjegy, ahány
  // magánhangzó-csoport van benne (a szótagokat az aposztróf és a · is elválasztja); az erhua 儿 a szóhoz tartozik.
  // Ha a végén nem jön ki pontosan, null: marad egyben.
  const VOWELS = /[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+/gi;
  function splitWords(zh, py) {
    if (!/\s/.test(py.trim())) return null;
    const chars = Array.from(zh), isZh = c => /[\u3400-\u9fff〇]/.test(c || ''), out = [];
    let i = 0;
    const punct = () => { while (i < chars.length && !isZh(chars[i])) { if (/[\p{L}\p{N}&]/u.test(chars[i])) return false; out.push({ zh: chars[i++] }); } return true; };
    for (const raw of py.trim().split(/\s+/)) {
      const w = raw.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
      if (!w) continue;
      if (!punct()) return null;
      let n = (w.match(VOWELS) || [w]).length, z = '';
      while (n-- > 0) { if (!isZh(chars[i])) return null; z += chars[i++]; }
      if (/r$/i.test(w) && chars[i] === '儿') z += chars[i++];
      out.push({ zh: z, py: w });
    }
    return punct() && i === chars.length ? out : null;
  }
  const wrapZh = t => esc(t).replace(/[\u3400-\u9fff]+/g, m => '<span lang="zh-CN">' + m + '</span>');
  // A folyó szövegben (szabály, magyarázat) a pinyin a szó után áll, nem fölötte: így nem szakadnak szét a sorok.
  const inlineWord = (zh, py) => '<span lang="zh-CN">' + esc(zh) + '</span> <span class="zh-pyi">' + esc(py.replace(/·/g, '')) + '</span>';
  // jelölt szöveg → HTML: a jelölésből ruby (vagy sorközi pinyin), a jelöletlen írásjegyek lang="zh-CN" alá
  function markup(s, word) {
    s = String(s);
    let out = '', last = 0;
    s.replace(RB, (m, zh, py, at) => { out += wrapZh(s.slice(last, at)) + word(zh, py); last = at + m.length; return m; });
    return out + wrapZh(s.slice(last));
  }
  // Az írásjel az előtte álló írásjeggyel együtt törik: a böngésző a ruby után engedné a sortörést, és a „。"
  // egyedül kerülne a következő sor elejére.
  const keepPunct = html => html.replace(/(<ruby[^>]*>(?:(?!<\/ruby>).)*<\/ruby>)((?:<\/span>)?)([，。！？、；：”’）]+)/g, '<span class="zh-nb">$1$3</span>$2');
  const rich = s => keepPunct(markup(s, rubyWord)).replace(/([“‘（《「])<wbr>/g, '$1');      // nyitó írásjel után nem törik
  const prose = s => markup(s, inlineWord);
  const reading = s => String(s).replace(RB, '$1').replace(/[\s　＿…]/g, '');   // felolvasásra: az írásjegyek
  const tok = (zh, py) => '{' + zh + '|' + py + '}';

  return { esc: esc, RB: RB, splitWords: splitWords, keepPunct: keepPunct, rubyWord: rubyWord, inlineWord: inlineWord, rich: rich, prose: prose, reading: reading, tok: tok };
})();


/* ====================================================
   A gyakorló oldalak közös kerete (Tónus-tréner, Pinyin-tábla, Mérőszavak, Mondat-Mester, Dátum/idő/pénz)
   ----------------------------------------------------
     summary(id, o), ring(jó, összes)  a kör vége; a gyűrűt a leckekör és a szókincskör is ezt használja
     stats(id, [[szám, felirat], …])   a fejléc alsó sora; a 0 értékű tagok kimaradnak
     lobby(el, o)                      módválasztó + szint vagy téma + indítás; a többi az „enhance" révén a Testreszabásba kerül
       o.groups: [{ attr, label, kind: 'list' | 'chips' | 'custom', items: [{ id, name, sub? }], value, pick(id) }]
         list = soronként egy mód leírással · chips = tömör választó, a felirata mellett a kiválasztott leírása · custom = a Testreszabásban
       o.count, o.pickCount(n) (elhagyható), o.startId, o.start(), o.save()
       elhagyható: o.title, o.startLabel(), o.extra (html a választók alatt), o.redraw() — ha egy választás a többit is megváltoztatja
   A gombok data-<attr> azonosítója és „active" osztálya szerződés: az út lépései és a tesztek erre épülnek.
   ==================================================== */
const HanziFlowPractice = (function () {
  const { esc, prose } = HanziFlowZh;
  function stats(id, parts) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = parts.filter(p => p[0]).map(p => `<span><strong>${esc(p[0])}</strong> ${esc(p[1])}</span>`).join('');
  }
  function lobby(el, o) {
    const button = (g, x) => {
      const on = x.id === g.value;
      return g.kind === 'custom'
        ? `<button class="ml-count-btn${on ? ' active' : ''}" data-${g.attr}="${esc(x.id)}" aria-pressed="${on}" type="button">${esc(x.name)}</button>`
        : `<button class="cj-mode-btn${on ? ' active' : ''}" data-${g.attr}="${esc(x.id)}" aria-pressed="${on}" type="button"><span class="cj-m-name">${esc(x.name)}</span>${g.kind === 'list' ? `<span class="cj-m-sub">${prose(x.sub)}</span>` : ''}</button>`;
    };
    const now = g => g.items.find(x => x.id === g.value) || g.items[0];
    const groups = !o.pickCount ? o.groups : o.groups.concat({ attr: 'count', label: 'Kártyák száma', kind: 'custom', value: String(o.count), items: [10, 20, 40].map(n => ({ id: String(n), name: String(n) })), pick: v => o.pickCount(+v) });
    el.innerHTML = `
      <h2 class="lobby-title">${esc(el.dataset.title = o.title || 'Mit gyakorolnál?')}</h2>
      ${groups.map(g => `
      <div class="lobby-section">
        ${g.kind === 'list' ? '' : `<div class="lobby-section-label">${esc(g.label)}${g.kind === 'chips' && g.items[0].sub ? `<span class="pr-note" data-note="${g.attr}" aria-live="polite"></span>` : ''}</div>`}
        <div class="${g.kind === 'custom' ? 'ml-count-presets' : 'cj-mode-row pr-' + g.kind}" data-n="${g.items.length}" role="group" aria-label="${esc(g.label)}">${g.items.map(x => button(g, x)).join('')}</div>
      </div>`).join('')}
      ${o.extra ? `<div class="lobby-section" data-lobby-keep>${o.extra}</div>` : ''}
      <button class="btn btn-primary ml-start" id="${o.startId}" type="button"></button>`;
    const refresh = () => {
      const count = o.pickCount ? groups[groups.length - 1].value + ' kártya' : '';
      document.getElementById(o.startId).textContent = o.startLabel ? o.startLabel() : 'Indítás — ' + count;
      groups.forEach(g => { const note = el.querySelector(`[data-note="${g.attr}"]`); if (note) note.innerHTML = prose(now(g).sub); });
      el.dataset.now = (count ? [count] : []).concat(groups.filter(g => g.kind === 'custom' && g.attr !== 'count').map(g => now(g).now || now(g).name.toLowerCase())).join(' · ');
      const sub = el.querySelector('.lcs-sub');
      if (sub) sub.textContent = el.dataset.now;
    };
    groups.forEach(g => {
      const all = el.querySelectorAll(`[data-${g.attr}]`);
      all.forEach(btn => btn.addEventListener('click', () => {
        g.value = btn.dataset[g.attr]; g.pick(g.value);
        all.forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', b === btn); });
        o.save();
        if (o.redraw) { o.redraw(); const same = el.querySelector(`[data-${g.attr}="${g.value}"]`); if (same) same.focus({ preventScroll: true }); }
        else refresh();
      }));
    });
    document.getElementById(o.startId).addEventListener('click', o.start);
    refresh();
  }
  // a kör vége: gyűrű a találatokkal, jegyzet, gombok, alatta a hibák listája felolvasással
  const ring = (correct, total) => `<div class="summary-score" style="--p:${total ? Math.round(correct / total * 100) : 0}"><span>${correct} / ${total}</span></div>`;
  const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  function summary(id, o) {   // o: { correct, total, note (html), missed: [{ html, hu, say }], pre (a gombok azonosítójához), back, again(), close() }
    const el = document.getElementById(id), pct = o.total ? Math.round(o.correct / o.total * 100) : 0;
    el.classList.remove('hidden');
    el.innerHTML = `
      ${ring(o.correct, o.total)}
      <h3>Kör vége: ${pct}%</h3>
      ${o.note ? `<p class="lq-summary-note">${o.note}</p>` : ''}
      <div class="kana-summary-actions">
        <button class="btn btn-primary" id="${o.pre}RoundAgain" type="button">Még egy kör</button>
        <button class="btn btn-outline" id="${o.pre}Back" type="button">${esc(o.back)}</button>
      </div>
      ${o.missed.length ? `<h4 class="pr-missed-h">Nézd át még egyszer</h4><ul class="pr-missed">${o.missed.map((m, i) => `
        <li><span class="pr-missed-text"><span class="pr-missed-zh">${m.html}</span><span class="pr-missed-hu">${esc(m.hu)}</span></span>
          <button class="lp-ex-play" type="button" data-i="${i}" aria-label="Meghallgatom: ${esc(m.hu)}">${PLAY}</button></li>`).join('')}</ul>` : ''}`;
    document.getElementById(o.pre + 'RoundAgain').addEventListener('click', o.again);
    document.getElementById(o.pre + 'Back').addEventListener('click', o.close);
    el.querySelectorAll('.lp-ex-play').forEach(b => b.addEventListener('click', () => {
      b.classList.add('is-playing'); setTimeout(() => b.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(o.missed[b.dataset.i].say);
    }));
  }
  return { stats: stats, lobby: lobby, ring: ring, summary: summary, PLAY: PLAY };
})();


/* ====================================================
   Vizsgakeret: ami a dolgozatban és a próbavizsgában közös (js: initExamPage, initTestsPage)
   ----------------------------------------------------
     bar(pre, qs, idx, answered)    a felső sáv: hányadik kérdés, mennyi van kész
     map(o)                         a kérdések áttekintése; beadáskor ugyanez kérdez rá a kihagyottakra
     result(el, o)                  gyűrű, részeredmények, gombok; review(el, …): az átnézés, szűrővel
   ==================================================== */
const HanziFlowPaper = (function () {
  const { esc } = HanziFlowZh;
  let sheet = null;
  function close() { HanziFlowRound.closeSheet(); if (sheet) { const s = sheet; sheet = null; s.remove(); } }
  function bar(pre, qs, idx, answered) {
    const done = qs.filter(answered).length;
    document.getElementById(pre + 'Count').textContent = `Kérdés ${idx + 1} / ${qs.length}`;
    document.getElementById(pre + 'ProgressFill').style.width = `${(done / qs.length) * 100}%`;
    document.getElementById(pre + 'Map').setAttribute('aria-label', `Kérdések áttekintése, ${done} / ${qs.length} megválaszolva`);
  }
  function map(o) {   // o: { qs, idx, answered(q), part(q) → a rész neve, go(i), submit(), asking }
    close();
    const open = o.qs.filter(q => !o.answered(q)).length, parts = [];
    o.qs.forEach((q, i) => {
      const name = o.part(q);
      if (!parts.length || parts[parts.length - 1].name !== name) parts.push({ name: name, items: [] });
      parts[parts.length - 1].items.push([q, i]);
    });
    const el = document.createElement('dialog');
    el.className = 'paper-sheet';
    el.setAttribute('aria-labelledby', 'paperSheetT');
    el.innerHTML = `
      <h2 class="paper-sheet-t" id="paperSheetT">${open ? (o.asking ? `${open} kérdésre még nem válaszoltál` : 'Kérdések') : 'Minden kérdésre válaszoltál'}</h2>
      <p class="paper-sheet-p">${open ? 'A szaggatott keretes még üres. Koppints egy számra, és odaugrom.' : 'Beadhatod, vagy egy számra koppintva még átnézheted.'}</p>
      ${parts.map(p => `
      <h3 class="paper-part">${esc(p.name)}</h3>
      <div class="paper-nums">${p.items.map(([q, i]) => `<button type="button" class="paper-num${o.answered(q) ? ' is-done' : ''}${i === o.idx ? ' is-here' : ''}" data-i="${i}"${i === o.idx ? ' aria-current="true"' : ''} aria-label="${i + 1}. kérdés, ${o.answered(q) ? 'megválaszolva' : 'még üres'}">${i + 1}</button>`).join('')}</div>`).join('')}
      <div class="paper-sheet-actions">
        <button class="btn ${o.asking || !open ? 'btn-outline' : 'btn-primary'}" id="paperBack" type="button" autofocus>Folytatom</button>
        ${o.asking || !open ? `<button class="btn btn-primary" id="paperSubmit" type="button">${open ? 'Beadom így' : 'Beadom'}</button>` : ''}
      </div>`;
    document.body.appendChild(el);
    sheet = el;
    el.addEventListener('close', close);
    el.addEventListener('click', e => { if (e.target === el) close(); });
    el.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { close(); o.go(+b.dataset.i); }));
    el.querySelector('#paperBack').addEventListener('click', close);
    const submit = el.querySelector('#paperSubmit');
    if (submit) submit.addEventListener('click', () => { close(); o.submit(); });
    el.showModal();
  }
  // o: { pre, title, sub, ring (html), verdict, pass, notes: [szöveg], parts: [{ name, text, pct }], again, back (feliratok) }
  function result(el, o) {
    el.classList.remove('hidden');
    el.innerHTML = `
      <div class="ex-result">
        <h2 class="ex-result-title">${esc(o.title)}</h2>
        ${o.sub ? `<p class="ex-note">${esc(o.sub)}</p>` : ''}
        ${o.ring}
        <div class="ex-verdict ${o.pass ? 'is-pass' : 'is-fail'}">${esc(o.verdict)}</div>
        ${o.notes.map(n => `<p class="ex-note">${esc(n)}</p>`).join('')}
        <div class="kana-summary-actions">
          <button class="btn btn-primary" id="${o.pre}ReviewBtn" type="button">Válaszok átnézése</button>
          <button class="btn btn-outline" id="${o.pre}Again" type="button">${esc(o.again)}</button>
        </div>
        <button class="btn btn-ghost" id="${o.pre}Back" type="button">${esc(o.back)}</button>
        <div class="ex-secs">${o.parts.map(x => `
          <div class="ex-sec">
            <div class="ex-sec-top"><span class="ex-sec-name">${esc(x.name)}</span><span class="ex-sec-score">${esc(x.text)}</span></div>
            <div class="round-progress-bar"><div class="round-progress-fill" style="width: ${x.pct}%"></div></div>
          </div>`).join('')}
        </div>
      </div>
      <div class="ex-review hidden" id="${o.pre}Review"></div>`;
  }
  // az átnézés: fent a szűrő (alapból csak a hibák), alatta a kérdések; a kiszűrt sor is a lapon marad
  function review(el, rows, wrong, total) {
    const only = wrong > 0;
    el.innerHTML = `
      <div class="ex-review-top"><h2 class="ex-review-h">A válaszaid</h2>
        ${wrong && wrong < total ? `<div class="hf-switch" role="group" aria-label="Melyik kérdések látszanak"><button type="button" data-only="1" class="active" aria-pressed="true">Hibás (${wrong})</button><button type="button" data-only="" aria-pressed="false">Mind (${total})</button></div>` : ''}</div>
      <div class="ex-rlist">${rows}</div>`;
    el.classList.toggle('only-bad', only);
    el.classList.remove('hidden');
    el.querySelectorAll('[data-only]').forEach(b => b.addEventListener('click', () => {
      el.classList.toggle('only-bad', !!b.dataset.only);
      el.querySelectorAll('[data-only]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    }));
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return { close: close, bar: bar, map: map, result: result, review: review };
})();


/* ====================================================
   9c5. SZÓKINCS (pages/vocab.html)
   ----------------------------------------------------
   Adatok: js/data/vocab.js (szavak) + vocab-examples.js (példamondatok); haladás és ütemezés: HanziFlowVocab (js/vocab.js).
     · Nyitó nézet: a mai kör, beállítások, szintenkénti állapot, szólista leckénként, keresés; a szóra koppintva szólap.
     · Kör: kártya (írásjegy → jelentés · jelentés → írásjegy · hang → jelentés), négy önértékelő válasz. Minden válasz azonnal
       mentődik. Az ütemezést egy körben az első válasz dönti el; az „Újra" szó a körben visszajön, de az már nem számít bele.
   ==================================================== */
function initVocabPage() {
  const V = HanziFlowVocab, { esc, rubyWord, rich, reading } = HanziFlowZh;
  const LEVELS = HANZIFLOW_LEVEL_WORDS, UNITS = HANZIFLOW_PATH_UNITS;
  const $ = id => document.getElementById(id);
  const PLAY = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const STATUS = { known: 'Tudom', learn: 'Tanulom', hard: 'Nehéz', new: 'Új' };
  const DIRS = { zh: ['Írásjegy → jelentés', 'Mit jelent?'], hu: ['Jelentés → írásjegy', 'Hogy van kínaiul?'], audio: ['Hang → jelentés', 'Mit hallasz?'] };
  const GRADES = [[1, 'Újra'], [2, 'Nehéz'], [3, 'Jó'], [4, 'Könnyű']];
  const PAGE = 60, AGAIN_AFTER = 3, FLIP_GUARD_MS = 250;

  /* ── A) Szavak ── */
  const plainPy = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const squash = s => plainPy(s).replace(/[\s·'’]/g, '');
  const same = {};
  const WORDS = HANZIFLOW_VOCAB.map((w, i) => {
    const x = { id: V.wordId(w), zh: w[0], raw: w[1], py: V.pinyin(w[1]), hu: w[2], lessons: w[3], pos: w[4] || '',
      ex: HANZIFLOW_VOCAB_SENTENCES[HANZIFLOW_VOCAB_EXAMPLES[i]] || null };
    (same[x.zh] = same[x.zh] || []).push(x);
    x.find = [squash(x.raw), plainPy(x.hu)];
    return x;
  });
  const BY = {}; WORDS.forEach(w => { BY[w.id] = w; });
  const twins = w => same[w.zh].filter(x => x !== w);
  const levelOf = no => LEVELS.findIndex(l => no >= l.from && no < l.from + l.words.length);
  const lessonName = no => no ? LEVELS[levelOf(no)].name + ' · ' + (levelOf(no) ? no - LEVELS[levelOf(no)].from + 1 : no) + '. lecke' : 'Előkészítő';
  const unitTitle = no => (UNITS.find(u => u.steps.indexOf('l' + no + '-lesson') >= 0) || {}).title || '';
  // 90 napig napban: a négy válasz időköze így mindig megkülönböztethető
  const tenth = x => String(Math.round(x * 10) / 10).replace('.', ',');
  const span = d => d < 90 ? d + ' nap' : d < 365 ? tenth(d / 30.4) + ' hónap' : tenth(d / 365) + ' év';
  const inDays = d => d <= 0 ? 'ma' : d === 1 ? 'holnap' : span(d) + ' múlva';
  const zhSpan = t => '<span lang="zh-CN">' + esc(t) + '</span>';

  function say(text, btn) {
    const note = $('vcAudioNote');
    if (note) note.textContent = '';
    HanziFlowAudio.play(text, { speed: 0.85, onError: () => { const n = $('vcAudioNote'); if (n) n.textContent = 'A hang most nem érhető el.'; } });
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 700); }
  }
  // közös lejátszógomb-kezelő: data-say az egész oldalon
  $('vocabMain').addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, b); });

  /* ── B) A mai kör és a beállítások ── */
  const view = { level: 0, status: 'all', query: '', open: {}, shown: PAGE };
  function renderHero() {
    const s = V.summary(LEVELS, WORDS), cfg = V.settings(), n = s.due + s.fresh;
    const text = n ? (s.fresh ? 'Az új szavak az elvégzett és a kézzel felvett leckéidből jönnek.' : 'Azok a szavak, amelyek most kezdenének halványulni.')
      : s.waiting ? 'A mai adag megvan. Ha van kedved, vehetsz fel még új szavakat.'
      : s.started ? 'Ma nincs több szó.' + (s.nextDays ? ' A következő ismétlés ' + inDays(s.nextDays) + ' jön.' : '')
      : 'Az első elvégzett leckéd szavai itt várnak majd. Ha egy lecke szavait már most tanulnád, lentebb felveheted.';
    const more = cfg.perDay || 10;
    $('vcHero').innerHTML = `
      <h1 class="module-page-title">Szókincs</h1>
      ${n || s.started ? `<div class="vc-today">
        <p><strong id="vcDue">${s.due}</strong><span>ismétlés</span></p>
        <p><strong id="vcFresh">${s.fresh}</strong><span>új szó</span></p>
      </div>` : ''}
      <p class="vc-hero-text">${text}</p>
      ${n ? `<button class="btn btn-sun btn-lg" id="vcStart" type="button">Mai kör indítása</button>`
        : s.waiting ? `<button class="btn btn-sun btn-lg" id="vcMore" type="button">Még ${Math.min(more, s.waiting)} új szó</button>`
        : s.started ? '' : `<a class="btn btn-sun btn-lg" href="#vcList">Leckét választok</a>`}`;
    if ($('vcStart')) $('vcStart').addEventListener('click', () => startRound(0));
    if ($('vcMore')) $('vcMore').addEventListener('click', () => startRound(more));
    const label = $('vcSetLabel');
    if (label) label.textContent = DIRS[cfg.dir][0] + ' · napi ' + cfg.perDay + ' új szó · ' + cfg.size + ' szavas kör';
  }
  function renderSettings() {
    const cfg = V.settings();
    const group = (key, title, items) => `<fieldset class="vc-set"><legend>${title}</legend><div class="vc-choices">${items.map(([v, t]) =>
      `<button class="vc-choice" type="button" data-key="${key}" data-value="${v}" aria-pressed="${cfg[key] === v}">${t}</button>`).join('')}</div></fieldset>`;
    $('vcSettings').innerHTML = `
      <summary><span class="vc-set-title">Beállítások</span><span class="vc-set-now" id="vcSetLabel"></span></summary>
      <div class="vc-set-body">
        ${group('dir', 'Irány', Object.keys(DIRS).map(k => [k, DIRS[k][0]]))}
        ${group('perDay', 'Új szavak naponta', V.PER_DAY.map(n => [n, n ? String(n) : 'Egy sem']))}
        ${group('size', 'Egy kör legfeljebb', V.SIZES.map(n => [n, n + ' szó']))}
      </div>`;
    $('vcSettings').querySelectorAll('.vc-choice').forEach(b => b.addEventListener('click', () => {
      const cfg2 = V.settings(), v = b.dataset.value;
      cfg2[b.dataset.key] = b.dataset.key === 'dir' ? v : parseInt(v, 10);
      V.saveSettings(cfg2);
      $('vcSettings').querySelectorAll('[data-key="' + b.dataset.key + '"]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderHero();
    }));
  }

  /* ── C) Szintek és szólista ── */
  function renderLevels() {
    const s = V.summary(LEVELS, WORDS);
    $('vcLevels').innerHTML = s.levels.map((l, i) => `
      <button class="vc-level" type="button" data-level="${i}" aria-pressed="${i === view.level}">
        <strong>${l.name}</strong><span class="vc-level-n">${l.known + l.learn + l.hard + l.open} / ${l.all}</span>
        ${HanziFlowVocabBar(l)}
        <span class="sr-only">${l.known} szót tudsz, ${l.learn} tanulás alatt, ${l.hard} nehéz</span>
      </button>`).join('');
    $('vcLevels').querySelectorAll('.vc-level').forEach(b => b.addEventListener('click', () => {
      view.level = +b.dataset.level; view.query = ''; $('vcSearch').value = ''; view.shown = PAGE;
      $('vcLevels').querySelectorAll('.vc-level').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderList();
    }));
  }
  const wordRow = (w, st) => {
    const s = V.status(st.cards[w.id]);
    return `<li><button class="vc-word" type="button" data-id="${esc(w.id)}">
      <span class="vc-word-zh" lang="zh-CN">${esc(w.zh)}</span>
      <span class="vc-word-py">${esc(w.py)}${twins(w).length ? '<em>' + esc(w.pos) + '</em>' : ''}</span><span class="vc-word-hu">${esc(w.hu)}</span>
      <span class="vc-tag is-${s}">${STATUS[s]}</span></button></li>`;
  };
  function lessonBody(no) {
    const st = V.load(), open = V.openLessons(st), list = WORDS.filter(w => w.lessons.indexOf(no) >= 0);
    return `<div class="vc-lesson-acts">
        ${open[no] === 'done' ? '<p>Elvégezted, a szavai sorra kerülnek.</p>'
          : `<button class="btn btn-outline" type="button" data-add="${no}" data-on="${open[no] ? '' : '1'}">${open[no] ? 'Kiveszem a tanulásból' : 'Felveszem a szavait'}</button>`}
        <a class="btn btn-ghost" href="lesson.html?id=l${no}">Lecke megnyitása</a>
      </div><ul class="vc-words">${list.map(w => wordRow(w, st)).join('')}</ul>`;
  }
  function renderList() {
    const box = $('vcResults'), st = V.load();
    $('vcStatus').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === view.status)));
    if (view.query || view.status !== 'all') {
      const q = view.query, py = squash(q), hu = plainPy(q), hanzi = /[\u3400-\u9fff]/.test(q);
      const hits = WORDS.filter(w => (view.status === 'all' || V.status(st.cards[w.id]) === view.status) &&
        (q ? (hanzi ? w.zh.indexOf(q) >= 0 : (py && w.find[0].indexOf(py) === 0) || w.find[1].indexOf(hu) >= 0) : levelOf(w.lessons[0]) === view.level));
      box.innerHTML = `<p class="vc-count" role="status">${hits.length ? hits.length + ' szó' + (q ? ' minden szintről' : ', ' + LEVELS[view.level].name) : q ? 'Nincs ilyen szó a leckék szókincsében.' : 'Ezen a szinten most nincs ilyen szavad.'}</p>
        <ul class="vc-words">${hits.slice(0, view.shown).map(w => wordRow(w, st)).join('')}</ul>
        ${hits.length > view.shown ? '<button class="btn btn-outline vc-more" type="button" id="vcShowMore">Továbbiak</button>' : ''}`;
      if ($('vcShowMore')) $('vcShowMore').addEventListener('click', () => { view.shown += PAGE; renderList(); });
      return;
    }
    const L = LEVELS[view.level], open = V.openLessons(st);
    box.innerHTML = L.words.map((n, i) => {
      const no = L.from + i, all = WORDS.filter(w => w.lessons.indexOf(no) >= 0), got = all.filter(w => V.status(st.cards[w.id]) !== 'new').length;
      return `<details class="vc-lesson" data-no="${no}"${view.open[no] ? ' open' : ''}>
        <summary>${HanziFlowState.mark(got === all.length ? 'done' : got ? 'part' : 'none', got / all.length)}
          <span class="vc-lesson-t"><strong>${esc(unitTitle(no))}</strong><span>${lessonName(no)}${open[no] === 'added' ? ' · felvéve' : ''}</span></span>
          <span class="vc-lesson-n">${got} / ${all.length}<span class="sr-only"> szót ismételtél már</span></span></summary>
        <div class="vc-lesson-body">${view.open[no] ? lessonBody(no) : ''}</div></details>`;
    }).join('');
    box.querySelectorAll('.vc-lesson').forEach(d => d.addEventListener('toggle', () => {
      const no = +d.dataset.no;
      if (d.open === !!view.open[no] && d.querySelector('.vc-lesson-body').childElementCount) return;
      view.open[no] = d.open;
      d.querySelector('.vc-lesson-body').innerHTML = d.open ? lessonBody(no) : '';
    }));
  }
  $('vcResults').addEventListener('click', e => {
    const w = e.target.closest('.vc-word'), add = e.target.closest('[data-add]');
    if (w) openSheet(BY[w.dataset.id]);
    if (add) {
      const no = +add.dataset.add;
      V.addLesson(no, !!add.dataset.on);
      renderLobby();
      const again = document.querySelector('[data-add="' + no + '"]');
      if (again) again.focus();
    }
  });
  let typing = 0;
  $('vcSearch').addEventListener('input', () => { clearTimeout(typing); typing = setTimeout(() => { view.query = $('vcSearch').value.trim(); view.shown = PAGE; renderList(); }, 150); });
  $('vcStatus').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { view.status = b.dataset.status; view.shown = PAGE; renderList(); } });
  function renderLobby() { renderHero(); renderLevels(); renderList(); }

  /* ── D) Szólap ── */
  const exampleHtml = w => w.ex ? `<div class="vc-ex"><button class="vc-play" type="button" data-say="${esc(reading(w.ex[0]))}" aria-label="A mondat meghallgatása">${PLAY}</button>
      <p class="vc-ex-zh">${rich(w.ex[0])}</p><p class="vc-ex-hu">${esc(w.ex[1])}</p></div>` : '';
  const glyphs = w => `<div class="vc-glyphs" lang="zh-CN" data-n="${Math.min(5, Array.from(w.zh).length)}">${Array.from(w.zh).map(c => '<span>' + esc(c) + '</span>').join('')}</div>`;
  function openSheet(w) {
    const box = $('vcSheet');
    const draw = () => {
      const st = V.load(), c = st.cards[w.id], s = V.status(c), open = V.openLessons(st), can = V.isFresh(w, c, open);
      const when = c && c.k ? 'Te jelölted meg: nem kerül sorra.'
        : V.seen(c) ? 'Következő ismétlés: ' + inDays(c.due - V.today()) + '. Eddig ' + c.n + ' válasz' + (c.l ? ', ebből ' + c.l + ' elfelejtett.' : '.')
        : can ? 'Új szóként hamarosan sorra kerül.' : 'A leckéje elvégzése után kerül sorra, vagy ha felveszed.';
      box.innerHTML = `
        <button class="vc-sheet-x" type="button" data-act="close" aria-label="Bezárás">✕</button>
        ${glyphs(w)}
        <h2 class="vc-sheet-t" id="vcSheetT"><span>${esc(w.py)}</span><button class="vc-play" type="button" data-say="${esc(w.zh)}" aria-label="A szó meghallgatása">${PLAY}</button></h2>
        <p class="vc-sheet-hu">${esc(w.hu)}${w.pos ? ' <em>' + esc(w.pos) + '</em>' : ''}</p>
        ${twins(w).map(x => `<button class="vc-twin" type="button" data-twin="${esc(x.id)}">Ugyanígy írva: ${esc(x.py)}, ${esc(x.hu)}${x.pos ? ' (' + esc(x.pos) + ')' : ''}</button>`).join('')}
        ${exampleHtml(w)}
        <p class="vc-audio-note" id="vcAudioNote" role="status"></p>
        <h3 class="vc-sheet-h">Ezekben a leckékben szerepel</h3>
        <ul class="vc-sheet-ls">${w.lessons.map(no => `<li><a href="lesson.html?id=l${no}">${HanziFlowState.mark(open[no] === 'done' ? 'done' : 'none')}<span>${lessonName(no)}</span><span>${esc(unitTitle(no))}</span></a></li>`).join('')}</ul>
        <p class="vc-sheet-s"><span class="vc-tag is-${s}">${STATUS[s]}</span> ${when}</p>
        <div class="vc-sheet-acts">
          <button class="btn btn-outline" type="button" data-act="k">${c && c.k ? 'Mégis tanulom' : 'Már tudom'}</button>
          ${s === 'new' && !w.lessons.some(no => open[no]) ? `<button class="btn btn-primary" type="button" data-act="a">${c && c.a ? 'Kiveszem' : 'Felveszem'}</button>` : ''}
        </div>`;
    };
    draw();
    box.onclick = e => {
      const b = e.target.closest('[data-act], [data-twin]'), c = V.load().cards[w.id] || {};
      if (e.target === box || (b && b.dataset.act === 'close')) { box.close(); return; }
      if (!b) return;
      if (b.dataset.twin) { openSheet(BY[b.dataset.twin]); return; }
      const act = b.dataset.act;
      V.flag(w, act, !c[act]);
      draw();
      const again = box.querySelector('[data-act="' + act + '"]');
      if (again) again.focus();
    };
    box.onclose = () => {
      HanziFlowAudio.stop();
      renderLobby();
      const row = Array.prototype.find.call(document.querySelectorAll('.vc-word'), x => x.dataset.id === w.id);
      if (row) row.focus({ preventScroll: true });
    };
    if (!box.open) box.showModal();
    box.scrollTop = 0;
  }

  /* ── E) Kör ── */
  const run = { active: false, queue: [], total: 0, results: [], missed: [], dir: 'zh', flipped: false, flipTs: 0, startTs: 0 };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // előbb az esedékesek (a legrégebbiek), a megmaradt helyre a mai új szavak a leckék sorrendjében, egyenletesen elosztva;
  // azonos írású új szóból egyszerre csak egy jön. extra > 0: a napi adagon felül kért új szavak
  function buildQueue(extra) {
    const st = V.load(), cfg = V.settings(), day = V.today(), open = V.openLessons(st), sum = V.summary(LEVELS, WORDS), used = {};
    const due = shuffle(WORDS.filter(w => V.isDue(st.cards[w.id], day))).sort((a, b) => st.cards[a.id].due - st.cards[b.id].due).slice(0, cfg.size);
    const left = Math.min(cfg.size - due.length, extra || sum.fresh);
    const added = w => (st.cards[w.id] || {}).a ? 0 : 1;
    const fresh = WORDS.filter(w => V.isFresh(w, st.cards[w.id], open)).sort((a, b) => added(a) - added(b)).filter(w => !used[w.zh] && (used[w.zh] = true)).slice(0, left);
    const out = due.slice(), gap = (due.length + fresh.length) / (fresh.length || 1);
    fresh.forEach((w, i) => out.splice(Math.min(out.length, Math.floor(i * gap)), 0, w));
    return out;
  }
  function startRound(extra) {
    const q = buildQueue(extra);
    if (!q.length) { renderLobby(); return; }
    const st = V.load();
    Object.assign(run, { active: true, queue: q.map(w => ({ w: w, isNew: !V.seen(st.cards[w.id]), again: false })), total: q.length, results: [], missed: [], dir: V.settings().dir, startTs: Date.now() });
    $('vcHero').classList.add('hidden');
    $('vcLobby').classList.add('hidden');
    $('vcRuntime').classList.remove('hidden');
    $('vcSummary').classList.add('hidden');
    $('vcCard').classList.remove('hidden');
    HanziFlowRound.begin(() => ({ module: 'vocab', mode: run.dir, results: run.results, score: known(), startTs: run.startTs, skipPath: true }));
    renderCard();
  }
  const known = () => run.results.filter(r => r.correct).length;
  function renderCard() {
    const it = run.queue[0], w = it.w, ambiguous = twins(w).length > 0, n = Array.from(w.zh).length;
    run.flipped = false;
    const done = run.total - run.queue.length;
    $('vcScore').textContent = known();
    $('vcCardCount').textContent = 'Szó ' + Math.min(run.total, done + 1) + ' / ' + run.total;
    $('vcProgressFill').style.width = done / run.total * 100 + '%';
    // azonos írású szavaknál a szófaj és a (pinyin nélküli) mondat mondja meg, melyikről van szó
    const hint = ambiguous ? `<p class="vc-hint">${esc(w.pos)}${w.ex && run.dir === 'zh' ? '<br/>' + zhSpan(reading(w.ex[0])) : ''}</p>` : '';
    const front = run.dir === 'zh' ? glyphs(w) + hint
      : run.dir === 'hu' ? `<p class="vc-ask-hu">${esc(w.hu)}</p><p class="vc-hint">${n} írásjegy${w.pos ? ' · ' + esc(w.pos) : ''}</p>`
      : `<button class="vc-listen" type="button" data-say="${esc(w.zh)}" aria-label="Lejátszás újra">${PLAY}</button>
         <div class="vc-listen-more">${w.ex ? `<button class="btn btn-outline" type="button" data-say="${esc(reading(w.ex[0]))}">Mondatban</button>` : ''}<button class="btn btn-ghost" type="button" id="vcShowZh">Írásjegy mutatása</button></div>`;
    $('vcCard').innerHTML = `
      <p class="vc-ask">${it.again ? 'Még egyszer' : it.isNew ? 'Új szó' : 'Ismétlés'} · ${DIRS[run.dir][1]}</p>
      <div class="vc-front">${front}</div>
      <div class="vc-back" id="vcBack" aria-live="polite"></div>
      <p class="vc-audio-note" id="vcAudioNote" role="status"></p>
      <div class="vc-actions" id="vcActions"><button class="btn btn-primary btn-lg vc-flip" id="vcFlip" type="button">Válasz mutatása</button></div>`;
    $('vcFlip').addEventListener('click', flip);
    if ($('vcShowZh')) $('vcShowZh').addEventListener('click', e => { const g = document.createElement('div'); g.innerHTML = glyphs(w) + hint; e.target.replaceWith(g); });
    $('vcFlip').focus({ preventScroll: true });
    if (run.dir === 'audio') say(w.zh);
  }
  function flip() {
    if (!run.active || run.flipped) return;
    run.flipped = true; run.flipTs = Date.now();
    const it = run.queue[0], w = it.w, o = V.preview(V.load().cards[w.id]);
    if (run.dir !== 'zh') $('vcCard').querySelector('.vc-front').innerHTML = glyphs(w);
    $('vcBack').innerHTML = `
      <p class="vc-ans-py">${esc(w.py)}<button class="vc-play" type="button" data-say="${esc(w.zh)}" aria-label="A szó meghallgatása">${PLAY}</button></p>
      <p class="vc-ans-hu">${esc(w.hu)}${w.pos ? ' <em>' + esc(w.pos) + '</em>' : ''}</p>${exampleHtml(w)}`;
    $('vcActions').innerHTML = it.again
      ? '<div class="vc-grades is-two"><button class="vc-grade is-1" type="button" data-grade="1"><strong>Újra</strong><span>még nem megy</span></button><button class="vc-grade is-3" type="button" data-grade="3"><strong>Megvan</strong><span>mehet tovább</span></button></div>'
      : '<div class="vc-grades">' + GRADES.map(([g, t]) => `<button class="vc-grade is-${g}" type="button" data-grade="${g}"><strong>${t}</strong><span>${span(o[g - 1].ivl)}</span></button>`).join('') + '</div>';
    $('vcActions').querySelector('[data-grade="3"]').focus({ preventScroll: true });
    if (run.dir !== 'audio') HanziFlowAudio.speakAnswer(w.zh);
  }
  function grade(g) {
    // a „Válasz mutatása" helyén jelennek meg a gombok: a dupla koppintás ne adjon választ
    if (!run.active || !run.flipped || Date.now() - run.flipTs < FLIP_GUARD_MS) return;
    const it = run.queue.shift();
    if (!it.again) {
      V.review(it.w, g);
      run.results.push(g > 1 ? { correct: true } : { correct: false, errorCode: 'dont_know' });
      if (g === 1) run.missed.push(it.w);
    }
    if (g === 1) run.queue.splice(AGAIN_AFTER, 0, { w: it.w, isNew: it.isNew, again: true });
    if (run.queue.length) renderCard(); else finish();
  }
  $('vcCard').addEventListener('click', e => { const b = e.target.closest('[data-grade]'); if (b) grade(+b.dataset.grade); });
  document.addEventListener('keydown', e => {
    if (!run.active || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.hf-exit-backdrop')) return;
    const onControl = e.target.closest && e.target.closest('button, a, input');
    if (!run.flipped) { if ((e.key === ' ' || e.key === 'Enter') && !onControl) { e.preventDefault(); flip(); } return; }
    if (/^[1-4]$/.test(e.key)) { e.preventDefault(); grade(+e.key); }
    else if ((e.key === ' ' || e.key === 'Enter') && !onControl) { e.preventDefault(); grade(3); }
  });
  function finish() {
    run.active = false;
    HanziFlowStats.recordSession({ module: 'vocab', mode: run.dir, results: run.results, score: known(), startTs: run.startTs, skipPath: true });
    const s = V.summary(LEVELS, WORDS), left = s.due + s.fresh;
    $('vcProgressFill').style.width = '100%';
    $('vcScore').textContent = known();
    $('vcCard').classList.add('hidden'); $('vcCard').innerHTML = '';
    $('vcSummary').classList.remove('hidden');
    const onward = HanziFlowToday.onward('vocab');          // ha a szavak elfogytak, de leckekérdés is vár
    $('vcSummary').innerHTML = `
      ${HanziFlowPractice.ring(known(), run.total)}
      <h2 class="vc-sum-t" tabindex="-1" id="vcSumT">${run.missed.length ? 'Kör vége' : 'Hibátlan kör'}</h2>
      <p class="lq-summary-note">${left ? 'Mára még ' + left + ' szó vár.' : 'Mára ennyi.' + (s.nextDays ? ' A következő ismétlés ' + inDays(s.nextDays) + ' jön.' : '')}</p>
      ${run.missed.length ? `<h3 class="vc-sheet-h">Ezek hamarosan visszatérnek</h3><ul class="vc-words">${run.missed.map(w => `<li><div class="vc-word">
        <span class="vc-word-zh" lang="zh-CN">${esc(w.zh)}</span><span class="vc-word-py">${esc(w.py)}</span><span class="vc-word-hu">${esc(w.hu)}</span></div></li>`).join('')}</ul>` : ''}
      <div class="kana-summary-actions">
        ${left ? '<button class="btn btn-primary" id="vcNextRound" type="button">Következő kör</button>' : ''}
        ${left ? '' : onward}
        <button class="btn ${left || onward ? 'btn-outline' : 'btn-primary'}" id="vcBackBtn" type="button">Vissza a szókincshez</button>
      </div>`;
    if ($('vcNextRound')) $('vcNextRound').addEventListener('click', () => startRound(0));
    $('vcBackBtn').addEventListener('click', backToLobby);
    $('vcSumT').focus({ preventScroll: true });
  }
  function backToLobby() {
    run.active = false;
    HanziFlowAudio.stop();
    $('vcHero').classList.remove('hidden');                 // → a kör-őr elmenti a részeredményt
    $('vcRuntime').classList.add('hidden');
    $('vcLobby').classList.remove('hidden');
    renderLobby();
    window.scrollTo(0, 0);
  }
  $('vcExit').addEventListener('click', () => { if (!run.active || confirm('Biztosan kilépsz a körből?')) backToLobby(); });

  /* ── F) Indulás: ?lesson=12 egy lecke szavai · ?level=3 egy szint · ?word=花|huā egy szó lapja (a Statisztika „Nehéz szavak" listájából) ── */
  const params = new URLSearchParams(window.location.search), lesson = parseInt(params.get('lesson'), 10), level = parseInt(params.get('level'), 10), word = BY[params.get('word')];
  const lastOpen = Math.max.apply(null, Object.keys(V.openLessons()).map(Number).concat(0));
  view.level = word ? levelOf(word.lessons[0]) : levelOf(lesson) >= 0 ? levelOf(lesson) : LEVELS[level - 1] ? level - 1 : Math.max(0, levelOf(lastOpen));
  if (levelOf(lesson) >= 0) view.open[lesson] = true;
  renderSettings();
  renderLobby();
  if (view.open[lesson]) requestAnimationFrame(() => document.querySelector('.vc-lesson[data-no="' + lesson + '"]').scrollIntoView({ block: 'start' }));
  if (word) openSheet(word);
  // a másik eszköz haladása megérkezett: kör és nyitott szólap közben nem rajzolunk alá
  window.addEventListener('hanziflow:vocab-synced', () => { if (!run.active && !$('vcSheet').open && !$('vcHero').classList.contains('hidden')) renderLobby(); });

  window._vocab = { WORDS: WORDS, run: run, buildQueue: buildQueue };
}


/* ====================================================
   9c3. MÉRŐSZAVAK (pages/measure.html)
   ----------------------------------------------------
   Adatok: js/data/measure.js (HANZIFLOW_MEASURES, _MW_GROUPS, _MW_SENTENCES, _MW_RULES).
     · Tábla: a mérőszavak csoportonként, példákkal (koppintásra megszólalnak).
     · Párosítás ('pick'): 一 ＿ 书 → melyik mérőszó illik?
     · Mondatban ('sentence'): a mondatból hiányzik a mérőszó.
     · Számolás ('count'): magyar kifejezés → melyik a helyes kínai alak (两 / 二, sorrend, mérőszó)?
   A rossz válaszok közé nem kerül olyan mérőszó, amely az adott főnévvel szintén helyes lehet:
   a főnév saját listája, a többi mérőszó ugyanilyen főnevei, és a „free" / „any" mérőszavak kimaradnak.
   ==================================================== */
function initMeasurePage() {
  const PROFILE_KEY  = 'hanziflow_measure_profile_v1';
  const SETTINGS_KEY = 'hanziflow_measure_settings_v1';
  const MW     = (typeof HANZIFLOW_MEASURES !== 'undefined') ? HANZIFLOW_MEASURES : [];
  const GROUPS = (typeof HANZIFLOW_MW_GROUPS !== 'undefined') ? HANZIFLOW_MW_GROUPS : [];
  const SENT   = (typeof HANZIFLOW_MW_SENTENCES !== 'undefined') ? HANZIFLOW_MW_SENTENCES : [];
  const RULES  = (typeof HANZIFLOW_MW_RULES !== 'undefined') ? HANZIFLOW_MW_RULES : [];
  const AUTO_ADVANCE_MS = 1100;
  const { esc, rubyWord, inlineWord, rich, prose, reading, tok } = HanziFlowZh;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  /* ── A) Adatok ─────────────────────────────────── */
  const LEVELS = [
    { id: 'hsk1', name: 'HSK 1',   max: 1 },
    { id: 'hsk2', name: 'HSK 1–2', max: 2 },
    { id: 'all',  name: 'HSK 1–3', max: 3 },
    { id: 'hsk4', name: 'HSK 1–4', max: 4 },
    { id: 'hsk5', name: 'HSK 1–5', max: 5 },
    { id: 'hsk6', name: 'HSK 1–6', max: 6 }
  ];
  const DEFAULT_PRE = ['一', '两', '三', '这', '那', '几'];
  const PRE = { '一': ['', 'egy'], '两': ['liǎng', 'két'], '三': ['sān', 'három'], '这': ['zhè', 'ez a'], '那': ['nà', 'az a'], '几': ['jǐ', 'hány'] };
  const NUMS = [['两', 'liǎng', 'két'], ['三', 'sān', 'három'], ['四', 'sì', 'négy'], ['五', 'wǔ', 'öt'], ['六', 'liù', 'hat'],
                ['七', 'qī', 'hét'], ['八', 'bā', 'nyolc'], ['九', 'jiǔ', 'kilenc'], ['十', 'shí', 'tíz']];
  const FOURTH = 'àèìòùǜ';
  const BY = {};
  const NOUN_MWS = {};       // főnév → mely mérőszavaknál szerepel
  MW.forEach(m => {
    BY[m.mw] = m;
    m.say = m.pyIn || m.py;                                          // szókapcsolatban (一个 yí ge)
    m.t4 = Array.from(m.py).some(c => FOURTH.indexOf(c) >= 0);       // 4. tónus → 一 = yí
    m.items = (m.nouns || []).map(n => ({ zh: n[0], py: n[1], hu: n[2], also: n[3] || [], m: m }));
    m.items.forEach(n => { (NOUN_MWS[n.zh] = NOUN_MWS[n.zh] || []).push(m.mw); });
  });
  const SENTENCES = SENT.filter(s => BY[s[1]]).map((s, i) => ({
    id: 's' + i, zh: s[0], mw: s[1], hu: s[2], also: s[3] || [], level: s[4] || BY[s[1]].level
  }));
  const statKey = m => m.mw + ' ' + m.py;
  const mwOf = it => it.m || BY[it.mw];
  const prePy = (pre, m) => pre === '一' ? (m.t4 ? 'yí' : 'yì') : PRE[pre][0];
  const nounHu = n => Array.isArray(n.hu) ? n.hu[0] : n.hu;
  function huOf(pre, m, n) {
    const noun = Array.isArray(n.hu) ? ((pre === '这' || pre === '那') ? n.hu[1] : n.hu[0]) : n.hu;
    return ((m.huPre && m.huPre[pre]) || PRE[pre][1]) + ' ' + noun + (pre === '几' ? '?' : '');
  }
  const phrase = (pre, m, n) => tok(pre, prePy(pre, m)) + tok(m.mw, m.say) + tok(n.zh, n.py);
  function nounAfterBlank(zh) {
    const rest = zh.slice(zh.indexOf('＿') + 1);
    if (rest.charAt(0) !== '{') return null;
    const j = rest.indexOf('|');
    return j > 1 ? rest.slice(1, j) : null;
  }

  /* ── B) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    mode: ['pick', 'sentence', 'count'].indexOf(saved.mode) >= 0 ? saved.mode : 'pick',
    level: LEVELS.some(l => l.id === saved.level) ? saved.level : 'hsk1',
    cardCount: [10, 20, 40].indexOf(saved.cardCount) >= 0 ? saved.cardCount : 10
  };
  if (window.HanziFlowPath) HanziFlowPath.apply('measure', settings);
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.mwStats) ? p : { mwStats: {}, totalAttempts: 0, totalCorrect: 0, bestStreak: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }
  const levelMax = () => (LEVELS.find(l => l.id === settings.level) || LEVELS[0]).max;

  /* ── C) Kártyák ────────────────────────────────── */
  function poolFor(mode, max) {
    if (mode === 'sentence') return SENTENCES.filter(s => s.level <= max);
    const out = [];
    MW.forEach(m => {
      if (m.level > max || m.verbal || (mode === 'count' && m.noCount)) return;
      m.items.forEach(n => out.push(n));
    });
    return out;
  }

  // rossz válaszok: előbb egy ugyanabból a csoportból (张 – 条 – 把), aztán a többiből
  function distractors(answer, noun, also, count, action) {
    const block = {};
    block[answer.mw] = true;
    (also || []).forEach(x => { block[x] = true; });
    (NOUN_MWS[noun] || []).forEach(x => { block[x] = true; });
    if (answer.any) block['个'] = true;
    const ok = m => !block[m.mw] && !m.any && !m.free;
    const lv = Math.max(levelMax(), answer.level);
    const pool = action
      ? MW.filter(m => m.group === 'action' && ok(m))                // igei mondat: csak igei mérőszó (különben a főnév elhagyásával helyes lehet)
      : MW.filter(m => !m.verbal && m.level <= lv && ok(m));
    const same = shuffle(pool.filter(m => m.group === answer.group));
    const out = same.slice(0, 1).concat(shuffle(pool.filter(m => m.group !== answer.group)), same.slice(1)).slice(0, count);
    if (!action && out.length < count) {
      MW.forEach(m => { if (out.length < count && !m.verbal && ok(m) && out.indexOf(m) < 0) out.push(m); });
    }
    return out;
  }

  function pickCard(n) {
    const m = n.m;
    const pres = m.pre || DEFAULT_PRE;
    const pre = pres[Math.floor(Math.random() * pres.length)];
    const options = shuffle([m].concat(distractors(m, n.zh, n.also, 3)));
    return { kind: 'pick', m: m, n: n, pre: pre, options: options, right: options.indexOf(m) };
  }
  function sentenceCard(s) {
    const m = BY[s.mw];
    const options = shuffle([m].concat(distractors(m, nounAfterBlank(s.zh), s.also, 3, m.group === 'action')));
    return { kind: 'sentence', m: m, s: s, options: options, right: options.indexOf(m) };
  }
  // Számolás: helyes alak + tipikus hibák (二 a 两 helyett, hiányzó mérőszó, rossz sorrend, rossz mérőszó)
  function countCard(n) {
    const m = n.m;
    const dem = (!m.pre || m.pre.indexOf('这') >= 0) && Math.random() < 0.3;
    const num = dem ? NUMS[Math.random() < 0.6 ? 0 : 1]
                    : (Math.random() < 0.45 ? NUMS[0] : NUMS[1 + Math.floor(Math.random() * (NUMS.length - 1))]);
    const d = dem ? (Math.random() < 0.5 ? ['这', 'zhè', 'ez a'] : ['那', 'nà', 'az a']) : null;
    const D = d ? tok(d[0], d[1]) : '', N = tok(num[0], num[1]), M = tok(m.mw, m.say), X = tok(n.zh, n.py);
    const opts = [{ zh: D + N + M + X, ok: true }];
    if (num[0] === '两') opts.push({ zh: D + tok('二', 'èr') + M + X, code: 'mw_er' });
    opts.push({ zh: D + N + X, code: 'mw_missing' });
    if (d) opts.push({ zh: N + D + M + X, code: 'wrong_order' });
    distractors(m, n.zh, n.also, 2).forEach(w => opts.push({ zh: D + N + tok(w.mw, w.say) + X, code: 'wrong_mw', mw: w }));
    const options = shuffle(opts.slice(0, 4));
    return { kind: 'count', m: m, n: n, dem: !!d, hu: (d ? d[2] + ' ' : '') + num[2] + ' ' + nounHu(n),
             options: options, right: options.findIndex(o => o.ok) };
  }
  const makeCard = it => settings.mode === 'sentence' ? sentenceCard(it) : settings.mode === 'count' ? countCard(it) : pickCard(it);

  // a gyengébb mérőszavak gyakrabban jönnek; ugyanaz a mérőszó lehetőleg ne kétszer egymás után
  function weightOf(p, m) {
    const st = p.mwStats[statKey(m)];
    if (!st || !st.attempts) return 2;
    return st.correct / st.attempts >= 0.8 ? 1 : 3;
  }
  function buildQueue(count) {
    const p = loadProfile();
    const pool = poolFor(settings.mode, levelMax());
    if (!pool.length) return [];
    const keyed = pool.map(it => ({ it: it, key: Math.pow(Math.random(), 1 / weightOf(p, mwOf(it))) }));
    keyed.sort((a, b) => b.key - a.key);
    let queue = keyed.map(k => k.it);
    while (queue.length < count) queue = queue.concat(shuffle(pool));
    queue = queue.slice(0, count);
    for (let i = 1; i < queue.length; i++) {
      if (mwOf(queue[i]) !== mwOf(queue[i - 1])) continue;
      for (let k = i + 1; k < queue.length; k++) {
        if (mwOf(queue[k]) !== mwOf(queue[i - 1])) { const t = queue[i]; queue[i] = queue[k]; queue[k] = t; break; }
      }
    }
    return queue;
  }

  /* ── D) Fejléc, tábla, szabályok ───────────────── */
  function renderStatsBar() {
    const p = loadProfile(), n = p.totalAttempts;
    HanziFlowPractice.stats('mwStatsBar', [[n, 'válasz'], [n && Math.round(p.totalCorrect / n * 100) + '%', 'pontosság']]);
  }

  let tab = GROUPS.length ? GROUPS[0].id : '';
  function examples(m) {
    if (m.ex) return m.ex.map(e => ({ zh: e[0], hu: e[1] }));
    const pre = (m.pre || DEFAULT_PRE)[0];
    return m.items.slice(0, 4).map(n => ({ zh: phrase(pre, m, n), hu: huOf(pre, m, n) }));
  }
  function renderChart() {
    const el = document.getElementById('mwChart');
    if (!el) return;
    const p = loadProfile();
    const g = GROUPS.find(x => x.id === tab) || GROUPS[0];
    if (!g) { el.innerHTML = ''; return; }
    const tabs = GROUPS.map(x => `<button class="py-tab${x.id === g.id ? ' active' : ''}" type="button" data-tab="${x.id}" aria-pressed="${x.id === g.id}">${esc(x.title)}</button>`).join('');
    const cards = MW.filter(m => m.group === g.id).map(m => {
      const st = p.mwStats[statKey(m)];
      const pct = st && st.attempts ? Math.round(st.correct / st.attempts * 100) : null;
      return `
        <article class="mw-card">
          <div class="mw-card-top">
            <span class="mw-glyph" lang="zh-CN">${esc(m.mw)}</span>
            <span class="mw-card-titles">
              <span class="mw-card-py">${esc(m.py)}</span>
              <span class="mw-card-short">${esc(m.short)}</span>
            </span>
            <span class="mw-card-tags">
              <span class="mw-card-level">HSK ${m.level}</span>
              ${pct !== null ? `<span class="mw-card-pct">${pct}%</span>` : ''}
            </span>
          </div>
          <p class="mw-card-rule">${prose(m.rule)}</p>
          <div class="mw-ex">
            ${examples(m).map(e => `
              <button class="mw-ex-btn" type="button" data-say="${esc(reading(e.zh))}">
                <span class="mw-ex-zh">${rich(e.zh)}</span>
                <span class="mw-ex-hu">${esc(e.hu)}</span>
              </button>`).join('')}
          </div>
        </article>`;
    }).join('');
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">A mérőszavak</h2>
        <p class="tone-chart-sub">${prose('A szám (és a 这, 那, 几) nem állhat közvetlenül a főnév előtt: közéjük kerül a mérőszó. Koppints egy példára, és meghallgatod.')}</p>
      </div>
      <div class="py-tabs" role="group" aria-label="Mérőszó-csoportok">${tabs}</div>
      <p class="mw-group-sub">${prose(g.sub)}</p>
      <div class="mw-grid">${cards}</div>`;
    el.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => { tab = btn.dataset.tab; renderChart(); }));
    el.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      btn.classList.add('is-playing');
      setTimeout(() => btn.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.8 });
    }));
  }

  function renderRules() {
    const el = document.getElementById('mwRules');
    if (!el) return;
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">Szabályok</h2>
        <p class="tone-chart-sub">Amit a mérőszavakról érdemes fejben tartani.</p>
      </div>
      <dl class="py-tip-list">
        ${RULES.map(r => `<div class="py-tip"><dt>${prose(r[0])}</dt><dd>${prose(r[1])}</dd></div>`).join('')}
      </dl>`;
  }

  /* ── E) Lobbi ──────────────────────────────────── */
  function renderLobby() {
    HanziFlowPractice.lobby(document.getElementById('mwLobby'), {
      startId: 'mwStart',
      count: settings.cardCount, pickCount: n => { settings.cardCount = n; }, save: saveSettings, start: startRound,
      groups: [
        { attr: 'mode', label: 'Mód', kind: 'list', value: settings.mode, pick: v => { settings.mode = v; }, items: [
          { id: 'pick',     name: 'Párosítás', sub: 'szókapcsolat: melyik mérőszó illik?' },
          { id: 'sentence', name: 'Mondatban', sub: 'a mondatból hiányzik a mérőszó' },
          { id: 'count',    name: 'Számolás',  sub: 'magyarból: melyik a helyes kínai alak?' }] },
        { attr: 'level', label: 'Szint', kind: 'chips', value: settings.level, pick: v => { settings.level = v; },
          items: LEVELS.map(l => ({ id: l.id, name: l.name, sub: MW.filter(m => m.level <= l.max).length + ' mérőszó' })) }]
    });
  }

  /* ── F) Kör ────────────────────────────────────── */
  const run = {
    inLobby: true, cards: [], cardIdx: 0,
    score: 0, streak: 0, bestStreak: 0, results: [], missed: [],
    submitted: false, roundStartTs: 0, advanceTimer: null
  };

  function startRound() {
    const queue = buildQueue(settings.cardCount);
    if (!queue.length) return;
    run.cards = queue.map(it => ({ item: it }));
    run.cardIdx = 0; run.score = 0; run.streak = 0; run.bestStreak = 0; run.results = []; run.missed = [];
    run.roundStartTs = Date.now();
    run.inLobby = false;
    HanziFlowRound.begin(function () {
      return { module: 'measure', mode: settings.mode, results: run.results, score: run.score, startTs: run.roundStartTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['mwLobby', 'mwChart', 'mwRules'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('mwRuntime').classList.remove('hidden');
    const sEl = document.getElementById('mwSummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
  }

  function updateHeader() {
    const total = run.cards.length;
    document.getElementById('mwScore').textContent = run.score;
    document.getElementById('mwStreak').textContent = run.streak;
    document.getElementById('mwCardCount').textContent = `Kártya ${Math.min(run.cardIdx + 1, total)} / ${total}`;
    document.getElementById('mwProgressFill').style.width = `${total ? (run.cardIdx / total) * 100 : 0}%`;
  }

  function play(text, speed) {
    if (!window.HanziFlowAudio) return;
    try { HanziFlowAudio.play(text, { speed: speed }); } catch (e) {}
  }
  // a helyes alak jelölése, a felolvasandó szöveg és a magyar jelentés
  function answerOf(card) {
    if (card.kind === 'pick') return { zh: phrase(card.pre, card.m, card.n), hu: huOf(card.pre, card.m, card.n) };
    if (card.kind === 'sentence') return { zh: card.s.zh.replace('＿', tok(card.m.mw, card.m.say)), hu: card.s.hu };
    return { zh: card.options[card.right].zh, hu: card.hu };
  }
  const blankHtml = '<span class="mw-blank" aria-label="hiányzó mérőszó">?</span>';
  function promptLine(card) {
    if (card.kind === 'pick') return rich(tok(card.pre, prePy(card.pre, card.m))) + blankHtml + rich(tok(card.n.zh, card.n.py));
    const i = card.s.zh.indexOf('＿');
    return rich(card.s.zh.slice(0, i)) + blankHtml + rich(card.s.zh.slice(i + 1));
  }
  function fillBlank(card, ok) {
    const b = document.querySelector('#mwCard .mw-blank');
    if (!b) return;
    const span = document.createElement('span');
    span.className = 'mw-fill' + (ok ? ' is-ok' : '');
    span.innerHTML = rubyWord(card.m.mw, card.m.say);         // saját adatból, nem a felhasználótól
    b.replaceWith(span);
  }

  function renderCard() {
    run.submitted = false;
    updateHeader();
    const fb = document.getElementById('mwFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.cardIdx];
    if (!card.options) Object.assign(card, makeCard(card.item));
    let prompt = '', options = [];
    if (card.kind === 'count') {
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Számolás</span><span class="cj-pe-dot">·</span>HSK ${card.m.level}</div>
        <div class="kana-task">Hogy mondod kínaiul?</div>
        <div class="mw-count-hu">${esc(card.hu)}</div>`;
      options = card.options.map(o => `<span class="mw-opt-phrase">${rich(o.zh)}</span>`);
    } else {
      const isPick = card.kind === 'pick';
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">${isPick ? 'Párosítás' : 'Mondatban'}</span><span class="cj-pe-dot">·</span>HSK ${isPick ? card.m.level : card.s.level}</div>
        <div class="kana-task">${isPick ? 'Melyik mérőszó illik ide?' : 'Melyik mérőszó hiányzik?'}</div>
        <div class="${isPick ? 'mw-phrase' : 'mw-sentence'}">${promptLine(card)}</div>
        <div class="mw-hu">${esc(isPick ? huOf(card.pre, card.m, card.n) : card.s.hu)}</div>`;
      options = card.options.map(o => `<span class="mw-opt-zh" lang="zh-CN">${esc(o.mw)}</span><span class="mw-opt-py">${esc(o.py)}</span>`);
    }
    document.getElementById('mwCard').innerHTML = `
      <div class="cj-prompt">${prompt}</div>
      <div class="cj-options mw-options${card.kind === 'count' ? ' mw-options-count' : ''}">
        ${options.map((o, i) => `<button class="cj-option" type="button" data-idx="${i}">${o}</button>`).join('')}
      </div>
      <button class="dont-know-btn" type="button">Nem tudom</button>`;

    const buttons = document.querySelectorAll('#mwCard .cj-option');
    const lock = () => document.querySelectorAll('#mwCard .cj-option, #mwCard .dont-know-btn').forEach(b => { b.disabled = true; });
    buttons.forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      const idx = parseInt(btn.dataset.idx, 10);
      const ok = idx === card.right;
      lock();
      btn.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) buttons[card.right].classList.add('reveal-correct');
      finalize(card, ok, { idx: idx });
    }));
    document.querySelector('#mwCard .dont-know-btn').addEventListener('click', () => {
      if (run.submitted) return;
      lock();
      buttons[card.right].classList.add('reveal-correct');
      finalize(card, false, { dontKnow: true });
    });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    if (ok) { run.score += 10; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); }
    else    { run.streak = 0; }
    const chosen = info.idx != null ? card.options[info.idx] : null;
    const code = ok ? null : info.dontKnow ? 'dont_know' : card.kind === 'count' ? chosen.code : 'wrong_mw';
    const id = card.kind === 'sentence' ? card.s.id : card.m.mw + card.n.zh;
    run.results.push({ item: id, mw: card.m.mw, correct: ok, errorCode: code });
    const ans = answerOf(card);
    if (!ok) run.missed.push(ans);
    document.getElementById('mwScore').textContent = run.score;
    document.getElementById('mwStreak').textContent = run.streak;
    fillBlank(card, ok);
    play(reading(ans.zh), 0.85);
    if (ok) { run.advanceTimer = setTimeout(advance, AUTO_ADVANCE_MS); return; }
    renderFeedback(card, info, ans);
  }

  const mwLabel = m => `<strong class="mw-fb-mw">${inlineWord(m.mw, m.py)}</strong>`;
  function renderFeedback(card, info, ans) {
    const fb = document.getElementById('mwFeedback');
    const isLast = run.cardIdx + 1 >= run.cards.length;
    const m = card.m;
    const chosen = info.idx != null ? card.options[info.idx] : null;
    let mine = '', why = '';
    if (chosen && card.kind === 'count') {
      mine = `<span class="mw-fb-zh">${rich(chosen.zh)}</span>`;
      if (chosen.code === 'mw_er') why = prose('Mérőszó előtt a „kettő" {两|liǎng}, nem {二|èr}.');
      else if (chosen.code === 'mw_missing') why = card.dem ? prose('A 这 / 那 és a szám után is kell mérőszó a főnév elé.') : 'A szám és a főnév közé mérőszó kell.';
      else if (chosen.code === 'wrong_order') why = prose('A sorrend: 这 / 那 + szám + mérőszó + főnév.');
      else if (chosen.mw) why = `${mwLabel(chosen.mw)} ${esc(chosen.mw.short)}: ${prose(chosen.mw.rule)}`;
    } else if (chosen) {
      mine = `${mwLabel(chosen)} <span class="mw-fb-short">${esc(chosen.short)}</span>`;
      why = prose(chosen.rule);
    }
    fb.className = 'conj-feedback ' + (info.dontKnow ? 'pr-fb-dontknow' : 'pr-fb-wrong');
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${info.dontKnow ? '💡' : '🤔'}</span>
        <span class="pr-fb-title">${info.dontKnow ? 'Ez a helyes' : 'Nézzük meg együtt'}</span>
      </div>
      <div class="pr-fb-explain">
        <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text"><span class="mw-fb-zh">${rich(ans.zh)}</span><br>${esc(ans.hu)}</span></div>
        ${mine ? `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text">${mine}${why ? '<br>' + why : ''}</span></div>` : ''}
        <div class="pfe-row pfe-rule"><span class="pfe-label">Szabály</span><span class="pfe-text">${mwLabel(m)} ${esc(m.short)}: ${prose(m.rule)}</span></div>
      </div>
      <div class="tone-fb-actions"><button class="btn btn-outline" id="mwAgain" type="button">${PLAY} Meghallgatom</button></div>
      <button class="btn btn-primary cj-next" id="mwNext" type="button">${isLast ? 'Eredmények' : 'Következő'}</button>`;
    document.getElementById('mwAgain').addEventListener('click', () => play(reading(ans.zh), 0.7));
    document.getElementById('mwNext').addEventListener('click', advance);
  }

  function advance() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    run.cardIdx++;
    if (run.cardIdx >= run.cards.length) showSummary();
    else renderCard();
    HanziFlowRound.scrollToRound();
  }

  /* ── G) Összesítő ──────────────────────────────── */
  function showSummary() {
    HanziFlowStats.recordSession({
      module: 'measure', mode: settings.mode,
      results: run.results, score: run.score, startTs: run.roundStartTs
    });
    const p = loadProfile();
    const per = {};
    run.results.forEach(r => {
      const m = BY[r.mw];
      if (!m) return;
      const st = p.mwStats[statKey(m)] = p.mwStats[statKey(m)] || { attempts: 0, correct: 0 };
      st.attempts++; if (r.correct) st.correct++;
      const x = per[r.mw] = per[r.mw] || [0, 0]; x[1]++; if (r.correct) x[0]++;
      p.totalAttempts++; if (r.correct) p.totalCorrect++;
    });
    p.bestStreak = Math.max(p.bestStreak || 0, run.bestStreak);
    saveProfile(p);

    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const weak = Object.keys(per).filter(k => per[k][1] >= 2 && per[k][0] / per[k][1] < 0.6);
    document.getElementById('mwCard').innerHTML = '';
    const fb = document.getElementById('mwFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('mwProgressFill').style.width = '100%';
    HanziFlowPractice.summary('mwSummary', {
      correct: correct, total: total, pre: 'mw', back: 'Vissza a táblához', again: startRound, close: backToLobby,
      note: weak.length ? 'Ezeket érdemes átnézni a táblában: ' + weak.map(k => `<strong lang="zh-CN">${esc(k)}</strong> (${esc(BY[k].short)})`).join(', ') + '.' : '',
      missed: run.missed.slice(0, 12).map(a => ({ html: rich(a.zh), hu: a.hu, say: reading(a.zh) }))
    });
    if (pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan kör!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLobby() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLobby = true; run.cards = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');   // → a kör-őr elmenti a részeredményt
    document.getElementById('mwRuntime').classList.add('hidden');
    ['mwLobby', 'mwChart', 'mwRules'].forEach(id => document.getElementById(id).classList.remove('hidden'));
    renderStatsBar(); renderChart();
  }

  /* ── H) Init ───────────────────────────────────── */
  document.getElementById('mwExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!confirm('Biztosan kilépsz a körből?')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderChart();
  renderRules();

  window._measure = { rich, prose, MW, SENTENCES, NOUN_MWS, poolFor, distractors, pickCard, sentenceCard, countCard, buildQueue, settings, run, startRound };
}


/* ====================================================
   9c4. MONDAT-MESTER (pages/sentence.html)
   ----------------------------------------------------
   Adatok: js/data/sentence.js (HANZIFLOW_SM_RULES, _FORMULA, _PARTICLES, _BUILD, _FILL).
     · Szabályok: szintenként, példákkal (koppintásra megszólalnak), fölöttük a szórend-képlet.
     · Sorba rakás ('build'): a magyar mondat alapján a kártyákat a helyes sorrendbe kell rakni.
       Ha egy mondatnak több jó sorrendje van (明天我… / 我明天…), mindegyik elfogadott.
     · Szócskák ('fill'): a mondatból hiányzó 吗 / 呢 / 吧 / 的 / 了 / 过 / 着 / 得 / 地.
       A rossz válaszok közé nem kerül olyan szócska, amellyel a mondat szintén helyes lenne.
   ==================================================== */
function initSentencePage() {
  const PROFILE_KEY  = 'hanziflow_sentence_profile_v1';
  const SETTINGS_KEY = 'hanziflow_sentence_settings_v1';
  const RULES   = (typeof HANZIFLOW_SM_RULES !== 'undefined') ? HANZIFLOW_SM_RULES : [];
  const FORMULA = (typeof HANZIFLOW_SM_FORMULA !== 'undefined') ? HANZIFLOW_SM_FORMULA : [];
  const PARTS   = (typeof HANZIFLOW_SM_PARTICLES !== 'undefined') ? HANZIFLOW_SM_PARTICLES : [];
  const BUILD   = (typeof HANZIFLOW_SM_BUILD !== 'undefined') ? HANZIFLOW_SM_BUILD : [];
  const FILL    = (typeof HANZIFLOW_SM_FILL !== 'undefined') ? HANZIFLOW_SM_FILL : [];
  const AUTO_ADVANCE_MS = 1300;
  const { esc, inlineWord, rich, prose, reading, tok } = HanziFlowZh;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  /* ── A) Adatok ─────────────────────────────────── */
  const LEVELS = [
    { id: 'hsk1', name: 'HSK 1',   max: 1 },
    { id: 'hsk2', name: 'HSK 1–2', max: 2 },
    { id: 'all',  name: 'HSK 1–3', max: 3 },
    { id: 'hsk4', name: 'HSK 1–4', max: 4 },
    { id: 'hsk5', name: 'HSK 1–5', max: 5 },
    { id: 'hsk6', name: 'HSK 1–6', max: 6 }
  ];
  const RULE = {};
  RULES.forEach(r => { RULE[r.id] = r; });
  const PART = {};
  PARTS.forEach(p => { PART[p.zh] = p; });
  const BUILDS = BUILD.filter(b => RULE[b[3]]).map((b, i) => ({
    id: 'b' + i, hu: b[0], tiles: b[1], punct: b[2], rule: RULE[b[3]], level: b[4], alts: b[5] || []
  }));
  const FILLS = FILL.filter(f => PART[f[1]] && RULE[f[4]]).map((f, i) => ({
    id: 'f' + i, zh: f[0], p: PART[f[1]], hu: f[2], also: f[3] || [], rule: RULE[f[4]], level: f[5]
  }));

  /* ── B) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    mode: ['build', 'fill'].indexOf(saved.mode) >= 0 ? saved.mode : 'build',
    level: LEVELS.some(l => l.id === saved.level) ? saved.level : 'hsk1',
    cardCount: [10, 20, 40].indexOf(saved.cardCount) >= 0 ? saved.cardCount : 10
  };
  if (window.HanziFlowPath) HanziFlowPath.apply('sentence', settings);
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.ruleStats) ? p : { ruleStats: {}, totalAttempts: 0, totalCorrect: 0, bestStreak: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }
  const levelMax = () => (LEVELS.find(l => l.id === settings.level) || LEVELS[0]).max;

  /* ── C) Kártyák ────────────────────────────────── */
  const poolFor = (mode, max) => (mode === 'fill' ? FILLS : BUILDS).filter(x => x.level <= max);

  // Sorba rakás: a kártyák, a jó sorrendek (szövegként és sorszámokkal), a megkevert pakli
  function buildCard(b) {
    const tiles = b.tiles.map((zh, k) => ({ k: k, zh: zh, text: reading(zh) }));
    const orders = [tiles.map(t => t.k)].concat(b.alts.map(a => a.split(' ').map(Number)));
    const answers = orders.map(o => o.map(k => tiles[k].text).join(''));
    let bank = shuffle(tiles), tries = 0;
    while (tries++ < 30 && answers.indexOf(bank.map(t => t.text).join('')) >= 0) bank = shuffle(tiles);
    return { kind: 'build', b: b, rule: b.rule, tiles: tiles, orders: orders, answers: answers, bank: bank, placed: [] };
  }
  // Szócskák: előbb a „rokonok" (的 – 得 – 地, 了 – 过 – 着, 吗 – 呢 – 吧), aztán a többi.
  // Az írott szócskák (之, 所, 而, 以) csak egymásnak rossz válaszai: a 之 sok helyen a 的 írott párja lehetne.
  // A HSK 6-os kötőszavak (归功于, 截至, 要不是…) teljesen zárt család: egy 的 vagy 了 mellettük túl könnyű volna.
  const CLOSED = ['lit', 'conn'];
  function particleDistractors(f) {
    const block = {};
    block[f.p.zh] = true;
    f.also.forEach(x => { block[x] = true; });
    const lv = Math.max(levelMax(), f.level);
    const fits = p => p.family === f.p.family || (CLOSED.indexOf(p.family) < 0 && f.p.family !== 'conn');
    const pool = PARTS.filter(p => !block[p.zh] && p.level <= lv && fits(p));
    const fam = shuffle(pool.filter(p => p.family === f.p.family));
    const out = fam.slice(0, 2).concat(shuffle(pool.filter(p => p.family !== f.p.family)), fam.slice(2)).slice(0, 3);
    PARTS.forEach(p => { if (out.length < 3 && !block[p.zh] && fits(p) && out.indexOf(p) < 0) out.push(p); });
    return out;
  }
  function fillCard(f) {
    const options = shuffle([f.p].concat(particleDistractors(f)));
    return { kind: 'fill', f: f, rule: f.rule, options: options, right: options.indexOf(f.p) };
  }

  function weightOf(p, rule) {
    const st = p.ruleStats[rule.key];
    if (!st || !st.attempts) return 2;
    return st.correct / st.attempts >= 0.8 ? 1 : 3;
  }
  function buildQueue(count) {
    const p = loadProfile();
    const pool = poolFor(settings.mode, levelMax());
    if (!pool.length) return [];
    const keyed = pool.map(it => ({ it: it, key: Math.pow(Math.random(), 1 / weightOf(p, it.rule)) }));
    keyed.sort((a, b) => b.key - a.key);
    let queue = keyed.map(k => k.it);
    while (queue.length < count) queue = queue.concat(shuffle(pool));
    queue = queue.slice(0, count);
    for (let i = 1; i < queue.length; i++) {               // ugyanaz a mondat ne jöjjön kétszer egymás után
      if (queue[i] !== queue[i - 1]) continue;
      for (let k = i + 1; k < queue.length; k++) {
        if (queue[k] !== queue[i - 1]) { const t = queue[i]; queue[i] = queue[k]; queue[k] = t; break; }
      }
    }
    return queue;
  }

  /* ── D) Fejléc, szabályok ──────────────────────── */
  function renderStatsBar() {
    const p = loadProfile(), n = p.totalAttempts;
    HanziFlowPractice.stats('smStatsBar', [[n, 'válasz'], [n && Math.round(p.totalCorrect / n * 100) + '%', 'pontosság']]);
  }

  let tab = 1;
  function renderRules() {
    const el = document.getElementById('smRules');
    if (!el) return;
    const p = loadProfile();
    const formulaSay = FORMULA.map(f => reading(f[1])).join('');
    const tabs = [1, 2, 3, 4, 5, 6].map(l => `<button class="py-tab${l === tab ? ' active' : ''}" type="button" data-tab="${l}" aria-pressed="${l === tab}">HSK ${l}</button>`).join('');
    const cards = RULES.filter(r => r.level === tab).map(r => {
      const st = p.ruleStats[r.key];
      const pct = st && st.attempts ? Math.round(st.correct / st.attempts * 100) : null;
      return `
        <article class="sm-rule">
          <div class="sm-rule-top">
            <h3 class="sm-rule-title">${prose(r.title)}</h3>
            ${pct !== null ? `<span class="mw-card-pct">${pct}%</span>` : ''}
          </div>
          <p class="sm-rule-text">${prose(r.text)}</p>
          <div class="mw-ex">
            ${r.ex.map(e => `
              <button class="mw-ex-btn" type="button" data-say="${esc(reading(e[0]))}">
                <span class="mw-ex-zh">${rich(e[0])}</span>
                <span class="mw-ex-hu">${esc(e[1])}</span>
              </button>`).join('')}
          </div>
        </article>`;
    }).join('');
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">A kínai szórend</h2>
        <p class="tone-chart-sub">A kínai mondat szerkezete kötött: a körülmények (mikor, hol, kivel) az ige elé kerülnek, a mondat végére csak a tárgy és a szócskák. Ha elakadsz, kérdezd végig ezt a sort:</p>
      </div>
      <div class="sm-formula">
        ${FORMULA.map(f => `<div class="sm-formula-item"><span class="sm-formula-q">${esc(f[0])}</span><span class="sm-formula-zh">${rich(f[1])}</span></div>`).join('')}
      </div>
      <button class="btn btn-outline sm-formula-play" type="button" data-say="${esc(formulaSay)}">${PLAY} Holnap otthon a barátommal filmet nézek.</button>
      <div class="py-tabs sm-tabs" role="group" aria-label="Szintek">${tabs}</div>
      <div class="sm-rule-list">${cards}</div>`;
    el.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => { tab = parseInt(btn.dataset.tab, 10); renderRules(); }));
    el.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      btn.classList.add('is-playing');
      setTimeout(() => btn.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.8 });
    }));
  }

  /* ── E) Lobbi ──────────────────────────────────── */
  function renderLobby() {
    HanziFlowPractice.lobby(document.getElementById('smLobby'), {
      startId: 'smStart',
      count: settings.cardCount, pickCount: n => { settings.cardCount = n; }, save: saveSettings, start: startRound,
      groups: [
        { attr: 'mode', label: 'Mód', kind: 'list', value: settings.mode, pick: v => { settings.mode = v; }, items: [
          { id: 'build', name: 'Sorba rakás', sub: 'rakd a szavakat a helyes sorrendbe' },
          { id: 'fill',  name: 'Szócskák',    sub: '吗, 呢, 的, 了, 得…: melyik hiányzik?' }] },
        { attr: 'level', label: 'Szint', kind: 'chips', value: settings.level, pick: v => { settings.level = v; },
          items: LEVELS.map(l => ({ id: l.id, name: l.name, sub: RULES.filter(r => r.level <= l.max).length + ' szabály' })) }]
    });
  }

  /* ── F) Kör ────────────────────────────────────── */
  const run = {
    inLobby: true, cards: [], cardIdx: 0,
    score: 0, streak: 0, bestStreak: 0, results: [], missed: [],
    submitted: false, roundStartTs: 0, advanceTimer: null
  };

  function startRound() {
    const queue = buildQueue(settings.cardCount);
    if (!queue.length) return;
    run.cards = queue.map(it => ({ item: it }));
    run.cardIdx = 0; run.score = 0; run.streak = 0; run.bestStreak = 0; run.results = []; run.missed = [];
    run.roundStartTs = Date.now();
    run.inLobby = false;
    HanziFlowRound.begin(function () {
      return { module: 'sentence', mode: settings.mode, results: run.results, score: run.score, startTs: run.roundStartTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['smLobby', 'smRules'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('smRuntime').classList.remove('hidden');
    const sEl = document.getElementById('smSummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
  }

  function updateHeader() {
    const total = run.cards.length;
    document.getElementById('smScore').textContent = run.score;
    document.getElementById('smStreak').textContent = run.streak;
    document.getElementById('smCardCount').textContent = `Kártya ${Math.min(run.cardIdx + 1, total)} / ${total}`;
    document.getElementById('smProgressFill').style.width = `${total ? (run.cardIdx / total) * 100 : 0}%`;
  }

  function play(text, speed) {
    if (!window.HanziFlowAudio) return;
    try { HanziFlowAudio.play(text, { speed: speed }); } catch (e) {}
  }
  // a helyes mondat jelölése és magyarul
  function answerOf(card) {
    if (card.kind === 'build') return { zh: card.tiles.map(t => t.zh).join('') + card.b.punct, hu: card.b.hu };
    return { zh: card.f.zh.replace('＿', tok(card.f.p.zh, card.f.p.py)), hu: card.f.hu };
  }

  function renderCard() {
    run.submitted = false;
    updateHeader();
    const fb = document.getElementById('smFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.cardIdx];
    if (!card.kind) Object.assign(card, settings.mode === 'fill' ? fillCard(card.item) : buildCard(card.item));
    const el = document.getElementById('smCard');
    if (card.kind === 'build') {
      card.placed = [];
      el.innerHTML = `
        <div class="cj-prompt">
          <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Sorba rakás</span><span class="cj-pe-dot">·</span>HSK ${card.b.level}</div>
          <div class="kana-task">Rakd sorba a szavakat!</div>
          <div class="sm-hu">${esc(card.b.hu)}</div>
        </div>
        <div class="sm-answer" id="smAnswer" aria-live="polite"></div>
        <div class="sm-bank" id="smBank"></div>
        <div class="sm-actions">
          <button class="btn btn-outline sm-undo" id="smUndo" type="button">Vissza</button>
          <button class="btn btn-primary sm-check" id="smCheck" type="button" disabled>Ellenőrzés</button>
        </div>
        <button class="dont-know-btn" type="button">Nem tudom</button>`;
      drawBuild(card);
      document.getElementById('smUndo').addEventListener('click', () => {
        if (run.submitted || !card.placed.length) return;
        card.placed.pop(); drawBuild(card);
      });
      document.getElementById('smCheck').addEventListener('click', () => checkBuild(card));
      el.querySelector('.dont-know-btn').addEventListener('click', () => {
        if (run.submitted) return;
        card.placed = card.orders[0].map(k => card.tiles[k]);
        drawBuild(card);
        lockBuild(card, null);
        finalize(card, false, { dontKnow: true });
      });
    } else {
      const i = card.f.zh.indexOf('＿');
      el.innerHTML = `
        <div class="cj-prompt">
          <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Szócskák</span><span class="cj-pe-dot">·</span>HSK ${card.f.level}</div>
          <div class="kana-task">Melyik szócska hiányzik?</div>
          <div class="mw-sentence">${rich(card.f.zh.slice(0, i))}<span class="mw-blank" aria-label="hiányzó szócska">?</span>${rich(card.f.zh.slice(i + 1))}</div>
          <div class="mw-hu">${esc(card.f.hu)}</div>
        </div>
        <div class="cj-options mw-options">
          ${card.options.map((o, k) => `<button class="cj-option" type="button" data-idx="${k}"><span class="mw-opt-zh" lang="zh-CN">${esc(o.zh)}</span><span class="mw-opt-py">${esc(o.py)}</span></button>`).join('')}
        </div>
        <button class="dont-know-btn" type="button">Nem tudom</button>`;
      const buttons = el.querySelectorAll('.cj-option');
      const lock = () => el.querySelectorAll('.cj-option, .dont-know-btn').forEach(b => { b.disabled = true; });
      buttons.forEach(btn => btn.addEventListener('click', () => {
        if (run.submitted) return;
        const idx = parseInt(btn.dataset.idx, 10);
        const ok = idx === card.right;
        lock();
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) buttons[card.right].classList.add('reveal-correct');
        fillBlank(card, ok);
        finalize(card, ok, { idx: idx });
      }));
      el.querySelector('.dont-know-btn').addEventListener('click', () => {
        if (run.submitted) return;
        lock();
        buttons[card.right].classList.add('reveal-correct');
        fillBlank(card, false);
        finalize(card, false, { dontKnow: true });
      });
    }
  }

  function fillBlank(card, ok) {
    const b = document.querySelector('#smCard .mw-blank');
    if (!b) return;
    const span = document.createElement('span');
    span.className = 'mw-fill' + (ok ? ' is-ok' : '');
    span.innerHTML = rich(tok(card.f.p.zh, card.f.p.py));       // saját adatból, nem a felhasználótól
    b.replaceWith(span);
  }

  // a lerakott kártyák fent, a még szabadok lent; koppintásra mennek oda-vissza
  function drawBuild(card) {
    const ans = document.getElementById('smAnswer');
    const bank = document.getElementById('smBank');
    if (!ans || !bank) return;
    const used = card.placed.map(t => t.k);
    ans.innerHTML = (card.placed.length
      ? card.placed.map((t, i) => `<button class="sm-tile is-placed" type="button" data-pos="${i}">${rich(t.zh)}</button>`).join('')
      : '<span class="sm-answer-hint">Koppints a szavakra a helyes sorrendben.</span>') +
      (card.placed.length ? `<span class="sm-punct" lang="zh-CN">${esc(card.b.punct)}</span>` : '');
    bank.innerHTML = card.bank.map(t => used.indexOf(t.k) >= 0
      ? `<span class="sm-tile-slot" aria-hidden="true">${rich(t.zh)}</span>`
      : `<button class="sm-tile" type="button" data-k="${t.k}">${rich(t.zh)}</button>`).join('');
    ans.querySelectorAll('[data-pos]').forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      card.placed.splice(parseInt(btn.dataset.pos, 10), 1); drawBuild(card);
    }));
    bank.querySelectorAll('[data-k]').forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      card.placed.push(card.tiles[parseInt(btn.dataset.k, 10)]); drawBuild(card);
    }));
    const done = card.placed.length === card.tiles.length;
    const check = document.getElementById('smCheck');
    if (check) check.disabled = !done || run.submitted;
    const undo = document.getElementById('smUndo');
    if (undo) undo.disabled = !card.placed.length || run.submitted;
  }

  // a lerakott sor összevetése a hozzá legközelebbi jó sorrenddel: helyén lévő kártya zöld, a többi piros
  function lockBuild(card, ok) {
    const text = card.placed.map(t => t.text);
    let best = card.orders[0], bestHit = -1;
    card.orders.forEach(o => {
      const hit = o.filter((k, i) => card.tiles[k].text === text[i]).length;
      if (hit > bestHit) { bestHit = hit; best = o; }
    });
    document.querySelectorAll('#smAnswer .sm-tile').forEach((btn, i) => {
      btn.disabled = true;
      if (ok !== null) btn.classList.add(card.tiles[best[i]].text === text[i] ? 'is-ok' : 'is-bad');
    });
    document.querySelectorAll('#smCard .sm-actions .btn, #smCard .dont-know-btn').forEach(b => { b.disabled = true; });
    run.submitted = true;
  }
  function checkBuild(card) {
    if (run.submitted || card.placed.length !== card.tiles.length) return;
    const text = card.placed.map(t => t.text).join('');
    const ok = card.answers.indexOf(text) >= 0;
    lockBuild(card, ok);
    finalize(card, ok, { mine: card.placed.map(t => t.zh).join('') + card.b.punct });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    if (ok) { run.score += 10; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); }
    else    { run.streak = 0; }
    const code = ok ? null : info.dontKnow ? 'dont_know' : card.kind === 'build' ? 'wrong_order' : 'wrong_particle';
    run.results.push({ item: card.kind === 'build' ? card.b.id : card.f.id, rule: card.rule.key, correct: ok, errorCode: code });
    const ans = answerOf(card);
    if (!ok) run.missed.push(ans);
    document.getElementById('smScore').textContent = run.score;
    document.getElementById('smStreak').textContent = run.streak;
    play(reading(ans.zh), 0.85);
    if (ok) { run.advanceTimer = setTimeout(advance, AUTO_ADVANCE_MS); return; }
    renderFeedback(card, info, ans);
  }

  function renderFeedback(card, info, ans) {
    const fb = document.getElementById('smFeedback');
    const isLast = run.cardIdx + 1 >= run.cards.length;
    let mine = '';
    if (card.kind === 'build' && info.mine) mine = `<span class="mw-fb-zh">${rich(info.mine)}</span>`;
    if (card.kind === 'fill' && info.idx != null) {
      const o = card.options[info.idx];
      mine = `<strong class="mw-fb-mw">${inlineWord(o.zh, o.py)}</strong> <span class="mw-fb-short">${prose(o.short)}</span>`;
    }
    const others = card.kind === 'build' && card.orders.length > 1
      ? `<br><span class="sm-also">Így is jó: ${card.orders.slice(1).map(o => `<span class="mw-fb-zh">${rich(o.map(k => card.tiles[k].zh).join('') + card.b.punct)}</span>`).join(' · ')}</span>`
      : '';
    fb.className = 'conj-feedback ' + (info.dontKnow ? 'pr-fb-dontknow' : 'pr-fb-wrong');
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${info.dontKnow ? '💡' : '🤔'}</span>
        <span class="pr-fb-title">${info.dontKnow ? 'Ez a helyes' : 'Nézzük meg együtt'}</span>
      </div>
      <div class="pr-fb-explain">
        <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text"><span class="mw-fb-zh">${rich(ans.zh)}</span><br>${esc(ans.hu)}${others}</span></div>
        ${mine ? `<div class="pfe-row pfe-wrong"><span class="pfe-label">${card.kind === 'build' ? 'A te sorrended' : 'A te válaszod'}</span><span class="pfe-text">${mine}</span></div>` : ''}
        <div class="pfe-row pfe-rule"><span class="pfe-label">Szabály</span><span class="pfe-text"><strong>${prose(card.rule.title)}</strong><br>${prose(card.rule.text)}</span></div>
      </div>
      <div class="tone-fb-actions"><button class="btn btn-outline" id="smAgain" type="button">${PLAY} Meghallgatom</button></div>
      <button class="btn btn-primary cj-next" id="smNext" type="button">${isLast ? 'Eredmények' : 'Következő'}</button>`;
    document.getElementById('smAgain').addEventListener('click', () => play(reading(ans.zh), 0.7));
    document.getElementById('smNext').addEventListener('click', advance);
  }

  function advance() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    run.cardIdx++;
    if (run.cardIdx >= run.cards.length) showSummary();
    else renderCard();
    HanziFlowRound.scrollToRound();
  }

  /* ── G) Összesítő ──────────────────────────────── */
  function showSummary() {
    HanziFlowStats.recordSession({
      module: 'sentence', mode: settings.mode,
      results: run.results, score: run.score, startTs: run.roundStartTs
    });
    const p = loadProfile();
    const per = {};
    run.results.forEach(r => {
      const st = p.ruleStats[r.rule] = p.ruleStats[r.rule] || { attempts: 0, correct: 0 };
      st.attempts++; if (r.correct) st.correct++;
      const x = per[r.rule] = per[r.rule] || [0, 0]; x[1]++; if (r.correct) x[0]++;
      p.totalAttempts++; if (r.correct) p.totalCorrect++;
    });
    p.bestStreak = Math.max(p.bestStreak || 0, run.bestStreak);
    saveProfile(p);

    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const weak = Object.keys(per).filter(k => per[k][1] >= 2 && per[k][0] / per[k][1] < 0.6);
    document.getElementById('smCard').innerHTML = '';
    const fb = document.getElementById('smFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('smProgressFill').style.width = '100%';
    HanziFlowPractice.summary('smSummary', {
      correct: correct, total: total, pre: 'sm', back: 'Vissza a szabályokhoz', again: startRound, close: backToLobby,
      note: weak.length ? 'Ezeket a szabályokat érdemes átnézni: ' + weak.map(k => `<strong>${prose(k)}</strong>`).join(', ') + '.' : '',
      missed: run.missed.slice(0, 12).map(a => ({ html: rich(a.zh), hu: a.hu, say: reading(a.zh) }))
    });
    if (pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan kör!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLobby() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLobby = true; run.cards = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');   // → a kör-őr elmenti a részeredményt
    document.getElementById('smRuntime').classList.add('hidden');
    ['smLobby', 'smRules'].forEach(id => document.getElementById(id).classList.remove('hidden'));
    renderStatsBar(); renderRules();
  }

  /* ── H) Init ───────────────────────────────────── */
  document.getElementById('smExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!confirm('Biztosan kilépsz a körből?')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderRules();

  window._sentence = { BUILDS, FILLS, poolFor, buildCard, fillCard, particleDistractors, buildQueue, settings, run, startRound, checkBuild };
}


/* ====================================================
   9c5. DÁTUM, IDŐ, PÉNZ (pages/numbers.html)
   ----------------------------------------------------
   Adatok: js/data/numbers.js (HANZIFLOW_NM: számjegyek, napszakok, magyar nevek, szabályok).
   A kínai alakot a NUM generátor állítja elő szótagonként ([írásjegy, pinyin]):
     num(n)          szám: 零 a kimaradó helyiértéknél, 两千 / 两万, 一 tónusa a 百 / 千 / 万 előtt
     dateParts(…)    év számjegyenként + 年, hónap + 月, nap + 号, 星期 + szám / 天
     timeParts(…)    napszak + óra 点 + perc 分 / 半 / 刻, vagy 差 … 分 … 点
     moneyParts(…)   块 / 毛 / 分 (írásban 元 / 角), 两块, 零 a kimaradó 毛 helyén
   Módok: 'read' (kínaiul látod → melyik érték?), 'say' (az értéket látod → melyik a jó kínai alak?),
          'hear' (hallod → melyik érték?). A rossz válaszok tipikus hibákból állnak (二 a 两 helyett,
          hiányzó 零, „fél négy" csapda, napszak, sorrend), mindegyikhez saját magyarázat tartozik.
   ==================================================== */
function initNumbersPage() {
  const PROFILE_KEY  = 'hanziflow_numbers_profile_v1';
  const SETTINGS_KEY = 'hanziflow_numbers_settings_v1';
  const NM = (typeof HANZIFLOW_NM !== 'undefined') ? HANZIFLOW_NM : null;
  if (!NM) return;
  const AUTO_ADVANCE_MS = 1300;
  const { esc, rich, prose, reading } = HanziFlowZh;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const rnd = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rnd(arr.length)];
  const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const PLAY_BIG = PLAY.replace('width="20" height="20"', 'width="34" height="34"');

  /* ── A) A generátor ────────────────────────────── */
  const DIG = NM.digits;
  const U = { shi: ['十', 'shí'], bai: ['百', 'bǎi'], qian: ['千', 'qiān'], wan: ['万', 'wàn'] };
  const DIAN = ['点', 'diǎn'], FEN = ['分', 'fēn'], BAN = ['半', 'bàn'], KE = ['刻', 'kè'], CHA = ['差', 'chà'];
  const NIAN = ['年', 'nián'], YUE = ['月', 'yuè'], HAO = ['号', 'hào'], XQ = [['星', 'xīng'], ['期', 'qī']];
  const KUAI = ['块', 'kuài'], MAO = ['毛', 'máo'], YUAN = ['元', 'yuán'], JIAO = ['角', 'jiǎo'], QIAN = ['钱', 'qián'];
  const LIANG = ['两', 'liǎng'];
  const FOURTH = 'àèìòùǜ';
  // szótagok → {汉字|pīn yīn} jelölés, szavanként (二〇二六年 · 十月 · 十八号 · 星期天), hogy a szó ne törjön ketté;
  // az írásjel pinyin nélkül marad
  const WORD_END = '年月号点分块毛元角钱刻半';
  function toMarkup(parts) {
    let out = '', zh = '', py = [];
    const flush = () => { if (zh) out += '{' + zh + '|' + py.join(' ') + '}'; zh = ''; py = []; };
    parts.forEach(p => {
      if (!p[1]) { flush(); out += p[0]; return; }
      zh += p[0]; py.push(p[1]);
      if (WORD_END.indexOf(p[0]) >= 0) flush();
    });
    flush();
    return out;
  }
  const zhOf = parts => parts.map(p => p[0]).join('');
  // 一 közvetlenül egység előtt: 4. tónus előtt yí, máskor yì
  const yiBefore = unit => ['一', Array.from(unit[1]).some(c => FOURTH.indexOf(c) >= 0) ? 'yí' : 'yì'];

  function dig(d, unit) {
    if (d === 2 && (unit === 'qian' || unit === 'wan')) return LIANG;
    if (d === 1 && unit !== 'shi') return yiBefore(U[unit]);
    return DIG[d];
  }
  // 1–9999; lead: a szám eleje (ott 十二, nem 一十二)
  function small(n, lead) {
    const out = [];
    const ds = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10];
    const us = ['qian', 'bai', 'shi'];
    let started = false, zero = false;
    for (let i = 0; i < 3; i++) {
      const d = ds[i];
      if (!d) { if (started) zero = true; continue; }
      if (zero) { out.push(DIG[0]); zero = false; }
      if (us[i] === 'shi' && d === 1 && !started && lead) out.push(U.shi);
      else out.push(dig(d, us[i]), U[us[i]]);
      started = true;
    }
    const u = n % 10;
    if (u) { if (zero) out.push(DIG[0]); out.push(DIG[u]); }
    return out;
  }
  function num(n) {
    if (n === 0) return [DIG[0]];
    if (n < 10000) return small(n, true);
    const hi = Math.floor(n / 10000), lo = n % 10000;
    let out = hi < 3 ? [dig(hi, 'wan')] : small(hi, true);
    out = out.concat([U.wan]);
    if (lo) { if (lo < 1000) out.push(DIG[0]); out = out.concat(small(lo, false)); }
    return out;
  }
  const digits = n => Array.from(String(n)).map(c => c === '0' ? ['〇', 'líng'] : DIG[+c]);
  // egység előtti darabszám: 2 → 两, 1 → yí / yì
  const count = (n, unit) => n === 2 ? [LIANG] : n === 1 ? [yiBefore(unit)] : num(n);

  const periodOf = h => NM.periods.find(p => h >= p[0] && h <= p[1]);
  const hourParts = h => { const h12 = h % 12 || 12; return h12 === 2 ? [LIANG] : num(h12); };
  const minuteParts = m => (m < 10 ? [DIG[0], DIG[m]] : num(m)).concat([FEN]);
  function timeParts(h, m, variant) {
    if (variant === 'cha' && m >= 50) {
      const h2 = (h + 1) % 24;
      return periodOf(h2)[2].concat([CHA], count(60 - m, FEN), [FEN], hourParts(h2), [DIAN]);
    }
    const out = periodOf(h)[2].concat(hourParts(h), [DIAN]);
    if (m === 0) return out;
    if (m === 30) return out.concat([BAN]);
    if (variant === 'ke' && m === 15) return out.concat([yiBefore(KE), KE]);
    if (variant === 'ke' && m === 45) return out.concat([DIG[3], KE]);
    return out.concat(minuteParts(m));
  }
  const weekdayOf = (y, mo, d) => new Date(y || 2026, mo - 1, d).getDay();
  const weekdayParts = wd => XQ.concat([wd === 0 ? ['天', 'tiān'] : DIG[wd]]);
  // a 0 (év, hónap, nap) és a null (a hét napja) kimarad
  function dateParts(y, mo, d, wd) {
    let out = [];
    if (y) out = out.concat(digits(y), [NIAN]);
    if (mo) out = out.concat(num(mo), [YUE]);
    if (d) out = out.concat(num(d), [HAO]);
    if (wd != null) out = out.concat(out.length ? [['，', '']] : [], weekdayParts(wd));
    return out;
  }
  // c: fillér (100 = 1 jüan); variant: '' · 'short' (三块五) · 'written' (元 / 角) · 'qian' (十块钱)
  function moneyParts(c, variant) {
    const y = Math.floor(c / 100), j = Math.floor(c / 10) % 10, f = c % 10;
    const big = variant === 'written' ? YUAN : KUAI, mid = variant === 'written' ? JIAO : MAO;
    if (!c) return [DIG[0], big];
    let out = [];
    if (y) out = out.concat(count(y, big), [big]);
    if (j) out = out.concat(count(j, mid), (variant === 'short' && y && !f) ? [] : [mid]);
    if (f) out = out.concat(y && !j ? [DIG[0]] : [], count(f, FEN), [FEN]);
    if (variant === 'qian' && y && !j && !f) out = out.concat([QIAN]);
    return out;
  }

  const pad = n => (n < 10 ? '0' : '') + n;
  const numLabel = n => n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);
  const timeLabel = (h, m) => ((h + 24) % 24) + ':' + pad((m + 60) % 60);
  const moneyLabel = c => { const y = Math.floor(c / 100), r = c % 100; return (r ? y + ',' + pad(r) : String(y)) + ' jüan'; };
  function dateLabel(y, mo, d, wd) {
    let s = '';
    if (y) s += y + '.';
    if (mo) s += (s ? ' ' : '') + NM.months[mo - 1];
    if (d) s += (s ? ' ' : '') + d + '.';
    if (wd != null) s += (s ? ', ' : '') + NM.days[wd];
    return s;
  }
  const swapLiang = (parts, to) => parts.map(p => p[0] === '两' ? to : p);

  /* ── B) Feladványok témánként ──────────────────── */
  // mindegyik: { topic, label, canon (helyes alak), show (a kártyán látható alak), say: [{parts, code}], read: [{label, code}] }
  function numVariants(n) {
    const s = String(n), out = [];
    for (let i = 0; i + 1 < s.length; i++) if (s[i] !== s[i + 1]) out.push(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2));
    for (let i = 1; i <= s.length; i++) out.push(s.slice(0, i) + '0' + s.slice(i));
    for (let i = 1; i < s.length; i++) if (s[i] === '0') out.push(s.slice(0, i) + s.slice(i + 1));
    out.push(String(n + 1), String(n + 10));
    const seen = {};
    return out.map(Number).filter(v => v > 0 && v !== n && v < 100000000 && !seen[v] && (seen[v] = true));
  }
  function randNum() {
    const r = Math.random();
    if (r < 0.1)  return 1 + rnd(10);
    if (r < 0.4)  return 11 + rnd(89);
    if (r < 0.55) return (1 + rnd(9)) * 100 + rnd(10);
    if (r < 0.8)  return 100 + rnd(900);
    if (r < 0.95) return (1 + rnd(9)) * 1000 + pick([0, rnd(10), rnd(10) * 10, rnd(100), rnd(1000)]);
    return (1 + rnd(9)) * 10000 + pick([0, rnd(10000), rnd(10) * 1000]);
  }
  function numItem() {
    const n = randNum();
    const canon = num(n);
    const say = [];
    if (zhOf(canon).indexOf('零') >= 0) say.push({ parts: canon.filter(p => p[0] !== '零'), code: 'num_zero' });
    if (n >= 10) say.push({ parts: digits(n).map(p => p[0] === '〇' ? DIG[0] : p), code: 'num_digits' });
    if (n >= 10 && n < 20) say.push({ parts: [DIG[1]].concat(canon), code: 'num_form' });
    const vs = numVariants(n);
    vs.forEach(v => say.push({ parts: num(v), code: 'value' }));
    return { topic: 'num', label: numLabel(n), canon: canon, show: canon, say: say,
             read: vs.map(v => ({ label: numLabel(v), code: 'value' })) };
  }

  function timeItem() {
    const h = 6 + rnd(18);
    const m = pick([0, 0, 5, 10, 15, 20, 30, 30, 40, 45, 50, 55, rnd(60)]);
    const variant = (m === 15 || m === 45) ? pick(['', 'ke']) : m >= 50 ? pick(['', '', 'cha']) : '';
    const canon = timeParts(h, m, '');
    const say = [], read = [];
    if ((h % 12 || 12) === 2) say.push({ parts: swapLiang(canon, DIG[2]), code: 'liang_er' });
    if (m === 30) {
      say.push({ parts: timeParts((h + 1) % 24, 30, ''), code: 'ban' });       // 15:30 → „fél négy" → 四点半 (hibás)
      read.push({ label: timeLabel(h - 1, 30), code: 'ban' });                // 三点半 → „fél három" → 2:30 (hibás)
    }
    const h2 = h + 12 <= 23 ? h + 12 : h - 12;
    say.push({ parts: timeParts(h2, m, ''), code: 'period' });
    read.push({ label: timeLabel(h2, m), code: 'period' });
    if (m && m !== 30) say.push({ parts: periodOf(h)[2].concat(minuteParts(m), hourParts(h), [DIAN]), code: 'wrong_order' });
    if (variant === 'ke') read.push({ label: timeLabel(h, m === 15 ? 10 : 30), code: 'ke' }, { label: timeLabel(h, m === 15 ? 1 : 3), code: 'ke' });
    if (variant === 'cha') read.push({ label: timeLabel(h + 1, 60 - m), code: 'cha' });
    [5, 10, -5, -10, 20].forEach(dm => {
      const m2 = (m + dm + 60) % 60;
      if (m2 === m) return;
      say.push({ parts: timeParts(h, m2, ''), code: 'value' });
      read.push({ label: timeLabel(h, m2), code: 'value' });
    });
    read.push({ label: timeLabel(h + 1, m), code: 'value' }, { label: timeLabel(h - 1, m), code: 'value' });
    return { topic: 'time', label: timeLabel(h, m), canon: canon, show: timeParts(h, m, variant), say: say, read: read };
  }

  function dateItem() {
    const y = Math.random() < 0.5 ? 1990 + rnd(46) : 0;
    const mo = 1 + rnd(12);
    const dmax = new Date(y || 2026, mo, 0).getDate();
    const d = 1 + rnd(dmax);
    const wd = Math.random() < 0.6 ? weekdayOf(y, mo, d) : null;
    const canon = dateParts(y, mo, d, wd);
    const say = [], read = [];
    const yearP = y ? digits(y).concat([NIAN]) : [];
    const wdP = wd != null ? [['，', '']].concat(weekdayParts(wd)) : [];
    say.push({ parts: yearP.concat(num(d), [HAO], num(mo), [YUE], wdP), code: 'wrong_order' });
    if (y) say.push({ parts: num(y).concat([NIAN], num(mo), [YUE], num(d), [HAO], wdP), code: 'year_digits' });
    if (mo === 2) say.push({ parts: yearP.concat([LIANG, YUE], num(d), [HAO], wdP), code: 'month_liang' });
    if (wd === 2) say.push({ parts: dateParts(y, mo, d, null).concat([['，', '']], XQ, [LIANG]), code: 'week_liang' });
    if (wd === 0) say.push({ parts: dateParts(y, mo, d, null).concat([['，', '']], XQ, [DIG[7]]), code: 'sunday' });
    if (d <= 12 && d !== mo) read.push({ label: dateLabel(y, d, mo, wd), code: 'wrong_order' });
    const alt = [];
    [1, -1].forEach(k => { const mo2 = (mo + k + 11) % 12 + 1; alt.push([y, mo2, Math.min(d, new Date(y || 2026, mo2, 0).getDate()), wd]); });
    [1, -1, 10, -10].forEach(k => { const d2 = d + k; if (d2 >= 1 && d2 <= dmax) alt.push([y, mo, d2, wd]); });
    if (wd != null) [1, 3].forEach(k => alt.push([y, mo, d, (wd + k) % 7]));
    if (y) alt.push([y + pick([1, -1, 10]), mo, d, wd]);
    alt.forEach(a => {
      say.push({ parts: dateParts(a[0], a[1], a[2], a[3]), code: 'value' });
      read.push({ label: dateLabel(a[0], a[1], a[2], a[3]), code: 'value' });
    });
    return { topic: 'date', label: dateLabel(y, mo, d, wd), canon: canon, show: canon, say: say, read: read };
  }

  function randCents() {
    const r = Math.random();
    if (r < 0.3)  return (1 + rnd(200)) * 100;
    if (r < 0.65) return (1 + rnd(99)) * 100 + (1 + rnd(9)) * 10;
    if (r < 0.75) return (1 + rnd(20)) * 100 + 1 + rnd(9);
    if (r < 0.9)  return (1 + rnd(50)) * 100 + 11 + rnd(89);
    return 10 + rnd(90);
  }
  function moneyItem() {
    const c = randCents();
    const y = Math.floor(c / 100), j = Math.floor(c / 10) % 10, f = c % 10;
    const variant = (y && j && !f) ? pick(['', 'short']) : (y && !j && !f) ? pick(['', 'qian']) : pick(['', '', 'written']);
    const canon = moneyParts(c, '');
    const say = [], read = [];
    if (zhOf(canon).indexOf('两') >= 0) say.push({ parts: swapLiang(canon, DIG[2]), code: 'liang_er' });
    if (y && !j && f) { say.push({ parts: canon.filter(p => p[0] !== '零'), code: 'num_zero' }); read.push({ label: moneyLabel(y * 100 + f * 10), code: 'num_zero' }); }
    if (variant === 'short') read.push({ label: moneyLabel(y * 100 + j), code: 'num_zero' });       // 三块五 ≠ 3,05
    const shifted = y && y < 10 && j ? y * 10 + j : (!y && j ? j * 100 + f * 10 : 0);
    if (shifted && shifted !== c) { say.push({ parts: moneyParts(shifted, ''), code: 'unit' }); read.push({ label: moneyLabel(shifted), code: 'unit' }); }
    const vs = [];
    numVariants(y || j).forEach(v => { if (y && v < 10000) vs.push(v * 100 + j * 10 + f); else if (!y && v < 10) vs.push(v * 10 + f); });
    vs.push(c + 10, c + 100, c > 100 ? c - 100 : c + 200);
    vs.filter(v => v > 0 && v !== c).forEach(v => {
      say.push({ parts: moneyParts(v, ''), code: 'value' });
      read.push({ label: moneyLabel(v), code: 'value' });
    });
    return { topic: 'money', label: moneyLabel(c), canon: canon, show: moneyParts(c, variant), say: say, read: read };
  }
  const ITEM = { num: numItem, date: dateItem, time: timeItem, money: moneyItem };
  const TOPICS = [
    { id: 'num', name: 'Számok', key: 'Számok' }, { id: 'date', name: 'Dátum', key: 'Dátum' },
    { id: 'time', name: 'Idő', key: 'Idő' }, { id: 'money', name: 'Pénz', key: 'Pénz' }, { id: 'mix', name: 'Vegyes' }
  ];
  const TOPIC = {};
  TOPICS.forEach(t => { TOPIC[t.id] = t; });

  // Mi a hiba? (a rossz válasz kódja szerint; a téma szerinti változat elsőbbséget kap)
  const WHY = {
    value: 'Ez egy másik érték: nézd meg még egyszer a számokat.',
    num_zero: 'Ha egy helyiérték kimarad, {零|líng} jelzi: {一百零五|yì bǎi líng wǔ} = 105. {零|líng} nélkül a {一百五|yì bǎi wǔ} 150-et jelent.',
    num_zero_money: 'Ha a {毛|máo} helye üres, {零|líng} kell: {一块零五分|yí kuài líng wǔ fēn} = 1,05. A {三块五|sān kuài wǔ} viszont 3,50, mert a végéről a {毛|máo} maradt el.',
    num_digits: 'Mennyiségnél a helyiérték is kell ({十|shí}, {百|bǎi}, {千|qiān}). Számjegyenként csak az évszámot és a telefonszámot olvassuk.',
    num_form: '10 és 19 között a {十|shí} elé nem kerül {一|yī}: {十五|shí wǔ}.',
    liang_er: 'Óra és pénz előtt a kettő {两|liǎng}: {两点|liǎng diǎn}, {两块|liǎng kuài}, {两毛|liǎng máo}. A {十二|shí èr} és a {二十|èr shí} viszont {二|èr}-vel áll.',
    month_liang: 'A hónap neve szám + {月|yuè}: {二月|èr yuè} = február. A {两个月|liǎng ge yuè} két hónapot jelent (időtartam).',
    week_liang: 'A hét napja {星期|xīng qī} + szám, itt {二|èr} áll: {星期二|xīng qī èr} = kedd.',
    sunday: 'Vasárnap {星期天|xīng qī tiān} vagy {星期日|xīng qī rì} — {星期七|xīng qī qī} nincs.',
    year_digits: 'Az évszámot számjegyenként mondjuk: {二〇二六年|èr líng èr liù nián}, nem mennyiségként.',
    wrong_order_date: 'A dátum sorrendje: év → hónap → nap → a hét napja.',
    wrong_order_time: 'Előbb az óra ({点|diǎn}), aztán a perc ({分|fēn}): {八点十分|bā diǎn shí fēn}.',
    ban: 'A {半|bàn} a kimondott órához ad hozzá fél órát: {三点半|sān diǎn bàn} = 3:30, vagyis magyarul „fél négy".',
    period: 'Figyeld a napszakot: {早上|zǎo shang} reggel, {上午|shàng wǔ} délelőtt, {中午|zhōng wǔ} délben, {下午|xià wǔ} délután, {晚上|wǎn shang} este.',
    unit: '1 {块|kuài} = 10 {毛|máo} = 100 {分|fēn}: a {三块五|sān kuài wǔ} 3,50, a {三毛五|sān máo wǔ} 0,35.',
    ke: '{一刻|yí kè} = negyed óra (15 perc), {三刻|sān kè} = háromnegyed (45 perc).',
    cha: 'A {差|chà} azt jelenti: hiányzik. {差五分九点|chà wǔ fēn jiǔ diǎn} = 5 perc hiányzik a 9-hez, azaz 8:55.'
  };
  const whyOf = (code, topic) => WHY[code + '_' + topic] || WHY[code] || WHY.value;
  const TASK = { num: 'Mennyi ez?', date: 'Melyik nap ez?', time: 'Hány óra?', money: 'Mennyibe kerül?' };

  /* ── C) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    mode: ['read', 'say', 'hear'].indexOf(saved.mode) >= 0 ? saved.mode : 'read',
    topic: TOPIC[saved.topic] ? saved.topic : 'num',
    cardCount: [10, 20, 40].indexOf(saved.cardCount) >= 0 ? saved.cardCount : 10
  };
  if (window.HanziFlowPath) HanziFlowPath.apply('numbers', settings);
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.topicStats) ? p : { topicStats: {}, totalAttempts: 0, totalCorrect: 0, bestStreak: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }

  /* ── D) Kártyák ────────────────────────────────── */
  // a „Vegyes" témánál a gyengébb téma gyakrabban jön
  function topicQueue(count) {
    if (settings.topic !== 'mix') return Array.from({ length: count }, () => settings.topic);
    const p = loadProfile();
    const ids = ['num', 'date', 'time', 'money'];
    const w = ids.map(id => { const st = p.topicStats[TOPIC[id].key]; return !st || !st.attempts ? 2 : st.correct / st.attempts >= 0.8 ? 1 : 3; });
    const sum = w.reduce((a, b) => a + b, 0);
    return Array.from({ length: count }, () => { let r = Math.random() * sum; for (let i = 0; i < ids.length; i++) { r -= w[i]; if (r < 0) return ids[i]; } return ids[0]; });
  }
  // három rossz válasz: legfeljebb kettő „formahiba", a többi más érték; egyezés nélkül
  function choose(list, keyOf, taken) {
    const seen = {};
    taken.forEach(k => { seen[k] = true; });
    const forms = [], values = [];
    shuffle(list).forEach(o => { const k = keyOf(o); if (seen[k]) return; seen[k] = true; (o.code === 'value' ? values : forms).push(o); });
    const out = forms.slice(0, 2).concat(values).slice(0, 3);
    forms.slice(2).forEach(o => { if (out.length < 3) out.push(o); });
    return out;
  }
  function makeCard(topic) {
    const it = ITEM[topic]();
    if (settings.mode === 'say') {
      const wrong = choose(it.say, o => zhOf(o.parts), [zhOf(it.canon)]);
      const options = shuffle([{ parts: it.canon, ok: true }].concat(wrong));
      return { topic: topic, it: it, options: options, right: options.findIndex(o => o.ok) };
    }
    const wrong = choose(it.read, o => o.label, [it.label]);
    const options = shuffle([{ label: it.label, ok: true }].concat(wrong));
    return { topic: topic, it: it, options: options, right: options.findIndex(o => o.ok) };
  }

  /* ── E) Fejléc, tudnivalók, „Próbáld ki" ───────── */
  function renderStatsBar() {
    const p = loadProfile(), n = p.totalAttempts;
    HanziFlowPractice.stats('nmStatsBar', [[n, 'válasz'], [n && Math.round(p.totalCorrect / n * 100) + '%', 'pontosság']]);
  }

  function exampleOf(e) {
    if (e[0] === 'n') return { zh: toMarkup(num(e[1])), hu: numLabel(e[1]) };
    if (e[0] === 't') return { zh: toMarkup(timeParts(e[1], e[2], e[3] || '')), hu: timeLabel(e[1], e[2]) };
    if (e[0] === 'd') { const wd = e[4] ? weekdayOf(e[1], e[2], e[3]) : null; return { zh: toMarkup(dateParts(e[1], e[2], e[3], wd)), hu: dateLabel(e[1], e[2], e[3], wd) }; }
    if (e[0] === 'm') return { zh: toMarkup(moneyParts(e[1], e[2] || '')), hu: moneyLabel(e[1]) };
    return { zh: e[1], hu: e[2] };
  }
  const sayBtn = (zh, cls) => `<button class="${cls || 'mw-ex-btn'}" type="button" data-say="${esc(reading(zh))}">`;

  let tab = 'num';
  function renderRef() {
    const el = document.getElementById('nmRef');
    if (!el) return;
    const p = loadProfile();
    const t = NM.tabs.find(x => x.id === tab) || NM.tabs[0];
    const st = p.topicStats[TOPIC[t.id].key];
    const pct = st && st.attempts ? Math.round(st.correct / st.attempts * 100) : null;
    const tabs = NM.tabs.map(x => `<button class="py-tab${x.id === t.id ? ' active' : ''}" type="button" data-tab="${x.id}" aria-pressed="${x.id === t.id}">${esc(x.title)}</button>`).join('');
    const input = {
      num:   '<input class="nm-try-input" id="nmTry" type="number" inputmode="numeric" min="0" max="99999999" step="1" value="2026">',
      date:  '<input class="nm-try-input" id="nmTry" type="date" value="2026-10-18">',
      time:  '<input class="nm-try-input" id="nmTry" type="time" value="15:30">',
      money: '<input class="nm-try-input" id="nmTry" type="text" inputmode="decimal" maxlength="8" value="12,50">'
    }[t.id];
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">Tudnivalók</h2>
        <p class="tone-chart-sub">Számok, dátum, időpont és ár — a szabályok példákkal. Koppints egy példára, és meghallgatod.</p>
      </div>
      <div class="py-tabs" role="group" aria-label="Témák">${tabs}</div>
      ${pct !== null ? `<p class="mw-group-sub">Eddig ebben a témában: <strong>${pct}%</strong></p>` : ''}
      <div class="nm-try">
        <label class="nm-try-label" for="nmTry">Próbáld ki: ${esc(t.try)}</label>
        <div class="nm-try-row">${input}</div>
        <div class="nm-try-out" id="nmTryOut" aria-live="polite"></div>
      </div>
      <div class="sm-rule-list">
        ${(NM.rules[t.id] || []).map(r => `
          <article class="sm-rule">
            <h3 class="sm-rule-title">${prose(r[0])}</h3>
            <p class="sm-rule-text">${prose(r[1])}</p>
            <div class="mw-ex">
              ${r[2].map(exampleOf).map(e => `${sayBtn(e.zh)}<span class="mw-ex-zh">${rich(e.zh)}</span><span class="mw-ex-hu">${esc(e.hu)}</span></button>`).join('')}
            </div>
          </article>`).join('')}
      </div>`;
    el.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => { tab = btn.dataset.tab; renderRef(); }));
    bindSay(el);
    const inp = document.getElementById('nmTry');
    inp.addEventListener('input', renderTry);
    renderTry();
  }
  function bindSay(root) {
    root.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      btn.classList.add('is-playing');
      setTimeout(() => btn.classList.remove('is-playing'), 1400);
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.8 });
    }));
  }
  // a beírt értéket csak számmá alakítva használjuk; a kimenet a generátorból jön
  function renderTry() {
    const inp = document.getElementById('nmTry'), out = document.getElementById('nmTryOut');
    if (!inp || !out) return;
    const v = String(inp.value || '').trim();
    let parts = null, label = '';
    if (tab === 'num') {
      const n = parseInt(v, 10);
      if (/^\d{1,8}$/.test(v) && n >= 0) { parts = num(n); label = numLabel(n); }
    } else if (tab === 'date') {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
      if (m) { const y = +m[1], mo = +m[2], d = +m[3], wd = weekdayOf(y, mo, d); parts = dateParts(y, mo, d, wd); label = dateLabel(y, mo, d, wd); }
    } else if (tab === 'time') {
      const m = /^(\d{1,2}):(\d{2})/.exec(v);
      if (m && +m[1] < 24 && +m[2] < 60) { parts = timeParts(+m[1], +m[2], ''); label = timeLabel(+m[1], +m[2]); }
    } else {
      const m = /^(\d{1,4})(?:[.,](\d{1,2}))?$/.exec(v);
      if (m) { const c = (+m[1]) * 100 + (m[2] ? +(m[2] + '0').slice(0, 2) : 0); parts = moneyParts(c, ''); label = moneyLabel(c); }
    }
    if (!parts) { out.innerHTML = '<span class="nm-try-empty">Ezt még nem tudom kiolvasni — nézd meg, jól írtad-e.</span>'; return; }
    const zh = toMarkup(parts);
    out.innerHTML = `${sayBtn(zh, 'nm-try-say')}${PLAY}<span class="mw-fb-zh">${rich(zh)}</span></button><span class="nm-try-label2">${esc(label)}</span>`;
    bindSay(out);
  }

  /* ── F) Lobbi ──────────────────────────────────── */
  function renderLobby() {
    HanziFlowPractice.lobby(document.getElementById('nmLobby'), {
      startId: 'nmStart',
      count: settings.cardCount, pickCount: n => { settings.cardCount = n; }, save: saveSettings, start: startRound,
      groups: [
        { attr: 'mode', label: 'Mód', kind: 'list', value: settings.mode, pick: v => { settings.mode = v; }, items: [
          { id: 'read', name: 'Olvasás',     sub: 'kínaiul látod: melyik érték?' },
          { id: 'say',  name: 'Kimondás',    sub: 'az értéket látod: hogy mondod?' },
          { id: 'hear', name: 'Hallás után', sub: 'hallod: melyik érték?' }] },
        { attr: 'topic', label: 'Téma', kind: 'chips', value: settings.topic, pick: v => { settings.topic = v; }, items: TOPICS.map(t => ({ id: t.id, name: t.name })) }]
    });
  }

  /* ── G) Kör ────────────────────────────────────── */
  const run = {
    inLobby: true, cards: [], cardIdx: 0,
    score: 0, streak: 0, bestStreak: 0, results: [], missed: [],
    submitted: false, roundStartTs: 0, advanceTimer: null
  };

  function startRound() {
    run.cards = topicQueue(settings.cardCount).map(t => ({ topic: t }));
    run.cardIdx = 0; run.score = 0; run.streak = 0; run.bestStreak = 0; run.results = []; run.missed = [];
    run.roundStartTs = Date.now();
    run.inLobby = false;
    HanziFlowRound.begin(function () {
      return { module: 'numbers', mode: settings.mode, results: run.results, score: run.score, startTs: run.roundStartTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['nmLobby', 'nmRef'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('nmRuntime').classList.remove('hidden');
    const sEl = document.getElementById('nmSummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
  }

  function updateHeader() {
    const total = run.cards.length;
    document.getElementById('nmScore').textContent = run.score;
    document.getElementById('nmStreak').textContent = run.streak;
    document.getElementById('nmCardCount').textContent = `Kártya ${Math.min(run.cardIdx + 1, total)} / ${total}`;
    document.getElementById('nmProgressFill').style.width = `${total ? (run.cardIdx / total) * 100 : 0}%`;
  }

  function play(text, speed, btn) {
    if (!window.HanziFlowAudio) return audioFailed();
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 1600); }
    try { HanziFlowAudio.play(text, { speed: speed, onError: audioFailed }); } catch (e) { audioFailed(); }
  }
  function audioFailed() {
    if (settings.mode !== 'hear') return;                 // olvasásnál és kimondásnál a hang csak ráadás
    const el = document.getElementById('nmNoAudio');
    if (el) el.classList.remove('hidden');
  }

  function renderCard() {
    run.submitted = false;
    updateHeader();
    const fb = document.getElementById('nmFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.cardIdx];
    if (!card.it) Object.assign(card, makeCard(card.topic));
    const it = card.it, mode = settings.mode;
    const showZh = toMarkup(it.show);
    const group = TOPIC[card.topic].name;
    let prompt = '', options = [];
    if (mode === 'say') {
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Kimondás</span><span class="cj-pe-dot">·</span>${esc(group)}</div>
        <div class="kana-task">Hogy mondod kínaiul?</div>
        <div class="mw-count-hu">${esc(it.label)}</div>`;
      options = card.options.map(o => `<span class="mw-opt-phrase">${rich(toMarkup(o.parts))}</span>`);
    } else if (mode === 'hear') {
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Hallás után</span><span class="cj-pe-dot">·</span>${esc(group)}</div>
        <div class="kana-task">${TASK[card.topic]}</div>
        <div class="lq-listen">
          <button class="lq-listen-btn" id="nmPlay" type="button" aria-label="Lejátszás">${PLAY_BIG}</button>
          <button class="btn btn-ghost lq-listen-slow" id="nmSlow" type="button">Lassabban</button>
        </div>
        <div class="nm-zh nm-reveal hidden" id="nmReveal">${rich(showZh)}</div>
        <p class="tone-noaudio hidden" id="nmNoAudio">A hang most nem szól. Ezt a kártyát a „Nem tudom" gombbal átugorhatod, vagy válts az Olvasás módra.</p>`;
      options = card.options.map(o => `<span class="nm-opt">${esc(o.label)}</span>`);
    } else {
      prompt = `
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">Olvasás</span><span class="cj-pe-dot">·</span>${esc(group)}</div>
        <div class="kana-task">${TASK[card.topic]}</div>
        <div class="nm-zh">${rich(showZh)}</div>`;
      options = card.options.map(o => `<span class="nm-opt">${esc(o.label)}</span>`);
    }
    document.getElementById('nmCard').innerHTML = `
      <div class="cj-prompt">${prompt}</div>
      <div class="cj-options mw-options${mode === 'say' ? ' mw-options-count' : ''}">
        ${options.map((o, i) => `<button class="cj-option" type="button" data-idx="${i}">${o}</button>`).join('')}
      </div>
      <button class="dont-know-btn" type="button">Nem tudom</button>`;
    const say = reading(showZh);
    const playBtn = document.getElementById('nmPlay');
    if (playBtn) {
      playBtn.addEventListener('click', () => play(say, 0.85, playBtn));
      document.getElementById('nmSlow').addEventListener('click', () => play(say, 0.6, playBtn));
      play(say, 0.85, playBtn);
    }
    const buttons = document.querySelectorAll('#nmCard .cj-option');
    const lock = () => document.querySelectorAll('#nmCard .cj-option, #nmCard .dont-know-btn').forEach(b => { b.disabled = true; });
    buttons.forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      const idx = parseInt(btn.dataset.idx, 10);
      const ok = idx === card.right;
      lock();
      btn.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) buttons[card.right].classList.add('reveal-correct');
      finalize(card, ok, { idx: idx });
    }));
    document.querySelector('#nmCard .dont-know-btn').addEventListener('click', () => {
      if (run.submitted) return;
      lock();
      buttons[card.right].classList.add('reveal-correct');
      finalize(card, false, { dontKnow: true });
    });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    if (ok) { run.score += 10; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); }
    else    { run.streak = 0; }
    const chosen = info.idx != null ? card.options[info.idx] : null;
    const code = ok ? null : info.dontKnow ? 'dont_know' : (chosen.code || 'value');
    run.results.push({ item: card.topic + ':' + card.it.label, topic: TOPIC[card.topic].key, correct: ok, errorCode: code });
    const zh = toMarkup(settings.mode === 'say' ? card.it.canon : card.it.show);
    if (!ok) run.missed.push({ zh: zh, hu: card.it.label });
    document.getElementById('nmScore').textContent = run.score;
    document.getElementById('nmStreak').textContent = run.streak;
    const rev = document.getElementById('nmReveal');
    if (rev) rev.classList.remove('hidden');
    if (settings.mode !== 'hear') play(reading(zh), 0.85);
    if (ok) { run.advanceTimer = setTimeout(advance, AUTO_ADVANCE_MS); return; }
    renderFeedback(card, info, chosen, zh);
  }

  function renderFeedback(card, info, chosen, zh) {
    const fb = document.getElementById('nmFeedback');
    const isLast = run.cardIdx + 1 >= run.cards.length;
    const mine = chosen ? (chosen.parts ? `<span class="mw-fb-zh">${rich(toMarkup(chosen.parts))}</span>` : esc(chosen.label)) : '';
    const specific = chosen && chosen.code && chosen.code !== 'value';
    const why = chosen ? prose(whyOf(chosen.code, card.topic)) : '';
    // konkrét hibánál a „Miért?" elég; más értéknél és „Nem tudom"-nál a téma fő szabálya jön emlékeztetőnek
    const main = (NM.rules[card.topic] || [])[0];
    const tips = !specific && main ? `<strong>${prose(main[0])}</strong><br>${prose(main[1])}` : '';
    fb.className = 'conj-feedback ' + (info.dontKnow ? 'pr-fb-dontknow' : 'pr-fb-wrong');
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${info.dontKnow ? '💡' : '🤔'}</span>
        <span class="pr-fb-title">${info.dontKnow ? 'Ez a helyes' : 'Nézzük meg együtt'}</span>
      </div>
      <div class="pr-fb-explain">
        <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text"><span class="mw-fb-zh">${rich(zh)}</span><br>${esc(card.it.label)}</span></div>
        ${mine ? `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text">${mine}</span></div>` : ''}
        ${why ? `<div class="pfe-row pfe-context"><span class="pfe-label">Miért?</span><span class="pfe-text">${why}</span></div>` : ''}
        ${tips ? `<div class="pfe-row pfe-rule"><span class="pfe-label">Emlékeztető</span><span class="pfe-text">${tips}</span></div>` : ''}
      </div>
      <div class="tone-fb-actions"><button class="btn btn-outline" id="nmAgain" type="button">${PLAY} Meghallgatom</button></div>
      <button class="btn btn-primary cj-next" id="nmNext" type="button">${isLast ? 'Eredmények' : 'Következő'}</button>`;
    document.getElementById('nmAgain').addEventListener('click', () => play(reading(zh), 0.7));
    document.getElementById('nmNext').addEventListener('click', advance);
  }

  function advance() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    run.cardIdx++;
    if (run.cardIdx >= run.cards.length) showSummary();
    else renderCard();
    HanziFlowRound.scrollToRound();
  }

  /* ── H) Összesítő ──────────────────────────────── */
  function showSummary() {
    HanziFlowStats.recordSession({
      module: 'numbers', mode: settings.mode,
      results: run.results, score: run.score, startTs: run.roundStartTs
    });
    const p = loadProfile();
    const per = {};
    run.results.forEach(r => {
      const st = p.topicStats[r.topic] = p.topicStats[r.topic] || { attempts: 0, correct: 0 };
      st.attempts++; if (r.correct) st.correct++;
      const x = per[r.topic] = per[r.topic] || [0, 0]; x[1]++; if (r.correct) x[0]++;
      p.totalAttempts++; if (r.correct) p.totalCorrect++;
    });
    p.bestStreak = Math.max(p.bestStreak || 0, run.bestStreak);
    saveProfile(p);

    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const weak = Object.keys(per).filter(k => per[k][1] >= 2 && per[k][0] / per[k][1] < 0.6);
    document.getElementById('nmCard').innerHTML = '';
    const fb = document.getElementById('nmFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('nmProgressFill').style.width = '100%';
    HanziFlowPractice.summary('nmSummary', {
      correct: correct, total: total, pre: 'nm', back: 'Vissza a tudnivalókhoz', again: startRound, close: backToLobby,
      note: weak.length && settings.topic === 'mix' ? 'Ezt a témát érdemes átnézni: ' + weak.map(k => `<strong>${esc(k)}</strong>`).join(', ') + '.' : '',
      missed: run.missed.slice(0, 12).map(a => ({ html: rich(a.zh), hu: a.hu, say: reading(a.zh) }))
    });
    if (pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan kör!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLobby() {
    if (run.advanceTimer) { clearTimeout(run.advanceTimer); run.advanceTimer = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLobby = true; run.cards = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');   // → a kör-őr elmenti a részeredményt
    document.getElementById('nmRuntime').classList.add('hidden');
    ['nmLobby', 'nmRef'].forEach(id => document.getElementById(id).classList.remove('hidden'));
    renderStatsBar(); renderRef();
  }

  /* ── I) Init ───────────────────────────────────── */
  document.getElementById('nmExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!confirm('Biztosan kilépsz a körből?')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderRef();

  window._numbers = { num, digits, timeParts, dateParts, moneyParts, toMarkup, zhOf, numLabel, timeLabel, dateLabel, moneyLabel,
                      ITEM, makeCard, settings, run, startRound };
}


/* ====================================================
   9c6. HSK PRÓBAVIZSGA (pages/exam.html)
   ----------------------------------------------------
   Adatok: js/data/exam.js (HANZIFLOW_EXAM_LEVELS, HANZIFLOW_EXAM_ITEMS).
   Vizsgaszerű kör: a részek (Hallás, Olvasás, HSK 3-tól Írás) sorban jönnek, menet közben nincs
   visszajelzés, előre-hátra lehet lépni, és a végén jön a pontszám (részenként 100 pont, 60% az átmenő)
   meg a válaszok átnézése. A hallás feladatai kétszer hallgathatók meg; ha a hang nem szól,
   a szöveg megmutatható. A pinyin HSK 1–2-ben alapból látszik, HSK 3–6-ban rejtve van.
   HSK 4-ben két további típus: hallás utáni igaz–hamis (hearJudge) és mondatrészek sorba rakása (sort).
   HSK 5–6-ban négy válaszlehetőség van, és az Írásban új típus: melyik mondat helyes (correct).
   ==================================================== */
function initExamPage() {
  const PROFILE_KEY  = 'hanziflow_exam_profile_v1';
  const SETTINGS_KEY = 'hanziflow_exam_settings_v1';
  const LEVELS = (typeof HANZIFLOW_EXAM_LEVELS !== 'undefined') ? HANZIFLOW_EXAM_LEVELS : null;
  const ITEMS  = (typeof HANZIFLOW_EXAM_ITEMS !== 'undefined') ? HANZIFLOW_EXAM_ITEMS : [];
  if (!LEVELS) return;
  const MAX_PLAYS = 2;
  const { esc, rich, prose, reading } = HanziFlowZh;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const PLAY_BIG = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const LETTERS = 'ABCD';
  const LEVEL_IDS = Object.keys(LEVELS);
  const TASK = {
    hearHu:  'Hallgasd meg a mondatot! Mit jelent?',
    hear:    'Hallgasd meg, és válaszolj a kérdésre!',
    reply:   'Melyik a jó válasz?',
    blank:   'Melyik szó illik a mondatba?',
    judge:   'Igaz vagy hamis a ★ állítás a szöveg alapján?',
    passage: 'Olvasd el a szöveget, és válaszolj a kérdésre!',
    order:   'Rakd sorba a szavakat!',
    hanzi:   'Melyik írásjegy illik a pinyinhez?',
    hearJudge: 'Hallgasd meg! Igaz vagy hamis a ★ állítás?',
    sort:    'Rakd sorba a mondatrészeket!',
    correct: 'Melyik mondat helyes?'
  };
  const isListen = it => it.t === 'hear' || it.t === 'hearHu' || it.t === 'hearJudge';
  const isOrder  = it => it.t === 'order' || it.t === 'sort';
  const isJudge  = it => it.t === 'judge' || it.t === 'hearJudge';
  // a felolvasott szöveg: a párbeszéd sorai a „男：" / „女：" jel nélkül, a végén a kérdés
  function audioOf(it) {
    if (it.t === 'hearHu') return reading(it.zh);
    if (it.t === 'hearJudge') return reading(it.text);
    return it.lines.map(l => reading(l).replace(/^[男女]：/, '')).join(' ') + ' 问：' + reading(it.q);
  }
  const tileText = t => reading(t);
  // a feladat azonosítója (az előző vizsga kérdéseinek kerüléséhez és a naplóhoz)
  const keyOf = it => it.t + ':' + reading(it.zh || (it.lines && it.lines[0]) || it.text || it.q || it.a || it.tiles.join('')).slice(0, 40);

  /* ── A) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    level: LEVELS[saved.level] ? saved.level : 'hsk1',
    timer: saved.timer !== false,
    pinyin: Object.assign({ hsk1: true, hsk2: true, hsk3: false, hsk4: false, hsk5: false, hsk6: false }, saved.pinyin || {})
  };
  if (window.HanziFlowPath) HanziFlowPath.apply('exam', settings);
  // a tanulási út lépéséről nyitva csak a lépés szintje teljesíti a lépést
  const stepLevel = (function () {
    const act = window.HanziFlowPath && HanziFlowPath.activeStep();
    return act && act.module === 'exam' && act.preset && act.preset.set ? act.preset.set.level : null;
  })();
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.sectionStats) ? p : { sectionStats: {}, best: {}, last: {}, exams: {}, recent: {}, totalAttempts: 0, totalCorrect: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }
  const maxScore = L => L.sections.length * 100;

  /* ── B) A vizsga összeállítása ─────────────────── */
  // részenként: a típusok a készletük arányában, típusonként egy blokkban (mint a valódi vizsgán);
  // az előző vizsga kérdései a sor végére kerülnek, így csak akkor jönnek újra, ha nincs elég más
  function pickSection(L, sec) {
    const recent = (loadProfile().recent || {})[settings.level] || [];
    const fresh = it => recent.indexOf(keyOf(it)) < 0;
    const pools = sec.types.map(t => {
      const p = shuffle(ITEMS.filter(it => it.lv === L.lv && it.t === t));
      return p.filter(fresh).concat(p.filter(it => !fresh(it)));
    });
    const total = pools.reduce((n, p) => n + p.length, 0);
    const quota = pools.map(p => Math.floor(sec.count * p.length / total));
    let left = sec.count - quota.reduce((a, b) => a + b, 0);
    for (let k = 0; left > 0 && k < 20; k++) {
      pools.forEach((p, i) => { if (left > 0 && quota[i] < p.length) { quota[i]++; left--; } });
    }
    return pools.map((p, i) => p.slice(0, quota[i])).reduce((a, b) => a.concat(b), []);
  }
  function makeQuestion(it, sec) {
    const q = { it: it, sec: sec, answer: null, plays: 0, shown: false };
    if (isJudge(it)) {
      q.options = [{ html: 'Igaz · <span lang="zh-CN">对</span>' }, { html: 'Hamis · <span lang="zh-CN">错</span>' }];
      q.right = it.ok ? 0 : 1;
    } else if (isOrder(it)) {
      q.tiles = it.tiles.map((zh, k) => ({ k: k, zh: zh, text: tileText(zh) }));
      q.orders = [q.tiles.map(t => t.k)].concat((it.alts || []).map(a => a.split(' ').map(Number)));
      q.answers = q.orders.map(o => o.map(k => q.tiles[k].text).join(''));
      let bank = shuffle(q.tiles), tries = 0;
      while (tries++ < 30 && q.answers.indexOf(bank.map(t => t.text).join('')) >= 0) bank = shuffle(q.tiles);
      q.bank = bank; q.placed = [];
    } else {
      const opts = shuffle([{ v: it.a, ok: true }].concat(it.w.map(v => ({ v: v }))));
      const fmt = it.t === 'hearHu' ? v => esc(v) : it.t === 'hanzi' ? v => `<span lang="zh-CN" class="ex-hanzi-opt">${esc(v)}</span>` : v => rich(v);
      q.options = opts.map(o => ({ html: fmt(o.v), ok: !!o.ok }));
      q.right = opts.findIndex(o => o.ok);
    }
    return q;
  }
  function isAnswered(q) { return isOrder(q.it) ? q.placed.length === q.tiles.length : q.answer !== null; }
  function isCorrect(q) {
    if (isOrder(q.it)) return isAnswered(q) && q.answers.indexOf(q.placed.map(t => t.text).join('')) >= 0;
    return q.answer === q.right;
  }

  /* ── C) Fejléc, tudnivalók ─────────────────────── */
  const passMark = L => Math.ceil(maxScore(L) * L.pass);
  function renderStatsBar() {
    const p = loadProfile();
    HanziFlowPractice.stats('exStatsBar', [[LEVEL_IDS.reduce((n, id) => n + (p.exams[id] || 0), 0), 'megírt vizsga'],
      [LEVEL_IDS.filter(id => p.best[id] >= passMark(LEVELS[id])).length, 'sikeres szint']]);
  }
  function renderInfo() {
    const el = document.getElementById('exInfo');
    if (!el) return;
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">Hogyan zajlik?</h2>
        <p class="tone-chart-sub">A feladattípusok a HSK vizsgát követik; a képes feladatok helyett itt szöveges változat áll. Ez gyakorlás, nem hivatalos vizsga.</p>
      </div>
      <dl class="py-tip-list">
        <div class="py-tip"><dt>Részek</dt><dd>HSK 1 és 2: Hallás és Olvasás. HSK 3–6: Hallás, Olvasás és Írás (sorba rakás, HSK 3–4-ben a pinyinhez illő írásjegy is). HSK 4-ben a hallásban igaz–hamis állítás, az olvasásban mondatrészek sorba rakása is van. HSK 5–6-ban négy válasz közül kell választani, a hallásban rövid szövegek is jönnek, az Írásban pedig azt kell eldönteni, melyik mondat helyes. HSK 6-ban a párbeszédek és az olvasmányok hosszabbak, és igaz–hamis állítás is van.</dd></div>
        <div class="py-tip"><dt>Hallás</dt><dd>Minden hanganyag kétszer hallgatható meg. Ha a hang nem szól, a szöveget meg tudod nézni — ezt a pontozás nem bünteti.</dd></div>
        <div class="py-tip"><dt>Menet közben</dt><dd>Nincs visszajelzés, mint a valódi vizsgán. Előre-hátra léphetsz, és a választ a beadásig megváltoztathatod.</dd></div>
        <div class="py-tip"><dt>Pontozás</dt><dd>Minden rész 100 pontot ér. Átmenő: az összpontszám 60%-a (HSK 1–2: 120 / 200, HSK 3–6: 180 / 300). A végén minden választ átnézhetsz magyar fordítással.</dd></div>
      </dl>`;
  }

  /* ── D) Lobbi ──────────────────────────────────── */
  function renderLobby() {
    const L = LEVELS[settings.level], best = loadProfile().best[settings.level], count = l => l.sections.reduce((a, x) => a + x.count, 0);
    HanziFlowPractice.lobby(document.getElementById('exLobby'), {
      title: 'Melyik szintet írod meg?', startId: 'exStart', start: startExam, save: saveSettings, redraw: renderLobby,
      startLabel: () => 'Indítás — ' + L.name + (settings.timer ? ', ' + L.minutes + ' perc' : ''),
      groups: [
        { attr: 'level', label: 'Szint', kind: 'chips', value: settings.level, pick: v => { settings.level = v; },
          items: LEVEL_IDS.map(id => ({ id: id, name: LEVELS[id].name, sub: count(LEVELS[id]) + ' kérdés · ' + LEVELS[id].minutes + ' perc' })) },
        { attr: 'timer', label: 'Időmérő', kind: 'custom', value: settings.timer ? '1' : '0', pick: v => { settings.timer = v === '1'; }, items: [
          { id: '1', name: 'Időre' }, { id: '0', name: 'Idő nélkül' }] },
        { attr: 'pinyin', label: 'Pinyin', kind: 'custom', value: settings.pinyin[settings.level] ? '1' : '0', pick: v => { settings.pinyin[settings.level] = v === '1'; }, items: [
          { id: '1', name: 'Látszik', now: 'pinyin látszik' }, { id: '0', name: 'Rejtve', now: 'pinyin rejtve' }] }],
      extra: `<dl class="paper-facts">${L.sections.map(x => `<div><dt>${esc(x.name)}</dt><dd>${x.count} kérdés · 100 pont</dd></div>`).join('')}
        <div><dt>Sikeres</dt><dd>${passMark(L)} / ${maxScore(L)} ponttól</dd></div>
        ${best != null ? `<div class="paper-best"><dt>Legjobb eredményed</dt><dd>${best} / ${maxScore(L)}${best >= passMark(L) ? ' · sikeres' : ''}</dd></div>` : ''}</dl>`
    });
  }

  /* ── E) A vizsga menete ────────────────────────── */
  const run = { inLobby: true, L: null, qs: [], idx: 0, startTs: 0, deadline: 0, timerId: null, finished: false, timedOut: false };

  function startExam() {
    const L = LEVELS[settings.level];
    run.L = L;
    run.qs = [];
    L.sections.forEach(sec => pickSection(L, sec).forEach(it => run.qs.push(makeQuestion(it, sec))));
    if (!run.qs.length) return;
    run.idx = 0; run.finished = false; run.timedOut = false; run.inLobby = false;
    run.startTs = Date.now();
    run.deadline = settings.timer ? run.startTs + L.minutes * 60000 : 0;
    HanziFlowRound.begin(function () {
      return { module: 'exam', mode: settings.level, results: gradedResults(true), score: 0, startTs: run.startTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['exLobby', 'exInfo'].forEach(id => document.getElementById(id).classList.add('hidden'));
    const rt = document.getElementById('exRuntime');
    rt.classList.remove('hidden');
    rt.classList.toggle('ex-nopy', !settings.pinyin[settings.level]);
    document.getElementById('exResult').classList.add('hidden');
    document.getElementById('exResult').innerHTML = '';
    document.getElementById('exExam').classList.remove('hidden');
    if (run.timerId) clearInterval(run.timerId);
    run.timerId = setInterval(tick, 1000);
    tick();
    renderQuestion();
  }

  const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function tick() {
    const el = document.getElementById('exTime');
    if (!el || run.finished) return;
    if (run.deadline) {
      const left = run.deadline - Date.now();
      el.textContent = mmss(left);
      el.classList.toggle('is-low', left < 60000);
      if (left <= 0) { run.timedOut = true; finishExam(); }
    } else {
      el.textContent = mmss(Date.now() - run.startTs);
    }
  }

  function play(text, btn) {
    if (!window.HanziFlowAudio) return audioFailed();
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 1600); }
    try { HanziFlowAudio.play(text, { speed: 0.85, onError: audioFailed }); } catch (e) { audioFailed(); }
  }
  function audioFailed() {
    const el = document.getElementById('exNoAudio');
    if (el) el.classList.remove('hidden');
  }
  function playQuestion(q, btn) {
    if (q.plays >= MAX_PLAYS) return;
    q.plays++;
    play(audioOf(q.it), btn);
    updatePlayBtn(q);
  }
  function updatePlayBtn(q) {
    const left = MAX_PLAYS - q.plays;
    const b = document.getElementById('exPlay'), note = document.getElementById('exPlaysLeft');
    if (b) b.disabled = left <= 0;
    if (note) note.textContent = left > 0 ? `Még ${left}× meghallgatható` : 'Kétszer hallottad — válassz!';
  }

  function transcriptHtml(it) {
    if (it.t === 'hearHu') return `<p class="ex-line">${rich(it.zh)}</p>`;
    if (it.t === 'hearJudge') return `<p class="ex-line">${rich(it.text)}</p>`;
    return it.lines.map(l => `<p class="ex-line">${rich(l)}</p>`).join('');
  }

  function renderQuestion() {
    const q = run.qs[run.idx], it = q.it, total = run.qs.length;
    const inSec = run.qs.filter(x => x.sec === q.sec);
    const posInSec = inSec.indexOf(q) + 1;
    HanziFlowPaper.bar('ex', run.qs, run.idx, isAnswered);

    let body = '';
    if (isListen(it)) {
      body += `
        <div class="lq-listen">
          <button class="lq-listen-btn" id="exPlay" type="button" aria-label="Lejátszás">${PLAY_BIG}</button>
          <span class="ex-plays" id="exPlaysLeft"></span>
        </div>
        <p class="tone-noaudio hidden" id="exNoAudio">A hang most nem szól. <button class="btn btn-ghost ex-show" id="exShow" type="button">Mutasd a szöveget</button></p>
        <div class="ex-transcript${q.shown ? '' : ' hidden'}" id="exTranscript">${transcriptHtml(it)}</div>`;
      if (it.t === 'hear') body += `<div class="ex-q">${rich(it.q)}</div>`;
      if (it.t === 'hearJudge') body += `<div class="ex-star">★ ${rich(it.s)}</div>`;
    } else if (it.t === 'reply') {
      body += `<div class="ex-q ex-q-big">${rich(it.q)}</div>`;
    } else if (it.t === 'blank' || it.t === 'hanzi') {
      const i = it.zh.indexOf('＿');
      const blank = it.t === 'hanzi'
        ? `<span class="ex-blank-py"><span class="ex-blank-pinyin">${esc(it.py)}</span><span class="mw-blank" aria-label="hiányzó írásjegy">?</span></span>`
        : '<span class="mw-blank" aria-label="hiányzó szó">?</span>';
      body += `<div class="mw-sentence">${rich(it.zh.slice(0, i))}${blank}${rich(it.zh.slice(i + 1))}</div>`;
    } else if (it.t === 'judge') {
      body += `<div class="ex-text">${rich(it.text)}</div><div class="ex-star">★ ${rich(it.s)}</div>`;
    } else if (it.t === 'passage') {
      body += `<div class="ex-text">${rich(it.text)}</div><div class="ex-q">${rich(it.q)}</div>`;
    } else if (it.t === 'order') {
      body += `<div class="sm-hu">${esc(it.hu)}</div>`;
    }

    let answer = '';
    if (isOrder(it)) {
      answer = `
        <div class="sm-answer${it.t === 'sort' ? ' ex-sort' : ''}" id="exAnswer" aria-live="polite"></div>
        <div class="sm-bank${it.t === 'sort' ? ' ex-sort' : ''}" id="exBank"></div>
        <div class="sm-actions ex-order-actions"><button class="btn btn-outline sm-undo" id="exUndo" type="button">Vissza</button></div>`;
    } else {
      answer = `<div class="cj-options ex-options${isJudge(it) ? ' ex-options-2' : ''}${it.t === 'hanzi' ? ' ex-options-4' : ''}">
        ${q.options.map((o, i) => `<button class="cj-option ex-option${q.answer === i ? ' is-selected' : ''}" type="button" data-idx="${i}" aria-pressed="${q.answer === i}"><span class="ex-letter">${LETTERS[i]}</span><span class="ex-opt-body">${o.html}</span></button>`).join('')}
      </div>`;
    }
    const last = run.idx === total - 1;
    document.getElementById('exCard').innerHTML = `
      <div class="cj-prompt">
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">${esc(q.sec.name)}</span><span class="cj-pe-dot">·</span>${posInSec} / ${inSec.length}</div>
        <div class="kana-task">${TASK[it.t]}</div>
        ${body}
      </div>
      ${answer}
      <div class="ex-nav">
        <button class="btn btn-outline" id="exPrev" type="button"${run.idx === 0 ? ' disabled' : ''}>← Előző</button>
        <button class="btn btn-primary" id="exNext" type="button">${last ? 'Beadom' : isAnswered(q) ? 'Következő →' : 'Kihagyom →'}</button>
      </div>`;

    if (isListen(it)) {
      const pb = document.getElementById('exPlay');
      pb.addEventListener('click', () => playQuestion(q, pb));
      document.getElementById('exShow').addEventListener('click', () => {
        q.shown = true; document.getElementById('exTranscript').classList.remove('hidden');
      });
      updatePlayBtn(q);
      if (q.plays === 0) playQuestion(q, pb);
    }
    if (isOrder(it)) drawOrder(q);
    else document.querySelectorAll('#exCard .ex-option').forEach(btn => btn.addEventListener('click', () => {
      q.answer = parseInt(btn.dataset.idx, 10);
      document.querySelectorAll('#exCard .ex-option').forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-selected', on); b.setAttribute('aria-pressed', on);
      });
      updateNav(q);
    }));
    document.getElementById('exPrev').addEventListener('click', () => go(-1));
    document.getElementById('exNext').addEventListener('click', () => {
      if (run.idx === total - 1) return submitExam();
      go(1);
    });
  }
  function updateNav(q) {
    const btn = document.getElementById('exNext');
    if (btn && run.idx < run.qs.length - 1) btn.textContent = isAnswered(q) ? 'Következő →' : 'Kihagyom →';
    HanziFlowPaper.bar('ex', run.qs, run.idx, isAnswered);
  }
  function go(step) {
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.idx = Math.max(0, Math.min(run.qs.length - 1, run.idx + step));
    renderQuestion();
    HanziFlowRound.scrollToRound();
  }

  function drawOrder(q) {
    const ans = document.getElementById('exAnswer'), bank = document.getElementById('exBank');
    if (!ans || !bank) return;
    const used = q.placed.map(t => t.k);
    ans.innerHTML = (q.placed.length
      ? q.placed.map((t, i) => `<button class="sm-tile is-placed" type="button" data-pos="${i}">${rich(t.zh)}</button>`).join('')
      : `<span class="sm-answer-hint">Koppints a ${q.it.t === 'sort' ? 'mondatrészekre' : 'szavakra'} a helyes sorrendben.</span>`) +
      (q.placed.length ? `<span class="sm-punct" lang="zh-CN">${esc(q.it.punct)}</span>` : '');
    bank.innerHTML = q.bank.map(t => used.indexOf(t.k) >= 0
      ? `<span class="sm-tile-slot" aria-hidden="true">${rich(t.zh)}</span>`
      : `<button class="sm-tile" type="button" data-k="${t.k}">${rich(t.zh)}</button>`).join('');
    ans.querySelectorAll('[data-pos]').forEach(btn => btn.addEventListener('click', () => {
      q.placed.splice(parseInt(btn.dataset.pos, 10), 1); drawOrder(q);
    }));
    bank.querySelectorAll('[data-k]').forEach(btn => btn.addEventListener('click', () => {
      q.placed.push(q.tiles[parseInt(btn.dataset.k, 10)]); drawOrder(q);
    }));
    const undo = document.getElementById('exUndo');
    if (undo) { undo.disabled = !q.placed.length; undo.onclick = () => { if (q.placed.length) { q.placed.pop(); drawOrder(q); } }; }
    updateNav(q);
  }

  function openMap(asking) {
    HanziFlowPaper.map({ qs: run.qs, idx: run.idx, asking: asking, answered: isAnswered, part: q => q.sec.name, go: i => go(i - run.idx), submit: finishExam });
  }
  function submitExam() {
    if (run.qs.some(q => !isAnswered(q))) openMap(true); else finishExam();
  }

  /* ── F) Eredmény és átnézés ────────────────────── */
  function gradedResults(partial) {
    return run.qs.filter(q => !partial || isAnswered(q)).map(q => {
      const ok = isCorrect(q);
      return { item: keyOf(q.it),
               section: q.sec.id, correct: ok,
               errorCode: ok ? null : !isAnswered(q) ? (run.timedOut ? 'timeout' : 'empty') : 'wrong' };
    });
  }
  function finishExam() {
    if (run.finished) return;
    run.finished = true;
    if (run.timerId) { clearInterval(run.timerId); run.timerId = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    HanziFlowPaper.close();
    const L = run.L;
    const secs = L.sections.map(sec => {
      const qs = run.qs.filter(q => q.sec === sec);
      const c = qs.filter(isCorrect).length;
      return { sec: sec, n: qs.length, c: c, score: qs.length ? Math.round(c / qs.length * 100) : 0 };
    });
    const total = secs.reduce((a, s) => a + s.score, 0);
    const max = maxScore(L);
    const passed = total >= Math.ceil(max * L.pass);
    const results = gradedResults(false);
    const rec = HanziFlowStats.recordSession({ module: 'exam', mode: settings.level, results: results, score: total, startTs: run.startTs,
                                   skipPath: !!stepLevel && stepLevel !== settings.level });
    const p = loadProfile(), parts = {};
    secs.forEach(s => {
      parts[L.name + ' · ' + s.sec.name] = [s.n, s.c];
      const k = L.name + ' · ' + s.sec.name;
      const st = p.sectionStats[k] = p.sectionStats[k] || { attempts: 0, correct: 0 };
      st.attempts += s.n; st.correct += s.c;
      p.totalAttempts += s.n; p.totalCorrect += s.c;
    });
    p.best[settings.level] = Math.max(p.best[settings.level] || 0, total);
    p.last[settings.level] = total;
    p.exams[settings.level] = (p.exams[settings.level] || 0) + 1;
    p.recent = p.recent || {};
    p.recent[settings.level] = run.qs.map(q => keyOf(q.it));
    // a kísérlet a kör azonosítójával: két eszköz eredményei ebből fésülődnek össze, duplázás nélkül (sync.js)
    if (rec) (p.tries = p.tries || {})[rec.id] = { k: settings.level, ts: rec.ts, p: total, s: parts };
    saveProfile(p);

    document.getElementById('exExam').classList.add('hidden');
    document.getElementById('exRuntime').classList.remove('ex-nopy');        // az átnézésben a pinyin mindig látszik
    HanziFlowPaper.result(document.getElementById('exResult'), {
      pre: 'ex', title: L.name + ' próbavizsga', pass: passed, again: 'Új próbavizsga', back: 'Vissza a szintekhez',
      ring: `<div class="summary-score ex-total${passed ? '' : ' is-low'}" style="--p:${Math.round(total / max * 100)}"><span>${total} / ${max}</span></div>`,
      verdict: passed ? 'Sikeres — elérted a 60%-ot' : 'Most még nem sikerült — az átmenő ' + passMark(L) + ' pont',
      notes: (run.timedOut ? ['Lejárt az idő: a megválaszolatlan kérdések nem kaptak pontot.'] : []).concat('Idő: ' + mmss(Date.now() - run.startTs)),
      parts: secs.map(x => ({ name: x.sec.name, text: `${x.score} / 100 · ${x.c} / ${x.n} jó`, pct: x.score }))
    });
    document.getElementById('exReviewBtn').addEventListener('click', () => {
      const el = document.getElementById('exReview');
      HanziFlowPaper.review(el, reviewHtml(), run.qs.filter(q => !isCorrect(q)).length, run.qs.length);
      bindSay(el);
    });
    document.getElementById('exAgain').addEventListener('click', startExam);
    document.getElementById('exBack').addEventListener('click', backToLobby);
    HanziFlowRound.scrollToRound();
    if (passed && total === max && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan vizsga!', sub: `${total} / ${max}` }); } catch (e) {}
    }
  }

  function answerHtml(q, idx) {
    if (idx === null || idx === undefined) return '<em class="ex-none">nincs válasz</em>';
    return `<span class="ex-letter ex-letter-sm">${LETTERS[idx]}</span> ${q.options[idx].html}`;
  }
  function reviewHtml() {
    return run.qs.map((q, n) => {
      const it = q.it, ok = isCorrect(q), answered = isAnswered(q);
      let task = '';
      if (isListen(it)) task = transcriptHtml(it) + (it.t === 'hear' ? `<p class="ex-line"><strong lang="zh-CN">问：</strong>${rich(it.q)}</p>` : '')
        + (it.t === 'hearJudge' ? `<p class="ex-line">★ ${rich(it.s)}</p>` : '');
      else if (it.t === 'reply') task = `<p class="ex-line">${rich(it.q)}</p>`;
      else if (it.t === 'blank' || it.t === 'hanzi') task = `<p class="ex-line">${rich(it.zh)}${it.t === 'hanzi' ? ` <span class="ex-dim">(${esc(it.py)})</span>` : ''}</p>`;
      else if (it.t === 'judge') task = `<p class="ex-line">${rich(it.text)}</p><p class="ex-line">★ ${rich(it.s)}</p>`;
      else if (it.t === 'passage') task = `<p class="ex-line">${rich(it.text)}</p><p class="ex-line">${rich(it.q)}</p>`;
      let mine, right;
      if (isOrder(it)) {
        mine = answered ? `<span class="mw-fb-zh">${rich(q.placed.map(t => t.zh).join('') + it.punct)}</span>` : '<em class="ex-none">nincs válasz</em>';
        right = `<span class="mw-fb-zh">${rich(it.tiles.join('') + it.punct)}</span>`;
      } else {
        mine = answerHtml(q, q.answer);
        right = answerHtml(q, q.right);
      }
      const hu = it.t === 'hearHu' ? '' : it.hu ? `<p class="ex-hu">${prose(it.hu)}</p>` : '';
      const say = isListen(it) ? audioOf(it) : isOrder(it) ? reading(it.tiles.join(''))
        : (it.t === 'blank' || it.t === 'hanzi') ? reading(it.zh.replace('＿', it.a)) : it.t === 'correct' ? reading(it.a) : reading(it.text || it.q || '');
      return `
        <details class="ex-ritem ${ok ? 'is-ok' : 'is-bad'}"${ok ? '' : ' open'}>
          <summary><span class="ex-rmark">${ok ? '✓' : answered ? '✗' : '–'}</span><span class="ex-rnum">${n + 1}.</span><span class="ex-rsec">${esc(q.sec.name)}</span><span class="ex-rtask">${esc(TASK[it.t])}</span></summary>
          <div class="ex-rbody">
            ${task}
            <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text">${right}</span></div>
            ${ok ? '' : `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text">${mine}</span></div>`}
            ${hu}
            ${say ? `<button class="btn btn-ghost ex-rplay" type="button" data-say="${esc(say)}">Meghallgatom</button>` : ''}
          </div>
        </details>`;
    }).join('');
  }
  function bindSay(root) {
    root.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      if (window.HanziFlowAudio) HanziFlowAudio.play(btn.dataset.say, { speed: 0.85 });
    }));
  }

  function backToLobby() {
    if (run.timerId) { clearInterval(run.timerId); run.timerId = null; }
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    HanziFlowRound.flush();                    // félbehagyva: a részeredmény a naplóba, amíg a kérdések megvannak
    run.inLobby = true; run.finished = true; run.qs = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');
    document.getElementById('exRuntime').classList.add('hidden');
    ['exLobby', 'exInfo'].forEach(id => document.getElementById(id).classList.remove('hidden'));
    renderStatsBar(); renderLobby();
  }

  /* ── G) Init ───────────────────────────────────── */
  document.getElementById('exMap').addEventListener('click', () => openMap(false));
  document.getElementById('exExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!run.finished && !confirm('Biztosan kilépsz a vizsgából? Az eddigi válaszaid nem kapnak pontszámot.')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderInfo();

  window._exam = { LEVELS, ITEMS, pickSection, makeQuestion, isCorrect, settings, run, startExam, finishExam, go };
}


/* ====================================================
   9c7. DOLGOZATOK (pages/tests.html)
   ----------------------------------------------------
   Témazárók öt-öt leckéből és szintenként egy szintzáró (js/data/tests.js). A kérdések a leckék
   saját anyagából jönnek: Szavak (szólisták, mindkét irányban), Mondatok (példamondatok fordítása),
   Nyelvtan (a leckék ellenőrző kérdései, magyarázattal) és Olvasás (egy-egy lecke olvasmánya).
   Menet közben nincs visszajelzés; a végén iskolai jegy (1–5) és átnézés. A rossz nyelvtani
   válaszok bekerülnek a napi ismétlésbe (HanziFlowSRS, 'lesson:<id>:<sorszám>').
   ==================================================== */
function initTestsPage() {
  const PROFILE_KEY  = 'hanziflow_tests_profile_v1';
  const SETTINGS_KEY = 'hanziflow_tests_settings_v1';
  const TESTS  = (typeof HANZIFLOW_TESTS !== 'undefined') ? HANZIFLOW_TESTS : [];
  const PARTS  = (typeof HANZIFLOW_TEST_PARTS !== 'undefined') ? HANZIFLOW_TEST_PARTS : [];
  const GRADES = (typeof HANZIFLOW_TEST_GRADES !== 'undefined') ? HANZIFLOW_TEST_GRADES : [[0, 1, 'elégtelen']];
  const MINUTES = (typeof HANZIFLOW_TEST_MINUTES !== 'undefined') ? HANZIFLOW_TEST_MINUTES : { normal: 20, final: 30 };
  if (!TESTS.length) return;
  const { esc, rich, prose, reading } = HanziFlowZh;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const LETTERS = 'ABCD';
  const BYID = {};
  TESTS.forEach(t => { BYID[t.id] = t; });
  const norm = s => String(s).toLowerCase().replace(/\{([^|{}]+)\|[^|{}]+\}/g, '$1').replace(/[\s.,;:!?„"'()–—-]/g, '');
  const TASK = {
    w2h: 'Mit jelent ez a szó?', h2w: 'Hogy mondod kínaiul?', sent: 'Mit jelent ez a mondat?',
    gram: 'Válaszd ki a helyeset!', read: 'Olvasd el a szöveget, és válaszolj a kérdésre!'
  };
  const gradeOf = pct => { const g = GRADES.find(x => pct >= x[0]) || GRADES[GRADES.length - 1]; return { n: g[1], name: g[2] }; };
  const lessonRange = t => t.lessons[0] + '–' + t.lessons[t.lessons.length - 1] + '. lecke';

  /* ── A) Beállítások + profil ───────────────────── */
  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  const saved = loadJson(SETTINGS_KEY) || {};
  const settings = {
    level: [1, 2, 3, 4, 5, 6].indexOf(saved.level) >= 0 ? saved.level : 1,
    timer: saved.timer !== false,
    pinyin: Object.assign({ 1: true, 2: true, 3: false, 4: false, 5: false, 6: false }, saved.pinyin || {})
  };
  if (window.HanziFlowPath) HanziFlowPath.apply('tests', settings);
  // a tanulási út lépéséről nyitva: a lépés dolgozata kiemelve, és csak az teljesíti a lépést
  const stepTest = (function () {
    const act = window.HanziFlowPath && HanziFlowPath.activeStep();
    if (!act || act.module !== 'tests') return null;
    try { const id = new URLSearchParams(act.href.split('?')[1] || '').get('test'); return BYID[id] ? id : null; } catch (e) { return null; }
  })();
  if (stepTest) settings.level = BYID[stepTest].level;
  let stepScrolled = false;
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadProfile() {
    const p = loadJson(PROFILE_KEY);
    return (p && p.tests) ? p : { tests: {}, partStats: {}, recent: {}, totalAttempts: 0, totalCorrect: 0 };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    if (window.HanziFlowSync && HanziFlowSync.schedulePush) HanziFlowSync.schedulePush();
  }

  /* ── B) A dolgozat összeállítása a leckékből ───── */
  function unitPools(test) {
    const words = [], sents = [], gram = [], reads = [];
    const seenW = {}, seenS = {};
    test.lessons.map(n => HanziFlowCourse.byId('l' + n)).filter(Boolean).forEach(l => {
      (l.words || []).forEach(g => (g.items || []).forEach(w => {
        const z = reading(w.zh || '');
        if (!z || !w.hu || seenW[z]) return;
        seenW[z] = true;
        words.push({ key: 'w:' + z, zh: w.zh, py: w.pinyin || '', hu: w.hu, lesson: l });
      }));
      (l.points || []).forEach(p => (p.examples || []).forEach(e => {
        if (!e || !e.zh || !e.hu) return;
        const z = reading(e.zh);
        if (z.length < 3 || seenS[z] || /[＿…+]/.test(e.zh) || e.hu.length > 110) return;
        seenS[z] = true;
        sents.push({ key: 's:' + z, zh: e.zh, hu: e.hu, lesson: l });
      }));
      (l.quiz || []).forEach((q, qi) => {
        if (q && q.a && q.wrong && q.wrong.length >= 3) gram.push({ key: 'lesson:' + l.id + ':' + qi, q: q, lesson: l });
      });
      if (l.reading && l.reading.text && l.reading.questions && l.reading.questions.length >= 3) reads.push(l);
    });
    return { words: words, sents: sents, gram: gram, reads: reads };
  }
  // a korábbi kitöltés kérdései a sor végére kerülnek
  function freshFirst(list, recent, keyOf) {
    const s = shuffle(list);
    return s.filter(x => recent.indexOf(keyOf(x)) < 0).concat(s.filter(x => recent.indexOf(keyOf(x)) >= 0));
  }
  function pickOthers(list, n, bad) {
    const out = [];
    shuffle(list).forEach(x => { if (out.length < n && !bad(x, out)) out.push(x); });
    return out;
  }
  function choice(part, kind, body, right, wrongs, extra) {
    const opts = shuffle([{ html: right, ok: true }].concat(wrongs.map(h => ({ html: h }))));
    return Object.assign({ part: part, kind: kind, body: body, options: opts, right: opts.findIndex(o => o.ok), answer: null }, extra);
  }
  function buildTest(test) {
    const pools = unitPools(test);
    const recent = (loadProfile().recent || {})[test.id] || [];
    const size = p => (test.final ? p.final : p.normal);
    const qs = [];
    PARTS.forEach(part => {
      const n = size(part);
      if (part.id === 'words') {
        freshFirst(pools.words, recent, w => w.key).slice(0, n).forEach((w, i) => {
          const others = pickOthers(pools.words, 3, (x, out) => x === w || norm(x.hu) === norm(w.hu) || reading(x.zh) === reading(w.zh)
            || out.some(o => norm(o.hu) === norm(x.hu) || reading(o.zh) === reading(x.zh)));
          if (others.length < 3) return;
          if (i % 2 === 0) qs.push(choice(part, 'w2h', w, esc(w.hu), others.map(o => esc(o.hu)), { key: w.key, src: w }));
          else qs.push(choice(part, 'h2w', w, rich(w.zh), others.map(o => rich(o.zh)), { key: w.key, src: w }));
        });
      } else if (part.id === 'sent') {
        freshFirst(pools.sents, recent, s => s.key).slice(0, n).forEach(s => {
          const others = pickOthers(pools.sents, 3, (x, out) => x === s || norm(x.hu) === norm(s.hu) || out.some(o => norm(o.hu) === norm(x.hu)));
          if (others.length < 3) return;
          qs.push(choice(part, 'sent', s, esc(s.hu), others.map(o => esc(o.hu)), { key: s.key, src: s }));
        });
      } else if (part.id === 'gram') {
        freshFirst(pools.gram, recent, g => g.key).slice(0, n).forEach(g => {
          qs.push(choice(part, 'gram', g, rich(g.q.a), g.q.wrong.slice(0, 3).map(w => rich(w)), { key: g.key, src: g, srs: g.key }));
        });
      } else if (part.id === 'read') {
        const perText = 3;
        const texts = freshFirst(pools.reads, recent, l => 'r:' + l.id).slice(0, Math.ceil(n / perText));
        texts.forEach(l => {
          shuffle(l.reading.questions).slice(0, perText).forEach(rq => {
            qs.push(choice(part, 'read', { lesson: l, rq: rq }, rich(rq.a), rq.wrong.slice(0, 3).map(w => rich(w)), { key: 'r:' + l.id, src: { lesson: l, rq: rq } }));
          });
        });
      }
    });
    return qs;
  }
  const isAnswered = q => q.answer !== null;
  const isCorrect = q => q.answer === q.right;

  /* ── C) Fejléc, lobbi ──────────────────────────── */
  function renderStatsBar() {
    const p = loadProfile(), done = TESTS.filter(t => p.tests[t.id]);
    HanziFlowPractice.stats('tsStatsBar', [[done.length && done.length + ' / ' + TESTS.length, 'dolgozat megírva'],
      [done.length && (done.reduce((a, t) => a + p.tests[t.id].grade, 0) / done.length).toFixed(1).replace('.', ','), 'jegyek átlaga']]);
  }

  let optionsOpen = false;
  function renderLobby() {
    const el = document.getElementById('tsLobby');
    const p = loadProfile();
    const lv = settings.level, list = TESTS.filter(t => t.level === lv);
    const next = stepTest && BYID[stepTest].level === lv ? BYID[stepTest] : list.find(t => !p.tests[t.id]);   // egyetlen kiemelt gomb: a következő
    const tabs = [1, 2, 3, 4, 5, 6].map(l => `<button class="cj-mode-btn py-tab${l === lv ? ' active' : ''}" type="button" data-level="${l}" aria-pressed="${l === lv}"><span class="cj-m-name">HSK ${l}</span></button>`).join('');
    const toggle = (key, on, labels) => `<div class="ml-count-presets" role="group">${[true, false].map(v => `
      <button class="ml-count-btn${on === v ? ' active' : ''}" data-${key}="${v ? 1 : 0}" aria-pressed="${on === v}" type="button">${labels[v ? 0 : 1]}</button>`).join('')}</div>`;
    const rows = list.map(t => {
      const r = p.tests[t.id];
      const n = PARTS.reduce((a, part) => a + (t.final ? part.final : part.normal), 0);
      return `
        <li class="ts-card${t.final ? ' is-final' : ''}${t.id === stepTest ? ' is-step' : ''}">
          ${r ? `<span class="ts-grade g${r.grade}"><span class="sr-only">Legjobb jegy: </span>${r.grade}</span>` : '<span class="ts-grade is-empty"><span class="sr-only">Még nincs jegy</span></span>'}
          <div class="ts-card-titles">
            <h3 class="ts-card-title">${esc(t.title)}</h3>
            <p class="ts-card-sub">${esc(lessonRange(t))} · ${n} kérdés · ${t.final ? MINUTES.final : MINUTES.normal} perc</p>
            <p class="ts-card-topics">${esc(t.topics)}</p>
            ${r ? `<p class="ts-card-meta">Legjobb: ${r.best}% · ${r.attempts}× megírva</p>` : ''}
          </div>
          <button class="btn ${t === next ? 'btn-primary' : 'btn-outline'} ts-start" type="button" data-test="${t.id}" aria-label="${esc(t.title)}: ${r ? 'újra megírom' : 'megírom'}">${r ? 'Újra' : 'Megírom'}</button>
        </li>`;
    }).join('');
    el.innerHTML = `
      <h2 class="lobby-title">Melyiket írod meg?</h2>
      <div class="cj-mode-row pr-chips" data-n="6" role="group" aria-label="Szintek">${tabs}</div>
      <ul class="ts-list">${rows}</ul>
      <details class="lobby-custom"${optionsOpen ? ' open' : ''}>
        <summary class="lobby-custom-summary"><span class="lcs-text"><span class="lcs-title">Testreszabás</span><span class="lcs-sub">${settings.timer ? 'időre' : 'idő nélkül'} · pinyin ${settings.pinyin[lv] ? 'látszik' : 'rejtve'}</span></span>
          <svg class="lcs-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
        <div class="lobby-custom-body">
          <div class="lobby-section"><div class="lobby-section-label">Időmérő</div>${toggle('timer', settings.timer, ['Időre', 'Idő nélkül'])}</div>
          <div class="lobby-section"><div class="lobby-section-label">Pinyin (HSK ${lv})</div>${toggle('pinyin', settings.pinyin[lv], ['Látszik', 'Rejtve'])}</div>
        </div>
      </details>`;
    const on = (attr, set) => el.querySelectorAll(`[data-${attr}]`).forEach(b => b.addEventListener('click', () => {
      set(b.dataset[attr]); saveSettings(); renderLobby();
      const same = el.querySelector(`[data-${attr}="${b.dataset[attr]}"]`); if (same) same.focus({ preventScroll: true });
    }));
    on('level', v => { settings.level = parseInt(v, 10); });
    on('timer', v => { settings.timer = v === '1'; });
    on('pinyin', v => { settings.pinyin[lv] = v === '1'; });
    el.querySelector('details').addEventListener('toggle', e => { optionsOpen = e.target.open; });
    el.querySelectorAll('[data-test]').forEach(b => b.addEventListener('click', () => openTest(b.dataset.test, b)));
    const stepCard = el.querySelector('.ts-card.is-step');
    if (stepCard && !stepScrolled) { stepScrolled = true; stepCard.scrollIntoView({ block: 'center' }); }
  }

  function renderInfo() {
    const el = document.getElementById('tsInfo');
    if (!el) return;
    el.innerHTML = `
      <div class="tone-chart-head">
        <h2 class="tone-chart-h">Hogyan működik?</h2>
        <p class="tone-chart-sub">A dolgozat azt kéri számon, amit a leckékben tanultál.</p>
      </div>
      <dl class="py-tip-list">
        <div class="py-tip"><dt>Négy rész</dt><dd>Szavak (jelentés mindkét irányban), Mondatok (a példamondatok jelentése), Nyelvtan (a leckék ellenőrző kérdései) és Olvasás (egy lecke olvasmánya).</dd></div>
        <div class="py-tip"><dt>Menet közben</dt><dd>Nincs visszajelzés. Előre-hátra léphetsz, és a beadásig bármelyik választ megváltoztathatod.</dd></div>
        <div class="py-tip"><dt>Jegy</dt><dd>${GRADES.slice(0, -1).map(g => `${g[0]}%-tól ${g[1]} (${g[2]})`).join(', ')}; alatta 1 (elégtelen).</dd></div>
        <div class="py-tip"><dt>Utána</dt><dd>Minden kérdést átnézhetsz magyarázattal. A rossz nyelvtani válaszok bekerülnek a napi ismétlésbe, újraíráskor pedig lehetőleg új kérdéseket kapsz.</dd></div>
      </dl>`;
  }

  /* ── D) A dolgozat menete ──────────────────────── */
  const run = { inLobby: true, test: null, qs: [], idx: 0, startTs: 0, deadline: 0, timerId: null, finished: false, timedOut: false };

  // a dolgozat szintjének leckéi csak az indításkor töltődnek be
  const openTest = (id, btn) => withLessons(BYID[id].lessons, btn, () => startTest(id));
  function startTest(id) {
    const test = BYID[id];
    if (!test) return;
    const qs = buildTest(test);
    if (!qs.length) return;
    Object.assign(run, { test: test, qs: qs, idx: 0, finished: false, timedOut: false, inLobby: false, startTs: Date.now() });
    run.deadline = settings.timer ? run.startTs + (test.final ? MINUTES.final : MINUTES.normal) * 60000 : 0;
    HanziFlowRound.begin(function () {
      return { module: 'tests', mode: 'hsk' + test.level, results: graded(true), score: 0, startTs: run.startTs };
    });
    document.querySelector('.module-hero')?.classList.add('hidden');
    ['tsLobby', 'tsInfo'].forEach(i => document.getElementById(i).classList.add('hidden'));
    const rt = document.getElementById('tsRuntime');
    rt.classList.remove('hidden');
    rt.classList.toggle('ex-nopy', !settings.pinyin[test.level]);
    const res = document.getElementById('tsResult');
    res.classList.add('hidden'); res.innerHTML = '';
    document.getElementById('tsExam').classList.remove('hidden');
    if (run.timerId) clearInterval(run.timerId);
    run.timerId = setInterval(tick, 1000);
    tick();
    renderQuestion();
  }

  const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function tick() {
    const el = document.getElementById('tsTime');
    if (!el || run.finished) return;
    if (run.deadline) {
      const left = run.deadline - Date.now();
      el.textContent = mmss(left);
      el.classList.toggle('is-low', left < 60000);
      if (left <= 0) { run.timedOut = true; finishTest(); }
    } else {
      el.textContent = mmss(Date.now() - run.startTs);
    }
  }

  function readingHtml(l) {
    const r = l.reading;
    return `<div class="ex-text">${r.title ? `<p class="ts-read-title">${rich(r.title)}</p>` : ''}${r.text.map(t => `<p class="ex-line">${rich(t.zh)}</p>`).join('')}</div>`;
  }
  function bodyHtml(q) {
    const b = q.body;
    if (q.kind === 'w2h') return `<div class="ts-word">${rich(b.zh)}</div>`;
    if (q.kind === 'h2w') return `<div class="mw-count-hu">${esc(b.hu)}</div>`;
    if (q.kind === 'sent') return `<div class="ex-q ex-q-big">${rich(b.zh)}</div>`;
    if (q.kind === 'gram') return `<div class="ts-gq">${rich(b.q.q)}</div>${b.q.zh ? `<div class="ex-q">${rich(b.q.zh)}</div>` : ''}`;
    return readingHtml(b.lesson) + `<div class="ts-gq">${rich(b.rq.q)}</div>`;
  }

  function renderQuestion() {
    const q = run.qs[run.idx], total = run.qs.length;
    const inPart = run.qs.filter(x => x.part === q.part);
    HanziFlowPaper.bar('ts', run.qs, run.idx, isAnswered);
    const last = run.idx === total - 1;
    document.getElementById('tsCard').innerHTML = `
      <div class="cj-prompt">
        <div class="cj-prompt-eyebrow"><span class="cj-pe-group">${esc(q.part.name)}</span><span class="cj-pe-dot">·</span>${inPart.indexOf(q) + 1} / ${inPart.length}</div>
        <div class="kana-task">${TASK[q.kind]}</div>
        ${bodyHtml(q)}
      </div>
      <div class="cj-options ex-options">
        ${q.options.map((o, i) => `<button class="cj-option ex-option${q.answer === i ? ' is-selected' : ''}" type="button" data-idx="${i}" aria-pressed="${q.answer === i}"><span class="ex-letter">${LETTERS[i]}</span><span class="ex-opt-body">${o.html}</span></button>`).join('')}
      </div>
      <div class="ex-nav">
        <button class="btn btn-outline" id="tsPrev" type="button"${run.idx === 0 ? ' disabled' : ''}>← Előző</button>
        <button class="btn btn-primary" id="tsNext" type="button">${last ? 'Beadom' : isAnswered(q) ? 'Következő →' : 'Kihagyom →'}</button>
      </div>`;
    document.querySelectorAll('#tsCard .ex-option').forEach(btn => btn.addEventListener('click', () => {
      q.answer = parseInt(btn.dataset.idx, 10);
      document.querySelectorAll('#tsCard .ex-option').forEach(b => { const on = b === btn; b.classList.toggle('is-selected', on); b.setAttribute('aria-pressed', on); });
      const nb = document.getElementById('tsNext');
      if (nb && !last) nb.textContent = 'Következő →';
      HanziFlowPaper.bar('ts', run.qs, run.idx, isAnswered);
    }));
    document.getElementById('tsPrev').addEventListener('click', () => go(-1));
    document.getElementById('tsNext').addEventListener('click', () => { if (last) submitTest(); else go(1); });
  }
  function go(step) {
    run.idx = Math.max(0, Math.min(run.qs.length - 1, run.idx + step));
    renderQuestion();
    HanziFlowRound.scrollToRound();
  }
  function openMap(asking) {
    HanziFlowPaper.map({ qs: run.qs, idx: run.idx, asking: asking, answered: isAnswered, part: q => q.part.name, go: i => go(i - run.idx), submit: finishTest });
  }
  function submitTest() {
    if (run.qs.some(q => !isAnswered(q))) openMap(true); else finishTest();
  }

  /* ── E) Jegy, átnézés ──────────────────────────── */
  function graded(partial) {
    return run.qs.filter(q => !partial || isAnswered(q)).map(q => ({
      item: q.key, part: q.part.id, correct: isCorrect(q),
      errorCode: isCorrect(q) ? null : !isAnswered(q) ? (run.timedOut ? 'timeout' : 'empty') : 'wrong'
    }));
  }
  // a nyelvtani kérdések a leckék ismétlés-ütemezőjébe: rossz → azonnal esedékes; jó → csak ha már esedékes volt
  function feedSrs() {
    if (!window.HanziFlowSRS) return 0;
    let wrong = 0;
    run.qs.filter(q => q.srs).forEach(q => {
      const ok = isCorrect(q);
      const st = HanziFlowSRS.getItemState(q.srs);
      if (!ok) { HanziFlowSRS.recordReview(q.srs, 0); wrong++; }
      else if (st && st.nextDueTs <= Date.now()) HanziFlowSRS.recordReview(q.srs, 1);
    });
    return wrong;
  }

  function finishTest() {
    if (run.finished) return;
    run.finished = true;
    if (run.timerId) { clearInterval(run.timerId); run.timerId = null; }
    HanziFlowPaper.close();
    const t = run.test;
    const total = run.qs.length;
    const correct = run.qs.filter(isCorrect).length;
    const pct = total ? Math.round(correct / total * 100) : 0;
    const grade = gradeOf(pct);
    const rec = HanziFlowStats.recordSession({ module: 'tests', mode: 'hsk' + t.level, results: graded(false), score: pct, startTs: run.startTs,
                                   skipPath: !!stepTest && stepTest !== t.id });
    const srsWrong = feedSrs();
    const p = loadProfile();
    const prev = p.tests[t.id];
    p.tests[t.id] = {
      best: Math.max(prev ? prev.best : 0, pct), grade: Math.max(prev ? prev.grade : 1, grade.n),
      last: pct, lastGrade: grade.n, attempts: (prev ? prev.attempts : 0) + 1, lastTs: rec ? rec.ts : Date.now()
    };
    const parts = PARTS.map(part => {
      const qs = run.qs.filter(q => q.part === part);
      const c = qs.filter(isCorrect).length;
      const st = p.partStats[part.name] = p.partStats[part.name] || { attempts: 0, correct: 0 };
      st.attempts += qs.length; st.correct += c;
      return { part: part, n: qs.length, c: c };
    }).filter(x => x.n);
    p.totalAttempts += total; p.totalCorrect += correct;
    p.recent = p.recent || {};
    p.recent[t.id] = run.qs.map(q => q.key);
    // a kísérlet a kör azonosítójával: két eszköz eredményei ebből fésülődnek össze, duplázás nélkül (sync.js)
    if (rec) (p.tries = p.tries || {})[rec.id] = { k: t.id, ts: rec.ts, p: pct, g: grade.n, s: Object.fromEntries(parts.map(x => [x.part.name, [x.n, x.c]])) };
    saveProfile(p);

    document.getElementById('tsExam').classList.add('hidden');
    document.getElementById('tsRuntime').classList.remove('ex-nopy');        // az átnézésben a pinyin mindig látszik
    HanziFlowPaper.result(document.getElementById('tsResult'), {
      pre: 'ts', title: `${t.title} · HSK ${t.level}`, sub: lessonRange(t), pass: grade.n >= 2, again: 'Újra, új kérdésekkel', back: 'Vissza a dolgozatokhoz',
      ring: `<div class="summary-score ts-bigrade${grade.n >= 2 ? '' : ' is-low'}" style="--p:${pct}"><span class="ts-bigrade-n">${grade.n}</span><span class="ts-bigrade-name">${esc(grade.name)}</span></div>`,
      verdict: `${correct} / ${total} jó válasz · ${pct}%`,
      notes: (run.timedOut ? ['Lejárt az idő: a megválaszolatlan kérdések nem kaptak pontot.'] : [])
        .concat(srsWrong ? [`${srsWrong} nyelvtani kérdés bekerült a napi ismétlésbe.`] : [], 'Idő: ' + mmss(Date.now() - run.startTs)),
      parts: parts.map(x => ({ name: x.part.name, text: `${x.c} / ${x.n}`, pct: Math.round(x.c / x.n * 100) }))
    });
    document.getElementById('tsReviewBtn').addEventListener('click', () =>
      HanziFlowPaper.review(document.getElementById('tsReview'), reviewHtml(), total - correct, total));
    document.getElementById('tsAgain').addEventListener('click', () => startTest(t.id));
    document.getElementById('tsBack').addEventListener('click', backToLobby);
    HanziFlowRound.scrollToRound();
    if (grade.n === 5 && pct === 100 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan dolgozat!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  const answerHtml = (q, i) => (i === null || i === undefined) ? '<span class="ex-none">nincs válasz</span>'
    : `<span class="ex-letter ex-letter-sm">${LETTERS[i]}</span> ${q.options[i].html}`;
  function explainHtml(q) {
    const b = q.body;
    if (q.kind === 'w2h' || q.kind === 'h2w') return `<p class="ex-hu"><span lang="zh-CN">${esc(reading(b.zh))}</span> ${esc(b.py)} — ${esc(b.hu)}</p>`;
    if (q.kind === 'sent') return `<p class="ex-hu">${esc(b.hu)}</p>`;
    const why = q.kind === 'gram' ? b.q.why : b.rq.why;
    return why ? `<p class="ex-hu">${prose(why)}</p>` : '';
  }
  function reviewHtml() {
    return run.qs.map((q, n) => {
      const ok = isCorrect(q), answered = isAnswered(q);
      const l = q.src && q.src.lesson;                     // melyik leckéből jött a kérdés
      const lessonNote = l ? `<span class="ex-dim">Forrás: ${esc(l.kicker || '')} · ${prose(l.title)}</span>` : '';
      const task = q.kind === 'read' ? `<p class="ex-line">${rich(q.body.rq.q)}</p>` : bodyHtml(q).replace(/ex-q-big/g, '');
      return `
        <details class="ex-ritem ${ok ? 'is-ok' : 'is-bad'}"${ok ? '' : ' open'}>
          <summary><span class="ex-rmark">${ok ? '✓' : answered ? '✗' : '–'}</span><span class="ex-rnum">${n + 1}.</span><span class="ex-rsec">${esc(q.part.name)}</span><span class="ex-rtask">${esc(TASK[q.kind])}</span></summary>
          <div class="ex-rbody">
            <div class="ts-rtask">${task}</div>
            <div class="pfe-row pfe-correct"><span class="pfe-label">Helyes</span><span class="pfe-text">${answerHtml(q, q.right)}</span></div>
            ${ok ? '' : `<div class="pfe-row pfe-wrong"><span class="pfe-label">A te válaszod</span><span class="pfe-text">${answerHtml(q, q.answer)}</span></div>`}
            ${explainHtml(q)}
            ${lessonNote}
          </div>
        </details>`;
    }).join('');
  }

  function backToLobby() {
    if (run.timerId) { clearInterval(run.timerId); run.timerId = null; }
    HanziFlowRound.flush();                    // félbehagyva: a részeredmény a naplóba, amíg a kérdések megvannak
    run.inLobby = true; run.finished = true; run.qs = [];
    document.querySelector('.module-hero')?.classList.remove('hidden');
    document.getElementById('tsRuntime').classList.add('hidden');
    ['tsLobby', 'tsInfo'].forEach(i => document.getElementById(i).classList.remove('hidden'));
    renderStatsBar(); renderLobby();
  }

  /* ── F) Init ───────────────────────────────────── */
  document.getElementById('tsMap').addEventListener('click', () => openMap(false));
  document.getElementById('tsExit').addEventListener('click', () => {
    if (run.inLobby) return;
    if (!run.finished && !confirm('Biztosan kilépsz a dolgozatból? Az eddigi válaszaid nem kapnak jegyet.')) return;
    backToLobby();
  });

  renderStatsBar();
  renderLobby();
  renderInfo();

  window._tests = { TESTS, unitPools, buildTest, gradeOf, settings, run, startTest, finishTest, go };
}

/* ====================================================
   9d. LESSON PAGE — a tanulási út magyarázó oldala (lesson.html)
   ----------------------------------------------------
   A lecke szövege a szintje fájljában van (js/data/course-hsk1…6.js, a js/course.js tölti be); az oldal
   a ?id=<lecke-id> paraméter szerint rajzolja ki:
     · fejléc: a lecke száma, címe, „a végére…" pontok
     · nyelvtani pontok: minta, magyarázat, meghallgatható példamondatok
     · „Ellenőrizd magad": rövid feleletválasztós kör a közös kör-keretben
   Az ellenőrző kör a statisztikába 'lesson' / 'check' néven kerül, és a
   tanulási út ezzel teljesíti a lecke lépését (legalább 60%).
     · további körök: hallás utáni ('listen') és olvasás ('read': a lecke
       rövid szövege kérdésekkel — a séma: js/course.js, reading); saját lépésük van az úton

   Kínai szöveg: a {汉字|hànzì} jelölésből a hanzi fölé pinyin kerül, a
   felolvasáshoz pedig maga az írásjegyes szöveg megy (zh-CN hang).
   ==================================================== */
function initLessonPage() {
  const q = new URLSearchParams(window.location.search), no = /^l(\d+)$/.exec(q.get('id') || '');
  const review = q.get('review') === '1';
  withLessons(review || !no ? [] : [+no[1]], document.getElementById('lessonContent'), () => {
    document.documentElement.classList.toggle('lesson-steps', !review);     // sikertelen betöltés után a lépés-sáv visszajön
    renderLessonPage();
  });
}
function renderLessonPage() {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RB = /\{([^|{}]+)\|([^|{}]+)\}/g;
  // Ha a pinyin szóközzel tagolt, és annyi tagja van, ahány írásjegy, írásjegyenként kerül fölé
  // ({你好|nǐ hǎo} → 你/nǐ 好/hǎo). Szón belül a szótaghatárt · jelöli: {学生|xué·sheng} (kiírva: xuésheng).
  // Ha a tagok száma nem egyezik, az egész szó fölé kerül.
  // Egy jelölés egy szó: a sor a szavak közt törik, a szó közepén nem (zh-w). A `key` a tanult szerkezet szava.
  const rubyWord = (zh, py, key) => {
    const chars = Array.from(zh), parts = py.trim().split(/[\s·]+/);
    const wrap = html => '<span lang="zh-CN" class="' + (chars.length <= 4 ? 'zh-w' : 'zh-l') + (/\s/.test(py.trim()) ? ' zh-sp' : '') + (key ? ' zh-key' : '') + '">' + html + '</span>';
    if (chars.length > 1 && parts.length === chars.length) return wrap(chars.map((c, i) => '<ruby>' + c + '<rt>' + parts[i] + '</rt></ruby>').join(''));
    const one = (z, p) => '<ruby>' + z + '<rt>' + p.replace(/·/g, '') + '</rt></ruby>';
    const words = HanziFlowZh.splitWords(zh, py);          // egész mondat egy jelölésben: szavanként, hogy a sor törhető legyen
    return words ? '<span lang="zh-CN" class="zh-l zh-sp' + (key ? ' zh-key' : '') + '">' + words.map(w => w.py ? one(w.zh, w.py).replace('<ruby>', '<wbr><ruby class="rb-w">') : w.zh).join('') + '</span>' : wrap(one(zh, py));
  };
  // keys: a kiemelendő szavak. Egy írásjegynél csak a teljes szó egyezése számít (a 的 a 目的-ben nem), hosszabbnál a tartalmazás is.
  const isKey = (zh, keys) => !!keys && keys.some(k => k === zh || (k.length > 1 && zh.indexOf(k) >= 0));
  const markWords = (html, keys) => HanziFlowZh.keepPunct(html.replace(RB, (m, zh, py) => rubyWord(zh, py, isKey(zh, keys))));
  const ruby = (s, keys) => markWords(esc(s), keys);       // képernyőre
  // egész mondat: ha az utolsó szó egyetlen írásjegy, az előtte állóval együtt törik (ne maradjon egyedül a sorban)
  const LAST = /\{[^|{}]{1,3}\|[^{}]+\}\{[^|{}]\|[^{}]+\}[^{}]{0,3}$/;
  const line = (s, keys) => {
    const m = LAST.exec(s);
    return m ? ruby(s.slice(0, m.index), keys) + '<span class="zh-nb">' + ruby(m[0], keys) + '</span>' : ruby(s, keys);
  };
  const reading = s => String(s).replace(RB, '$1').replace(/[\s　＿…]/g, '');  // felolvasásra: az írásjegyek
  const rubyHtml = s => markWords(String(s));   // HTML-es magyarázó szövegbe (body, tip)
  const hasZh = s => /[\u3400-\u9fff]/.test(s);
  // A pinyin-sor a jelölésből: {我|wǒ}{是|shì}{学生|xuésheng}。 → „Wǒ shì xuésheng." (ha a példának nincs saját pinyin mezője)
  const ZH_PUNCT = { '。': '.', '，': ',', '？': '?', '！': '!', '、': ',', '：': ':', '；': ';', '“': '"', '”': '"', '（': '(', '）': ')', '…': '…', '—': '—', '＿': '＿' };
  function autoPinyin(s) {
    const parts = [];
    String(s || '').replace(/\{([^|{}]+)\|([^|{}]+)\}|([。，？！、：；“”（）…—＿])|([^{}\s]+)/g, (m, zh, py, p, other) => {
      if (py) parts.push({ w: py.replace(/·/g, '') });
      else if (p) parts.push({ p: ZH_PUNCT[p] || p });
      else if (other && !hasZh(other)) parts.push({ w: other });
      return m;
    });
    let out = '', cap = true;
    parts.forEach(x => {
      if (x.p) { out += (x.p === '＿' || x.p === '"' || x.p === '(' ? ' ' : '') + x.p; cap = /[.?!]/.test(x.p); return; }
      const w = cap ? x.w.charAt(0).toUpperCase() + x.w.slice(1) : x.w;
      out += (out && !/["(]$/.test(out) ? ' ' : '') + w; cap = false;
    });
    return out.replace(/\s+([,.?!:;)])/g, '$1').trim();
  }
  const pyOf = e => (e && (e.pinyin || autoPinyin(e.zh))) || '';
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const STOP = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>';

  const GO = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  let id = null;
  try { id = new URLSearchParams(window.location.search).get('id'); } catch (e) {}
  // Ismétlő mód (lesson.html?review=1): nincs lecke, a kör a korábbi leckék esedékes kérdéseiből áll.
  let isReview = false;
  try { isReview = new URLSearchParams(window.location.search).get('review') === '1'; } catch (e) {}
  const lesson = isReview
    ? { id: 'review', review: true, no: '', badge: '复', kicker: 'Ismétlés', label: 'Ismétlés', title: 'Mai leckeismétlés',
        lead: 'A korábbi leckék kérdései térnek vissza, egyre ritkábban: amit tudsz, az 1, 3, 7, 14, majd 30 nap múlva jön újra; amit elrontasz, az rögtön.',
        cando: [], points: [], quiz: [], ownOnly: true }
    : HanziFlowCourse.byId(id);
  if (isReview) document.documentElement.classList.remove('lesson-steps');

  // Ismétlés-ütemezés: a leckék saját kérdései a közös ütemezőbe (HanziFlowSRS) kerülnek.
  const SRS_PREFIX = 'lesson:';
  const srsOf = new Map();                                 // kérdés → { id, lesson }
  const indexQuestions = () => HANZIFLOW_COURSE.forEach(l => l.quiz.forEach((q, qi) => srsOf.set(q, { id: SRS_PREFIX + l.id + ':' + qi, lesson: l })));
  indexQuestions();                                        // az ismétlő mód a körhöz betöltött szintek után újra hívja
  // jó válasz csak akkor lépteti előre, ha a kérdés már esedékes volt (egy napon belüli újrázás nem „tanulás")
  function srsMark(q, ok) {
    const src = srsOf.get(q);
    if (!src || !window.HanziFlowSRS) return;
    const st = HanziFlowSRS.getItemState(src.id);
    if (ok && st && st.nextDueTs > Date.now()) return;
    HanziFlowSRS.recordReview(src.id, ok ? 1 : 0);
  }
  const hero = document.getElementById('lessonHero');
  const content = document.getElementById('lessonContent');
  const runtime = document.getElementById('lessonRuntime');

  if (!lesson) {
    document.documentElement.classList.remove('lesson-steps');
    hero.classList.add('hidden');
    content.innerHTML = `
      <section class="st-card">
        <h1 class="st-card-title">Ez a lecke még nem készült el</h1>
        <p class="st-note">Ilyen számú lecke nincs a tanulási úton.</p>
        <a href="path.html#itt" class="btn btn-primary">Vissza a tanulási útra</a>
      </section>`;
    return;
  }

  /* ── A) Fejléc ─────────────────────────────────── */
  // A könyv leckéi számot kapnak; az előkészítő és a kiegészítő leckék saját jelet (badge) és címkét (kicker, label).
  const lessonLabel = lesson.label || (lesson.no + '. lecke');
  document.title = lessonLabel + ': ' + lesson.title + ' — HanziFlow';
  document.getElementById('lessonKicker').textContent = lesson.kicker || (lesson.book + ' · ' + lesson.no + '. lecke');
  document.getElementById('lessonTitle').textContent = lesson.title;
  document.getElementById('lessonLead').textContent = lesson.lead;
  if (window.HanziFlowRound && HanziFlowRound.refresh) HanziFlowRound.refresh();   // modul-név a fejlécbe

  /* ── A2) A lecke gyakorló lépései a tanulási útról ─ */
  //   A fejezet (HANZIFLOW_PATH_UNITS) többi lépése: ezekbe vezet a lecke az
  //   ellenőrzés után, hogy az átvett anyagot rögtön gyakorolni lehessen.
  const Path = window.HanziFlowPath;
  const isMain = r => r.step.module === 'lesson' && !r.step.mode;
  const ownRow = v => v.rows.find(r => isMain(r) && new RegExp('[?&]id=' + lesson.id + '$').test(r.step.href)) || null;
  // az út következő leckéje (a hallás- és olvasás-lépések és a dolgozatok nem számítanak)
  function nextLesson() {
    if (!Path || lesson.review) return null;
    const v = Path.view(), mine = ownRow(v);
    return mine ? v.rows.slice(mine.index + 1).find(isMain) || null : null;
  }
  const unitTitle = row => ((typeof HANZIFLOW_PATH_UNITS !== 'undefined' && HANZIFLOW_PATH_UNITS.find(u => u.steps.indexOf(row.step.id) >= 0)) || {});
  // a fejléc: a lecke írásjegye (ugyanaz, mint a kezdőlapon) és az állapota
  function renderHero() {
    const mine = Path && !lesson.review ? ownRow(Path.view()) : null;
    document.getElementById('lessonGlyph').textContent = mine ? mine.step.glyph : lesson.badge || lesson.no;
    const el = document.getElementById('lessonState');
    const state = !mine ? '' : mine.done ? 'done' : mine.started ? 'part' : '';
    el.classList.toggle('hidden', !state);
    el.innerHTML = state ? HanziFlowState.mark(state, mine.best) + '<span>' + (state === 'done' ? 'Elvégezve' : 'Folyamatban') + (mine.best !== null ? ' · legjobb köröd: ' + Math.round(mine.best * 100) + '%' : '') + '</span>' : '';
  }
  renderHero();
  document.getElementById('lessonToRounds').classList.toggle('hidden', !!lesson.review);
  function practiceRows() {
    if (!Path || typeof HANZIFLOW_PATH_UNITS === 'undefined') return [];
    const v = Path.view();
    const mine = ownRow(v);
    if (!mine) return [];
    const unit = HANZIFLOW_PATH_UNITS.find(u => u.steps.indexOf(mine.step.id) >= 0);
    if (!unit) return [];
    // csak a gyakorló lépések: más modul köre, vagy ennek a leckének a saját hallás- és olvasás-lépése
    // (a fejezet többi magyarázó leckéje és azok lépései nem ide tartoznak)
    const isMine = st => new RegExp('[?&]id=' + lesson.id + '(&|$)').test(st.href);
    return unit.steps.filter(sid => sid !== mine.step.id)
      .map(sid => v.rows.find(r => r.step.id === sid))
      .filter(r => r && (r.step.module !== 'lesson' || ((r.step.mode === 'listen' || r.step.mode === 'read') && isMine(r.step))));
  }
  function practiceHtml() {
    const rows = practiceRows();
    if (!rows.length) return '';
    return `
      <section class="lp-practice" id="lpPractice">
        <h2 class="lp-check-title">Gyakorlás</h2>
        <p class="lp-check-sub">A lecke anyaga feladatokban. Sorban érdemes haladni, de bármelyik indítható.</p>
        <ul class="lp-practice-list">
          ${rows.map(r => `
            <li>
              <a class="path-step-link"${r.step.module === 'lesson' ? ' data-round="' + esc(r.step.mode) + '"' : ''} href="${Path.stepHref(r.step, false)}">
                <span class="path-glyph" lang="zh-CN">${esc(r.step.glyph)}</span>
                <span class="path-step-body">
                  <span class="path-step-title">${esc(r.step.title)}</span>
                  <span class="path-step-desc">${esc(r.step.desc)}</span>
                </span>
                <span class="path-step-end">${r.best !== null ? '<span class="lp-practice-pct">' + Math.round(r.best * 100) + '%</span>' : ''}${HanziFlowState.mark(r.done ? 'done' : r.started ? 'part' : 'none', r.best)}<span class="sr-only">${HanziFlowState.text[r.done ? 'done' : r.started ? 'part' : 'none']}</span></span>
              </a>
            </li>`).join('')}
        </ul>
      </section>`;
  }

  function nextLessonHtml() {
    const n = nextLesson();
    if (!n) return '';
    const u = unitTitle(n);
    return `
      <a class="lp-next-lesson" id="lpNextLesson" href="${Path.stepHref(n.step, false)}">
        <span class="path-glyph" lang="zh-CN" aria-hidden="true">${esc(n.step.glyph)}</span>
        <span class="lp-next-text"><span class="lp-next-kicker">Következő lecke${u.kicker ? ' · ' + esc(u.kicker) : ''}</span><strong>${esc(u.title || n.step.title)}</strong></span>
        ${GO}
      </a>`;
  }

  // kör után a „Gyakorlás" lista jelei is frissülnek (a sorok és a kezelőik maradnak)
  function refreshPractice() {
    const rows = practiceRows(), t = document.createElement('div');
    t.innerHTML = practiceHtml();
    const fresh = t.querySelectorAll('.path-step-end');
    document.querySelectorAll('#lpPractice .path-step-end').forEach((el, i) => { if (rows[i] && fresh[i]) el.innerHTML = fresh[i].innerHTML; });
    if (steps.laps.length) updateStepBar();
  }

  /* ── B) Nyelvtani pontok ───────────────────────── */
  function renderLesson() {
    // meghallgatható sor (példa, párbeszéd, kifejezés): a hang a data-say-ből megy
    const sayRow = (e, extra) => `
            <li class="lp-ex${extra && extra.who ? ' lp-ex-line lp-sp-' + extra.sp : ''}">
              <button class="lp-ex-play" type="button" data-say="${esc(reading(e.zh))}" aria-label="Meghallgatom">${PLAY}</button>
              <div class="lp-ex-text">
                ${extra && extra.who ? `<div class="lp-ex-who">${esc(extra.who)}</div>` : ''}
                <div class="lp-ex-zh" lang="zh-CN">${line(e.zh, extra && extra.keys)}</div>
                ${e.pinyin ? `<div class="lp-ex-pinyin">${esc(e.pinyin)}</div>` : ''}
                <div class="lp-ex-hu">${esc(e.hu)}</div>
                ${e.note ? `<div class="lp-ex-note">${rubyHtml(e.note)}</div>` : ''}
              </div>
            </li>`;
    // a pont címében álló szavak: a példákban ezek vannak kiemelve, így a szerkezet mondatról mondatra követhető
    const keysOf = p => { const out = []; String(p.title).replace(RB, (m, zh) => { out.push(zh); return m; }); return out; };
    const tableHtml = t => `
        <figure class="lp-table-fig">
          ${t.caption ? `<figcaption class="lp-table-cap">${rubyHtml(t.caption)}</figcaption>` : ''}
          <div class="lp-table-wrap"><table class="lp-table">
            ${t.head ? `<thead><tr>${t.head.map(h => `<th>${rubyHtml(h)}</th>`).join('')}</tr></thead>` : ''}
            <tbody>${t.rows.map(r => `<tr>${r.map((c, k) => k === 0 ? `<th scope="row">${rubyHtml(c)}</th>` : `<td>${rubyHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>
        </figure>`;

    // Egy pont két lap: előbb a szabály (minta, magyarázat, táblák, jó tudni),
    // utána a példák (példamondatok, gyakori hibák) — így egy lap egy-másfél képernyő.
    const points = lesson.points.map((p, i) => `
      <section class="lp-point" id="p${i + 1}">
        <div class="lp-point-head">
          <span class="lp-point-no">${i + 1}</span>
          <h2 class="lp-point-title" lang="zh-CN">${ruby(p.title)}</h2>
          <span class="lp-point-sub">${ruby(p.sub)}</span>
        </div>
        <div class="lp-pattern" lang="zh-CN">${ruby(p.pattern)}</div>
        <p class="lp-body">${rubyHtml(p.body)}</p>
        ${(p.more || []).map(m => `<p class="lp-body lp-more">${rubyHtml(m)}</p>`).join('')}
        ${(p.tables || []).map(tableHtml).join('')}
        ${p.notes && p.notes.length ? `
          <div class="lp-notes">
            <div class="lp-block-title">Jó tudni</div>
            <ul>${p.notes.map(n => `<li>${rubyHtml(n)}</li>`).join('')}</ul>
          </div>` : ''}
      </section>
      <section class="lp-point lp-point-ex" id="p${i + 1}x">
        <div class="lp-point-head">
          <span class="lp-point-no">${i + 1}</span>
          <h2 class="lp-point-title">Példák</h2>
          <span class="lp-point-sub">${ruby(p.sub)}</span>
        </div>
        <div class="lp-pattern" lang="zh-CN">${ruby(p.pattern)}</div>
        <ul class="lp-examples">
          ${p.examples.map(e => sayRow(e, { keys: keysOf(p) })).join('')}
        </ul>
        ${p.mistakes && p.mistakes.length ? `
          <div class="lp-mistakes">
            <div class="lp-block-title">Gyakori hiba</div>
            ${p.mistakes.map(m => `
              <div class="lp-mistake">
                <div class="lp-mis-bad" lang="zh-CN"><span class="lp-mis-mark" role="img" aria-label="Hibás">✕</span><span>${line(m.bad)}</span></div>
                <div class="lp-mis-good" lang="zh-CN"><span class="lp-mis-mark" role="img" aria-label="Helyes">✓</span><span>${line(m.good, keysOf(p))}</span></div>
                <div class="lp-mis-why">${rubyHtml(m.why)}</div>
              </div>`).join('')}
          </div>` : ''}
        ${p.tip ? `<div class="lp-tip"><strong>Figyelj:</strong> ${rubyHtml(p.tip)}</div>` : ''}
      </section>
      <section class="lp-quick glass-panel-heavy" id="q${i + 1}" data-point="${i}"></section>`).join('');

    // A lecke elején: miről szól, és egy rövid párbeszéd, amelyben a lecke nyelvtana élőben látszik
    const introHtml = (lesson.intro && lesson.intro.length) || lesson.cando.length ? `
      <section class="lp-intro" id="lpIntro">
        ${lesson.cando.length ? `<div class="lp-goals">
          <h2 class="lp-sec-title">A lecke végére</h2>
          <ul class="lp-cando">${lesson.cando.map(c => '<li>' + HanziFlowZh.rich(c) + '</li>').join('')}</ul>
        </div>` : ''}
        ${lesson.intro && lesson.intro.length ? `<h2 class="lp-sec-title">Miről szól ez a lecke?</h2>
        ${lesson.intro.map(t => `<p class="lp-body">${rubyHtml(t)}</p>`).join('')}` : ''}
      </section>` : '';
    const dlg = lesson.dialogue;
    const speakers = dlg ? dlg.lines.map(l => l.who).filter((w, i, a) => a.indexOf(w) === i) : [];   // beszélőnként más buborék
    const dialogueHtml = dlg ? `
      <section class="lp-dialogue" id="lpDialogue">
        <h2 class="lp-sec-title">Párbeszéd<span class="lp-sec-sub">${esc(dlg.title || '')}</span></h2>
        ${dlg.scene ? `<p class="lp-body lp-scene">${rubyHtml(dlg.scene)}</p>` : ''}
        <div class="lp-dlg-tools">
          <button class="btn btn-outline lp-dlg-play" id="lpDlgPlay" type="button" aria-pressed="false">
            <span class="lp-dlg-ico" aria-hidden="true">${PLAY}</span><span class="lp-dlg-play-text">Lejátszás végig</span>
          </button>
          <button class="lp-dlg-toggle" id="lpDlgZh" type="button" aria-pressed="false">
            <span class="lp-dlg-dot" aria-hidden="true"></span>Csak kínaiul
          </button>
        </div>
        <p class="lp-dlg-hint" id="lpDlgHint" aria-live="polite">Koppints egy sorra, ha kell az átírás és a fordítás.</p>
        <ul class="lp-examples" id="lpDlgLines">${dlg.lines.map(l => sayRow(l, { who: l.who, sp: speakers.indexOf(l.who) % 4 })).join('')}</ul>
      </section>
      ${dlg.notes && dlg.notes.length ? `
      <section class="lp-dialogue lp-dialogue-notes" id="lpDialogueNotes">
        <h2 class="lp-sec-title">A párbeszédből<span class="lp-sec-sub">amit érdemes megjegyezni</span></h2>
        <div class="lp-notes lp-notes-plain">
          <ul>${dlg.notes.map(n => `<li>${rubyHtml(n)}</li>`).join('')}</ul>
        </div>
      </section>` : ''}` : '';

    // A lecke végén: kifejezések, szavak, kulturális tudnivalók, összefoglaló
    const phrasesHtml = lesson.phrases && lesson.phrases.length ? `
      <section class="lp-phrases" id="lpPhrases">
        <h2 class="lp-sec-title">Hasznos kifejezések</h2>
        <p class="lp-body lp-scene">Kész fordulatok: ezeket egyben érdemes megtanulni, ahogy vannak.</p>
        <ul class="lp-examples">${lesson.phrases.map(e => sayRow(e)).join('')}</ul>
      </section>` : '';
    const wordsHtml = lesson.words && lesson.words.length ? `
      <section class="lp-words" id="lpWords">
        <h2 class="lp-sec-title">Szavak a leckéhez</h2>
        <p class="lp-body lp-scene">Koppints egy szóra, és meghallgatod. A lecke után ezek a szavak a <a class="lp-inline-link" href="vocab.html?lesson=${lesson.no}">Szókincsben</a> térnek vissza.</p>
        ${lesson.words.map(g => `
          <div class="lp-word-group">
            <h3 class="lp-word-title">${ruby(g.title)}</h3>
            ${g.note ? `<p class="lp-word-note">${rubyHtml(g.note)}</p>` : ''}
            <div class="lp-word-grid">
              ${g.items.map(w => `
                <button class="lp-word" type="button" data-say="${esc(reading(w.say || w.zh))}">
                  <span class="lp-word-zh" lang="zh-CN">${esc(reading(w.zh))}</span>
                  <span class="lp-word-pinyin lp-ex-pinyin">${esc(pyOf(w))}</span>
                  <span class="lp-word-hu lp-ex-hu">${esc(w.hu)}</span>
                </button>`).join('')}
            </div>
          </div>`).join('')}
      </section>` : '';
    const cultureHtml = lesson.culture && lesson.culture.length ? `
      <section class="lp-culture" id="lpCulture">
        <h2 class="lp-sec-title">Jó tudni Kínáról</h2>
        ${lesson.culture.map(c => `
          <div class="lp-culture-item">
            <h3 class="lp-word-title">${ruby(c.title)}</h3>
            <p class="lp-body">${rubyHtml(c.text)}</p>
          </div>`).join('')}
      </section>` : '';
    const glanceHtml = (lesson.intro || lesson.dialogue) ? `
      <section class="lp-glance" id="lpGlance">
        <h2 class="lp-sec-title">A lecke egy pillantásra</h2>
        <ul class="lp-glance-list">
          ${lesson.points.map((p, i) => `
            <li><a href="#p${i + 1}" class="lp-glance-row lp-toc-link-plain">
              <span class="lp-glance-pattern" lang="zh-CN">${ruby(p.pattern)}</span>
              <span class="lp-glance-sub">${ruby(p.sub)}</span>
            </a></li>`).join('')}
        </ul>
      </section>` : '';

    content.innerHTML = `
      ${introHtml}
      ${dialogueHtml}
      ${points}
      ${phrasesHtml}
      ${wordsHtml}
      ${cultureHtml}
      ${glanceHtml}
      <section class="lp-check glass-panel-heavy" id="lpCheck">
        <h2 class="lp-check-title">Ellenőrizd magad</h2>
        <p class="lp-check-sub">${ROUND} kérdés a leckéből: szabályok és a példamondatok fordítása. Minden kör más; a lépéshez 60% kell.</p>
        <div class="lp-check-actions">
          <button class="btn btn-primary btn-lg" id="lqStart" type="button">${canListen || canRead ? 'Ellenőrző kör' : 'Kezdjük'}</button>
          ${canListen ? '<button class="btn btn-outline btn-lg" id="lqListen" type="button">Hallás utáni kör</button>' : ''}
          ${canRead ? '<button class="btn btn-outline btn-lg" id="lqRead" type="button">Olvasás</button>' : ''}
        </div>
        ${canListen ? '<p class="lp-check-hint">A hallás utáni körben a lecke példamondatait hallod, és ki kell választanod, mit jelentenek.</p>' : ''}
        ${canRead ? '<p class="lp-check-hint">Az olvasásban egy rövid szöveget kapsz a lecke nyelvtanával, utána kérdéseket a tartalmáról.</p>' : ''}
      </section>
      ${practiceHtml()}
      ${nextLessonHtml()}`;

    content.querySelectorAll('[data-say]').forEach(btn => btn.addEventListener('click', () => {
      if (!window.HanziFlowAudio) return;
      stopDialogue();                                      // egy sor meghallgatása leállítja a végigjátszást
      content.querySelectorAll('.is-playing').forEach(b => b.classList.remove('is-playing'));
      btn.classList.add('is-playing');
      const done = () => btn.classList.remove('is-playing');
      setTimeout(done, 4000);
      try { HanziFlowAudio.play(btn.dataset.say, { speed: 0.9, onError: done }); } catch (err) { done(); }
    }));
    // széles tábla: jelzés, hogy oldalra húzható
    content.querySelectorAll('.lp-table-wrap').forEach(w => {
      if (w.scrollWidth > w.clientWidth + 4) w.parentNode.classList.add('is-wide');
    });
    initDialogue();
    initSteps();
    // az összefoglaló sorai a megfelelő pont lapjára visznek
    content.querySelectorAll('.lp-glance-row').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault();
      const i = steps.laps.findIndex(l => l.kind === 'lap' && l.els[0].id === a.getAttribute('href').slice(1));
      if (i >= 0) showLap(i);
    }));
    document.getElementById('lessonToRounds').addEventListener('click', () => showLap(steps.laps.length - 1));
    document.getElementById('lqStart').addEventListener('click', () => startQuiz('check'));
    const listenBtn = document.getElementById('lqListen'), readBtn = document.getElementById('lqRead');
    if (listenBtn) listenBtn.addEventListener('click', () => startQuiz('listen'));
    if (readBtn) readBtn.addEventListener('click', () => startQuiz('read'));
    // a „Gyakorlás" lista hallás- és olvasás-sora helyben indítja a kört
    content.querySelectorAll('.path-step-link[data-round]').forEach(a => a.addEventListener('click', ev => {
      if (!roundAvailable(a.dataset.round)) return;
      ev.preventDefault();
      startQuiz(a.dataset.round);
    }));
    // A tanulási út hallás- vagy olvasás-lépése (…&round=listen | read): az a kör a fő gomb
    const want = wantedRound();
    const wantBtn = want === 'listen' ? listenBtn : want === 'read' ? readBtn : null;
    if (wantBtn) {
      const a = document.getElementById('lqStart');
      a.classList.replace('btn-primary', 'btn-outline'); wantBtn.classList.replace('btn-outline', 'btn-primary');
      wantBtn.parentNode.insertBefore(wantBtn, a);
    }
  }

  /* ── B1) Párbeszéd: lejátszás végig, „csak kínaiul" ─ */
  //   A sorok egymás után szólalnak meg: a hang végén lép tovább, és ha a hang
  //   vége nem jelez, időre. „Csak kínaiul": az átírás és a fordítás rejtve,
  //   egy sorra koppintva az a sor megmutatja.
  const DLG_ZH_KEY = 'hanziflow_dlg_zhonly';               // eszköz-helyi beállítás
  const dlgRun = { token: 0, playing: false, timer: 0 };
  function dlgButton(on) {
    const btn = document.getElementById('lpDlgPlay');
    if (!btn) return;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.classList.toggle('is-on', on);
    btn.querySelector('.lp-dlg-play-text').textContent = on ? 'Leállítás' : 'Lejátszás végig';
    btn.querySelector('.lp-dlg-ico').innerHTML = on ? STOP : PLAY;
  }
  function stopDialogue() {
    const was = dlgRun.playing;
    dlgRun.token++; dlgRun.playing = false;
    clearTimeout(dlgRun.timer);
    if (!was) return;
    dlgButton(false);
    content.querySelectorAll('#lpDlgLines .is-current').forEach(li => li.classList.remove('is-current'));
    content.querySelectorAll('#lpDlgLines .is-playing').forEach(b => b.classList.remove('is-playing'));
  }
  function playDialogue() {
    const lines = Array.prototype.slice.call(content.querySelectorAll('#lpDlgLines .lp-ex'));
    if (!lines.length || !window.HanziFlowAudio) return;
    stopDialogue();
    const my = ++dlgRun.token;
    dlgRun.playing = true;
    dlgButton(true);
    const hint = document.getElementById('lpDlgHint');
    if (hint) { hint.textContent = 'Koppints egy sorra, ha kell az átírás és a fordítás.'; hint.classList.remove('is-alert'); }
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let silent = 0;                                        // egymás utáni néma sorok
    const step = k => {
      if (my !== dlgRun.token) return;
      lines.forEach(li => li.classList.remove('is-current'));
      if (k >= lines.length) { stopDialogue(); return; }
      const li = lines[k], b = li.querySelector('.lp-ex-play');
      li.classList.add('is-current');
      b.classList.add('is-playing');
      // a sor maradjon a lépés-sáv és az alsó gombsor között
      const r = li.getBoundingClientRect();
      if (r.top < 84 || r.bottom > window.innerHeight - 110) li.scrollIntoView({ block: 'center', behavior: smooth ? 'smooth' : 'auto' });
      let moved = false;
      const next = (wait, failed) => {
        if (moved || my !== dlgRun.token) return;
        moved = true;
        clearTimeout(dlgRun.timer);
        b.classList.remove('is-playing');
        silent = failed ? silent + 1 : 0;
        if (silent >= 2) {                                 // nincs hang: nem pörgetjük végig némán
          stopDialogue();
          if (hint) { hint.textContent = 'A hang most nem érhető el. A sorokat így is elolvashatod.'; hint.classList.add('is-alert'); }
          return;
        }
        dlgRun.timer = setTimeout(() => step(k + 1), wait);
      };
      const text = b.dataset.say;
      dlgRun.timer = setTimeout(() => next(0, false), 2600 + text.length * 320);   // ha a hang vége nem jelez
      try { HanziFlowAudio.play(text, { speed: 0.9, onEnd: () => next(450, false), onError: () => next(700, true) }); }
      catch (err) { next(700, true); }
    };
    step(0);
  }
  function initDialogue() {
    const sec = document.getElementById('lpDialogue');
    const zhBtn = document.getElementById('lpDlgZh'), playBtn = document.getElementById('lpDlgPlay');
    if (!sec || !zhBtn || !playBtn) return;
    const setJp = on => {
      sec.classList.toggle('is-zh-only', on);
      zhBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (!on) sec.querySelectorAll('.is-peek').forEach(li => li.classList.remove('is-peek'));
    };
    let on = false;
    try { on = localStorage.getItem(DLG_ZH_KEY) === '1'; } catch (e) {}
    setJp(on);
    zhBtn.addEventListener('click', () => {
      const v = !sec.classList.contains('is-zh-only');
      setJp(v);
      try { localStorage.setItem(DLG_ZH_KEY, v ? '1' : '0'); } catch (e) {}
    });
    sec.querySelectorAll('#lpDlgLines .lp-ex-text').forEach(t => t.addEventListener('click', () => {
      if (sec.classList.contains('is-zh-only')) t.parentNode.classList.toggle('is-peek');
    }));
    playBtn.addEventListener('click', () => {
      if (dlgRun.playing) { stopDialogue(); HanziFlowAudio.stop(); } else playDialogue();
    });
  }

  /* ── B2) Lépések: a lecke lapokra bontva ──────── */
  //   Egy rész = egy lap; egy nyelvtani pont két lap (szabály, aztán példák),
  //   utána egy gyors kérdés áll.
  //   Fent a lépés-sáv (✕ · folyamatosan töltődő csík · Tartalom), lent a gombsor
  //   (menü · Vissza · Következő). A menü-gomb hozza elő a fül-sávot.
  //   A stílusa: style.css LECKE-OLDAL blokk, „Lépések" rész.
  const POS_KEY = 'hanziflow_lesson_pos_v1';              // eszköz-helyi: leckénként az utolsó lap
  const root = document.documentElement;
  const steps = { laps: [], cur: 0, mains: 0 };
  const quickDone = {};                                    // pont → megválaszolta-e (erre a megnyitásra)
  const plainText = s => String(s || '').replace(RB, '$1').replace(/<[^>]+>/g, '');
  let wantRoundLap = '';                                   // a tanulási út hallás- vagy olvasás-lépése (…&round=listen | read)

  // A gyors kérdés: a lecke saját kérdései közül az, amelyik a ponthoz tartozik
  // (a kínai szöveg egyezése alapján); ha nincs ilyen, a pont egyik példamondatából készül.
  let quickMap = null;
  let quickTagged = false;                                 // a lecke kérdései meg vannak-e jelölve (point mező)
  function buildQuickMap() {
    // A kérdés `point` mezője megmondja, melyik nyelvtani ponthoz tartozik (sorszám 1-től; ha nincs,
    // a kérdés egyik ponthoz sem kötődik — pl. köszönés, kultúra). Jelöletlen leckénél a
    // szövegegyezés dönt (lent).
    quickTagged = lesson.quiz.some(q => typeof q.point === 'number');
    if (quickTagged) {
      const tagged = lesson.points.map(() => []);
      lesson.quiz.forEach(q => { if (tagged[q.point - 1]) tagged[q.point - 1].push({ q: q, score: 9 }); });
      return tagged;
    }
    const JP = /[぀-ヿ一-鿿]+/g;
    const jpRuns = s => (plainText(s).match(JP) || []);
    const pointJp = lesson.points.map(p => {
      const parts = [p.title, p.pattern, p.body, p.tip].concat(p.more || [], p.notes || []);
      p.examples.forEach(e => parts.push(e.zh));
      (p.mistakes || []).forEach(m => parts.push(m.good, m.bad));
      (p.tables || []).forEach(t => t.rows.forEach(r => r.forEach(c => parts.push(c))));
      return jpRuns(parts.join(' ')).join(' ');
    });
    const pointWords = lesson.points.map(p => plainText([p.title, p.sub, p.pattern, p.body].concat(p.more || [],
      p.examples.map(e => pyOf(e) + ' ' + e.hu), (p.tables || []).map(t => t.rows.map(r => r.join(' ')).join(' '))).join(' ')).toLowerCase());
    // a leghosszabb közös kínai szövegdarab hossza
    const common = (runs, text) => {
      let best = 0;
      runs.forEach(r => {
        for (let len = Math.min(r.length, 24); len > best && len >= 2; len--) {
          for (let i = 0; i + len <= r.length; i++) {
            if (text.indexOf(r.substr(i, len)) >= 0) { best = len; break; }
          }
        }
      });
      return best;
    };
    const map = lesson.points.map(() => []);
    lesson.quiz.forEach(q => {
      const filled = q.zh ? plainText(q.zh).replace(/＿/g, plainText(q.a)) : '';
      const runs = jpRuns([filled, q.a, q.q].join(' '));
      let bestP = -1, bestS = 0;
      lesson.points.forEach((p, pi) => {
        let s = common(runs, pointJp[pi]);
        if (s < 3 && lesson.ownOnly) {                    // az előkészítő leckénél a szavak egyezése dönt
          const words = plainText(q.q + ' ' + q.a).toLowerCase().match(/[a-záéíóöőúüűāīūēō]{4,}/g) || [];
          s = words.filter(w => pointWords[pi].indexOf(w) >= 0).length >= 2 ? 3 : 0;
        }
        if (s > bestS) { bestS = s; bestP = pi; }
      });
      if (bestP >= 0 && bestS >= 3) map[bestP].push({ q: q, score: bestS });
    });
    map.forEach(list => list.sort((a, b) => b.score - a.score));
    return map;
  }
  function quickFor(pi) {
    if (!quickMap) quickMap = buildQuickMap();
    const list = quickMap[pi];
    if (list.length) {
      // jelölt leckénél a pont bármelyik kérdése jöhet; becslésnél csak a legjobban illő három
      const top = quickTagged ? list : list.filter(x => x.score >= Math.max(3, list[0].score * 0.6)).slice(0, 3);
      return top[Math.floor(Math.random() * top.length)].q;
    }
    if (lesson.ownOnly) return null;
    const mine = shuffle(allExamples.filter(x => x.point === pi));
    for (let k = 0; k < mine.length; k++) {
      const wrong = pickOthers(mine[k], 'hu');
      if (wrong.length === 3) return { q: 'Mit jelent ez a mondat?', zh: mine[k].ex.zh, a: mine[k].ex.hu, wrong: wrong, why: 'Így ejted: ' + pyOf(mine[k].ex) };
    }
    return null;
  }
  function hasQuick(pi) {
    if (lesson.ownOnly) { if (!quickMap) quickMap = buildQuickMap(); return quickMap[pi].length > 0; }
    return lesson.points[pi].examples.length > 0 && allExamples.length >= 4;
  }
  function renderQuick(pi) {
    const sec = document.getElementById('q' + (pi + 1));
    if (!sec || sec.dataset.ready) return;
    const q = quickFor(pi);
    if (!q) { quickDone[pi] = true; sec.innerHTML = '<p class="lp-body">Ehhez a ponthoz most nincs kérdés: mehetsz tovább.</p>'; sec.dataset.ready = '1'; return; }
    const options = shuffle([q.a].concat(q.wrong));
    const long = options.some(o => reading(o).length > 9);
    sec.dataset.ready = '1';
    sec.innerHTML = `
      <div class="lp-quick-eyebrow">Gyors kérdés<span class="cj-pe-dot">·</span><span lang="zh-CN">${ruby(lesson.points[pi].title)}</span></div>
      <div class="lq-question">${ruby(q.q)}</div>
      ${q.zh ? `<div class="lq-zh" lang="zh-CN">${ruby(q.zh)}</div>` : ''}
      <div class="cj-options lq-options${long ? ' lq-options-long' : ''}">
        ${options.map((o, i) => `<button class="cj-option" type="button" data-idx="${i}">${optHtml(o)}</button>`).join('')}
      </div>
      <button class="dont-know-btn" type="button">Nem tudom</button>
      <div class="lp-quick-fb hidden" aria-live="polite"></div>`;
    const buttons = sec.querySelectorAll('.cj-option');
    const right = options.indexOf(q.a);
    const done = (ok, dontKnow) => {
      srsMark(q, ok);
      if (!quickLog.length) quickStart = Date.now();
      quickLog.push({ q: (srsOf.get(q) || {}).id || lesson.id + ':quick', correct: ok, errorCode: ok ? null : (dontKnow ? 'dont_know' : 'wrong_choice') });
      sec.querySelectorAll('.cj-option, .dont-know-btn').forEach(b => { b.disabled = true; });
      if (!ok) buttons[right].classList.add('reveal-correct');
      const fb = sec.querySelector('.lp-quick-fb');
      fb.className = 'lp-quick-fb ' + (ok ? 'is-ok' : dontKnow ? 'is-reveal' : 'is-miss');
      fb.innerHTML = `<div class="lp-quick-fb-title">${ok ? 'Így van' : dontKnow ? 'Ez a helyes válasz' : 'Nézzük meg együtt'}</div>
        <div class="lp-quick-fb-why">${ruby(q.why)}</div>`;
      quickDone[pi] = true;
      updateStepBar();
      const next = document.getElementById('lsNext');
      if (next) try { next.focus({ preventScroll: true }); } catch (e) {}
    };
    buttons.forEach(btn => btn.addEventListener('click', () => {
      if (quickDone[pi]) return;
      const ok = options[parseInt(btn.dataset.idx, 10)] === q.a;
      btn.classList.add(ok ? 'correct' : 'wrong');
      done(ok, false);
    }));
    sec.querySelector('.dont-know-btn').addEventListener('click', () => { if (!quickDone[pi]) done(false, true); });
  }

  // A gyors kérdések válaszai egy rövid körként mennek a statisztikába, így a napi cél
  // a lecke olvasását is számolja. Mentés: kör indításakor és az oldal elhagyásakor.
  const quickLog = [];
  let quickStart = 0;
  function flushQuick() {
    if (!quickLog.length) return;
    const results = quickLog.splice(0, quickLog.length);
    HanziFlowStats.recordSession({ module: 'lesson', mode: 'quick', results: results,
      score: results.filter(r => r.correct).length * 10,
      startTs: Math.max(quickStart, Date.now() - results.length * 90000),   // kérdésenként legfeljebb másfél perc számít
      skipPath: true });
  }
  window.addEventListener('pagehide', flushQuick);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushQuick(); });

  function closeLayers() {
    root.classList.remove('ls-sheet-open', 'ls-nav-open');
    const a = document.getElementById('lsTocBtn'), b = document.getElementById('lsNavBtn');
    if (a) a.setAttribute('aria-expanded', 'false');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  function updateStepBar() {
    const lap = steps.laps[steps.cur];
    if (!lap) return;
    const last = steps.cur === steps.laps.length - 1;
    const pct = Math.round(((steps.cur + 1) / steps.laps.length) * 100);
    const fill = document.getElementById('lsFill'), track = document.getElementById('lsTrack');
    if (fill) fill.style.width = pct + '%';
    if (track) track.setAttribute('aria-valuenow', String(pct));
    document.getElementById('lsCount').textContent = lap.no + ' / ' + steps.mains;
    document.getElementById('lsName').innerHTML = lap.kind === 'quick' ? 'Gyors kérdés' : lap.nameHtml;
    const back = document.getElementById('lsBack'), next = document.getElementById('lsNext');
    back.classList.toggle('hidden', steps.cur === 0);
    next.textContent = steps.cur === 0 ? 'Kezdjük' : last ? (wantRoundLap === 'listen' ? 'Hallás utáni kör' : wantRoundLap === 'read' ? 'Olvasás' : 'Ellenőrző kör') : 'Következő';
    next.disabled = lap.kind === 'quick' && !quickDone[lap.point];
    const seen = HanziFlowRead.laps(lesson.id), mine = Path && ownRow(Path.view()), all = !!(mine && mine.done);
    document.querySelectorAll('#lsList .ls-item').forEach(b => {
      const no = steps.laps[parseInt(b.dataset.lap, 10)].no, here = lap.no === no;
      // egy rész akkor kész, ha minden lapját elolvasta; az utolsó (a körök) akkor, ha a lecke lépése megvan
      const own = steps.laps.map((l, i) => i).filter(i => steps.laps[i].no === no), got = own.filter(i => seen.indexOf(i) >= 0).length;
      const state = all || (got === own.length && no !== steps.mains) ? 'done' : got || (here && steps.cur > 0) || (no === steps.mains && mine && mine.best !== null) ? 'part' : 'none';
      b.classList.toggle('is-here', here);
      b.querySelector('.ls-item-state').innerHTML = HanziFlowState.mark(state, got / own.length) + '<span class="sr-only">' + HanziFlowState.text[state] + '</span>';
      if (here) {
        b.setAttribute('aria-current', 'step');
        const list = b.closest('.ls-list'), li = b.parentNode;     // a rögzített sávban az aktuális sor látszódjon
        if (li.offsetTop < list.scrollTop || li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop - list.clientHeight / 2;
      } else b.removeAttribute('aria-current');
    });
  }

  function showLap(i, quiet) {
    i = Math.max(0, Math.min(steps.laps.length - 1, i));
    stopDialogue();
    // amelyik lapról továbblép, az elolvasott (a gyors kérdés akkor, ha megválaszolta)
    const from = steps.laps[steps.cur];
    HanziFlowRead.keep(lesson.id);
    if (!quiet && from && i !== steps.cur && (from.kind !== 'quick' || quickDone[from.point])) HanziFlowRead.add(lesson.id, steps.cur);
    if (window.HanziFlowAudio) try { HanziFlowAudio.stop(); } catch (e) {}
    closeLayers();
    steps.cur = i;
    const lap = steps.laps[i];
    steps.laps.forEach(l => l.els.forEach(el => { el.classList.add('ls-off'); el.classList.remove('ls-in'); }));
    if (lap.kind === 'quick') renderQuick(lap.point);
    lap.els.forEach(el => { el.classList.remove('ls-off'); if (!quiet) el.classList.add('ls-in'); });
    updateStepBar();
    try {
      const pos = JSON.parse(localStorage.getItem(POS_KEY) || '{}');
      pos[lesson.id] = i;
      localStorage.setItem(POS_KEY, JSON.stringify(pos));
    } catch (e) {}
    window.scrollTo(0, 0);
    // széles tábla: a jelzés csak látható lapon mérhető
    lap.els.forEach(el => el.querySelectorAll('.lp-table-wrap').forEach(w => {
      if (w.scrollWidth > w.clientWidth + 4) w.parentNode.classList.add('is-wide');
    }));
  }
  function nextLap() {
    const lap = steps.laps[steps.cur];
    if (lap.kind === 'quick' && !quickDone[lap.point]) return;
    if (steps.cur >= steps.laps.length - 1) { startQuiz(wantRoundLap || 'check'); return; }
    showLap(steps.cur + 1);
  }

  function initSteps() {
    wantRoundLap = wantedRound();
    const sec = sel => content.querySelector(sel);
    const laps = [];
    let no = 0;
    const add = (els, nameHtml, sub, glyph, extra) => {
      els = els.filter(Boolean);
      if (!els.length) return;
      no++;
      laps.push(Object.assign({ kind: 'lap', no: no, els: els, nameHtml: nameHtml, sub: sub, glyph: glyph }, extra || {}));
    };
    add([hero, sec('#lpIntro')], 'Áttekintés', 'miről szól a lecke', String(lesson.badge || lesson.no));
    add([sec('#lpDialogue')], 'Párbeszéd', lesson.dialogue ? esc(lesson.dialogue.title || '') : '', '话');
    // a párbeszéd megjegyzései külön lapon (a Tartalom-lapon a párbeszédhez tartoznak)
    const dlgNotes = sec('#lpDialogueNotes');
    if (dlgNotes) laps.push({ kind: 'part', no: no, els: [dlgNotes], nameHtml: 'Párbeszéd<span class="ls-name-of">megjegyzések</span>' });
    lesson.points.forEach((p, pi) => {
      add([sec('#p' + (pi + 1))], '<span lang="zh-CN">' + ruby(p.title) + '</span>', ruby(p.sub), String(pi + 1), { point: pi });
      // a pont második lapja: a példák (a Tartalom-lapon a ponthoz tartozik, nem külön sor)
      const ex = sec('#p' + (pi + 1) + 'x');
      if (ex) laps.push({ kind: 'part', no: no, els: [ex], point: pi, nameHtml: 'Példák<span class="ls-name-of" lang="zh-CN">' + ruby(p.title) + '</span>' });
      const q = sec('#q' + (pi + 1));
      if (q && hasQuick(pi)) laps.push({ kind: 'quick', no: no, els: [q], point: pi });
      else if (q) q.classList.add('ls-off');
    });
    add([sec('#lpPhrases')], 'Hasznos kifejezések', (lesson.phrases || []).length + ' fordulat', '句');
    add([sec('#lpWords')], 'Szavak a leckéhez', (lesson.words || []).reduce((n, g) => n + g.items.length, 0) + ' szó', '词');
    add([sec('#lpCulture')], 'Jó tudni Kínáról', (lesson.culture || []).length + ' tudnivaló', '文');
    add([sec('#lpGlance')], 'A lecke egy pillantásra', 'összefoglaló', '要');
    add([sec('#lpCheck'), sec('#lpPractice'), sec('#lpNextLesson')], 'Ellenőrzés és gyakorlás', ROUND + ' kérdés, aztán feladatok', '✓');
    steps.laps = laps;
    steps.mains = no;

    // Tartalom-lap: a fő lapok listája (a gyors kérdések a pontjukhoz tartoznak)
    const list = document.getElementById('lsList');
    list.innerHTML = laps.map((l, i) => l.kind !== 'lap' ? '' : `
      <li><button class="ls-item" type="button" data-lap="${i}">
        <span class="ls-item-glyph" lang="zh-CN" aria-hidden="true">${esc(l.glyph)}</span>
        <span class="ls-item-text"><span class="ls-item-name">${l.nameHtml}</span>${l.sub ? `<span class="ls-item-sub">${l.sub}</span>` : ''}</span>
        <span class="ls-item-state"></span>
      </button></li>`).join('');
    if (list.dataset.bound) { showLap(Math.min(steps.cur, laps.length - 1), true); return; }
    list.dataset.bound = '1';
    list.addEventListener('click', e => {
      const b = e.target.closest('.ls-item');
      if (b) showLap(parseInt(b.dataset.lap, 10));
    });
    // a segítők (pinyin / tónusszín / magyar / hang) a Tartalom-lap aljára kerülnek
    const foot = document.getElementById('lsSheetFoot'), helpers = document.getElementById('helpersBar');
    if (foot && helpers) foot.insertBefore(helpers, foot.firstChild);
    document.getElementById('lsTheme').addEventListener('click', () => { if (window.HanziFlowTheme) HanziFlowTheme.toggle(); });

    document.getElementById('lsNext').addEventListener('click', nextLap);
    document.getElementById('lsBack').addEventListener('click', () => showLap(steps.cur - 1));
    const tocBtn = document.getElementById('lsTocBtn'), navBtn = document.getElementById('lsNavBtn');
    tocBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !root.classList.contains('ls-sheet-open');
      closeLayers();
      root.classList.toggle('ls-sheet-open', open);
      tocBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { const here = list.querySelector('.is-here'); if (here) here.scrollIntoView({ block: 'nearest' }); }
    });
    navBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !root.classList.contains('ls-nav-open');
      closeLayers();
      root.classList.toggle('ls-nav-open', open);
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.getElementById('lsScrim').addEventListener('click', closeLayers);
    document.addEventListener('click', e => {
      if (root.classList.contains('ls-nav-open') && !e.target.closest('.hf-tabbar')) closeLayers();
    });
    document.addEventListener('keydown', e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (window.HanziFlowRound && HanziFlowRound.isActive && HanziFlowRound.isActive()) return;
      if (!content.offsetParent) return;                   // kör vagy összesítő látszik
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'Escape') { closeLayers(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); nextLap(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showLap(steps.cur - 1); return; }
      const lap = steps.laps[steps.cur];
      if (lap && lap.kind === 'quick' && /^[1-4]$/.test(e.key)) {
        const opts = lap.els[0].querySelectorAll('.cj-option:not(:disabled)');
        const pick = lap.els[0].querySelectorAll('.cj-option')[parseInt(e.key, 10) - 1];
        if (opts.length && pick && !pick.disabled) { e.preventDefault(); pick.click(); }
      }
    });

    // hol tartottál: a mentett lapon folytatod (a kör lapjáról elölről indul)
    let start = 0;
    try { start = parseInt((JSON.parse(localStorage.getItem(POS_KEY) || '{}'))[lesson.id], 10) || 0; } catch (e) {}
    if (start >= laps.length - 1) start = 0;
    if (wantRoundLap) start = laps.length - 1;
    showLap(start, true);
  }

  /* ── C) Ellenőrző kör ──────────────────────────── */
  const run = { inLesson: true, kind: 'check', cards: [], idx: 0, score: 0, streak: 0, results: [], submitted: false, startTs: 0 };

  // Egy kör ROUND kérdés: a lecke saját kérdéseiből OWN_PER_ROUND, a többi a
  // példamondatokból készül (kínai → magyar és magyar → kínai), így minden kör más.
  const ROUND = 10, OWN_PER_ROUND = 6;
  const allExamples = [];
  lesson.points.forEach((p, pi) => p.examples.forEach(e => allExamples.push({ ex: e, point: pi })));
  (lesson.phrases || []).forEach(e => allExamples.push({ ex: e, point: 'phrases' }));

  // elterelő válaszok: előbb ugyanabból a pontból (hasonlóbbak), aztán a lecke többi példájából
  // — olyan nem lehet köztük, amelyik szintén helyes: ugyanaz a mondat más fordítással, vagy ugyanaz a jelentés
  // más mondattal (a lecke példái és hasznos kifejezései közt van ilyen ismétlődés)
  const bare = s => reading(String(s)).replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
  const alsoRight = (x, item) => bare(x.ex.zh) === bare(item.ex.zh) || bare(x.ex.hu) === bare(item.ex.hu);
  function pickOthers(item, field) {
    const usable = allExamples.filter(x => x !== item && !alsoRight(x, item));
    const same = shuffle(usable.filter(x => x.point === item.point));
    const rest = shuffle(usable.filter(x => x.point !== item.point));
    const out = [];
    same.concat(rest).forEach(x => {
      const v = x.ex[field];
      if (out.length < 3 && v !== item.ex[field] && out.indexOf(v) < 0) out.push(v);
    });
    return out;
  }
  function generatedQuestions(n) {
    const out = [];
    shuffle(allExamples).forEach(item => {
      if (out.length >= n) return;
      const toHu = out.length % 2 === 0;
      const wrong = pickOthers(item, toHu ? 'hu' : 'zh');
      if (wrong.length < 3) return;
      out.push(toHu
        ? { q: 'Mit jelent ez a mondat?', zh: item.ex.zh, a: item.ex.hu, wrong: wrong, why: 'Így ejted: ' + pyOf(item.ex), gen: true }
        : { q: '„' + item.ex.hu + '" Melyik a kínai mondat?', a: item.ex.zh, wrong: wrong, why: 'Így ejted: ' + pyOf(item.ex), gen: true });
    });
    return out;
  }
  function buildRound() {
    // ownOnly: a lecke csak a saját kérdéseit kapja (pl. az előkészítő leckénél,
    // ahol a tanuló még nem ismer szavakat, így a példákból készített kérdés nem volna fair)
    const own = shuffle(lesson.quiz).slice(0, lesson.ownOnly ? ROUND : OWN_PER_ROUND);
    let qs = lesson.ownOnly ? own : own.concat(generatedQuestions(ROUND - own.length));
    if (qs.length < ROUND) qs = qs.concat(shuffle(lesson.quiz).filter(q => qs.indexOf(q) < 0).slice(0, ROUND - qs.length));
    return shuffle(qs).map(q => ({ q: q, options: shuffle([q.a].concat(q.wrong)) }));
  }

  // Hallás utáni kör: a lecke példamondatai hang alapján; a válasz a magyar jelentés.
  // (Az előkészítő leckénél nincs: ott a tanuló még nem ismer szavakat.)
  const canListen = !lesson.ownOnly && allExamples.length >= 8;
  function buildListenRound() {
    return shuffle(allExamples).slice(0, ROUND).map(item => {
      const wrong = pickOthers(item, 'hu');
      const q = { listen: true, gen: true, q: 'Melyik mondatot hallod?', ex: item.ex, a: item.ex.hu, wrong: wrong,
                  why: 'Így ejted: ' + pyOf(item.ex) };
      return { q: q, options: shuffle([q.a].concat(wrong)) };
    }).filter(c => c.options.length === 4);
  }
  function playListen(card, speed, btn) {
    if (!window.HanziFlowAudio) return listenFailed();
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 3500); }
    try { HanziFlowAudio.play(reading(card.q.ex.zh), { speed: speed, onError: listenFailed }); } catch (err) { listenFailed(); }
  }
  // Ha nincs hang, a mondat írásban jelenik meg: a kártya így is megválaszolható.
  function listenFailed() {
    const el = document.getElementById('lqListenText');
    if (el) el.classList.remove('hidden');
  }

  // Olvasás: a lecke rövid szövege (lesson.reading), utána kérdések a tartalmáról, a szöveg sorrendjében.
  // A szöveg minden kérdés fölött ott van; a fordítása csak az összesítőben látszik.
  const readingSet = (!lesson.review && lesson.reading && Array.isArray(lesson.reading.text) && lesson.reading.text.length &&
    Array.isArray(lesson.reading.questions) && lesson.reading.questions.length >= 3) ? lesson.reading : null;
  const canRead = !!readingSet;
  function buildReadRound() {
    if (!readingSet) return [];
    return readingSet.questions.map((src, i) => {
      const q = Object.assign({}, src, { read: true, no: i });
      return { q: q, options: shuffle([q.a].concat(q.wrong)) };
    });
  }
  // a szöveg mondatonként; a `par` jelű mondat új bekezdést kezd
  function passageHtml(set) {
    const paras = [];
    set.text.forEach(s => { if (s.par || !paras.length) paras.push([]); paras[paras.length - 1].push(s); });
    const spaced = false;
    return `
        <div class="rd-passage">
          <div class="rd-kicker">Olvasd el a szöveget</div>
          ${set.title ? '<div class="rd-title" lang="zh-CN">' + ruby(set.title) + '</div>' : ''}
          <div class="rd-text" lang="zh-CN">${paras.map(p => '<p>' + p.map(s => '<span class="rd-s">' + line(s.zh) + '</span>').join(spaced ? ' ' : '') + '</p>').join('')}</div>
          ${set.words && set.words.length ? '<dl class="rd-words">' + set.words.map(w => '<div class="rd-word"><dt lang="zh-CN">' + ruby(w.zh) + '</dt><dd>' + esc(w.hu) + '</dd></div>').join('') + '</dl>' : ''}
        </div>`;
  }
  // az összesítőben: a szöveg mondatonként, a fordításával
  function passageTransHtml(set) {
    return `
      <div class="rd-trans">
        <div class="lp-block-title">A szöveg és a fordítása</div>
        ${set.title ? '<div class="rd-trans-title"><span lang="zh-CN">' + ruby(set.title) + '</span>' + (set.titleHu ? ' <span class="rd-trans-mean">' + esc(set.titleHu) + '</span>' : '') + '</div>' : ''}
        <ol class="rd-trans-list">
          ${set.text.map(s => '<li><span class="rd-trans-zh" lang="zh-CN">' + line(s.zh) + '</span><span class="rd-trans-mean">' + esc(s.hu) + '</span></li>').join('')}
        </ol>
      </div>`;
  }
  const roundAvailable = kind => kind === 'listen' ? canListen : kind === 'read' ? canRead : false;
  // a tanulási út hallás- vagy olvasás-lépése (…&round=listen | read) azt a kört kéri
  function wantedRound() {
    let r = '';
    try { r = new URLSearchParams(window.location.search).get('round') || ''; } catch (e) {}
    return roundAvailable(r) ? r : '';
  }

  // retryCards: „Hibáim újra" — az előző kör elrontott kártyái jönnek vissza (a kör fajtája marad).
  function startQuiz(kind, retryCards) {
    stopDialogue();
    flushQuick();
    const retry = Array.isArray(retryCards) && retryCards.length > 0;
    run.kind = kind === 'listen' ? 'listen' : kind === 'read' ? 'read' : kind === 'review' ? 'review' : 'check';
    run.cards = retry ? shuffle(retryCards).map(c => ({ q: c.q, options: shuffle(c.options) }))
      : run.kind === 'listen' ? buildListenRound() : run.kind === 'read' ? buildReadRound() : run.kind === 'review' ? buildReviewRound() : buildRound();
    if (!run.cards.length) return;
    run.retry = retry;
    run.idx = 0; run.score = 0; run.streak = 0; run.results = []; run.startTs = Date.now(); run.inLesson = false;
    HanziFlowRound.begin(function () {
      return { module: 'lesson', mode: run.retry ? 'retry' : run.kind, results: run.results, score: run.score, startTs: run.startTs, skipPath: run.retry };
    });
    closeLayers();
    root.classList.add('ls-round');                      // kör-nézet (a kör és az összesítője): a lépés-sáv és a gombsor rejtve
    hero.classList.add('hidden');
    content.classList.add('hidden');
    runtime.classList.remove('hidden');
    const sEl = document.getElementById('lqSummary');
    sEl.classList.add('hidden'); sEl.innerHTML = '';
    renderCard();
    HanziFlowRound.scrollToRound();
  }

  function updateBar() {
    const total = run.cards.length;
    document.getElementById('lqScore').textContent = run.score;
    document.getElementById('lqStreak').textContent = run.streak;
    document.getElementById('lqCount').textContent = `Kérdés ${Math.min(run.idx + 1, total)} / ${total}`;
    document.getElementById('lqFill').style.width = `${total ? (run.idx / total) * 100 : 0}%`;
  }

  function optHtml(text) {
    return `<span class="lq-opt"${hasZh(text) ? ' lang="zh-CN"' : ''}>${ruby(text)}</span>`;
  }

  function renderCard() {
    run.submitted = false;
    updateBar();
    const fb = document.getElementById('lqFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    const card = run.cards[run.idx];
    const q = card.q;
    const long = card.options.some(o => reading(o).length > 9);
    document.getElementById('lqCard').innerHTML = `
      <div class="cj-prompt">
        <div class="cj-prompt-eyebrow">
          <span class="cj-pe-group">${esc(lesson.review && srsOf.get(q) ? (srsOf.get(q).lesson.label || srsOf.get(q).lesson.no + '. lecke') : lessonLabel)}</span><span class="cj-pe-dot">·</span>${q.listen ? 'Hallás' : q.read ? 'Olvasás' : lesson.review ? 'Ismétlés' : 'Ellenőrzés'}
        </div>
        ${q.read ? passageHtml(readingSet) : ''}
        <div class="lq-question">${ruby(q.q)}</div>
        ${q.zh ? `<div class="lq-zh" lang="zh-CN">${ruby(q.zh)}</div>` : ''}
        ${q.listen ? `
          <div class="lq-listen">
            <button class="lq-listen-btn" id="lqPlay" type="button" aria-label="Lejátszás">${PLAY}</button>
            <button class="btn btn-ghost lq-listen-slow" id="lqSlow" type="button">Lassabban</button>
          </div>
          <div class="lq-zh lq-listen-text hidden" id="lqListenText" lang="zh-CN">${ruby(q.ex.zh)}</div>` : ''}
      </div>
      <div class="cj-options lq-options${long ? ' lq-options-long' : ''}">
        ${card.options.map((o, i) => `<button class="cj-option" type="button" data-idx="${i}">${optHtml(o)}</button>`).join('')}
      </div>
      <button class="dont-know-btn" type="button">Nem tudom</button>`;

    if (q.listen) {
      const playBtn = document.getElementById('lqPlay');
      playBtn.addEventListener('click', () => playListen(card, 0.9, playBtn));
      document.getElementById('lqSlow').addEventListener('click', () => playListen(card, 0.65, playBtn));
      playListen(card, 0.9, playBtn);          // a kártya megjelenésekor magától megszólal
    }
    const buttons = document.querySelectorAll('#lqCard .cj-option');
    const lock = () => document.querySelectorAll('#lqCard .cj-option, #lqCard .dont-know-btn').forEach(b => { b.disabled = true; });
    const right = card.options.indexOf(q.a);
    buttons.forEach(btn => btn.addEventListener('click', () => {
      if (run.submitted) return;
      const chosen = card.options[parseInt(btn.dataset.idx, 10)];
      const ok = chosen === q.a;
      lock();
      btn.classList.add(ok ? 'correct' : 'wrong');
      if (!ok) buttons[right].classList.add('reveal-correct');
      finalize(card, ok, { chosen: chosen });
    }));
    document.querySelector('#lqCard .dont-know-btn').addEventListener('click', () => {
      if (run.submitted) return;
      lock();
      buttons[right].classList.add('reveal-correct');
      finalize(card, false, { dontKnow: true });
    });
  }

  function finalize(card, ok, info) {
    run.submitted = true;
    if (ok) { run.score += 10; run.streak++; } else { run.streak = 0; }
    if (!card.q.listen && !card.q.gen && !card.q.read) srsMark(card.q, ok);
    run.results.push({ q: lesson.review && srsOf.get(card.q) ? srsOf.get(card.q).id
                         : lesson.id + ':' + (card.q.listen ? 'listen' : card.q.read ? 'read' + card.q.no : card.q.gen ? 'gen' : lesson.quiz.indexOf(card.q)), correct: ok,
                       errorCode: ok ? null : (info.dontKnow ? 'dont_know' : 'wrong_choice') });
    document.getElementById('lqScore').textContent = run.score;
    document.getElementById('lqStreak').textContent = run.streak;

    const q = card.q;
    const isLast = run.idx + 1 >= run.cards.length;
    const fb = document.getElementById('lqFeedback');
    fb.className = 'conj-feedback ' + (ok ? 'pr-fb-correct' : info.dontKnow ? 'pr-fb-dontknow' : 'pr-fb-wrong');
    fb.innerHTML = `
      <div class="pr-fb-header">
        <span class="pr-fb-mark">${ok ? '✅' : info.dontKnow ? '💡' : '🤔'}</span>
        <span class="pr-fb-title">${ok ? 'Így van' : info.dontKnow ? 'Ez a helyes' : 'Nézzük meg együtt'}</span>
      </div>
      <div class="pr-fb-explain">
        ${q.listen ? `<div class="pfe-row pfe-rule">
          <span class="pfe-label">Ezt hallottad</span>
          <span class="pfe-text"><strong class="pfe-zh-ok" lang="zh-CN">${ruby(q.ex.zh)}</strong></span>
        </div>` : ''}
        ${ok ? '' : `<div class="pfe-row pfe-correct">
          <span class="pfe-label">${q.listen ? 'Jelentése' : 'Helyes'}</span>
          <span class="pfe-text"><strong class="${hasZh(q.a) ? 'pfe-zh-ok' : ''}"${hasZh(q.a) ? ' lang="zh-CN"' : ''}>${ruby(q.a)}</strong></span>
        </div>`}
        ${!ok && info.chosen ? `<div class="pfe-row pfe-wrong">
          <span class="pfe-label">A te válaszod</span>
          <span class="pfe-text"${hasZh(info.chosen) ? ' lang="zh-CN"' : ''}>${ruby(info.chosen)}</span>
        </div>` : ''}
        <div class="pfe-row pfe-context">
          <span class="pfe-label">Miért?</span>
          <span class="pfe-text">${ruby(q.why)}</span>
        </div>
      </div>
      <button class="btn btn-primary cj-next" id="lqNext" type="button">${isLast ? 'Eredmény' : 'Következő'}</button>`;
    document.getElementById('lqNext').addEventListener('click', advance);
  }

  function advance() {
    run.idx++;
    if (run.idx >= run.cards.length) showSummary(); else renderCard();
    // olvasásnál a második kérdéstől a kérdéshez görgetünk (a szöveg fölötte marad)
    const sameText = run.kind === 'read' && !run.retry && run.idx > 0 && run.idx < run.cards.length;
    HanziFlowRound.scrollToRound(sameText ? document.querySelector('#lqCard .lq-question') : null);
  }

  // Összesítő. „Hibáim újra": az elrontott kérdések rövid körben térnek vissza; ez a kör a
  // statisztikába 'retry' néven megy, és a tanulási út lépését nem dönti el (skipPath) —
  // a lépéshez továbbra is egy teljes, legalább 60%-os kör kell.
  function showSummary() {
    const retry = !!run.retry;
    HanziFlowStats.recordSession({ module: 'lesson', mode: retry ? 'retry' : run.kind, results: run.results, score: run.score,
      startTs: run.startTs, skipPath: retry });
    if (run.kind === 'review') { showReviewSummary(); return; }
    const listen = run.kind === 'listen', read = run.kind === 'read';
    if (listen && window.HanziFlowAudio) HanziFlowAudio.stop();
    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    if (!retry) run.base = { passed: pct >= 60 };          // a teljes kör eredménye: ettől függ, merre visz tovább a gomb
    const passed = run.base ? run.base.passed : pct >= 60;
    const missed = run.cards.filter((c, i) => run.results[i] && !run.results[i].correct);
    run.missed = missed;
    const nextPractice = practiceRows().find(r => !r.done), follow = nextLesson();
    renderHero();                                          // a kör után a lecke állapota is friss
    refreshPractice();
    document.getElementById('lqCard').innerHTML = '';
    const fb = document.getElementById('lqFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('lqFill').style.width = '100%';

    // a továbbvivő gomb: sikeres teljes kör után a gyakorlás, különben egy új teljes kör
    const main = missed.length ? 'btn-outline' : 'btn-primary';
    const forward = passed
      ? (nextPractice
          ? (nextPractice.step.module === 'lesson' && roundAvailable(nextPractice.step.mode)
              ? '<button class="btn ' + main + '" id="lqGoRound" type="button">Gyakorlás: ' + esc(nextPractice.step.title) + '</button>'
              : '<a class="btn ' + main + '" href="' + Path.stepHref(nextPractice.step, false) + '">Gyakorlás: ' + esc(nextPractice.step.title) + '</a>')
          : follow ? '<a class="btn ' + main + '" id="lqNextLesson" href="' + Path.stepHref(follow.step, false) + '">Következő lecke: ' + esc(unitTitle(follow).title || follow.step.title) + '</a>'
          : '<a class="btn ' + main + '" href="path.html#itt">Tovább az úton</a>')
      : '<button class="btn ' + main + '" id="lqAgain" type="button">Új kör</button>';
    const title = retry
      ? (missed.length ? 'Még ' + missed.length + ' kérdés nem megy' : 'Kijavítottad a hibáidat')
      : !passed ? 'Még egy kör, és megvan' : listen ? 'Megvan a hallás utáni kör' : read ? 'Megvan az olvasás' : 'Megvan a lecke';
    const note = missed.length
      ? (passed ? 'Amit elrontottál, most rögtön átveheted újra — vagy mehetsz tovább.'
                : 'Előbb vedd át újra, amit elrontottál, aztán jöhet egy új kör: a lépéshez 60% kell.')
      : retry ? (passed ? 'Minden kérdés megvan. Mehetsz tovább.' : 'Minden kérdés megvan. Most jöhet egy új, teljes kör: a lépéshez 60% kell.')
      : nextPractice ? 'Most jöhet a gyakorlás: a lecke anyaga feladatokban.'
      : 'A lecke minden gyakorlása megvan. Mehet a következő lecke.';
    const sEl = document.getElementById('lqSummary');
    sEl.classList.remove('hidden');
    sEl.innerHTML = `
      ${HanziFlowPractice.ring(correct, total)}
      <h3>${title}</h3>
      <p class="lq-summary-note">${note}</p>
      <div class="kana-summary-actions">
        ${missed.length ? '<button class="btn btn-primary" id="lqRetry" type="button">Hibáim újra (' + missed.length + ')</button>' : ''}
        ${forward}
        ${passed && !missed.length && !retry ? '<button class="btn btn-outline" id="lqAgain" type="button">Még egy kör</button>' : ''}
        <button class="btn btn-ghost" id="lqBack" type="button">Vissza a leckéhez</button>
      </div>
      ${read ? passageTransHtml(readingSet) : ''}`;
    document.getElementById('lqBack').addEventListener('click', backToLesson);
    const retryBtn = document.getElementById('lqRetry');
    if (retryBtn) retryBtn.addEventListener('click', () => startQuiz(run.kind, run.missed));
    const again = document.getElementById('lqAgain');
    if (again) again.addEventListener('click', () => startQuiz(run.kind));
    const goRound = document.getElementById('lqGoRound');
    if (goRound) goRound.addEventListener('click', () => startQuiz(nextPractice.step.mode));
    if (pct === 100 && !retry && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan!', sub: `${total} / ${total}` }); } catch (e) {}
    }
  }

  function backToLesson() {
    if (window.HanziFlowAudio) HanziFlowAudio.stop();
    run.inLesson = true; run.cards = [];
    root.classList.remove('ls-round');
    if (window.HanziFlowRound) HanziFlowRound.flush();   // félbehagyott kör: az eddigi válaszok a naplóba kerülnek
    hero.classList.remove('hidden');
    content.classList.remove('hidden');
    runtime.classList.add('hidden');
    if (lesson.review) renderReview();        // az ismétlő mód nyitólapja a friss számokkal
    window.scrollTo({ top: 0 });
  }

  document.getElementById('lqExit').addEventListener('click', () => {
    if (run.inLesson) return;
    if (!confirm('Biztosan kilépsz a körből?\n\nA megkezdett kört nem fejezed be, ' +
      'de az eddigi válaszaid (helyes/hibás) elmentődnek a statisztikába.')) return;
    backToLesson();
  });

  /* ── D) Ismétlő mód ─────────────────────────────── */
  //   Az esedékes kérdések (a legrégebben esedékes elöl); ha nincs elég, a már elvégzett
  //   leckék még nem látott kérdéseivel telik fel a kör. A készlet csak azonosítókból áll ('lesson:l5:3'),
  //   így a leckékből csak annak a szintnek kell betöltődnie, amelyikből a kör kérdései jönnek.
  function reviewPool() {
    const now = Date.now();
    const due = [], fresh = [];
    const doneLessons = {};
    if (Path) Path.view().rows.forEach(r => {
      const m = r.done && r.step.module === 'lesson' && !r.step.mode && /[?&]id=(\w+)/.exec(r.step.href || '');
      if (m) doneLessons[m[1]] = true;
    });
    const all = HANZIFLOW_QUIZ_COUNTS.flatMap((n, no) => Array.from({ length: n }, (_, i) => ({ id: SRS_PREFIX + 'l' + no + ':' + i, no: no })));
    const states = HanziFlowSRS.getStateBatch(all.map(x => x.id));
    all.forEach(x => {
      const st = states[x.id];
      if (st) { if (st.nextDueTs <= now) due.push(Object.assign(x, { ts: st.nextDueTs })); }
      else if (doneLessons['l' + x.no]) fresh.push(x);
    });
    due.sort((a, b) => a.ts - b.ts);
    return { due: due, fresh: fresh };
  }
  let picks = [];                                          // a következő ismétlő kör kérdései
  function startReview(btn) {
    const pool = reviewPool();
    picks = pool.due.slice(0, ROUND).concat(shuffle(pool.fresh)).slice(0, ROUND);
    withLessons(picks.map(x => x.no), btn, () => { indexQuestions(); startQuiz('review'); });
  }
  function buildReviewRound() {
    const ids = {}; picks.forEach(x => { ids[x.id] = true; });
    const qs = []; srsOf.forEach((src, q) => { if (ids[src.id]) qs.push(q); });
    return shuffle(qs).map(q => ({ q: q, options: shuffle([q.a].concat(q.wrong)) }));
  }
  function renderReview() {
    const pool = reviewPool();
    const info = window.HanziFlowSRS ? HanziFlowSRS.dueInfo(SRS_PREFIX) : { total: 0, due: 0, nextTs: 0 };
    const n = Math.min(ROUND, pool.due.length + pool.fresh.length);
    const days = info.nextTs ? Math.max(1, Math.ceil((info.nextTs - Date.now()) / 86400000)) : 0;
    const head = pool.due.length ? pool.due.length + ' kérdés vár'
      : n ? 'Ma nincs esedékes kérdés' : 'Még nincs mit ismételni';
    const sub = pool.due.length
      ? 'Egy kör ' + ROUND + ' kérdés, a legrégebben esedékesekkel kezdve.' + (pool.due.length > ROUND ? ' A többi a következő körben jön.' : '')
      : n ? (days ? 'A következő ' + (days <= 1 ? 'holnap' : days + ' nap múlva') + ' esedékes. ' : '') + 'Addig új kérdéseket kaphatsz az elvégzett leckékből.'
          : 'Az ismétlés az elvégzett leckék kérdéseiből áll. Előbb csinálj végig egy leckét az ellenőrző körével együtt.';
    content.innerHTML = `
      <section class="lp-check glass-panel-heavy" id="lpCheck">
        <h2 class="lp-check-title">${head}</h2>
        <p class="lp-check-sub">${sub}</p>
        <div class="rv-chips">
          <span class="rv-chip"><b>${pool.due.length}</b> esedékes</span>
          <span class="rv-chip"><b>${pool.fresh.length}</b> még nem látott</span>
          <span class="rv-chip"><b>${info.total}</b> ütemezve</span>
        </div>
        <div class="lp-check-actions">
          ${n ? '<button class="btn btn-primary btn-lg" id="lqStart" type="button">' + (pool.due.length ? 'Ismétlés indítása' : 'Új kérdések') + '</button>'
              : '<a class="btn btn-primary btn-lg" href="path.html#itt">A tanulási útra</a>'}
        </div>
      </section>`;
    const start = document.getElementById('lqStart');
    if (start) start.addEventListener('click', () => startReview(start));
    HanziFlowCourse.need(pool.due.slice(0, ROUND).map(x => x.no)).catch(() => {});   // az esedékes kérdések szintje már most, hogy a kör azonnal induljon
  }
  function showReviewSummary() {
    const total = run.results.length;
    const correct = run.results.filter(r => r.correct).length;
    const left = reviewPool().due.length, onward = left ? '' : HanziFlowToday.onward('lesson');   // ha a kérdések elfogytak, de szó is vár
    document.getElementById('lqCard').innerHTML = '';
    const fb = document.getElementById('lqFeedback');
    fb.classList.add('hidden'); fb.innerHTML = '';
    document.getElementById('lqFill').style.width = '100%';
    const sEl = document.getElementById('lqSummary');
    sEl.classList.remove('hidden');
    sEl.innerHTML = `
      ${HanziFlowPractice.ring(correct, total)}
      <h3>${left ? 'Még ' + left + ' kérdés vár' : 'Megvan a mai leckeismétlés'}</h3>
      <p class="lq-summary-note">${left
        ? 'Amit elrontottál, rögtön visszajön; a többi kérdés a maga idejében tér vissza.'
        : 'Amit most tudtál, az néhány nap múlva jön újra.' + (onward ? '' : ' Mehet a következő lecke.')}</p>
      <div class="kana-summary-actions">
        ${left ? '<button class="btn btn-primary" id="lqAgain" type="button">Még egy kör</button><a class="btn btn-outline" href="../index.html">Kezdőlap</a>'
               : onward + '<a class="btn ' + (onward ? 'btn-outline' : 'btn-primary') + '" href="path.html#itt">Tovább a tanulási úton</a><button class="btn btn-ghost" id="lqBack" type="button">Vissza</button>'}
      </div>`;
    const again = document.getElementById('lqAgain');
    if (again) again.addEventListener('click', () => startReview(again));
    const back = document.getElementById('lqBack');
    if (back) back.addEventListener('click', backToLesson);
    if (correct === total && total >= 5 && window.HanziFlowMotion && HanziFlowMotion.celebrate) {
      try { HanziFlowMotion.celebrate({ title: 'Hibátlan!', sub: total + ' / ' + total }); } catch (e) {}
    }
  }

  if (lesson.review) renderReview(); else renderLesson();
  window._lesson = { lesson, ruby, reading, startQuiz, run, buildRound, buildListenRound, buildReadRound, readingSet, practiceRows, steps, showLap,
    playDialogue, stopDialogue, dlgRun, flushQuick,
    quickMatches: () => (quickMap || (quickMap = buildQuickMap())).map(l => l.length) };
}


/* ====================================================
   10. PAGE DETECTOR — egy oldal-init futtatása ─────
   ----------------------------------------------------
   A switch egy függvénybe csomagolva (window.HanziFlowInitPage).
   ==================================================== */

// Leckék betöltése, utána fn. Ha a szint már megvan, azonnal fut. host: a megnyomott gomb, vagy az oldal tartalmi eleme;
// sikertelen betöltésnél itt jelenik meg az üzenet, és innen lehet újra próbálni.
let loadTurn = 0;                                          // ha közben másikat indítanak, csak az utolsó kezdődik el
function withLessons(nos, host, fn) {
  const turn = ++loadTurn;
  if (HanziFlowCourse.ready(nos)) { fn(); return; }
  const btn = host.tagName === 'BUTTON', text = host.textContent, next = btn ? host.nextElementSibling : null;
  if (next && next.classList.contains('load-note')) next.remove();
  const fail = 'Nem sikerült betölteni a tananyagot. Ellenőrizd az internetkapcsolatot, és próbáld újra.';
  host.setAttribute('aria-busy', 'true');
  if (btn) { host.disabled = true; host.textContent = 'Betöltés…'; }
  else host.innerHTML = '<p class="load-note" role="status">A lecke betöltése…</p>';
  const end = () => { host.removeAttribute('aria-busy'); if (btn) { host.disabled = false; host.textContent = text; } };
  HanziFlowCourse.need(nos).then(() => { end(); if (turn === loadTurn) fn(); }, () => {
    end();
    if (btn) { host.insertAdjacentHTML('afterend', '<p class="load-note" role="alert">' + fail + '</p>'); host.nextElementSibling.scrollIntoView({ block: 'center' }); return; }
    document.documentElement.classList.remove('lesson-steps');          // a rendes fejléccel és menüvel, hogy innen is legyen tovább
    host.innerHTML = '<div class="load-note" role="alert"><p>' + fail + '</p><button class="btn btn-primary" type="button">Újra</button></div>';
    host.querySelector('button').addEventListener('click', () => withLessons(nos, host, fn));
  });
}

function initCurrentPage() {
  if (document.getElementById('statsMain')) {
    initStatsPage();
  } else if (document.getElementById('tonesMain')) {
    initTonesPage();
  } else if (document.getElementById('pinyinMain')) {
    initPinyinPage();
  } else if (document.getElementById('vocabMain')) {
    initVocabPage();
  } else if (document.getElementById('measureMain')) {
    initMeasurePage();
  } else if (document.getElementById('sentenceMain')) {
    initSentencePage();
  } else if (document.getElementById('numbersMain')) {
    initNumbersPage();
  } else if (document.getElementById('examMain')) {
    initExamPage();
  } else if (document.getElementById('testsMain')) {
    initTestsPage();
  } else if (document.getElementById('lessonMain')) {
    initLessonPage();
  } else if (document.querySelector('.auth-card')) {
    initAuthPages();
  } else if (document.getElementById('homeMain') || document.getElementById('pathMain')) {
    initLanding();
  }
  // pages/modules.html (#modulesMain): statikus kártyarács — csak a közös részek futnak.
  // modul-név a fejlécben + a kör-őr figyelője
  if (window.HanziFlowRound && HanziFlowRound.refresh) HanziFlowRound.refresh();
}

// Kezdeti init
initCurrentPage();
window.HanziFlowInitPage = initCurrentPage;
