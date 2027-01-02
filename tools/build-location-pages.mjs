/* MartKam Digital: location page generator.
 *
 *   node tools/build-location-pages.mjs
 *
 * Reads per-town copy from location-content.mjs and writes one
 * web-design-<slug>.html per town. Styles are in css/location.css (the
 * "LOCATION PAGE LAYOUT" block); the enquiry form script is js/enquiry-form.js,
 * shared with the homepage.
 *
 * Page order: hero with enquiry form, real work, local introduction, what is
 * included (web design and SEO, tiers kept distinct), prices, how results are
 * measured, process, FAQs, related pages.
 *
 * Everything about prices, packages, the process and the shared FAQs is
 * written once, below, from pricing.html. If pricing.html changes, change it
 * here and rebuild; never per town.
 *
 * Also builds portfolio.html and seo-services.html from the same shared parts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOWNS } from './location-content.mjs';
import { SEO_AREAS } from './seo-area-content.mjs';
import { TOWN_PAGES } from './town-sections.mjs';
import { PRICE_SENTENCE, SEO_NAME, SEO_TERMS, SEO_MONTHLY, OFFER_END, OFFER_END_ISO } from './offer-terms.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://www.martkamdigital.com';

/* Every area page that exists, with the label it is linked by. Related-area
   links only ever point at these, so no link lands on an unrelated page. */
const AREA_PAGES = {
  epsom: 'Web design in Epsom',
  sutton: 'Web design in Sutton',
  cheam: 'Web design in Cheam',
  kingston: 'Web design in Kingston',
  wimbledon: 'Web design in Wimbledon',
  guildford: 'Web design in Guildford',
  woking: 'Web design in Woking',
  richmond: 'Web design in Richmond',
  surbiton: 'Web design in Surbiton',
  reigate: 'Web design in Reigate',
  byfleet: 'Local SEO in Byfleet & West Byfleet',
};
const AREA_NOTES = {
  epsom: 'Where I am based',
  sutton: 'Sutton town centre and the borough',
  cheam: 'Cheam village and the surrounding area',
  kingston: 'Kingston, Surbiton, New Malden and the borough',
  wimbledon: 'Wimbledon and the rest of Merton',
  guildford: 'Guildford and west Surrey',
  woking: 'Woking and the surrounding villages',
  richmond: 'Richmond, Twickenham, Kew and Teddington',
  surbiton: 'Surbiton, Tolworth and the Dittons',
  reigate: 'Reigate, Redhill and the borough',
  byfleet: 'Local SEO first, plus web design',
};

const SERVICE_LINKS = {
  trades: { href: 'web-design-for-trades.html', label: 'Websites for trades and construction', note: 'Builders, electricians, plumbers and other trades' },
  cleaning: { href: 'web-design-for-cleaning-companies.html', label: 'Websites for cleaning companies', note: 'Domestic, commercial and communal cleaning' },
  ecommerce: { href: 'web-design-for-ecommerce.html', label: 'Bookings, ordering and payments', note: 'For sites that take bookings, orders or payments' },
  services: { href: 'services.html', label: 'All services', note: 'Web design, local SEO and Google Business Profile' },
  pricing: { href: 'pricing.html', label: 'Packages and prices', note: 'Everything in each package, the Care Plan and monthly SEO' },
  seo: { href: 'seo-services.html', label: 'Local SEO services', note: 'Research, monthly pages and plain-English reporting' },
  casestudy: { href: 'case-study-cs-cleaning.html', label: 'C&amp;S Cleaning Services case study', note: 'The first three months after launch, with the numbers' },
};

/* Real projects only. The location line says where the client actually is,
   whatever page the card appears on. Quotes are the clients' own words, as
   published on the homepage; do not edit them. */
const PROJECTS = {
  cs: {
    name: 'C&amp;S Cleaning Services',
    sector: 'Communal block cleaning',
    where: 'Based in Sutton, working across Surrey and South West London',
    img: 'work-cs',
    alt: 'Home page of the C&amp;S Cleaning Services website',
    brief: 'A communal block cleaning contractor for managing agents, landlords and freeholders, starting from no website and no Google presence. The site now shows the blocks they clean across Epsom, Sutton, Wimbledon and Kingston, what each visit covers, and their accreditations and insurance, so a property manager can check them before calling.',
    outcome: 'First three months after launch: <strong>over 5,000 appearances in Google search</strong> and <strong>around 50 clicks</strong>, and the site is generating enquiries.',
    links: [{ href: 'https://www.cs-cleaningservices.co.uk/', label: 'Visit the live site', ext: true }, { href: 'case-study-cs-cleaning.html', label: 'Read the case study' }],
  },
  stpauls: {
    name: 'St Paul&rsquo;s Cleaning Services',
    sector: 'Domestic cleaning',
    where: 'Based in Epsom, serving the surrounding towns',
    img: 'work-stpauls',
    alt: 'Home page of the St Paul&rsquo;s Cleaning Services website',
    brief: 'A domestic cleaning business serving Epsom and the surrounding towns. The brief was a site that looked the part against bigger competitors and turned up when someone nearby searched for cleaning.',
    outcome: 'Over two months: <strong>10 enquiries</strong> through the website&rsquo;s form, and <strong>at least two have already become booked jobs</strong>.',
    quote: '&ldquo;MartKam Digital completely transformed our online presence. Our website looks professional and we&rsquo;re now showing up on Google when local customers search for cleaning services.&rdquo;',
    attrib: 'Andreza &middot; Director',
    links: [{ href: 'https://www.stpaulscleaningservices.co.uk/', label: 'Visit the live site', ext: true }, { href: 'case-study-st-pauls-cleaning.html', label: 'Read the case study' }],
  },
  modernus: {
    name: 'Modernus Decoration Projects',
    sector: 'Painting &amp; decorating',
    where: 'Registered in Cheam, working across Central and South West London',
    img: 'work-modernus',
    alt: 'Home page of the Modernus Decoration Projects website',
    brief: 'A decorating firm running entirely on word of mouth. The brief was an online presence that matched the standard of the finished work.',
    outcome: 'Three months to 6 December 2026: <strong>over 5,000 appearances in Google search</strong> and <strong>26 clicks</strong>, four in five of those appearances from the area and service pages.',
    quote: '&ldquo;We relied on word of mouth for years but never had a proper online presence. MartKam built us a website and got us ranking on Google. Within weeks we were getting enquiries from customers we&rsquo;d never have reached before.&rdquo;',
    attrib: 'Kamil &middot; Director',
    links: [{ href: 'https://modernusdecorationprojects.co.uk/', label: 'Visit the live site', ext: true }, { href: 'case-study-modernus.html', label: 'Read the case study' }],
  },
  renata: {
    name: 'Deep Cleaning by Renata',
    sector: 'End of tenancy &amp; deep cleaning',
    where: 'Serving Wimbledon, Putney, Richmond and Barnes',
    img: 'work-renata',
    alt: 'Home page of the Deep Cleaning by Renata website',
    brief: 'An owner-led cleaning business with nearly 15 years&rsquo; experience, built on recommendations from happy clients. The site puts Renata front and centre, sets out what each type of clean includes, and works in both English and Polish, with quotes requested by form or WhatsApp.',
    /* From Renata's Google review, written during the build. The opening
       sentences about the project being in progress are left out. */
    quote: '&ldquo;His professionalism, deep expertise, and ability to translate technical aspects into business language are truly impressive. If you are looking for someone who doesn&rsquo;t just build websites but actually plans your success online, this is the right place.&rdquo;',
    attrib: 'Renata &middot; Owner',
    links: [{ href: 'https://deepcleaningbyrenata.co.uk/', label: 'Visit the live site', ext: true }],
  },
  amica: {
    name: 'Amica Café',
    sector: 'Café',
    where: 'Upton, Northampton',
    img: 'work-amica',
    alt: 'Home page of the Amica Café website',
    brief: 'A new café run by two friends, Anna and Anita, serving breakfast, lunch and fresh crepes. The site shows the full menu with prices and allergens, opening hours and directions, and the café&rsquo;s Google reviews, with a private hire page where groups can send an enquiry or call.',
    links: [{ href: 'https://www.amicacafe.co.uk/', label: 'Visit the live site', ext: true }],
  },
  talkingtv: {
    name: 'Talking TV',
    sector: 'Film &amp; television reviews',
    where: 'An online review site, read anywhere',
    img: 'work-talkingtv-2',
    alt: 'Home page of the Talking TV website',
    brief: 'Luiza&rsquo;s review site for new films and TV series. The brief was a bold, cinema-style design that makes reviews easy to publish and easy to browse, with films and TV series kept separate and a newsletter sign-up built in. Her first review, of <em>Obsession</em> (2026), is now live and featured on the homepage.',
    links: [{ href: 'https://talkingtv.co.uk/', label: 'Visit the live site', ext: true }],
  },
};

