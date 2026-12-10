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

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://www.martkamdigital.com';

/* Every area page that exists, with the label it is linked by. Related-area
   links only ever point at these, so no link lands on an unrelated page. */
const AREA_PAGES = {
  // Not "Web design in Epsom": that wording belongs to the homepage, which
  // ranks for it (Search Console, 2026-10-29). See location-content.mjs.
  epsom: 'Epsom case studies & prices',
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
  pricing: { href: 'pricing.html', label: 'Packages and prices', note: 'Everything in each package, the Care Plan and the SEO Retainer' },
  seo: { href: 'seo-services.html', label: 'Local SEO services', note: 'Keyword research, monthly pages and plain-English reporting' },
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
    outcome: 'First three months after launch: <strong>over 5,000 search impressions</strong> and <strong>around 50 clicks</strong>, and the site is generating enquiries.',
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
    links: [{ href: 'https://www.stpaulscleaningservices.co.uk/', label: 'Visit the live site', ext: true }],
  },
  modernus: {
    name: 'Modernus Decoration Projects',
    sector: 'Painting &amp; decorating',
    where: 'Registered in Cheam, working across Central and South West London',
    img: 'work-modernus',
    alt: 'Home page of the Modernus Decoration Projects website',
    brief: 'A decorating firm running entirely on word of mouth. The brief was an online presence that matched the standard of the finished work.',
    quote: '&ldquo;We relied on word of mouth for years but never had a proper online presence. MartKam built us a website and got us ranking on Google. Within weeks we were getting enquiries from customers we&rsquo;d never have reached before.&rdquo;',
    attrib: 'Kamil &middot; Director',
    links: [{ href: 'https://modernusdecorationprojects.co.uk/', label: 'Visit the live site', ext: true }],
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
  talkingtv: {
    name: 'Talking TV',
    sector: 'Film &amp; television reviews',
    where: 'An online review site, read anywhere',
    img: 'work-talkingtv',
    alt: 'Home page of the Talking TV website',
    brief: 'Luiza&rsquo;s review site for new films and TV series. The brief was a bold, cinema-style design that makes reviews easy to publish and easy to browse, with films and TV series kept separate and a newsletter so readers hear when a new review goes up.',
    links: [{ href: 'https://talkingtv.co.uk/', label: 'Visit the live site', ext: true }],
  },
};

/* 40% offer on all three packages, first 5 bookings only. Update this as
   bookings come in, along with the "places left" figure on pricing.html and
   index.html. When it reaches 0, take the offer off and restore £499 / £999 / £1,995. */
const OFFER_PLACES_LEFT = 5;

/* Shared FAQs, answered from pricing.html. Town FAQs come first. */
const SHARED_FAQS = [
  {
    q: 'How much does a website cost?',
    a: 'Three packages, all published. <strong>£299</strong> for Starter (usually £499), a proven template styled to your brand. <strong>£599</strong> for Growth (usually £999), a custom design with location and service pages. <strong>£1,197</strong> for Bookings &amp; Ordering (usually £1,995), which adds bookings or payments. All three are 40% off for the first 5 bookings, and any package can be paid in six interest-free monthly payments. Ongoing SEO is optional and separate, at £199 a month. I am not VAT registered, so the price you see is the price you pay. <a href="pricing.html">See the full pricing</a>.',
  },
  {
    q: 'I already have a website. Can you redesign it?',
    a: 'Yes. A redesign is priced on the same three packages as a new site, because the work is the same: new design, new copy and the SEO groundwork. If some of your current pages already bring in visits, tell me on the first call and I will plan the new site so they are not lost.',
  },
  {
    q: 'Who hosts the site, and what does it cost after launch?',
    a: 'I do, on the Care Plan: £20 a month or £200 a year for hosting, SSL, daily backups, one business email inbox, software and security updates, and up to 30 minutes of content edits a month. It is free for the first 12 months with Growth and Bookings &amp; Ordering, and required for the first year with Starter. After the first year you can renew or move elsewhere. Your domain is registered in your name and billed at cost, usually £12 to £15 a year.',
  },
  {
    q: 'What do I need to prepare?',
    a: 'Very little. I write the copy from one 30-minute call: you talk about the business, I write the pages. Send your photos and any logins I need around that call. Professional photos are included on Growth and Bookings &amp; Ordering: one session at your business within 15 miles of Epsom, up to 20 edited photos. On Starter, send your own or I can use quality stock at no extra cost.',
  },
  {
    q: 'How long does it take?',
    a: 'Two to three weeks on Starter, three to four on Growth, four to six on Bookings &amp; Ordering. The site will be live within 30 days of the clock starting (45 on Bookings &amp; Ordering), or you do not pay the balance until it is. The clock starts once I have your deposit, the content call is done and I have your photos and logins, and it pauses while I am waiting on you.',
  },
  {
    q: 'What support do I get after launch?',
    a: 'Updates go through me, so you never need to learn any software, and I reply within one working day. You get a walkthrough call at handover and Search Console in your name. The Care Plan covers up to 30 minutes of edits a month, such as prices, opening hours or new photos. The optional SEO Retainer adds up to 1 hour of changes a month, plus a new or improved page. Beyond that, changes are £45 an hour.',
  },
];

