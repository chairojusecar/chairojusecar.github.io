const $ = id => document.getElementById(id);
const baht = n => Math.round(n).toLocaleString('en-US');
const el = (tag, text, cls, vars) => { const e = document.createElement(tag); if (text) say(e, text, vars); if (cls) e.className = cls; return e; };

/* ภาษา: ทุกข้อความเขียนเป็นภาษาไทย แล้วแปลจากตาราง WORDS ใน lang.js */
let lang = 'th';
const memo = new WeakMap();  // จำข้อความไทยต้นฉบับของแต่ละจุดไว้ เพื่อสลับภาษากลับไปมาได้
const word = (s, l) => {
  if (l === 'th') return s;
  if (/^0\d\d-\d{3}-\d{4}$/.test(s)) return '\u2066' + s.replace(/^0/, '+66 ').replace(/-/g, ' ') + '\u2069';
  const row = WORDS[s];
  return (row && row[LANGS.findIndex(x => x[0] === l) - 1]) || s;
};
const t = (s, vars = {}, l = lang) => word(s, l).replace(/\{(\w)\}/g, (m, k) => word(String(vars[k]), l));
function keep(obj, name, s, vars) {
  if (!memo.has(obj)) memo.set(obj, {});
  memo.get(obj)[name] = [s, vars];
  if (name === 'text') obj.data = t(s, vars).replace(/ยูสด์คาร์/g, 'ยู\u2060สด์\u2060คาร์'); else obj.setAttribute(name, t(s, vars));
}
function say(e, s, vars) { const n = document.createTextNode(''); e.replaceChildren(n); keep(n, 'text', String(s), vars); }
/* ลิงก์ Messenger พร้อมข้อความ ภาษาอื่นจะมีภาษาไทยต่อท้ายให้ร้านอ่าน */
const both = (s, vars) => lang === 'th' ? t(s, vars) : t(s, vars) + '\n' + t(s, vars, 'th');
const chats = new Map();
function chat(a, s, vars) { if (s) chats.set(a, [s, vars]); else chats.delete(a); a.href = 'https://m.me/ChairojUseCar' + (s ? '?text=' + encodeURIComponent(both(s, vars)) : ''); }
function translate(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, old = memo.get(n);
    if (old) keep(n, 'text', ...old.text);
    else if (/[ก-๙]/.test(n.data) && !n.parentElement.closest('script,#lang')) keep(n, 'text', n.data.trim());
  }
  for (const e of root.querySelectorAll('[aria-label],[alt],[title],[placeholder]')) for (const k of ['aria-label', 'alt', 'title', 'placeholder']) {
    const old = memo.get(e);
    if (old && old[k]) keep(e, k, ...old[k]);
    else if (/[ก-๙]/.test(e.getAttribute(k) || '')) keep(e, k, e.getAttribute(k));
  }
}

/* ลิงก์ไปหน้าอื่นในเว็บ ให้เปิดเป็นภาษาเดียวกัน */
function pages() {
  for (const a of document.querySelectorAll('[data-page]')) {
    const [p, h] = a.dataset.page.split('#');
    a.href = p + (lang === 'th' ? '' : '?lang=' + lang) + (h ? '#' + h : '');
  }
}
