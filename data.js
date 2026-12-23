// ===== HAY Watches — Shared Data =====
// Product photos: free-to-use stock photography (Unsplash License - unsplash.com/license),
// no attribution required, no copyright/brand-IP issues.

const CATEGORIES = {
  men:         { he:"שעוני גברים",        en:"Men's Watches",       img:"images/products/men-7-2.webp?v=202612151510" },
  women:       { he:"שעוני נשים",         en:"Women's Watches",     img:"images/categories/women.webp" },
  straps:      { he:"רצועות פרימיום",      en:"Premium Straps",      img:"images/categories/straps.webp" },
  accessories: { he:"אביזרים וקופסאות",    en:"Accessories & Boxes", img:"images/categories/accessories-box.jpg" },
  kids:        { he:"שעוני ילדים ונוער",   en:"Kids & Teens Watches" },
  new:         { he:"שעונים חדשים",        en:"New Watches" },          // view only: all new watches (men, women, kids)
  used:        { he:"שעוני יד שנייה",       en:"Pre-Owned Watches" },    // view only: all pre-owned watches
  luxury:      { he:"שעוני יוקרה",         en:"Luxury Watches" }        // view only: every men's / women's watch priced above LUXURY_MIN
};

// Luxury rule: a men's or women's watch priced above LUXURY_MIN shows on /luxury instead of /men or /women.
// (The product itself keeps cat:"men"/"women", so checkout, gifts and the home page keep working.)
const LUXURY_MIN = 2000;
function isLuxury(p){ return (p.cat==='men' || p.cat==='women') && p.price > LUXURY_MIN; }

// ===== Kids & Teens watches: how to add a product =====
// Add an entry to PRODUCTS below with cat:"kids" plus these two fields (they decide where it shows on kids.html):
//   kidType: "analog" | "digital" | "smart"      (analog = hands, digital = display, smart = SIM/GPS/SOS)
//   gender:  "boys" | "girls" | "unisex"          (unisex shows under both the boys and the girls filters)
// Example (remove the comment markers to use):
// { id:"kids-1", sku:"HAY-2001", cat:"kids", kidType:"analog", gender:"girls", brand:"", cond:"new",
//   name:{he:"שם הדגם", en:"Model name"}, price:199, img:"images/products/kids-1-1.webp?v=202612151510", imgs:["images/products/kids-1-1.webp?v=202612151510"],
//   dHe:"קוטר 30 מ״מ · רצועת סיליקון · עמיד למים · מק״ט HAY-2001", dEn:"30mm case · Silicone strap · Water resistant · SKU HAY-2001" },
// For smart watches also mention in dHe/dEn: SIM required (yes/no), 4G/2G, GPS, SOS button, importer and warranty period.