const PROCESS = [
  ['Call', '20 minutes, no charge, with me rather than a salesperson. What the business does, who you want calling you, what is working now.'],
  ['Proposal', 'A fixed price and a fixed scope, in writing.'],
  ['Deposit', '50% books your build slot and is non-refundable. The balance is due on launch.'],
  ['Content call', '30 minutes on the phone. You talk about the business, I write the site. Send photos and any logins at this point.'],
  ['Build and review', 'A first draft, then the revision rounds included in your package.'],
  ['Launch and handover', 'The site goes live, Search Console is transferred to your name, and we do a walkthrough call.'],
];

const stripTags = s => String(s).replace(/<[^>]*>/g, '');
const decode = s => String(s)
  .replace(/&amp;/g, '&').replace(/&rsquo;/g, '’').replace(/&ldquo;/g, '“')
  .replace(/&rdquo;/g, '”').replace(/&middot;/g, '·');
const plain = s => decode(stripTags(s));

/* level: the card title's heading level. 3 under a section heading; 2 on the
   portfolio page, where the cards sit directly under the h1. */
const projectCard = (key, level = 3) => {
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
          <p class="work-brief">${p.brief}</p>
${p.outcome ? `          <p class="work-outcome">${p.outcome}</p>\n` : ''}${p.quote ? `          <blockquote class="work-quote">${p.quote}</blockquote>\n          <p class="work-attrib">${p.attrib}</p>\n` : ''}          <div class="work-links">
${p.links.map(l => `            <a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${l.label}${l.ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : ''} &rarr;</a>`).join('\n')}
          </div>
        </div>
      </article>`;
};

const tierDesign = `      <div class="lp-inc-card">
        <h3>Web design</h3>
        <p>Every package includes the design, build, launch, the words on the page and the SEO groundwork. What changes is how much is designed from scratch and what the site has to do.</p>
        <div class="lp-tier">
          <h4>Starter <span>&middot; £299, usually £499 &middot; template</span></h4>
          <p>A proven template styled to your brand: the layout is pre-set, and the colours, type, images and words are yours. Up to 5 pages, live in 2 to 3 weeks.</p>
        </div>
        <div class="lp-tier">
          <h4>Growth <span>&middot; £599, usually £999 &middot; custom design</span></h4>
          <p>Designed around your business rather than templated. Up to 10 pages, including location and service pages aimed at the searches your customers make. Live in 3 to 4 weeks.</p>
        </div>
        <div class="lp-tier">
          <h4>Bookings &amp; Ordering <span>&middot; £1,197, usually £1,995 &middot; custom design</span></h4>
          <p>Everything in Growth, plus a booking system or ordering, and Stripe payments. Live in 4 to 6 weeks.</p>
        </div>
      </div>`;

const tierSeo = `      <div class="lp-inc-card">
        <h3>Local SEO</h3>
        <p>Two separate things, priced separately so you can see what you are paying for.</p>
        <div class="lp-tier">
          <h4>SEO setup <span>&middot; included in every build</span></h4>
          <p>Page titles, meta descriptions, heading structure, schema markup, and a sitemap submitted to Google Search Console, with ownership transferred to you. Your Google Business Profile set up or cleaned up. Growth adds keyword research before a word is written.</p>
        </div>
        <div class="lp-tier">
          <h4>SEO Retainer <span>&middot; £199 a month, ongoing</span></h4>
          <p>After launch: a monthly review of your search data, one new page or a rewrite of an existing one, a technical pass, Google Business Profile posts and review management, and a plain-English report. Up to 1 hour of site changes a month is included too. It is optional: start it at launch, later, or not at all. Available with Growth and Bookings &amp; Ordering, or on a site I did not build after a free audit. <a href="seo-services.html">More about my SEO services</a>.</p>
        </div>
        <div class="lp-tier">
          <h4>What I promise, and what I do not</h4>
          <p>I do not promise rankings, or a position by a date. I promise the monthly work, and if a month passes without it, that month is free.</p>
        </div>
      </div>`;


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
const SEO_MOB = `    <a href="seo-services.html" class="mob-item">SEO</a>
    <div class="mob-sub">
${SEO_LINKS.slice(1).map(([h, l]) => `      <a href="${h}" class="mob-item mob-sub-item">${l.replace('SEO in ', '')}</a>`).join('\n')}
    </div>`;
const SEO_FOOTER_COL = (tag = 'h3') => `    <div class="footer-col">
      <${tag}>SEO Services</${tag}>
      <ul>
${SEO_LINKS.map(([h, l]) => `        <li><a href="${h}">${l}</a></li>`).join('\n')}
        <li><a href="pricing.html#seo-retainer">SEO prices</a></li>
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
    <a href="/#contact" class="tl-item">Contact</a>
  </div>
  <a href="#enquire" class="nav-cta">Let's Talk</a>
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
    <a href="/#contact" class="mob-item">Contact</a>
    <a href="#enquire" class="mob-cta">Let's Talk</a>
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
        <li><a href="web-design-for-cleaning-companies.html">Cleaning companies</a></li>
        <li><a href="web-design-for-ecommerce.html">Bookings &amp; ordering</a></li>
        <li><a href="seo-services.html">Local SEO services</a></li>
        <li><a href="portfolio.html">Client portfolio</a></li>
        <li><a href="case-study-cs-cleaning.html">C&amp;S Cleaning case study</a></li>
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
document.querySelectorAll('.mob-item, .mob-cta').forEach(item => item.addEventListener('click', () => setMenu(false)));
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

/* The short enquiry form: identical everywhere; form_source says where it was sent from. */
const enquiryCard = (formId, subject, source) => `    <div class="hf-card" id="enquire">
      <h2 id="hf-title">Tell me about your project</h2>
      <p class="hf-desc" id="hf-desc">Need a new website or help getting found on Google? Send me a few details and I&rsquo;ll reply personally with the next steps.</p>
      <form id="heroForm" class="js-enquiry" data-form-id="${formId}" action="https://formspree.io/f/meepbpqw" method="POST" aria-labelledby="hf-title" aria-describedby="hf-desc">
        <input type="hidden" name="_subject" value="${subject}">
        <input type="hidden" name="form_source" value="${source}">
        <div class="hf-hp" aria-hidden="true">
          <label for="hf-gotcha">Leave this field empty</label>
          <input type="text" name="_gotcha" id="hf-gotcha" tabindex="-1" autocomplete="off">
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
          <label for="hf-service">What do you need help with?</label>
          <select name="service" id="hf-service" required aria-describedby="hf-service-error">
            <option value="" disabled selected>Please choose&hellip;</option>
            <option>New website</option>
            <option>Website redesign</option>
            <option>SEO / Google visibility</option>
            <option>Not sure yet</option>
          </select>
          <p class="hf-error" id="hf-service-error" hidden></p>
        </div>
        <div class="hf-field">
          <label for="hf-message">Tell me a little about your project <span class="hf-opt">(optional)</span></label>
          <textarea name="message" id="hf-message" rows="2" maxlength="2000"></textarea>
        </div>
        <button type="submit" class="hf-submit">Send my enquiry</button>
        <p class="hf-reassure">No obligation. Your message comes directly to Martin.</p>
        <p class="hf-privacy">How I use your details: <a href="privacy-policy.html">Privacy Policy</a></p>
      </form>
      <p class="hf-success" id="hf-success" tabindex="-1" hidden>Thanks, your enquiry has been sent. I&rsquo;ll reply personally to the email address you provided.</p>
    </div>`;

function page(t) {
  const url = `${BASE}/web-design-${t.slug}.html`;
  const place = t.placeName || t.town;
  const faqs = [...t.faqs, ...SHARED_FAQS];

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
          { '@type': 'Offer', name: 'Starter Site', price: '299', priceCurrency: 'GBP' },
          { '@type': 'Offer', name: 'Growth Site', price: '599', priceCurrency: 'GBP' },
          { '@type': 'Offer', name: 'Bookings & Ordering Site', price: '1197', priceCurrency: 'GBP' },
        ],
      },
    ],
  };

  const incCards = t.focus === 'seo' ? [tierSeo, tierDesign] : [tierDesign, tierSeo];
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

