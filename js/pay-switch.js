/* Pay in full / pay monthly switch above the package cards (homepage and
   pricing page). Every element with data-pay="full" or data-pay="monthly" is
   shown or hidden to match. The page always opens on the full prices, and
   without JavaScript the switch stays hidden and the full prices show. */
(function () {
  var wrap = document.querySelector('.pay-switch');
  if (!wrap) return;
  var btn = wrap.querySelector('.pay-switch-btn');
  var knob = wrap.querySelector('.pay-switch-knob');
  var panels = document.querySelectorAll('[data-pay]');

  function show(mode) {
    btn.setAttribute('aria-checked', mode === 'monthly' ? 'true' : 'false');
    panels.forEach(function (el) { el.hidden = el.getAttribute('data-pay') !== mode; });
  }
  function isMonthly() { return btn.getAttribute('aria-checked') === 'true'; }

  // Press (mouse, touch, Space or Enter). A drag ends in a click too, so skip that one.
  var dragged = false;
  btn.addEventListener('click', function () {
    if (dragged) { dragged = false; return; }
    show(isMonthly() ? 'full' : 'monthly');
  });
  wrap.querySelectorAll('[data-pay-set]').forEach(function (label) {
    label.addEventListener('click', function () { show(label.getAttribute('data-pay-set')); });
  });

  // Drag the knob
  var startX = null, from = 0, pos = 0, travel = 0;
  btn.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    dragged = false;
    startX = e.clientX;
    travel = btn.clientWidth - knob.offsetWidth - 2 * knob.offsetLeft;
    from = pos = isMonthly() ? travel : 0;
    btn.setPointerCapture(e.pointerId);
  });
  btn.addEventListener('pointermove', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) < 5) return;
    dragged = true;
    pos = Math.max(0, Math.min(travel, from + dx));
    knob.style.transition = 'none';
    knob.style.transform = 'translateX(' + pos + 'px)';
  });
  function release(e) {
    if (startX === null) return;
    startX = null;
    knob.style.transition = knob.style.transform = '';
    if (!dragged) return;
    if (e.type === 'pointerup') show(pos > travel / 2 ? 'monthly' : 'full');
    // the click that follows a drag arrives before this runs
    setTimeout(function () { dragged = false; }, 0);
  }
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);

  wrap.classList.add('is-ready');

  // Links to #monthly land on the switch with the monthly prices showing. The
  // jump script scrolls without changing the hash event, so watch clicks too.
  function fromHash() { if (location.hash === '#monthly') show('monthly'); }
  window.addEventListener('hashchange', fromHash);
  fromHash();
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a[href="#monthly"]')) show('monthly');
  });
})();
