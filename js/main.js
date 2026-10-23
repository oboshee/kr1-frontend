document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const openBtn = document.getElementById('open-modal');
  const closeBtn = document.querySelector('.modal__close');

  if (modal && openBtn) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('modal--open');
    });
  }

  if (modal && closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('modal--open');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('modal--open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modal.classList.remove('modal--open');
      }
    });
  }
  const forms = document.querySelectorAll('form');
  
  if (forms.length > 0) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = 'Заявка успешно оформлена! Мы свяжемся с вами.';
    document.body.appendChild(toast);

    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        toast.classList.add('toast--show');

        form.reset();

        setTimeout(() => {
          toast.classList.remove('toast--show');
        }, 4000);
      });
    });
  }
});