// Turns the artwork in this folder into the images the site uses.
// Run from the repo root: node tools/illustrations/render.js (needs playwright and sharp)
const { chromium } = require('playwright'), sharp = require('sharp'), path = require('path');
const dir = __dirname, out = path.join(dir, '../../img');
const font = `@font-face{font-family:'Plus Jakarta Sans';src:url(../../fonts/jakarta-latin.woff2);font-weight:300 800}`;
const jobs = [
  { file: 'roof-pages.svg', w: 1000, h: 680, name: 'roof-pages', widths: [1400, 700] },
  { file: 'hero-roofers.svg', w: 1536, h: 864, name: 'hero-roofers', widths: [1536, 768] },
  { file: 'roofer-site.html', w: 1400, h: 900, name: 'roofer-site-example', widths: [1400, 700] },
];
(async () => {
  const fs = require('fs'), b = await chromium.launch();
  for (const j of jobs) {
    const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1.5 });
    if (j.file.endsWith('.svg')) {
      const tmp = path.join(dir, '.tmp.html');
      fs.writeFileSync(tmp, `<style>${font}body{margin:0}</style>` + fs.readFileSync(path.join(dir, j.file), 'utf8'));
      await p.goto('file://' + tmp); fs.unlinkSync(tmp);
    } else await p.goto('file://' + path.join(dir, j.file));
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    const shot = await p.screenshot();
    for (const w of j.widths) {
      await sharp(shot).resize(w).webp({ quality: 82 }).toFile(path.join(out, `${j.name}-${w}.webp`));
      await sharp(shot).resize(w).avif({ quality: 58 }).toFile(path.join(out, `${j.name}-${w}.avif`));
    }
    console.log('rendered', j.name);
  }
  await b.close();
})();