const PRODUCTS = [
  // ---- Men's Watches ----
  { id:"men-6", sku:"HAY-1001", cat:"men", brand:"Citizen", name:{he:"Citizen Tsuyosa NJ0151 (ירוק/מנטה)", en:"Citizen Tsuyosa NJ0151 (Mint/Green)"}, price:1690, cond:"new", img:"images/products/men-6-2.webp?v=202612151510",
    imgs:["images/products/men-6-2.webp?v=202612151510","images/products/men-6-1.webp?v=202612151510"],
    dHe:"קוטר 40 מ״מ · פלדת אל-חלד · תנועה אוטומטית קליבר 8210 · 21 אבנים · זכוכית ספיר · עמיד למים 50מ׳ · גב שקוף · צמיד משולב · מק״ט HAY-1001",
    dEn:"40mm stainless steel case · Automatic Caliber 8210 · 21 jewels · Sapphire crystal · 50m water resistant · Exhibition caseback · Integrated bracelet · SKU HAY-1001" },
  { id:"men-7", sku:"HAY-1002", cat:"men", brand:"Citizen", name:{he:"Citizen Tsuyosa NJ0151-53M (Ice Blue)", en:"Citizen Tsuyosa NJ0151-53M (Ice Blue)"}, price:1790, cond:"new", img:"images/products/men-7-1.webp?v=202612151510",
    imgs:["images/products/men-7-1.webp?v=202612151510","images/products/men-7-3.webp?v=202612151510"],
    dHe:"קוטר 40 מ״מ · לוח כחול קרח בגימור סאנריי · תנועה אוטומטית קליבר 8210 · 21 אבנים · עמיד למים 50מ׳ · אחריות יצרן 5 שנים · מק״ט HAY-1002",
    dEn:"40mm case · Sunray-textured ice blue dial · Automatic Caliber 8210 · 21 jewels · 50m water resistant · 5-year manufacturer warranty · SKU HAY-1002" },
  { id:"men-8", sku:"HAY-1003", sold:true, cat:"men", brand:"Citizen", name:{he:"Citizen Challenge Diver Automatic (שחור/זהב)", en:"Citizen Challenge Diver Automatic (Black/Gold)"}, price:1290, cond:"new", img:"images/products/men-8-1.webp?v=202612151510",
    imgs:["images/products/men-8-1.webp?v=202612151510","images/products/men-8-2.webp?v=202612151510"],
    dHe:"קוטר 41 מ״מ · עובי 13.7 מ״מ · לוניטה חד-כיוונית · זכוכית מינרל · תנועה אוטומטית קליבר 8204-21 · עמיד למים 200מ׳ · מק״ט HAY-1003",
    dEn:"41mm case, 13.7mm thick · Unidirectional bezel · Mineral crystal · Automatic Caliber 8204-21 · 200m water resistant · SKU HAY-1003" },
  { id:"men-9", sku:"HAY-1004", sold:true, cat:"men", brand:"Hamilton", name:{he:"Hamilton Khaki Field Auto H70455540 (לוח כחול)", en:"Hamilton Khaki Field Auto H70455540 (Blue Dial)"}, price:2390, cond:"new", img:"images/products/men-9-2.webp?v=202612151510",
    imgs:["images/products/men-9-2.webp?v=202612151510","images/products/men-9-1.webp?v=202612151510","images/products/men-9-3.webp?v=202612151510"],
    dHe:"קוטר 38 מ״מ · פלדת אל-חלד · תנועה אוטומטית קליבר H-10 · מילואי כוח 80 שעות · זכוכית ספיר · עמיד למים 100מ׳ · לוח כחול · רצועת עור · חלון תאריך ב-3 · מק״ט HAY-1004",
    dEn:"38mm stainless steel case · Automatic Caliber H-10 · 80-hour power reserve · Sapphire crystal · 100m water resistant · Blue dial · Leather strap · Date window at 3 · SKU HAY-1004" },
  { id:"men-10", sku:"HAY-1005", cat:"men", brand:"Omega", name:{he:"Omega De Ville Cal.1432 (וינטג׳, לוח זהב)", en:"Omega De Ville Cal.1432 (Vintage, Gold Dial)"}, price:4290, cond:"used", img:"images/products/men-10-1.webp?v=202612151510",
    imgs:["images/products/men-10-1.webp?v=202612151510","images/products/men-10-2.webp?v=202612151510"],
    dHe:"יד שנייה · קוטר 32.5 מ״מ · מארז פלדה עם לוניטה מוזהבת · תנועת קוורץ קליבר 1432 · רצועת עור מקורית · כולל תעודת בדיקה · מק״ט HAY-1005",
    dEn:"Pre-owned · 32.5mm steel case with gold-tone bezel · Quartz Caliber 1432 · Original leather strap · Includes inspection certificate · SKU HAY-1005" },
  { id:"men-11", sku:"HAY-1006", cat:"men", brand:"Omega", name:{he:"Omega וינטג׳ Ref.2445 קליבר 351 (Bumper)", en:"Omega Vintage Ref.2445 Cal.351 (Bumper Automatic)"}, price:3200, cond:"used", img:"images/products/men-11-1.webp?v=202612151510",
    imgs:["images/products/men-11-1.webp?v=202612151510","images/products/men-11-2.webp?v=202612151510"],
    dHe:"פריט וינטג׳ משנות ה-50 · קוטר כ-34 מ״מ · תנועה אוטומטית מסוג Bumper קליבר 351 · 17 אבנים · זכוכית אקרילית · רצועת עור · מק״ט HAY-1006",
    dEn:"1950s vintage piece · ~34mm case · Bumper-style automatic Caliber 351 · 17 jewels · Acrylic crystal · Leather strap · SKU HAY-1006" },

  { id:"men-12", sku:"HAY-1007", sold:true, cat:"men", brand:"Omega", name:{he:"Omega Seamaster 2991-61 SC וינטג׳ קליבר 571 (לוח שחור)", en:"Vintage Omega Seamaster 2991-61 SC Mid Size Automatic Cal.571 (Black Dial)"}, price:2000, cond:"used", img:"images/products/men-12-1.webp?v=202612151510",
    imgs:["images/products/men-12-1.webp?v=202612151510","images/products/men-12-2.webp?v=202612151510","images/products/men-12-3.webp?v=202612151510","images/products/men-12-4.webp?v=202612151510"],
    dHe:"יד שנייה · גודל מידי (Mid Size) · לוח שחור · תנועה אוטומטית קליבר 571 · 24 אבנים · גב סגור עם סמל Seamaster · רצועת עור שחורה · מק״ט HAY-1007",
    dEn:"Pre-owned · Mid Size · Black dial · Automatic Caliber 571 · 24 jewels · Seamaster medallion caseback · Black leather strap · SKU HAY-1007" },

  { id:"men-13", sku:"HAY-1008", cat:"men", brand:"Omega", name:{he:"Omega Genève וינטג׳ זהב 14K מלא (משנות השישים)", en:"Vintage Omega Genève Solid 14K Gold (1960s)"}, price:5500, cond:"used", img:"images/products/men-13-1.webp?v=202612151510",
    dHe:"יד שנייה · זהב 14K מלא, לא ציפוי · לוח כסוף עם מחוגים מוזהבים · שעון וינטג׳ משנות השישים · רצועת עור חומה · מק״ט HAY-1008",
    dEn:"Pre-owned · Solid 14K gold, not plated · Silver dial with gold-tone hands · 1960s vintage piece · Brown leather strap · SKU HAY-1008" },

  { id:"men-14", sku:"HAY-1009", lastUnit:true, cat:"men", name:{he:"שעון הסרט הצהוב, מהדורה מוגבלת 07.10.2023", en:"Yellow Ribbon Watch, Limited Edition 07.10.2023"}, price:200, cond:"new", img:"images/products/men-14-1.webp?v=202612151510",
    imgs:["images/products/men-14-1.webp?v=202612151510","images/products/men-14-2.webp?v=202612151510"],
    dHe:"כשכל דקה נושאת בתוכה רגעים של זיכרון ומשמעות, הגיע הזמן לשעון שיש לו נשמה. שעון זה הוא לא רק אביזר, הוא תזכורת לרגעים החשובים באמת. בואו לרכוש את השעון שיספר את הסיפור שלכם, כי הזמן לא עוצר, אבל הזיכרונות נשארים לנצח. יחידות בודדות · מק״ט HAY-1009",
    dEn:"When every minute carries moments of memory and meaning, it is time for a watch with a soul. This watch is not just an accessory, it is a reminder of the moments that truly matter. Come and get the watch that will tell your story, because time does not stop, but memories remain forever. Limited units · SKU HAY-1009" },

  { id:"men-15", sku:"HAY-1010", available:false, cat:"men", brand:"Bulova", name:{he:"Bulova Moon Phase קוורץ NOS משנת 1982 (לא נענד)", en:"NOS Bulova Moon Phase Quartz, 1982 (Unworn)"}, price:600, cond:"used", img:"images/products/men-15-1.webp?v=202612151510",
    imgs:["images/products/men-15-1.webp?v=202612151510","images/products/men-15-2.webp?v=202612151510","images/products/men-15-3.webp?v=202612151510","images/products/men-15-4.webp?v=202612151510"],
    dHe:"יד שנייה · New Old Stock, שעון שלא נענד · משנת 1982 · תנועת קוורץ · פאזת ירח ותצוגת חודשים · Swiss Made · מארז בגוון זהב · רצועת עור חומה · מק״ט HAY-1010",
    dEn:"Pre-owned · New Old Stock, unworn · 1982 · Quartz movement · Moon phase and month display · Swiss Made · Gold-tone case · Brown leather strap · SKU HAY-1010" },

  { id:"men-16", sku:"HAY-1011", sold:true, cat:"men", brand:"Cartier", name:{he:"Cartier Santos-Dumont, Large Model", en:"Cartier Santos-Dumont, Large Model"}, price:17000, cond:"used",
    img:"images/products/men-16-1.webp?v=202612151510", imgs:["images/products/men-16-1.webp?v=202612151510","images/products/men-16-2.webp?v=202612151510"],
    dHe:"יד שנייה · דגם Santos-Dumont, מארז Large Model · מארז פלדה מוברשת מרובע עם ברגים גלויים במסגרת, בהשראת השעון שעיצב לואי קרטייה ב-1904 עבור הטייס אלברטו סנטוס-דומון, ונחשב לאחד השעונים הראשונים שנועדו לענידה על פרק היד · לוח כסוף עם ספרות רומיות ומחוגים כחולים · כתר עם אבן ספיר · רצועת עור תנין כחולה-שחורה · מק״ט HAY-1011",
    dEn:"Pre-owned · Santos-Dumont model, Large Model case · Brushed steel square case with exposed screws on the bezel, inspired by the watch Louis Cartier designed in 1904 for aviator Alberto Santos-Dumont, regarded as one of the first watches made for the wrist · Silver dial with Roman numerals and blue hands · Sapphire-set crown · Blue-black alligator leather strap · SKU HAY-1011" },

  { id:"men-17", sku:"HAY-1012", sold:true, cat:"men", brand:"Rolex", name:{he:"Rolex Oyster Perpetual וינטג׳ (לוח שמפניה, 34 מ״מ)", en:"Vintage Rolex Oyster Perpetual (Champagne Dial, 34mm)"}, price:13000, cond:"used",
    img:"images/products/men-17-2.webp?v=202612151510", imgs:["images/products/men-17-2.webp?v=202612151510","images/products/men-17-1.webp?v=202612151510","images/products/men-17-3.webp?v=202612151510","images/products/men-17-4.webp?v=202612151510"],
    dHe:"יד שנייה · וינטג׳ · קוטר 34 מ״מ · מארז וביזל בצבע זהב צהוב · לוח שמפניה עם סממני מקל ללא ספרות · זכוכית פלקסיגלס · תנועה אוטומטית · רצועת עור שחורה · מק״ט HAY-1012",
    dEn:"Pre-owned · Vintage · 34mm case · Yellow gold case and bezel · Champagne dial with baton markers, no numerals · Plexiglass crystal · Automatic movement · Black leather strap · SKU HAY-1012" },

  { id:"men-18", sku:"HAY-1013", cat:"men", brand:"Omega × Swatch", name:{he:"Omega × Swatch MoonSwatch Mission to Earthphase Snoopy (Moonshine Gold)", en:"Omega × Swatch MoonSwatch Mission to Earthphase Snoopy (Moonshine Gold)"}, price:2500, cond:"used",
    img:"images/products/men-18-1.webp?v=202612151510", imgs:["images/products/men-18-1.webp?v=202612151510","images/products/men-18-2.webp?v=202612151510","images/products/men-18-3.webp?v=202612151510","images/products/men-18-4.webp?v=202612151510"],
    dHe:"יד שנייה במצב כחדש · שיתוף הפעולה של אומגה וסווטש בהשראת החלל · על דיסק הירח מופיע סנופי, הקשור למשימות החלל מאז שנות ה-60 · תחת אור UV נחשף ציטוט נסתר מהקומיקס של סנופי לצד ירחים וכוכבים זוהרים · קוטר 42 מ״מ · עובי 13.25 מ״מ · מארז ביו-קרמי (שני שלישים קרמיקה ושליש חומר ממקור ביולוגי משמן קיק) בגימור מט-משי · מגיע עם קופסה וכרטיס · מק״ט HAY-1013",
    dEn:"Pre-owned, like new · The Omega × Swatch space-inspired collaboration · Snoopy lounges on the moon sub-dial, a nod to human spaceflight since the 1960s · Under UV light a hidden Snoopy comic quote appears, alongside glowing moons and stars · 42mm diameter · 13.25mm thick · Bioceramic case (two-thirds ceramic, one-third bio-sourced material from castor oil) with a silky matte finish · Comes with box and card · SKU HAY-1013" },
  { id:"men-19", sku:"HAY-1032", sellerWarranty:true, cat:"men", brand:"Casio", name:{he:"Casio Vintage (כסוף, לוח שחור)", en:"Casio Vintage (Silver, Black Dial)"}, price:189, cond:"new",
    img:"images/products/women-12-1.webp?v=202612151510", imgs:["images/products/women-12-1.webp?v=202612151510","images/products/women-12-2.webp?v=202612151510"],
    dHe:"שעון דיגיטלי בסגנון וינטג׳ · יוניסקס, מתאים לגברים ולנשים · מידות 30.3×24.6 מ״מ · עובי 7.3 מ״מ · צמיד פלדת אל-חלד בגוון כסוף עם סוגר מתכוונן (היקף 140 עד 185 מ״מ) · סטופר, טיימר, שעון מעורר ולוח שנה אוטומטי · סוללת CR1216 · אחריות לשנתיים מטעם HAY Watches (לא אחריות יבואן רשמי) · דגם LA670WA-1DF · מק״ט HAY-1032",
    dEn:"Vintage-style digital watch · Unisex, suits men and women · 30.3×24.6mm · 7.3mm thick · silver-tone stainless steel bracelet with adjustable clasp (fits 140–185mm) · Stopwatch, timer, alarm and auto calendar · CR1216 battery · 2-year warranty by HAY Watches (not an official importer warranty) · Model LA670WA-1DF · SKU HAY-1032" },
  { id:"men-20", sku:"HAY-1034", sellerWarranty:true, cat:"men", brand:"Casio", name:{he:"Casio Classic (שחור)", en:"Casio Classic (Black)"}, price:80, cond:"new",
    img:"images/products/men-20-1.webp?v=202612151510", imgs:["images/products/men-20-1.webp?v=202612151510"],
    dHe:"שעון דיגיטלי קלאסי · רצועת שרף שחורה · סטופר מאית שנייה · טיימר · תאורת LED · שעון מעורר · עמיד במים 30 מטר · חיי סוללה כ-7 שנים · אחריות לשנתיים מטעם HAY Watches (לא אחריות יבואן רשמי) · דגם F-91W-1 · מק״ט HAY-1034",
    dEn:"Classic digital watch · Black resin strap · 1/100-second stopwatch · Timer · LED light · Alarm · Water resistant to 30m · Battery life about 7 years · 2-year warranty by HAY Watches (not an official importer warranty) · Model F-91W-1 · SKU HAY-1034" },

  { id:"men-21", sku:"HAY-1036", cat:"men", brand:"Seiko", name:{he:"Seiko קלאסי דו-גווני, לוח שחור", en:"Seiko Classic Two-Tone, Black Dial"}, price:700, cond:"new", available:true,
    img:"images/products/men-21-front.webp?v=202612151510", imgs:["images/products/men-21-front.webp?v=202612151510","images/products/men-21-back.webp?v=202612151510","images/products/men-21-side.webp?v=202612151510"],
    dHe:"חדש · שעון Seiko קלאסי לגברים · תנועת קוורץ Seiko קליבר 6N43 · מארז פלדת אל-חלד בשני גוונים (כסף וזהב), קוטר 39.6 מ״מ ועובי 8.8 מ״מ · לוח שחור עם מחוגים ומדדים בגוון זהב · חלון יום ותאריך · רצועת עור חומה בהטבעת דמוי תנין · עמיד במים עד 100 מטר (10 בר) · מק״ט HAY-1036",
    dEn:"Brand new · Classic Seiko men's watch · Seiko caliber 6N43 quartz movement · Two-tone stainless steel case (silver and gold tone), 39.6mm wide and 8.8mm thick · Black dial with gold-tone hands and indexes · Day and date window · Brown croc-embossed leather strap · Water resistant to 100m (10 bar) · SKU HAY-1036" },
  { id:"men-22", sku:"HAY-1037", cat:"men", brand:"Roberto Marino", name:{he:"Roberto Marino מלבני זהב, לוח לבן", en:"Roberto Marino Rectangular Gold, White Dial"}, price:650, cond:"new", available:true,
    img:"images/products/men-22-front.webp?v=202612151510", imgs:["images/products/men-22-front.webp?v=202612151510"],
    dHe:"חדש · שעון Roberto Marino לגברים, דגם RM2702 · מארז מלבני מפלדת אל-חלד בציפוי זהב · לוח לבן עם ספרות רומיות שחורות ומחוגים בגוון זהב · רצועת עור חומה בהטבעת דמוי תנין · גב מארז מפלדת אל-חלד · עמיד במים עד 30 מטר (3ATM), מתאים להתזות ולא לשחייה · מק״ט HAY-1037",
    dEn:"Brand new · Roberto Marino men's watch, model RM2702 · Rectangular gold-plated stainless steel case · White dial with black Roman numerals and gold-tone hands · Brown croc-embossed leather strap · Stainless steel caseback · Water resistant to 30m (3ATM): suitable for splashes, not for swimming · SKU HAY-1037" },

  // ---- Women's Watches ----
  { id:"women-1", sku:"HAY-1014", cat:"women", brand:"Tissot", name:{he:"Tissot בליסימה סמול ליידי", en:"Tissot Bellissima Small Lady"}, price:1200, cond:"used",
    img:"images/products/women-1-2.webp?v=202612151510",
    imgs:["images/products/women-1-2.webp?v=202612151510","images/products/women-1-1.webp?v=202612151510","images/products/women-1-3.webp?v=202612151510"],
    dHe:"יד שנייה · מק״ט T126.010.66.113.00 · קוטר 26 מ״מ · מארז פלדת אל-חלד 316L משובץ אבנים · זכוכית ספיר עמידה בשריטות עם ציפוי אנטי-רפלקטיבי · תנועת קוורץ שוויצרית (קליבר ETA F03.111) · רצועת עור אמיתית באדום עז עם אבזם פרפר · עמיד למים עד 50 מ׳ · כולל קופסה מקורית של המותג · מק״ט HAY-1014",
    dEn:"Pre-owned · Ref. T126.010.66.113.00 · 26mm case · 316L stainless steel case set with stones · Scratch-resistant sapphire crystal with antireflective coating · Swiss quartz movement (ETA F03.111) · Genuine red leather strap with butterfly deployment clasp · 50m water resistant · Comes with original brand box · SKU HAY-1014" },
  { id:"women-2", sku:"HAY-1015", sold:true, cat:"women", brand:"Tissot", name:{he:"Tissot קרסון פרימיום ליידי", en:"Tissot Carson Premium Lady"}, price:1200, cond:"used",
    img:"images/products/women-2-1.webp?v=202612151510",
    imgs:["images/products/women-2-1.webp?v=202612151510","images/products/women-2-2.webp?v=202612151510"],
    dHe:"יד שנייה · מק״ט T122.210.16.373.00 · קוטר 30 מ״מ · מארז פלדת אל-חלד · לוח בורדו בגימור סאנריי עם אינדקסים רומיים · חלון תאריך · זכוכית ספיר · תנועת קוורץ שוויצרית (קליבר ETA F03.115) · רצועת עור בורדו תואמת · עמיד למים עד 50 מ׳ · מק״ט HAY-1015",
    dEn:"Pre-owned · Ref. T122.210.16.373.00 · 30mm stainless steel case · Burgundy sunray dial with Roman numerals · Date window · Sapphire crystal · Swiss quartz movement (ETA F03.115) · Matching burgundy leather strap · 50m water resistant · SKU HAY-1015" },
  { id:"women-3", sku:"HAY-1016", cat:"women", brand:"Tissot", name:{he:"Tissot A282 זהב וינטג׳, שנייה קטנה", en:"Vintage Tissot A282 Gold Small Second"}, price:1500, cond:"used",
    img:"images/products/women-3-1.webp?v=202612151510",
    imgs:["images/products/women-3-1.webp?v=202612151510","images/products/women-3-2.webp?v=202612151510"],
    dHe:"יד שנייה · מצב מעולה (Near Mint) · שעון וינטג׳ מסדרת Tissot A282 · קוטר 23 מ״מ · מארז מלבני מצופה זהב · לוח לבן עם אינדקסים רומיים · תת-חוגה שניות קטנה · תנועת קוורץ שוויצרית · רצועת עור חום מקורית בגימור קרוקודיל · פריט אספנות קלאסי מתקופת שנות ה-80 · מק״ט HAY-1016",
    dEn:"Pre-owned · Near Mint condition · Vintage Tissot A282 series · 23mm gold-plated rectangular case · White dial with Roman numerals · Small seconds sub-dial · Swiss quartz movement · Original brown crocodile-embossed leather strap · Classic 1980s collector's piece · SKU HAY-1016" },
  { id:"women-5", sku:"HAY-1018", cat:"women", brand:"Burberry", name:{he:"Burberry The City זהב ורוד", en:"Burberry The City Rose Gold"}, price:1000, cond:"new", available:true,
    img:"images/products/women-5-1.webp?v=202612151510",
    imgs:["images/products/women-5-1.webp?v=202612151510","images/products/women-5-2.webp?v=202612151510","images/products/women-5-3.webp?v=202612151510"],
    dHe:"חדש · דגם BU9039 מסדרת The City · קוטר 38 מ״מ · מארז וצמיד פלדת אל-חלד בציפוי זהב ורוד · לוח בגימור סאנריי עם תבנית ה-Check האייקונית של המותג · חלון תאריך · זכוכית ספיר · תנועת קוורץ שוויצרית · אבזם פרפר · עמיד למים עד 50 מ׳ · כולל קופסה מקורית של המותג · מק״ט HAY-1018",
    dEn:"Brand new · Model BU9039, The City collection · 38mm case · Rose gold-plated stainless steel case and bracelet · Sunray dial with the brand's iconic engraved check pattern · Date window · Sapphire crystal · Swiss quartz movement · Butterfly deployment clasp · 50m water resistant · Comes with original brand box · SKU HAY-1018" },

  { id:"women-6", sku:"HAY-1019", sold:true, cat:"women", brand:"Cartier", name:{he:"Cartier Santos Galbée 1567 פלדה וזהב, קוורץ 24 מ״מ (2012)", en:"Cartier Santos Galbée 1567 Steel & Gold Quartz 24mm (2012)"}, price:18000, cond:"used",
    img:"images/products/women-6-1.webp?v=202612151510",
    imgs:["images/products/women-6-1.webp?v=202612151510","images/products/women-6-2.webp?v=202612151510"],
    dHe:"יד שנייה · דגם 1567 Santos Galbée · פלדה וזהב · תנועת קוורץ · קוטר 24 מ״מ · משנת 2012 · לוח לבן עם ספרות רומיות · כתר עם אבן כחולה · מגיע עם קופסה ותעודות · אחריות 6 חודשים · מק״ט HAY-1019",
    dEn:"Pre-owned · Model 1567 Santos Galbée · Steel & gold · Quartz movement · 24mm · 2012 · White dial with Roman numerals · Blue cabochon crown · Box and papers included · 6-month warranty · SKU HAY-1019" },

  { id:"women-7", sku:"HAY-1020", available:true, cat:"women", brand:"Cartier", featured:true, name:{he:"Cartier Tank Large 2015", en:"Cartier Tank Large 2015"}, price:14000, cond:"used",
    img:"images/products/women-7-1.webp?v=202612151510", imgs:["images/products/women-7-1.webp?v=202612151510"],
    dHe:"יד שנייה · דגם Tank Large · משנת 2015 · במצב כמו חדש · מארז פלדה מלבני · לוח לבן עם ספרות רומיות ומחוגים כחולים · כתר עם אבן כחולה · רצועת עור שחורה · מק״ט HAY-1020",
    dEn:"Pre-owned · Tank Large model · 2015 · Like-new condition · Steel rectangular case · White dial with Roman numerals and blue hands · Blue cabochon crown · Black leather strap · SKU HAY-1020" },
  { id:"women-8", sku:"HAY-1021", sold:true, cat:"women", brand:"Rosefield", name:{he:"Rosefield HBBLS בורדו", en:"Rosefield HBBLS Burgundy"}, price:350, cond:"used",
    img:"images/products/women-8-1.webp?v=202612151510", imgs:["images/products/women-8-1.webp?v=202612151510","images/products/women-8-2.webp?v=202612151510"],
    dHe:"יד שנייה · כמו חדש, לא נענד · אחריות מלאה · דגם HBBLS · מארז פלדה מלבני בגימור כסף · לוח בורדו עם מחוגים וסימני שעות כסופים · רצועת עור בורדו · מגיע בקופסה המקורית של המותג, עם השם ROSEFIELD · מחיר הזדמנות · מק״ט HAY-1021",
    dEn:"Pre-owned · Like new, never worn · Full warranty · Model HBBLS · Rectangular silver-tone steel case · Burgundy dial with silver hands and indexes · Burgundy leather strap · Comes in the brand's original box, marked ROSEFIELD · Opportunity price · SKU HAY-1021" },

  { id:"women-9", sku:"HAY-1022", available:true, cat:"women", brand:"Cartier", name:{he:"Cartier Tank Solo Large", en:"Cartier Tank Solo Large"}, price:13500, cond:"used",
    img:"images/products/women-9-1.webp?v=202612151510", imgs:["images/products/women-9-1.webp?v=202612151510"],
    dHe:"יד שנייה · דגם Tank Solo Large, רפרנס 2715 · מתאים לנשים ולגברים · במצב מצוין, עם סוללה חדשה ובדיקת אטימות · מארז פלדת אל חלד מלבני, רוחב 27.5 מ״מ ועובי 7 מ״מ · זכוכית ספיר · לוח לבן עם ספרות רומיות ומחוגים כחולים · כתר עם אבן ספיר כחולה · מנגנון קוורץ שווייצרי, ללא תאריכון · עמיד במים עד 30 מטר (3 ATM) · רצועת עור שחורה חדשה · מגיע עם תעודות מקוריות של קרטייה וקופסה · מק״ט HAY-1022",
    dEn:"Pre-owned · Tank Solo Large, reference 2715 · Suits women and men · Excellent condition, fresh battery and water-resistance check · Rectangular stainless steel case, 27.5mm wide and 7mm thick · Sapphire crystal · White dial with Roman numerals and blue hands · Blue sapphire cabochon crown · Swiss quartz movement, no date · Water resistant to 30m (3 ATM) · New black leather strap · Includes original Cartier papers and box · SKU HAY-1022" },
  { id:"women-10", sku:"HAY-1030", sellerWarranty:true, cat:"women", brand:"Casio", name:{he:"Casio Vintage (זהב, לוח שחור)", en:"Casio Vintage (Gold, Black Dial)"}, price:189, cond:"new",
    img:"images/products/women-10-1.webp?v=202612151510", imgs:["images/products/women-10-1.webp?v=202612151510","images/products/women-10-2.webp?v=202612151510","images/products/women-10-3.webp?v=202612151510"],
    dHe:"שעון נשים דיגיטלי בסגנון וינטג׳ · מידות 30.3×24.6 מ״מ · עובי 7.3 מ״מ · צמיד פלדת אל-חלד בגוון זהב עם סוגר מתכוונן (היקף 140 עד 185 מ״מ) · סטופר, טיימר, שעון מעורר ולוח שנה אוטומטי · סוללת CR1216 · אחריות לשנתיים מטעם HAY Watches (לא אחריות יבואן רשמי) · דגם LA670WGA-1DF · מק״ט HAY-1030",
    dEn:"Women's vintage-style digital watch · 30.3×24.6mm · 7.3mm thick · gold-tone stainless steel bracelet with adjustable clasp (fits 140–185mm) · Stopwatch, timer, alarm and auto calendar · CR1216 battery · 2-year warranty by HAY Watches (not an official importer warranty) · Model LA670WGA-1DF · SKU HAY-1030" },
  { id:"women-11", sku:"HAY-1031", sellerWarranty:true, cat:"women", brand:"Casio", name:{he:"Casio Vintage (זהב)", en:"Casio Vintage (Gold)"}, price:189, cond:"new",
    img:"images/products/women-11-1.webp?v=202612151510", imgs:["images/products/women-11-1.webp?v=202612151510","images/products/women-11-2.webp?v=202612151510","images/products/women-11-3.webp?v=202612151510"],
    dHe:"שעון נשים דיגיטלי בסגנון וינטג׳ · מידות 30.3×24.6 מ״מ · עובי 7.3 מ״מ · צמיד פלדת אל-חלד בגוון זהב עם סוגר מתכוונן (היקף 140 עד 185 מ״מ) · סטופר, טיימר, שעון מעורר ולוח שנה אוטומטי · סוללת CR1216 · אחריות לשנתיים מטעם HAY Watches (לא אחריות יבואן רשמי) · דגם LA670WGA-9DF · מק״ט HAY-1031",
    dEn:"Women's vintage-style digital watch · 30.3×24.6mm · 7.3mm thick · gold-tone stainless steel bracelet with adjustable clasp (fits 140–185mm) · Stopwatch, timer, alarm and auto calendar · CR1216 battery · 2-year warranty by HAY Watches (not an official importer warranty) · Model LA670WGA-9DF · SKU HAY-1031" },
  { id:"women-13", sku:"HAY-1033", sellerWarranty:true, cat:"women", brand:"Casio", name:{he:"Casio Vintage (כסוף, לוח אפור)", en:"Casio Vintage (Silver, Grey Dial)"}, price:189, cond:"new",
    img:"images/products/women-13-1.webp?v=202612151510", imgs:["images/products/women-13-1.webp?v=202612151510"],
    dHe:"שעון נשים דיגיטלי בסגנון וינטג׳ · מידות 30.3×24.6 מ״מ · עובי 7.3 מ״מ · צמיד פלדת אל-חלד בגוון כסוף עם סוגר מתכוונן (היקף 140 עד 185 מ״מ) · סטופר, טיימר, שעון מעורר ולוח שנה אוטומטי · סוללת CR1216 · אחריות לשנתיים מטעם HAY Watches (לא אחריות יבואן רשמי) · דגם LA670WA-7DF · מק״ט HAY-1033",
    dEn:"Women's vintage-style digital watch · 30.3×24.6mm · 7.3mm thick · silver-tone stainless steel bracelet with adjustable clasp (fits 140–185mm) · Stopwatch, timer, alarm and auto calendar · CR1216 battery · 2-year warranty by HAY Watches (not an official importer warranty) · Model LA670WA-7DF · SKU HAY-1033" },

  // ---- Premium Straps ----
  { id:"strap-1", sku:"HAY-1023", cat:"straps", strap:true, name:{he:"רצועת עור פרימיום לשעון", en:"Premium Leather Watch Strap"}, price:120, cond:"new",
    img:"images/products/strap-black-1.webp?v=202612151510",
    imgs:["images/products/strap-black-1.webp?v=202612151510","images/products/strap-black-2.webp?v=202612151510","images/products/strap-gray-1.webp?v=202612151510","images/products/strap-brown-1.webp?v=202612151510","images/products/strap-brown-2.webp?v=202612151510","images/products/strap-cognac-1.webp?v=202612151510","images/products/strap-cognac-2.webp?v=202612151510","images/products/strap-slate-1.webp?v=202612151510","images/products/strap-slate-2.webp?v=202612151510","images/products/strap-rust-1.webp?v=202612151510"],
    dHe:"עור פרימיום עגל טבעי · תפרים תואמי צבע · אבזם פלדה מוברשת · 7 חורי כוונון · שתי לולאות החזקה · זמינה ב-3 אורכים ובמידות 18–24 מ״מ · מק״ט HAY-1023",
    dEn:"Premium natural calfskin leather · Matching stitching · Brushed steel buckle · 7 adjustment holes · Two keeper loops · 3 lengths, 18–24mm widths · SKU HAY-1023",
    colors:[
      { id:"black",  he:"שחור",      hex:"#000000", imgs:["images/products/strap-black-1.webp?v=202612151510","images/products/strap-black-2.webp?v=202612151510"] },
      { id:"gray",   he:"אפור",      hex:"#898884", imgs:["images/products/strap-gray-1.webp?v=202612151510"] },
      { id:"brown",  he:"חום",       hex:"#887066", imgs:["images/products/strap-brown-1.webp?v=202612151510","images/products/strap-brown-2.webp?v=202612151510"] },
      { id:"cognac", he:"קוניאק",    hex:"#b08260", imgs:["images/products/strap-cognac-1.webp?v=202612151510","images/products/strap-cognac-2.webp?v=202612151510"] },
      { id:"slate",  he:"כחול-אפור", hex:"#666f74", imgs:["images/products/strap-slate-1.webp?v=202612151510","images/products/strap-slate-2.webp?v=202612151510"] },
      { id:"rust",   he:"חלודה",     hex:"#9d6f5f", imgs:["images/products/strap-rust-1.webp?v=202612151510"] },
      { id:"olive",  he:"ירוק זית",  hex:"#767c6e", imgs:[] },
      { id:"tan",    he:"טאן",       hex:"#b59268", imgs:[] }
    ],
    lengths:[ {id:"short", he:"קצר"}, {id:"standard", he:"סטנדרטי"}, {id:"long", he:"ארוך"} ],
    sizes:[18,19,20,21,22,24] },
  { id:"strap-2", sku:"HAY-1024", cat:"straps", strap:true, name:{he:"רצועת עור וינטג׳", en:"Vintage Leather Watch Strap"}, price:80, cond:"new",
    img:"images/products/strap-vintage-brown.webp?v=202612151510", imgs:["images/products/strap-vintage-brown.webp?v=202612151510","images/products/strap-vintage-black.webp?v=202612151510","images/products/strap-vintage-beige.webp?v=202612151510"],
    dHe:"עור בסגנון וינטג׳ עם תפרים לבנים בולטים · אבזם פלדה מבריק · 7 חורי כוונון · לולאת החזקה · זמינה ב-3 אורכים ובמידות 18–24 מ״מ · מק״ט HAY-1024",
    dEn:"Vintage-style leather with contrast white stitching · Polished steel buckle · 7 adjustment holes · Keeper loop · 3 lengths, 18–24mm widths · SKU HAY-1024",
    colors:[
      { id:"black", he:"שחור", hex:"#000000", imgs:["images/products/strap-vintage-black.webp?v=202612151510"] },
      { id:"brown", he:"חום",  hex:"#5b3a2f", imgs:["images/products/strap-vintage-brown.webp?v=202612151510"] },
      { id:"beige", he:"בז׳",  hex:"#d8c6a5", imgs:["images/products/strap-vintage-beige.webp?v=202612151510"] }
    ],
    lengths:[ {id:"short", he:"קצר"}, {id:"standard", he:"סטנדרטי"}, {id:"long", he:"ארוך"} ],
    sizes:[18,19,20,21,22,24] },

  { id:"strap-3", sku:"HAY-1038", cat:"straps", strap:true, name:{he:"רצועת עור אפסום / ספיאנו", en:"Epsom / Saffiano Leather Strap"}, price:300, cond:"new",
    img:"images/products/strap-epsom-1.webp?v=20261221", imgs:["images/products/strap-epsom-1.webp?v=20261221","images/products/strap-epsom-2.webp?v=20261221","images/products/strap-epsom-3.webp?v=20261221"],
    dHe:"עור עגל יוקרתי בטקסטורה עדינה, עמיד בפני שריטות ושחיקה · תפרים תואמי צבע · אבזם פלדה מוברשת · זמינה ב-3 אורכים ובמידות 18–24 מ״מ · מק״ט HAY-1038",
    dEn:"Premium calfskin with a fine texture, resistant to scratches and wear · Matching stitching · Brushed steel buckle · 3 lengths, 18–24mm widths · SKU HAY-1038",
    colors:[ { id:"black", he:"שחור", hex:"#000000", imgs:["images/products/strap-epsom-1.webp?v=20261221","images/products/strap-epsom-2.webp?v=20261221","images/products/strap-epsom-3.webp?v=20261221"] } ],
    lengths:[ {id:"short", he:"קצר"}, {id:"standard", he:"סטנדרטי"}, {id:"long", he:"ארוך"} ],
    sizes:[18,19,20,21,22,24] },
  { id:"strap-4", sku:"HAY-1039", cat:"straps", strap:true, name:{he:"רצועת אליגטור פלנק", en:"Alligator Flank Strap"}, price:300, cond:"new",
    img:"images/products/strap-flank-1.webp?v=20261221", imgs:["images/products/strap-flank-1.webp?v=20261221","images/products/strap-flank-2.webp?v=20261221","images/products/strap-flank-3.webp?v=20261221"],
    dHe:"עור עגל בהטבעת אליגטור, קשקשים מעוגלים · תפרים תואמי צבע · אבזם פלדה מוברשת · זמינה ב-3 אורכים ובמידות 18–24 מ״מ · מק״ט HAY-1039",
    dEn:"Calfskin with alligator embossing, rounded scales · Matching stitching · Brushed steel buckle · 3 lengths, 18–24mm widths · SKU HAY-1039",
    colors:[ { id:"black", he:"שחור", hex:"#000000", imgs:["images/products/strap-flank-1.webp?v=20261221","images/products/strap-flank-2.webp?v=20261221","images/products/strap-flank-3.webp?v=20261221"] } ],
    lengths:[ {id:"short", he:"קצר"}, {id:"standard", he:"סטנדרטי"}, {id:"long", he:"ארוך"} ],
    sizes:[18,19,20,21,22,24] },
  { id:"strap-5", sku:"HAY-1040", cat:"straps", strap:true, name:{he:"רצועת עור אליגטור", en:"Genuine Alligator Embossed Strap"}, price:300, cond:"new",
    img:"images/products/strap-alligator-1.webp?v=20261221", imgs:["images/products/strap-alligator-1.webp?v=20261221","images/products/strap-alligator-2.webp?v=20261221","images/products/strap-alligator-3.webp?v=20261221"],
    dHe:"עור עגל משובח בהטבעת קשקשים מרובעים וסימטריים · תפרים תואמי צבע · אבזם פלדה מוברשת · זמינה ב-3 אורכים ובמידות 18–24 מ״מ · מק״ט HAY-1040",
    dEn:"Fine calfskin with symmetrical square-scale embossing · Matching stitching · Brushed steel buckle · 3 lengths, 18–24mm widths · SKU HAY-1040",
    colors:[ { id:"black", he:"שחור", hex:"#000000", imgs:["images/products/strap-alligator-1.webp?v=20261221","images/products/strap-alligator-2.webp?v=20261221","images/products/strap-alligator-3.webp?v=20261221"] } ],
    lengths:[ {id:"short", he:"קצר"}, {id:"standard", he:"סטנדרטי"}, {id:"long", he:"ארוך"} ],
    sizes:[18,19,20,21,22,24] },

  // ---- Accessories & Boxes ----
  { id:"acc-1", sku:"HAY-1025", cat:"accessories", name:{he:"קופסת עור לשעונים", en:"Leather Watch Box"}, price:100, cond:"new",
    img:"images/products/acc-1.webp?v=202612151510",
    boxColors:[{id:"tan",he:"חום-קמל",en:"Tan",hex:"#b8763e"},{id:"green",he:"ירוק",en:"Green",hex:"#1f5c4d"},{id:"black",he:"שחור",en:"Black",hex:"#1a1a1a"}],
    dHe:"רפידה קטיפה פנימית · נעילה מגנטית · מקום לשעון אחד · מק״ט HAY-1025", dEn:"Velvet-lined interior · Magnetic clasp · Single watch slot · SKU HAY-1025" },
  { id:"acc-2", sku:"HAY-1026", cat:"accessories", name:{he:"סט תצוגה לשלושה שעונים", en:"Triple Watch Display Set"}, price:200, cond:"new",
    img:"images/products/acc-2.webp?v=202612151510",
    dHe:"עמדת עץ ממותג · מקום לשלושה שעונים · גימור מט · מק״ט HAY-1026", dEn:"Branded wooden stand · Holds 3 watches · Matte finish · SKU HAY-1026" },
  { id:"acc-3", sku:"HAY-1027", cat:"accessories", name:{he:"ערכת טיפוח וניקוי לשעונים", en:"Watch Care & Cleaning Kit"}, price:170, cond:"new",
    img:"images/products/acc-3.webp?v=202612151510",
    dHe:"מברשת עדינה · מטלית מיקרופייבר · תרסיס ניקוי לזכוכית · מק״ט HAY-1027", dEn:"Soft brush · Microfiber cloth · Crystal cleaning spray · SKU HAY-1027" },
  { id:"acc-4", sku:"HAY-1028", cat:"accessories", name:{he:"ארנק חכם לכרטיסים", en:"Smart Card Wallet"}, price:100, cond:"new",
    img:"images/products/acc-4.webp?v=202612151510",
    dHe:"עיצוב קרבון אלגנטי · מנגנון שליפת כרטיסים בלחיצה · כיס לשטרות · קומפקטי · מתנה לכל מי שרוכש מוצר מהחנות · מק״ט HAY-1028", dEn:"Elegant carbon-fiber look · Push-button card ejector · Bill pocket · Compact · A gift with any purchase from the store · SKU HAY-1028" },
  { id:"acc-5", sku:"HAY-1029", cat:"accessories", name:{he:"מכוון שעון אוטומטי (Watch Winder)", en:"Automatic Watch Winder"}, price:300, cond:"new",
    img:"images/products/acc-5.webp?v=202612151510",
    dHe:"שומר על השעון האוטומטי שלכם תמיד מכוון ומוכן ללבישה · מארז עץ אלגנטי · כרית עור שחורה · 900 סיבובים ביום · סיבוב דו-כיווני · מסך תצוגה · מק״ט HAY-1029", dEn:"Keeps your automatic watch wound and ready to wear · Elegant wooden case · Black leather cushion · 900 turns per day · Bi-directional rotation · Display screen · SKU HAY-1029" },

  // ---- Kids & Teens Watches ----
  { id:"women-14", sku:"HAY-1035", cat:"women", brand:"Fossil", name:{he:"Fossil Harlow קוורץ 27 מ״מ", en:"Fossil Harlow Quartz 27mm"}, price:900, cond:"new", available:true,
    img:"images/products/women-14-twotone.webp?v=202612151510", imgs:["images/products/women-14-twotone.webp?v=202612151510","images/products/women-14-wrist.webp?v=202612151510","images/products/women-14-gold.webp?v=202612151510"],
    boxColors:[
      { id:"twotone", he:"שני גוונים, לוח שנהב", en:"Two-Tone, Ivory Dial", hex:"#d8c27a", imgs:["images/products/women-14-twotone.webp?v=202612151510","images/products/women-14-wrist.webp?v=202612151510"] },
      { id:"gold",    he:"זהב, לוח שחור",        en:"Gold, Black Dial",     hex:"#b8923a", imgs:["images/products/women-14-gold.webp?v=202612151510"] }
    ],
    dHe:"חדש · דגם Harlow לנשים · קוטר 27 מ״מ ורוחב רצועה 16 מ״מ · מארז מתומן מפלדת אל-חלד · לוח בעיטור שיבולת (הרינגבון) עם ספרות רומיות · קריסטל מינרלי עמיד בפני שריטות · תנועת קוורץ מדויקת עם תצוגה אנלוגית בעלת 3 ידיים · צמיד פלדת אל-חלד עם סגירת לחצן דחיפה ואבזם בטיחות מתקפל · ניתן להסיר חוליות להתאמה אישית · בחירה בין 2 צבעים: שני גוונים (כסף וזהב) עם לוח שנהב, וזהב עם לוח שחור · עמיד בפני התזות מים בלבד (3ATM, עד 30 מטר): לא לשחייה ולא למקלחת · מק״ט HAY-1035",
    dEn:"Brand new · Fossil Harlow women's watch · 27mm case, 16mm band width · Octagonal stainless steel case · Herringbone-textured dial with Roman numerals · Scratch-resistant mineral crystal · Precise quartz movement, 3-hand analog display · Stainless steel bracelet with push-button fold-over safety clasp · Links can be removed for a custom fit · Available in 2 colors: Two-Tone (silver and gold) with ivory dial, and Gold with black dial · Splash resistant only (3ATM, 30 meters): not for swimming or showering · SKU HAY-1035" },
  { id:"kids-1", sku:"HAY-2001", cat:"kids", kidType:"digital", gender:"unisex", brand:"", cond:"new",
    name:{he:"שעון דיגיטלי רטרו לילדים ונוער", en:"Retro Digital Watch for Kids & Teens"}, price:60,
    img:"images/products/kids-1-blue.webp?v=202612151510", imgs:["images/products/kids-1-blue.webp?v=202612151510","images/products/kids-1-red.webp?v=202612151510","images/products/kids-1-black.webp?v=202612151510","images/products/kids-1-purple.webp?v=202612151510"],
    boxColors:[
      { id:"blue",   he:"כחול", en:"Blue",   hex:"#1f3fa8", imgs:["images/products/kids-1-blue.webp?v=202612151510"] },
      { id:"red",    he:"אדום", en:"Red",    hex:"#e5381f", imgs:["images/products/kids-1-red.webp?v=202612151510"] },
      { id:"black",  he:"שחור", en:"Black",  hex:"#1a1a1a", imgs:["images/products/kids-1-black.webp?v=202612151510"] },
      { id:"purple", he:"סגול", en:"Purple", hex:"#8f3fd1", imgs:["images/products/kids-1-purple.webp?v=202612151510"] }
    ],
    dHe:"תצוגה דיגיטלית בסגנון רטרו · מארז פלסטיק מלבני בקוטר 38 מ״מ ועובי 10 מ״מ · רצועת גומי ברוחב 16 מ״מ ובאורך 21 ס״מ · תאורת LED אחורית · תצוגה זוהרת · תאריך אוטומטי ולוח שנה מלא · שעון עצר והתראה · עמיד למים · בחירה בין 4 צבעים · מק״ט HAY-2001",
    dEn:"Retro-style digital display · Rectangular plastic case, 38mm diameter and 10mm thick · Rubber strap, 16mm wide and 21cm long · LED backlight · Luminous display · Automatic date and full calendar · Stopwatch and alarm · Water resistant · Available in 4 colors · SKU HAY-2001" },
  { id:"kids-2", sku:"HAY-2002", cat:"kids", kidType:"smart", basicLed:true, gender:"unisex", brand:"", cond:"new",
    name:{he:"שעון LED ספורט לילדים ונוער (אסטרונאוט)", en:"Sport LED Watch for Kids & Teens (Astronaut)"}, price:60,
    img:"images/products/kids-2-black.webp?v=202612151510", imgs:["images/products/kids-2-black.webp?v=202612151510"],
    dHe:"שעון LED אלקטרוני לילדים ונוער · תצוגת LED גדולה ובהירה שמציגה את השעה גם בחושך · עיצוב מרובע נוח · רצועת סיליקון איכותית · עמיד למים, באבק ובנפילות · אורך 240 מ״מ, רוחב 40 מ״מ, גובה 34.5 מ״מ · סוללת כפתור CR2032 כלולה · שעון LED פשוט: ללא כרטיס SIM, שיחות, איתור מיקום (GPS) ולחצן מצוקה · מק״ט HAY-2002",
    dEn:"Electronic LED watch for kids and teens · Large bright LED display that shows the time in the dark · Comfortable square design · Quality silicone strap · Water, dust and drop resistant · 240mm long, 40mm wide, 34.5mm high · CR2032 button cell included · A simple LED watch: no SIM card, calls, location tracking (GPS) or SOS button · SKU HAY-2002" },
  { id:"kids-4", sku:"HAY-2004", cat:"kids", kidType:"smart", basicLed:true, gender:"unisex", brand:"", cond:"new",
    name:{he:"שעון דיגיטלי ספורט לילדים, נגד מים", en:"Water-Resistant Digital Sports Watch for Kids"}, price:120,
    img:"images/products/kids-4-camo.webp?v=202612151510", imgs:["images/products/kids-4-camo.webp?v=202612151510","images/products/kids-4-spec.webp?v=202612151510","images/products/kids-4-back.webp?v=202612151510","images/products/kids-4-red.webp?v=202612151510","images/products/kids-4-green.webp?v=202612151510","images/products/kids-4-gold.webp?v=202612151510"],
    boxColors:[
      { id:"camo",  he:"הסוואה כחולה", en:"Blue Camo", hex:"#3f78c7", imgs:["images/products/kids-4-camo.webp?v=202612151510","images/products/kids-4-spec.webp?v=202612151510","images/products/kids-4-back.webp?v=202612151510"] },
      { id:"red",   he:"שחור ואדום",   en:"Black & Red",   hex:"#d42a2a", imgs:["images/products/kids-4-red.webp?v=202612151510"] },
      { id:"green", he:"שחור וירוק",   en:"Black & Green", hex:"#2fb34a", imgs:["images/products/kids-4-green.webp?v=202612151510"] },
      { id:"gold",  he:"שחור וזהב",   en:"Black & Gold",  hex:"#c9a44c", imgs:["images/products/kids-4-gold.webp?v=202612151510"] }
    ],
    dHe:"שעון דיגיטלי ספורטיבי לילדים · תצוגה דיגיטלית גדולה עם תאורת LED אחורית · תאריך ויום, פורמט 12/24 שעות, שעון מעורר ושעון עצר · רצועת PU רכה ונוחה, בקוטר 43 מ״מ ומשקל 42 גרם · בחירה בין 4 צבעים: הסוואה כחולה, שחור ואדום, שחור וירוק ושחור וזהב · שעון דיגיטלי פשוט: ללא כרטיס SIM, שיחות, איתור מיקום (GPS) ולחצן מצוקה · מק״ט HAY-2004<br><b style=\'font-weight:700;font-size:1.05em;color:#fff\'>נגד מים</b><br>עמיד במים 5ATM (50 מטר) לפי נתוני היצרן: מתאים לשטיפת ידיים, גשם והתזות, ולא מתאים לסאונה ולצלילה",
    dEn:"Sporty digital watch for kids · Large digital display with LED backlight · Date and weekday, 12/24-hour format, alarm and stopwatch · Soft PU strap, 43 mm case, 42 g · Available in 4 colors: Blue Camo, Black & Red, Black & Green and Black & Gold · A simple digital watch: no SIM card, calls, location tracking (GPS) or SOS button · SKU HAY-2004<br><b style=\'font-weight:700;font-size:1.05em;color:#fff\'>Water resistant</b><br>5ATM (50 meters) per manufacturer data: suitable for hand-washing, rain and splashes, not for sauna or diving" }
];