<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dmsans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-italic-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/dmsans-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css">
<link rel="stylesheet" href="css/site.css">
</head>
<body class="lp">

${navBlock(t.focus === 'seo' ? 'seo' : '')}
<main id="main">

<!-- HERO: copy left, enquiry form right; stacked on phones -->
<section class="hero">
  <div class="hero-grid">
    <div class="hero-intro">
      <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="/#areas">Areas I cover</a><span aria-hidden="true">&rsaquo;</span>${t.crumb}</p>
      <h1>${t.h1}</h1>
      <p class="lp-benefit">${t.benefit}</p>
      <p class="hero-lede">${t.heroCopy}</p>
      <a href="#enquire" class="btn-hero-primary hero-jump">Enquire about your project</a>
      <div class="hero-trust">
        <div class="hero-by">
          <img decoding="async" width="240" height="240" src="img/martin-face-240.webp" alt="Martin Kaminski, founder of MartKam Digital" class="hero-by-photo">
          <span class="hero-by-text">
            <span class="hero-by-name">Martin Kaminski</span>
            <span class="hero-by-role">${t.role}</span>
          </span>
        </div>
        <p class="hero-proof">C&amp;S Cleaning Services, a communal cleaning contractor based in Sutton, went from no Google presence to over 5,000 search impressions and around 50 clicks within three months, and the site is generating enquiries. <a href="case-study-cs-cleaning.html">Read the case study</a></p>
        <div class="hero-links">
          <a href="pricing.html">See packages &amp; prices</a>
          <a href="#work">View my work</a>
        </div>
      </div>
    </div>

