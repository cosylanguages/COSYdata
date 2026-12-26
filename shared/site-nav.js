(function () {
  'use strict';

  var nav = document.getElementById('cosy-nav');
  if (!nav) return;

  var more = nav.querySelector('.cosy-nav-more-wrap');
  var moreBtn = nav.querySelector('.cosy-nav-more-btn');
  var menuBtn = nav.querySelector('.nav-menu-btn');
  var drawer = document.getElementById('cosy-mobile-menu');

  function setMore(open) {
    if (!more || !moreBtn) return;
    more.classList.toggle('open', open);
    moreBtn.setAttribute('aria-expanded', String(open));
  }

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.textContent = open ? '✕' : '☰';
    document.body.classList.toggle('cosy-menu-open', open);
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      setMore(!more.classList.contains('open'));
    });
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      setDrawer(!drawer.classList.contains('open'));
    });
  }

  if (drawer) {
    drawer.addEventListener('click', function (event) {
      if (event.target === drawer) setDrawer(false);
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });
  }

  document.addEventListener('click', function (event) {
    if (more && !more.contains(event.target)) setMore(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (more && more.classList.contains('open')) {
      setMore(false);
      moreBtn.focus();
    }
    setDrawer(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1099) setDrawer(false);
  });
})();
