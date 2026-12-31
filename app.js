/* เลือกแบบรถ */
const TYPES = ['SUV', 'รถเก๋ง', 'แฮทช์แบ็ก', 'รถเล็ก', 'ครอสโอเวอร์', 'PPV', 'กระบะ 4 ประตู', 'กระบะตอนเดียว', 'MPV', 'รถตู้'];
const COLORS = { ขาว:'#FFFFFF', ดำ:'#1F2327', เงิน:'#C6CBD0', แดง:'#C40011', เหลือง:'#FFC42E' };
function radio(name, value, label, checked) {
  const l = el('label'), i = el('input');
  Object.assign(i, { type:'radio', name, value, checked });
  if (label) keep(i, 'aria-label', 'สี{x}', { x:label });
  l.append(i);
  return l;
}
for (const x of TYPES) {
  const l = radio('type', x, '', x === 'SUV');
  l.append(el('span', x));
  $('types').append(l);
}
for (const [name, hex] of Object.entries(COLORS)) {
  const l = radio('color', name, name, name === 'ขาว');
  keep(l, 'title', 'สี{x}', { x:name });
  l.style.setProperty('--c', hex);
  $('colors').append(l);
}
function pick() {
  const f = new FormData($('pick')), b = $('budget').value, vars = { x:f.get('type'), c:f.get('color'), n:b };
  const s = b ? 'สวัสดี สนใจ {x} สี{c} งบไม่เกิน {n} บาท มีคันไหนแนะนำบ้าง' : 'สวัสดี สนใจ {x} สี{c} มีคันไหนแนะนำบ้าง';
  $('msg').textContent = both(s, vars);
  chat($('send'), s, vars);
}
$('pick').addEventListener('change', pick);
$('pick').addEventListener('submit', e => e.preventDefault());
pick();

/* เบอร์โทรและบริการ */
const tel = 'tel:' + SHOP.phone.replace(/[^\d+]/g, '');
if (SHOP.phone) for (const a of document.querySelectorAll('[data-phone]')) {
  a.href = tel;
  say(a, a.dataset.phone || 'โทร {n}', { n:SHOP.phone });
  a.hidden = false;
}
if (SHOP.reviews) { say($('reviews'), SHOP.reviews); $('reviews').hidden = false; }
const ICONS = [
  'M3 16v-4l2.5-6h13L21 12v4M3 12h18M3 16h18v3h-3v-3M3 16v3h3v-3M7 14h1M16 14h1',
  'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5',
  'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4',
  'M5 3h10l4 4v14H5zM9 15l6-6M9.5 9.5h.01M14.5 14.5h.01',
  'M9 4H5v17h14V4h-4M9 2.5h6v3H9zM8.5 13.5l2.5 2.5 4.5-5',
  'M12 3l7.5 2.5v6c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500v-6zM8.500 12l2.500 2.500 4.500-5',
  'M3 6h18v12H3zM6.5 10h4M6.5 14h4M14 10h3.5M14 14h3.5',
  'M5.500 13a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M18.500 13a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M5.500 16.500L9 11h6l3.500 5.500M15 11l-1.500-4H17M7 9h4',
];
for (const [i, x] of SERVICES.entries()) {
  const li = el('li'), a = el('a');
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i % ICONS.length]}"/></svg>`;
  a.append(el('span', x));
  const to = { 'จัดไฟแนนซ์':'#finance', 'เช็กสภาพรถทั่วไป':'service.html#check', 'งานทะเบียนรถ':'service.html#registry', 'ต่อ พ.ร.บ.':'prb.html', 'จักรยานยนต์มือสอง':'#moto' }[x];
  if (!to) { chat(a, 'สวัสดี ขอสอบถามเรื่อง{x}', { x }); a.target = '_blank'; a.rel = 'noopener'; }
  else if (to[0] === '#') a.href = to; else a.dataset.page = to;
  li.append(a);
  $('services').append(li);
}

chat($('moto-ask'), 'สวัสดี ขอสอบถามเรื่อง{x}', { x:'จักรยานยนต์มือสองที่มีขายตอนนี้' });

/* โปรโมชั่น */
if (PROMO.show) {
  const art = ['<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 11h6l3.500 5.500M15 11l-1.500-4H17M7 9h4"/>', '<path d="M5 3c0 7 3 11 7 11s7-4 7-11"/><circle cx="12" cy="17.500" r="3.500"/>', '<rect x="2.500" y="6" width="19" height="12" rx="1.500"/><circle cx="12" cy="12" r="2.800"/><path d="M6 9.500v5M18 9.500v5"/>'];
  PROMO.gifts.forEach((x, i) => {
    const li = el('li');
    if (art[i]) li.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + art[i] + '</svg>';
    li.append(el('span', x));
    $('promo-gifts').append(li);
  });
  for (const k of ['title', 'detail', 'extra', 'terms']) say($('promo-' + k), PROMO[k]);
  $('promo-photo').src = PROMO.photo;
  chat($('promo-ask'), 'สวัสดี ขอสอบถามโปรโมชั่นปีใหม่');
  $('promo').hidden = false;
}

