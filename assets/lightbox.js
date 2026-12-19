(() => {
  const dlg = document.getElementById('lb'), img = document.getElementById('lb-img'),
    cap = document.getElementById('lb-cap'), count = document.getElementById('lb-count');
  if (!dlg.showModal) return; // без поддержки <dialog> остаются обычные ссылки на файлы
  let list = [], i = 0, opener = null;
  const show = n => {
    i = (n + list.length) % list.length;
    const a = list[i], im = a.querySelector('img');
    img.src = a.href; img.alt = im.alt; cap.textContent = im.alt;
    count.textContent = (i + 1) + ' / ' + list.length;
  };
  document.querySelectorAll('[data-lb]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    opener = a;
    list = [...document.querySelectorAll('[data-lb="' + a.dataset.lb + '"]')];
    show(list.indexOf(a));
    dlg.showModal();
  }));
  dlg.querySelector('.lb-prev').onclick = () => show(i - 1);
  dlg.querySelector('.lb-next').onclick = () => show(i + 1);
  dlg.querySelector('.lb-close').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('lb-inner')) dlg.close(); });
  dlg.addEventListener('close', () => { img.removeAttribute('src'); opener && opener.focus(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  let x0 = null;
  dlg.addEventListener('touchstart', e => { x0 = e.touches.length > 1 ? null : e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => {
    if (x0 === null || e.touches.length) { x0 = null; return; }
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });
})();
