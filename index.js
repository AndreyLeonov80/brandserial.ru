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

  // Пагинация. Карточки есть только для 1-й страницы, на 2-й и 3-й — заглушка.
  var TOTAL = 3;
  var current = 1;
  var grid = document.getElementById('grid');
  var empty = document.getElementById('empty');
  var pager = document.querySelector('.pager');

  function showPage(page) {
    current = Math.min(TOTAL, Math.max(1, page));
    grid.hidden = current !== 1;
    empty.hidden = current === 1;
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

  // Кнопка «Заказать» в карточке открывает Telegram с готовым текстом сообщения.
  Array.prototype.forEach.call(document.querySelectorAll('.card'), function (card) {
    var title = card.querySelector('.card__title').textContent.replace(/\s+/g, ' ').trim();
    var link = card.querySelector('.js-order');
    link.href += '?text=' + encodeURIComponent('Здравствуйте! Хочу заказать сериал «' + title + '»');
    link.setAttribute('aria-label', 'Заказать сериал «' + title + '»');
  });
})();