/* ลิงก์ของรถแต่ละคัน รถยนต์ #car-... จักรยานยนต์ #bike-... */
BIKES.forEach(b => { b.bike = true; if (b.years) b.years = '\u2066' + b.years + '\u2069'; });
const hashOf = c => (c.bike ? '#bike-' : '#car-') + c.id;
const found = () => { const h = decodeURIComponent(location.hash); return [...CARS, ...BIKES].find(x => hashOf(x) === h); };

/* รายการรถจาก shop.js: หน้าแรกเป็นการ์ด กดแล้วเปิดหน้าของรถคันนั้น */
const link = (text, href, cls) => {
  const a = el('a', text, cls);
  a.href = href;
  if (/^http/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
};
const specs = list => {
  const ul = el('ul', '', 'facts');
  for (const [s, n] of list) if (n) ul.append(el('li', s, '', { n, x:n }));
  return ul;
};
const priceEl = (tag, c, cls) => el(tag, c.sold ? 'ขายแล้ว' : c.price ? '{n} บาท' : 'สอบถามราคา', cls, { n:c.price });
const photo = (src, alt, lazy) => Object.assign(el('img', '', 'ph'), lazy ? { loading:'lazy' } : {}, { src, alt, width:1280, height:720 });

if (CARS.length) {
  const ul = el('ul', '', CARS.length < 3 ? 'list few' : 'list');
  for (const c of CARS) {
    const li = el('li', '', c.sold ? 'sold' : ''), pics = c.photos || [];
    const pic = link('', '#car-' + c.id, 'pic');
    pic.tabIndex = -1;
    pic.setAttribute('aria-hidden', 'true');
    pic.append(pics.length ? photo(pics[0], '', true) : el('div', 'ยังไม่มีรูป', 'ph'));
    if (pics.length > 1) pic.append(el('span', '{n} รูป', 'count', { n:pics.length }));
    if (PROMO.show && c.promo && !c.sold) pic.append(el('span', 'แถมมอเตอร์ไซค์', 'gift'));
    const go = link('ดูรถคันนี้', '#car-' + c.id, 'btn dark');
    keep(go, 'aria-label', 'ดูรถคันนี้ {x}', { x:c.name });
    li.append(pic, el('h3', c.name),
      specs([c.model ? ['ปี {n}', c.model] : ['จดทะเบียน {n}', c.registered], ['{n} กม.', c.km], ['เกียร์{x}', c.gear], ['{x}', c.engine]]));
    const buy = el('div', '', 'buy');
    buy.append(priceEl('p', c, 'price'), go);
    li.append(buy);
    li.dataset.promo = PROMO.show && c.promo && !c.sold ? 1 : '';
    li.dataset.type = c.type || '';
    li.dataset.price = String(c.price || '').replace(/\D/g, '');
    li.dataset.year = c.model || c.registered || 0;
    ul.append(li);
  }
  const types = [...new Set(CARS.map(c => c.type).filter(Boolean))], bar = el('div', '', 'filter');
  if (types.length > 1) {
    const set = el('fieldset');
    set.append(el('legend', 'เลือกแบบรถ', 'sr'));
    const chips = el('div', '', 'chips');
    for (const x of ['ทั้งหมด', ...(CARS.some(c => c.promo && !c.sold) && PROMO.show ? ['ร่วมโปรปีใหม่'] : []), ...types]) {
      const l = radio('show', x, '', x === 'ทั้งหมด');
      l.append(el('span', x));
      chips.append(l);
    }
    set.append(chips);
    bar.append(set);
  }
  const none = el('p', 'ไม่มีรถตรงเงื่อนไขนี้ ลองเพิ่มงบหรือเลือกแบบอื่น', 'none');
  none.hidden = true;
  const max = el('select');
  max.append(Object.assign(el('option', 'ทุกราคา'), { value:'' }));
  const steps = [200000, 250000, 300000, 400000].filter(n => CARS.some(c => !c.sold && c.price && +c.price.replace(/\D/g, '') <= n));
  for (const n of steps) max.append(Object.assign(el('option', 'ไม่เกิน {n} บาท', '', { n:baht(n) }), { value:n }));
  const filter = () => {
    const x = (bar.querySelector('[name=show]:checked') || { value:'ทั้งหมด' }).value;
    for (const li of ul.children) {
      const type = x === 'ร่วมโปรปีใหม่' ? li.dataset.promo : x === 'ทั้งหมด' || li.dataset.type === x;
      li.hidden = !type || !!max.value && !(li.dataset.price && +li.dataset.price <= +max.value);
    }
    none.hidden = [...ul.children].some(li => !li.hidden);
  };
  bar.addEventListener('change', filter);
  const sorts = el('div', '', 'sorts'), cap = el('label', '', 'sort');
  cap.append(el('span', 'ราคา'), max);
  sorts.append(cap);
  bar.append(sorts);
  for (const n of [...steps.slice(0, 3), '']) {
    const b = n ? el('button', 'ไม่เกิน {n} บาท', '', { n:baht(n) }) : el('button', 'ทุกราคา');
    b.type = 'button';
    b.addEventListener('click', () => {
      max.value = n;
      const every = bar.querySelector('[name=show][value="ทั้งหมด"]');
      if (every) every.checked = true;
      bar.dispatchEvent(new Event('change'));
      $('cars').scrollIntoView();
    });
    $('budgets').append(b);
  }
  $('finder').hidden = false;
  if (CARS.length > 1) {
    const l = el('label', '', 'sort'), s = el('select'), start = [...ul.children];
    l.append(el('span', 'เรียงตาม'));
    for (const [v, x] of [['', 'แนะนำ'], ['low', 'ราคาต่ำไปสูง'], ['high', 'ราคาสูงไปต่ำ'], ['new', 'ปีใหม่กว่าก่อน']]) s.append(Object.assign(el('option', x), { value:v }));
    s.addEventListener('change', () => {
      const by = { low:(a, b) => (a.dataset.price || 1e9) - (b.dataset.price || 1e9), high:(a, b) => b.dataset.price - a.dataset.price, new:(a, b) => b.dataset.year - a.dataset.year }[s.value];
      ul.append(...(by ? [...start].sort(by) : start));
    });
    l.append(s);
    sorts.append(l);
  }
  const more = el('p', '', 'more');
  more.append(link('ดูรถคันอื่นบนเพจ Facebook', 'https://www.facebook.com/ChairojUseCar'));
  const first = innerWidth <= 900 ? 4 : 6;
  if (CARS.length > first) {
    ul.classList.add('less');
    const all = el('button', 'ดูรถทั้งหมด {n} คัน', 'btn dark all', { n:CARS.length });
    all.type = 'button';
    const open = () => { ul.classList.remove('less'); all.remove(); };
    all.addEventListener('click', () => { open(); ul.children[first].querySelector('.btn').focus({ preventScroll:true }); });
    bar.addEventListener('change', open);
    more.prepend(all);
  }
  $('stock').replaceChildren(bar, none, ul, more);
}

/* แท็บคำนวณไฟแนนซ์ */
function tab(id) {
  for (const x of ['borrow', 'loan']) {
    $(x).hidden = x !== id;
    $('tab-' + x).setAttribute('aria-selected', x === id);
    $('tab-' + x).tabIndex = x === id ? 0 : -1;
  }
}
for (const x of ['borrow', 'loan']) {
  $('tab-' + x).addEventListener('click', () => tab(x));
  $('tab-' + x).addEventListener('keydown', e => {
    if (!/^Arrow(Left|Right)$/.test(e.key)) return;
    const to = x === 'loan' ? 'borrow' : 'loan';
    tab(to);
    $('tab-' + to).focus();
  });
}
if (location.hash === '#loan') tab('loan');

/* จักรยานยนต์ การ์ดแบบเดียวกับรถยนต์ */
for (const b of BIKES) {
  const li = el('li'), pic = link('', hashOf(b), 'pic'), buy = el('div', '', 'buy'), go = link('ดูรายละเอียด', hashOf(b), 'btn dark');
  const im = Object.assign(el('img'), { src:b.photos[0], width:880, height:660, loading:'lazy' });
  keep(im, 'alt', b.sold ? '{x} สี{y} ขายแล้ว' : '{x} สี{y}', { x:b.name, y:b.color });
  pic.tabIndex = -1;
  pic.append(im);
  if (b.sold) pic.append(el('span', 'ขายแล้ว', 'gift')); else buy.append(priceEl('p', b, 'price'));
  keep(go, 'aria-label', 'ดูรายละเอียด {x} สี{y}', { x:b.name, y:b.color });
  buy.append(go);
  li.append(pic, el('h3', b.name), specs([['{x}', b.color], ['{n} ซีซี', b.cc], b.model ? ['ปี {n}', b.model] : ['โฉมปี {n}', b.years]]), buy);
  $('bikes').append(li);
}

/* ภาพลูกค้ารับรถ แสดง 7 รูปแรก กดแล้วดูทั้งหมด บนมือถือเลื่อนข้างได้ครบ */
for (const v of THANKS) {
  const li = el('li'), im = Object.assign(el('img'), { src:v.photo, width:900, height:900, loading:'lazy' });
  keep(im, 'alt', v.label);
  li.append(im, el('span', v.label));
  $('thanks-list').append(li);
}
if (THANKS.length) {
  const li = el('li', '', 'more-reviews'), ul = $('thanks-list');
  li.append(el('p', SHOP.reviews), link('อ่านรีวิวบน Facebook', 'https://www.facebook.com/ChairojUseCar/reviews', 'btn'));
  ul.append(li);
  if (THANKS.length > 7) {
    const b = el('button', 'ดูรูปลูกค้าทั้งหมด {n} รูป', 'btn light all-thanks', { n:THANKS.length });
    b.type = 'button';
    b.addEventListener('click', () => { ul.classList.remove('some'); b.remove(); ul.children[7].tabIndex = -1; ul.children[7].focus({ preventScroll:true }); });
    ul.classList.add('some'); ul.after(b);
  }
  $('thanks').hidden = false;
}

/* คลิปแนวตั้งจาก Facebook โหลดเมื่อเลื่อนมาใกล้ ตัวเล่นของ Facebook กว้าง 267 จึงขยายให้เต็มการ์ด */
const fit = new ResizeObserver(list => { for (const e of list) e.target.firstChild.style.scale = e.contentRect.width / 267; });
VIDEOS.forEach((v, i) => {
  const li = el('li'), reel = /\/(?:reel|videos)\/\d+/.test(v.url);
  if (reel) {
    const box = el('div', '', 'play'), f = el('iframe');
    keep(f, 'title', v.title || 'คลิปที่ {n}', { n:i + 1 });
    Object.assign(f, { loading:'lazy', width:267, height:476, allowFullscreen:true, allow:'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share' });
    f.src = 'https://www.facebook.com/plugins/video.php?height=476&href=' + encodeURIComponent(v.url) + '&show_text=false&width=267&t=0';
    box.append(f);
    fit.observe(box);
    li.append(box);
  }
  const go = link('', v.url, 'clip');
  go.append(el('strong', v.title || 'คลิปที่ {n}', '', { n:i + 1 }), el('span', 'ดูบน Facebook'));
  li.append(go);
  $('clips').append(li);
});
$('clips-box').hidden = !VIDEOS.length;
$('clips-go').hidden = VIDEOS.length < 5;
[...$('clips-go').children].forEach((b, i) => b.addEventListener('click', () => {
  const ul = $('clips'), step = ul.firstChild.offsetWidth * 2 * (i ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1);
  ul.scrollBy({ left:step, behavior:'smooth' });
}));

$('promo-cars').addEventListener('click', () => { const m = document.querySelector('.sorts select'); if (m) m.value = ''; const i = document.querySelector('[name=show][value="ร่วมโปรปีใหม่"]'); if (i && !i.checked) i.click(); });

function gallery(c, start = 0, big = false) {
  const box = el('div', '', 'gallery'), n = c.photos.length;
  let at = 0;
  const main = photo(c.photos[0], ''), frame = el('div', '', 'frame'), row = el('div', '', 'thumbs'), count = el('span', '', 'count');
  function show(i) {
    at = (i + n) % n;
    main.src = c.photos[at];
    keep(main, 'alt', '{x} รูปที่ {i} จาก {n}', { x:c.name, i:at + 1, n });
    count.textContent = `${at + 1} / ${n}`;
    [...row.children].forEach((x, k) => x.setAttribute('aria-pressed', k === at));
    const th = row.children[at];
    if (th) row.scrollTo({ left:th.offsetLeft - (row.clientWidth - th.offsetWidth) / 2, behavior:'smooth' });
  }
  if (big) frame.append(main);
  else {
    const open = el('button', '', 'open');
    open.type = 'button';
    keep(open, 'aria-label', 'ขยายรูป');
    open.append(main);
    open.addEventListener('click', () => {
      const g = gallery(c, at, true);
      $('zoom-box').replaceChildren(g);
      $('zoom').onkeydown = e => {
        const b = g.querySelector({ ArrowLeft:'.prev', ArrowRight:'.next' }[e.key] || '#none');
        if (b) b.click();
      };
      $('zoom').onclose = () => show(g.at());
      $('zoom').showModal();
    });
    frame.append(open);
  }
  box.at = () => at;
  if (n > 1) {
    for (const [cls, label, step] of [['prev', 'รูปก่อนหน้า', -1], ['next', 'รูปถัดไป', 1]]) {
      const b = el('button', '', 'step ' + cls);
      b.type = 'button';
      keep(b, 'aria-label', label);
      b.addEventListener('click', () => show(at + step));
      frame.append(b);
    }
    frame.append(count);
    c.photos.forEach((src, i) => {
      const b = el('button');
      b.type = 'button';
      keep(b, 'aria-label', 'ดูรูปที่ {n}', { n:i + 1 });
      b.append(Object.assign(el('img'), { src, alt:'', width:160, height:120 }));
      b.addEventListener('click', () => show(i));
      row.append(b);
    });
    let x0 = null;
    frame.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
    frame.addEventListener('touchend', e => {
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1));
    });
  }
  box.append(frame);
  if (!big) box.append(row);
  show(start);
  return box;
}