// ===== Gift boxes (packaging options for the gift builder, gifts.html). Prices are validated on the server. =====
const GIFT_BOXES = [
  { id:"matte",  name:"קופסת שחור מט",     short:"מט",    desc:"גימור מט עם מסגרת סגולה דקה", price:50,  sw:"#1c1c24" },
  { id:"wood",   name:"קופסת עץ יוקרתית",  short:"עץ",    desc:"עץ אגוז עם ליטוש ידני",        price:80, sw:"#6d4527" },
  { id:"velvet", name:"קופסת קטיפה",       short:"קטיפה", desc:"בטנת קטיפה בגוון בורדו עמוק",  price:100, sw:"#4a1a2a" }
];

// ===== Gift extras that are not shop products: roses that fill the gift box (gifts.html). Price is validated on the server. =====
const ROSE_PRICE = 35;
const GIFT_EXTRAS = [
  { id:"rose-black",  cat:"gift-extra", color:"black",  name:{he:"ורדים שחורים", en:"Black Roses"},  price:ROSE_PRICE },
  { id:"rose-red",    cat:"gift-extra", color:"red",    name:{he:"ורדים אדומים", en:"Red Roses"},    price:ROSE_PRICE },
  { id:"rose-purple", cat:"gift-extra", color:"purple", name:{he:"ורדים סגולים", en:"Purple Roses"}, price:ROSE_PRICE }
];

