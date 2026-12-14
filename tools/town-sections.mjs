/* MartKam Digital: the body of every town page (web-design-<slug>.html).
 *
 * Each town has its own sections, in its own order, written for that town.
 * Nothing here is shared between towns: Google drops location pages that are
 * the same template with the town name swapped, so every page says something
 * true and specific about its own area. Titles, H1s, hero copy and meta live
 * in location-content.mjs; the renderer is townSection() in
 * build-location-pages.mjs.
 *
 * Fact policy, as everywhere on the site:
 * - Client results only where they are real: C&S (Sutton; cleans blocks in
 *   Epsom, Sutton, Wimbledon and Kingston), St Paul's (Epsom), Modernus
 *   (registered in Cheam), Deep Cleaning by Renata (Wimbledon, Putney,
 *   Richmond, Barnes). Never claim a client in a town without one.
 * - Prices and terms exactly as pricing.html. No ranking promises.
 * - Place names are real neighbourhoods; no invented landmarks or statistics.
 * - First person, British English, no em dashes, no numbered steps.
 *
 * Section types: prose, client, areas, searches, cards, checklist, seo,
 * price, faq, links. See townSection() for the fields each one takes.
 */

const LAUNCH = 'New Year launch price until 28 February 2027';

export const TOWN_PAGES = {
  /* ------------------------------------------------------------ EPSOM
     Supporting page: case studies and prices. The homepage owns "web
     design epsom", so this page links back to it and stays on its angle. */
  epsom: {
    proof: 'St Paul&rsquo;s Cleaning Services, an Epsom cleaning business, had 10 enquiries through their new website in its first two months, and two became booked jobs. <a href="case-study-st-pauls-cleaning.html">Read the case study</a>',
    sections: [
      {
        type: 'client', project: 'stpauls', where: 'domestic cleaning, Epsom',
        heading: 'An Epsom business, <em>and what its website brought in</em>',
        paragraphs: [
          'St Paul&rsquo;s clean homes in Epsom and the towns around it. They were up against bigger cleaning firms with polished websites, so the brief was a site that looked just as established and turned up when someone nearby searched for a cleaner.',
          'I built the site and set up their Google Business Profile, and I still look after the site for them. In the first two months the enquiry form brought in <strong>10 enquiries</strong>, and <strong>two became booked jobs</strong>.',
        ],
        quote: '&ldquo;I highly recommend Martin from MartKam Digital, he created an amazing website for my cleaning business and I&rsquo;ve been getting online enquiries every month!&rdquo;',
        attrib: 'Andreza, Director, from her Google review',
        links: [{ href: 'case-study-st-pauls-cleaning.html', label: 'Read the full case study' }, { href: 'https://www.stpaulscleaningservices.co.uk/', label: 'Visit their site', ext: true }],
      },
      {
        type: 'price', heading: 'What a website costs <em>for an Epsom business</em>',
        paragraphs: [
          'Every price is on the site, so you know the cost before we speak. The words on the page are written for you in all three packages, and the setup Google needs to find you is included.',
          '<strong>Starter, £299</strong> (usually £499): a proven template styled to your brand, up to 5 pages, live in 2 to 3 weeks. Good for a new business that needs somewhere credible to send people.',
          '<strong>Growth, £599</strong> (usually £999): a custom design with up to 10 pages, including pages for the parts of Epsom and Ewell you cover, planned from keyword research. A photo session at your business is included, and Epsom is on my doorstep.',
          '<strong>Bookings &amp; Ordering, £1,197</strong> (' + LAUNCH + '): everything in Growth, plus bookings or online ordering with card payments.',
        ],
        asideTitle: 'Paying for it',
        aside: [
          'Starter and Growth are 40% off for the first 5 bookings',
          'Half to book, the rest at launch, or six interest-free monthly payments',
          'Care Plan after launch: £20 a month, free for the first year on Growth',
          'Not VAT registered, so there is nothing to add',
        ],
      },
      {
        type: 'areas', heading: 'Around Epsom, <em>where I work in person</em>',
        intro: 'I am based in Epsom, so meeting at your business is easy anywhere nearby.',
        items: [
          ['Epsom town centre', 'High Street shops, cafés and offices'],
          ['Ewell', 'Ewell Village and the roads towards Stoneleigh'],
          ['Stoneleigh', 'The Broadway and the streets around the station'],
          ['Epsom Downs', 'Businesses near the Downs and the racecourse'],
          ['Ashtead', 'Village businesses along the A24'],
          ['Tadworth', 'Tadworth, Kingswood and Walton on the Hill'],
        ],
        after: 'For a general overview of what I do, start with my main page on <a href="/">web design in Epsom</a>.',
      },
      { type: 'faq', heading: 'Questions from<br><em>Epsom businesses</em>' },
      {
        type: 'links', groups: [
          { heading: 'More for Epsom businesses', items: [['/', 'Web design in Epsom', 'My main page: everything I offer'], ['seo-epsom.html', 'SEO in Epsom', 'Ongoing local SEO, from £199 a month'], ['case-study-st-pauls-cleaning.html', 'St Paul&rsquo;s case study', 'The Epsom client in full']] },
          { heading: 'Nearby towns', items: [['web-design-sutton.html', 'Web design in Sutton', 'Where C&amp;S Cleaning are based'], ['web-design-cheam.html', 'Web design in Cheam', 'Village businesses next door'], ['web-design-reigate.html', 'Web design in Reigate', 'Further into Surrey']] },
        ],
      },
    ],
    faqs: [
      { q: 'Can we meet in person in Epsom?', a: 'Yes. I am based in Epsom, so I can come to you or meet somewhere in town. Most of the work still happens over phone and video, but the first call or the photo session can easily be in person.' },
      { q: 'Do you cover Ewell, Stoneleigh and Ashtead too?', a: 'Yes, and Tadworth, Epsom Downs and Leatherhead. On the Growth package, if you serve several of these, the site gets a page for each one you genuinely cover, written for the searches people make there.' },
      { q: 'Do you have a client in Epsom I can look at?', a: 'Yes: St Paul&rsquo;s Cleaning Services, an Epsom domestic cleaner. Their site brought in 10 enquiries in its first two months, and two became booked jobs. The case study and their live site are linked on this page.' },
    ],
    cta: { heading: 'An Epsom business?<br><em>Let&rsquo;s talk about yours.</em>', line: 'Based in Epsom &middot; Meeting in person is easy &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ SUTTON */
  sutton: {
    proof: 'C&amp;S Cleaning Services, based in Sutton, went from no Google presence to over 5,000 appearances in Google search in three months. <a href="case-study-cs-cleaning.html">Read the case study</a>',
    sections: [
      {
        type: 'prose', heading: 'A Sutton business <em>that started from nothing online</em>',
        paragraphs: [
          'C&amp;S Cleaning Services are based in Sutton. They clean the communal areas of blocks of flats, the entrance halls, stairwells and bin stores, for managing agents, landlords and freeholders across Epsom, Sutton, Wimbledon and Kingston.',
          'When we started they had no website and no Google presence. The people who award block cleaning contracts check a contractor online before they call, so C&amp;S were invisible to exactly the buyers they needed. I designed their logo, built the website and set up their Google Business Profile.',
        ],
      },
      {
        type: 'client', project: 'cs', where: 'communal cleaning, Sutton',
        heading: 'Three months later, <em>in numbers</em>',
        paragraphs: [
          'In the first three months after launch the site appeared in Google search <strong>over 5,000 times</strong> and brought in <strong>around 50 clicks</strong>, and it is generating enquiries. That is from a standing start: a new business name, no reviews online and no history with Google.',
          'The site now shows the blocks they clean, what each visit covers, and their accreditations and insurance, so a property manager can check them before picking up the phone.',
        ],
        links: [{ href: 'case-study-cs-cleaning.html', label: 'Read the C&amp;S case study' }, { href: 'https://www.cs-cleaningservices.co.uk/', label: 'Visit their site', ext: true }],
      },
      {
        type: 'cards', heading: 'What Sutton businesses <em>usually need</em>',
        items: [
          ['Contractors and property services', 'Proof first: accreditations, insurance and examples of the buildings you look after, because your buyer is a manager comparing three firms.'],
          ['Trades covering the borough', 'A page for each main job and each part of the borough you cover, with a call button that works first time on a phone.'],
          ['Shops and cafés near the High Street', 'Accurate opening hours, directions and a Google Business Profile that matches the website, so people turn up when you are open.'],
        ],
      },
      {
        type: 'areas', heading: 'Across the <em>London Borough of Sutton</em>',
        items: [
          ['Sutton town centre', 'The High Street and the streets off it'],
          ['Cheam', 'Cheam Village and North Cheam'],
          ['Carshalton', 'Carshalton Village and Carshalton Beeches'],
          ['Wallington', 'Wallington and Hackbridge'],
          ['Belmont', 'Belmont and the roads towards Banstead'],
          ['Worcester Park', 'The Sutton side of Worcester Park'],
        ],
      },
      { type: 'faq', heading: 'Sutton businesses<br><em>often ask</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['case-study-cs-cleaning.html', 'C&amp;S Cleaning case study', 'The Sutton client in full'], ['web-design-for-cleaning-companies.html', 'Websites for cleaning companies', 'Domestic, commercial and communal'], ['pricing.html', 'Packages and prices', 'Starter, Growth and Bookings &amp; Ordering']] },
          { heading: 'Next door', items: [['web-design-cheam.html', 'Web design in Cheam', 'Part of the same borough'], ['web-design-epsom.html', 'Epsom case studies &amp; prices', 'Where I am based'], ['web-design-wimbledon.html', 'Web design in Wimbledon', 'Across into Merton']] },
        ],
      },
    ],
    faqs: [
      { q: 'Have you worked with a Sutton business before?', a: 'Yes. C&amp;S Cleaning Services are based in Sutton. I built their logo, website and Google Business Profile, and in the first three months the site appeared in Google search over 5,000 times. <a href="case-study-cs-cleaning.html">The case study has the details</a>.' },
      { q: 'I sell to managing agents and landlords, not the public. Does a website still help?', a: 'Often more. Business buyers check a contractor online before they shortlist them. What they look for is different: proof you are insured and accredited, the kind of buildings you already look after, and an easy way to ask for a quote.' },
      { q: 'How far is Sutton from you?', a: 'A short trip from Epsom, so meeting in person is easy if you would like to. Most projects still run over phone and video.' },
    ],
    cta: { heading: 'Running a business in Sutton?<br><em>Tell me what you do.</em>', line: 'A Sutton client on the books &middot; Prices on the site &middot; One person from start to finish' },
  },

  /* ------------------------------------------------------------ CHEAM */
  cheam: {
    proof: 'Modernus Decoration Projects, registered in Cheam, appeared in Google search over 5,000 times in three months, mostly through the area and service pages I built. <a href="case-study-modernus.html">Read the case study</a>',
    sections: [
      {
        type: 'client', project: 'modernus', where: 'painting and decorating, registered in Cheam',
        heading: 'A Cheam decorator, <em>found beyond word of mouth</em>',
        paragraphs: [
          'Modernus decorate homes across Central and South West London. For years the work came entirely through recommendations, and the business had no proper online presence.',
          'I built a site that shows the finished work properly, with pages for the areas they want more jobs in, such as Chelsea, Fulham and Kensington, and for services like wallpaper hanging and exterior painting. In the three months to 6 December 2026 the site appeared in Google search <strong>5,050 times</strong>, four in five of those through those area and service pages.',
        ],
        quote: '&ldquo;Martin built our website and made the whole process really easy. The site looks clean, professional, and shows our work properly.&rdquo;',
        attrib: 'Kamil, Director, from his Google review',
        links: [{ href: 'case-study-modernus.html', label: 'Read the Modernus case study' }, { href: 'https://modernusdecorationprojects.co.uk/', label: 'Visit their site', ext: true }],
      },
      {
        type: 'checklist', heading: 'A village business <em>with a reputation already</em>',
        paragraphs: [
          'Cheam Village has the kind of businesses people recommend to each other: independents on the Broadway, trades who have worked the same streets for years, clinics and studios with loyal regulars.',
          'The website&rsquo;s job is not to replace that reputation. It is to catch the people who have not heard of you yet: the new neighbour searching for a decorator, or the person in North Cheam comparing salons on a phone.',
        ],
        listTitle: 'What that usually means',
        items: [
          'Your real work on show: photos of jobs, not stock images',
          'Named reviews from customers, ideally from your Google profile',
          'Clear hours and location for a shop, studio or clinic',
          'A page for each service you want more of',
          'An easy way to call or send a message from a phone',
        ],
      },
      {
        type: 'areas', heading: 'Cheam <em>and the streets around it</em>',
        items: [
          ['Cheam Village', 'The Broadway, Station Way and the High Street'],
          ['North Cheam', 'Around the London Road junction'],
          ['Cheam Common', 'Towards Worcester Park'],
          ['Belmont', 'South of the village'],
          ['Nonsuch', 'The roads around Nonsuch Park, towards Ewell'],
        ],
      },
      { type: 'faq', heading: 'Questions from<br><em>Cheam businesses</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['case-study-modernus.html', 'Modernus case study', 'The Cheam client in full'], ['web-design-for-trades.html', 'Websites for trades', 'Builders, decorators, electricians and more']] },
          { heading: 'Nearby', items: [['web-design-sutton.html', 'Web design in Sutton', 'The rest of the borough'], ['web-design-epsom.html', 'Epsom case studies &amp; prices', 'Ten minutes away, where I am based']] },
        ],
      },
    ],
    faqs: [
      { q: 'Have you worked with a Cheam business?', a: 'Yes. Modernus Decoration Projects are registered in Cheam. Their site appeared in Google search 5,050 times in the three months to 6 December 2026, and their director says more enquiries have come through. <a href="case-study-modernus.html">The case study has the numbers</a>.' },
      { q: 'Most of my work comes from recommendations. Why bother with a website?', a: 'Because people who are recommended to you still look you up before they call. A clear site with your work and reviews turns that recommendation into a booking, and it brings in the people who search for what you do without a name in mind.' },
      { q: 'Can we meet in Cheam?', a: 'Yes. Cheam is a short trip from Epsom, where I am based, so meeting in person is easy if you would like to.' },
    ],
    cta: { heading: 'A Cheam business<br><em>with a good name already?</em>', line: 'Let&rsquo;s get it in front of people who have not heard of you yet.' },
  },

  /* ------------------------------------------------------------ GUILDFORD */
  guildford: {
    proof: 'Every price is on my pricing page before you get in touch: from £299 for a Starter site, with 40% off Starter and Growth for the first 5 bookings. <a href="pricing.html">See the prices</a>',
    sections: [
      {
        type: 'cards', heading: 'Guildford customers <em>compare before they call</em>',
        intro: 'Whether it is a homeowner choosing a trade or a business choosing a supplier, most people in Guildford look at two or three firms side by side. The site has to win that comparison.',
        items: [
          ['Professional practices', 'Accountants, solicitors, consultants: what you do, who you do it for, how pricing works and who they will speak to.'],
          ['Trades across west Surrey', 'Covering Guildford, Godalming, Cranleigh or the villages? A page for each area you genuinely serve, written for the searches people make there.'],
          ['Clinics, salons and studios', 'Treatments, prices and online booking, so new clients can book without waiting for you to answer the phone.'],
        ],
      },
      {
        type: 'checklist', heading: 'Example: <em>a Guildford accountancy practice</em>',
        paragraphs: [
          'A small practice in Guildford is usually found two ways: by referral, and by someone searching for an accountant nearby. Both groups land on the website and decide in a minute or two whether to get in touch.',
          'The plan below is the kind of site I would build for them on the Growth package, with the words written from one 30-minute call.',
        ],
        listTitle: 'The pages it would have',
        items: [
          'Home page: who you work with and what you do for them',
          'A page for each service, such as tax returns, bookkeeping or payroll',
          'How pricing works, even if fees are quoted',
          'The team, with a photo and qualifications for each person',
          'Contact page with a short form and your office location',
        ],
      },
      {
        type: 'prose', heading: 'Working together <em>from Epsom</em>',
        paragraphs: [
          'I am based in Epsom, which is close enough for a meeting in Guildford whenever it helps. Most of the work runs over phone and video: one call to understand the business, one 30-minute call for me to write the site, then drafts for you to review.',
          'You deal with me throughout, from the first call to the day it goes live, and after that through the Care Plan if you want me to look after it.',
        ],
      },
      { type: 'faq', heading: 'Guildford businesses<br><em>tend to ask</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['pricing.html', 'Packages and prices', 'Everything in each package'], ['services.html', 'All services', 'Websites, local SEO and Google Business Profile']] },
          { heading: 'Also in west Surrey', items: [['web-design-woking.html', 'Web design in Woking', 'Woking and its villages'], ['web-design-byfleet.html', 'SEO in Byfleet &amp; West Byfleet', 'Local SEO first']] },
        ],
      },
    ],
    faqs: [
      { q: 'Do you cover Godalming, Cranleigh and the rest of west Surrey?', a: 'Yes, along with Woking and the villages around Guildford. If you serve several of them, the Growth package adds a page for each area you genuinely cover.' },
      { q: 'My fees are quoted per client. Should the website show prices?', a: 'It helps to explain how pricing works, even if you do not publish fixed fees: what affects the cost, typical ranges if you are comfortable sharing them, and what is included. People who understand your pricing are more likely to get in touch.' },
      { q: 'Do you have Guildford clients I can look at?', a: 'Not yet. My nearest client work is in Epsom, Sutton and Cheam, all on my <a href="portfolio.html">portfolio page</a>, with real results on each.' },
    ],
    cta: { heading: 'Guildford business?<br><em>Let&rsquo;s plan your site.</em>', line: 'One call to start &middot; The words written for you &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ REIGATE */
  reigate: {
    proof: 'Most of my clients came to me after years of word of mouth. Their stories, with real numbers, are on my <a href="portfolio.html">portfolio page</a>.',
    sections: [
      {
        type: 'prose', heading: 'When word of mouth <em>starts to slow</em>',
        paragraphs: [
          'Plenty of established Reigate businesses were built on referrals. That works until the referrals slow down, or until someone who has just moved to Redhill compares three local firms on Google and picks the one with the clearer website.',
          'Two of the businesses I have built sites for ran on word of mouth for years before they had a proper online presence. The website did not replace their reputation. It made it visible to people who had never heard of them.',
        ],
      },
      {
        type: 'areas', heading: 'The borough, <em>town by town</em>',
        intro: 'Reigate and Redhill sit side by side, but people search for each by name. If you cover both, your site should say so clearly.',
        items: [
          ['Reigate', 'The town centre, Bell Street and the High Street'],
          ['Redhill', 'The town centre and the station area'],
          ['Merstham', 'North of Redhill, towards the M25'],
          ['Earlswood', 'Between Redhill and Salfords'],
          ['Horley', 'Towards Gatwick, in the south of the borough'],
          ['Banstead', 'In the north, towards Epsom and Sutton'],
        ],
        after: 'On the Growth package, pages for the areas you cover are planned from keyword research, so each one targets searches people actually make.',
      },
      {
        type: 'price', heading: 'Prices, <em>before we speak</em>',
        paragraphs: [
          'Starter is £299 and Growth is £599, both 40% off for the first 5 bookings. Bookings &amp; Ordering, for businesses that take bookings or payments online, is £1,197 at its ' + LAUNCH.replace('New Year launch price', 'New Year launch price,') + '.',
          'Any of them can be spread over six interest-free monthly payments, and I am not VAT registered.',
        ],
        asideTitle: 'In every package',
        aside: ['The words on the page, written for you', 'The setup Google needs to find you', 'Your Google Business Profile set up or cleaned up', 'A walkthrough call when it goes live'],
      },
      { type: 'faq', heading: 'Reigate businesses<br><em>often ask</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['portfolio.html', 'Client portfolio', 'Businesses that started from word of mouth'], ['pricing.html', 'Full pricing', 'What each package includes']] },
          { heading: 'Nearby', items: [['web-design-epsom.html', 'Epsom case studies &amp; prices', 'Up the A217'], ['web-design-sutton.html', 'Web design in Sutton', 'Past Banstead']] },
        ],
      },
    ],
    faqs: [
      { q: 'My business runs on word of mouth. Is a website worth it?', a: 'Usually, yes. People who are recommended to you still check you online before they call, and a clear site turns more of those recommendations into enquiries. It also reaches people who search for what you do without a name in mind.' },
      { q: 'Do you cover Redhill, Horley and the rest of the borough?', a: 'Yes, and Merstham, Earlswood and Banstead. Most of the work runs over phone and video, and I can meet in person in Reigate if you prefer.' },
      { q: 'How long until my site is live?', a: 'Two to three weeks on Starter, three to four on Growth and four to six on Bookings &amp; Ordering, once I have your deposit, the content call is done and I have your photos.' },
    ],
    cta: { heading: 'Ready for people<br><em>who have not heard of you yet?</em>', line: 'Reigate, Redhill and the borough &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ WIMBLEDON */
  wimbledon: {
    proof: 'Two of my clients work across Wimbledon: C&amp;S Cleaning look after blocks of flats here, and Deep Cleaning by Renata clean homes from Wimbledon to Barnes. <a href="portfolio.html">See their sites</a>',
    sections: [
      {
        type: 'areas', heading: 'Wimbledon is <em>several places at once</em>',
        intro: 'Wimbledon Village and the town centre around the station are different places with different customers, and people search for each. Your site should be clear about which you serve.',
        items: [
          ['Wimbledon Village', 'Independents on the High Street and Church Road'],
          ['Wimbledon town centre', 'The Broadway and around the station'],
          ['South Wimbledon', 'Towards Colliers Wood and Merton'],
          ['Wimbledon Park', 'Towards Southfields'],
          ['Raynes Park', 'West of the town centre'],
          ['Morden and Merton Park', 'The south of the borough'],
        ],
      },
      {
        type: 'client', project: 'renata', where: 'deep and end of tenancy cleaning, Wimbledon to Barnes',
        heading: 'A Wimbledon cleaner, <em>built around the owner</em>',
        paragraphs: [
          'Renata has nearly 15 years&rsquo; experience and a business built on recommendations from happy clients in Wimbledon, Putney, Richmond and Barnes. Her site puts her front and centre, sets out what each type of clean includes, and works in both English and Polish.',
          'Customers can ask for a quote through the form or on WhatsApp, whichever they prefer.',
        ],
        quote: '&ldquo;If you are looking for someone who doesn&rsquo;t just build websites but actually plans your success online, this is the right place.&rdquo;',
        attrib: 'Renata, Owner, from her Google review',
        links: [{ href: 'https://deepcleaningbyrenata.co.uk/', label: 'Visit Renata&rsquo;s site', ext: true }, { href: 'portfolio.html', label: 'See all client work' }],
      },
      {
        type: 'checklist', heading: 'Example: <em>a Wimbledon Village salon</em>',
        paragraphs: [
          'For a salon or studio in the Village, the site&rsquo;s main job is turning a search on a phone into a booking, without anyone needing to answer the phone.',
        ],
        listTitle: 'What it would include',
        items: [
          'Treatments, prices and opening hours at a glance',
          'A page for each main treatment, with photos of the salon',
          'Online booking, on the Bookings &amp; Ordering package',
          'Directions to the Village, matched to the Google Business Profile',
          'Named reviews from real clients',
        ],
      },
      { type: 'faq', heading: 'Questions about<br><em>Wimbledon and Merton</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['seo-wimbledon.html', 'SEO in Wimbledon', 'Ongoing local SEO for Wimbledon businesses'], ['web-design-for-ecommerce.html', 'Bookings and ordering websites', 'Take bookings and payments online']] },
          { heading: 'Nearby', items: [['web-design-kingston.html', 'Web design in Kingston upon Thames', 'West along the A3'], ['web-design-richmond.html', 'Web design in Richmond', 'Richmond, Kew and Twickenham']] },
        ],
      },
    ],
    faqs: [
      { q: 'Do you cover Raynes Park, Morden and the rest of Merton?', a: 'Yes, along with Wimbledon Park, South Wimbledon and Colliers Wood. If you serve several of these, the Growth package gives each one its own page.' },
      { q: 'Do you have clients in Wimbledon?', a: 'Two of my clients work here. Deep Cleaning by Renata clean homes across Wimbledon, Putney, Richmond and Barnes, and C&amp;S Cleaning Services look after communal areas in blocks of flats in Wimbledon. Both sites are on my portfolio page.' },
      { q: 'Can my site take bookings?', a: 'Yes. The Bookings &amp; Ordering package adds online booking with card payments, at £1,197 (' + LAUNCH + ').' },
    ],
    cta: { heading: 'A business in Wimbledon<br><em>or anywhere in Merton?</em>', line: 'I can meet in person in Wimbledon &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ BYFLEET
     SEO-led page: it ranks for "seo west byfleet". */
  byfleet: {
    proof: 'Local SEO from £199 a month, with a report every month showing what was done and what it changed. <a href="seo-services.html">How my SEO works</a>',
    sections: [
      {
        type: 'searches', heading: 'What people in the Byfleets <em>actually search for</em>',
        intro: 'Byfleet and West Byfleet are separate villages, and people search for each by name. These are the kinds of searches a local business here needs to turn up for.',
        items: [
          ['&ldquo;seo west byfleet&rdquo;', 'A page that says plainly you help businesses in West Byfleet get found, not just in &ldquo;Surrey&rdquo;'],
          ['&ldquo;electrician byfleet&rdquo;', 'A service page for the job and the village, with a way to call straight from the results'],
          ['&ldquo;cleaner west byfleet&rdquo;', 'A complete Google Business Profile with the right service areas, so you show in the map results'],
          ['&ldquo;builder pyrford&rdquo;', 'If you work in Pyrford too, a page for it, rather than a list of place names at the bottom of one page'],
        ],
      },
      {
        type: 'seo', heading: 'Local SEO <em>for the Byfleets</em>',
        paragraphs: [
          'Local SEO is a list of practical jobs: making sure Google understands what you do and where, building pages that answer the searches above, keeping your Google Business Profile complete and active, and fixing anything technical that stops pages being found.',
          'On the SEO Retainer I do that every month: I look at which searches your site appears for, write or improve one page where it will help most, check the site for problems, post to your Google Business Profile, and send you a short report you can read in two minutes.',
          '<strong>I do not promise a position on Google</strong>, because nobody outside Google controls that. I promise the work, and if a month passes without it, you do not pay for that month.',
        ],
        asideTitle: 'The SEO Retainer',
        aside: ['£199 a month, no VAT added', 'A 3-month first term, then monthly with 30 days&rsquo; notice', 'Up to an hour of site changes each month', 'Got a site I did not build? A free audit comes first'],
      },
      {
        type: 'areas', heading: 'Where I help <em>around the Byfleets</em>',
        items: [
          ['Byfleet', 'The village centre and High Road'],
          ['West Byfleet', 'Around Station Approach and the parade'],
          ['Pyrford', 'Between West Byfleet and Ripley'],
          ['New Haw', 'Towards Addlestone'],
          ['Brooklands', 'Business parks and offices'],
          ['Weybridge', 'Just across the river'],
        ],
      },
      { type: 'faq', heading: 'SEO questions from<br><em>Byfleet businesses</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['seo-services.html', 'Local SEO services', 'The full picture, with prices'], ['case-study-modernus.html', 'Modernus case study', 'Area pages that brought in 5,000+ appearances in Google']] },
          { heading: 'Nearby', items: [['web-design-woking.html', 'Web design in Woking', 'The rest of the borough'], ['web-design-guildford.html', 'Web design in Guildford', 'Further into west Surrey']] },
        ],
      },
    ],
    faqs: [
      { q: 'Is Byfleet big enough for SEO to be worth it?', a: 'It depends on your business more than the size of the village. If people search for what you do in Byfleet, West Byfleet or nearby, being found for those searches is worth having. I look at real search data before recommending anything, and if the monthly plan is not worth it for you, I will say so.' },
      { q: 'Do you cover West Byfleet as well as Byfleet?', a: 'Yes. They are separate villages and people search for them separately, so if you serve both, your site should target both rather than blurring them into one.' },
      { q: 'Can you do SEO on a website someone else built?', a: 'Yes, after a free audit. I will tell you plainly whether the site can be worked with. If it can, the retainer is the same £199 a month; if it is holding you back, I will recommend a rebuild instead.' },
    ],
    cta: { heading: 'Want to be found<br><em>in Byfleet and West Byfleet?</em>', line: 'A free look at where you stand now &middot; £199 a month if we go ahead' },
  },

  /* ------------------------------------------------------------ WOKING */
  woking: {
    proof: 'My client sites appear in Google search thousands of times a month, starting from pages written for the searches people make. <a href="portfolio.html">See the results</a>',
    sections: [
      {
        type: 'searches', heading: 'How people in Woking <em>look for a business</em>',
        intro: 'People search for a service and a place. These are searches Woking businesses need to appear for, and what the website needs to answer each one.',
        items: [
          ['&ldquo;web design woking&rdquo;', 'A business owner looking for a local designer, who wants to see real work and prices'],
          ['&ldquo;seo woking&rdquo;', 'Someone with a website that brings in nothing, looking for help getting found'],
          ['&ldquo;plumber horsell&rdquo;', 'A homeowner with a problem now, who needs a phone number on the first screen'],
          ['&ldquo;cleaner knaphill&rdquo;', 'Someone comparing two or three local cleaners on price and reviews'],
        ],
      },
      {
        type: 'prose', heading: 'A borough of <em>villages as well as a town</em>',
        paragraphs: [
          'Woking is more than the town centre around Victoria Place and the Peacocks. Most of the borough lives in places like Horsell, Knaphill, St Johns, Goldsworth Park, Sheerwater and Old Woking, and people search for those names.',
          'For a business that covers several of them, the Growth package adds a page for each area you genuinely serve, planned from keyword research. A page per village with only the name changed would not help, so each one says something real about the work you do there.',
        ],
      },
      {
        type: 'seo', heading: 'Ongoing SEO <em>for Woking businesses</em>',
        paragraphs: [
          'A new website gets the setup right. Staying visible takes regular work, and that is what the SEO Retainer is for. Each month I check which Woking searches your site turns up for, add or improve the page most likely to bring in enquiries, fix anything broken or slow, and keep your Google Business Profile active.',
          'You get a short monthly report: clicks, enquiries and what I am doing next. I will not guarantee a ranking, but I do guarantee the work: miss a month and it is free.',
          'More on how it works: <a href="seo-services.html">my local SEO services</a>, or nearby, <a href="web-design-byfleet.html">local SEO in Byfleet and West Byfleet</a>.',
        ],
        asideTitle: 'At a glance',
        aside: ['£199 a month, not VAT registered', 'First term 3 months, then rolling with 30 days&rsquo; notice', 'An hour of site changes a month included', 'Free audit for a site I did not build'],
      },
      {
        type: 'checklist', heading: 'Example: <em>a Woking plumber</em>',
        paragraphs: ['A plumber covering Woking and the villages around it needs to be found for the job and the place, and to make calling easy from a phone.'],
        listTitle: 'The site would have',
        items: [
          'A home page with the areas covered and a call button',
          'A page for each main job, such as boiler repairs or bathroom fitting',
          'Area pages where there is real demand, such as Horsell or Knaphill',
          'Photos of finished work and named reviews',
          'A short quote form and click-to-call',
        ],
      },
      { type: 'faq', heading: 'Questions about<br><em>working in Woking</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['seo-services.html', 'Local SEO services', 'What the monthly work includes'], ['web-design-for-trades.html', 'Websites for trades', 'Plumbers, electricians, builders and more']] },
          { heading: 'Nearby', items: [['web-design-byfleet.html', 'SEO in Byfleet &amp; West Byfleet', 'The Byfleets'], ['web-design-guildford.html', 'Web design in Guildford', 'Down the A320']] },
        ],
      },
    ],
    faqs: [
      { q: 'Do you work with businesses across the Borough of Woking?', a: 'Yes, including Horsell, Knaphill, St Johns, Sheerwater, Byfleet and West Byfleet. Most of the work happens over phone and video, and I can meet in person in Woking if you would rather.' },
      { q: 'Should my site have a page for every village I cover?', a: 'Only for the ones you genuinely serve and can say something useful about. A page per village with the name swapped is thin content, and Google treats it that way. I plan these pages from keyword research, so each one targets searches people actually make.' },
      { q: 'Do you offer ongoing SEO for Woking businesses?', a: 'Yes. The SEO Retainer is £199 a month, with a 3-month first term and then 30 days&rsquo; notice. Each month: a look at your search data, one new or improved page, technical checks, Google Business Profile posts and a report. If a month passes without that work, that month is free.' },
    ],
    cta: { heading: 'Woking or one of<br><em>its villages?</em>', line: 'Websites and local SEO &middot; Prices on the site &middot; I can meet in Woking' },
  },

  /* ------------------------------------------------------------ KINGSTON */
  kingston: {
    proof: 'C&amp;S Cleaning look after blocks of flats in Kingston, and their new site appeared in Google search over 5,000 times in its first three months. <a href="case-study-cs-cleaning.html">Read the case study</a>',
    sections: [
      {
        type: 'prose', heading: 'Kingston upon Thames, <em>not just &ldquo;Kingston&rdquo;</em>',
        paragraphs: [
          'People searching here type the full name: &ldquo;web design Kingston upon Thames&rdquo;, &ldquo;website design Kingston upon Thames&rdquo;. A site that only ever says &ldquo;Kingston&rdquo; can miss them, and so can one that never mentions the parts of the borough it covers.',
          'Kingston businesses are not all shopfronts near the Bentall Centre and the Market Place. Plenty run from a van or a small office and cover Surbiton, New Malden, Tolworth and Chessington, and their site needs to say so plainly.',
        ],
      },
      {
        type: 'areas', heading: 'The Royal Borough, <em>area by area</em>',
        items: [
          ['Kingston town centre', 'The Market Place, the riverside and the shopping streets'],
          ['Norbiton', 'East of the town centre'],
          ['Surbiton', 'Victoria Road and Brighton Road'],
          ['New Malden', 'The High Street and Coombe Road'],
          ['Tolworth', 'Along the A3 towards Chessington'],
          ['Chessington', 'The south of the borough'],
        ],
      },
      {
        type: 'client', project: 'cs', where: 'communal cleaning, working in Kingston',
        heading: 'A client <em>working across the borough</em>',
        paragraphs: [
          'C&amp;S Cleaning Services clean the communal areas of blocks of flats in Kingston, as well as Epsom, Sutton and Wimbledon. Their buyers are managing agents and landlords, who check a contractor online before they call.',
          'They started with no website and no Google presence. In three months the new site appeared in Google search over 5,000 times, brought in around 50 clicks, and is generating enquiries.',
        ],
        links: [{ href: 'case-study-cs-cleaning.html', label: 'Read the case study' }],
      },
      {
        type: 'seo', heading: 'Local SEO <em>in Kingston upon Thames</em>',
        paragraphs: [
          'Getting found in Kingston upon Thames takes more than one good page. On the SEO Retainer, every month I look at the searches your site is appearing for across the borough, publish or rewrite the page with the best chance of bringing in work, run checks for anything broken or slow, and post to your Google Business Profile.',
          'The monthly report shows what was done and what it changed, in plain terms. Nobody can promise you a place on Google, and I do not; if I miss a month&rsquo;s work, that month costs nothing.',
          'See <a href="seo-services.html">my local SEO services</a>, or nearby, <a href="web-design-surbiton.html">local SEO in Surbiton</a>.',
        ],
        asideTitle: 'The retainer in short',
        aside: ['£199 a month, with nothing added for VAT', '3 months to start, then 30 days&rsquo; notice', 'Up to 1 hour of changes to your site a month', 'A free audit first if I did not build your site'],
      },
      { type: 'faq', heading: 'Questions from<br><em>Kingston businesses</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['case-study-cs-cleaning.html', 'C&amp;S case study', 'A client working in Kingston'], ['web-design-for-ecommerce.html', 'Bookings and ordering websites', 'For clinics, salons and studios']] },
          { heading: 'In and around the borough', items: [['web-design-surbiton.html', 'Web design in Surbiton', 'Part of the Royal Borough'], ['web-design-richmond.html', 'Web design in Richmond', 'Upriver'], ['web-design-wimbledon.html', 'Web design in Wimbledon', 'East along the A3']] },
        ],
      },
    ],
    faqs: [
      { q: 'Do you cover Surbiton, New Malden and the rest of the borough?', a: 'Yes, across the Royal Borough of Kingston upon Thames, including Norbiton, Tolworth and Chessington, and into Richmond and Wimbledon. Most of the work runs over phone and video, and I can meet in Kingston if you prefer.' },
      { q: 'Should my site say &ldquo;Kingston&rdquo; or &ldquo;Kingston upon Thames&rdquo;?', a: 'Both, naturally. People search with the full name as well as the short one, so the site should use the full name where it reads well, such as in headings and your Google Business Profile, and name the parts of the borough you cover.' },
      { q: 'Do you offer ongoing SEO for Kingston upon Thames businesses?', a: 'Yes, on the SEO Retainer at £199 a month: a monthly review of your search data, one new or improved page, checks for problems, Google Business Profile posts and a short report. The first term is 3 months, then 30 days&rsquo; notice.' },
    ],
    cta: { heading: 'A business in<br><em>Kingston upon Thames?</em>', line: 'Websites and local SEO across the Royal Borough &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ RICHMOND */
  richmond: {
    proof: 'Deep Cleaning by Renata, one of my clients, serve homes in Richmond and Barnes, with a site in both English and Polish. <a href="portfolio.html">See their site</a>',
    sections: [
      {
        type: 'checklist', heading: 'Regulars <em>and first-time visitors</em>',
        paragraphs: [
          'Richmond businesses often serve two groups at once: residents who already know them, and visitors who find them on a phone while they are nearby, whether that is on Richmond Hill, in Kew or by the river in Twickenham.',
          'Regulars want up-to-date hours, prices and a quick way to book. Visitors want to know straight away what you are, where you are and whether you are open. A good site, and a Google Business Profile that matches it, does both.',
        ],
        listTitle: 'For a Richmond shop, café or salon',
        items: [
          'Opening hours that are always right, on the site and on Google',
          'Directions and a map link that work first time',
          'Prices or menus visible without downloading anything',
          'Online booking where it saves you phone calls',
          'Recent photos, so people know what to expect',
        ],
      },
      {
        type: 'areas', heading: 'Across <em>Richmond upon Thames</em>',
        items: [
          ['Richmond', 'The town centre, the Green and Richmond Hill'],
          ['Kew', 'Around the station and Kew Green'],
          ['Twickenham', 'The town centre and the riverside'],
          ['Teddington', 'The High Street and Broad Street'],
          ['Ham and Petersham', 'Between Richmond and Kingston'],
          ['Barnes and East Sheen', 'The north-east of the borough'],
        ],
      },
      {
        type: 'seo', heading: 'Local SEO <em>in Richmond upon Thames</em>',
        paragraphs: [
          'People search for SEO help here by name: &ldquo;SEO Richmond&rdquo;, &ldquo;SEO services Richmond&rdquo;, &ldquo;SEO Richmond upon Thames&rdquo;. If your own customers search the same way for what you sell, that is what the SEO Retainer is for.',
          'Every month I review how your site is doing in search, write a new page or improve one that is close to bringing in work, check for technical problems, and keep your Google Business Profile up to date with posts and reviews. You get a short report on what changed.',
          'There is no ranking guarantee, from me or anyone honest. The guarantee is the work: if I miss a month, you do not pay for it. <a href="seo-services.html">More on my local SEO</a>, or see <a href="web-design-kingston.html">web design in Kingston upon Thames</a> next door.',
        ],
        asideTitle: 'What it costs',
        aside: ['£199 a month; I am not VAT registered', 'First 3 months, then monthly with 30 days&rsquo; notice', 'Up to an hour of website changes included', 'Free audit for websites I did not build'],
      },
      { type: 'faq', heading: 'Richmond businesses<br><em>ask me</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['services.html', 'Google Business Profile setup', 'Also available on its own, £149'], ['web-design-for-ecommerce.html', 'Bookings and ordering websites', 'Take bookings online']] },
          { heading: 'Nearby', items: [['web-design-kingston.html', 'Web design in Kingston upon Thames', 'Downriver'], ['web-design-wimbledon.html', 'Web design in Wimbledon', 'Across Richmond Park']] },
        ],
      },
    ],
    faqs: [
      { q: 'Is a Google Business Profile more important than a website?', a: 'For shops, cafés and restaurants, they matter about equally, and they work best when they agree. I set up or tidy your profile as part of every website, and on its own it costs £149.' },
      { q: 'Do you cover Twickenham, Kew and the rest of the borough?', a: 'Yes, including Teddington, Ham, Barnes and East Sheen. Most of the work runs over phone and video, and I can meet in person in Richmond if you prefer.' },
      { q: 'Do you offer ongoing SEO for Richmond businesses?', a: 'Yes. The SEO Retainer is £199 a month after a 3-month first term, then 30 days&rsquo; notice: search data reviewed, one new or improved page, technical checks, Google Business Profile posts and a short monthly report.' },
    ],
    cta: { heading: 'Richmond, Kew<br><em>or Twickenham?</em>', line: 'Websites, Google Business Profiles and local SEO &middot; Prices on the site' },
  },

  /* ------------------------------------------------------------ SURBITON */
  surbiton: {
    proof: 'Websites from £299, with the words written for you and the setup Google needs included. <a href="pricing.html">See the packages</a>',
    sections: [
      {
        type: 'prose', heading: 'Where Surbiton <em>and Kingston overlap</em>',
        paragraphs: [
          'Surbiton sits inside the Royal Borough of Kingston upon Thames, and customers search for both names. If you serve both, your site should say so clearly, with the areas you actually cover, rather than picking one and hoping.',
          'Around the station, Victoria Road and Brighton Road, most businesses are independents: cafés, salons, shops and small practices. Further out, in Tolworth, Berrylands and the Dittons, it is more often trades and home services covering a patch of streets.',
        ],
      },
      {
        type: 'cards', heading: 'What a Surbiton site <em>needs to do</em>',
        items: [
          ['Independents near the station', 'Opening hours, location and photos that match your Google Business Profile, so people walking past at lunchtime find you open.'],
          ['Trades and home services', 'A page for each main job and the areas you cover, from Tolworth to Long Ditton, with a call button on every page.'],
          ['Clinics and studios', 'Treatments explained clearly and online booking, so new clients can book in the evening without calling.'],
        ],
      },
      {
        type: 'seo', heading: 'Local SEO <em>in Surbiton</em>',
        paragraphs: [
          'The website gives you the groundwork. To keep moving up for Surbiton searches, the SEO Retainer adds monthly work: I review your Google Search Console and Bing data, publish one new page or rewrite an existing one where it will help most, check the site for problems, and keep your Google Business Profile active.',
          'Each month you get a short report on clicks, enquiries and what is next. I do not promise rankings, because nobody outside Google controls them. I promise the work, and a month without it is a month you do not pay for.',
          '<a href="seo-services.html">More about my local SEO services</a>.',
        ],
        asideTitle: 'The SEO Retainer at a glance',
        aside: ['£199 a month, and I am not VAT registered', 'A 3-month first term, then rolling monthly with 30 days&rsquo; notice', 'Up to 1 hour of site changes a month included', 'Free audit first for a site I did not build'],
      },
      { type: 'faq', heading: 'Questions from<br><em>Surbiton businesses</em>' },
      {
        type: 'links', groups: [
          { heading: 'Related', items: [['pricing.html', 'Packages and prices', 'From £299'], ['web-design-for-trades.html', 'Websites for trades', 'Quote-ready sites for local trades']] },
          { heading: 'The rest of the borough', items: [['web-design-kingston.html', 'Web design in Kingston upon Thames', 'The town centre and beyond'], ['web-design-richmond.html', 'Web design in Richmond', 'Up the river']] },
        ],
      },
    ],
    faqs: [
      { q: 'Should my site target Surbiton or Kingston?', a: 'The areas you genuinely serve. If that is both, the site can cover both with separate pages on the Growth package, each written for the searches people make there.' },
      { q: 'Do you cover Tolworth, Berrylands and the Dittons?', a: 'Yes, and Long Ditton, Thames Ditton and the rest of the Royal Borough. I can meet in person in Surbiton if you prefer, though most of the work runs over phone and video.' },
      { q: 'Do you offer ongoing SEO for Surbiton businesses?', a: 'Yes. The SEO Retainer is £199 a month: a monthly review of your search data, one new or improved page, a technical pass, Google Business Profile posts and review management, and a report. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. <a href="seo-services.html">More about local SEO</a>.' },
    ],
    cta: { heading: 'An independent<br><em>in Surbiton?</em>', line: 'From £299 &middot; The words written for you &middot; One person from start to finish' },
  },
};
