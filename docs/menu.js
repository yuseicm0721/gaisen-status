document.querySelectorAll('.site-header').forEach(header => {
  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('.site-navigation');
  if (!toggle || !nav) return;

  header.setAttribute('data-menu-ready', '');
  const setOpen = open => {
    header.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) && isOpen()) {
      if (nav.contains(document.activeElement)) toggle.focus();
      setOpen(false);
    }
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  window.matchMedia('(max-width: 1060px)').addEventListener('change', () => setOpen(false));
});
