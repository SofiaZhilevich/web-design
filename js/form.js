// Форма записи: выбор из списков, проверка и переход на страницу подтверждения.

const form = document.getElementById('booking-form');
const dateLine = document.getElementById('date-line');  
const dateError = document.getElementById('date-error'); 

// ---------- 1. Выпадающие списки (Категория, Время) ----------
document.querySelectorAll('.select-dd').forEach(function (dropdown) {
  const toggle = dropdown.querySelector('.select-dd__toggle');
  const valueText = dropdown.querySelector('.select-dd__value');
  const hiddenInput = dropdown.querySelector('input[type="hidden"]');
  const error = dropdown.parentElement.querySelector('.field-error');
  const items = dropdown.querySelectorAll('.dropdown-item');

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      
      valueText.textContent = item.textContent;
      hiddenInput.value = item.textContent;

      
      items.forEach(function (i) { i.classList.remove('active'); });
      item.classList.add('active');

      
      toggle.classList.remove('is-invalid');
      error.hidden = true;
    
    });
  });
});


form.addEventListener('submit', function (event) {
  event.preventDefault(); 

  let allValid = true;

 
  form.querySelectorAll('input:not([type="hidden"])').forEach(function (field) {
    const ok = field.checkValidity();
    field.classList.toggle('is-invalid', !ok);
    if (!ok) allValid = false;
  });


  document.querySelectorAll('.select-dd').forEach(function (dropdown) {
    const toggle = dropdown.querySelector('.select-dd__toggle');
    const hiddenInput = dropdown.querySelector('input[type="hidden"]');
    const error = dropdown.parentElement.querySelector('.field-error');
    const ok = hiddenInput.value !== '';
    toggle.classList.toggle('is-invalid', !ok);
    error.hidden = ok;
    if (!ok) allValid = false;
  });

 
  const dateChosen = Boolean(dateLine.dataset.value);
  dateError.hidden = dateChosen;
  if (!dateChosen) allValid = false;

  
  if (allValid) {
    window.location.href = 'booking-confirmed.html';
  }
});


form.addEventListener('input', function (event) {
  event.target.classList.remove('is-invalid');
});


form.addEventListener('click', function () {
  if (dateLine.dataset.value) {
    dateError.hidden = true;
  }
});