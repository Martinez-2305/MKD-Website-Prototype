// Builds one page per industry. Run: node tools/build-industry-pages.mjs
// Each page needs its own research, wording, questions and artwork: keep the
// wording it shares with other industry pages under 25% (check before launch).
// Artwork sources are in tools/illustrations. Prices come from offer-terms.mjs.
import { writeFileSync } from 'node:fs';
import { PRICES, until } from './offer-terms.mjs';
import { SITE, head, nav, tail, plain, portrait, enquiryForm, crumbs } from './page-shell.mjs';

const ext = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const NFRC = 'https://www.nfrc.co.uk/find-a-member/choosing-a-roofing-contractor/homeowners.html';
const WHICH = 'https://www.which.co.uk/reviews/roofers';

const picture = (name, w, h, alt, sizes) => `<picture>
        <source type="image/avif" srcset="img/${name}-700.avif 700w, img/${name}-1400.avif 1400w" sizes="${sizes}">
        <img loading="lazy" decoding="async" width="${w}" height="${h}" src="img/${name}-1400.webp" srcset="img/${name}-700.webp 700w, img/${name}-1400.webp 1400w" sizes="${sizes}" alt="${alt}">
      </picture>`;

export const INDUSTRIES = [{
  file: 'websites-for-roofers.html',
  bodyClass: 'in-roofers',
  hero: 'hero-roofers',
  title: 'Websites for Roofers | Roofing Web Design, Surrey',
  description: `Websites for roofing companies in Surrey and South West London, planned around what homeowners check before they call. From ${PRICES.starter.now}, prices published.`,
  crumb: 'Websites for roofers',
  service: 'Website design for roofing companies',
  audience: 'Roofing companies',
  formSubject: 'New enquiry from the Roofers page',
  formSource: 'Industry page: Roofers',
  formId: 'industry_roofers',
  h1: 'Websites for roofers, <em>built to win the survey</em>',
  benefit: 'Most homeowners can&rsquo;t see what is wrong with their roof. Your website should show them you&rsquo;ll be straight about it.',
  lede: 'I&rsquo;m Martin, a web designer in Epsom. I plan, write and build websites for roofing companies across Surrey and South West London, with a fixed price agreed before we start.',
  body: `
<section class="section">
  <div class="wrap">
    <h2 class="section-title">What homeowners are told to check <em>before they choose a roofer</em></h2>
    <p class="section-intro">Trade bodies and consumer groups give homeowners a checklist. If your website already answers it, you look like the safe choice before anyone has been up a ladder.</p>
    <dl class="in-checks">
      <div><dt>&ldquo;Is scaffolding in the price?&rdquo;</dt><dd>${ext(WHICH, 'Which?')} tells people to get quotes in writing, with materials and scaffolding included. Say what your quote covers, and whether waste removal is part of it.</dd></div>
      <div><dt>&ldquo;What if the firm isn&rsquo;t around in five years?&rdquo;</dt><dd>${ext(NFRC, 'The NFRC')} recommends an insurance-backed guarantee. If you offer one, give it its own section with the length and who stands behind it.</dd></div>
      <div><dt>&ldquo;Are they insured to be up there?&rdquo;</dt><dd>Homeowners are told to ask for proof of public liability and working-at-height cover. Put your cover level on the page and offer the certificate.</dd></div>
      <div><dt>&ldquo;Why did the price change halfway through?&rdquo;</dt><dd>Sometimes the real damage only shows once the old covering is off. Explain that on the website, with how you agree extra work, and it won&rsquo;t feel like a trick on the day.</dd></div>
      <div><dt>&ldquo;Why do they want cash?&rdquo;</dt><dd>Both organisations warn people about cash or VAT-free deals. Clear payment stages in writing set you apart from the knock-on-the-door trader.</dd></div>
      <div><dt>&ldquo;Will building control be involved?&rdquo;</dt><dd>It can be, when half the roof or more is being redone. A short, plain answer shows that you know the rules and will deal with it properly.</dd></div>
    </dl>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap">
    <h2 class="section-title">One roof, <em>five different searches</em></h2>
    <p class="section-intro">Nobody with a leaking flat roof searches for &ldquo;roofing services&rdquo;. Each of these jobs can have its own page, so the person looking for it lands in the right place.</p>
    <div class="in-roof">
      <figure>${picture('roof-pages', 1400, 952, 'Drawing of a brick house with five numbered parts: the tiled roof, a slipped tile, the chimney, a flat roof extension and the gutters', '(max-width:980px) 92vw, 640px')}</figure>
      <ol>
        <li><strong>New roofs.</strong> A big decision that people compare for weeks. Show tile and slate options, how long you are on site and finished roofs nearby.</li>
        <li><strong>Leaks and slipped tiles.</strong> Someone has a bucket on the landing. Put the phone number first and say how soon you can look.</li>
        <li><strong>Chimneys and leadwork.</strong> Damp on a chimney breast is hard to diagnose, so explain what you check before quoting.</li>
        <li><strong>Flat roofs.</strong> Extensions, garages and dormers. Say which systems you fit and how long each is guaranteed.</li>
        <li><strong>Gutters, fascias and soffits.</strong> Smaller jobs that often lead to a look at the rest of the roof.</li>
      </ol>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="section-title">How I&rsquo;d lay out <em>a roofer&rsquo;s homepage</em></h2>
    <p class="section-intro">The visitor starts with what they can see from the garden, because they don&rsquo;t know the name of the fault.</p>
    <figure class="in-shot">${picture('roofer-site-example', 1400, 900, 'Example homepage for a roofing company on a laptop and a phone, with a Book a roof survey button and a list of common roof problems', '(max-width:1220px) 92vw, 1120px')}
      <figcaption>An example I designed for this page, not a client&rsquo;s website. Yours would use your name, colours and photos.</figcaption>
    </figure>
    <div class="lp-cols3">
      <div class="lp-box"><h3>&ldquo;What have you noticed?&rdquo;</h3><p>Damp on the ceiling, a tile in the flower bed, water sitting on the garage. Each one leads to a short answer and a way to reach you.</p></div>
      <div class="lp-box"><h3>Photos before prices</h3><p>If you photograph faults during a survey, say so at the top. It answers the fear of paying for work the roof never needed.</p></div>
      <div class="lp-box"><h3>&ldquo;Send a photo&rdquo;</h3><p>A WhatsApp button lets people send a picture from the garden, so you can tell a ten-minute fix from a full day before you drive out.</p></div>
    </div>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap">
    <div class="lp-intro-grid">
      <div class="lp-prose">
        <h2 class="section-title">You&rsquo;re already up there, <em>so take the photo</em></h2>
        <p>Your customers can&rsquo;t inspect your work from the pavement. You can show it to them. A phone picture of your own job on a street in Epsom or Sutton does more for you than a perfect stock photo of a roof in another country.</p>
        <p>Pick your next good job and take the five on this list. They are enough for a project page, and I&rsquo;ll write the words around them. Ask the owner first, and leave the house number out.</p>
      </div>
      <div class="lp-aside">
        <div class="lp-note">
          <h3>Five photos from one job</h3>
          <ul>
            <li>The whole roof before you start</li>
            <li>The fault close up, with your hand in shot for scale</li>
            <li>What was underneath once the covering came off</li>
            <li>The finished roof from the same spot as the first photo</li>
            <li>The garden and drive after you&rsquo;ve cleared up</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="proof">
  <div class="wrap">
    <h2 class="section-title">A trade business <em>I&rsquo;ve done this for</em></h2>
    <div class="lp-client">
      <div class="work-shot">
        <div class="work-bar"><span></span><span></span><span></span><em></em></div>
        <picture>
          <source type="image/avif" srcset="img/work-modernus-800.avif 800w, img/work-modernus-1200.avif 1200w" sizes="(max-width:860px) 92vw, 46vw">
          <img loading="lazy" decoding="async" width="1200" height="532" src="img/work-modernus-1200.webp" alt="Homepage of the Modernus Decoration Projects website">
        </picture>
      </div>
      <div class="lp-client-body">
        <p class="lp-client-name">Modernus Decoration Projects <span>&middot; painting and decorating, South West London</span></p>
        <p>Decorators have the same problem as roofers: the work is excellent, and only past customers know it. Modernus relied on recommendations, so I built them a page for each kind of job and each area they wanted more work from.</p>
        <p>In the three months to 6 December 2026 they appeared on Google <strong>over 5,000 times</strong>, mostly through those job and area pages. Competition in London is stiff and there is still climbing to do. The case study shows the full numbers, including the ones that need work.</p>
        <blockquote class="lp-client-quote">&ldquo;The site looks clean, professional, and shows our work properly.&rdquo;</blockquote>
        <p class="lp-client-attrib">Kamil, Director, from his Google review</p>
        <p class="lp-client-links"><a href="case-study-modernus.html">Read the Modernus case study &rarr;</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section lp-inc" id="prices">
  <div class="wrap lp-prose in-price">
    <h2 class="section-title">Which package <em>fits a roofing company?</em></h2>
    <p><strong>Growth, for most.</strong> You get up to 10 pages, which covers the five jobs above, your main towns, a gallery and an about page. It is ${until('growth')}.</p>
    <p><strong>Starter, if you mainly need something solid to show.</strong> When work comes through recommendations or builders, five pages may be plenty. It is ${until('starter')}.</p>
    <p>Either can be split into six monthly payments with no interest. <a href="pricing.html#monthly">See the monthly prices</a> and exactly what each package includes.</p>
  </div>
</section>`,
  faqTitle: 'What roofers <em>want to know</em>',
  faq: [
    ['Should I put roofing prices on my website?', 'A rough guide helps, even if every roof is different. Say what moves the price, such as access, scaffolding, the size of the roof and what is found underneath. People who can&rsquo;t afford the work rule themselves out, and the rest arrive with a realistic figure in mind.'],
    ['I get my work from Checkatrade. Why would I need a website?', 'Keep the profile if it pays for itself. On a directory you sit beside other roofers, and the customer is invited to compare. Your own website has room for your surveys, guarantee and finished roofs, and it is yours whether or not you renew the membership.'],
    ['Can the website bring in work after a storm?', 'It can be ready for it. A page about storm damage, with your phone number at the top and advice on what to do first, needs to be live well before the bad weather because Google takes time to find new pages. I can&rsquo;t promise where it will appear.'],
    ['I work for builders and landlords as well. Does that go on the same site?', 'Yes, on its own page. A builder wants to know your availability, insurance and how you price from drawings. A landlord wants photos, a report and an invoice. Neither needs to read about a homeowner&rsquo;s bucket.'],
    ['How much of my time will it take?', 'One 30-minute call and your photos. I write every page from that conversation, you check that the roofing is right, and I make the changes. A Growth site is live in 3 to 4 weeks once I have what I need.'],
  ],
  cta: { h: 'Got a roof finishing <em>this month?</em>', p: 'Take the five photos, then tell me about the jobs you want more of. I&rsquo;ll reply within one working day.' },
}];