${enquiryCard('location_hero', `New enquiry from the ${plain(place)} page`, `Location page: ${plain(place)}`)}
  </div>
</section>

<!-- REAL WORK -->
<section class="work" id="work">
  <div class="wrap">
    <div class="work-head">
      <h2>Real sites, <em>for real businesses.</em></h2>
      <p>Three of the businesses I build and run websites for. Each card says where the client is actually based, so you can see exactly what the evidence covers.</p>
    </div>
    <div class="work-grid">
${t.projects.map(k => projectCard(k)).join('\n')}
    </div>
  </div>
</section>

<!-- LOCAL INTRODUCTION -->
<section class="section" id="local">
  <div class="wrap">
    <h2 class="section-title">${t.introHeading}</h2>
    <div class="lp-intro-grid">
      <div class="lp-prose">
${t.intro.map(p => `        <p>${p}</p>`).join('\n')}
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>Who I usually build for</h3>
          <ul>
${t.whoFor.map(w => `            <li>${w}</li>`).join('\n')}
          </ul>
        </div>
        <div class="lp-note">
          <h3>Meeting and working together</h3>
          <p>${t.meeting}</p>
        </div>
${t.structure ? `        <div class="lp-note">
          <h3>${t.structure.title}</h3>
          <ul>
${t.structure.items.map(i => `            <li>${i}</li>`).join('\n')}
          </ul>
        </div>
` : ''}      </div>
    </div>
  </div>
</section>

<!-- WHAT IS INCLUDED -->
<section class="section lp-inc" id="included">
  <div class="wrap">
    <h2 class="section-title">${t.includedHeading || (t.focus === 'seo' ? 'Local SEO, <em>and the website behind it</em>' : 'Website design, <em>with the SEO groundwork built in</em>')}</h2>
    <div class="lp-inc-grid">
${incCards.join('\n')}
    </div>
  </div>
</section>