const stripTags = s => String(s).replace(/<[^>]*>/g, '');
const decode = s => String(s)
  .replace(/&amp;/g, '&').replace(/&rsquo;/g, '’').replace(/&ldquo;/g, '“')
  .replace(/&rdquo;/g, '”').replace(/&middot;/g, '·');
const plain = s => decode(stripTags(s));

/* level: the card title's heading level. 3 under a section heading; 2 on the
   portfolio page, where the cards sit directly under the h1. */
/* compact: town pages show the result and quote without the long brief, so
   the same paragraph is not repeated on every town page. */
const projectCard = (key, level = 3, compact = false) => {
  const p = PROJECTS[key];
  return `      <article class="work-card">
        <div class="work-shot">
          <div class="work-bar"><span></span><span></span><span></span><em></em></div>
          <picture>
            <source media="(max-width:700px)" type="image/avif" srcset="img/${p.img}-m-780.avif" width="780" height="586">
            <source media="(max-width:700px)" type="image/webp" srcset="img/${p.img}-m-780.webp" width="780" height="586">
            <source type="image/avif" srcset="img/${p.img}-800.avif 800w, img/${p.img}-1200.avif 1200w" sizes="(max-width:700px) 92vw, (max-width:1060px) 46vw, 30vw">
            <source type="image/webp" srcset="img/${p.img}-800.webp 800w, img/${p.img}-1200.webp 1200w" sizes="(max-width:700px) 92vw, (max-width:1060px) 46vw, 30vw">
            <img loading="lazy" decoding="async" width="1200" height="532" src="img/${p.img}-1200.webp" alt="${p.alt}">
          </picture>
        </div>
        <div class="work-body">
          <h${level} class="work-client">${p.name}</h${level}>
          <div class="work-sector">${p.sector}</div>
          <p class="work-where">${p.where}</p>
${compact ? '' : `          <p class="work-brief">${p.brief}</p>\n`}${p.outcome ? `          <p class="work-outcome">${p.outcome}</p>\n` : ''}${p.quote ? `          <blockquote class="work-quote">${p.quote}</blockquote>\n          <p class="work-attrib">${p.attrib}</p>\n` : ''}          <div class="work-links">
${p.links.map(l => `            <a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}${l.ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : ''} &rarr;</a>`).join('\n')}
          </div>
        </div>
      </article>`;
};

/* SEO in the nav and footer. The same markup is copied into the hand-written
   pages (index, about, services, pricing and so on), so if the list changes,
   change it there too. */
const SEO_LINKS = [
  ['seo-services.html', 'Local SEO services'],
  ['web-design-byfleet.html', 'SEO in Byfleet &amp; West Byfleet'],
  ['seo-epsom.html', 'SEO in Epsom'],
  ['seo-wimbledon.html', 'SEO in Wimbledon'],
];
const SEO_DROP = (isActive = false) => `    <div class="tl-drop">
      <a href="seo-services.html" class="tl-item${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>SEO<span class="tl-caret" aria-hidden="true"></span></a>
      <div class="tl-menu">
${SEO_LINKS.map(([h, l]) => `        <a href="${h}">${l}</a>`).join('\n')}
      </div>
    </div>`;
const SEO_MOB = `    <details class="mob-drop">
      <summary class="mob-item">SEO<span class="tl-caret" aria-hidden="true"></span></summary>
      <div class="mob-sub">
  <a href="seo-services.html" class="mob-item mob-sub-item">Local SEO services</a>
  ${SEO_LINKS.slice(1).map(([h, l]) => `      <a href="${h}" class="mob-item mob-sub-item">${l.replace('SEO in ', '')}</a>`).join('\n')}
      </div>
    </details>`;
const SEO_FOOTER_COL = (tag = 'h3') => `    <div class="footer-col">
      <${tag}>SEO Services</${tag}>
      <ul>
${SEO_LINKS.map(([h, l]) => `        <li><a href="${h}">${l}</a></li>`).join('\n')}
        <li><a href="pricing.html#seo">SEO prices</a></li>
      </ul>
    </div>`;

/* Shared page chrome: used by every location page and the portfolio page. */
const navBlock = (active = '') => `<a class="skip-link" href="#main">Skip to content</a>

<!-- NAV -->
<nav>
  <div class="nav-logo"><a href="/"><img decoding="async" width="320" height="167" src="img/logo-320.webp" alt="MartKam Digital home"></a></div>
  <div class="tubelight-nav" id="tlNav">
    <div class="tl-bg-pill" id="tlBg"></div>
    <div class="tl-lamp-wrap" id="tlLamp"><div class="tl-lamp-bar"><div class="tl-lamp-glow3"></div></div></div>
    <a href="/" class="tl-item">Home</a>
    <a href="portfolio.html" class="tl-item${active === 'portfolio' ? ' active' : ''}"${active === 'portfolio' ? ' aria-current="page"' : ''}>Client Portfolio</a>
    <a href="reviews.html" class="tl-item">Reviews</a>
    <a href="about.html" class="tl-item">About Me</a>
    <a href="services.html" class="tl-item${active === 'services' ? ' active' : ''}"${active === 'services' ? ' aria-current="page"' : ''}>Services</a>
${SEO_DROP(active === 'seo')}
    <a href="pricing.html" class="tl-item">Pricing</a>
    <a href="guides.html" class="tl-item">Guides</a>
    <a href="/#contact" class="tl-item">Contact</a>
  </div>
  <a href="#enquire" class="nav-cta">Get a free quote</a>
  <button class="ham-btn" id="hamBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobMenu">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- MOBILE MENU -->
<div class="mob-menu" id="mobMenu">
  <div class="mob-menu-inner">
    <a href="/" class="mob-item">Home</a>
    <a href="portfolio.html" class="mob-item">Client Portfolio</a>
    <a href="reviews.html" class="mob-item">Reviews</a>
    <a href="about.html" class="mob-item">About Me</a>
    <a href="services.html" class="mob-item">Services</a>
${SEO_MOB}
    <a href="pricing.html" class="mob-item">Pricing</a>
    <a href="guides.html" class="mob-item">Guides</a>
    <a href="/#contact" class="mob-item">Contact</a>
    <a href="#enquire" class="mob-cta">Get a free quote</a>
  </div>
</div>
`;

