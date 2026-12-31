/* น้องนิ้วโป้ง: ผู้ช่วยตอบอัตโนมัติ ตอบจากข้อมูลใน shop.js เท่านั้น ทำงานในเครื่องลูกค้า ไม่ส่งข้อความไปที่ไหน */
(() => {
const FACE = `<svg viewBox="0 0 96 104" aria-hidden="true"><g stroke="#14171C" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
<path d="M23 86h49v12a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4z" fill="#14171C"/><path d="M26 94h43" stroke="#C8102E" stroke-width="5"/>
<path d="M17 58c0-7 3-11 8-15 7-6 9-14 8-27C32 8 37 3 43 4c8 1 11 9 11 18 0 6-1 10-3 14h22a9 9 0 0 1 6 15 9 9 0 0 1 3 14 9 9 0 0 1-3 13c1 6-3 11-9 11H36c-11 0-19-8-19-19z" fill="#FFC425"/>
<path d="M79 51h-7M82 65h-8M79 78h-6" fill="none"/><path d="M39 11c2-1 5-1 6 1" stroke="#fff" fill="none"/></g>
<g class="eyes" fill="#14171C"><ellipse cx="35" cy="58" rx="3.6" ry="5"/><ellipse cx="55" cy="58" rx="3.6" ry="5"/><circle cx="36.3" cy="56" r="1.3" fill="#fff"/><circle cx="56.3" cy="56" r="1.3" fill="#fff"/></g>
<path d="M37 68c4 8 12 8 16 0z" fill="#C8102E" stroke="#14171C" stroke-width="2.5" stroke-linejoin="round"/><g fill="#FF7A3C" opacity=".6"><circle cx="27" cy="67" r="3.5"/><circle cx="63" cy="67" r="3.5"/></g></svg>`;
const home = !!$('home'), num = c => +String(c.price || '').replace(/\D/g, ''), stock = CARS.filter(c => !c.sold);

/* ชื่อรุ่นและคำที่ลูกค้าพิมพ์ */
const MODELS = [['yaris', /yaris|ยาริ[สซ]|雅力士/], ['vios', /vios|วีออ[สซ]|วิออส|威驰/], ['d-max', /d-?\s?max|ดี\s?-?แม[กค็]+[ซส]?|ดีแม็ก/], ['city', /\bcity\b|ซิตี้|ซิตี|锋范/], ['civic', /civic|ซีวิ[คก]|思域/], ['jazz', /jazz|แจ[๊็]?[สซ]|飞度/], ['altis', /altis|corolla|อัล?ติส|โคโรลล่า|卡罗拉/], ['mirage', /mirage|มิราจ/], ['attrage', /attrage|แอทท?ราจ|แอตทราจ/],
  ['toyota', /toyota|โตโยต้?า|丰田|تويوتا/], ['honda', /honda|ฮอนด้?า|本田|هوندا/], ['isuzu', /isuzu|อีซูซุ|五十铃/], ['mitsubishi', /mitsu|มิตซู|三菱/]];
const BIKE_NAMES = [['wave', /wave|เวฟ|ۏيۏ/], ['msx', /msx|เอ็?มเอสเอ็?กซ์?|grom/], ['pcx', /pcx|พีซีเอ็?กซ์?/]];
const TYPE = [[/กระบะ|ปิ๊?กอัพ|pick-?\s?up|pikap|truck|皮卡|ڤيك/, c => /กระบะ/.test(c.type)], [/เก๋ง|sedan|轿车|سيدان/, c => c.type === 'รถเก๋ง'], [/แฮท|แฮช|5 ประตู|ห้าประตู|hatch|掀背|هاچ/, c => c.type === 'แฮทช์แบ็ก'],
  [/ออโต้|อัตโนมัติ|auto|自动/, c => c.gear === 'อัตโนมัติ'], [/เกียร์ธรรมดา|กระปุก|manual gear|manual car|gear manual|手动/, c => c.gear === 'ธรรมดา']];
const DIGIT = { หนึ่ง:1, สอง:2, สาม:3, สี่:4, ห้า:5, หก:6, เจ็ด:7, แปด:8, เก้า:9, ครึ่ง:5 }, dg = x => x ? DIGIT[x] || +x || 0 : 0;
function budget(q) {
  const w = Object.keys(DIGIT).join('|'); let m;
  q = q.replace(/0\d[\d -]{7,}/g, ' ').replace(/(\d),(?=\d{3})/g, '$1');
  if (m = q.match(new RegExp(`(\\d+(?:\\.\\d+)?|${w})\\s*แสน\\s*(\\d(?!\\d)|${w})?`))) return Math.round(dg(m[1]) * 1e5 + dg(m[2]) * 1e4);
  if (m = q.match(new RegExp(`(\\d+|${w})\\s*หมื่น`))) return dg(m[1]) * 1e4;
  if (m = q.match(/(\d+(?:\.\d+)?)\s*万/)) return m[1] * 1e4;
  if (m = q.match(/(\d+(?:\.\d+)?)\s*(?:k\b|ribu|พัน|thousand)/)) return m[1] * 1e3;
  return (q.match(/\d{5,7}/g) || []).map(Number).find(n => n >= 5e4) || 0;
}

/* เรื่องที่ตอบได้ เรียงจากเฉพาะเจาะจงไปกว้าง: [คำที่จับ, คำตอบ, ปุ่ม] */
const B = {
  loan:['คำนวณไฟแนนซ์', '#finance'], promo:['ดูรถที่ร่วมรายการ', '#promo'], docs:['เอกสารสำหรับโอนรถ', 'service.html#docs'], reg:['งานทะเบียนรถ', 'service.html#registry'], prb:['ต่อ พ.ร.บ.', 'prb.html'], guide:['ความรู้เรื่องรถ', 'guide.html'], free:['ของแจกฟรี', 'free.html'], all:['ดูรถที่มีตอนนี้', '#cars'], moto:['จักรยานยนต์มือสอง', '#moto'],
};
const TOPICS = [
  [/ปฏิทิน|ปฎิทิน|แจกฟรี|ดาวน์โหลด|calendar|download|kalendar|muat turun|日历|下载|كلندر/, () => ['มีไฟล์แจกฟรี ทั้งปฏิทิน 2570 คู่มือดูแลรถ และใบเช็กรถมือสอง ดาวน์โหลดได้เลยครับ', ['free']]],
  [/โปร|แถม|ส่วนลด|promo|offer|gift|hadiah|优惠|赠|ڤروموسي/, () => PROMO.show ? ['ตอนนี้มีโปรสำหรับรถที่ร่วมรายการ เลือกรับมอเตอร์ไซค์ ทองคำ หรือเงินช่วยเหลือได้ตามเงื่อนไข ของแถมมีจำนวนจำกัด ถามร้านก่อนจองนะครับ', ['promo', 'ask']] : ['ตอนนี้ยังไม่มีโปรโมชั่นบนเว็บ ถามร้านโดยตรงได้ครับ', ['ask']]],
  [/มอเตอร์ไซ|มอไซ|จักรยานยนต์|motorcycle|motorbike|motosikal|摩托|موتوسيكل/, () => { const on = BIKES.filter(b => !b.sold); return on.length ? ['จักรยานยนต์ที่ลงขายในเว็บตอนนี้มีตามนี้ครับ', ['moto', 'ask', 'call'], on] : ['ร้านขายจักรยานยนต์มือสองด้วย คันที่ลงในเว็บขายแล้วทุกคัน ถามร้านว่าตอนนี้มีคันไหนได้เลยครับ', ['ask', 'call', 'moto'], BIKES]; }],
  [/ติดบูโร|บูโร|blacklist|อนุมัติ|approv|lulus pinjaman|征信|批/, () => ['เรื่องอนุมัติสินเชื่อขึ้นอยู่กับไฟแนนซ์ ผมตอบแทนไม่ได้ ให้ร้านช่วยดูเอกสารและแนะนำก่อนยื่นจะชัวร์กว่าครับ', ['ask', 'call', 'loan']]],
  [/ไฟแนน|ผ่อน|ดาวน์|กู้|ดอกเบี้ย|สินเชื่อ|เงินเดือน|รายได้|financ|loan|instal|down ?payment|monthly|pinjam|ansuran|贷|月供|首付|分期|ڤينجم|انسورن/, () => ['ร้านมีบริการจัดไฟแนนซ์ ลองใส่รายได้หรือราคารถในหน้าคำนวณเพื่อดูค่างวดโดยประมาณได้ครับ ตัวเลขจริงขึ้นอยู่กับไฟแนนซ์', ['loan', 'ask']]],
  [/พ\.?\s?ร\.?\s?บ|ประกันภาคบังคับ|compulsory|por ror bor|insurans wajib|强制保险|交强险|اينسورنس واجب/, () => ['มาต่อ พ.ร.บ. อย่างเดียวที่ร้านได้ ทั้งรถยนต์และมอเตอร์ไซค์ เตรียมเล่มทะเบียนและบัตรประชาชนเจ้าของรถ ส่วนราคาถามร้านก่อนได้ครับ', ['prb', 'call', 'ask']]],
  [/น้ำท่วม|ชนหนัก|เคยชน|พลิกคว่ำ|flood|accident|crash|banjir|kemalangan|泡水|事故|بنجير/, () => ['คันที่ร้านระบุว่ารับประกันไม่มีน้ำท่วม พลิกคว่ำ หรือชนหนัก มีตามนี้ครับ คันอื่นให้ถามร้านก่อน และพาช่างมาดูได้ยิ่งดี', ['guide', 'ask'], stock.filter(c => (c.points || []).some(p => /ไม่มี.*น้ำท่วม/.test(p)))]],
  [/เช็[กค]สภาพ|ตรวจสภาพ|ตรวจรถ|เช็[กค]รถ|inspect|check.{0,12}car|periksa|semak|验车|检查|سمق/, () => ['ร้านรับเช็กสภาพรถทั่วไป ค่าบริการและคิวให้ถามร้านก่อนครับ ถ้าอยากเช็กเอง ในหน้าความรู้มีรายการให้ติ๊กตามทีละข้อ', ['guide', 'ask']]],
  [/เอกสาร|ใช้อะไรบ้าง|สำเนา|document|dokumen|paperwork|文件|手续|دوكومن/, () => ['โอนรถใช้เล่มทะเบียนตัวจริง สำเนาบัตรประชาชน สัญญาซื้อขาย และแบบคำขอโอน ส่วนเอกสารกู้ต่างกันตามอาชีพ ดูรายการเต็มได้ครับ', ['docs', 'loan']]],
  [/ทะเบียน|ภาษี|โอน|เปลี่ยนสี|เปลี่ยนเครื่อง|regist|road ?tax|transfer|cukai|pindah|登记|过户|年税|چوكاي|ڤندفترن/, () => ['ร้านช่วยงานทะเบียนได้ ทั้งต่อทะเบียน พ.ร.บ. โอนย้าย เปลี่ยนสี เปลี่ยนเครื่อง และจดทะเบียนใหม่เมื่อภาษีขาดนาน ค่าใช้จ่ายต่างกันในแต่ละคันครับ', ['reg', 'ask']]],
  [/อยากขาย|ขายรถให้|จะขาย|รับซื้อ|เทิร์น|แลก|ตีราคา|sell my|trade|swap|jual kereta saya|tukar|卖车|置换|抵|توكر/, () => ['ร้านรับซื้อ รับเทิร์น และแลกเปลี่ยนรถ ส่งรุ่น ปี เลขไมล์ และรูปรถให้ร้านทาง Messenger เพื่อประเมินราคาได้ครับ', ['ask', 'call']]],
  [/ประกัน|warrant|jamin|waranti|保修|جامينن/, () => ['ประกันต่างกันในแต่ละคัน คันที่ระบุประกันไว้มีตามนี้ครับ คันอื่นถามร้านได้', ['ask'], stock.filter(c => c.warranty)]],
  [/ที่อยู่|ที่ตั้ง|อยู่ไหน|อยู่ที่ไหน|อยู่ตรงไหน|แผนที่|พิกัด|เกาะแต้ว|ไปร้าน|where|address|location|map|direction|alamat|lokasi|di mana|地址|在哪|位置|علامت|دمان/, () => ['ร้านอยู่ที่ {x}', ['map', 'call'], , { x:SHOP.address }]],
  [/กี่โมง|เปิดวัน|เวลาเปิด|ปิดวัน|เปิดไหม|วันหยุด|open|hours|waktu|buka|营业|几点|بوك/, () => SHOP.hours ? ['ร้านเปิด {x}', ['call'], , { x:SHOP.hours }] : ['เวลาเปิดปิดยังไม่ได้ลงในเว็บ โทรถามร้านก่อนเข้ามานะครับ', ['call', 'map']]],
  [/จอง|มัดจำ|ทดลองขับ|นัดดู|ดูรถจริง|ลดได้|ลดราคา|ต่อรอง|book|reserv|deposit|test ?drive|discount|nego|tempah|deposit|pandu uji|预订|定金|试驾|便宜点/, () => ['เรื่องจอง นัดดูรถ ทดลองขับ หรือต่อรองราคา คุยกับร้านโดยตรงได้เลยครับ', ['call', 'ask']]],
  [/น่าเชื่อถือ|บริษัท|กี่ปีแล้ว|ประสบการณ์|รีวิว|ไว้ใจ|โกง|company|trust|review|experience|syarikat|ulasan|公司|评价|可靠/, () => ['ร้านมีประสบการณ์มากกว่า {n} ปี ดำเนินงานโดย {x} ดูรูปลูกค้าและรีวิวได้ครับ', ['reviews', 'map'], , { n:SHOP.years, x:SHOP.company }]],
  [/ดูแล|น้ำมันเครื่อง|ไฟเตือน|วิธีดู|วิธีเลือก|มือใหม่|maint|care|warning light|how to choose|jaga|保养|警示灯/, () => ['ในหน้าความรู้มีวิธีเลือกรถ เช็กสภาพ ดูแลตามรอบ และความหมายของไฟเตือนครับ', ['guide']]],
  [/โทร|เบอร์|ติดต่อ|ไลน์|line|คุยกับ|คนจริง|แอดมิน|phone|call|contact|human|telefon|hubungi|电话|联系|人工|تليفون|هوبوڠي/, () => ['คุยกับร้านได้ทางโทรศัพท์หรือ Messenger ครับ', ['call', 'ask']]],
  [/เอไอ|\bai\b|บอท|bot|หุ่นยนต์|เป็นใคร|ชื่ออะไร|who are you|siapa|机器人|你是谁/, () => ['ผมคือน้องนิ้วโป้ง เป็นระบบตอบอัตโนมัติ ไม่ใช่คนครับ ตอบได้เฉพาะข้อมูลที่ร้านลงไว้ในเว็บนี้', ['ask']]],
  [/ขอบคุณ|ขอบใจ|thank|terima kasih|谢谢|تريما كاسيه/, () => ['ยินดีครับ ถ้าอยากรู้เรื่องไหนเพิ่ม พิมพ์ถามได้เลย', []]],
];

/* หน้าตา */
const btn = el('button', '', 'bot-btn'), box = el('section', '', 'bot'), log = el('div', '', 'bot-log'), form = el('form', '', 'bot-form');
btn.type = 'button'; btn.innerHTML = FACE; btn.append(el('span', 'ถามน้องนิ้วโป้ง', 'bot-tip'));
keep(btn, 'aria-label', 'เปิดน้องนิ้วโป้ง ผู้ช่วยตอบอัตโนมัติ'); btn.setAttribute('aria-expanded', 'false');
box.hidden = true; box.setAttribute('role', 'dialog'); keep(box, 'aria-label', 'น้องนิ้วโป้ง ผู้ช่วยตอบอัตโนมัติ');
const head = el('header'), who = el('div'), shut = el('button', '', 'bot-x'), mute = el('button', '', 'bot-mute');
head.innerHTML = FACE; who.append(el('strong', 'น้องนิ้วโป้ง'), el('small', 'ผู้ช่วยตอบอัตโนมัติ')); shut.type = 'button'; keep(shut, 'aria-label', 'ปิด'); head.append(who, mute, shut);
log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); log.tabIndex = 0; keep(log, 'aria-label', 'บทสนทนา');
const input = el('input'), send = el('button', 'ส่ง', 'btn');
input.type = 'text'; input.maxLength = 300; input.autocomplete = 'off'; input.enterKeyHint = 'send'; keep(input, 'aria-label', 'พิมพ์คำถาม'); keep(input, 'placeholder', 'เช่น มีกระบะไม่เกิน 300,000 ไหม');
form.append(input, send); box.append(head, log, form); document.body.append(btn, box);

const at = h => { const a = el('a'); if (h[0] === '#' && home) a.href = h; else { a.dataset.page = h[0] === '#' ? './' + h : h; } return a; };
function action(k, q) {
  let a;
  if (k === 'call') { if (!SHOP.phone) return ''; a = el('a', 'โทร {n}', '', { n:SHOP.phone }); a.href = 'tel:' + SHOP.phone.replace(/[^\d+]/g, ''); }
  else if (k === 'ask') { a = el('a', 'ถามร้านทาง Messenger'); chat(a, 'สวัสดี ขอสอบถามเรื่อง{x}', { x:q }); a.target = '_blank'; a.rel = 'noopener'; }
  else if (k === 'map') { a = el('a', 'นำทางด้วย Google Maps'); a.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(SHOP.location); a.target = '_blank'; a.rel = 'noopener'; }
  else if (k === 'reviews') { a = el('a', 'อ่านรีวิวบน Facebook'); a.href = 'https://www.facebook.com/ChairojUseCar/reviews'; a.target = '_blank'; a.rel = 'noopener'; }
  else { a = at(B[k][1]); say(a, B[k][0]); }
  return a;
}
function row(items) { const d = el('div', '', 'bot-acts'); d.append(...items.filter(Boolean)); return d; }
const quick = (s, vars, q) => { const b = el('button', s, '', vars); b.type = 'button'; b.onclick = () => ask(q || t(s, vars), q ? t(s, vars) : ''); return b; };
function card(c) {
  const isBike = BIKES.includes(c), a = at((isBike ? '#bike-' : '#car-') + c.id), d = el('div'), im = el('img');
  Object.assign(im, { src:c.photos[0], alt:'', width:96, height:72 });
  a.className = 'bot-car';
  const f = el('span'), bits = isBike ? [['{x}', c.color], ['{n} ซีซี', c.cc]] : [c.model ? ['ปี {n}', c.model] : ['จดทะเบียน {n}', c.registered], c.km && ['{n} กม.', c.km]].filter(Boolean);
  bits.forEach(([s, n], i) => { if (i) f.append(' / '); f.append(el('span', s, '', { n, x:n })); });
  d.append(el('strong', c.name), f, c.sold ? el('b', 'ขายแล้ว') : num(c) ? el('b', '{n} บาท', '', { n:c.price }) : el('b', 'สอบถามราคา'));
  a.append(im, d);
  return a;
}
function put(mine, text, vars, extra = []) {
  const m = el('div', '', mine ? 'me' : 'it');
  if (text) { const p = el('p'); if (mine) p.textContent = text; else say(p, text, vars); m.append(p); }
  m.append(...extra); log.append(m); pages();
  log.scrollTop = Math.max(0, mine ? log.scrollHeight : m.offsetTop - 60);
}

/* คิดคำตอบ */
let last = null;
function answer(raw) {
  const q = raw.toLowerCase().replace(/[๐-๙]/g, d => '๐๑๒๓๔๕๖๗๘๙'.indexOf(d)).replace(/\s+/g, ' ').trim();
  const topics = TOPICS.filter(x => x[0].test(q));
  const bike = /มอเตอร์ไซ|มอไซ|จักรยานยนต์|motorcycle|motorbike|motosikal|摩托|موتوسيكل/.test(q);
  const rides = BIKES.filter(b => BIKE_NAMES.some(m => m[1].test(q) && b.name.toLowerCase().includes(m[0])));
  if (rides.length && !topics.some(x => !x[0].test('มอเตอร์ไซค์'))) {
    const on = rides.filter(b => !b.sold);
    return put(0, on.length ? 'เจอ {n} คันครับ' : 'รุ่นนี้ที่ลงในเว็บขายแล้วครับ ดูรายละเอียดได้ และถามร้านว่ามีคันแบบนี้อีกไหมได้เลย', { n:on.length }, [...(on.length ? on : rides).slice(0, 3).map(card), row([action('ask', rides[0].name), action('call')])]);
  }
  const names = MODELS.filter(m => m[1].test(q)), exact = names.filter(m => !['toyota', 'honda', 'isuzu', 'mitsubishi'].includes(m[0]));
  const types = TYPE.filter(x => x[0].test(q)), max = budget(q);
  let y = (q.match(/(?:^|\D)(20[012]\d|25[4-7]\d)(?!\d)/) || [])[1]; if (y) y = y > 2400 ? y - 543 : +y;
  const cheap = /ถูก(?:ที่)?สุด|ราคาเบา|ราคาถูก|cheap|lowest price|termurah|murah|最便宜|موره/.test(q), low = /ไมล์น้อย|วิ่งน้อย|low mileage|perbatuan rendah|里程少/.test(q);
  const lead = topics[0] && topics[0][1]();
  const more = () => lead ? [lead[0], lead[3], [row(lead[1].map(k => action(k, raw)))]] : null;

  if (!bike && (names.length || types.length || max || y || cheap || low)) {
    let L = stock.filter(c => (!names.length || (exact.length ? exact : names).some(m => c.name.toLowerCase().includes(m[0]))) && types.every(x => x[1](c)) && (!y || +(c.model || c.registered) === y));
    const before = L;
    if (max) L = L.filter(c => num(c) && num(c) <= max);
    const km = c => +String(c.km || '').replace(/\D/g, '') || Infinity;
    if (low) L = L.filter(c => c.km).sort((a, b) => km(a) - km(b));
    else if (cheap) L = L.filter(num).sort((a, b) => num(a) - num(b));
    else L = [...L].sort((a, b) => num(b) - num(a));
    if (L.length) {
      last = L[0];
      const one = L.length === 1, c = L[0];
      put(0, one ? 'เจอ 1 คันครับ' : L.length > 3 ? 'เจอ {n} คัน ดู 3 คันแรกก่อนครับ' : 'เจอ {n} คันครับ', { n:L.length }, [...L.slice(0, 3).map(card), ...(one && c.finance && lead ? [el('p', c.finance)] : []), ...(one && c.warranty ? [el('p', 'รับประกัน{x}', '', { x:c.warranty })] : []), row(lead ? [] : [L.length > 3 && action('all'), action('ask', one ? c.name : raw), action('call')])]);
      const m = more(); if (!m) return;
      if (/^ประกัน/.test(m[0]) && one) { if (!c.warranty) put(0, 'คันนี้ในเว็บไม่ได้ระบุประกันไว้ ถามร้านก่อนนะครับ', {}, [row([action('ask', c.name), action('call')])]); }
      else put(0, ...m);
      return;
    }
    const near = (before.length ? before : stock).filter(num).sort((a, b) => num(a) - num(b)).slice(0, 2);
    put(0, before.length ? 'ยังไม่มีคันที่อยู่ในงบนี้ ใกล้ที่สุดมีตามนี้ครับ' : 'ตอนนี้ในเว็บยังไม่มีคันที่ตรง ลองถามร้านได้ หรือดูคันอื่นก่อนครับ', {}, [...near.map(card), row([action('ask', raw), action('call')])]);
    return;
  }
  if (/คันนี้|คันนั้น|this car|that one|kereta ini|这辆/.test(q) && last && !lead) return put(0, 'หมายถึงคันนี้ใช่ไหมครับ รายละเอียดอยู่ในหน้ารถ ถ้าไม่เจอคำตอบ ถามร้านได้เลย', {}, [card(last), row([action('ask', last.name), action('call')])]);
  if (lead) {
    const cars = (lead[2] || []).slice(0, 3);
    return put(0, lead[0], lead[3], [...cars.map(card), row(lead[1].map(k => action(k, raw)))]);
  }
  if (/งบ|budget|bajet|预算|بجيت/.test(q)) return askBudget();
  if (/^(สวัสดี|หวัดดี|ดี|hello|hi|hey|salam|helo|你好|السلام)/.test(q)) return put(0, 'สวัสดีครับ อยากหารถแบบไหน หรือถามเรื่องอะไรดี', {}, [menu()]);
  if (/^(มี|หา|อยากได้|อยากซื้อ|สนใจ|ดู)?\s*รถ|กี่คัน|มีอะไรบ้าง|which cars|what cars|kereta apa|有什么车|اڤ كريتا/.test(q) && q.length < 40) return put(0, 'ตอนนี้มีรถบนเว็บ {n} คัน บอกงบ รุ่น หรือแบบรถที่ชอบ ผมช่วยเลือกให้ครับ', { n:stock.length }, [menu()]);
  put(0, 'เรื่องนี้ผมไม่มีข้อมูล ไม่อยากเดาครับ ส่งคำถามนี้ให้ร้านตอบได้เลย', {}, [row([action('ask', raw), action('call')])]);
}
function askBudget() { put(0, 'งบประมาณเท่าไรครับ เลือกหรือพิมพ์ตัวเลขได้เลย', {}, [row([200000, 250000, 300000, 400000].map(n => quick('ไม่เกิน {n} บาท', { n:baht(n) }, String(n))))]); }
const menu = () => { const b = el('button', 'หารถตามงบ'); b.type = 'button'; b.onclick = () => { put(1, t('หารถตามงบ')); askBudget(); };
  return row([b, quick('รถราคาถูกที่สุด', {}, 'ถูกที่สุด'), quick('ไฟแนนซ์', {}, 'ไฟแนนซ์'), PROMO.show && quick('โปรโมชั่น', {}, 'โปร'), quick('จักรยานยนต์', {}, 'จักรยานยนต์'), quick('ต่อ พ.ร.บ.', {}, 'พ.ร.บ.'), quick('งานทะเบียนรถ', {}, 'ทะเบียน'), quick('ที่อยู่ร้าน', {}, 'ที่อยู่')]); };
function ask(q, shown) { put(1, shown || q); answer(q); }

/* คำทักทายตอนกดเปิดครั้งแรกของการเข้าเว็บ ใช้ไฟล์เสียงใน SHOP.greeting ถ้ามี ไม่มีก็ใช้เสียงอ่านของเครื่อง ถ้าเครื่องไม่มีเสียงที่เข้ากันจะขึ้นแค่ข้อความ */
const synth = window.speechSynthesis, store = (s, k, v) => { try { if (v === undefined) return s().getItem(k); s().setItem(k, v); } catch {} };
const local = () => localStorage, visit = () => sessionStorage;
const SALAM = { th:['th', 'สลามมาเลกุม'], ms:['ms', 'Assalamualaikum'], id:['id', 'Assalamualaikum'], ar:['ar', 'السلام عليكم'] };
const ORDER = { th:['th'], ms:['ms', 'id', 'ar'] };
let quiet = store(local, 'mute') === '1', sound = null;
const hush = () => { if (sound) sound.pause(); if (synth) synth.cancel(); };
function tone() { mute.setAttribute('aria-pressed', quiet); keep(mute, 'aria-label', quiet ? 'เปิดเสียงทักทาย' : 'ปิดเสียงทักทาย'); }
mute.type = 'button'; mute.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';
mute.onclick = () => { quiet = !quiet; store(local, 'mute', quiet ? 1 : 0); tone(); if (quiet) hush(); };
tone();
function salam() {
  dispatchEvent(new Event('bot-open'));
  if (quiet || store(visit, 'salam')) return;
  store(visit, 'salam', 1);
  if (SHOP.greeting) { sound = new Audio(SHOP.greeting); sound.play().catch(() => {}); return; }
  if (!synth) return;
  const go = () => {
    const all = synth.getVoices();
    for (const k of ORDER[lang] || ['ar', 'ms', 'id']) {
      const v = all.find(x => x.lang.toLowerCase().split(/[-_]/)[0] === k);
      if (!v) continue;
      const u = new SpeechSynthesisUtterance(SALAM[k][1]);
      Object.assign(u, { voice:v, lang:v.lang, pitch:1.3, rate:.95 });
      sound = null; synth.speak(u);
      return;
    }
  };
  if (synth.getVoices().length) go(); else synth.addEventListener('voiceschanged', () => { if (!quiet && !box.hidden) go(); }, { once:true });
}
if (synth) synth.getVoices();

let started = false;
function open(on) {
  box.hidden = !on; btn.setAttribute('aria-expanded', on); document.body.classList.toggle('bot-on', on);
  if (on) {
    if (!started) { started = true; put(0, 'สลามมาเลกุม'); put(0, 'สวัสดีครับ หารถแบบไหนอยู่ครับ ผมน้องนิ้วโป้ง ระบบตอบอัตโนมัติของร้าน', {}, [menu()]); log.scrollTop = 0; }
    salam();
    btn.classList.add('seen'); try { localStorage.setItem('bot', 1); } catch {}
    (matchMedia('(pointer:fine)').matches ? input : shut).focus({ preventScroll:true });
  } else hush(), btn.focus({ preventScroll:true });
}
try { if (localStorage.getItem('bot')) btn.classList.add('seen'); } catch {}
btn.onclick = () => open(box.hidden); shut.onclick = () => open(false);
box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); open(false); } });
log.addEventListener('click', e => { const a = e.target.closest('a'); if (a && !a.target && innerWidth <= 900) open(false); });
form.addEventListener('submit', e => { e.preventDefault(); const q = input.value.trim(); if (!q) return; input.value = ''; ask(q); });
translate(btn); translate(box);
})();
