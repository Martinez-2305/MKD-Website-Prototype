/* MartKam Digital: cookie consent, Google Analytics 4 and Microsoft Clarity.
 *
 * Nothing loads until the visitor presses "Accept". "Reject" is just as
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

  var KEY = 'mk-consent-v1';
  // The banner names only the tools that are switched on.
  var TOOL_LIST = [GA4_ID && 'Google Analytics', CLARITY_ID && 'Microsoft Clarity'].filter(Boolean);
  var TOOLS = TOOL_LIST.join(' and '), TOOL_COUNT = TOOL_LIST.length;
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
      // Analytics only: advertising storage and ad personalisation stay off.
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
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
      // Tell Clarity the visitor consented (analytics yes, advertising no).
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    }
  }

  // Delete GA4 and Clarity cookies on this host and the parent domain.
  function clearCookies() {
    var host = location.hostname, parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(name)) return;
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
        '<p class="cc-text"><strong>Can I use analytics cookies?</strong> With your permission, ' + TOOLS + ' show' + (TOOL_COUNT === 1 ? 's' : '') + ' me how people use this site, so I can improve it. Nothing loads unless you accept. <a href="privacy-policy.html#cookies">Cookie policy</a></p>' +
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
