// สร้างหน้ารถทีละคันให้ Google อ่าน และแผนผังเว็บ จากข้อมูลใน shop.js
// เพิ่มหรือแก้รถแล้วรัน: node tools/pages.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), at = f => path.join(root, f);
const { SHOP, CARS } = new Function(fs.readFileSync(at('shop.js'), 'utf8') + ';return { SHOP, CARS }')();
const URL = 'https://chairojusecar.github.io/', NAME = 'ชัยโรจน์ ยูสคาร์';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const num = p => +String(p || '').replace(/\D/g, '');
const cost = c => num(c.price) ? `${c.price} บาท` : 'สอบถามราคา';
const year = c => c.model ? `ปี ${c.model}` : `จดทะเบียนปี ${c.registered}`;
const full = c => `${c.name} ${year(c)}`;
const intl = '+66' + num(SHOP.phone);
const cars = CARS.filter(c => !c.sold);
const logo = fs.readFileSync(at('index.html'), 'utf8').match(/<svg width="0"[\s\S]*?<\/svg>/)[0];
const dealer = { '@type':['AutoDealer', 'MotorcycleDealer'], '@id':URL + '#shop', name:NAME, alternateName:['Chairoj UseCar', 'ชัยโรจน์ ยูสคาร์ สงขลา'], url:URL, image:URL + 'og.jpg', telephone:intl, email:SHOP.email, legalName:SHOP.company,
  address:{ '@type':'PostalAddress', streetAddress:'137/10 หมู่ 5 ตำบลเกาะแต้ว', addressLocality:'เมืองสงขลา', addressRegion:'สงขลา', postalCode:'90000', addressCountry:'TH' },
  sameAs:['https://www.facebook.com/ChairojUseCar'] };