const footerBlock = () => `<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <img loading="lazy" decoding="async" width="320" height="167" src="img/logo-320.webp" alt="MartKam Digital">
      <p>Web design and local SEO for businesses across Surrey and South West London.</p>
      <div class="footer-social">
        <a href="https://www.facebook.com/share/1HmyjG7r2K/" target="_blank" rel="noopener" aria-label="Facebook">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="https://www.instagram.com/martkam_digital" target="_blank" rel="noopener" aria-label="Instagram">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a href="https://www.youtube.com/@martkamdigital" target="_blank" rel="noopener" aria-label="YouTube">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
        </a>
        <a href="https://share.google/xvQ0x2yGNj0gT0dC1" target="_blank" rel="noopener" aria-label="Google Business Profile">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        </a>
      </div>
    </div>
    <div class="footer-col">
      <h3>Services</h3>
      <ul>
        <li><a href="services.html">All services</a></li>
        <li><a href="pricing.html">Packages &amp; prices</a></li>
        <li><a href="web-design-for-trades.html">Trades &amp; construction</a></li>
        <li><a href="websites-for-roofers.html">Websites for roofers</a></li>
        <li><a href="web-design-for-cleaning-companies.html">Cleaning companies</a></li>
        <li><a href="web-design-for-ecommerce.html">Bookings &amp; ordering</a></li>
        <li><a href="seo-services.html">Local SEO services</a></li>
        <li><a href="portfolio.html">Client portfolio</a></li>
        <li><a href="guides.html">Guides</a></li>
        <li><a href="case-study-cs-cleaning.html">C&amp;S Cleaning case study</a></li>
        <li><a href="case-study-modernus.html">Modernus case study</a></li>
        <li><a href="case-study-st-pauls-cleaning.html">St Paul&rsquo;s case study</a></li>
      </ul>
    </div>
${SEO_FOOTER_COL('h3')}
    <div class="footer-col">
      <h3>Areas I cover</h3>
      <ul>
${Object.keys(AREA_PAGES).map(s => `        <li><a href="web-design-${s}.html">${AREA_PAGES[s].replace(/&(?!amp;)/g, '&amp;')}</a></li>`).join('\n')}
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>&copy; <span class="yr">2026</span> MartKam Digital. Web design &amp; local SEO &middot; Surrey &amp; South West London.</span>
    <div class="footer-bottom-links">
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="terms.html">Terms &amp; Conditions</a>
      <a href="privacy-policy.html#cookies">Cookie Policy</a>
    </div>
  </div>
</footer>
<script>document.querySelectorAll(".yr").forEach(function(e){e.textContent=new Date().getFullYear();});</script>

<script>
const tlNav = document.getElementById('tlNav');
const tlBg  = document.getElementById('tlBg');
const tlLamp = document.getElementById('tlLamp');
const tlItems = document.querySelectorAll('.tl-item');
function movePill(el) {
  const nr = tlNav.getBoundingClientRect(), er = el.getBoundingClientRect();
  tlBg.style.cssText = \`left:\${er.left-nr.left}px;top:\${er.top-nr.top}px;width:\${er.width}px;height:\${er.height}px;\`;
  tlLamp.style.cssText = \`left:\${er.left-nr.left+er.width/2}px;top:\${er.top-nr.top}px;\`;
}
const tlActive = tlNav.querySelector('.tl-item.active');
if (tlActive) requestAnimationFrame(() => movePill(tlActive));
tlItems.forEach(item => {
  item.addEventListener('mouseenter', () => movePill(item));
  item.addEventListener('mouseleave', () => { if (tlActive) movePill(tlActive); });
});
const hamBtn = document.getElementById('hamBtn');
const mobMenu = document.getElementById('mobMenu');
function setMenu(open) {
  hamBtn.classList.toggle('open', open);
  mobMenu.classList.toggle('open', open);
  hamBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}
hamBtn.addEventListener('click', () => setMenu(!mobMenu.classList.contains('open')));
document.querySelectorAll('a.mob-item, .mob-cta').forEach(item => item.addEventListener('click', () => setMenu(false)));
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item'), body = item.querySelector('.faq-body');
    const isOpen = btn.classList.contains('open');
    document.querySelectorAll('.faq-btn.open').forEach(b => {
      b.classList.remove('open'); b.setAttribute('aria-expanded','false');
      b.closest('.faq-item').querySelector('.faq-body').classList.remove('open');
    });
    if (!isOpen) { btn.classList.add('open'); btn.setAttribute('aria-expanded','true'); body.classList.add('open'); }
  });
});
</script>
<script src="js/menu-a11y.js" defer></script>
<script src="js/consent.js" defer></script>
<script src="js/enquiry-form.js" defer></script>`;

/* Hero buttons on town and SEO pages: Get a free quote (phones and tablets
   only; on desktop the form sits beside it), an outlined Get a free website
   audit (preselects that option in the form), then the phone number. Taps on
   tel: links are reported to GA4 by js/consent.js, only once cookies are
   accepted. */
const heroCtas = `      <div class="hero-ctas">
        <a href="#enquire" class="btn-hero-primary hero-jump">Get a free quote</a>
        <a href="#enquire" class="btn-outline" data-preselect="Free website audit">Get a free website audit</a>
      </div>
      <p class="hero-alt"><a href="tel:+447456848388">Or call 07456 848388</a></p>`;

/* The short enquiry form: identical everywhere; form_source says where it was sent from. */
const enquiryCard = (formId, subject, source) => `    <div class="hf-card" id="enquire">
      <h2 id="hf-title">Get your free quote</h2>
      <p class="hf-desc" id="hf-desc">Tell me what you need and I&rsquo;ll reply personally within one working day.</p>
      <form id="heroForm" class="js-enquiry" data-form-id="${formId}" action="https://formspree.io/f/meepbpqw" method="POST" aria-labelledby="hf-title" aria-describedby="hf-desc">
        <input type="hidden" name="_subject" value="${subject}">
        <input type="hidden" name="form_source" value="${source}">
        <div class="hf-hp" aria-hidden="true">
          <label for="hf-gotcha">Leave this field empty</label>
          <input type="text" name="_gotcha" id="hf-gotcha" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore data-form-type="other" style="display:none">
        </div>
        <div class="hf-alert" id="hf-alert" role="alert" hidden></div>
        <div class="hf-field">
          <label for="hf-name">Your name</label>
          <input type="text" name="name" id="hf-name" autocomplete="name" autocapitalize="words" required aria-describedby="hf-name-error">
          <p class="hf-error" id="hf-name-error" hidden></p>
        </div>
        <div class="hf-field">
          <label for="hf-email">Email address</label>
          <input type="email" name="email" id="hf-email" autocomplete="email" spellcheck="false" required aria-describedby="hf-email-error">
          <p class="hf-error" id="hf-email-error" hidden></p>
        </div>
        <div class="hf-field">
          <label for="hf-phone">Phone number <span class="hf-opt">(optional)</span></label>
          <input type="tel" name="phone" id="hf-phone" autocomplete="tel" inputmode="tel" maxlength="30">
        </div>
        <div class="hf-field">
          <label for="hf-service">What do you need help with?</label>
          <select name="service" id="hf-service" required aria-describedby="hf-service-error">
            <option value="" disabled selected>Please choose&hellip;</option>
            <option>Free website audit</option>
            <option>New website</option>
            <option>Website redesign</option>
            <option>Bookings or ordering website</option>
            <option>SEO / Google visibility</option>
            <option>Not sure yet</option>
          </select>
          <p class="hf-error" id="hf-service-error" hidden></p>
        </div>
        <div class="hf-field hf-website" hidden>
          <label for="hf-website">Website address <span class="hf-opt">(optional)</span></label>
          <input type="text" name="website" id="hf-website" autocomplete="url" inputmode="url" spellcheck="false" autocapitalize="off" maxlength="200" disabled>
        </div>
        <div class="hf-field">
          <label for="hf-message">Tell me a little about your project <span class="hf-opt">(optional)</span></label>
          <textarea name="message" id="hf-message" rows="2" maxlength="2000"></textarea>
        </div>
        <button type="submit" class="hf-submit">Get my free quote</button>
        <p class="hf-reassure"><strong>What happens next:</strong> I reply within one working day. If it sounds like a fit, we have a free 20-minute call, then you get a fixed price in writing. No obligation.</p>
        <p class="hf-privacy">How I use your details: <a href="privacy-policy.html">Privacy Policy</a></p>
      </form>
      <p class="hf-success" id="hf-success" tabindex="-1" hidden>Thanks, your enquiry has been sent. I&rsquo;ll reply within one working day. Want to talk sooner? Call <a href="tel:+447456848388">07456 848388</a>.</p>
    </div>`;

/* ---------- Town pages: every town has its own sections, order and copy
   (tools/town-sections.mjs). Only the nav, footer and enquiry form are shared.
   Section types: prose, client, areas, searches, cards, checklist, seo,
   price, faq, links. Backgrounds alternate automatically. ---------- */
const shot = (img, alt) => `<div class="work-shot">
          <div class="work-bar"><span></span><span></span><span></span><em></em></div>
          <picture>
            <source media="(max-width:700px)" type="image/avif" srcset="img/${img}-m-780.avif" width="780" height="586">
            <source media="(max-width:700px)" type="image/webp" srcset="img/${img}-m-780.webp" width="780" height="586">
            <source type="image/avif" srcset="img/${img}-800.avif 800w, img/${img}-1200.avif 1200w" sizes="(max-width:860px) 92vw, 46vw">
            <source type="image/webp" srcset="img/${img}-800.webp 800w, img/${img}-1200.webp 1200w" sizes="(max-width:860px) 92vw, 46vw">
            <img loading="lazy" decoding="async" width="1200" height="532" src="img/${img}-1200.webp" alt="${alt}">
          </picture>
        </div>`;
