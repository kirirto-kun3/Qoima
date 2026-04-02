/* ========================================
   main.js — Core page interactivity
   ======================================== */

function initScrollAnimations() {
  var elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

function initNavScroll() {
  var nav = document.getElementById('nav');
  if (!nav) return;

  var scrolled = false;
  window.addEventListener('scroll', function () {
    var shouldBeScrolled = window.scrollY > 50;
    if (shouldBeScrolled !== scrolled) {
      scrolled = shouldBeScrolled;
      nav.classList.toggle('nav--scrolled', scrolled);
    }
  }, { passive: true });
}

function initMobileMenu() {
  var burger = document.getElementById('nav-burger');
  var nav = document.getElementById('nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('nav--open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  var mobileLinks = document.querySelectorAll('.nav__mobile-link');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      document.body.style.overflow = '';
    });
  });
}

function initMarquee() {
  var track = document.getElementById('clients-track');
  if (!track) return;

  var children = Array.from(track.children);
  children.forEach(function (child) {
    track.appendChild(child.cloneNode(true));
  });
}

function initContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var status = document.getElementById('form-status');
    var name = form.querySelector('[name="name"]');
    var contact = form.querySelector('[name="contact"]');
    var message = form.querySelector('[name="message"]');
    var submitBtn = form.querySelector('[type="submit"]');

    if (!name.value.trim() || !contact.value.trim() || !message.value.trim()) {
      status.textContent = 'Пожалуйста, заполните все поля.';
      status.className = 'error';
      return;
    }

    submitBtn.disabled = true;
    status.textContent = 'Отправляем...';
    status.className = '';

    setTimeout(function () {
      status.textContent = '> Запрос отправлен. Мы свяжемся с вами.';
      status.className = 'success';

      setTimeout(function () {
        form.reset();
        status.textContent = '';
        status.className = '';
        submitBtn.disabled = false;
      }, 2000);
    }, 800);
  });
}

function initSmoothScroll() {
  var nav = document.getElementById('nav');
  var anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;

      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (nav && nav.classList.contains('nav--open')) {
        nav.classList.remove('nav--open');
        document.body.style.overflow = '';
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initScrollAnimations();
  initNavScroll();
  initMobileMenu();
  initMarquee();
  initContactForm();
  initSmoothScroll();
});
