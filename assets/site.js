/* Chennuri Charitable Trust — shared header, footer and interactions */
(function () {
  document.documentElement.classList.add('js');

  // Edit these to change navigation or contact details everywhere.
  var NAV = [
    ['index.html', 'Home'],
    ['about.html', 'About Us'],
    ['objectives.html', 'Objectives'],
    ['temple.html', 'Sri Kodanda Rama Temple'],
    ['activities.html', 'Activities'],
    ['contact.html', 'Contact']
  ];
  var CONTACT = {
    phones: ['+91 98495 99625', '+91 98491 65483'],
    email: 'chennuricharitabletrust@gmail.com',
    address: 'Plot No. 8, JanakiRamam, H.No. 13-1-105/2,<br>Moti Nagar, Hyderabad 500018'
  };

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };
  var MARK = '<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#1159b2"/><path d="M33.5 15.5A12.5 12.5 0 1 0 33.5 32.5" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M30 19.5l1.4 3.1 3.3.4-2.5 2.2.7 3.3-2.9-1.7-2.9 1.7.7-3.3-2.5-2.2 3.3-.4z" fill="#fff"/></svg>';
  var BRAND = MARK + '<span><b>Chennuri Charitable Trust</b><small>Serving since 2019</small></span>';

  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  function cur(href) { return href === here ? ' aria-current="page"' : ''; }

  // Header
  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML =
    '<div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="Chennuri Charitable Trust home">' + BRAND + '</a>' +
      '<nav class="nav-links" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + cur(n[0]) + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-primary btn-sm header-cta" href="contact.html#donate">Donate</a>' +
      '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span></span></button>' +
    '</div>';
  document.body.prepend(header);
  if (document.body.dataset.solid !== undefined) header.classList.add('scrolled');

  var mnav = document.createElement('nav');
  mnav.className = 'mobile-nav';
  mnav.id = 'mobile-nav';
  mnav.setAttribute('aria-label', 'Mobile');
  mnav.innerHTML = NAV.map(function (n) { return '<a href="' + n[0] + '"' + cur(n[0]) + '>' + n[1] + ICON.arrow.replace('<svg', '<svg width="18" height="18"') + '</a>'; }).join('') +
    '<a class="btn btn-primary" href="contact.html#donate">Donate to the Trust</a>';
  header.after(mnav);

  var burger = header.querySelector('.burger');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mnav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Footer
  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML =
    '<div class="wrap footer-grid">' +
      '<div><a class="brand" href="index.html">' + BRAND + '</a>' +
        '<p class="footer-about">A not-for-profit trust started in memory of the forefathers of the Chennuri family, supporting the needy in education, health and religious activities.</p></div>' +
      '<div><h4>Explore</h4><ul class="footer-links">' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>Get in touch</h4><ul class="contact-list">' +
        '<li>' + ICON.pin + '<span>' + CONTACT.address + '</span></li>' +
        '<li>' + ICON.phone + '<span>' + CONTACT.phones.map(function (p) { return '<a href="tel:' + p.replace(/\s/g, '') + '">' + p + '</a>'; }).join('<br>') + '</span></li>' +
        '<li>' + ICON.mail + '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a></li>' +
      '</ul></div>' +
    '</div>' +
    '<div class="wrap footer-bottom"><span>&copy; ' + new Date().getFullYear() + ' Chennuri Charitable Trust. All rights reserved.</span><span>Education &middot; Health &middot; Religious activities</span></div>';
  document.body.append(footer);

  // Back to top
  var top = document.createElement('button');
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = ICON.up;
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.append(top);

  // Scroll state
  var solid = document.body.dataset.solid !== undefined;
  function onScroll() {
    var y = window.scrollY;
    if (!solid) header.classList.toggle('scrolled', y > 30);
    top.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Simple lightbox for any image inside [data-zoom]
  var lb;
  document.addEventListener('click', function (e) {
    var img = e.target.closest('[data-zoom] img');
    if (!img) return;
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.innerHTML = '<button aria-label="Close">&times;</button><img alt="">';
      lb.addEventListener('click', function () { lb.classList.remove('open'); });
      document.body.append(lb);
    }
    lb.querySelector('img').src = img.currentSrc || img.src;
    lb.querySelector('img').alt = img.alt;
    lb.classList.add('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb) lb.classList.remove('open'); });
})();
