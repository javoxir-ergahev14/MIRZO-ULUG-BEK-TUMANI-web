(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');
  var navLinks = document.querySelectorAll('.nav-list a');

  // Mobil menyu ochish/yopish
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      navList.classList.toggle('active');
      navToggle.classList.toggle('active');
      document.body.classList.toggle('menu-open', navList.classList.contains('active'));
    });

    // Menyu linkiga bosilganda yopish
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // Header ga scroll qilinganda fon o'zgarishi (ixtiyoriy)
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 80) {
        header.style.background = 'rgba(15, 45, 61, 0.98)';
      } else {
        header.style.background = 'rgba(15, 45, 61, 0.92)';
      }
    });
  }
})();
