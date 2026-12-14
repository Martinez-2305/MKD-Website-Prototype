/* MartKam Digital: per-town content for the location pages.
 *
 * Only what genuinely differs between towns lives here: the headline and
 * benefit, the introduction, the areas and business types, which projects
 * lead, the town's own FAQs and which pages it links to. Prices, package
 * inclusions, the process, measurement and the shared FAQs are in
 * build-location-pages.mjs, written once from pricing.html so they cannot
 * drift apart between pages.
 *
 * FACT POLICY
 * - No invented statistics, clients, offices or results. The only results
 *   quoted anywhere are the C&S case study figures and the clients' own words.
 * - No local-history filler and no "easy to rank here" claims. Local detail is
 *   limited to the places a business here would actually cover and the kind
 *   of businesses that operate there.
 * - Where I am based and how meetings work must match pricing.html: most
 *   work is remote, and I meet in person where that is practical.
 * - First person, and no em dashes.
 */

export const TOWNS = [
  /* ---------------------------------------------------------------- 1 */
  {
    slug: 'woking',
    town: 'Woking',
    fullName: 'Woking',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    focus: 'design',

    title: 'Web Design Woking | Websites with Local SEO | MartKam Digital',
    description:
      'Web design for Woking businesses, with local SEO setup in every build. Copy written for you, published prices from £299, and one person doing the work.',
    ogDescription:
      'Websites for Woking businesses, with the copy and local SEO setup included. Prices published up front.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Woking, Surrey.',

    crumb: 'Web design in Woking',
    h1: 'Web design for Woking and the villages around it',
    benefit: 'A website that says clearly what you do, and brings in enquiries from people searching nearby.',
    heroCopy:
      'I design and build websites for businesses across Woking and the villages around it. Every site includes the words, the SEO setup and a contact form that reaches you, and the prices are published before you get in touch.',
    role: 'Based in Epsom, building websites for Woking businesses',

    projects: ['cs', 'stpauls', 'modernus'],
    includedHeading: 'Website design <em>for Woking businesses</em>',
    structure: {
      title: 'Example: a site for a Woking plumber',
      items: [
        'Home page: what you do, the areas you cover and a call button',
        'A page for each main job, such as boiler repairs or bathroom fitting',
        'Area pages only where there is real demand, such as Woking, Horsell or Knaphill',
        'Photos of finished work and named reviews',
        'Contact page with click-to-call and a short quote form',
      ],
    },

    introLabel: 'Website design in Woking',
    introHeading: 'What I build for <em>Woking businesses</em>',
    intro: [
      'Most of the businesses I work with sell a service: trades, cleaning, decorating, clinics and small professional firms. Their website has three jobs. Tell a visitor straight away what you do and where you work. Show enough proof to earn their trust. Make contacting you easy on a phone.',
      'For a Woking business that usually means a clear home page, a page for each main service, and pages for the areas you actually cover, whether that is the town centre, Horsell, Knaphill, Goldsworth Park or the Byfleets. Location and service pages come with the <a href="pricing.html">Growth package</a>, because they are the pages that match what people type into Google.',
      'I write the copy for you from one 30-minute call, so there is no blank page waiting for you. Then I set up the SEO setup: page titles, descriptions, headings, schema, a sitemap submitted to Google Search Console, and your Google Business Profile set up or tidied.',
    ],
    whoFor: [
      'Trades and home services taking calls and quote requests',
      'Cleaning companies, domestic and commercial',
      'Clinics, salons and studios that need online bookings',
      'Small professional practices that are mostly found by referral',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and the one call that has to happen is the 30-minute content call. If you would rather meet in person in Woking, tell me and I will arrange it.',

    // Ongoing SEO, from the SEO Retainer terms on pricing.html and seo-services.html.
    seoSection: {
      heading: 'Local SEO <em>in Woking</em>',
      paragraphs: [
        'A new website gives you the SEO setup. The SEO Retainer is the ongoing work that builds on it, at £199 a month. Each month I review your Google Search Console and Bing Webmaster Tools data to see which searches bring clicks and which sit just off page one. Then I publish one new page aimed at the best opportunity, or rewrite an existing one if that will move faster, run a technical pass and keep your Google Business Profile active with posts and review management.',
        'You get a plain-English report showing clicks, enquiries and what changes next month. <strong>I do not promise rankings</strong>, because nobody outside Google controls them. I promise the work, and if a month passes without it, that month is free.',
        'It is available with a Growth or Bookings &amp; Ordering site, or on a site I did not build after a free audit. <a href="seo-services.html">More about my local SEO services</a>, and nearby, my page on <a href="web-design-byfleet.html">local SEO in Byfleet and West Byfleet</a>.',
      ],
      asideTitle: 'The SEO Retainer at a glance',
      aside: [
        '£199 a month, and I am not VAT registered',
        'A 3-month first term, then rolling monthly with 30 days&rsquo; notice',
        'Up to 1 hour of site changes a month included',
        'Free audit first for a site I did not build',
      ],
    },

    faqs: [
      {
        q: 'Do you work with businesses across the Borough of Woking?',
        a: 'Yes, including Horsell, Knaphill, St Johns, Sheerwater, Byfleet and West Byfleet, and with firms in Guildford, Weybridge and further afield. Most of the work happens over phone and video, so where you are matters less than whether we can talk.',
      },
      {
        q: 'Should my site have a page for every area I cover?',
        a: 'Only for areas you genuinely serve and can say something useful about. A page per village with the name swapped is thin content, and Google treats it that way. On the Growth package I plan these pages from keyword research, so each one targets searches people actually make.',
      },
      {
        q: 'Do you offer ongoing SEO for Woking businesses?',
        a: 'Yes. The SEO Retainer is £199 a month: a monthly review of your search data, one new or improved page, a technical pass, Google Business Profile posts and review management, and a plain-English report. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. I do not promise rankings, only the work, and if a month passes without it, that month is free. <a href="seo-services.html">More about local SEO</a>.',
      },
    ],

    relatedAreas: ['byfleet', 'guildford', 'kingston', 'epsom'],
    relatedServices: ['trades', 'cleaning', 'casestudy', 'pricing'],
  },

  /* ---------------------------------------------------------------- 2 */
  {
    slug: 'byfleet',
    town: 'Byfleet',
    placeName: 'Byfleet & West Byfleet',
    fullName: 'Byfleet and West Byfleet',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    // Search Console showed SEO-led demand here, so this page leads on SEO.
    focus: 'seo',

    // Retitled 2026-11-07: ranks 3.5 for "seo west byfleet" with no clicks, so
    // the snippet now leads with that search. Keep the URL: it holds the ranking.
    title: 'SEO West Byfleet & Byfleet | Local SEO Services | MartKam Digital',
    description:
      'Local SEO for Byfleet and West Byfleet businesses: keyword research, a new page every month, Google Business Profile and plain-English reports. From £199 a month.',
    ogDescription:
      'Local SEO and web design for Byfleet and West Byfleet businesses, with the work and the numbers visible to you.',
    schemaDescription:
      'Local SEO and web design for businesses in Byfleet and West Byfleet, Surrey.',

    crumb: 'Local SEO in Byfleet & West Byfleet',
    h1: 'Local SEO and web design in Byfleet &amp; West Byfleet',
    benefit: 'Be visible when people nearby search for what you do, with a site that makes contacting you easy.',
    heroCopy:
      'I set up and run local SEO for businesses in Byfleet, West Byfleet and the surrounding area, and build the websites that work depends on. On the monthly plan, you get a plain-English report showing what was done and what it changed.',
    role: 'Based in Epsom, working with Byfleet and West Byfleet businesses',

    projects: ['cs', 'modernus', 'stpauls'],
    structure: {
      title: 'Example: SEO for an electrician in the Byfleets',
      items: [
        'Keyword research: which jobs people search for, and which places they name',
        'Separate pages for Byfleet and West Byfleet, plus Pyrford if you work there',
        'Service pages for the jobs worth winning, such as rewires or EV chargers',
        'Google Business Profile categories and service areas to match',
        'A monthly report on which pages are gaining searches and clicks',
      ],
    },

    introLabel: 'Local SEO in Byfleet & West Byfleet',
    introHeading: 'What local SEO <em>actually involves</em>',
    intro: [
      'Local SEO is not a trick or a single setting. It is a list of specific jobs: making sure Google understands what you do and where, building pages that answer the searches people really make, keeping your Google Business Profile complete and active, and fixing the technical problems that stop pages being found.',
      'Byfleet and West Byfleet are separate villages with their own centres, and people search for each by name. If you serve both, along with places like Pyrford, New Haw or Weybridge, your site should say so plainly, on pages written for those searches rather than one page with a list of place names at the bottom.',
      '<strong>I do not promise a ranking position</strong>, and nobody honest can. What I can show you is the work and the numbers: which searches your site appears for, how many people click through, and how many enquiries arrive. The section on measurement below explains where each of those numbers comes from.',
    ],
    whoFor: [
      'Trades and callout services covering the Byfleets, Pyrford and Weybridge',
      'Cleaning and home-service businesses',
      'Local shops, cafés and salons with a Google Business Profile to look after',
      'Businesses with a website that looks fine but brings in nothing',
    ],
    meeting:
      'I am based in Epsom. Most of the work runs over phone and video, and monthly SEO reports are written to be read without a call. If you would rather meet in person, tell me and I will arrange it.',

    faqs: [
      {
        q: 'Is Byfleet big enough for SEO to be worth it?',
        a: 'That depends on your business more than the size of the village. If people search for what you do in Byfleet, West Byfleet or nearby, being visible for those searches is worth having. I look at real search data for your service before recommending anything, and if the monthly plan is not worth it for you, I will say so.',
      },
      {
        q: 'What is the difference between the SEO setup and the monthly SEO plan?',
        a: 'Every site I build includes the SEO setup: titles, descriptions, headings, schema, a sitemap and Search Console set up in your name, plus your Google Business Profile. Growth adds keyword research and location and service pages. The SEO Retainer is the ongoing work after launch, at £199 a month: a search data review, one new or rewritten page, a technical pass, Google Business Profile posts and review management, and a plain-English report.',
      },
      {
        q: 'Can you do SEO on a website someone else built?',
        a: 'Yes, after a free audit. I look at the site and tell you plainly whether it can be worked with. If it can, the SEO Retainer is the same £199 a month, as long as I can make changes to the site. If it is holding you back, I will say so and recommend a rebuild instead. <a href="seo-services.html">More on SEO for existing sites</a>.',
      },
      {
        q: 'Do you cover West Byfleet as well as Byfleet?',
        a: 'Yes. They are distinct villages and people search for them separately, so if you serve both, the site should target both rather than blurring them into one.',
      },
    ],

    relatedAreas: ['woking', 'guildford', 'kingston', 'epsom'],
    relatedServices: ['seo', 'trades', 'casestudy', 'pricing'],
  },

  /* ---------------------------------------------------------------- 3 */
  {
    slug: 'kingston',
    town: 'Kingston',
    fullName: 'Kingston upon Thames',
    region: 'South West London',
    geoRegion: 'GB-KTT',
    focus: 'design',

    title: 'Web Design Kingston upon Thames | Local SEO | MartKam Digital',
    description:
      'Web design for Kingston upon Thames businesses: shops, trades, clinics and service firms. Copy and local SEO setup included, prices published from £299.',
    ogDescription:
      'Websites for shops, trades and service businesses in Kingston upon Thames, with local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Kingston upon Thames, South West London.',

    crumb: 'Web design in Kingston',
    h1: 'Web design for Kingston upon Thames businesses',
    benefit: 'Clear, fast websites for shops, trades and service businesses across Kingston upon Thames.',
    heroCopy:
      'Whether you run a shop in the town centre, a van covering the borough, or a clinic or studio taking bookings, I build a site that explains what you do, shows your work and makes it easy to get in touch. The copy and SEO setup are included.',
    role: 'Based in Epsom, building websites for Kingston businesses',

    projects: ['modernus', 'cs', 'stpauls'],
    includedHeading: 'Website design in <em>Kingston upon Thames</em>',
    structure: {
      title: 'Example: a site for a Kingston clinic',
      items: [
        'Home page: the treatments, who they suit and how to book',
        'A page for each treatment, written for the questions patients ask',
        'Online booking with availability rules, on the Bookings &amp; Ordering package',
        'About the practitioners, with qualifications',
        'Location details for Kingston and Surbiton, matched to the Google Business Profile',
      ],
    },

    introLabel: 'Website design in Kingston',
    introHeading: 'Sites for shops, trades <em>and service businesses</em>',
    intro: [
      'Kingston businesses are not all shopfronts. Plenty of people searching here want a plumber in Surbiton, a cleaner in New Malden or a decorator in Tolworth, and the businesses that serve them run from a van or a small office rather than a high street unit.',
      'The website has a different job in each case. A trade needs quick calls and quote requests from a phone. A clinic, salon or studio usually needs bookings, which the <a href="web-design-for-ecommerce.html">Bookings &amp; Ordering package</a> covers. A shop or café needs its opening hours, location and Google Business Profile kept right as much as it needs a website.',
      'In every case I write the copy with you on a single call, build the site by hand rather than on a page builder, and set up the SEO setup so Google can understand what you do and where you do it.',
    ],
    whoFor: [
      'Trades and home services covering Kingston, Surbiton and New Malden',
      'Shops, cafés and restaurants in and around the town centre',
      'Clinics, salons and studios taking bookings',
      'Cleaning and property-services firms',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video. If you would rather meet in person in Kingston, tell me and I will arrange it.',

    // Ongoing SEO, from the SEO Retainer terms on pricing.html and seo-services.html.
    seoSection: {
      heading: 'Local SEO <em>in Kingston upon Thames</em>',
      paragraphs: [
        'A new website gives you the SEO setup. The SEO Retainer is the ongoing work that builds on it, at £199 a month. Each month I review your Google Search Console and Bing Webmaster Tools data to see which searches bring clicks and which sit just off page one. Then I publish one new page aimed at the best opportunity, or rewrite an existing one if that will move faster, run a technical pass and keep your Google Business Profile active with posts and review management.',
        'You get a plain-English report showing clicks, enquiries and what changes next month. <strong>I do not promise rankings</strong>, because nobody outside Google controls them. I promise the work, and if a month passes without it, that month is free.',
        'It is available with a Growth or Bookings &amp; Ordering site, or on a site I did not build after a free audit. <a href="seo-services.html">More about my local SEO services</a>, and nearby, my page on <a href="web-design-surbiton.html">local SEO in Surbiton</a>.',
      ],
      asideTitle: 'The SEO Retainer at a glance',
      aside: [
        '£199 a month, and I am not VAT registered',
        'A 3-month first term, then rolling monthly with 30 days&rsquo; notice',
        'Up to 1 hour of site changes a month included',
        'Free audit first for a site I did not build',
      ],
    },

    faqs: [
      {
        q: 'Do you work with trades and service businesses, or only shops?',
        a: 'Mostly trades and service businesses, in fact. The three sites on this page are for two cleaning companies and a decorating firm. I also build for shops, cafés, salons and clinics, and the Bookings &amp; Ordering package covers taking bookings and payments online.',
      },
      {
        q: 'Do you cover Surbiton, New Malden and the rest of the borough?',
        a: 'Yes. I work across the Royal Borough of Kingston upon Thames, including Surbiton, New Malden, Tolworth and Chessington, and with businesses in Richmond and Wimbledon. Most of the work runs over phone and video.',
      },
      {
        q: 'Do you offer ongoing SEO for Kingston upon Thames businesses?',
        a: 'Yes. The SEO Retainer is £199 a month: a monthly review of your search data, one new or improved page, a technical pass, Google Business Profile posts and review management, and a plain-English report. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. I do not promise rankings, only the work, and if a month passes without it, that month is free. <a href="seo-services.html">More about local SEO</a>.',
      },
    ],

    relatedAreas: ['surbiton', 'richmond', 'wimbledon', 'epsom'],
    relatedServices: ['trades', 'ecommerce', 'cleaning', 'pricing'],
  },

  /* ---------------------------------------------------------------- 4 */
  {
    slug: 'wimbledon',
    town: 'Wimbledon',
    fullName: 'Wimbledon',
    region: 'South West London',
    geoRegion: 'GB-MRT',
    focus: 'design',

    title: 'Web Design Wimbledon | Local SEO | MartKam Digital',
    description:
      'Web design for businesses in Wimbledon and across Merton, with copy and local SEO setup included. Published prices from £299.',
    ogDescription:
      'Websites for Wimbledon and Merton businesses, with copy and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Wimbledon, South West London.',

    crumb: 'Web design in Wimbledon',
    h1: 'Web design for Wimbledon Village, the town centre and Merton',
    benefit: 'A website that tells local customers what you do and where, and makes getting in touch simple.',
    heroCopy:
      'I build websites for businesses in Wimbledon Village, the town centre and the rest of Merton. I write the words, set up what Google needs, and you can see every price before we talk.',
    role: 'Based in Epsom, building websites for Wimbledon businesses',

    projects: ['modernus', 'stpauls', 'cs'],
    structure: {
      title: 'Example: a site for a Wimbledon Village salon',
      items: [
        'Home page: the treatments, prices and opening hours at a glance',
        'A page for each main treatment, with photos of the salon',
        'Online booking so appointments do not depend on answering the phone',
        'Directions to the Village, matched to the Google Business Profile',
        'Named reviews from real clients',
      ],
    },

    introLabel: 'Website design in Wimbledon',
    introHeading: 'Say where you are, <em>and who you serve</em>',
    intro: [
      'I offer website design for businesses in Wimbledon and Merton, from independents in the Village to trades covering the whole borough. Wimbledon Village and the town centre around the station are different places with different customers, and people often search for them by name. A site that names the area you actually work in, and the neighbourhoods you cover such as Raynes Park, Morden or Merton Park, gives Google and your customers a clearer picture than one that just says "London".',
      'For a service business, the site needs a page for each main service and a simple way to call or send an enquiry. For a shop, café or salon, it needs accurate hours, location and a Google Business Profile that matches the site.',
    ],
    whoFor: [
      'Independent shops, cafés and salons',
      'Trades and home services across Merton',
      'Clinics and studios taking bookings',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and I can meet in person in Wimbledon if you prefer.',

    faqs: [
      {
        q: 'Do you cover Raynes Park, Morden and the rest of Merton?',
        a: 'Yes. I work with businesses across the London Borough of Merton, and in neighbouring Kingston and Richmond.',
      },
    ],

    relatedAreas: ['kingston', 'richmond', 'surbiton', 'sutton'],
    relatedServices: ['trades', 'ecommerce', 'pricing', 'casestudy'],
  },

  /* ---------------------------------------------------------------- 5 */
  {
    slug: 'guildford',
    town: 'Guildford',
    fullName: 'Guildford',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    focus: 'design',

    title: 'Web Design Guildford | Local SEO | MartKam Digital',
    description:
      'Web design for Guildford businesses, with copy and local SEO setup included. Published prices from £299, and one person doing the work.',
    ogDescription:
      'Websites for Guildford businesses, with copy and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Guildford, Surrey.',

    crumb: 'Web design in Guildford',
    h1: 'Web design for Guildford businesses',
    benefit: 'A clear, credible website that explains what you do and turns visits into enquiries.',
    heroCopy:
      'I build websites for businesses in Guildford and the villages around it, from trades and cleaning firms to clinics and professional practices. Copy and SEO setup are included in every package.',
    role: 'Based in Epsom, building websites for Guildford businesses',

    projects: ['cs', 'stpauls', 'modernus'],
    structure: {
      title: 'Example: a site for a Guildford accountancy practice',
      items: [
        'Home page: who you work with and what you do for them',
        'A page for each service, such as tax returns, bookkeeping or payroll',
        'How pricing works, even if the prices are quoted',
        'Team page with qualifications and a photo of each person',
        'Contact page with a short enquiry form and office location',
      ],
    },

    introLabel: 'Website design in Guildford',
    introHeading: 'Built for how your <em>customers decide</em>',
    intro: [
      'Many Guildford businesses sell to people who compare two or three firms before they pick up the phone, whether that is a homeowner choosing a trade or another business choosing a supplier. The site has to answer their questions before they ask: what you do, where you work, what it costs or how pricing works, and what past customers said.',
      'The website design itself follows from that: clear service pages, your prices or how pricing works, proof from past clients, and a quick way to get in touch. If you cover more than the town itself, such as Godalming, Cranleigh or the villages along the A3, the Growth package adds pages for those areas, planned from keyword research rather than guesswork. The local SEO setup is included either way.',
    ],
    whoFor: [
      'Trades and home services',
      'Professional practices and B2B suppliers',
      'Clinics, salons and studios taking bookings',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and I can meet in person in Guildford if you prefer.',

    faqs: [
      {
        q: 'Do you cover Woking, Godalming and the rest of west Surrey?',
        a: 'Yes. I work with businesses across Guildford borough and west Surrey, including Woking, Godalming and the Byfleets.',
      },
    ],

    relatedAreas: ['woking', 'byfleet', 'reigate', 'epsom'],
    relatedServices: ['trades', 'cleaning', 'pricing', 'casestudy'],
  },

  /* ---------------------------------------------------------------- 6 */
  {
    slug: 'richmond',
    town: 'Richmond',
    fullName: 'Richmond upon Thames',
    region: 'South West London',
    geoRegion: 'GB-RIC',
    focus: 'design',

    title: 'Web Design Richmond upon Thames | Local SEO | MartKam Digital',
    description:
      'Web design for businesses in Richmond, Twickenham and across the borough, with copy and local SEO setup included. Published prices from £299.',
    ogDescription:
      'Websites for Richmond upon Thames businesses, with copy and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Richmond upon Thames, South West London.',

    crumb: 'Web design in Richmond',
    h1: 'Web design for Richmond, Kew and Twickenham businesses',
    benefit: 'A website that works for regular customers and first-time visitors alike.',
    heroCopy:
      'I build websites for shops, hospitality and service businesses in Richmond, Twickenham, Kew and Teddington, with your Google Business Profile set up to match, so regulars and visitors find the same information.',
    role: 'Based in Epsom, building websites for Richmond businesses',

    projects: ['modernus', 'stpauls', 'cs'],

    introLabel: 'Web design in Richmond',
    introHeading: 'For regulars <em>and first-time visitors</em>',
    intro: [
      'Richmond businesses often serve two groups: residents who already know them, and visitors who find them on a phone nearby. The first group needs up-to-date hours, prices and a quick way to book or order. The second needs to understand in seconds what you are and where to find you.',
      'For shops, cafés and restaurants, a complete Google Business Profile matters as much as the website, so I set it up or tidy it as part of every build and make sure the two agree.',
    ],
    whoFor: [
      'Shops, cafés and restaurants',
      'Salons, clinics and studios taking bookings',
      'Trades and home services across the borough',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and I can meet in person in Richmond if you prefer.',

    // Ongoing SEO, from the SEO Retainer terms on pricing.html and seo-services.html.
    seoSection: {
      heading: 'Local SEO <em>in Richmond upon Thames</em>',
      paragraphs: [
        'A new website gives you the SEO setup. The SEO Retainer is the ongoing work that builds on it, at £199 a month. Each month I review your Google Search Console and Bing Webmaster Tools data to see which searches bring clicks and which sit just off page one. Then I publish one new page aimed at the best opportunity, or rewrite an existing one if that will move faster, run a technical pass and keep your Google Business Profile active with posts and review management.',
        'You get a plain-English report showing clicks, enquiries and what changes next month. <strong>I do not promise rankings</strong>, because nobody outside Google controls them. I promise the work, and if a month passes without it, that month is free.',
        'It is available with a Growth or Bookings &amp; Ordering site, or on a site I did not build after a free audit. <a href="seo-services.html">More about my local SEO services</a>, and nearby, my page on <a href="web-design-kingston.html">web design in Kingston upon Thames</a>.',
      ],
      asideTitle: 'The SEO Retainer at a glance',
      aside: [
        '£199 a month, and I am not VAT registered',
        'A 3-month first term, then rolling monthly with 30 days&rsquo; notice',
        'Up to 1 hour of site changes a month included',
        'Free audit first for a site I did not build',
      ],
    },

    faqs: [
      {
        q: 'Is a Google Business Profile more important than a website?',
        a: 'For a café or shop, it is often where people find you first, so it has to be right. But the profile links to your website, and the website is where people check your menu, services or prices before deciding. I set up or tidy the profile as part of every build.',
      },
      {
        q: 'Do you cover Twickenham, Kew and the rest of the borough?',
        a: 'Yes. I work across the London Borough of Richmond upon Thames, and in neighbouring Kingston and Wimbledon.',
      },
      {
        q: 'Do you offer ongoing SEO for Richmond businesses?',
        a: 'Yes. The SEO Retainer is £199 a month: a monthly review of your search data, one new or improved page, a technical pass, Google Business Profile posts and review management, and a plain-English report. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. I do not promise rankings, only the work, and if a month passes without it, that month is free. <a href="seo-services.html">More about local SEO</a>.',
      },
    ],

    relatedAreas: ['kingston', 'wimbledon', 'surbiton', 'epsom'],
    relatedServices: ['ecommerce', 'trades', 'pricing', 'casestudy'],
  },

  /* ---------------------------------------------------------------- 7 */
  {
    slug: 'surbiton',
    town: 'Surbiton',
    fullName: 'Surbiton',
    region: 'South West London',
    geoRegion: 'GB-KTT',
    focus: 'design',

    title: 'Web Design Surbiton | Local SEO | MartKam Digital',
    description:
      'Web design for Surbiton businesses, with copy and local SEO setup included. Published prices from £299.',
    ogDescription:
      'Websites for Surbiton businesses, with copy and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Surbiton, South West London.',

    crumb: 'Web design in Surbiton',
    h1: 'Web design for Surbiton businesses',
    benefit: 'A fast, clear website that makes it easy for local customers to choose you.',
    heroCopy:
      'I build websites for independents and service businesses in Surbiton, Tolworth, Berrylands and the Dittons, from £299, with the writing done for you.',
    role: 'Based in Epsom, building websites for Surbiton businesses',

    projects: ['modernus', 'cs', 'stpauls'],

    introLabel: 'Web design in Surbiton',
    introHeading: 'Where Surbiton <em>and Kingston overlap</em>',
    intro: [
      'Surbiton sits inside the Royal Borough of Kingston, and many customers search for both names. If you serve both, the site should say so plainly, with the areas you actually cover, rather than picking one and hoping.',
      'For independents on Victoria Road and Brighton Road, that means accurate hours, location and a Google Business Profile that matches the site. For trades and home services, it means a page for each service and a quick way to call or ask for a quote.',
    ],
    whoFor: [
      'Independent shops, cafés and salons',
      'Trades and home services across the borough',
      'Clinics and studios taking bookings',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and I can meet in person in Surbiton if you prefer.',

    // Ongoing SEO, from the SEO Retainer terms on pricing.html and seo-services.html.
    seoSection: {
      heading: 'Local SEO <em>in Surbiton</em>',
      paragraphs: [
        'A new website gives you the SEO setup. The SEO Retainer is the ongoing work that builds on it, at £199 a month. Each month I review your Google Search Console and Bing Webmaster Tools data to see which searches bring clicks and which sit just off page one. Then I publish one new page aimed at the best opportunity, or rewrite an existing one if that will move faster, run a technical pass and keep your Google Business Profile active with posts and review management.',
        'You get a plain-English report showing clicks, enquiries and what changes next month. <strong>I do not promise rankings</strong>, because nobody outside Google controls them. I promise the work, and if a month passes without it, that month is free.',
        'It is available with a Growth or Bookings &amp; Ordering site, or on a site I did not build after a free audit. <a href="seo-services.html">More about my local SEO services</a>.',
      ],
      asideTitle: 'The SEO Retainer at a glance',
      aside: [
        '£199 a month, and I am not VAT registered',
        'A 3-month first term, then rolling monthly with 30 days&rsquo; notice',
        'Up to 1 hour of site changes a month included',
        'Free audit first for a site I did not build',
      ],
    },

    faqs: [
      {
        q: 'Should my site target Surbiton or Kingston?',
        a: 'Target the areas you genuinely serve. If that is both, the site can cover both with separate pages on the Growth package, each written for the searches people make there.',
      },
      {
        q: 'Do you offer ongoing SEO for Surbiton businesses?',
        a: 'Yes. The SEO Retainer is £199 a month: a monthly review of your search data, one new or improved page, a technical pass, Google Business Profile posts and review management, and a plain-English report. The first term is 3 months, then it rolls monthly with 30 days&rsquo; notice. I do not promise rankings, only the work, and if a month passes without it, that month is free. <a href="seo-services.html">More about local SEO</a>.',
      },
    ],

    relatedAreas: ['kingston', 'richmond', 'wimbledon', 'epsom'],
    relatedServices: ['trades', 'ecommerce', 'pricing', 'casestudy'],
  },

  /* ---------------------------------------------------------------- 8 */
  {
    slug: 'reigate',
    town: 'Reigate',
    fullName: 'Reigate',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    focus: 'design',

    title: 'Web Design Reigate | Local SEO | MartKam Digital',
    description:
      'Web design for businesses in Reigate, Redhill and across the borough, with copy and local SEO setup included. Published prices from £299.',
    ogDescription:
      'Websites for Reigate and Redhill businesses, with copy and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Reigate, Surrey.',

    crumb: 'Web design in Reigate',
    h1: 'Web design for Reigate businesses',
    benefit: 'A website that turns your local reputation into enquiries from people who have not heard of you yet.',
    heroCopy:
      'I build websites for businesses in Reigate, Redhill and the surrounding area, often for firms that have run on word of mouth for years and now want to be found by new customers too.',
    role: 'Based in Epsom, building websites for Reigate businesses',

    projects: ['stpauls', 'cs', 'modernus'],

    introLabel: 'Web design in Reigate',
    introHeading: 'When word of mouth <em>is not enough</em>',
    intro: [
      'Plenty of established Reigate businesses were built on referrals. That works until the referrals slow down, or a new resident compares three local firms on Google and picks the one with the clearer website. Two of the businesses shown on this page ran on word of mouth before their sites went live.',
      'If you cover Redhill, Merstham, Horley or Banstead as well as Reigate, the Growth package adds pages for those areas, planned from keyword research.',
    ],
    whoFor: [
      'Established trades and home services',
      'Professional practices',
      'Shops, cafés and salons in the town centre',
    ],
    meeting:
      'I am based in Epsom. Most projects run over phone and video, and I can meet in person in Reigate if you prefer.',

    faqs: [
      {
        q: 'My business runs on word of mouth. Is a website worth it?',
        a: 'Referrals often end with the person looking you up before they call. A clear website confirms they have found the right business, and it also brings in people outside your existing network. Modernus Decoration Projects and C&amp;S Cleaning Services both ran on word of mouth before their sites went live.',
      },
      {
        q: 'Do you cover Redhill, Horley and the rest of the borough?',
        a: 'Yes. I work across Reigate and Banstead, and nearby Epsom, Dorking and Leatherhead.',
      },
    ],

    relatedAreas: ['epsom', 'sutton', 'guildford', 'kingston'],
    relatedServices: ['trades', 'cleaning', 'pricing', 'casestudy'],
  },

  /* ------------------------------------------------------------ Epsom
     Reviewed separately. The homepage also targets Epsom, so this page keeps
     its own URL, canonical, title and description, and earns its place with
     what the homepage does not have: the local client, the nearby areas and
     in-person meetings. Do not merge it into the homepage without first
     checking which searches each page gets in Search Console. */
  {
    slug: 'epsom',
    town: 'Epsom',
    fullName: 'Epsom',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    focus: 'design',

    // 2026-10-29, from Search Console: the HOMEPAGE ranks about 1.7 for "web
    // design epsom" and this page about 20, so this page was competing with
    // it. Re-angled as a supporting page (case studies and pricing for Epsom
    // businesses) that links to the homepage. Do not re-add exact-match
    // "Web Design Epsom" / "Web Designer in Epsom" wording to the title.
    title: 'Web Design for Epsom Businesses: Case Studies & Pricing | MartKam Digital',
    description:
      'Local case studies, published prices and what is included, for businesses in Epsom, Ewell, Stoneleigh and Tadworth. See the work and the costs before you call.',
    ogDescription:
      'Websites and local SEO for businesses in Epsom and Ewell, from a web designer based in the town.',
    schemaDescription:
      'Web design and local SEO for businesses in Epsom and Ewell, Surrey.',

    crumb: 'Epsom businesses',
    h1: 'Web design for Epsom businesses',
    benefit: 'Local case studies and published prices, for businesses in Epsom and Ewell.',
    heroCopy:
      'This page shows the work I have done for local businesses and what each package costs. For an overview of everything I offer, start with my main page on <a href="/">web design in Epsom</a>. I work with businesses in Epsom, Ewell, Stoneleigh and Tadworth, and because I am based here, meeting in person is easy.',
    role: 'Based in Epsom, working with local businesses',

    projects: ['stpauls', 'cs', 'modernus'],

    introLabel: 'Web design in Epsom',
    introHeading: 'Local work, <em>from someone local</em>',
    intro: [
      'Epsom has a broad mix of businesses: trades and home services, cleaning companies, hospitality, healthcare and professional practices, from the town centre out to Ewell, Stoneleigh and the streets around the Downs.',
      'One of the sites on this page is for an Epsom business. St Paul&rsquo;s Cleaning Services serve Epsom and the surrounding towns. I built their website and set up their Google Business Profile. Over two months the site&rsquo;s enquiry form brought in 10 enquiries, and at least two have already become booked jobs. Their director&rsquo;s own words are on the card above.',
      'For most Epsom businesses the site needs a page for each main service, clear coverage of the areas you serve, such as Ewell, Stoneleigh, Tadworth or Ashtead, and a quick way to call or send an enquiry. Location and service pages come with the <a href="pricing.html">Growth package</a>. If your business is further into Surrey, around Reigate or Redhill, my page on <a href="web-design-reigate.html">web design in Reigate</a> covers that area.',
    ],
    whoFor: [
      'Trades and home services',
      'Cleaning companies, domestic and commercial',
      'Clinics, salons and studios taking bookings',
      'Professional practices and local shops',
    ],
    meeting:
      'I am based in Epsom, so meeting in person is straightforward if you would like to. Plenty of clients prefer phone and video, and that works just as well.',

    faqs: [
      {
        q: 'Do you also cover Ewell, Stoneleigh and areas near Epsom?',
        a: 'Yes. I work across Epsom and Ewell, including Stoneleigh and Tadworth, as well as Chessington, Surbiton and the rest of Surrey and South West London. I also work remotely with businesses anywhere in the UK.',
      },
      {
        q: 'Can you help my Epsom business rank on Google?',
        a: 'I build the site so Google understands what you do and where, set up your Google Business Profile, and on the SEO Retainer keep adding and improving pages every month. I do not promise a ranking position, because nobody outside Google controls that. You will see the searches, clicks and enquiries in your own Search Console.',
      },
    ],

    relatedAreas: ['sutton', 'cheam', 'kingston', 'reigate'],
    relatedServices: ['cleaning', 'trades', 'casestudy', 'pricing'],
  },

  /* ------------------------------------------------------------ Sutton
     Moved from a hand-written page. URL and title kept as they were live. */
  {
    slug: 'sutton',
    town: 'Sutton',
    fullName: 'Sutton',
    region: 'South London',
    geoRegion: 'GB-SRY',
    focus: 'design',

    title: 'Web Design & SEO Sutton | MartKam Digital',
    description:
      'Website design and local SEO for businesses in Sutton, South London, including a Sutton-based client. Copy written for you and prices published up front.',
    ogDescription:
      'Website design and local SEO for Sutton businesses, with a Sutton client and real results to show.',
    schemaDescription:
      'Website design and local SEO for businesses in Sutton and the London Borough of Sutton.',

    crumb: 'Web design in Sutton',
    h1: 'Web design for Sutton businesses',
    benefit: 'A clear, fast website and local SEO for businesses across Sutton and the borough.',
    heroCopy:
      'I build websites and handle local SEO for businesses in Sutton, Cheam, Carshalton, Wallington and Belmont, including one Sutton client who went from no Google presence to thousands of search appearances.',
    role: 'Based in Epsom, building websites for Sutton businesses',

    projects: ['cs', 'modernus', 'stpauls'],
    includedHeading: 'Website design <em>for Sutton businesses</em>',

    introLabel: 'Website design in Sutton',
    introHeading: 'A Sutton client, <em>and what the work involved</em>',
    intro: [
      'C&amp;S Cleaning Services is based in Sutton and cleans the communal areas of blocks of flats across Surrey and South West London. They had no website and no Google presence. I built their logo, their website and their Google Business Profile, aimed at the building managers and landlords who award that work.',
      'In the first three months after launch the site went from no Google presence to over 5,000 search impressions and around 50 clicks, and it is generating enquiries. <a href="case-study-cs-cleaning.html">The case study has the details</a>.',
      'For most Sutton businesses the website design follows the same pattern: a clear home page, a page for each main service, pages for the parts of the borough you actually cover, and a quick way to call or send an enquiry. Location and service pages come with the <a href="pricing.html">Growth package</a>. If your business is in Cheam village rather than central Sutton, I have a separate page on <a href="web-design-cheam.html">web design in Cheam</a>, including a client registered there.',
    ],
    whoFor: [
      'Trades and home services across the borough',
      'Cleaning and property-services firms',
      'Shops, cafés and salons in and around the town centre',
      'Clinics and studios taking bookings',
    ],
    meeting:
      'I am based in Epsom, a short trip from Sutton, so meeting in person is easy if you would like to. Most projects still run over phone and video.',

    faqs: [
      {
        q: 'Have you worked with a Sutton business before?',
        a: 'Yes. C&amp;S Cleaning Services is based in Sutton. Their website is linked on this page, and the case study shows the first three months of results.',
      },
      {
        q: 'Do you cover Cheam, Carshalton and the rest of the borough?',
        a: 'Yes. I work across the London Borough of Sutton, including Cheam, Carshalton, Wallington and Belmont, and nearby Epsom, Morden and Worcester Park.',
      },
    ],

    relatedAreas: ['cheam', 'epsom', 'wimbledon', 'kingston'],
    relatedServices: ['cleaning', 'casestudy', 'seo', 'pricing'],
  },

  /* ------------------------------------------------------------- Cheam
     Moved from a hand-written page. URL and title kept as they were live. */
  {
    slug: 'cheam',
    town: 'Cheam',
    fullName: 'Cheam',
    region: 'Surrey',
    geoRegion: 'GB-SRY',
    focus: 'design',

    title: 'Web Design & SEO Cheam | MartKam Digital',
    description:
      'Website design and local SEO for businesses in Cheam, including a Cheam-registered client. Copy written for you and prices published up front.',
    ogDescription:
      'Website design and local SEO for Cheam businesses, from someone who has built for a Cheam firm.',
    schemaDescription:
      'Website design and local SEO for businesses in Cheam and the surrounding area.',

    crumb: 'Web design in Cheam',
    h1: 'Web design for Cheam businesses',
    benefit: 'A website that turns a word-of-mouth reputation into enquiries from people searching nearby.',
    heroCopy:
      'I build websites and handle local SEO for businesses in Cheam Village, North Cheam and the surrounding area, for businesses with a good local name who want to reach people who have not heard of them yet.',
    role: 'Based in Epsom, building websites for Cheam businesses',

    projects: ['modernus', 'cs', 'stpauls'],
    includedHeading: 'Website design <em>for Cheam businesses</em>',

    introLabel: 'Website design in Cheam',
    introHeading: 'A Cheam client, <em>and what the work involved</em>',
    intro: [
      'Modernus Decoration Projects is registered in Cheam and decorates homes across Central and South West London. The business had run on word of mouth for years, with no online presence at all. I built a website that matched the standard of their finished work.',
      'In their director&rsquo;s words: &ldquo;Within weeks we were getting enquiries from customers we&rsquo;d never have reached before.&rdquo; The live site is linked on this page.',
      'For most Cheam businesses the website design follows the same pattern: a clear home page, a page for each main service, the areas you actually cover, and a quick way to call or send an enquiry. Location and service pages come with the <a href="pricing.html">Growth package</a>.',
    ],
    whoFor: [
      'Decorators, builders and home-improvement trades',
      'Independent shops, cafés and salons in Cheam Village',
      'Clinics and studios taking bookings',
      'Professional practices found mostly by referral',
    ],
    meeting:
      'I am based in Epsom, a short trip from Cheam, so meeting in person is easy if you would like to. Most projects still run over phone and video.',

    faqs: [
      {
        q: 'Have you worked with a Cheam business before?',
        a: 'Yes. Modernus Decoration Projects is registered in Cheam. Their website is linked on this page, along with what their director said about the work.',
      },
      {
        q: 'Do you cover North Cheam, Sutton and nearby areas?',
        a: 'Yes. I work across Cheam, North Cheam and the rest of the London Borough of Sutton, and nearby Ewell, Epsom and Worcester Park.',
      },
    ],

    relatedAreas: ['sutton', 'epsom', 'kingston', 'wimbledon'],
    relatedServices: ['trades', 'casestudy', 'seo', 'pricing'],
  },
];
