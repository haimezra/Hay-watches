// Serves category.html with a title, description, share tags and canonical address for each category.
// Only the <head> changes; the page itself is exactly category.html.
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.haywatches.co.il';
const PAGES = {
  men:            ['men',            'שעוני גברים',      'שעוני גברים ב-HAY Watches: צפו בדגמים, במחירים ובפרטים המלאים של כל שעון.'],
  women:          ['women',          'שעוני נשים',       'שעוני נשים ב-HAY Watches: צפו בדגמים, במחירים ובפרטים המלאים של כל שעון.'],
  luxury:         ['luxury',         'שעוני יוקרה',      'שעוני יוקרה ב-HAY Watches: שעוני גברים ונשים ממותגי היוקרה, עם מחירים ופרטים מלאים.'],
  new:            ['new',            'שעונים חדשים',     'שעונים חדשים ב-HAY Watches: כל הדגמים החדשים, עם מחירים ופרטים מלאים.'],
  used:           ['used',           'שעוני יד שנייה',   'שעוני יד שנייה ב-HAY Watches: צפו בדגמים, במחירים ובפרטים המלאים של כל שעון.'],
  accessories:    ['accessories',    'אביזרים וקופסאות', 'אביזרים וקופסאות לשעונים ב-HAY Watches, עם מחירים ופרטים מלאים.'],
  straps:         ['straps',         'רצועות פרימיום',   'רצועות פרימיום לשעונים ב-HAY Watches, עם מחירים ופרטים מלאים.'],
  'kids-analog':  ['kids-analog',    'שעונים אנלוגיים לילדים ונוער',  'שעונים אנלוגיים עם מחוגים לילדים ולנוער ב-HAY Watches.'],
  'kids-digital': ['kids-digital',   'שעונים דיגיטליים לילדים ונוער', 'שעונים דיגיטליים לילדים ולנוער ב-HAY Watches.'],
  'kids-smart':   ['kids-smart',     'שעונים חכמים לילדים ונוער',     'שעונים חכמים לילדים ולנוער ב-HAY Watches.']
};

let HTML = null;
function render(key) {
  if (!HTML) HTML = fs.readFileSync(path.join(process.cwd(), 'category.html'), 'utf8');
  const [slug, name, desc] = PAGES[key];
  const title = name + ' | HAY Watches';
  const url = SITE + '/' + slug;
  return HTML
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>\n<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">`)
    .replace(/(<meta name="description" content=")[^"]*/, (m, a) => a + desc)
    .replace(/(<meta property="og:title" content=")[^"]*/, (m, a) => a + title)
    .replace(/(<meta property="og:description" content=")[^"]*/, (m, a) => a + desc);
}

module.exports = (req, res) => {
  const q = req.query || {};
  const key = q.cat === 'kids' ? 'kids-' + q.type : String(q.cat);
  if (!Object.prototype.hasOwnProperty.call(PAGES, key)) { res.statusCode = 302; res.setHeader('Location', '/'); return res.end(); }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.end(render(key));
};
