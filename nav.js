/* Mobil menü: bağlantıya, dışarıya veya Escape'e basınca ve geri dönünce kapanır. */
(() => {
  'use strict';
  const menu = document.querySelector('.site-menu');
  if (!menu) return;
  const close = () => { menu.open = false; };
  menu.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('click', event => { if (menu.open && !menu.contains(event.target)) close(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) { close(); menu.querySelector('summary').focus(); }
  });
  addEventListener('pagehide', close);
})();