const ARTICLES = [
  { he:"איך לבחור את השעון הראשון שלך", en:"How to Choose Your First Watch",
    img:"images/guides/first-watch.jpg",
    video:"assets/showreel.mp4", poster:"assets/showreel-poster.jpg",
    link:"/guide-first-watch" },
  { he:"שעון אוטומטי מול קוורץ", en:"Automatic vs. Quartz",
    img:"images/guides/automatic-vs-quartz.jpg",
    video:"assets/automatic-vs-quartz.mp4", poster:"assets/automatic-vs-quartz-poster.jpg",
    link:"/guide-automatic-vs-quartz" },
  { he:"המדריך לשמירה על רצועות עור", en:"Caring for Leather Straps",
    img:"images/guides/strap-care.webp",
    link:"/guide-strap-care" },
  { he:"למה לא לענוד שעונים מזויפים", en:"Why You Shouldn't Wear Fake Watches",
    img:"https://images.unsplash.com/photo-1646724810360-abfa1bb76d6d?auto=format&fit=crop&w=900&q=70",
    link:"/guide-fake-watches" }
];

// ===== Gift cards (digital, bought from the corporate gifts page; the amount is set here and re-checked by api/checkout.js) =====
const GIFT_CARDS = [
  { id:"gc-200",  giftcard:true, price:200,  name:{he:"גיפט קארד HAY Watches ₪200",   en:"HAY Watches Gift Card ₪200"} },
  { id:"gc-400",  giftcard:true, price:400,  name:{he:"גיפט קארד HAY Watches ₪400",   en:"HAY Watches Gift Card ₪400"} },
  { id:"gc-600",  giftcard:true, price:600,  name:{he:"גיפט קארד HAY Watches ₪600",   en:"HAY Watches Gift Card ₪600"} },
  { id:"gc-1000", giftcard:true, price:1000, name:{he:"גיפט קארד HAY Watches ₪1,000", en:"HAY Watches Gift Card ₪1,000"} }
];

