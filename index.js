/* BrandSerial: мобильное меню, пагинация каталога, название сериала в заявке */
(function () {
  'use strict';

  document.documentElement.className += ' js';

  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('is-open', open);
  }

  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && nav.classList.contains('is-open')) {
      setMenu(false);
      burger.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.header')) setMenu(false);
  });

  // Пагинация: по 9 карточек на страницу
  var PER_PAGE = 9;
  var TOTAL = 3; // оставляем 3 кнопки страниц в пагинаторе
  var current = 1;
  var grid = document.getElementById('grid');
  var empty = document.getElementById('empty');
  var pager = document.querySelector('.pager');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));

  function showPage(page) {
    current = Math.min(TOTAL, Math.max(1, page));
    var start = (current - 1) * PER_PAGE;
    var end = start + PER_PAGE;
    var visibleCount = 0;

    cards.forEach(function (card, index) {
      var isVisible = index >= start && index < end;
      card.hidden = !isVisible;
      if (isVisible) visibleCount++;
    });

    grid.hidden = visibleCount === 0;
    empty.hidden = visibleCount > 0;

    Array.prototype.forEach.call(pager.querySelectorAll('button'), function (b) {
      var n = Number(b.getAttribute('data-page'));
      var step = Number(b.getAttribute('data-step'));
      if (n) {
        if (n === current) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      } else {
        b.disabled = (step < 0 && current === 1) || (step > 0 && current === TOTAL);
      }
    });
  }

  pager.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    showPage(Number(b.getAttribute('data-page')) || current + Number(b.getAttribute('data-step')));
    document.getElementById('catalog').scrollIntoView();
  });

  // Инициализируем 1-ю страницу при загрузке
  showPage(1);

  // Кнопка «Заказать» в карточке открывает Telegram с готовым текстом сообщения.
  cards.forEach(function (card) {
    var title = card.querySelector('.card__title').textContent.replace(/\s+/g, ' ').trim();
    var link = card.querySelector('.js-order');
    link.href += '?text=' + encodeURIComponent('Здравствуйте! Хочу заказать сериал «' + title + '»');
    link.setAttribute('aria-label', 'Заказать сериал «' + title + '»');
  });
})();
