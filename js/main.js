document.addEventListener('DOMContentLoaded', () => {
  // ---- Модальное окно (только на index.html) ----
  const modal = document.getElementById('modal');
  const openBtn = document.getElementById('open-modal');
  const closeBtn = document.querySelector('.modal__close');

  const openModal = () => {
    modal.classList.add('modal--open');
    const first = modal.querySelector('input');
    if (first) first.focus();
  };
  const closeModal = () => {
    modal.classList.remove('modal--open');
    if (openBtn) openBtn.focus();
  };

  if (modal && openBtn && closeBtn) {
    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('modal--open')) closeModal();
    });
  }

  // ---- Сообщение после отправки формы ----
  const forms = document.querySelectorAll('form');
  if (forms.length === 0) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  let timer;
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      toast.textContent = form.dataset.success || 'Заявка успешно оформлена! Мы свяжемся с вами.';
      toast.classList.add('toast--show');
      form.reset();
      if (modal && modal.contains(form)) closeModal();
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('toast--show'), 4000);
    });
  });
});
