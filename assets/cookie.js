// Плашка о cookie: показывается, пока посетитель не нажмёт «Хорошо»
(() => {
  try { if (localStorage.getItem('cookie-ok')) return; } catch (e) { return; }
  const bar = document.createElement('div');
  bar.className = 'cookie';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Уведомление о cookie');
  bar.innerHTML = '<p>Сайт использует cookie и Яндекс Метрику для статистики. <a href="privacy.html">Подробнее</a></p><button type="button" class="btn btn-main">Хорошо</button>';
  bar.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem('cookie-ok', '1'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
})();
