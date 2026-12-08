/* Steel Toe Tees — small site script (no build step needed) */
(function () {
  // ---- Mobile menu toggle ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Quote form ----
  // QUOTE_EMAIL: where quote requests go.
  // USE_MAILTO: true  = open the visitor's email app with a pre-filled message (current setup).
  //             false = let the form POST to its action URL (use this once you
  //                     point the form's action at Formspree, Web3Forms, etc.).
  var QUOTE_EMAIL = 'hello@steeltoetees.com';
  var USE_MAILTO = true;

  var form = document.getElementById('quote-form');
  var status = document.getElementById('form-status');
  if (!form || !USE_MAILTO) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var val = function (id) { return (document.getElementById(id).value || '').trim(); };
    var colors = Array.prototype.map.call(
      form.querySelectorAll('input[name="colors"]:checked'),
      function (c) { return c.value; }
    ).join(', ') || 'Not specified';
    var logoInput = document.getElementById('logo');
    var logoName = logoInput.files && logoInput.files[0] ? logoInput.files[0].name : '';

    var lines = [
      'New quote request from steeltoetees.com',
      '',
      'Company: ' + val('company'),
      'Contact: ' + val('contact'),
      'Email: ' + val('email'),
      'Phone: ' + (val('phone') || 'Not provided'),
      'Quantity: ' + val('quantity'),
      'Colors: ' + colors,
      'Logo file: ' + (logoName ? logoName + ' (PLEASE ATTACH TO THIS EMAIL)' : 'Will send separately'),
      '',
      'Notes:',
      val('notes') || 'None'
    ];

    var subject = 'Quote Request: ' + val('company');
    var href = 'mailto:' + QUOTE_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));

    window.location.href = href;
    if (status) {
      status.textContent = logoName
        ? 'Your email app should open now. Please attach your logo before sending.'
        : 'Your email app should open now. Just hit send.';
    }
  });
})();
