/* MartKam Digital: wording that must read the same on every page.
 * Used by build-location-pages.mjs, location-content.mjs, town-sections.mjs and
 * seo-area-content.mjs. The hand-written pages (index, pricing, about,
 * services, reviews and the sector pages) carry the same sentences: if
 * anything here changes, change them too.
 *
 * New Year launch offer on all three packages until 28 February 2027.
 * After that date: remove the offer wording and show £499 / £999 / £1,995.
 */
export const OFFER_END = '28 February 2027';
export const OFFER_END_ISO = '2027-02-28';

export const PRICES = {
  starter: { now: '£349', after: '£499', deposit: '£174.50', monthly: '£58.16' },
  growth: { now: '£599', after: '£999', deposit: '£299.50', monthly: '£99.83' },
  bookings: { now: '£1,197', after: '£1,995', deposit: '£598.50', monthly: '£199.50' },
};

/* "£349 until 28 February 2027, then £499" */
export const until = k => `${PRICES[k].now} until ${OFFER_END}, then ${PRICES[k].after}`;

export const PRICE_SENTENCE = `With the New Year launch offer, Starter is ${until('starter')}. Growth is ${until('growth')}. Bookings &amp; Ordering is ${until('bookings')}.`;

export const FIRST_YEAR = 'Every package includes your domain, hosting, one email address and up to 1 hour of changes a month for the first 12 months. After that, the Care Plan is £20 a month or £200 a year.';

export const SEO_NAME = 'Get found on Google (SEO)';

/* Both prices and both sets of terms, in the same words everywhere. */
export const SEO_TERMS = 'If I built your website, it is £150 a month, with the first month at £100 on Growth and Bookings &amp; Ordering. There is no minimum term: you can cancel at any time by telling me at least 2 weeks before your next payment. For a website I did not build, it is £199 a month after a free audit, with a 3-month first term, then 30 days&rsquo; notice.';

export const SEO_MONTHLY = 'Each month I check what people searched for, improve or add a page, look for problems, post on your Google listing, and send you a short report in plain English.';

/* The price list beside each town's SEO section. */
export const SEO_ASIDE = [
  '£150 a month if I built your website, on any package',
  'First month £100 on Growth and Bookings &amp; Ordering',
  'No minimum term: cancel with 2 weeks&rsquo; notice before your next payment',
  'Website I did not build: £199 a month after a free audit, with a 3-month first term, then 30 days&rsquo; notice',
];

export const SEO_PROMISE = 'Nobody can guarantee a position on Google. What I promise is the work: if a month passes without it, that month is free.';