const faqMarkup = (items, heading) => `<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-layout">
      <div class="faq-left">
        <h2 class="faq-title">${heading}</h2>
        <a href="#enquire" class="faq-contact-cta">Ask me a question &rarr;</a>
      </div>
      <div class="faq-list">
${items.map((f, i) => `        <div class="faq-item">
          <button class="faq-btn" aria-expanded="false" aria-controls="faq-${i}">
            <span class="faq-question">${f.q}</span>
            <span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg></span>
          </button>
          <div class="faq-body" id="faq-${i}"><div class="faq-body-inner">
            <p class="faq-answer">${f.a}</p>
          </div></div>
        </div>`).join('\n')}
      </div>
    </div>
  </div>
</section>`;
function townSection(sec, i, faqs) {
  const cls = 'section' + (i % 2 ? ' lp-inc' : '');
  const id = sec.id ? ` id="${sec.id}"` : '';
  const head = sec.heading ? `    <h2 class="section-title">${sec.heading}</h2>\n` : '';
  const intro = sec.intro ? `    <p class="section-intro">${sec.intro}</p>\n` : '';
  const ps = (arr, pad = '        ') => (arr || []).map(p => `${pad}<p>${p}</p>`).join('\n');
  switch (sec.type) {
    case 'prose':
      return `<section class="${cls}"${id}>
  <div class="wrap">
${head}    <div class="lp-prose lp-prose--narrow">
${ps(sec.paragraphs)}
    </div>
  </div>
</section>`;
    case 'client': {
      const p = PROJECTS[sec.project];
      return `<section class="${cls}" id="${sec.id || 'work'}">
  <div class="wrap">
${head}${intro}    <div class="lp-client">
      ${shot(p.img, p.alt)}
      <div class="lp-client-body">
        <p class="lp-client-name">${p.name} <span>&middot; ${sec.where}</span></p>
${ps(sec.paragraphs)}
${sec.quote ? `        <blockquote class="lp-client-quote">${sec.quote}</blockquote>\n        <p class="lp-client-attrib">${sec.attrib}</p>\n` : ''}        <p class="lp-client-links">${sec.links.map(l => `<a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}${l.ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : ''} &rarr;</a>`).join(' ')}</p>
      </div>
    </div>
  </div>
</section>`;
    }
    case 'areas':
      return `<section class="${cls}"${id}>
  <div class="wrap">
${head}${intro}    <ul class="lp-areas">
${sec.items.map(([n, note]) => `      <li><strong>${n}</strong><span>${note}</span></li>`).join('\n')}
    </ul>
${sec.after ? `    <p class="lp-small">${sec.after}</p>\n` : ''}  </div>
</section>`;
    case 'searches':
      return `<section class="${cls}"${id}>
  <div class="wrap">
${head}${intro}    <ul class="lp-searches">
${sec.items.map(([q, a]) => `      <li><span class="lp-search-q">${q}</span><span>${a}</span></li>`).join('\n')}
    </ul>
  </div>
</section>`;
    case 'cards':
      return `<section class="${cls}"${id}>
  <div class="wrap">
${head}${intro}    <div class="lp-cols3">
${sec.items.map(([h, p]) => `      <div class="lp-box"><h3>${h}</h3><p>${p}</p></div>`).join('\n')}
    </div>
  </div>
</section>`;
    case 'checklist':
      return `<section class="${cls}"${id}>
  <div class="wrap">
${head}    <div class="lp-intro-grid">
      <div class="lp-prose">
${ps(sec.paragraphs)}
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>${sec.listTitle}</h3>
          <ul>
${sec.items.map(x => `            <li>${x}</li>`).join('\n')}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;
    case 'seo':
    case 'price':
      return `<section class="${cls}" id="${sec.id || (sec.type === 'seo' ? 'local-seo' : 'prices')}">
  <div class="wrap">
${head}    <div class="lp-intro-grid">
      <div class="lp-prose">
${ps(sec.paragraphs)}
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>${sec.asideTitle}</h3>
          <ul>
${sec.aside.map(x => `            <li>${x}</li>`).join('\n')}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;
    case 'faq':
      return faqMarkup(faqs, sec.heading);
    case 'links':
      return `<section class="lp-related">
  <div class="wrap">
    <div class="lp-related-grid">
${sec.groups.map(g => `      <div>
        <h2>${g.heading}</h2>
        <ul>
${g.items.map(([href, label, note]) => `          <li><a href="${href}">${label}</a>${note ? `<span>${note}</span>` : ''}</li>`).join('\n')}
        </ul>
      </div>`).join('\n')}
    </div>
  </div>
</section>`;
    default: throw new Error('unknown section type ' + sec.type);
  }
}

function page(t) {
  const X = TOWN_PAGES[t.slug];
  if (!X) throw new Error('no town-sections entry for ' + t.slug);
  const url = `${BASE}/web-design-${t.slug}.html`;
  const place = t.placeName || t.town;
  const faqs = X.faqs;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: plain(t.crumb), item: url },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: plain(t.title),
        description: plain(t.description),
        inLanguage: 'en-GB',
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        publisher: { '@id': `${BASE}/#business` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: plain(f.q),
          acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
        })),
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.focus === 'seo' ? `Local SEO and web design in ${t.fullName}` : `Web design in ${t.fullName}`,
        serviceType: t.focus === 'seo' ? 'Local SEO and web design' : 'Web design',
        description: plain(t.schemaDescription),
        url,
        areaServed: { '@type': 'Place', name: `${t.fullName}, ${t.region}` },
        provider: { '@id': `${BASE}/#business` },
        offers: [
          { '@type': 'Offer', name: 'Starter Site', price: '349', priceCurrency: 'GBP', priceValidUntil: OFFER_END_ISO, description: 'New Year launch offer: £349 until 28 February 2027, then £499.' },
          { '@type': 'Offer', name: 'Growth Site', price: '599', priceCurrency: 'GBP', priceValidUntil: OFFER_END_ISO, description: 'New Year launch offer: £599 until 28 February 2027, then £999.' },
          { '@type': 'Offer', name: 'Bookings & Ordering Site', price: '1197', priceCurrency: 'GBP', priceValidUntil: OFFER_END_ISO, description: 'New Year launch offer: £1,197 until 28 February 2027, then £1,995.' },
        ],
      },
    ],
  };

  const areaLinks = t.relatedAreas.filter(s => AREA_PAGES[s] && s !== t.slug);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">

<title>${t.title}</title>
<meta name="description" content="${t.description}">
<meta name="robots" content="index, follow">
<meta name="geo.region" content="${t.geoRegion}">
<meta name="geo.placename" content="${t.fullName}, ${t.region}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${plain(t.h1)} | MartKam Digital">
<meta property="og:description" content="${t.ogDescription}">
<meta property="og:image" content="${BASE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}/img/og-image-2026.jpg">

${t.photoHero ? `<link rel="preload" as="image" type="image/avif" href="img/hero-services-1536.avif" media="(min-width:1200px)">
<link rel="preload" as="image" type="image/avif" href="img/hero-services-768.avif" media="(max-width:1199px)">
` : ''}<link rel="preload" href="fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/inter-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css?v=20261229a">
<link rel="stylesheet" href="css/site.css?v=20261229a">
</head>
<body class="lp${t.photoHero ? ' lp-photo' : ''}">

${navBlock(t.focus === 'seo' ? 'seo' : '')}
<main id="main">

<!-- HERO: copy left, enquiry form right; stacked on phones -->
<section class="hero">
  <div class="hero-grid">
    <div class="hero-intro">
      <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="/#areas">Areas I cover</a><span aria-hidden="true">&rsaquo;</span>${t.crumb}</p>
      <h1>${t.h1}</h1>
      <p class="lp-benefit">${t.benefit}</p>
      <p class="hero-offer"><a href="${X.sections.some(s => s.id === 'prices' || s.type === 'price') ? '#prices' : 'pricing.html'}"><strong>New Year offer:</strong> websites from £349 until ${OFFER_END}, with your domain and hosting included for 12 months.</a></p>
      <p class="hero-lede">${t.heroCopy}</p>
