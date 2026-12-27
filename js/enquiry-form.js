/* MartKam Digital: the short enquiry form (every form.js-enquiry on a page).
 *
 * The homepage has two copies, one in the hero and one in the contact
 * section; location pages have one in the hero. All of them post to the same
 * Formspree endpoint, and a hidden form_source field tells you in the email
 * which form and page an enquiry came from.
 *
 * Campaign details: gclid, utm_source and utm_campaign are read from the
 * current page address and added as hidden fields, so they show in the
 * Formspree email. They are never stored (no cookies, no localStorage); if the
 * visitor moves to another page first, they are simply not sent.
 *
 * Submits in place, and only shows success once Formspree confirms it
 * accepted the enquiry. Without JS each form still posts the normal way.
 *
 * Analytics: events go to GA4 (gtag), which js/consent.js loads only after the
 * visitor accepts cookies; before that, nothing is sent. enquiry_form_submit_success
 * is a GA4 key event. Events carry the form id, the page and the enquiry type,
 * never the visitor's name, email or message.
 */
(function () {
  const FALLBACK = 'Sorry, your enquiry could not be sent. Please try again, or email me at <a href="mailto:contact@martkamdigital.com">contact@martkamdigital.com</a>.';
  const AUDIT = 'Free website audit';
  const AUDIT_WORDING = { title: 'Get your free website audit', button: 'Get my free audit' };
  const WEBSITE_FOR = [AUDIT, 'Website redesign', 'SEO / Google visibility'];

  function track(event, formId, params) {
    const data = Object.assign({ form_id: formId, page_path: location.pathname }, params || {});
    try {
      if (typeof window.gtag === 'function') window.gtag('event', event, data);
      else if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event: event }, data));
    } catch (e) {}
  }

  // gclid / utm_* from this page's address, added to every enquiry form
  const CAMPAIGN_KEYS = ['gclid', 'utm_source', 'utm_campaign'];
  function addCampaignFields(form) {
    let params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    CAMPAIGN_KEYS.forEach(key => {
      const value = (params.get(key) || '').trim().slice(0, 200);
      if (!value || form.elements.namedItem(key)) return;
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });
  }

  function setup(form) {
    addCampaignFields(form);
    form.noValidate = true; // our messages replace the browser's bubbles

    const card     = form.closest('.hf-card') || form.parentNode;
    const alertBox = form.querySelector('.hf-alert');
    const success  = card.querySelector('.hf-success');
    const desc     = card.querySelector('.hf-desc');
    const submit   = form.querySelector('.hf-submit');
    const title    = document.getElementById(form.getAttribute('aria-labelledby'));
    const formId   = form.dataset.formId || 'enquiry';
    const fields   = {
      name:    form.elements.namedItem('name'),
      email:   form.elements.namedItem('email'),
      service: form.elements.namedItem('service')
    };
    const errorFor = el => document.getElementById(el.getAttribute('aria-describedby'));

    // The heading and button follow the chosen option: the quote wording from
    // the page, or the audit wording when "Free website audit" is chosen (by a
    // link, a button or the dropdown). label is what the button returns to
    // after "Sending…" and after an error, so it always matches the choice.
    const QUOTE = { title: title ? title.textContent : '', button: submit.textContent };
    let label = QUOTE.button;

    // "Website address" only shows for the options where I need to see the
    // current site. Hidden means cleared and disabled, so it is not sent.
    const websiteRow   = form.querySelector('.hf-website');
    const websiteInput = form.elements.namedItem('website');

    function syncChoice() {
      const choice = fields.service.value;
      const wording = choice === AUDIT ? AUDIT_WORDING : QUOTE;
      if (title) title.textContent = wording.title;
      label = wording.button;
      if (!submit.disabled) submit.textContent = label;
      if (websiteRow && websiteInput) {
        const show = WEBSITE_FOR.indexOf(choice) !== -1;
        websiteRow.hidden = !show;
        websiteInput.disabled = !show;
        if (!show) websiteInput.value = '';
      }
    }
    fields.service.addEventListener('change', syncChoice);
    syncChoice(); // also covers a choice the browser restores on Back

    let started = false;
    function markStarted() {
      if (started) return;
      started = true;
      track('enquiry_form_start', formId);
    }
    form.addEventListener('input', markStarted);
    form.addEventListener('change', markStarted);

    function messageFor(key) {
      const el = fields[key];
      const value = el.value.trim();
      if (key === 'name' && !value) return 'Please enter your name.';
      if (key === 'email' && !value) return 'Please enter your email address.';
      if (key === 'email' && (el.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) return 'Please enter a valid email address, like name@example.com.';
      if (key === 'service' && !value) return 'Please choose what you need help with.';
      return '';
    }

    function showError(key, msg) {
      const el = fields[key];
      const err = errorFor(el);
      if (msg) {
        el.setAttribute('aria-invalid', 'true');
        err.textContent = msg;
        err.hidden = false;
      } else {
        el.removeAttribute('aria-invalid');
        err.textContent = '';
        err.hidden = true;
      }
    }

    // once a field has been flagged, re-check it as the visitor corrects it
    Object.keys(fields).forEach(key => {
      const el = fields[key];
      const recheck = () => { if (el.getAttribute('aria-invalid') === 'true') showError(key, messageFor(key)); };
      el.addEventListener('input', recheck);
      el.addEventListener('change', recheck);
    });

    function showAlert(html) {
      alertBox.innerHTML = html;
      alertBox.hidden = false;
    }

    function setSending(on) {
      submit.disabled = on;
      submit.textContent = on ? 'Sending…' : label;
      form.setAttribute('aria-busy', on ? 'true' : 'false');
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (submit.disabled) return;
      alertBox.hidden = true;

      let firstInvalid = null;
      Object.keys(fields).forEach(key => {
        const msg = messageFor(key);
        showError(key, msg);
        if (msg && !firstInvalid) firstInvalid = fields[key];
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      setSending(true);
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 20000) : null;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' },
        signal: controller ? controller.signal : undefined
      })
        .then(res => res.json().catch(() => ({})).then(data => ({ res: res, data: data })))
        .then(({ res, data }) => {
          if (res.ok && data.ok !== false) {
            // accepted: swap the form for the confirmation
            track('enquiry_form_submit_success', formId, { enquiry_type: fields.service.value });
            setSending(false);
            form.reset();
            form.hidden = true;
            if (desc) desc.hidden = true;
            success.hidden = false;
            success.focus();
            return;
          }
          // rejected: point at the field Formspree complained about, if any
          let mapped = false;
          (data.errors || []).forEach(err => {
            if (err.field && fields[err.field]) {
              showError(err.field, err.field === 'email' ? messageFor('email') || 'Please check your email address.' : (err.message || 'Please check this field.'));
              mapped = true;
            }
          });
          showAlert(mapped ? 'Please check the highlighted field and try again.' : FALLBACK);
          track('enquiry_form_submit_error', formId, { error_type: 'rejected', status: res.status });
          setSending(false);
        })
        .catch(() => {
          showAlert(FALLBACK);
          track('enquiry_form_submit_error', formId, { error_type: 'network' });
          setSending(false);
        })
        .finally(() => { if (timer) clearTimeout(timer); });
    });
  }

  document.querySelectorAll('form.js-enquiry').forEach(setup);

  // Buttons and links such as "Get a free website audit" carry
  // data-preselect="<option text>": choose that option in the form they jump
  // to (which also updates the heading, button and website field), then put
  // the cursor in the name field once the scroll has landed.
  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[data-preselect]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    const form = target && (target.matches('form') ? target : target.querySelector('form.js-enquiry'));
    if (!form) return;
    const select = form.elements.namedItem('service');
    const wanted = link.getAttribute('data-preselect');
    if (select && Array.prototype.some.call(select.options, o => o.text === wanted)) {
      select.value = wanted;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    setTimeout(() => { const n = form.elements.namedItem('name'); if (n) n.focus({ preventScroll: true }); }, 400);
  });
})();