function fmtPrice(n){ return "₪" + Number(n).toLocaleString("en-US"); }

function availabilityHtml(p){
  const isSold = p.sold === true;
  const isAvailable = !isSold && p.available !== false; // default: available, unless sold or explicitly set to false
  const isLast = isAvailable && p.lastUnit === true; // still purchasable, but only one left
  const cls = isLast ? "available last-unit" : (isAvailable ? "available" : "unavailable");
  const heTxt = isSold ? "נמכר" : (isLast ? "יחידה אחרונה במלאי" : (isAvailable ? "במלאי" : "לא זמין"));
  const enTxt = isSold ? "Sold" : (isLast ? "Last unit in stock" : (isAvailable ? "In stock" : "Unavailable"));
  return `<span class="avail-badge ${cls}"><span class="avail-dot"></span><span class="he-txt">${heTxt}</span><span class="en-txt">${enTxt}</span></span>`;
}

function productImgHtml(p){
  const src = (typeof bestProductImg === 'function') ? bestProductImg(p) : p.img;
  const avail = availabilityHtml(p);
  if(src){
    // 560px variant for cards (much lighter to download and decode while scrolling); full size for large screens/zoom
    const sm = /\.webp(\?|$)/.test(src) ? src.replace(/\.webp(\?|$)/, '-sm.webp$1') : '';
    const srcset = sm ? ` srcset="${sm} 560w, ${src} 1000w" sizes="(max-width:640px) 48vw, (max-width:1100px) 31vw, 290px"` : '';
    return `${avail}<img src="${src}"${srcset} alt="${p.name.en}" loading="lazy" decoding="async">`;
  }
  const brand = p.brand ? p.brand.toUpperCase() : '';
  return `${avail}<div class="img-placeholder">
    <span class="ph-brand">${brand}</span>
    <span class="he-txt ph-note">תמונת מוצר בהמתנה</span><span class="en-txt ph-note">Product photo pending</span>
  </div>`;
}

