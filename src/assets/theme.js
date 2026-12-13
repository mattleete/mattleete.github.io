/* Shared behaviour for every portfolio page:
   - theme toggle (light/dark) with persistence + first-visit system preference
   - mobile hamburger nav
   - wave divider: fills the area above it once it pins (every page)
   Include once per page: <script src="assets/theme.js"></script>
   Safe to load on pages that lack the toggle, hamburger or wave (null-guarded). */

(function () {
  const html = document.documentElement;

  // ─── THEME ───
  // First visit: honour the OS preference; afterwards: honour the saved choice.
  // base.njk has a one-line copy of this rule in <head> so the theme is set
  // before first paint (no white flash); keep the two in step. Persisting the
  // resolved choice on the first visit keeps every page agreeing even if the
  // OS preference changes mid-visit.
  // localStorage can throw (Safari private mode, storage blocked). If it did
  // here it would take the hamburger and wave handlers below down with it, so
  // every access goes through these two guards.
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
  };
  const saved = store.get('theme');
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (systemDark ? 'dark' : 'light');
  html.setAttribute('data-theme', theme);
  if (!saved) store.set('theme', theme);

  const themeBtn = document.querySelector('.theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      store.set('theme', next);
    });
  }

  // ─── MOBILE HAMBURGER NAV ───
  // Assigned by the wave section below; a no-op on pages with no wave. The
  // click handlers only ever run after this whole script has, so by the time
  // one fires the real implementation is in place.
  let syncWavePin = () => {};

  const burger = document.querySelector('.nav-hamburger');
  const links  = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      syncWavePin();
    });
    links.addEventListener('click', e => {
      if (e.target.classList.contains('nav-link')) {
        links.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
        syncWavePin();
      }
    });
  }

  // ─── WAVE DIVIDER FILL ───
  // The wave is sticky, so once it reaches its pin point it stops moving.
  // From then on we grow a block above it at exactly the scroll rate, so its
  // top edge keeps travelling up as if it had never pinned — leaving the whole
  // area above the wave filled in the wave's own colour. Capped once that top
  // edge clears the viewport, since there is nothing left to fill.
  const wave = document.querySelector('.wave-divider');
  if (wave) {
    let flowTop = 0;   // where the wave sits in the document, ignoring sticky

    const measure = () => {
      // Sticky offsets are applied at paint, so read the layout position with
      // stickiness momentarily disabled rather than trusting the live rect.
      const prev = wave.style.position;
      wave.style.position = 'static';
      flowTop = wave.getBoundingClientRect().top + window.scrollY;
      wave.style.position = prev;
    };

    // pinTop and the band height only change on resize or when the menu
    // opens, so they're read then, not on every scroll frame. Reading layout
    // while scrolling forced the phone to recalculate the page each frame.
    let pinTop = 0, half = 0, lastFill = -1;
    const read = () => {
      pinTop = parseFloat(getComputedStyle(wave).top) || 0;
      half   = wave.offsetHeight / 2;
    };
    const update = () => {
      const max  = pinTop + half;   // until the top edge exits
      const past = window.scrollY - (flowTop - pinTop);
      const fill = Math.round(Math.min(Math.max(past, 0), max));
      if (fill === lastFill) return;   // nothing to repaint
      lastFill = fill;
      wave.style.setProperty('--wave-fill', fill + 'px');
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };

    // When the mobile menu opens, the wave would otherwise stay pinned at the
    // nav's edge and be cut across by the dropdown. Push its resting point down
    // to the bottom of the open menu instead, so it reads as the menu's lower
    // edge — the same way it underlines the bar when the menu is closed.
    // Closing removes the override, handing the offset back to the stylesheet.
    syncWavePin = () => {
      const navEl = document.querySelector('nav:not(.nav-links)');
      const menu  = document.querySelector('.nav-links');
      if (navEl && menu && menu.classList.contains('open')) {
        wave.style.setProperty('--wave-pin-offset',
          (navEl.offsetHeight + menu.offsetHeight) + 'px');
      } else {
        wave.style.removeProperty('--wave-pin-offset');
      }
      read();
      update();   // the fill's extent depends on where the wave now rests
    };

    measure();
    read();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    // Phones fire resize whenever the address bar slides in or out while
    // scrolling. Only a width change can move the wave, so ignore the rest.
    let lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      measure(); syncWavePin();
    });
    // The font and images can shift the page above the wave once they land.
    const remeasure = () => { measure(); lastFill = -1; update(); };
    window.addEventListener('load', remeasure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  }

  // ─── CURRENT NAV ITEM ON HOME ───
  // Other pages get .is-current from base.njk. On home, underline Work or Play
  // while that section fills the middle of the screen; nothing over the hero.
  (function () {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="index.html#"]'));
    const ids = links.map((a) => a.getAttribute('href').split('#')[1]);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const visible = new Set();
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
      const cur = ids.find((id) => visible.has(id));
      links.forEach((a) => {
        const on = a.getAttribute('href') === 'index.html#' + cur;
        a.classList.toggle('is-current', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((s) => navIo.observe(s));
  })();
})();