function carPage(c) {
  const info = el('div', '', 'info'), dl = el('dl'), body = el('div', '', 'detail');
  const extra = el('div', '', 'extra'), h = el('h1', c.name);
  h.tabIndex = -1;
  info.append(h, priceEl('p', c, 'price'));
  for (const [k, v] of [['รุ่นปี', c.model], ['จดทะเบียนปี', c.registered], ['ใช้งานมา', c.km && ['{n} กม.', { n:c.km }]], ['โฉมปี', !c.model && c.years], [c.bike ? 'ประเภท' : 'แบบรถ', c.type], ['เครื่องยนต์', c.cc ? ['{n} ซีซี', { n:c.cc }] : c.engine], ['เกียร์', c.gear], ['สี', c.color], ['รับประกัน', c.warranty]]) {
    if (!v) continue;
    const d = el('div');
    const [s, vars] = [].concat(v);
    d.append(el('dt', k), el('dd', s, '', vars));
    dl.append(d);
  }
  if (dl.children.length) info.append(dl);
  if (c.bike && !c.model) info.append(el('p', 'ซีซี เกียร์ และโฉมปีเป็นข้อมูลตามรุ่น ไม่ใช่ปีจดทะเบียนของคันนี้', 'note by-model'));
  if (c.sold) { const m = link('หารุ่นแบบนี้', 'https://m.me/ChairojUseCar', 'btn same'); askSame(m, c); info.append(m); }
  if (c.points && c.points.length) {
    const pl = el('ul', '', 'points');
    c.points.forEach(x => pl.append(el('li', x)));
    extra.append(el('h2', c.bike && c.sold ? 'จุดที่เห็นในรูป' : 'รายละเอียดจากร้าน'), pl);
  }
  if (PROMO.show && c.promo && !c.sold) {
    const g = el('div', '', 'fin deal');
    g.append(el('h2', 'ร่วมโปรปีใหม่'), el('p', 'แถมมอเตอร์ไซค์ 1 คัน พร้อมเล่มทะเบียน จนกว่าของแถมจะหมด'));
    info.append(g);
  }
  if (c.finance && !c.sold) {
    const f = el('div', '', 'fin');
    f.append(el('h2', 'ตัวอย่างค่างวด'), el('p', c.finance), el('p', 'ตัวเลขโดยประมาณ ยอดจริงและจำนวนงวดขึ้นอยู่กับการอนุมัติของไฟแนนซ์', 'note'));
    info.append(f);
  }
  if (!c.sold) {
    const m = link('ถามเรื่องคันนี้ทาง Messenger', 'https://m.me/ChairojUseCar', 'btn');
    askCar(m, c);
    info.append(m);
    if (SHOP.phone) {
      const b = link('', tel, 'btn dark');
      say(b, 'โทร {n}', { n:SHOP.phone });
      info.append(b);
    }
    const p = +String(c.price || '').replace(/\D/g, '');
    if (p && !c.cash) {
      const l = link('คำนวณค่างวดคันนี้', '#loan', 'calc');
      l.addEventListener('click', () => { tab('loan'); $('price').value = p; loan(); });
      info.append(l);
    }
  }
  body.append(c.photos && c.photos.length ? gallery(c) : el('div', 'ยังไม่มีรูป', 'ph'), info);
  if (extra.children.length) body.append(extra);
  const out = [c.bike ? link('กลับไปดูจักรยานยนต์', '#moto', 'back') : link('กลับไปดูรถทั้งหมด', '#cars', 'back'), body];
  const others = (c.bike ? BIKES : CARS).filter(x => x !== c && (c.bike || !x.sold)).sort((a, b) => (b.type === c.type) - (a.type === c.type)).slice(0, 3);
  if (others.length) {
    const nav = el('div', '', 'others');
    nav.append(el('h2', c.bike ? 'จักรยานยนต์คันอื่น' : 'รถคันอื่น'));
    for (const o of others) {
      const a = link('', hashOf(o)), s = el('span');
      if (o.photos && o.photos.length) a.append(photo(o.photos[0], '', true));
      s.append(el('strong', o.name));
      if (o.bike) s.append(el('em', o.color));
      s.append(priceEl('span', o));
      a.append(s);
      nav.append(a);
    }
    out.push(nav);
  }
  $('carview').replaceChildren(...out);
  return h;
}