${heroCtas}
      <div class="hero-trust">
        <div class="hero-by">
          <img decoding="async" width="240" height="240" src="img/martin-face-240.webp" alt="Martin Kaminski, founder of MartKam Digital" class="hero-by-photo">
          <span class="hero-by-text">
            <span class="hero-by-name">Martin Kaminski</span>
            <span class="hero-by-role">${t.role}</span>
          </span>
        </div>
${X.proofFirst ? `        <p class="hero-proof">${X.proofFirst}</p>\n` : ''}        <p class="hero-proof">${X.proof}</p>
        <div class="hero-links">
          <a href="pricing.html">See packages &amp; prices</a>
          <a href="portfolio.html">See client work</a>
        </div>
      </div>
    </div>

${enquiryCard('location_hero', `New enquiry from the ${plain(place)} page`, `Location page: ${plain(place)}`)}
  </div>
</section>

${X.sections.map((sec, i) => townSection(sec, i, faqs)).join('\n\n')}

<!-- CTA -->
<section class="cta-banner">
  <h2>${X.cta.heading}</h2>
  <p>${X.cta.line}</p>
  <a href="#enquire" class="btn-cta">Get a free quote</a>
</section>

</main>

${footerBlock()}
</body>
</html>
`;
}

/* Client portfolio (portfolio.html): every project in PROJECTS, in order.
   To add a project: add an entry to PROJECTS above, put its screenshots in
   img/ as <img>-800 and <img>-1200 (desktop, 1200x532) plus <img>-m-780
   (phone, 780x586) in .avif and .webp, and rebuild. */
function portfolioPage() {
  const url = `${BASE}/portfolio.html`;
  const keys = Object.keys(PROJECTS);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Client portfolio', item: url },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Web Design Portfolio | Client Websites | MartKam Digital',
        description: 'Websites I have designed and built for local businesses in Surrey and South West London.',
        inLanguage: 'en-GB',
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: keys.map((k, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: plain(PROJECTS[k].name),
            url: (PROJECTS[k].links.find(l => l.ext) || PROJECTS[k].links[0]).href,
          })),
        },
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">

<title>Web Design Portfolio | Client Websites | MartKam Digital</title>
<meta name="description" content="Websites I have designed and built for local businesses in Surrey and South West London. See each live site, the brief, and what happened after launch.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="Client portfolio | MartKam Digital">
<meta property="og:description" content="Real websites for real local businesses, each with a link to the live site.">
<meta property="og:image" content="${BASE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}/img/og-image-2026.jpg">

<link rel="preload" href="fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/inter-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css?v=20261229a">
<link rel="stylesheet" href="css/site.css?v=20261229a">
</head>
<body class="lp">

${navBlock('portfolio')}
<main id="main">

<!-- INTRO -->
<section class="pf-hero">
  <div class="wrap">
    <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span>Client portfolio</p>
    <h1>Websites I&rsquo;ve built <em>for local businesses</em></h1>
    <p class="pf-lede">Every project here is a real business, and every screenshot is the live site as it stands today. Each card says where the client works, what the brief was, and links to the website itself.</p>
  </div>
</section>

<!-- PROJECTS -->
<section class="work pf-work" id="work">
  <div class="wrap">
    <div class="work-grid">
${keys.map(k => projectCard(k, 2)).join('\n')}
    </div>
    <p class="pf-more">Want the numbers behind a project? <a href="case-study-cs-cleaning.html">Read the C&amp;S Cleaning Services case study</a>, or see <a href="reviews.html">what these clients said</a>.</p>
  </div>
</section>

<!-- ENQUIRY -->
<section class="section" id="contact">
  <div class="wrap">
    <div class="pf-enquire">
      <div class="lp-prose">
        <h2 class="section-title">Want a website <em>like these?</em></h2>
        <p>Tell me a little about your business and what you need. I&rsquo;ll reply personally within one working day with the next steps and which package fits.</p>
        <p>Prices are published up front. ${PRICE_SENTENCE} The words are written for you, and your domain and hosting are included for the first 12 months. <a href="pricing.html">See what each package includes</a>.</p>
      </div>
${enquiryCard('portfolio', 'New enquiry from the portfolio page', 'Portfolio page')}
    </div>
  </div>
</section>

</main>

${footerBlock()}
</body>
</html>
`;
}

/* Local SEO services (seo-services.html). Everything here must match
   pricing.html: monthly SEO, "Get found on Google (SEO)" (£150 a month if I
   built the site, £100 first month on Growth and Bookings & Ordering; £199 after
   a free audit if I did not), the basics in every build, and standalone Google
   Business Profile (£149 one-off). Wording shared via offer-terms.mjs. */
/* Shared by the SEO hub and the seo-<town> pages, so the answer cannot drift. */
const SEO_TIME_ANSWER = 'Early movement, such as new searches your site starts appearing for, often shows within weeks. Results that bring in steady enquiries usually take 3 to 6 months, depending on your competition and how much there is to build. As one real example, C&amp;S Cleaning Services, a new site with no history, went from no Google presence to over 5,000 appearances in Google search and around 50 clicks within three months, and the site is generating enquiries. I do not promise a ranking by a date.';

const SEO_FAQS = [
  {
    q: 'Do you guarantee rankings?',
    a: 'No. Google decides who appears where, and your competitors keep changing their sites too. But the right work, kept up every month, can move you higher. That means a page for each service and town you cover, helpful articles that answer customers&rsquo; questions, listings in local directories, and links from other trusted websites. Each month I check what is working and improve what isn&rsquo;t. It takes time, but your site can start to show up higher when people search for what you do. What I promise is the monthly work: if a month passes without it, that month is free.',
  },
  {
    q: 'How much does local SEO cost in Surrey?',
    a: `The same wherever you are in Surrey or South West London. ${SEO_TERMS} The basics that help Google find you are included in every website I build, and a standalone Google Business Profile setup is £149, one-off. I am not VAT registered, so the price you see is the price you pay. <a href="pricing.html#seo">Full terms</a>.`,
  },
  {
    q: 'How long does SEO take to work?',
    a: SEO_TIME_ANSWER,
  },
  {
    /* Moved here from the homepage FAQ (December 2026). */
    q: 'What&rsquo;s in the monthly report?',
    a: 'It comes with the monthly SEO service, Get found on Google. One page, in plain English: how many people found your site on Google and clicked through, the enquiries that came in, what I did that month and what changes next.',
  },
  {
    q: 'Can you do SEO on a website you did not build?',
    a: 'Yes, after a free audit. I look at the site and tell you plainly whether it can be worked with. If it can, it is £199 a month, as long as I can make changes to the site, with up to 1 hour of changes a month included. The first term is 3 months, then 30 days&rsquo; notice. If the site is holding you back, I will recommend a rebuild instead.',
  },
  {
    q: 'What is the difference between the SEO setup and monthly SEO?',
    a: 'The setup is included in every website I build: page titles and descriptions, behind-the-scenes details that help Google understand your site, telling Google your site is ready, Search Console set up and your Google Business Profile. Monthly SEO is the ongoing work after launch: research, new and improved pages, checks, local listings and a report.',
  },
  {
    q: 'Can I buy Google Business Profile optimisation on its own?',
    a: 'Yes. A standalone Google Business Profile setup or clean-up is £149, one-off. It is also included with every website package.',
  },
  {
    q: 'How long is the contract?',
    a: 'If I built your website, there is no minimum term. You can cancel at any time by telling me at least 2 weeks before your next payment. If you tell me later than that, the next payment still goes out, you still get that full month of SEO, and no more payments are taken after it. For a website I did not build, the first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. To finish at the end of month 3, tell me by the start of month 3; later than that, you pay for one extra month and get the full month of SEO. Either way, please give notice by email.',
  },
  {
    q: 'Are changes to my site included?',
    a: 'If I built your website, monthly SEO does not add more hours: the 1 hour of changes a month that comes with your website, and later with the Care Plan, is the total. For a website I did not build, up to 1 hour of changes a month is included in the £199. Beyond that it is £45 an hour, and new pages beyond the monthly one are £195 each.',
  },
];