// ─── IMAGE FADE-IN ───
// Pairs with the "image placeholder + fade-in" rules in case-study.css.
// Images already loaded by now just drop their placeholder (no animation);
// the rest fade in as they arrive. A failed image keeps the grey block.
(function () {
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  if (!imgs.length) return;
  document.documentElement.classList.add('img-fade');
  imgs.forEach(function (img) {
    if (img.complete && img.naturalWidth) { img.classList.add('is-ready'); return; }
    img.addEventListener('load', function () { img.classList.add('is-loaded'); }, { once: true });
  });
})();

// ─── TOUCH FEEDBACK ───
// Pairs with assets/touch.css. On touch screens only:
// - the moment a finger lands on a link or button it inverts (.is-pressed);
//   if the finger moves (a scroll) it lets go again
// - on the tap itself: a small haptic tick, and for a link to another page
//   the press stays on and a thin bar runs along the top until it loads
// Haptics: Android uses navigator.vibrate. iPhones don't support it, so we
// click a hidden iOS "switch" checkbox, which Safari (iOS 18+) answers with a
// system haptic. Older iPhones simply get no tick.
(function () {
  if (!window.matchMedia || !window.matchMedia('(hover: none)').matches) return;
  const SEL = 'a[href], button';

  let iosSwitch = null;
  function tick() {
    if (navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} return; }
    if (!iosSwitch) {
      iosSwitch = document.createElement('label');
      iosSwitch.setAttribute('aria-hidden', 'true');
      iosSwitch.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden;';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.setAttribute('switch', '');
      input.tabIndex = -1;
      iosSwitch.appendChild(input);
      document.body.appendChild(iosSwitch);
    }
    iosSwitch.click();
  }

  function leavesPage(el) {
    if (el.tagName !== 'A') return false;
    const href = el.getAttribute('href') || '';
    return href.charAt(0) !== '#' && !/^(mailto|tel):/.test(href) && el.target !== '_blank';
  }
  function clear() {
    document.querySelectorAll('.is-pressed').forEach(function (n) { n.classList.remove('is-pressed'); });
    document.documentElement.classList.remove('is-navigating');
  }

  let pressed = null, x0 = 0, y0 = 0;
  document.addEventListener('touchstart', function (e) {
    const el = e.target.closest(SEL);
    if (!el || el.closest('.study-row-soon') || e.touches.length > 1) return;
    pressed = el; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    el.classList.add('is-pressed');
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!pressed) return;
    const t = e.touches[0];
    if (Math.abs(t.clientX - x0) > 10 || Math.abs(t.clientY - y0) > 10) {
      pressed.classList.remove('is-pressed'); pressed = null;
    }
  }, { passive: true });
  document.addEventListener('touchcancel', function () {
    if (pressed) { pressed.classList.remove('is-pressed'); pressed = null; }
  }, { passive: true });

  document.addEventListener('click', function (e) {
    const el = e.target.closest(SEL);
    if (!el || el.closest('.study-row-soon')) return;
    tick();
    if (leavesPage(el)) {
      el.classList.add('is-pressed');
      document.documentElement.classList.add('is-navigating');
    } else {
      setTimeout(function () { el.classList.remove('is-pressed'); }, 150);
    }
    pressed = null;
  });

  // Coming back with the Back button can restore the old page exactly as it
  // was left, still pressed. Clear it.
  window.addEventListener('pageshow', clear);
})();

// ─── PREFETCH ───
// Once the page has settled, quietly fetch the other pages of the site (just
// the HTML and stylesheet, ~20 KB each), so tapping a project opens it from
// the phone's cache. Skipped when the visitor has Data Saver on.
(function () {
  const c = navigator.connection;
  if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
  function run() {
    const seen = new Set();
    document.querySelectorAll('a[href$=".html"]').forEach(function (a) {
      if (a.origin !== location.origin || a.pathname === location.pathname || seen.has(a.pathname)) return;
      seen.add(a.pathname);
      fetch(a.pathname, { credentials: 'same-origin' }).catch(function () {});
    });
    // Case studies use their own stylesheet; warm it too (same ?v= as this script).
    if (!document.querySelector('link[href*="case-study.css"]')) {
      const me = document.querySelector('script[src*="theme.js"]');
      const v = me && me.src.indexOf('?v=') > -1 ? '?v=' + me.src.split('?v=')[1] : '';
      fetch('assets/case-study.css' + v).catch(function () {});
    }
  }
  window.addEventListener('load', function () {
    (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(run);
  });
})();
