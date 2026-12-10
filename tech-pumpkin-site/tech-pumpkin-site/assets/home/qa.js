/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.qa button').forEach(btn => btn.addEventListener('click', () => {
  const item = btn.parentElement;
  const open = !item.classList.contains('open');
  document.querySelectorAll('.qa').forEach(q => { q.classList.remove('open'); q.querySelector('button').setAttribute('aria-expanded', false); });
  if (open){ item.classList.add('open'); btn.setAttribute('aria-expanded', true); }
}));