${t.seoSection ? `<!-- LOCAL SEO (only on towns that set seoSection) -->
<section class="section" id="local-seo">
  <div class="wrap">
    <h2 class="section-title">${t.seoSection.heading}</h2>
    <div class="lp-intro-grid">
      <div class="lp-prose">
${t.seoSection.paragraphs.map(p => `        <p>${p}</p>`).join('\n')}
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>${t.seoSection.asideTitle}</h3>
          <ul>
${t.seoSection.aside.map(i => `            <li>${i}</li>`).join('\n')}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

` : ''}<!-- PRICES -->
<section class="section" id="prices">
  <div class="wrap">
    <h2 class="section-title">Three packages, <em>prices published</em></h2>
    <p class="section-intro">The same prices for every town I work in. Copywriting and the SEO groundwork are included in all three, and any package can be paid in six interest-free monthly payments.</p>
    <div class="offer-bar">
      <p class="offer-bar-tag">Limited offer</p>
      <p class="offer-bar-text"><strong>40% off every package, for the first 5 bookings only.</strong> Once the places are gone, the prices go back up.</p>
      <p class="offer-bar-places"><strong>${OFFER_PLACES_LEFT}</strong>places left</p>
      <a href="#enquire" class="offer-bar-cta">Claim your place</a>
    </div>
    <div class="lp-plans">
      <div class="lp-plan">
        <h3>Starter Site</h3>
        <p class="lp-price"><span class="price-was"><span class="visually-hidden">Usually </span>£499</span>£299<span class="price-save">40% off</span></p>
        <p class="price-monthly">or <strong>£49.83 a month</strong> for 6 months, interest-free</p>
        <p>For new businesses that need somewhere credible to send people.</p>
        <ul>
          <li>Template, styled to your brand</li>
          <li>Up to 5 pages, copy written for you</li>
          <li>Basic SEO setup</li>
          <li>Care Plan required for the first year</li>
          <li>Live in 2 to 3 weeks</li>
        </ul>
      </div>
      <div class="lp-plan is-pick">
        <p class="lp-plan-flag">Most businesses want this one</p>
        <h3>Growth Site</h3>
        <p class="lp-price"><span class="price-was"><span class="visually-hidden">Usually </span>£999</span>£599<span class="price-save">40% off</span></p>
        <p class="price-monthly">or <strong>£99.83 a month</strong> for 6 months, interest-free</p>
        <p>For established businesses who want the phone to ring.</p>
        <ul>
          <li>Custom design</li>
          <li>Up to 10 pages, including location and service pages</li>
          <li>Full SEO setup and keyword research</li>
          <li>One photo session, up to 20 edited photos</li>
          <li>Care Plan free for 12 months</li>
          <li>Live in 3 to 4 weeks</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>Bookings &amp; Ordering Site</h3>
        <p class="lp-price"><span class="price-was"><span class="visually-hidden">Usually </span>£1,995</span>£1,197<span class="price-save">40% off</span></p>
        <p class="price-monthly">or <strong>£199.50 a month</strong> for 6 months, interest-free</p>
        <p>For businesses taking orders, bookings or payments online.</p>
        <ul>
          <li>Custom design, plus booking or ordering system</li>
          <li>Stripe payments</li>
          <li>One photo session, up to 20 edited photos</li>
          <li>Advanced SEO setup and a free post-launch review</li>
          <li>Care Plan free for 12 months</li>
          <li>Live in 4 to 6 weeks</li>
        </ul>
      </div>
    </div>
    <p class="lp-small"><strong>After launch:</strong> the Care Plan is £20 a month or £200 a year for hosting, SSL, daily backups, updates and 30 minutes of edits a month. Ongoing SEO is optional: the SEO Retainer is £199 a month, with a 3-month first term, then 30 days&rsquo; notice. I am not VAT registered. <a href="pricing.html">See everything in each package</a>.</p>
  </div>
</section>

<!-- HOW RESULTS ARE MEASURED -->
<section class="section lp-inc" id="results">
  <div class="wrap">
    <h2 class="section-title">How you will know <em>it is working</em></h2>
    <p class="section-intro">You should be able to see whether the site is doing its job without taking my word for it.</p>
    <div class="lp-cols3">
      <div class="lp-box">
        <h3>Search Console, in your name</h3>
        <p>Google Search Console shows which searches your site appears for, how often, and how many people click. I set it up and transfer ownership to you at handover, so the data is yours.</p>
      </div>
      <div class="lp-box">
        <h3>Enquiries you can count</h3>
        <p>Form enquiries arrive in your inbox, and each one says which page it was sent from. Keeping a note of calls and messages as well lets us compare months honestly.</p>
      </div>
      <div class="lp-box">
        <h3>A report you can read</h3>
        <p>On the SEO Retainer you get a plain-English report every month showing clicks, enquiries and what changes next. The Care Plan includes a quarterly performance summary.</p>
      </div>
    </div>
  </div>
</section>

<!-- PROCESS -->
<section class="section" id="process">
  <div class="wrap">
    <h2 class="section-title">From first call <em>to launch</em></h2>
    <ol class="lp-steps">
