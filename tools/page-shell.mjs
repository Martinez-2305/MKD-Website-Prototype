// Shared parts for the generated guides and industry pages. The menu, footer,
// scripts and enquiry form come from web-design-epsom.html, so these pages
// always match the rest of the site.
import { readFileSync } from 'node:fs';

export const SITE = 'https://www.martkamdigital.com';
const shell = readFileSync('web-design-epsom.html', 'utf8');
const between = (a, b) => shell.slice(shell.indexOf(a), shell.indexOf(b));
const cut = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b));
const toContact = s => s.replaceAll('href="#enquire"', 'href="/#contact"');

export const fonts = shell.slice(shell.indexOf('<link rel="preload" href="fonts/'), shell.indexOf('</head>'));
export const plain = s => s.replace(/<[^>]+>/g, '').replace(/&rsquo;/g, '’').replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”').replace(/&amp;/g, '&');
export const portrait = shell.match(/<img[^>]*class="hero-by-photo">/)[0];

/* The menu, with one item marked as the current page */
export function nav(active, ownForm = false) {
  const n = between('<a class="skip-link"', '<main id="main">')
    .replace(`<a href="${active}" class="tl-item">`, `<a href="${active}" class="tl-item active" aria-current="page">`);
  return ownForm ? n : toContact(n);
}
export const tail = (ownForm = false) => {
  const t = shell.slice(shell.indexOf('<footer>'));
  return ownForm ? t : toContact(t);
};

/* The enquiry form card, labelled so enquiries show which page they came from */
export function enquiryForm(subject, source, formId) {
  const f = cut(shell, '<div class="hf-card" id="enquire">', '</section>');
  return f.slice(0, f.lastIndexOf('</div>')) // drop the hero grid's closing tag
    .replace(/name="_subject" value="[^"]*"/, `name="_subject" value="${subject}"`)
    .replace(/name="form_source" value="[^"]*"/, `name="form_source" value="${source}"`)
    .replace(/data-form-id="[^"]*"/, `data-form-id="${formId}"`);
}

export function head({ file, title, description, ogTitle, ogType = 'website', ld, extra = '' }) {
  const url = `${SITE}/${file}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="img/favicon-192.png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">

<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>

<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${ogTitle}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE}/img/og-image-2026.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A laptop and phone showing a website built by MartKam Digital">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/img/og-image-2026.jpg">

${extra}${fonts}</head>
`;
}

export const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, file], i) => (
  { '@type': 'ListItem', position: i + 1, name, item: `${SITE}/${file}` })) });