function page(c) {
  const url = `${URL}car/${c.id}.html`, title = `${full(c)} มือสอง สงขลา ${cost(c)}`;
  const rows = [['รุ่นปี', c.model], ['จดทะเบียนปี', c.registered], ['ใช้งานมา', c.km && c.km + ' กม.'], ['แบบรถ', c.type], ['เครื่องยนต์', c.engine], ['เกียร์', c.gear], ['สี', c.color], ['รับประกัน', c.warranty]].filter(r => r[1]);
  const desc = `ขาย ${full(c)} มือสอง ${cost(c)}` + [c.km && ` ใช้งานมา ${c.km} กม.`, c.gear && ` เกียร์${c.gear}`, c.color && ` สี${c.color}`].filter(Boolean).join('') + ` ดูรูปจริง ${c.photos.length} รูป ที่${NAME} จ.สงขลา โทร ${SHOP.phone}`;
  const data = { '@context':'https://schema.org', '@type':['Product', 'Car'], name:full(c), description:desc, url, image:c.photos.slice(0, 6).map(p => URL + p),
    brand:{ '@type':'Brand', name:c.name.split(' ')[0] }, itemCondition:'https://schema.org/UsedCondition' };
  if (c.model) data.vehicleModelDate = c.model;
  if (c.km) data.mileageFromOdometer = { '@type':'QuantitativeValue', value:num(c.km), unitCode:'KMT' };
  if (c.color) data.color = c.color;
  if (num(c.price)) data.offers = { '@type':'Offer', price:num(c.price), priceCurrency:'THB', availability:'https://schema.org/InStock', itemCondition:'https://schema.org/UsedCondition', url, seller:dealer };
  const others = cars.filter(x => x !== c).sort((a, b) => (b.type === c.type) - (a.type === c.type));
  const ask = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี สนใจ ${full(c)} คันนี้ยังอยู่ไหม`);
  return `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ${NAME}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${URL + c.photos[0]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14171C">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="icon" href="../icon.png" sizes="192x192" type="image/png">
<link rel="stylesheet" href="../style.css">
${ld(data)}
</head>
<body class="solo">
${logo}
<header class="top"><div class="wrap">
  <a class="brand" href="../" aria-label="${NAME} หน้าแรก"><svg aria-hidden="true"><use href="#carmark"/></svg></a>
  <nav aria-label="เมนูหลัก"><a href="../#cars">รถที่มีตอนนี้</a><a class="tel" href="tel:${intl}">โทร ${SHOP.phone}</a></nav>
</div></header>
<main id="carview" class="wrap">
  <a class="back" href="../#cars">กลับไปดูรถทั้งหมด</a>
  <div class="detail">
    <a href="../#car-${c.id}"><img class="lead-photo" src="../${c.photos[0]}" alt="${esc(full(c))}"></a>
    <div class="info">
      <h1>${esc(full(c))}</h1>
      <p class="price" id="price">${cost(c)}</p>
      <dl>${rows.map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>
      <a class="btn" href="${esc(ask)}" target="_blank" rel="noopener">ถามเรื่องคันนี้ทาง Messenger</a>
      <a class="btn dark" href="tel:${intl}">โทร ${SHOP.phone}</a>
      <a class="calc" href="../#car-${c.id}">เปิดหน้ารถแบบเต็ม</a>
    </div>
    <div class="extra">
      ${c.points && c.points.length ? `<h2>รายละเอียดจากร้าน</h2>
      <ul class="points">${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      <h2>รูปรถคันจริง</h2>
      <div class="shots">${c.photos.slice(1).map((p, i) => `<img src="../${p}" alt="${esc(full(c))} รูปที่ ${i + 2}" loading="lazy">`).join('')}</div>
    </div>
  </div>
  <h2>รถคันอื่นที่ร้าน</h2>
  <ul class="more">${others.map(o => `<li><a href="${o.id}.html">${esc(full(o))}</a></li>`).join('')}</ul>
  <p class="shop-line">${NAME} ${esc(SHOP.address)}</p>
</main>
<script src="../shop.js"></script>
<script>
// ราคาและสถานะล่าสุดจาก shop.js
{ const c = CARS.find(x => x.id === '${c.id}'); document.getElementById('price').textContent = !c || c.sold ? 'ขายแล้ว' : c.price ? c.price + ' บาท' : 'สอบถามราคา'; }
</script>
</body>
</html>
`;
}

fs.rmSync(at('car'), { recursive:true, force:true });
fs.mkdirSync(at('car'));
for (const c of cars) fs.writeFileSync(at(`car/${c.id}.html`), page(c));

const day = new Date().toISOString().slice(0, 10);
const urls = ['', ...['ms', 'en', 'zh-Hans', 'ms-Arab'].map(l => '?lang=' + l), ...['guide.html', 'service.html', 'prb.html', 'free.html'].flatMap(f => [f, ...['ms', 'en', 'zh-Hans', 'ms-Arab'].map(l => `${f}?lang=${l}`)]), ...cars.map(c => `car/${c.id}.html`)];
fs.writeFileSync(at('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `<url><loc>${URL}${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}
</urlset>
`);

// ข้อมูลหน้า พ.ร.บ. ให้ Google อ่าน ดึงคำถามคำตอบจากหน้าเอง
{
  const f = at('prb.html'), s = fs.readFileSync(f, 'utf8'), qa = [...s.matchAll(/<dt>([^<]+)<\/dt><dd>([^<]+)<\/dd><\/div>/g)];
  if (qa.length < 3) throw Error('คำถามในหน้า พ.ร.บ.');
  const data = [{ '@context':'https://schema.org', '@type':'Service', name:'ต่อ พ.ร.บ. รถยนต์และมอเตอร์ไซค์', serviceType:'ช่วยดำเนินการต่อ พ.ร.บ.', areaServed:'สงขลา', url:URL + 'prb.html', provider:dealer }, { '@context':'https://schema.org', '@type':'FAQPage', mainEntity:qa.map(([, q, a]) => ({ '@type':'Question', name:q, acceptedAnswer:{ '@type':'Answer', text:a } })) }];
  fs.writeFileSync(f, s.replace(/(<!-- page-data -->)[\s\S]*?(<!-- \/page-data -->)/, (_, a, b) => a + '\n' + data.map(ld).join('\n') + '\n' + b));
}

let h = fs.readFileSync(at('index.html'), 'utf8');
const put = (name, s) => { const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`); if (!re.test(h)) throw Error(name); h = h.replace(re, (_, a, b) => `${a}\n${s}\n${b}`); };
put('shop-data', ld({ '@context':'https://schema.org', ...dealer }));
put('car-links', `<ul class="more">${cars.map(c => `<li><a href="car/${c.id}.html">${esc(full(c))} ${cost(c)}</a></li>`).join('')}</ul>`);
const stamp = s => s.replace(/(href|src|srcset)="(\.\.\/)?((?:style\.css|shop\.js|lang\.js|core\.js|app\.js|guide\.css|guide-lang\.js|guide\.js|page\.js|page-lang\.js|bot\.css|bot-lang\.js|bot\.js|shopfront\.webp|shopfront-m\.webp|owner\.webp))(\?v=\w+)?"/g, (_, a, u, f) => `${a}="${u || ''}${f}?v=${require('crypto').createHash('md5').update(fs.readFileSync(at(f))).digest('hex').slice(0, 8)}"`);
fs.writeFileSync(at('index.html'), stamp(h));
for (const f of ['guide.html', 'service.html', 'prb.html', 'free.html']) fs.writeFileSync(at(f), stamp(fs.readFileSync(at(f), 'utf8')));
for (const c of cars) { const f = at(`car/${c.id}.html`); fs.writeFileSync(f, stamp(fs.readFileSync(f, 'utf8'))); }
console.log(cars.length, 'cars');