function faqItem([q, a], i) {
  return `        <div class="faq-item">
          <button class="faq-btn" aria-expanded="false" aria-controls="faq-${i}">
            <span class="faq-question">${q}</span>
            <span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/></svg></span>
          </button>
          <div class="faq-body" id="faq-${i}"><div class="faq-body-inner"><p class="faq-answer">${a}</p></div></div>
        </div>`;
}

function page(d) {
  const url = `${SITE}/${d.file}`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { ...crumbs([['Home', ''], ['Trades & Construction', 'web-design-for-trades.html'], [d.crumb, d.file]]), '@id': `${url}#breadcrumb` },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: plain(d.title), description: d.description, inLanguage: 'en-GB',
      isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, publisher: { '@id': `${SITE}/#business` } },
    { '@type': 'Service', '@id': `${url}#service`, name: d.service, serviceType: 'Web design', url, provider: { '@id': `${SITE}/#business` },
      areaServed: ['Surrey', 'South West London'].map(name => ({ '@type': 'Place', name })), audience: { '@type': 'BusinessAudience', name: d.audience } },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }] };
  const extra = `<link rel="preload" as="image" type="image/avif" href="img/${d.hero}-1536.avif" media="(min-width:1200px)">
<link rel="preload" as="image" type="image/avif" href="img/${d.hero}-768.avif" media="(max-width:1199px)">
`;
  return `${head({ file: d.file, title: d.title, description: d.description, ogTitle: plain(d.h1), ld, extra })}<body class="lp lp-photo ${d.bodyClass}">

${nav('services.html', true)}<main id="main">

<section class="hero">
  <div class="hero-grid">
    <div class="hero-intro">
      <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="web-design-for-trades.html">Trades</a><span aria-hidden="true">&rsaquo;</span>${d.crumb}</p>
      <h1>${d.h1}</h1>
      <p class="lp-benefit">${d.benefit}</p>
      <p class="hero-lede">${d.lede}</p>
      <div class="hero-ctas">
        <a href="#enquire" class="btn-hero-primary hero-jump">Get a free quote</a>
        <a href="#enquire" class="btn-outline" data-preselect="Free website audit">Get a free website audit</a>
      </div>
      <p class="hero-alt"><a href="tel:+447456848388">Or call 07456 848388</a></p>
      <div class="hero-trust">
        <div class="hero-by">
          ${portrait}
          <span class="hero-by-text"><span class="hero-by-name">Martin Kaminski</span><span class="hero-by-role">You deal with me from the first call to launch</span></span>
        </div>
      </div>
    </div>

    ${enquiryForm(d.formSubject, d.formSource, d.formId)}</div>
</section>
${d.body}

<section class="faq" id="faq">
  <div class="wrap">
    <div class="faq-layout">
      <div class="faq-left">
        <h2 class="faq-title">${d.faqTitle}</h2>
        <a href="#enquire" class="faq-contact-cta">Ask me a question &rarr;</a>
      </div>
      <div class="faq-list">
${d.faq.map(faqItem).join('\n')}
      </div>
    </div>
  </div>
</section>

<section class="cta-banner">
  <h2>${d.cta.h}</h2>
  <p>${d.cta.p}</p>
  <a href="#enquire" class="btn-cta">Get a free quote</a>
</section>

</main>

${tail(true)}`;
}

for (const d of INDUSTRIES) {
  writeFileSync(d.file, page(d));
  console.log('built', d.file);
}