// ===== Terms confirmation before payment =====
// Shows a small dialog with a required checkbox (terms + privacy policy). Resolves true only if the visitor agrees.
function confirmTerms(){
  return new Promise(function(resolve){
    const prevFocus = document.activeElement;
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(5,4,10,.78);display:flex;align-items:center;justify-content:center;padding:18px;';
    ov.innerHTML =
      '<div role="dialog" aria-modal="true" aria-labelledby="ctTitle" dir="rtl" style="background:#131019;color:#F3F0FA;border:1px solid rgba(155,110,243,.35);border-radius:4px;max-width:420px;width:100%;padding:26px 24px;font-family:inherit;line-height:1.7;">' +
        '<h3 id="ctTitle" style="margin:0 0 10px;font-size:1.2rem;font-weight:500;">לפני התשלום</h3>' +
        '<label style="display:flex;align-items:flex-start;gap:10px;font-size:.95rem;cursor:pointer;">' +
          '<input type="checkbox" id="ctOk" style="flex:none;width:18px;height:18px;margin:4px 0 0;accent-color:#9b6ef3;cursor:pointer;">' +
          '<span>קראתי ואני מסכים/ה ל<a href="/terms" target="_blank" rel="noopener" style="color:#b99bff;text-decoration:underline;">תקנון האתר</a> ול<a href="/privacy" target="_blank" rel="noopener" style="color:#b99bff;text-decoration:underline;">מדיניות הפרטיות</a>.</span>' +
        '</label>' +
        '<div style="display:flex;gap:10px;margin-top:20px;">' +
          '<button type="button" id="ctGo" disabled style="flex:1;padding:12px;border:1px solid #9b6ef3;background:#9b6ef3;color:#fff;border-radius:2px;font:inherit;cursor:not-allowed;opacity:.5;">המשך לתשלום</button>' +
          '<button type="button" id="ctNo" style="padding:12px 18px;border:1px solid rgba(255,255,255,.2);background:transparent;color:#F3F0FA;border-radius:2px;font:inherit;cursor:pointer;">ביטול</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    const ok = ov.querySelector('#ctOk'), go = ov.querySelector('#ctGo'), no = ov.querySelector('#ctNo');
    function done(v){ document.removeEventListener('keydown', onKey); ov.remove(); try{ prevFocus && prevFocus.focus(); }catch(e){} resolve(v); }
    function onKey(e){ if(e.key === 'Escape') done(false); }
    document.addEventListener('keydown', onKey);
    ok.addEventListener('change', function(){ go.disabled = !ok.checked; go.style.opacity = ok.checked ? '1' : '.5'; go.style.cursor = ok.checked ? 'pointer' : 'not-allowed'; });
    go.addEventListener('click', function(){ if(ok.checked) done(true); });
    no.addEventListener('click', function(){ done(false); });
    ov.addEventListener('click', function(e){ if(e.target === ov) done(false); });
    ok.focus();
  });
}