${PROCESS.map(([h, p]) => `      <li><h3>${h}</h3><p>${p}</p></li>`).join('\n')}
    </ol>
  </div>
</section>

<!-- FAQ -->
<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-layout">
      <div class="faq-left">
        <h2 class="faq-title">Questions about<br><em>working with me</em></h2>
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

<!-- RELATED PAGES -->
<section class="lp-related">
  <div class="wrap">
    <div class="lp-related-grid">
      <div>
        <h2>Related services</h2>
        <ul>
${t.relatedServices.map(k => SERVICE_LINKS[k]).map(l => `          <li><a href="${l.href}">${l.label}</a><span>${l.note}</span></li>`).join('\n')}
        </ul>
      </div>
      <div>
        <h2>Nearby areas</h2>
        <ul>
${areaLinks.map(s => `          <li><a href="web-design-${s}.html">${AREA_PAGES[s].replace(/&(?!amp;)/g, '&amp;')}</a><span>${AREA_NOTES[s]}</span></li>`).join('\n')}
          <li><a href="/#areas">Every area I cover</a><span>The full list, across Surrey and South West London</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-banner">
  <h2>Tell me about your<br><em>${plain(place).replace(/&/g, '&amp;')} project.</em></h2>
  <p>Prices published &middot; Copy written for you &middot; One person doing the work</p>
  <a href="#enquire" class="btn-cta">Go to the enquiry form</a>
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

<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dmsans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-italic-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/dmsans-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css">
<link rel="stylesheet" href="css/site.css">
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
        <p>Tell me a little about your business and what you need. I&rsquo;ll reply personally, usually the same day, with the next steps and which package fits.</p>
        <p>Prices are published up front: <strong>£299</strong>, <strong>£599</strong> or <strong>£1,197</strong> (all three are 40% off for the first 5 bookings), with the copy written for you and the SEO groundwork included. <a href="pricing.html">See what each package includes</a>.</p>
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
   pricing.html: the SEO Retainer (£199/month), the SEO setup in every build,
   standalone Google Business Profile (£149 one-off), and SEO for sites I did
   not build (free audit first). */
/* Shared by the SEO hub and the seo-<town> pages, so the answer cannot drift. */
const SEO_TIME_ANSWER = 'Early movement, such as new searches your site starts appearing for, often shows within weeks. Results that bring in steady enquiries usually take 3 to 6 months, depending on your competition and how much there is to build. As one real example, C&amp;S Cleaning Services, a new site with no history, went from no Google presence to over 5,000 search impressions and around 50 clicks within three months, and the site is generating enquiries. I do not promise a ranking by a date.';

