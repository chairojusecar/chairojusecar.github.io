// สร้างไฟล์ PDF แจกฟรี จากเนื้อหาในหน้าความรู้ (guide.html) รัน: node tools/free.js (ต้องมี playwright)
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW || 'playwright');
const root = path.join(__dirname, '..'), at = f => path.join(root, f);
const { SHOP } = new Function(fs.readFileSync(at('shop.js'), 'utf8') + ';return { SHOP }')();
const G = fs.readFileSync(at('guide.html'), 'utf8');
const logo = G.match(/<svg width="0"[\s\S]*?<\/svg>/)[0];
const uri = f => 'data:' + (f.endsWith('webp') ? 'image/webp' : f.endsWith('woff2') ? 'font/woff2' : 'image/jpeg') + ';base64,' + fs.readFileSync(at(f)).toString('base64');
const css = `${[400, 500, 700].map(w => `@font-face{font-family:Anuphan;font-weight:${w};src:url(${uri(`fonts/anuphan-${w}.woff2`)})}`).join('')}
*{box-sizing:border-box;margin:0}html{-webkit-print-color-adjust:exact}body{font:400 10.5pt/1.55 Anuphan;color:#121212}ul{list-style:none;padding:0}
section{position:relative;break-after:page;overflow:hidden}section:last-child{break-after:auto}
h1{font-weight:500;line-height:1.25}h2{font-weight:500;font-size:19pt;line-height:1.3}h3{font-weight:500;font-size:12.5pt;line-height:1.4}
.lg{fill:#121212;display:block;width:34mm;height:13.7mm}.box{flex:none;display:inline-block;width:4.2mm;height:4.2mm;border:.35mm solid #121212;border-radius:.6mm}
.ft{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;background:#121212;color:#fff;font-size:9pt}.ft b{font-weight:500}
.ln{display:flex;gap:2mm;align-items:end;white-space:nowrap}.ln::after{content:'';flex:1;border-bottom:.25mm solid #8C8C8C;margin-bottom:1.2mm}
table{width:100%;border-collapse:collapse}th{font-weight:500;font-size:9.5pt;text-align:start;background:#FFC60A;padding:1.6mm 2mm}td{border:.2mm solid #BDBDBD;height:9.4mm}th{border:.2mm solid #FFC60A}`;
const foot = (p = 12) => `<div class="ft" style="padding:3mm ${p}mm"><b>ชัยโรจน์ ยูสคาร์ โทร ${SHOP.phone}</b><span>chairojusecar.github.io</span></div>`;
const mark = '<svg class="lg"><use href="#logo"/></svg>';
const file = (size, style, body) => `<!DOCTYPE html><html lang="th"><meta charset="utf-8"><style>@page{size:${size};margin:0}${css}${style}</style>${logo}${body}`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.setContent(G.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<(img|link)[^>]*>/g, ''));
  const D = await p.evaluate(() => {
    const tx = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '', all = (s, r = document) => [...r.querySelectorAll(s)];
    return {
      steps:all('.steps>li').map(li => [tx(li.querySelector('h3')), all('label', li).map(tx)]),
      rounds:all('.rounds>div').map(d => [tx(d.querySelector('dt')), all('li', d).map(tx)]),
      hard:all('#care .cols p').map(tx),
      lights:all('#lights h3').filter(h => /^(แดง|เหลือง)/.test(tx(h))).map(h => [tx(h), all('li', h.parentElement).map(li => { const c = li.querySelector('svg'), s = li.querySelector('h4,b,strong'), q = li.querySelector('p') || li.querySelector('span'); return [c.outerHTML, tx(s), tx(q)]; })]),
      cols:all('h3').filter(h => /^(สีควัน|สัญญาณว่า)/.test(tx(h))).map(h => h.parentElement).map(d => [tx(d.querySelector('h3')), d.querySelector('dt') ? all('dl>div', d).map(x => [tx(x.querySelector('dt')), tx(x.querySelector('dd'))]) : all('li', d).map(li => { const s = li.querySelector('b,strong,h4'); const n = tx(s); return [n, tx(li).slice(n.length).trim()]; }), tx(d.querySelector('div>p:last-child'))]),
      moto:all('#moto h3').map(h => [tx(h), all('li', h.parentElement).map(tx)]),
    };
  });
  if (process.argv[2] === 'dump') { console.log(JSON.stringify(D, (k, v) => typeof v === 'string' && v.startsWith('<svg') ? 'SVG' : v, 1)); return b.close(); }
  if (D.steps.length !== 5 || D.lights.length !== 2 || D.lights[0][1].length !== 4 || D.cols.length < 2 || D.moto.length !== 2) throw Error('โครงหน้า guide.html เปลี่ยน');
  const out = {
  /* 1 คู่มือดูแลรถ A5 */
  'car-care-guide': file('148mm 210mm', `body{font-size:12pt}h2{font-size:22pt}h3{font-size:14pt}section{width:148mm;height:210mm;padding:14mm 13mm 18mm}.cv{padding:0;background:#fff}.cv img{display:block;width:100%;height:112mm;object-fit:cover}.cv div.t{padding:12mm 13mm}.cv h1{font-size:33pt}.cv p{font-size:13pt;color:#595959;margin-top:2mm}
    .r{padding:4mm 0;border-top:.25mm solid #DEDEDE}.r:first-of-type{border-top:.8mm solid #FFC60A;margin-top:6mm}.r li{padding-inline-start:5mm;position:relative;margin-top:1mm}.r li::before{content:'';position:absolute;inset-inline-start:0;top:2.7mm;width:1.8mm;height:1.8mm;background:#CF0A1D;border-radius:50%}
    .l{display:grid;grid-template-columns:13mm 1fr;gap:4mm;padding:3.6mm 0;border-top:.25mm solid #DEDEDE}.l svg{width:12mm;height:12mm;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.l svg text{font:700 5.5px Anuphan;fill:currentColor;stroke:none}.l b{font-weight:500;font-size:12pt}.k{margin-top:7mm;padding-bottom:2mm}
    .dot{margin:3mm 0;padding:3mm 5mm;background:#121212;color:#fff;border-radius:1.5mm;font-size:13pt;display:flex;justify-content:space-between;align-items:center}.dot b{background:#FFC60A;color:#121212;padding:0 2mm;border-radius:.8mm}`,
    `<section class="cv"><img src="${uri('tools/guide-cover.jpg')}"><div class="t"><h1>คู่มือดูแลรถ</h1><p>เรื่องที่ทำเองได้ ให้รถอยู่กับเราไปนานๆ</p></div>${foot(13)}</section>
    ${[[0, 3], [3, 5]].map(([i, j], n) => `<section><h2>${n ? 'ดูแลรายปี และตามคู่มือรถ' : 'ดูแลรถตามรอบ'}</h2>${D.rounds.slice(i, j).map(([h, x]) => `<div class="r"><h3>${h}</h3><ul>${x.map(s => `<li>${s}</li>`).join('')}</ul></div>`).join('')}${n ? `<div class="r"><h3>แบบนี้นับเป็นใช้งานหนัก</h3><p>${D.hard[0]}</p></div>` : `<div class="r"><h3>อ่านปีผลิตยาง</h3><div class="dot"><span>DOT ···· <b>3524</b></span><span>สัปดาห์ที่ 35 ปี 2024</span></div><p>${D.hard[1]}</p></div>`}${foot(13)}</section>`).join('')}
    ${D.lights.map(([h, x], i) => `<section><h2>ไฟเตือนสี${h}</h2><p style="color:#595959;margin-top:1mm">${i ? 'ยังขับได้ แต่อย่าปล่อยไว้นาน' : 'หยุดให้เร็วที่สุดเท่าที่ปลอดภัย'}</p><div class="k" style="border-bottom:.8mm solid ${i ? '#FFC60A' : '#CF0A1D'}"></div>${x.map(([s, n, d]) => `<div class="l" style="color:${i ? '#9A6B00' : '#CF0A1D'}">${s}<div style="color:#121212"><b>${n}</b><p>${d}</p></div></div>`).join('')}<p style="margin-top:4mm;font-size:9pt;color:#595959">รูปสัญลักษณ์อาจต่างกันในแต่ละรุ่น ดูความหมายที่แน่นอนในคู่มือรถ</p>${foot(13)}</section>`).join('')}
    <section><h2>${D.cols[0][0]}</h2>${D.cols[0][1].map(([n, d]) => `<div class="r"><h3>${n}</h3><p>${d}</p></div>`).join('')}<div style="margin-top:8mm;padding:6mm;background:#F5F5F5;border-radius:1.5mm"><h3>ไม่แน่ใจ ถามร้านได้</h3><p>ที่ร้านรับเช็กสภาพรถทั่วไป สอบถามคิวและค่าบริการก่อนเข้ามา</p><p style="margin-top:2mm"><b style="font-weight:500">โทร ${SHOP.phone}</b><br>${SHOP.address}</p></div><p style="margin-top:6mm;font-size:9pt;color:#595959">เนื้อหาเป็นความรู้ทั่วไป ไม่แทนคู่มือของรถแต่ละรุ่นหรือการตรวจโดยช่าง ดูแหล่งอ้างอิงได้ที่ chairojusecar.github.io/guide.html</p>${foot(13)}</section>`),

  /* 2 ใบเช็กสภาพก่อนซื้อ A4 */
  'used-car-checklist': file('A4', `section{width:210mm;height:297mm;padding:12mm 14mm 16mm}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:.8mm solid #FFC60A;padding-bottom:4mm}.hd h1{font-size:21pt}
    .in{display:grid;grid-template-columns:2fr 1fr 1fr;gap:3mm 6mm;margin:5mm 0 3mm}.g{margin-top:3.5mm}.g h3{display:flex;justify-content:space-between;align-items:end;border-bottom:.3mm solid #121212;padding-bottom:.6mm}.g h3 span{font-size:8.5pt;font-weight:400;display:grid;grid-template-columns:14mm 14mm;text-align:center}
    .g li{display:grid;grid-template-columns:1fr 14mm 14mm;align-items:center;border-bottom:.2mm solid #DEDEDE;padding:1.4mm 0;font-size:10.5pt;line-height:1.45}.g .box{justify-self:center}.two{display:grid;grid-template-columns:1fr 1fr;gap:10mm}.s li{display:flex;gap:3mm;padding:1.8mm 0;border-bottom:.2mm solid #DEDEDE}.s .box{margin-top:.8mm}.nt .ln{height:9.5mm}`,
    `<section><div class="hd"><h1>ใบเช็กสภาพก่อนซื้อรถมือสอง</h1>${mark}</div>
    <div class="in"><p class="ln">รุ่นรถ</p><p class="ln">ปี</p><p class="ln">เลขไมล์</p><p class="ln">ทะเบียน</p><p class="ln">ราคา</p><p class="ln">วันที่ดู</p></div>
    ${D.steps.map(([h, x], i) => `<div class="g"><h3>${i + 1}. ${h}<span><i style="font-style:normal">ผ่าน</i><i style="font-style:normal">ต้องถาม</i></span></h3><ul>${x.map(s => `<li>${s}<i class="box"></i><i class="box"></i></li>`).join('')}</ul></div>`).join('')}${foot(14)}</section>
    <section><div class="hd"><h1>ดูเพิ่มก่อนตัดสินใจ</h1>${mark}</div><div class="two" style="margin-top:6mm"><div class="s"><h3>${D.cols[1][0]}</h3><ul>${D.cols[1][1].map(([n, d]) => `<li><i class="box"></i><span>${n} ${d}</span></li>`).join('')}</ul></div>
    <div class="s"><h3>เอกสาร</h3><ul>${['เล่มทะเบียนตัวจริง ชื่อเจ้าของตรงกับผู้โอน', 'เลขตัวถังและเลขเครื่องตรงกับในเล่ม', 'วันหมดอายุภาษีและ พ.ร.บ.', 'สัญญาซื้อขายและใบเสร็จรับเงิน', 'แบบคำขอโอนและรับโอน เซ็นครบสองฝ่าย ไม่โอนลอย'].map(s => `<li><i class="box"></i><span>${s}</span></li>`).join('')}</ul></div></div>
    <div class="s" style="margin-top:7mm"><h3>ถ้าเป็นจักรยานยนต์</h3><ul class="two" style="gap:0 10mm">${D.moto[0][1].map(s => `<li><i class="box"></i><span>${s}</span></li>`).join('')}</ul></div>
    <div class="nt" style="margin-top:7mm"><h3>เรื่องที่ต้องถามผู้ขาย</h3>${'<p class="ln"></p>'.repeat(7)}</div>
    <p style="margin-top:5mm;font-size:9.5pt;color:#595959">ข้อเดียวที่ไม่ผ่านไม่ได้แปลว่ารถเสีย แต่ควรถามจนได้คำตอบ และให้ช่างที่คุณไว้ใจดูอีกรอบก่อนจ่ายเงิน</p>${foot(14)}</section>`),

  /* 3 สมุดบันทึกซ่อมบำรุง A4 */
  'service-log': file('A4', `section{width:210mm;height:297mm;padding:12mm 14mm 16mm}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:.8mm solid #FFC60A;padding-bottom:4mm}.hd h1{font-size:21pt}.in{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm 8mm;margin:5mm 0 7mm}h3{margin:0 0 2mm}td.n{padding:0 2mm;height:9mm}`,
    `<section><div class="hd"><h1>สมุดบันทึกการซ่อมบำรุง</h1>${mark}</div><div class="in">${['รุ่นรถ', 'ทะเบียน', 'รุ่นปี', 'วันที่ซื้อ', 'เลขตัวถัง', 'เลขไมล์ตอนซื้อ', 'ขนาดยาง', 'ลมยาง หน้า / หลัง'].map(s => `<p class="ln">${s}</p>`).join('')}</div>
    <h3>วันสำคัญของรถ</h3><table><tr><th style="width:52mm">รายการ</th>${'<th>วันหมดอายุ</th>'.repeat(4)}</tr>${['ภาษีรถประจำปี', 'พ.ร.บ.', 'ประกันภัย', 'ตรวจสภาพ (ตรอ.)'].map(s => `<tr><td class="n">${s}</td>${'<td></td>'.repeat(4)}</tr>`).join('')}</table>
    <h3 style="margin-top:7mm">ของที่เปลี่ยนตามระยะ</h3><table><tr><th style="width:52mm">รายการ</th><th>เปลี่ยนล่าสุด (วันที่)</th><th>เลขไมล์</th><th>ครั้งถัดไป</th></tr>${['น้ำมันเครื่องและไส้กรอง', 'ไส้กรองอากาศ', 'ไส้กรองแอร์', 'น้ำมันเกียร์', 'น้ำมันเบรก', 'น้ำหล่อเย็น', 'หัวเทียน', 'สายพาน', 'แบตเตอรี่', 'ยาง', 'ผ้าเบรก'].map(s => `<tr><td class="n">${s}</td>${'<td></td>'.repeat(3)}</tr>`).join('')}</table>
    <p style="margin-top:3mm;font-size:9.5pt;color:#595959">ระยะเปลี่ยนต่างกันในแต่ละรุ่น ให้ยึดคู่มือของรถคันนั้น</p>${foot(14)}</section>
    <section><div class="hd"><h1>ประวัติการเข้าซ่อม</h1>${mark}</div><table style="margin-top:6mm"><tr><th style="width:24mm">วันที่</th><th style="width:24mm">เลขไมล์</th><th>งานที่ทำ</th><th style="width:36mm">ร้านหรือช่าง</th><th style="width:26mm">ค่าใช้จ่าย</th></tr>${`<tr>${'<td></td>'.repeat(5)}</tr>`.repeat(24)}</table><p style="margin-top:3mm;font-size:9.5pt;color:#595959">พิมพ์หน้านี้เพิ่มได้ เก็บใบเสร็จไว้คู่กัน ตอนขายรถต่อจะมีประวัติให้ผู้ซื้อดู</p>${foot(14)}</section>`),

  /* 4 บัตรติดรถ A5 แนวนอน */
  'glovebox-card': file('210mm 148mm', `section{width:210mm;height:148mm;padding:10mm 13mm 14mm}.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:.8mm solid #FFC60A;padding-bottom:3mm}.hd h1{font-size:20pt}.n{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm 8mm;margin:5mm 0}.n b{display:block;font-weight:500;font-size:28pt;line-height:1.15;color:#CF0A1D}
    .m{display:grid;grid-template-columns:1.25fr 1fr;gap:10mm;border-top:.25mm solid #DEDEDE;padding-top:4mm}ol{padding-inline-start:5mm}li{padding-block:.5mm}.m .ln{height:8.4mm}`,
    `<section><div class="hd"><h1>เบอร์ฉุกเฉินติดรถ</h1>${mark}</div><div class="n">${[['1669', 'เจ็บป่วยฉุกเฉิน'], ['191', 'เหตุด่วน ตำรวจ'], ['199', 'ไฟไหม้ กู้ภัย'], ['1193', 'ตำรวจทางหลวง'], ['1586', 'กรมทางหลวง'], ['1146', 'กรมทางหลวงชนบท']].map(([a, c]) => `<p><b>${a}</b>${c}</p>`).join('')}</div>
    <div class="m"><div><h3>รถเสียหรือเกิดเหตุกลางทาง</h3><ol><li>เปิดไฟฉุกเฉิน พารถเข้าข้างทางถ้ายังขับได้</li><li>ดูรถที่ตามมาก่อนลง แล้วไปรอในจุดที่พ้นทางรถ</li><li>มีคนเจ็บ โทร 1669 ก่อน และบอกจุดเกิดเหตุให้ชัด</li><li>ถ่ายรูปรถ ทะเบียน และที่เกิดเหตุเมื่อปลอดภัย</li><li>โทรแจ้งบริษัทประกันของคุณ</li></ol></div>
    <div><h3>ข้อมูลของฉัน</h3>${['ประกัน โทร', 'เลขกรมธรรม์', 'ทะเบียนรถ', 'คนที่ให้ติดต่อ'].map(s => `<p class="ln">${s}</p>`).join('')}</div></div>${foot(13)}</section>`),
  };
  fs.mkdirSync(at('free'), { recursive:true });
  for (const [n, h] of Object.entries(out)) {
    await p.setContent(h, { waitUntil:'load' }); await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('section')].map((s, i) => { const f = s.querySelector('.ft').getBoundingClientRect(); return Math.max(...[...s.children].filter(e => !e.matches('.ft')).map(e => e.getBoundingClientRect().bottom)) > f.top - 4 ? i + 1 : 0; }).filter(Boolean));
    if (over.length) console.log(n, 'เนื้อหาล้นหน้า', over);
    await p.pdf({ path:at(`free/${n}.pdf`), preferCSSPageSize:true, printBackground:true });
  }
  await b.close();
})();
