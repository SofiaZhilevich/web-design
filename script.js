
(function () {
  var MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];


  var field = null;
  document.querySelectorAll('.field').forEach(function (f) {
    var label = f.querySelector('p');
    if (label && label.textContent.trim() === 'Дата') field = f;
  });
  if (!field) return;

  var line = field.querySelector('.line');
  field.classList.add('field--date');


  line.setAttribute('role', 'button');
  line.setAttribute('tabindex', '0');
  line.setAttribute('aria-haspopup', 'dialog');
  line.setAttribute('aria-expanded', 'false');


  var valueEl = document.createElement('span');
  valueEl.className = 'date-value';
  line.insertBefore(valueEl, line.firstChild);

 
  var popup = document.createElement('div');
  popup.className = 'calendar';
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-label', 'Выбор даты');
  popup.hidden = true;
  field.appendChild(popup);

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var selected = null;
  var viewYear = today.getFullYear();
  var viewMonth = today.getMonth();

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function render() {
    var first = new Date(viewYear, viewMonth, 1);
    var offset = (first.getDay() + 6) % 7; // неделя начинается с понедельника
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    var canGoBack = !(viewYear === today.getFullYear() && viewMonth === today.getMonth());

    var html = '';
    html += '<div class="calendar__head">';
    html += '<button type="button" class="calendar__nav" data-nav="-1" aria-label="Предыдущий месяц"' +
            (canGoBack ? '' : ' disabled') + '>&larr;</button>';
    html += '<span class="calendar__title">' + MONTHS[viewMonth] + ' ' + viewYear + '</span>';
    html += '<button type="button" class="calendar__nav" data-nav="1" aria-label="Следующий месяц">&rarr;</button>';
    html += '</div>';

    html += '<div class="calendar__grid">';
    WEEKDAYS.forEach(function (d) {
      html += '<span class="calendar__weekday">' + d + '</span>';
    });
    for (var i = 0; i < offset; i++) html += '<span></span>';

    for (var day = 1; day <= daysInMonth; day++) {
      var date = new Date(viewYear, viewMonth, day);
      var isPast = date < today;
      var isSelected = selected && date.getTime() === selected.getTime();
      var isToday = date.getTime() === today.getTime();
      var cls = 'calendar__day';
      if (isSelected) cls += ' is-selected';
      if (isToday) cls += ' is-today';
      html += '<button type="button" class="' + cls + '" data-day="' + day + '"' +
              (isPast ? ' disabled' : '') + '>' + day + '</button>';
    }
    html += '</div>';

    popup.innerHTML = html;
  }

  function open() {
    render();
    popup.hidden = false;
    field.classList.add('is-open');
    line.setAttribute('aria-expanded', 'true');

    
    popup.style.left = '0';
    popup.style.right = 'auto';
    var rect = popup.getBoundingClientRect();
    if (rect.right > document.documentElement.clientWidth - 8) {
      popup.style.left = 'auto';
      popup.style.right = '0';
    }
  }

  function close() {
    popup.hidden = true;
    field.classList.remove('is-open');
    line.setAttribute('aria-expanded', 'false');
  }

  function toggle() { popup.hidden ? open() : close(); }

 
  line.addEventListener('click', toggle);
  line.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });

  // Клики внутри календаря
  popup.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-nav]');
    if (nav && !nav.disabled) {
      viewMonth += Number(nav.dataset.nav);
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      render();
      return;
    }

    var dayBtn = e.target.closest('[data-day]');
    if (dayBtn && !dayBtn.disabled) {
      var day = Number(dayBtn.dataset.day);
      selected = new Date(viewYear, viewMonth, day);
      valueEl.textContent = pad(day) + '.' + pad(viewMonth + 1) + '.' + viewYear;
      line.dataset.value = viewYear + '-' + pad(viewMonth + 1) + '-' + pad(day);
      close();
      line.focus();
    }
  });

  // Закрытие по клику вне поля и по Esc
  document.addEventListener('click', function (e) {
    if (!field.contains(e.target)) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !popup.hidden) {
      close();
      line.focus();
    }
  });
})();