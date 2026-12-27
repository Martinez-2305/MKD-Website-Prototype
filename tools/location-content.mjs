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
      'Web design for Woking businesses, with local SEO setup in every build. The words written for you, published prices from £349, and one person doing the work.',
    ogDescription:
      'Websites for Woking businesses, with the words and local SEO setup included. Prices published up front.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Woking, Surrey.',

    crumb: 'Web design in Woking',
    h1: 'Web design for Woking and the villages around it',
    benefit: 'A website that says clearly what you do, and brings in enquiries from people searching nearby.',
    heroCopy:
      'I design and build websites for businesses across Woking and the villages around it. Every site includes the words, the SEO setup and a contact form that reaches you, and the prices are published before you get in touch.',
    role: 'Based in Epsom, building websites for Woking businesses',

    relatedAreas: ['byfleet', 'guildford', 'kingston', 'epsom'],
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
      'Local SEO for Byfleet and West Byfleet businesses: a new or improved page every month, Google Business Profile posts, local listings and plain-English reports. From £150 a month.',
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

    relatedAreas: ['woking', 'guildford', 'kingston', 'epsom'],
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
      'Web design for Kingston upon Thames businesses: shops, trades, clinics and service firms. The words and local SEO setup included, prices published from £349.',
    ogDescription:
      'Websites for shops, trades and service businesses in Kingston upon Thames, with local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Kingston upon Thames, South West London.',

    crumb: 'Web design in Kingston',
    h1: 'Web design for Kingston upon Thames businesses',
    benefit: 'Clear, fast websites for shops, trades and service businesses across Kingston upon Thames.',
    heroCopy:
      'Whether you run a shop in the town centre, a van covering the borough, or a clinic or studio taking bookings, I build a site that explains what you do, shows your work and makes it easy to get in touch. The words and SEO setup are included.',
    role: 'Based in Epsom, building websites for Kingston businesses',

    relatedAreas: ['surbiton', 'richmond', 'wimbledon', 'epsom'],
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
      'Web design for businesses in Wimbledon and across Merton, with the words and local SEO setup included. Published prices from £349.',
    ogDescription:
      'Websites for Wimbledon and Merton businesses, with the words and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Wimbledon, South West London.',

    crumb: 'Web design in Wimbledon',
    h1: 'Web design for Wimbledon Village, the town centre and Merton',
    benefit: 'A website that tells local customers what you do and where, and makes getting in touch simple.',
    heroCopy:
      'I build websites for businesses in Wimbledon Village, the town centre and the rest of Merton. I write the words, set up what Google needs, and you can see every price before we talk.',
    role: 'Based in Epsom, building websites for Wimbledon businesses',

    relatedAreas: ['kingston', 'richmond', 'surbiton', 'sutton'],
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
      'Web design for Guildford businesses, with the words and local SEO setup included. Published prices from £349, and one person doing the work.',
    ogDescription:
      'Websites for Guildford businesses, with the words and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Guildford, Surrey.',

    crumb: 'Web design in Guildford',
    h1: 'Web design for Guildford businesses',
    benefit: 'A clear, credible website that explains what you do and turns visits into enquiries.',
    heroCopy:
      'I build websites for businesses in Guildford and the villages around it, from trades and cleaning firms to clinics and professional practices. The words and SEO setup are included in every package.',
    role: 'Based in Epsom, building websites for Guildford businesses',

    relatedAreas: ['woking', 'byfleet', 'reigate', 'epsom'],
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
      'Web design for businesses in Richmond, Twickenham and across the borough, with the words and local SEO setup included. Published prices from £349.',
    ogDescription:
      'Websites for Richmond upon Thames businesses, with the words and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Richmond upon Thames, South West London.',

    crumb: 'Web design in Richmond',
    h1: 'Web design for Richmond, Kew and Twickenham businesses',
    benefit: 'A website that works for regular customers and first-time visitors alike.',
    heroCopy:
      'I build websites for shops, hospitality and service businesses in Richmond, Twickenham, Kew and Teddington, with your Google Business Profile set up to match, so regulars and visitors find the same information.',
    role: 'Based in Epsom, building websites for Richmond businesses',

    relatedAreas: ['kingston', 'wimbledon', 'surbiton', 'epsom'],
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
      'Web design for Surbiton businesses, with the words and local SEO setup included. Published prices from £349.',
    ogDescription:
      'Websites for Surbiton businesses, with the words and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Surbiton, South West London.',

    crumb: 'Web design in Surbiton',
    h1: 'Web design for Surbiton businesses',
    benefit: 'A fast, clear website that makes it easy for local customers to choose you.',
    heroCopy:
      'I build websites for independents and service businesses in Surbiton, Tolworth, Berrylands and the Dittons, from £349, with the writing done for you.',
    role: 'Based in Epsom, building websites for Surbiton businesses',

    relatedAreas: ['kingston', 'richmond', 'wimbledon', 'epsom'],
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
      'Web design for businesses in Reigate, Redhill and across the borough, with the words and local SEO setup included. Published prices from £349.',
    ogDescription:
      'Websites for Reigate and Redhill businesses, with the words and local SEO setup included.',
    schemaDescription:
      'Web design, with local SEO setup included, for businesses in Reigate, Surrey.',

    crumb: 'Web design in Reigate',
    h1: 'Web design for Reigate businesses',
    benefit: 'A website that turns your local reputation into enquiries from people who have not heard of you yet.',
    heroCopy:
      'I build websites for businesses in Reigate, Redhill and the surrounding area, often for firms that have run on word of mouth for years and now want to be found by new customers too.',
    role: 'Based in Epsom, building websites for Reigate businesses',

    relatedAreas: ['epsom', 'sutton', 'guildford', 'kingston'],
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

    // 2026-12-27, from Search Console: this is the page Google shows for "web
    // design epsom" (about 14 in the week to 25 Dec, up from about 40 in
    // April), so it targets that search again. The homepage's old position of
    // 1 to 2 looks like the Google Maps listing, not an ordinary result, and it
    // went in mid October. This replaces the 2026-10-29 "case studies and
    // pricing" angle. Leave the title and H1 alone for 6 to 8 weeks.
    title: 'Web Design Epsom | Local Web Designer | MartKam Digital',
    description:
      'Web design in Epsom from a local designer. Websites from £349 with the words written for you, Google setup included and a real Epsom client to look at.',
    ogDescription:
      'Websites and local SEO for businesses in Epsom and Ewell, from a web designer based in the town.',
    schemaDescription:
      'Web design and local SEO for businesses in Epsom and Ewell, Surrey.',

    crumb: 'Web design in Epsom',
    h1: 'Web design in Epsom, <em>from a local web designer</em>',
    // Photo behind the hero and red second lines in headings, like the homepage
    photoHero: true,
    benefit: 'A website that helps people in Epsom and Ewell find you, trust you and get in touch.',
    heroCopy:
      'I&rsquo;m Martin, a web designer based in Epsom. I build websites for small businesses in Epsom and Ewell. I write the words, set up your Google listing and give you a fixed price before we start. Meeting in person is easy.',
    role: 'Based in Epsom, working with local businesses',

    relatedAreas: ['sutton', 'cheam', 'kingston', 'reigate'],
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
      'Website design and local SEO for businesses in Sutton, South London, including a Sutton-based client. The words written for you and prices published up front.',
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

    relatedAreas: ['cheam', 'epsom', 'wimbledon', 'kingston'],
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
      'Website design and local SEO for businesses in Cheam, including a Cheam-registered client. The words written for you and prices published up front.',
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

    relatedAreas: ['sutton', 'epsom', 'kingston', 'wimbledon'],
  },
];