const SEO_FAQS = [
  {
    q: 'Do you guarantee rankings?',
    a: 'No, and nobody honest can. Rankings depend on your competitors, your area, your reviews and changes Google makes without warning. What I promise is the monthly work: if a month passes without it, that month is free.',
  },
  {
    q: 'How much does local SEO cost in Surrey?',
    a: 'The SEO Retainer is <strong>£199 a month</strong>, the same wherever you are in Surrey or South West London. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. The SEO setup is included in every website I build, a standalone Google Business Profile setup is £149 one-off, and an audit of a site I did not build is free. I am not VAT registered, so the price you see is the price you pay. <a href="pricing.html#seo-retainer">Full SEO Retainer terms</a>.',
  },
  {
    q: 'How long does SEO take to work?',
    a: SEO_TIME_ANSWER,
  },
  {
    q: 'Can you do SEO on a website you did not build?',
    a: 'Yes, after a free audit. I look at the site and tell you plainly whether it can be worked with. If it can, the SEO Retainer is the same £199 a month, as long as I can make changes to the site. If it is holding you back, I will recommend a rebuild instead.',
  },
  {
    q: 'What is the difference between the SEO setup and the SEO Retainer?',
    a: 'The setup is included in every website I build: titles, descriptions, headings, schema, a sitemap, Search Console in your name and your Google Business Profile. The retainer is the ongoing monthly work after launch: research, new and improved pages, technical checks and a report.',
  },
  {
    q: 'Can I buy Google Business Profile optimisation on its own?',
    a: 'Yes. A standalone Google Business Profile setup or clean-up is £149, one-off. It is also included with every website package.',
  },
  {
    q: 'How long is the contract?',
    a: 'The first term is 3 months for any SEO work, including on a site I did not build. That is a point to review the work and the numbers together, not a deadline for results. After that it rolls monthly with 30 days&rsquo; notice.',
  },
  {
    q: 'Are changes to my site included?',
    a: 'Yes, up to 1 hour a month of changes such as text, prices, opening hours, photos and small page tweaks. Beyond that it is £45 an hour, and new pages beyond the monthly one are £195 each.',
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
        description: 'Keyword research, new and improved pages every month, technical checks, Google Business Profile management and plain-English reporting for small businesses.',
        url,
        provider: { '@id': `${BASE}/#business` },
        areaServed: [{ '@type': 'Place', name: 'Surrey' }, { '@type': 'Place', name: 'South West London' }, { '@type': 'Country', name: 'United Kingdom' }],
        offers: [
          { '@type': 'Offer', name: 'SEO Retainer', price: '199', priceCurrency: 'GBP', description: 'Monthly' },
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
    ['Search data reviewed', 'Google Search Console and Bing Webmaster Tools: which searches bring clicks, which pages sit just off page one, and where competitors are taking traffic.'],
    ['A new or improved page', 'One new page aimed at the best opportunity that review turns up, or an existing page rewritten, whichever will move faster.'],
    ['Search campaigns', 'Pages planned in runs around one goal at a time, such as a service you want more of or an area you want to be known in.'],
    ['Technical pass', 'Page speed, indexing, broken links and structured data checked and fixed.'],
    ['Google Business Profile', 'Posts and review management, so the profile stays active and matches the site.'],
    ['A report you can read', 'Clicks, enquiries and what changes next month, in plain English. Up to 1 hour of site changes a month is included too.'],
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
<meta name="description" content="Local SEO services for small businesses: keyword research, new and improved pages every month, Google Business Profile optimisation and plain-English reports. From £199 a month.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
</script>

<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="Local SEO services for small businesses | MartKam Digital">
<meta property="og:description" content="Keyword research, monthly pages and plain-English reports, from £199 a month. No ranking promises; the work is guaranteed.">
<meta property="og:image" content="${BASE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}/img/og-image-2026.jpg">

<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dmsans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-italic-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/dmsans-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css">
<link rel="stylesheet" href="css/site.css">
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
      <p class="hero-lede">I research what your customers type into Google, then build and improve the pages that answer those searches, month after month. You see exactly what was done and what it changed. Based in Epsom, working with businesses across Surrey, South West London and the rest of the UK.</p>
      <a href="#enquire" class="btn-hero-primary hero-jump">Enquire about SEO</a>
      <div class="hero-trust">
        <div class="hero-by">
          <img decoding="async" width="240" height="240" src="img/martin-face-240.webp" alt="Martin Kaminski, founder of MartKam Digital" class="hero-by-photo">
          <span class="hero-by-text">
            <span class="hero-by-name">Martin Kaminski</span>
            <span class="hero-by-role">Based in Epsom, running SEO for small businesses</span>
          </span>
        </div>
        <p class="hero-proof">C&amp;S Cleaning Services, a communal cleaning contractor based in Sutton, went from no Google presence to over 5,000 search impressions and around 50 clicks within three months, and the site is generating enquiries. <a href="case-study-cs-cleaning.html">Read the case study</a></p>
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
        <p>Local SEO is how you become one of those results. It is not a trick or a setting. It is research into what people search for, pages that answer those searches properly, a Google Business Profile that is complete and active, and the technical work that stops good pages being missed. It works in small places as well as large ones: my page on <a href="web-design-byfleet.html">SEO in Byfleet and West Byfleet</a> shows how it applies to two neighbouring villages that people search for by name.</p>
        <p><strong>I do not promise a ranking position</strong>, because nobody outside Google controls that. I promise the work, and you can check the numbers yourself in your own Search Console.</p>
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
    <p class="section-intro">On the SEO Retainer, this is the work every month, without fail. If a month passes without it, that month is free.</p>
    <div class="lp-cols3">
${monthly.map(([h, p]) => `      <div class="lp-box"><h3>${h}</h3><p>${p}</p></div>`).join('\n')}
    </div>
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
        <div class="work-sector">From Google Search Console</div>
        <p class="work-outcome"><strong>Over 5,000</strong> search impressions</p>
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
          <li>Titles, descriptions, headings and schema</li>
          <li>Sitemap submitted, Search Console in your name</li>
          <li>Google Business Profile set up or cleaned up</li>
          <li>Keyword research and location pages on Growth</li>
        </ul>
      </div>
      <div class="lp-plan is-pick">
        <p class="lp-plan-flag">The ongoing work</p>
        <h3>SEO Retainer</h3>
        <p class="lp-price">£199<span style="font-size:1rem;"> a month</span></p>
        <p>With a Growth or Bookings &amp; Ordering site I built, or on your existing site after a free audit.</p>
        <ul>
          <li>Everything in &ldquo;each month&rdquo; above</li>
          <li>Up to 1 hour of site changes a month</li>
          <li>3-month first term, as a review point</li>
          <li>Then rolling monthly, 30 days&rsquo; notice</li>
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
    <p class="lp-small"><strong>Existing website I did not build?</strong> The audit is free. I will tell you plainly whether the site can be worked with; if it can, the retainer is the same £199 a month, with the same 3-month first term. <strong>On a Starter site</strong>, the site is built on a template, so it needs rebuilding from scratch first: that is the move up to Growth, the difference between the two prices (£300 while the offer runs). <a href="pricing.html#seo-retainer">Full SEO Retainer terms</a>.</p>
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
  <a href="#enquire" class="btn-cta">Go to the enquiry form</a>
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
          { '@type': 'Offer', name: 'SEO Retainer', price: '199', priceCurrency: 'GBP', description: 'Monthly' },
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
    ['Keyword research', `On the searches your customers actually use, ${a.searchExamples}.`],
    ['Service and area pages', 'Written for those searches, one page per service or area worth winning, not one page with a list of place names.'],
    ['Google Business Profile', 'Set up properly, with the right categories and service areas, then kept active with posts and review management.'],
    ['A technical pass every month', 'Page speed, indexing, broken links and structured data checked and fixed.'],
    ['A plain-English report', 'Clicks, enquiries and what is changing next, every month, without needing a call to explain it.'],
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

<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/dmsans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Fraunces';font-style:normal;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-latin.woff2') format('woff2');}
@font-face{font-family:'Fraunces';font-style:italic;font-weight:300 700;font-display:swap;src:url('fonts/fraunces-italic-latin.woff2') format('woff2');}
@font-face{font-family:'DM Sans';font-style:normal;font-weight:300 600;font-display:swap;src:url('fonts/dmsans-latin.woff2') format('woff2');}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
</style>

<link rel="stylesheet" href="css/location.css">
<link rel="stylesheet" href="css/site.css">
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
      <a href="#enquire" class="btn-hero-primary hero-jump">Enquire about SEO</a>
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
    <p class="section-intro">Each month I review your Search Console and Bing data, publish one new page or rewrite an existing one where the data says it will move faster, run the technical checks and send the report. If a month passes without that work, that month is free.</p>
  </div>
</section>

<!-- RESULTS -->
<section class="work" id="results">
  <div class="wrap">
    <div class="work-head">
      <h2>${a.resultsHeading}</h2>
${a.resultsIntro.map(p => `      <p>${p}</p>`).join('\n')}
    </div>
    <div class="work-grid">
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
        <h3>SEO Retainer</h3>
        <p class="lp-price">£199<span style="font-size:1rem;"> a month</span></p>
        <p>With a Growth or Bookings &amp; Ordering site I built, or on your existing site after a free audit.</p>
        <ul>
          <li>Keyword research, one new or improved page a month</li>
          <li>Technical pass and Google Business Profile posts</li>
          <li>Up to 1 hour of site changes a month</li>
          <li>3-month first term, then 30 days&rsquo; notice</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>SEO setup</h3>
        <p class="lp-price">Included</p>
        <p>In every website I build, on every package.</p>
        <ul>
          <li>Titles, descriptions, headings and schema</li>
          <li>Sitemap submitted, Search Console in your name</li>
          <li>Google Business Profile set up or cleaned up</li>
        </ul>
      </div>
      <div class="lp-plan">
        <h3>SEO audit</h3>
        <p class="lp-price">Free</p>
        <p>For a website I did not build.</p>
        <ul>
          <li>A plain answer on whether the site can be worked with</li>
          <li>What is holding it back, in writing</li>
          <li>No obligation to start the retainer</li>
        </ul>
      </div>
    </div>
    <p class="lp-small"><a href="pricing.html#seo-retainer">Full SEO Retainer terms</a> &middot; <a href="seo-services.html">Everything about my SEO services</a>.</p>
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
          <li><a href="/">Web design in Epsom</a><span>Websites with the SEO groundwork built in</span></li>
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
  <a href="#enquire" class="btn-cta">Go to the enquiry form</a>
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
