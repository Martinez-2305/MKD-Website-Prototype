/* Mobile menu keyboard support, shared by every page.
   Each page's own script opens and closes the menu by toggling the "open"
   class; this file keeps the button's state in sync, moves focus into the
   menu, keeps Tab inside it, and closes it with Escape. */
// Jump links (#enquire, #pricing, ...): off-screen sections skip layout until
// needed (content-visibility), so the browser would aim at estimated heights
// and stop short. Render everything first (cv-all), scroll once layout is real,
// then correct once more after landing. Other click handlers still run.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  var hash = a.getAttribute('href');
  if (hash.length < 2) return;
  var target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return;
  document.documentElement.classList.add('cv-all');
  e.preventDefault();
  if (location.hash !== hash) history.pushState(null, '', hash);
  var go = function (smooth) { target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' }); };
  // let the mobile menu close (it locks page scrolling while open) before scrolling
  setTimeout(function () {
    void document.body.offsetHeight;
    go(true);
    var fix = function () {
      var top = target.getBoundingClientRect().top;
      var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      if (Math.abs(top - margin) > 4) go(false);
    };
    if ('onscrollend' in window) window.addEventListener('scrollend', fix, { once: true });
    else setTimeout(fix, 1200);
  }, 0);
}, true);

// Arriving from another page with a hash (/#contact, /#enquire): the browser
// scrolls before off-screen sections are laid out, so it stops short. Render
// everything (cv-all), then correct the position as layout settles, unless the
// visitor has started scrolling themselves.
(function () {
  if (location.hash.length < 2) return;
  var target;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
  if (!target) return;
  document.documentElement.classList.add('cv-all');
  var moved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function () { moved = true; }, { once: true, passive: true });
  });
  var fix = function () {
    if (moved) return;
    var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    // 'instant': the site sets scroll-behavior:smooth, which would animate the whole page length
    if (Math.abs(target.getBoundingClientRect().top - margin) > 4) target.scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  requestAnimationFrame(function () { fix(); requestAnimationFrame(fix); });
  [150, 400].forEach(function (ms) { setTimeout(fix, ms); });
  window.addEventListener('load', function () { fix(); setTimeout(fix, 250); setTimeout(fix, 800); });
})();

(function () {
  var btn = document.getElementById('hamBtn');
  var menu = document.getElementById('mobMenu');
  if (!btn || !menu) return;

  if (!btn.hasAttribute('aria-controls')) btn.setAttribute('aria-controls', 'mobMenu');

  var links = function () { return Array.prototype.slice.call(menu.querySelectorAll('a')); };
  var isOpen = function () { return menu.classList.contains('open'); };
  var wasOpen = isOpen();

  var sync = function () {
    var open = isOpen();
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open && !wasOpen) {
      var first = links()[0];
      if (first) first.focus();
    }
    wasOpen = open;
  };
  new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['class'] });
  sync();

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      btn.click();
      btn.focus();
      return;
    }
    if (e.key !== 'Tab') return;
    var items = links();
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1], active = document.activeElement;
    if (e.shiftKey && active === first) { e.preventDefault(); btn.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); btn.focus(); }
    else if (active === btn) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
  });
})();
