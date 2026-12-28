// Builds the advice guides and the Guides page that lists them. Add a guide to
// GUIDES (newest first) and it is listed automatically. Run: node tools/build-guides.mjs
// Prices come from offer-terms.mjs.
import { writeFileSync } from 'node:fs';
import { PRICES, OFFER_END } from './offer-terms.mjs';
import { SITE, head, nav, tail, plain, portrait, crumbs } from './page-shell.mjs';

const P = k => ({ now: PRICES[k].now, after: PRICES[k].after });
const [starter, growth, bookings] = ['starter', 'growth', 'bookings'].map(P);

export const GUIDES = [{
  file: 'small-business-website-cost.html',
  title: 'Small Business Website Cost UK: 2027 Price Guide',
  description: 'What a small business website costs in the UK: typical DIY, freelancer and agency prices, yearly running costs and what to ask before you pay.',
  h1: 'How much does a small business website cost <em>in the UK?</em>',
  crumb: 'Website cost guide',
  summary: 'Typical prices from doing it yourself to hiring an agency, the yearly costs people often miss, and seven questions to ask before you pay anyone.',
  published: '2026-12-28',
  modified: '2026-12-28',
  checked: 'December 2026',
  answer: `Most published UK prices for a five-page small business website fall between about £300 and £2,000. Larger agencies usually charge £2,000 to £4,600. An AI tool or website builder costs about £10 to £50 a month, and you do the work yourself. My own websites start at ${starter.now} until ${OFFER_END}, then ${starter.after}.`,
  body: `
<section class="section">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Typical UK prices <em>in one table</em></h2>
    <p>These are published prices for a website of around five pages. The middle price is the halfway point, so half of the prices were lower and half were higher.</p>
    <div class="gd-scroll"><table class="gd-table">
      <thead><tr><th scope="col">Who builds it</th><th scope="col">Typical price</th><th scope="col">Middle price</th><th scope="col">Suits you if</th></tr></thead>
      <tbody>
        <tr><th scope="row">You, with an AI tool or website builder</th><td>£10 to £50 a month</td><td class="gd-na-cell"><span class="gd-na">Paid monthly</span></td><td>You have more time than money and enjoy doing it</td></tr>
        <tr><th scope="row">Freelancer</th><td>£275 to £2,000</td><td data-label="Middle price: ">£513</td><td>You want one person who knows your business</td></tr>
        <tr><th scope="row">Local agency</th><td>£449 to £1,973</td><td data-label="Middle price: ">£949</td><td>You want a small team nearby</td></tr>
        <tr><th scope="row">Larger agency</th><td>£2,050 to £4,594</td><td data-label="Middle price: ">£2,950</td><td>Several people have to sign it off, or you need a lot of custom work</td></tr>
        <tr class="is-mine"><th scope="row">MartKam Digital (me)</th><td>${starter.now} to ${growth.now} until ${OFFER_END}, then ${starter.after} to ${growth.after}</td><td class="gd-na-cell"><span class="gd-na">Fixed prices</span></td><td>You run a small local business and want the words written for you</td></tr>
      </tbody>
    </table></div>
    <p class="gd-source">Freelancer and agency prices come from <a href="https://cellsior.com/uk-web-design-pricing-study" target="_blank" rel="noopener">Cellsior&rsquo;s study of UK web design prices</a>, which looked at 309 providers in July 2026. The range is the middle half of the prices it found, before VAT. Cellsior sells websites too. The builder price comes from <a href="https://whito.co.uk/research/website-design-costs-uk/" target="_blank" rel="noopener">Whito</a>. I checked both in December 2026.</p>
    <p>A website designed from scratch around your business usually costs more than a published package. Whito puts that at £1,500 to £3,000 with a freelancer. In the same Cellsior study, the middle price for an online shop was £599 with a freelancer, £1,999 with a local agency and £8,295 with a larger one.</p>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Have AI builders <em>made websites cheaper?</em></h2>
    <p><strong>Doing it yourself is cheaper and quicker than it was. Paying someone has not clearly become cheaper.</strong> With tools such as Lovable, you describe the website you want and get a working first version. <a href="https://lovable.dev/pricing" target="_blank" rel="noopener">Lovable&rsquo;s Pro plan</a> costs $25 a month, and you need a paid plan to use your own domain.</p>
    <p>Professional prices have not dropped in the same way. In the Cellsior study, 73% of the 181 agencies asked said no client had ever requested a discount because of AI. The study also looked back at five UK companies that charge monthly for websites. Three had raised their starting price since 2022, two had kept it the same and none had cut it.</p>
    <p>AI can give you a good-looking page. You still have to decide what to say, check that it is true, add real photos and reviews, set up your Google listing and keep it all up to date. If you have the time for that, an AI builder is a sensible way to start. If you would rather hand it over, that work is what you are paying for.</p>
    <p>Nobody can say for certain what prices will do in 2027. I will check these figures again during the year and update this page if they change.</p>
  </div>
</section>

<section class="section">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Will Google show a website <em>you build yourself?</em></h2>
    <p><strong>Not automatically.</strong> Publishing a website, whether you built it yourself or an AI builder did, does not guarantee that it will appear on Google. <a href="https://developers.google.com/search/docs/fundamentals/how-search-works" target="_blank" rel="noopener">Google says</a> it does not promise to visit, store or show any page, even one that follows its guidance. That applies to websites built by professionals too, so what matters is the work that goes in before and after launch.</p>
    <p>A good-looking website that nobody finds will not bring you customers. Good design and development need to be combined with three kinds of search work:</p>
    <ul class="gd-list">
      <li><strong>SEO (search engine optimisation)</strong> helps your pages show up on Google. It covers a clear page for each service and town, a fast website, a complete Google listing and links from other websites.</li>
      <li><strong>AEO (answer engine optimisation)</strong> means answering customers&rsquo; questions clearly on the page, so that search engines and AI assistants can use your answer.</li>
      <li><strong>GEO (generative engine optimisation)</strong> helps AI tools such as ChatGPT and Gemini understand your business and mention it. It relies on clear facts, real reviews and the same details about you everywhere online.</li>
    </ul>
    <p>The three overlap. Google describes <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">work on its AI results as still being SEO</a>, and a page has to be in Google&rsquo;s index before it can appear in them. That is why I treat all three as one job.</p>
    <p>I can do the design, the build and the search work together. Every website I build includes the SEO basics, and my <a href="seo-services.html">monthly SEO service</a> carries on from there, from £150 a month. If you already have a website, including one you made with an AI builder, I can <a href="seo-services.html">check it for free</a> and tell you what is holding it back.</p>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Why quotes for the same site <em>can be so far apart</em></h2>
    <p>If you ask three people for a price, you may well get three very different answers. These are the things that usually explain it:</p>
    <ul class="gd-list">
      <li><strong>Who writes the words.</strong> Some quotes expect you to supply every page of text. Check this first, because it is the job most likely to hold a website up.</li>
      <li><strong>The number of pages.</strong> A plumber covering six towns needs more pages than a café with one address.</li>
      <li><strong>Bookings, payments or orders.</strong> Anything customers can do on the site has to be set up and tested, so it adds cost.</li>
      <li><strong>Template or custom design.</strong> A template is quicker. A custom design takes longer and should look like your business and nobody else&rsquo;s.</li>
      <li><strong>Help with Google.</strong> Some websites are handed over with no page titles, no Google listing and nothing sent to Google. Ask what is included.</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">What it costs to run <em>each year</em></h2>
    <p>The build is only part of the bill. A website also needs a domain name, somewhere to live and somebody to look after it.</p>
    <div class="gd-scroll"><table class="gd-table">
      <thead><tr><th scope="col">Running cost</th><th scope="col">Typical yearly price</th></tr></thead>
      <tbody>
        <tr><th scope="row">Domain name</th><td>£10 to £30</td></tr>
        <tr><th scope="row">Hosting</th><td>£50 to £300</td></tr>
        <tr><th scope="row">Plugins and themes</th><td>£50 to £300</td></tr>
        <tr><th scope="row">Maintenance and updates</th><td>£300 to £1,200</td></tr>
      </tbody>
    </table></div>
    <p class="gd-source">Source: <a href="https://whito.co.uk/research/website-design-costs-uk/" target="_blank" rel="noopener">Whito</a>. Not every website needs every item.</p>
    <p>On my packages, the domain, hosting and up to an hour of changes a month are included for the first 12 months. After that, the <a href="pricing.html">Care Plan</a> is £20 a month or £200 a year, or I transfer everything to you for free.</p>
    <h3>A three-year example</h3>
    <p>A better way to compare quotes is to add up three years. With me, a Starter site at ${starter.now} plus two years of the Care Plan paid yearly comes to £749. At the normal price of ${starter.after} it comes to £899. A website builder at £10 to £50 a month comes to between £360 and £1,800, and you do the work yourself.</p>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Seven questions to ask <em>before you pay anyone</em></h2>
    <ol class="gd-list">
      <li>Is the price fixed, and will you put it in writing?</li>
      <li>Who writes the words, and who finds the photos?</li>
      <li>How many pages and how many rounds of changes are included?</li>
      <li>Who owns the domain and the website once I have paid?</li>
      <li>What will I pay every year after launch?</li>
      <li>What happens if I want to leave?</li>
      <li>Can I see a website you built for a business like mine?</li>
    </ol>
    <p>Ask me the same questions. Most of the answers are already on my <a href="pricing.html">pricing page</a>.</p>
  </div>
</section>

<section class="section">
  <div class="wrap lp-prose gd-prose">
    <h2 class="section-title">Do you need to spend <em>that much?</em></h2>
    <p><strong>Not always.</strong> If you are testing an idea, or all your work comes from people who already know you, a free Google Business Profile and a simple page may be enough for now.</p>
    <p>Spend more when people compare you with other businesses before they get in touch. That is normal for trades, cleaners, clinics and salons. St Paul&rsquo;s Cleaning Services in Epsom had 10 enquiries through their new website in its first two months, and two became booked jobs. You can <a href="case-study-st-pauls-cleaning.html">read how it was built</a>.</p>
    <p>If you want to be found by people who do not know you yet, choose a website with a page for each main service. On my packages that is Growth, at ${growth.now} until ${OFFER_END}, then ${growth.after}. There is more about this for <a href="web-design-for-trades.html">trades</a> and <a href="web-design-for-cleaning-companies.html">cleaning companies</a>.</p>
  </div>
</section>`,
  cta: { h: 'Want a fixed price<br><em>for yours?</em>', p: 'Tell me what you need and I will reply within one working day.' },
}];

const longDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const minutes = g => Math.max(1, Math.round(plain(g.answer + g.body).split(/\s+/).length / 220));

function page(g) {
  const url = `${SITE}/${g.file}`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { ...crumbs([['Home', ''], ['Guides', 'guides.html'], [g.crumb, g.file]]), '@id': `${url}#breadcrumb` },
    { '@type': 'Article', '@id': `${url}#article`, headline: plain(g.h1), description: g.description, url,
      mainEntityOfPage: url, inLanguage: 'en-GB', datePublished: g.published, dateModified: g.modified,
      image: `${SITE}/img/og-image-2026.jpg`,
      author: { '@type': 'Person', name: 'Martin Kaminski', url: `${SITE}/about.html` },
      publisher: { '@id': `${SITE}/#business` }, isPartOf: { '@id': `${SITE}/#website` } }] };
  return `${head({ file: g.file, title: g.title, description: g.description, ogTitle: plain(g.h1), ogType: 'article', ld })}<body class="lp lp-photo lp-guide">

${nav('guides.html')}<main id="main">

<section class="hero">
  <div class="wrap gd-hero">
    <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span><a href="guides.html">Guides</a><span aria-hidden="true">&rsaquo;</span>${g.crumb}</p>
    <div class="hero-intro"><h1>${g.h1}</h1></div>
    <p class="gd-answer">${g.answer}</p>
    <div class="hero-by">
      ${portrait}
      <div class="hero-by-text"><span class="hero-by-name">By Martin Kaminski, web designer in Epsom</span><span class="hero-by-role">Updated ${longDate(g.modified)}. Prices checked ${g.checked}.</span></div>
    </div>
  </div>
</section>
${g.body}

<section class="cta-banner">
  <h2>${g.cta.h}</h2>
  <p>${g.cta.p}</p>
  <a href="/#contact" class="btn-cta">Get a free quote</a>
</section>

</main>

${tail()}`;
}