function seoPage() {
  const url = `${BASE}/seo-services.html`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services.html` },
          { '@type': 'ListItem', position: 3, name: 'Local SEO services', item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Local SEO services for small businesses',
        serviceType: 'Search engine optimisation',
        description: 'Monthly SEO for small businesses: research into what customers search for, new and improved pages, checks for problems, Google Business Profile posts, local listings and plain-English reports. Covers SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO).',
        url,
        provider: { '@id': `${BASE}/#business` },
        areaServed: [{ '@type': 'Place', name: 'Surrey' }, { '@type': 'Place', name: 'South West London' }, { '@type': 'Country', name: 'United Kingdom' }],
        offers: [
          { '@type': 'Offer', name: `${SEO_NAME}, website built by MartKam Digital`, price: '150', priceCurrency: 'GBP', description: 'Monthly. First month £100 on Growth and Bookings and Ordering. No minimum term.' },
          { '@type': 'Offer', name: `${SEO_NAME}, website built elsewhere`, price: '199', priceCurrency: 'GBP', description: 'Monthly, after a free audit. 3-month first term, then 30 days’ notice.' },
          { '@type': 'Offer', name: 'Google Business Profile setup and optimisation', price: '149', priceCurrency: 'GBP', description: 'One-off' },
          { '@type': 'Offer', name: 'SEO audit for an existing website', price: '0', priceCurrency: 'GBP' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: SEO_FAQS.map(f => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
      },
    ],
  };

  const monthly = [
    ['Month one', 'Research into what your customers search for, checks on your site, and one existing page improved.'],
    ['From month two', 'One new page each month, or an existing page improved, whichever will help most.'],
    ['Checking for problems', 'Slow pages, broken links and anything stopping Google from adding your pages, found and fixed.'],
    ['Your Google listing', 'A post every month and help with your reviews, so your profile stays active and matches the site.'],
    ['Local listings and links', 'One local directory listing, or one request to a relevant local website to link to yours, each month.'],
    ['A report you can read', 'How many people found you, the enquiries that came in, and what happens next month, in plain English.'],
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">

<title>Local SEO Services in Surrey for Small Businesses | MartKam Digital</title>
<meta name="description" content="Local SEO services for small businesses: new and improved pages every month, Google Business Profile posts, local listings and plain-English reports. From £150 a month.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="Local SEO services for small businesses | MartKam Digital">
<meta property="og:description" content="Monthly pages, local listings and plain-English reports, from £150 a month. No ranking promises; the work is guaranteed.">
<meta property="og:image" content="${BASE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}/img/og-image-2026.jpg">

<link rel="preload" href="fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/inter-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css?v=20261229a">
<link rel="stylesheet" href="css/site.css?v=20261229a">
</head>
<body class="lp">

${navBlock('seo')}
<main id="main">

<!-- HERO -->
<section class="hero">
  <div class="hero-grid">
    <div class="hero-intro">
      <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="services.html">Services</a><span aria-hidden="true">&rsaquo;</span>Local SEO services</p>
      <h1>Local SEO services for small businesses</h1>
      <p class="lp-benefit">More of the people searching for what you do, finding your business rather than someone else&rsquo;s.</p>
      <p class="hero-lede">I research what your customers type into Google, then build and improve the pages that answer those searches, month after month. You see exactly what was done and what it changed. I&rsquo;m based in Epsom, and I can work with businesses anywhere in the UK by phone and video.</p>
${heroCtas}
      <div class="hero-trust">
        <div class="hero-by">
          <img decoding="async" width="240" height="240" src="img/martin-face-240.webp" alt="Martin Kaminski, founder of MartKam Digital" class="hero-by-photo">
          <span class="hero-by-text">
            <span class="hero-by-name">Martin Kaminski</span>
            <span class="hero-by-role">Based in Epsom, running SEO for small businesses</span>
          </span>
        </div>
        <p class="hero-proof">C&amp;S Cleaning Services, a communal cleaning contractor based in Sutton, went from no Google presence to over 5,000 appearances in Google search and around 50 clicks within three months, and the site is generating enquiries. <a href="case-study-cs-cleaning.html">Read the case study</a></p>
        <div class="hero-links">
          <a href="#prices">SEO prices</a>
          <a href="#monthly">What happens each month</a>
        </div>
      </div>
    </div>

${enquiryCard('seo_hero', 'New SEO enquiry from the SEO services page', 'SEO services page')}
  </div>
</section>

<!-- WHO IT SUITS -->
<section class="section" id="who">
  <div class="wrap">
    <h2 class="section-title">SEO for businesses <em>people find by searching</em></h2>
    <div class="lp-intro-grid">
      <div class="lp-prose">
        <p>Most of the businesses I work with sell a service in a particular area: trades, cleaning companies, clinics, salons and professional practices. Their customers do not know the business name yet. They search for the job and the place, and pick from what they find.</p>
        <p>Local SEO is how you become one of those results. It is not a trick or a setting. It is research into what people search for, pages that answer those searches properly, a Google Business Profile that is complete and active, and checks that stop good pages being missed. It works in small places as well as large ones: my page on <a href="web-design-byfleet.html">SEO in Byfleet and West Byfleet</a> shows how it applies to two neighbouring villages that people search for by name.</p>
        <p><strong>I do not promise a ranking position</strong>, because nobody outside Google controls that. I promise the work, and the numbers in your report come straight from Google&rsquo;s free tool showing how people find your site (Search Console).</p>
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>A good fit if</h3>
          <ul>
            <li>People search for the service you offer, in the places you cover</li>
            <li>You have a website that looks fine but brings in few enquiries</li>
            <li>You want to be found for your services, not just your name</li>
            <li>You can give it a few months to build</li>
          </ul>
        </div>
        <div class="lp-note">
          <h3>Not the right fit if</h3>
          <ul>
            <li>You need a flood of enquiries next week</li>
            <li>You want a guaranteed position on page one</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- EACH MONTH -->
<section class="section lp-inc" id="monthly">
  <div class="wrap">
    <h2 class="section-title">What happens <em>each month</em></h2>
    <p class="section-intro">${SEO_MONTHLY} If a month passes without that work, that month is free.</p>
    <div class="lp-cols3">
${monthly.map(([h, p]) => `      <div class="lp-box"><h3>${h}</h3><p>${p}</p></div>`).join('\n')}
    </div>
  </div>
</section>

<!-- GOOGLE AND AI -->
<section class="section" id="ai-search">
  <div class="wrap">
    <h2 class="section-title">SEO, AEO and GEO: <em>Google and AI tools</em></h2>
    <p class="section-intro">Some of your customers now ask ChatGPT, Gemini or Google&rsquo;s AI results who to use. I work on all three as one job, as part of the same monthly service.</p>
    <div class="lp-cols3">
      <div class="lp-box"><h3>SEO: found on Google</h3><p>Search engine optimisation. A clear page for each service and town, a site without technical problems, and a complete Google listing.</p></div>
      <div class="lp-box"><h3>AEO: used as the answer</h3><p>Answer engine optimisation. The questions your customers ask, answered clearly on your pages, so search engines and AI assistants can use them.</p></div>
      <div class="lp-box"><h3>GEO: mentioned by AI tools</h3><p>Generative engine optimisation. Clear facts about your business, real reviews and matching details across the web, so AI tools can understand and mention you.</p></div>
    </div>
    <div class="lp-prose" style="margin-top:32px;"><p>The three overlap, and <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google describes work on its AI results as still being SEO</a>. As with rankings, nobody outside these companies controls what their tools say. Building or buying a website? My <a href="small-business-website-cost.html">website cost guide</a> explains why design and search work belong together.</p></div>
  </div>
</section>

<!-- RESULTS -->
<section class="work" id="results">
  <div class="wrap">
    <div class="work-head">
      <h2>Real numbers, <em>from a real client.</em></h2>
      <p>C&amp;S Cleaning Services, based in Sutton, had no website and no Google presence. These are the first three months after launch, as they happened.</p>
    </div>
    <div class="work-grid">
${projectCard('cs')}
      <article class="work-card"><div class="work-body">
        <h3 class="work-client">The first three months</h3>
        <div class="work-sector">From Search Console</div>
        <p class="work-outcome"><strong>Over 5,000</strong> times they appeared on Google</p>
        <p class="work-outcome"><strong>Around 50</strong> clicks to the site</p>
        <p class="work-outcome"><strong>Enquiries</strong> coming in through the site</p>
        <div class="work-links"><a href="case-study-cs-cleaning.html">Read the full case study &rarr;</a></div>
      </div></article>
      <article class="work-card"><div class="work-body">
        <h3 class="work-client">What the numbers mean</h3>
        <div class="work-sector">Read plainly</div>
        <p class="work-brief">These are early figures for a business that started from zero, in a specific local niche. The point is not that they are large. It is that they went from nothing to something measurable, and that each new page adds more searches the business can be found for.</p>
        <div class="work-links"><a href="portfolio.html">See all client work &rarr;</a></div>
      </div></article>
    </div>
  </div>
</section>

<!-- PRICES AND ELIGIBILITY -->
<section class="section" id="prices">
  <div class="wrap">
    <h2 class="section-title">SEO prices <em>and who can have them</em></h2>
    <p class="section-intro">I am not VAT registered, so the price you see is the price you pay.</p>
    <div class="lp-plans">
      <div class="lp-plan">
        <h3>SEO setup</h3>
        <p class="lp-price">Included</p>
        <p>In every website I build, on every package.</p>
        <ul>
          <li>Page titles, descriptions and headings</li>
          <li>Behind-the-scenes details that help Google understand your site</li>
          <li>Telling Google your site is ready, through Google Search Console</li>
          <li>Google Business Profile set up or tidied</li>
          <li>Pages for your services and towns on Growth</li>
        </ul>
      </div>
      <div class="lp-plan is-pick">
        <p class="lp-plan-flag">The ongoing work</p>
        <h3>Get found on Google (SEO)</h3>
        <p class="lp-price">£150<span style="font-size:1rem;"> a month</span></p>
        <p>If I built your website, on any package. The first month is £100 on Growth and Bookings &amp; Ordering.</p>
        <ul>
          <li>Everything in &ldquo;each month&rdquo; above</li>
          <li>No minimum term</li>
          <li>Cancel at any time, with 2 weeks&rsquo; notice before your next payment</li>
          <li>Cancel later than that and the next month is your last: you pay for it and get the full month</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>Google Business Profile</h3>
        <p class="lp-price">£149<span style="font-size:1rem;"> one-off</span></p>
        <p>On its own, without a website package.</p>
        <ul>
          <li>Profile set up or cleaned up</li>
          <li>Categories, services and service areas chosen for how people search</li>
          <li>Opening hours, photos and details made consistent</li>
        </ul>
      </div>
    </div>
    <p class="lp-small"><strong>Existing website I did not build?</strong> The audit is free. I will tell you plainly whether the site can be worked with; if it can, it is £199 a month, with up to 1 hour of changes a month included, a 3-month first term, then 30 days&rsquo; notice. <a href="pricing.html#seo">Full terms</a>.</p>
  </div>
</section>

<!-- FAQ -->
<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-layout">
      <div class="faq-left">
        <h2 class="faq-title">Questions about<br><em>SEO with me</em></h2>
        <p class="faq-subtitle">Something else on your mind? Ask in the enquiry form and I&rsquo;ll reply personally.</p>
        <a href="#enquire" class="faq-contact-cta">Ask me a question &rarr;</a>
      </div>
      <div class="faq-list">
${SEO_FAQS.map((f, i) => `        <div class="faq-item">
          <button class="faq-btn" aria-expanded="false" aria-controls="faq-${i}">
            <span class="faq-question">${f.q}</span>
            <span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg></span>
          </button>
          <div class="faq-body" id="faq-${i}"><div class="faq-body-inner">
            <p class="faq-answer">${f.a}</p>
          </div></div>
        </div>`).join('\n')}
      </div>
    </div>
  </div>
</section>

<!-- RELATED -->
<section class="lp-related">
  <div class="wrap">
    <div class="lp-related-grid">
      <div>
        <h2>Related services</h2>
        <ul>
          <li><a href="services.html">All services</a><span>Website design, SEO, Google Business Profile and hosting</span></li>
          <li><a href="pricing.html">Website design packages and prices</a><span>Starter, Growth and Bookings &amp; Ordering</span></li>
          <li><a href="web-design-for-trades.html">Websites for trades and construction</a><span>Builders, electricians, plumbers and other trades</span></li>
        </ul>
      </div>
      <div>
        <h2>SEO by area</h2>
        <ul>
          <li><a href="web-design-byfleet.html">SEO in Byfleet &amp; West Byfleet</a><span>Local SEO first, plus web design</span></li>
          <li><a href="seo-epsom.html">SEO in Epsom</a><span>Where I am based</span></li>
          <li><a href="seo-wimbledon.html">SEO in Wimbledon</a><span>Wimbledon and the rest of Merton</span></li>
          <li><a href="/#areas">Every area I cover</a><span>The full list, across Surrey and South West London</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-banner">
  <h2>Tell me about<br><em>your business and your area.</em></h2>
  <p>Free audit for existing sites &middot; Prices published &middot; One person doing the work</p>
  <a href="#enquire" class="btn-cta">Get a free quote</a>
</section>

</main>

${footerBlock()}
</body>
</html>
`;
}

/* SEO area pages (seo-<slug>.html), from seo-area-content.mjs. They sit under
   the SEO hub and link across to the matching web-design page. */
function seoAreaPage(a) {
  const url = `${BASE}/seo-${a.slug}.html`;
  const faqs = a.faqs.map(f => (f.a === 'SHARED_TIME' ? { ...f, a: SEO_TIME_ANSWER } : f));
  const others = SEO_LINKS.slice(1).filter(([h]) => h !== `seo-${a.slug}.html`);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: 'Local SEO services', item: `${BASE}/seo-services.html` },
          { '@type': 'ListItem', position: 3, name: `SEO in ${a.town}`, item: url },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: plain(a.title),
        description: plain(a.description),
        inLanguage: 'en-GB',
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        publisher: { '@id': `${BASE}/#business` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `Local SEO services in ${a.town}`,
        serviceType: 'Search engine optimisation',
        description: plain(a.schemaDescription),
        url,
        areaServed: { '@type': 'Place', name: `${a.town}, ${a.region}` },
        provider: { '@id': `${BASE}/#business` },
        offers: [
          { '@type': 'Offer', name: `${SEO_NAME}, website built by MartKam Digital`, price: '150', priceCurrency: 'GBP', description: 'Monthly. First month £100 on Growth and Bookings and Ordering. No minimum term.' },
          { '@type': 'Offer', name: `${SEO_NAME}, website built elsewhere`, price: '199', priceCurrency: 'GBP', description: 'Monthly, after a free audit. 3-month first term, then 30 days’ notice.' },
          { '@type': 'Offer', name: 'SEO audit for an existing website', price: '0', priceCurrency: 'GBP' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
      },
    ],
  };

  const included = [
    ['Finding out what customers type into Google', `The searches your customers actually use, ${a.searchExamples}.`],
    ['Pages for your services and towns', 'Written for those searches, one page per service or area worth winning, not one page with a list of place names.'],
    ['Google Business Profile', 'Set up properly, with the right categories and service areas, then kept active with posts and help with reviews.'],
    ['Local listings and links', 'One local directory listing, or one request to a relevant local website to link to yours, each month.'],
    ['Checking for problems', 'Slow pages, broken links and anything stopping Google from adding your pages, found and fixed every month.'],
    ['A plain-English report', 'How many people found you, the enquiries that came in, and what happens next, every month.'],
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">

<title>${a.title}</title>
<meta name="description" content="${a.description}">
<meta name="robots" content="index, follow">
<meta name="geo.region" content="${a.geoRegion}">
<meta name="geo.placename" content="${a.town}, ${a.region}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${a.h1} | MartKam Digital">
<meta property="og:description" content="${a.ogDescription}">
<meta property="og:image" content="${BASE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}/img/og-image-2026.jpg">

<link rel="preload" href="fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/jakarta-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/inter-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css?v=20261229a">
<link rel="stylesheet" href="css/site.css?v=20261229a">
</head>
<body class="lp">

${navBlock('seo')}
<main id="main">

<!-- HERO -->
<section class="hero">
  <div class="hero-grid">
    <div class="hero-intro">
      <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="seo-services.html">Local SEO services</a><span aria-hidden="true">&rsaquo;</span>SEO in ${a.town}</p>
      <h1>${a.h1}</h1>
      <p class="lp-benefit">${a.benefit}</p>
      <p class="hero-lede">${a.heroCopy}</p>
${heroCtas}
      <div class="hero-trust">
        <div class="hero-by">
          <img decoding="async" width="240" height="240" src="img/martin-face-240.webp" alt="Martin Kaminski, founder of MartKam Digital" class="hero-by-photo">
          <span class="hero-by-text">
            <span class="hero-by-name">Martin Kaminski</span>
            <span class="hero-by-role">${a.role}</span>
          </span>
        </div>
        <p class="hero-proof">${a.heroProof} <a href="${a.heroProofLink.href}">${a.heroProofLink.label}</a></p>
        <div class="hero-links">
          <a href="#prices">SEO prices</a>
          <a href="#monthly">What happens each month</a>
        </div>
      </div>
    </div>

${enquiryCard(`seo_${a.slug}_hero`, `New SEO enquiry from the ${a.town} SEO page`, `SEO page: ${a.town}`)}
  </div>
</section>

<!-- LOCAL INTRODUCTION -->
<section class="section" id="local">
  <div class="wrap">
    <h2 class="section-title">${a.introHeading}</h2>
    <div class="lp-intro-grid">
      <div class="lp-prose">
${a.intro.map(p => `        <p>${p}</p>`).join('\n')}
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>Who I usually work with</h3>
          <ul>
${a.whoFor.map(w => `            <li>${w}</li>`).join('\n')}
          </ul>
        </div>
        <div class="lp-note">
          <h3>Areas I cover around ${a.town}</h3>
          <p>${a.areas}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- WHAT IS INCLUDED -->
<section class="section lp-inc" id="included">
  <div class="wrap">
    <h2 class="section-title">What local SEO <em>includes</em></h2>
    <div class="lp-cols3">
${included.map(([h, p]) => `      <div class="lp-box"><h3>${h}</h3><p>${p}</p></div>`).join('\n')}
    </div>
  </div>
</section>

<!-- EACH MONTH -->
<section class="section" id="monthly">
  <div class="wrap">
    <h2 class="section-title">How the monthly work <em>runs</em></h2>
    <p class="section-intro">Month one is research, checks and one existing page improved. From month two, there is one new page each month, or an existing page improved. ${SEO_MONTHLY} If a month passes without that work, that month is free.</p>
  </div>
</section>

<!-- RESULTS -->
<section class="work" id="results">
  <div class="wrap">
    <div class="work-head">
      <h2>${a.resultsHeading}</h2>
${a.resultsIntro.map(p => `      <p>${p}</p>`).join('\n')}
    </div>
    <div class="work-grid${a.projects.length === 1 ? ' work-grid--single' : ''}">
${a.projects.map(k => projectCard(k)).join('\n')}
    </div>
  </div>
</section>

<!-- PRICES -->
<section class="section" id="prices">
  <div class="wrap">
    <h2 class="section-title">SEO prices <em>for ${a.town} businesses</em></h2>
    <p class="section-intro">The same prices wherever you are. I am not VAT registered, so the price you see is the price you pay.</p>
    <div class="lp-plans">
      <div class="lp-plan is-pick">
        <p class="lp-plan-flag">The ongoing work</p>
        <h3>Get found on Google (SEO)</h3>
        <p class="lp-price">£150<span style="font-size:1rem;"> a month</span></p>
        <p>${SEO_TERMS}</p>
        <ul>
          <li>One new or improved page a month</li>
          <li>Checks for problems and Google Business Profile posts</li>
          <li>One local listing or link request a month</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>SEO setup</h3>
        <p class="lp-price">Included</p>
        <p>In every website I build, on every package.</p>
        <ul>
          <li>Page titles, descriptions and headings</li>
          <li>Behind-the-scenes details that help Google understand your site</li>
          <li>Telling Google your site is ready, through Google Search Console</li>
          <li>Google Business Profile set up or tidied</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>SEO audit</h3>
        <p class="lp-price">Free</p>
        <p>For a website I did not build.</p>
        <ul>
          <li>A plain answer on whether the site can be worked with</li>
          <li>What is holding it back, in writing</li>
          <li>No obligation to start monthly SEO</li>
        </ul>
      </div>
    </div>
    <p class="lp-small"><a href="pricing.html#seo">Full SEO terms</a> &middot; <a href="seo-services.html">Everything about my SEO services</a>.</p>
  </div>
</section>

<!-- FAQ -->
<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-layout">
      <div class="faq-left">
        <h2 class="faq-title">Questions about<br><em>SEO in ${a.town}</em></h2>
        <p class="faq-subtitle">Something else on your mind? Ask in the enquiry form and I&rsquo;ll reply personally.</p>
        <a href="#enquire" class="faq-contact-cta">Ask me a question &rarr;</a>
      </div>
      <div class="faq-list">
${faqs.map((f, i) => `        <div class="faq-item">
          <button class="faq-btn" aria-expanded="false" aria-controls="faq-${i}">
            <span class="faq-question">${f.q}</span>
            <span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg></span>
          </button>
          <div class="faq-body" id="faq-${i}"><div class="faq-body-inner">
            <p class="faq-answer">${f.a}</p>
          </div></div>
        </div>`).join('\n')}
      </div>
    </div>
  </div>
</section>

<!-- RELATED -->
<section class="lp-related">
  <div class="wrap">
    <div class="lp-related-grid">
      <div>
        <h2>Related services</h2>
        <ul>
          <li><a href="seo-services.html">Local SEO services</a><span>The full picture: what is included, the monthly work and prices</span></li>
          <li><a href="${a.webDesignPage.href}">${a.webDesignPage.label}</a><span>${a.webDesignPage.note}</span></li>
          <li><a href="/">Web design in Epsom</a><span>Websites with the SEO setup built in</span></li>
          <li><a href="case-study-cs-cleaning.html">C&amp;S Cleaning Services case study</a><span>The first three months after launch, with the numbers</span></li>
        </ul>
      </div>
      <div>
        <h2>SEO in other areas</h2>
        <ul>
${others.map(([h, l]) => `          <li><a href="${h}">${l}</a></li>`).join('\n')}
          <li><a href="/#areas">Every area I cover</a><span>The full list, across Surrey and South West London</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-banner">
  <h2>Tell me about<br><em>your ${a.town} business.</em></h2>
  <p>Free audit for existing sites &middot; Prices published &middot; One person doing the work</p>
  <a href="#enquire" class="btn-cta">Get a free quote</a>
</section>

</main>

${footerBlock()}
</body>
</html>
`;
}

let written = 0;
for (const a of SEO_AREAS) {
  const file = path.join(ROOT, `seo-${a.slug}.html`);
  fs.writeFileSync(file, seoAreaPage(a), 'utf8');
  console.log(`  seo-${a.slug}.html  ${(fs.statSync(file).size / 1024).toFixed(1)}KB`);
}
{
  const file = path.join(ROOT, 'seo-services.html');
  fs.writeFileSync(file, seoPage(), 'utf8');
  console.log(`  seo-services.html  ${(fs.statSync(file).size / 1024).toFixed(1)}KB`);
}
{
  const file = path.join(ROOT, 'portfolio.html');
  fs.writeFileSync(file, portfolioPage(), 'utf8');
  console.log(`  portfolio.html  ${(fs.statSync(file).size / 1024).toFixed(1)}KB`);
}
for (const t of TOWNS) {
  const file = path.join(ROOT, `web-design-${t.slug}.html`);
  fs.writeFileSync(file, page(t), 'utf8');
  console.log(`  web-design-${t.slug}.html  ${(fs.statSync(file).size / 1024).toFixed(1)}KB`);
  written++;
}
console.log(`\n${written} location pages written.`);