// ===== סליקת HYPAY (יאד) =====
// הלקוח שולח לשרת רק מזהה מוצר ואפשרויות. המחיר, שם המוצר וחתימת התשלום נקבעים בשרת (api/checkout.js),
// כך שאי אפשר לשנות מחיר מהדפדפן.
let _buying = false;
const WHATSAPP_NUMBER = "97289944449";

function whatsappOrder(productId, opts){
  const p = PRODUCTS.find(x => x.id === productId) || GIFT_CARDS.find(x => x.id === productId);
  let text = 'היי, אני מעוניין/ת לרכוש: ' + (p ? p.name.he : productId);
  if(p && p.boxColors && opts && opts.color){
    const bc = p.boxColors.find(x => x.id === opts.color);
    if(bc) text += ', צבע ' + bc.he;
  }
  if(p && p.strap && opts){
    const c = (p.colors || []).find(x => x.id === opts.color);
    const l = (p.lengths || []).find(x => x.id === opts.length);
    text += [c && ', ' + c.he, l && ', ' + l.he, opts.size && ', ' + opts.size + ' מ״מ', opts.qty && ', כמות ' + opts.qty].filter(Boolean).join('');
  }
  window.location.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}

async function buyNow(productId, opts){
  if(_buying) return;
  _buying = true;
  try{
    if(!(await confirmTerms())) return;
    const r = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: String(productId), opts: opts || {} })
    });
    const data = await r.json().catch(() => ({}));
    if(r.ok && data.ok && typeof data.url === 'string' && (data.url.indexOf('https://pay.hyp.co.il/') === 0 || data.url.indexOf('https://icom.yaad.net/') === 0)){
      window.location.href = data.url;
      return;
    }
    // Payment not enabled yet (no terminal) or API unavailable: continue the order over WhatsApp.
    if(data.error === 'payment_not_configured' || r.status === 404 || r.status === 503){ whatsappOrder(productId, opts); return; }
    if(data.error === 'not_available') alert('המוצר הזה כבר לא זמין לרכישה.');
    else {
      console.warn('checkout error', data.error, data.detail || '');
      // Temporary: online payment is being finalized. Offer to complete the order over WhatsApp.
      if(confirm('התשלום המקוון באתר יהיה זמין בקרוב, ואנחנו עובדים על זה.\nבינתיים מוזמנים ליצור איתנו קשר ונשמח להשלים את ההזמנה יחד.\n\nלפתוח שיחת וואטסאפ?')) whatsappOrder(productId, opts);
    }
  }catch(e){
    alert('אירעה שגיאה בחיבור. נסו שוב בעוד רגע, או צרו איתנו קשר.');
  }finally{
    _buying = false;
  }
}


// ===== Customer reviews =====
// Add ONLY real reviews (with the customer's permission). The reviews section stays hidden while this list is empty.
// Format: { name:"שם פרטי + אות", stars:5, text:"הטקסט של הלקוח", source:"Google" /* optional */, date:"2026-09" /* optional */ }
const REVIEWS = [];
