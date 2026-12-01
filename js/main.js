/**
 * Nexcent — интерактив лендинга.
 * Без зависимостей: мобильное меню, тень шапки, валидация подписки.
 */
(function () {
  'use strict';

  var header = document.querySelector('.header');
  var burger = document.querySelector('.header__burger');
  var nav = document.querySelector('.header__nav');
  var navLinks = document.querySelectorAll('.header__link');
  var form = document.getElementById('subscribe-form');
  var emailInput = document.getElementById('subscribe-email');
  var errorBox = document.getElementById('subscribe-error');
  var dots = document.querySelectorAll('.hero__dot');

  /* ---------- Тень шапки при скролле ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('header--scrolled', window.scrollY > 8);
  }

  /* ---------- Мобильное меню ---------- */
  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('header__nav--open');
    burger.classList.remove('header__burger--open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }

  function toggleMenu() {
    if (!nav || !burger) return;
    var isOpen = nav.classList.toggle('header__nav--open');
    burger.classList.toggle('header__burger--open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  /* ---------- Валидация формы подписки ---------- */
  function handleSubmit(event) {
    event.preventDefault();
    if (!emailInput || !errorBox) return;

    var value = emailInput.value.trim();
    var isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    if (!isValid) {
      errorBox.textContent = 'Please enter a valid email address.';
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      return;
    }

    emailInput.removeAttribute('aria-invalid');
    errorBox.textContent = 'Thanks! You are subscribed.';
    form.reset();
  }

  /* ---------- Инициализация ---------- */
  if (burger) {
    burger.addEventListener('click', toggleMenu);
  }

  if (navLinks.length) {
    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  if (form) {
    form.addEventListener('submit', handleSubmit);
  }

  if (dots.length) {
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        dots.forEach(function (item) {
          item.classList.remove('hero__dot--active');
        });
        dot.classList.add('hero__dot--active');
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
