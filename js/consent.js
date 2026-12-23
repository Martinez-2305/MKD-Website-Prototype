/* MartKam Digital: cookie consent, Google Analytics 4 and Microsoft Clarity.
 *
 * Consent covers analytics and advertising measurement (Google Ads conversions:
 * ad_storage and ad_user_data). Ad personalisation always stays denied.
 *
 * Nothing loads, and nothing is sent, until the visitor presses "Accept". "Reject" is just as
 * prominent, and "Cookie settings" (added to every footer) lets them change
 * their mind at any time; withdrawing deletes the analytics cookies and stops
 * further tracking. The choice itself is kept in localStorage, which is
 * strictly necessary to remember it.
 *
 * Key events (mark these in GA4 > Admin > Events once they first appear):
 *   enquiry_form_submit_success  sent by js/enquiry-form.js when Formspree accepts an enquiry
 *   phone_click                  sent below when a tel: link is clicked
 *
 * Fill in the two IDs to switch everything on. With either left empty, that
 * tool never loads; with both empty, no banner is shown at all.
 */
(function () {
  var GA4_ID = 'G-6CDVY5X27E';  // GA4 Measurement ID
  var CLARITY_ID = '';  // Microsoft Clarity project ID, e.g. 'abcd1234ef'

  // v2: consent now covers advertising measurement, so anyone who accepted
  // analytics only under v1 is asked again.
  var KEY = 'mk-consent-v2';
  var ACCEPT = 'accepted', REJECT = 'rejected';
  if (!GA4_ID && !CLARITY_ID) return;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    if (GA4_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      // Set only after Accept: analytics and advertising measurement on, ad personalisation off.
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' });
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID);
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
      document.head.appendChild(g);
    }
    if (CLARITY_ID) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      var c = document.createElement('script');
      c.async = true;
      c.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(CLARITY_ID);
      document.head.appendChild(c);
      // Tell Clarity the visitor consented to analytics and advertising measurement.
      window.clarity('consentv2', { ad_Storage: 'granted', analytics_Storage: 'granted' });
    }
  }

  // Delete GA4, Google Ads (_gcl) and Clarity cookies on this host and the parent domain.
  function clearCookies() {
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  // ---------- banner ----------
  var banner;
  function hideBanner() { if (banner) banner.hidden = true; }
  function showBanner() {
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'cc-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Cookie choices');
      banner.innerHTML =
        '<p class="cc-text"><strong>Can I use analytics and advertising measurement cookies?</strong> With your permission, Google tools show me how people use this site and which of my adverts lead to enquiries, so I can improve both. They are never used to personalise ads. Nothing loads unless you accept. <a href="privacy-policy.html#cookies">Cookie policy</a></p>' +
        '<div class="cc-btns"><button type="button" class="cc-btn" data-cc="reject">Reject</button><button type="button" class="cc-btn" data-cc="accept">Accept</button></div>';
      document.body.appendChild(banner);
      banner.addEventListener('click', function (e) {
        var b = e.target.closest('[data-cc]');
        if (!b) return;
        if (b.getAttribute('data-cc') === 'accept') {
          store(ACCEPT);
          hideBanner();
          loadAnalytics();
        } else {
          var wasOn = loaded || stored() === ACCEPT;
          store(REJECT);
          clearCookies();
          hideBanner();
          // Scripts already running cannot be unloaded; a reload stops them.
          if (wasOn) location.reload();
        }
      });
    }
    banner.hidden = false;
  }

  // "Cookie settings" in every footer, beside the Cookie Policy link.
  function addSettingsLink() {
    document.querySelectorAll('.footer-bottom-links').forEach(function (box) {
      if (box.querySelector('[data-cc-open]')) return;
      var a = document.createElement('a');
      a.href = '#';
      a.setAttribute('data-cc-open', '');
      a.textContent = 'Cookie settings';
      a.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
      box.appendChild(a);
    });
  }

  // ---------- key event: phone-link clicks ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!a || typeof window.gtag !== 'function') return;
    window.gtag('event', 'phone_click', { link_url: a.getAttribute('href'), page_path: location.pathname });
  }, true);

  function start() {
    addSettingsLink();
    var choice = stored();
    if (choice === ACCEPT) loadAnalytics();
    // A script still running at the moment of withdrawal can rewrite a cookie
    // just before the reload, so every page clears them again while rejected.
    else if (choice === REJECT) clearCookies();
    else showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
