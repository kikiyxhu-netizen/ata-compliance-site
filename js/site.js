document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.nav-dd-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = btn.closest('.nav-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.querySelectorAll('.nav-item.has-dd').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const b = other.querySelector('.nav-dd-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-item.has-dd.open').forEach((item) => {
      item.classList.remove('open');
      const b = item.querySelector('.nav-dd-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });
});

// Homepage "What do you need?" finder: carry the chosen service (and email, kept out of the URL) to the contact form.
(function () {
  var finder = document.querySelector('form.pp-finder');
  if (finder) {
    finder.addEventListener('submit', function () {
      var mail = finder.querySelector('#pp-mail');
      try {
        if (mail && mail.value.trim()) sessionStorage.setItem('ataQuoteEmail', mail.value.trim());
        else sessionStorage.removeItem('ataQuoteEmail');
      } catch (e) {}
    });
  }
  var svc = document.getElementById('contact-quote-service');
  if (!svc) return;
  var map = {
    battery: 'Battery QR code / battery passport',
    ce: 'CE marking',
    fcc: 'FCC certification',
    laser: 'Laser product report (FDA/CDRH)',
    ufi: 'UFI & PCN notification',
    msds: 'SDS / MSDS preparation',
    eudr: 'EUDR due diligence',
    food: 'FDA food facility registration',
    dot: 'Auto parts DOT',
    other: 'Not sure / other'
  };
  var params = new URLSearchParams(location.search);
  var key = params.get('service');
  if (key && map[key] && !svc.value) {
    for (var i = 0; i < svc.options.length; i++) {
      if (svc.options[i].text === map[key]) { svc.selectedIndex = i; break; }
    }
  }
  var email = document.getElementById('contact-quote-email');
  try {
    var saved = sessionStorage.getItem('ataQuoteEmail');
    if (saved && email && !email.value) email.value = saved;
    sessionStorage.removeItem('ataQuoteEmail');
  } catch (e) {}
  if (params.has('email')) {
    if (email && !email.value && params.get('email')) email.value = params.get('email');
    params.delete('email');
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash);
  }
})();
