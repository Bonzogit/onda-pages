(() => {
  const footer = document.getElementById('footer');
  const form = footer.querySelector('.footer__news');
  const note = form.querySelector('.footer__note');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const ok = form.checkValidity();
    note.textContent = ok ? note.dataset.success : note.dataset.error;
    if (ok) form.reset();
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => footer.classList.toggle('is-offscreen', !entry.isIntersecting)).observe(footer);
})();