const siteTitle = document.title, siteAbout = document.querySelector('meta[name=description]').content;
let place = 0;  // จำตำแหน่งที่เลื่อนค้างไว้ก่อนเปิดหน้ารถ
document.addEventListener('click', e => {
  const l = e.target.closest('a[href^="#"]');
  if (!l) return;
  if (!$('home').hidden && /^#(car|bike)-/.test(l.hash)) place = scrollY;
  else if (l.closest('.top')) place = 0;
});
const askSame = (a, c) => chat(a, 'สวัสดี อยากได้ {x} สี{y} แบบที่เห็นในเว็บ มีคันแบบนี้ไหม', { x:c.name, y:c.color });
const askCar = (a, c) => c.bike && !c.model && !c.registered ? chat(a, 'สวัสดี สนใจ {x} สี{y} คันนี้ยังอยู่ไหม', { x:c.name, y:c.color }) : chat(a, c.model ? 'สวัสดี สนใจ {x} ปี {n} คันนี้ยังอยู่ไหม' : 'สวัสดี สนใจ {x} จดทะเบียนปี {n} คันนี้ยังอยู่ไหม', { x:c.name, n:c.model || c.registered });
$('zoom').addEventListener('click', e => { if (e.target === $('zoom') || e.target.closest('.close')) $('zoom').close(); });

/* เมนูบนมือถือ */
function menu(open) {
  $('menu').setAttribute('aria-expanded', open);
  $('nav').classList.toggle('open', open);
}
$('menu').addEventListener('click', () => menu($('menu').getAttribute('aria-expanded') !== 'true'));
$('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('menu').focus(); } });

/* ปุ่มติดต่อด้านล่างจอบนมือถือ แสดงเมื่อเลื่อนพ้นภาพหน้าปก */
const cover = document.querySelector('.hero');
let coverSeen = true;
const bar = () => $('bar').classList.toggle('on', !$('carview').hidden || !coverSeen);
new IntersectionObserver(([e]) => { coverSeen = e.isIntersecting; bar(); }).observe(cover);

function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (/^(docs|registry|check)$/.test(id)) return location.replace('service.html' + location.search + '#' + id);  // ลิงก์เดิมก่อนแยกหน้า
  const c = found();
  const wasCar = !$('carview').hidden;
  $('home').hidden = !!c;
  $('carview').hidden = !c;
  if ($('zoom').open) $('zoom').close();
  if (c && c.bike && c.sold) askSame($('bar-chat'), c); else if (c && !c.sold) askCar($('bar-chat'), c); else chat($('bar-chat'));
  bar();
  document.title = c ? `${t(c.name)} | ${t('ชัยโรจน์ ยูสคาร์')}` : t(siteTitle);
  if (c) {
    const h = carPage(c);
    scrollTo({ top:0, behavior:'instant' });
    if (window.routed) h.focus({ preventScroll:true });
  } else if (wasCar) {
    const to = id && $(id);
    if (place && (!id || id === 'cars' || id === 'moto')) scrollTo({ top:place, behavior:'instant' });
    else if (to) to.scrollIntoView({ behavior:'instant' }); else scrollTo({ top:0, behavior:'instant' });
  }
  window.routed = true;
}

/* ค่างวดแบบดอกเบี้ยคงที่ */
function terms(name, box) {
  for (const m of [12, 24, 36, 48, 60, 72, 84]) {
    const l = radio(name, m, '', m === 60);
    keep(l.firstChild, 'aria-label', '{n} เดือน', { n:m });
    l.append(el('span', String(m)));
    box.append(l);
  }
}
terms('term', $('terms'));
/* แปลงดอกเบี้ยคงที่เป็นแบบลดต้นลดดอกต่อปี */
function eir(rate, months) {
  const pay = (1 + rate / 100 * months / 12) / months;
  let lo = 0, hi = .05;
  for (let i = 0; i < 50; i++) { const r = (lo + hi) / 2; if (r / (1 - (1 + r) ** -months) > pay) hi = r; else lo = r; }
  return lo * 1200;
}
function loan() {
  const price = +$('price').value, down = +$('down').value, rate = +$('rate').value;
  const months = +document.querySelector('[name=term]:checked').value;
  const fin = price * (1 - down / 100), int = fin * rate / 100 * months / 12;
  say($('price-o'), '{n} บาท', { n:baht(price) });
  say($('down-o'), '{p}% ({n} บาท)', { p:down, n:baht(price * down / 100) });
  $('rate-o').textContent = rate + '%';
  $('pay').textContent = baht((fin + int) / months);
  say($('fin'), '{n} บาท', { n:baht(fin) });
  say($('int'), '{n} บาท', { n:baht(int) });
  say($('eir'), '{n}% ต่อปี', { n:eir(rate, months).toFixed(1) });
}
$('loan').addEventListener('input', loan);
loan();

/* วงเงินกู้โดยประมาณ: (รายได้ x สัดส่วน - หนี้เดิม) แล้วคิดย้อนเป็นเงินต้น */
terms('bterm', $('bterms'));
const PAPERS = {
  'พนักงานประจำ': ['สลิปเงินเดือนหรือหนังสือรับรองเงินเดือน อายุไม่เกิน 3 เดือน', 'รายการเดินบัญชีย้อนหลัง 6 เดือน'],
  'ข้าราชการ ผู้รับบำนาญ': ['สลิปเงินเดือน หนังสือรับรองเงินเดือน หรือเอกสารบำนาญ', 'รายการเดินบัญชีย้อนหลัง 6 เดือน'],
  'เจ้าของกิจการ ค้าขาย': ['ทะเบียนพาณิชย์หรือหนังสือรับรองบริษัท ถ้ามี', 'รายการเดินบัญชีย้อนหลัง 6–12 เดือน', 'ภ.ง.ด. 90/91 ล่าสุด', 'รูปร้านและบิลขาย'],
  'อาชีพอิสระ รับจ้าง เกษตรกร': ['รายการเดินบัญชีย้อนหลัง 6–12 เดือน', 'ภ.ง.ด. 90/91 หรือหนังสือรับรองหักภาษี (50 ทวิ)', 'สัญญาจ้าง ใบเสร็จ หรือบิลขาย'],
};
for (const x of Object.keys(PAPERS)) {
  const b = radio('job', x, '', x === 'พนักงานประจำ');
  b.append(el('span', x));
  $('jobs').append(b);
}
function borrow() {
  const num = id => Math.max(0, +$(id).value || 0), pick = n => document.querySelector(`[name=${n}]:checked`).value;
  const share = +$('share').value, rate = +$('brate').value, months = +pick('bterm'), job = pick('job');
  const pay = Math.max(0, num('income') * share / 100 - num('debt'));
  const can = Math.floor(pay * months / (1 + rate / 100 * months / 12) / 1000) * 1000, buy = can + num('cash');
  $('share-o').textContent = share + '%';
  $('brate-o').textContent = rate + '%';
  $('can').textContent = baht(can);
  $('full').hidden = can > 0;
  say($('can-pay'), '{n} บาท', { n:baht(pay) });
  say($('can-buy'), '{n} บาท', { n:baht(buy) });
  const price = c => +c.price.replace(/,/g, '');
  const fits = can ? CARS.filter(c => c.price && !c.sold && !c.cash && price(c) <= buy).sort((x, y) => price(y) - price(x)) : [];
  $('fits').replaceChildren();
  if (fits.length) {
    const ul = el('ul');
    for (const c of fits.slice(0, 3)) { const li = el('li'), k = link(c.name, '#car-' + c.id); li.append(k, el('span', '{n} บาท', '', { n:c.price })); ul.append(li); }
    $('fits').append(el('p', 'รถในงบนี้ {n} คัน', '', { n:fits.length }), ul);
  }
  $('papers').replaceChildren(...['บัตรประชาชนและทะเบียนบ้าน', ...PAPERS[job]].map(x => el('li', x)));
  chat($('borrow-ask'), 'สวัสดี ขอปรึกษาเรื่องไฟแนนซ์ อาชีพ: {x} งบซื้อรถประมาณ {n} บาท', { x:job, n:baht(buy) });
}
$('borrow').addEventListener('input', borrow);
borrow();

/* ประสบการณ์และชื่อบริษัท */
say($('years'), 'มากกว่า {n} ปี', { n:SHOP.years });
say($('company'), SHOP.company);
say($('place'), 'เกาะแต้ว เมืองสงขลา');

/* ช่องทางติดต่อจาก shop.js */
function contact(label, text, href) {
  if (!text) return;
  const d = el('div'), dd = el('dd');
  if (href) { const a = el('a', text); a.dir = 'ltr'; a.href = href; dd.append(a); } else say(dd, text);
  d.append(el('dt', label), dd);
  $('contacts').append(d);
}
for (const p of SHOP.people && SHOP.people.length ? SHOP.people : [{ name:'โทร', phone:SHOP.phone }]) contact(p.name, p.phone, 'tel:' + p.phone.replace(/[^\d+]/g, ''));
contact('ไลน์', SHOP.line, 'https://line.me/R/ti/p/' + (SHOP.line[0] === '@' ? '' : '~') + encodeURIComponent(SHOP.line));
contact('อีเมล', SHOP.email, 'mailto:' + SHOP.email);
contact('เวลาเปิด', SHOP.hours);
contact('ที่อยู่', SHOP.address);
contact('ชื่อบริษัท', SHOP.company);

/* แผนที่ แสดงเมื่อใส่ location ใน shop.js แล้ว */
let setMap = () => {};
if (SHOP.location) {
  // ถ้าหน้าที่เปิดอยู่ไม่ยอมให้ฝังแผนที่ ให้แสดงรูปหน้าร้านแทน
  addEventListener('securitypolicyviolation', e => {
    if (/frame/.test(e.effectiveDirective)) $('map').replaceChildren(Object.assign(el('img'), { src:'shop.jpg', alt:'หน้าร้านชัยโรจน์ ยูสคาร์' }));
  });
  const q = encodeURIComponent(SHOP.location);
  setMap = () => { const u = `https://www.google.com/maps?q=${q}&z=16&hl=${{ 'zh-Hans':'zh-CN', 'ms-Arab':'ms' }[lang] || lang}&output=embed`; if ($('gmap') && $('gmap').src !== u) $('gmap').src = u; };
  $('go').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  say($('addr'), SHOP.address);
  $('way').hidden = false;
}

/* เลือกภาษา: จำไว้ในเครื่อง และใส่ใน ?lang= เพื่อส่งลิงก์ภาษานั้นให้ลูกค้าได้ */
function setLang(l) {
  lang = LANGS.some(x => x[0] === l) ? l : 'th';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ms-Arab' ? 'rtl' : 'ltr';
  $('lang').value = lang;
  translate(document.body);
  pages();
  for (const [a, m] of chats) chat(a, ...m);
  pick();
  setMap();
  const c = found();
  document.title = c ? `${t(c.name)} | ${t('ชัยโรจน์ ยูสคาร์')}` : t(siteTitle);
  document.querySelector('meta[name=description]').content = t(siteAbout);
}
for (const [v, name] of LANGS) {
  const o = document.createElement('option');
  o.value = v; o.lang = v; o.textContent = name;
  $('lang').append(o);
}
$('lang').addEventListener('change', e => {
  setLang(e.target.value);
  try { localStorage.setItem('lang', lang); } catch {}
  try { history.replaceState(null, '', (lang === 'th' ? location.pathname : '?lang=' + lang) + location.hash); } catch {}
});
let saved = new URLSearchParams(location.search).get('lang');
try { saved = saved || localStorage.getItem('lang'); } catch {}

addEventListener('hashchange', route);
route();
setLang(saved);

/* วิดีโอหน้าร้าน เล่นเองเมื่อเลื่อนมาถึง ไม่เล่นเองถ้าเครื่องตั้งลดการเคลื่อนไหวหรือประหยัดเน็ต */
{
  const v = $('film'), b = $('film-btn'), s = $('film-sound'), m = innerWidth <= 900 ? '-m' : '';
  let auto = !matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData;
  v.poster = 'video/shop' + m + '.jpg?v=3';
  const show = () => { b.classList.toggle('on', !v.paused); keep(b, 'aria-label', v.paused ? 'เล่นวิดีโอ' : 'หยุดวิดีโอ'); };
  const play = () => { if (!v.src) v.src = 'video/shop' + m + '.mp4?v=3'; v.play().catch(() => {}); };
  v.addEventListener('play', show); v.addEventListener('pause', show);
  b.addEventListener('click', () => { auto = v.paused; v.paused ? play() : v.pause(); });
  /* เริ่มแบบเงียบ กดเปิดเสียงเองได้ และเงียบเองเมื่อน้องนิ้วโป้งพูดหรือกดเล่นคลิป Facebook */
  const sound = on => { v.muted = !on; s.classList.toggle('on', on); say(s.querySelector('span'), on ? 'ปิดเสียง' : 'เปิดเสียง'); };
  v.volume = .7;
  s.addEventListener('click', () => { const on = v.muted; sound(on); if (on && v.paused) { auto = true; play(); } });
  addEventListener('bot-open', () => sound(false));
  addEventListener('blur', () => setTimeout(() => { if (document.activeElement?.closest('#clips')) sound(false); }));
  sound(false);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && auto) play(); else if (!e.isIntersecting) v.pause(); }, { threshold:.25 }).observe(v);
  show();
}
