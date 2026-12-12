const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalSubmit = document.getElementById('modalSubmit');
const modalClose = document.getElementById('modalClose');
const modalForm = document.getElementById('modalForm');
const triggers = document.querySelectorAll('[data-modal]');

triggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const type = btn.getAttribute('data-modal');
    if (type === 'login') {
      modalTitle.textContent = 'Вход в Proton Trade';
      modalSubmit.textContent = 'Войти';
    } else {
      modalTitle.textContent = 'Регистрация в Proton Trade';
      modalSubmit.textContent = 'Зарегистрироваться';
    }
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);

modalBackdrop.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

modalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Заявка успешно отправлена!');
  modalForm.reset();
  closeModal();
});