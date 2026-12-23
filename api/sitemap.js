// /sitemap.xml: fixed pages plus every product in data.js that is not sold, so new products appear automatically.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://www.haywatches.co.il';
const PAGES = ['', 'men', 'women', 'luxury', 'new', 'used', 'accessories', 'straps', 'kids', 'kids-analog', 'kids-digital', 'kids-smart',
  'gifts', 'employee-gifts','engraving', 'about', 'contact', 'guide-first-watch', 'guide-automatic-vs-quartz', 'guide-strap-care', 'guide-fake-watches',
  'terms', 'privacy', 'accessibility'];

module.exports = (req, res) => {
  const src = fs.readFileSync(path.join(process.cwd(), 'data.js'), 'utf8');
  const products = vm.runInNewContext(src + '\n;PRODUCTS', {}, { timeout: 1000 });
  const urls = PAGES.map((p) => SITE + '/' + p)
    .concat(products.filter((p) => p.sold !== true && p.available !== false).map((p) => SITE + '/product?id=' + encodeURIComponent(p.id)));
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => '  <url><loc>' + u + '</loc></url>').join('\n') + '\n</urlset>\n');
};
