/* รายการเช็กสภาพที่ติ๊กได้ในหน้าความรู้ */
/* จำข้อที่ติ๊กไว้ในเครื่องของลูกค้าเท่านั้น */
const ticks = [...document.querySelectorAll('.steps input')];
function count() {
  const n = ticks.filter(x => x.checked).length;
  $('prog').value = n;
  $('reset').hidden = !n;
  say($('done'), 'เช็กแล้ว {n} จาก {m} ข้อ', { n, m:ticks.length });
}
function save() {
  count();
  try { localStorage.setItem('ticks', ticks.map(x => +x.checked).join('')); } catch {}
}
try { const old = localStorage.getItem('ticks') || ''; if (old.length === ticks.length) ticks.forEach((x, i) => x.checked = old[i] === '1'); } catch {}
document.querySelector('.steps').addEventListener('change', save);
$('reset').addEventListener('click', () => { for (const x of ticks) x.checked = false; save(); ticks[0].focus(); });
count();
