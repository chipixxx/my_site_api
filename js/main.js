document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.site-header__burger');
  const nav = document.getElementById('main-nav');
  const header = document.querySelector('.site-header');

  function setMenu(open) {
    burger.classList.toggle('site-header__burger--open', open);
    nav.classList.toggle('site-nav--open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') === 'false'));

  nav.addEventListener('click', (e) => {
    if (e.target.closest('.site-nav__link')) setMenu(false);
  });

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });

  matchMedia('(max-width: 767px)').addEventListener('change', () => setMenu(false));
  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
  };
  syncHeaderHeight();
  new ResizeObserver(syncHeaderHeight).observe(header);

  const recipient = document.querySelector('.site-footer a[href^="mailto:"]').getAttribute('href');
  document.querySelectorAll('[data-email-draft]').forEach((form) => {
    const result = form.querySelector('.email-draft');
    const link = result.querySelector('a');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = new FormData(form);
      const email = fields.get('email');
      const subject = form.dataset.emailDraft || fields.get('subject');
      const body = form.dataset.emailDraft
        ? `Здравствуйте! Хочу получать обновления сайта API Guide.\r\nEmail: ${email}`
        : `Имя: ${fields.get('name')}\r\nEmail: ${email}\r\n\r\n${fields.get('message').replace(/\r?\n/g, '\r\n')}`;
      link.href = `${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      result.hidden = false;
      link.focus();
    });

    form.addEventListener('input', () => {
      result.hidden = true;
      link.removeAttribute('href');
    });
    form.querySelector('button[type="submit"]').disabled = false;
  });
});
