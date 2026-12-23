(() => {
  const root = document.documentElement;
  const button = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const links = [...nav.querySelectorAll('a')];

  // Mobile menu (without JavaScript the links are simply always visible)
  root.classList.add('js');
  button.hidden = false;
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      button.focus();
    }
  });

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('visible'));
    return;
  }

  // Fade sections in as they appear
  const reveal = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      e.target.classList.add('visible');
      reveal.unobserve(e.target);
    });
  });
  items.forEach((item) => reveal.observe(item));

  // Highlight the section being read
  const spy = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      links.forEach((link) => {
        if (link.hash === `#${e.target.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  document.querySelectorAll('main section').forEach((s) => spy.observe(s));
})();