/* Topics being written next, in order. Remove one when its guide goes live. */
const NEXT = ['How to show up on Google Maps when you work from home', 'Do I need a website if I have Facebook or Checkatrade?', 'How to ask customers for Google reviews'];

const RESULTS = [
  ['case-study-st-pauls-cleaning.html', 'St Paul&rsquo;s Cleaning Services', 'An Epsom cleaning business that had 10 enquiries through its new website in two months.'],
  ['case-study-modernus.html', 'Modernus Decoration Projects', 'A decorating company that went from word of mouth to appearing on Google over 5,000 times in three months.'],
  ['case-study-cs-cleaning.html', 'C&amp;S Cleaning Services', 'A communal cleaning company that went from no online presence to over 5,000 appearances in Google search.'],
];

function indexPage() {
  const file = 'guides.html', url = `${SITE}/${file}`;
  const title = 'Website &amp; SEO Guides for Small Businesses | MartKam';
  const description = 'Plain English guides to websites, Google and getting found, written for small businesses in the UK by Martin Kaminski, a web designer in Epsom.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { ...crumbs([['Home', ''], ['Guides', file]]), '@id': `${url}#breadcrumb` },
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: 'Website and SEO guides', description, inLanguage: 'en-GB',
      isPartOf: { '@id': `${SITE}/#website` }, publisher: { '@id': `${SITE}/#business` },
      mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(g.h1), url: `${SITE}/${g.file}` })) } }] };
  return `${head({ file, title, description, ogTitle: 'Website and SEO guides for small businesses', ld })}<body class="lp lp-photo lp-guide">

${nav(file)}<main id="main">

<section class="hero">
  <div class="wrap">
    <p class="lp-crumbs"><a href="/">Home</a><span aria-hidden="true">&rsaquo;</span>Guides</p>
    <div class="hero-intro"><h1>Straight answers about websites <em>and getting found</em></h1></div>
    <p class="hero-lede gi-lede">I write these for people who run a small business and don&rsquo;t have time to become an expert in websites. I link to my sources, so you can check them yourself.</p>
  </div>
</section>

<section class="section gi-list">
  <div class="wrap">
    <h2 class="visually-hidden">All guides</h2>
${GUIDES.map(g => `    <article class="gi-card">
      <div><h3><a href="${g.file}">${plain(g.h1)}</a></h3><p>${g.summary}</p></div>
      <p class="gi-meta">${minutes(g)} minute read<br>Updated ${longDate(g.modified)}</p>
    </article>`).join('\n')}
    <div class="gi-next">
      <h2>What I&rsquo;m writing next</h2>
      <ul>${NEXT.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Is there something you would like explained? <a href="/#contact">Send me your question</a>.</p>
    </div>
  </div>
</section>

<section class="section lp-inc">
  <div class="wrap">
    <h2 class="section-title">See it in practice, <em>with real numbers</em></h2>
    <div class="lp-cols3">
${RESULTS.map(([h, n, t]) => `      <div class="lp-box"><h3>${n}</h3><p>${t} <a href="${h}">Read the case study</a></p></div>`).join('\n')}
    </div>
  </div>
</section>

</main>

${tail()}`;
}

for (const g of GUIDES) {
  writeFileSync(g.file, page(g));
  console.log('built', g.file);
}
writeFileSync('guides.html', indexPage());
console.log('built guides.html');
