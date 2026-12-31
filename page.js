/* ส่วนที่ใช้ร่วมกันของหน้าย่อย: เบอร์โทร ลิงก์ เมนู และภาษา */
if (SHOP.phone) for (const a of document.querySelectorAll('[data-phone]')) {
  a.href = 'tel:' + SHOP.phone.replace(/[^\d+]/g, '');
  say(a, a.dataset.phone || 'โทร {n}', { n:SHOP.phone });
  a.hidden = false;
}
say($('addr'), SHOP.address);
for (const [id, x] of [['moto-ask', 'จักรยานยนต์มือสองที่มีขายตอนนี้'], ['check-ask', 'เช็กสภาพรถทั่วไป'], ['registry-ask', 'งานทะเบียนรถ']]) if ($(id)) chat($(id), 'สวัสดี ขอสอบถามเรื่อง{x}', { x });

for (const a of document.querySelectorAll('[data-ask]')) chat(a, 'สวัสดี ขอสอบถามเรื่อง{x}', { x:a.dataset.ask });
if ($('prb-map')) $('prb-map').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(SHOP.location);

function menu(open) {
  $('menu').setAttribute('aria-expanded', open);
  $('nav').classList.toggle('open', open);
}
$('menu').addEventListener('click', () => menu($('menu').getAttribute('aria-expanded') !== 'true'));
$('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('menu').focus(); } });

/* จุดเช็กรอบคัน */
if ($('tips')) {
const tips = [...$('tips').children];
const spots = tips.map((li, i) => {
  const b = el('button'), name = li.querySelector('h3').textContent;
  b.type = 'button';
  b.append(el('span', String(i + 1)));
  keep(b, 'aria-label', '{n} {x}', { n:i + 1, x:name });
  b.style.left = li.dataset.x + '%';
  b.style.top = li.dataset.y + '%';
  b.addEventListener('click', () => { show(i); li.scrollIntoView({ block:'nearest', behavior:'smooth' }); });
  $('spots').append(b);
  return b;
});
function show(n) {
  tips.forEach((li, i) => li.classList.toggle('on', i === n));
  spots.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
}
show(0);
}

const title = document.title.split(' | ')[0], about = document.querySelector('meta[name=description]').content;
function setLang(l) {
  lang = LANGS.some(x => x[0] === l) ? l : 'th';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ms-Arab' ? 'rtl' : 'ltr';
  $('lang').value = lang;
  translate(document.body);
  pages();
  for (const [a, m] of chats) chat(a, ...m);
  document.title = `${t(title)} | ${t('ชัยโรจน์ ยูสคาร์')}`;
  document.querySelector('meta[name=description]').content = t(about);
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
setLang(saved);
