/* ==========================================================
   IRONFRAME INFRA: SCRIPT
   You normally do not need to edit this file.
   Phone / email for the enquiry form are set in index.html
   (data-whatsapp and data-email on the <form> tag).
   ========================================================== */
(function () {
  'use strict';

  /* ---- Footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---- Mobile menu ---- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    if (!header || !toggle) { return; }
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setMenu(false); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1040) { setMenu(false); }
    });
  }

  /* ---- Project filter ---- */
  var filterButtons = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.proj');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wanted = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      projects.forEach(function (card) {
        var show = wanted === 'all' || card.getAttribute('data-status') === wanted;
        if (show) { card.removeAttribute('hidden'); } else { card.setAttribute('hidden', ''); }
      });
    });
  });

  /* ---- Enquiry form (opens WhatsApp or email; no server needed) ---- */
  var form = document.getElementById('enquiry-form');
  var statusEl = document.getElementById('form-status');
  var emailBtn = document.getElementById('send-email');

  function setStatus(text, isError) {
    if (!statusEl) { return; }
    statusEl.textContent = text;
    statusEl.classList.toggle('is-error', !!isError);
  }

  function valid() {
    var ok = true;
    var firstBad = null;
    ['f-name', 'f-phone', 'f-type'].forEach(function (id) {
      var el = document.getElementById(id);
      var bad = !el.value.trim();
      el.classList.toggle('is-invalid', bad);
      if (bad) { ok = false; if (!firstBad) { firstBad = el; } }
    });
    if (!ok) {
      setStatus('Please fill in your name, phone number and project type.', true);
      firstBad.focus();
    }
    return ok;
  }

  function buildMessage() {
    var name = document.getElementById('f-name').value.trim();
    var phone = document.getElementById('f-phone').value.trim();
    var type = document.getElementById('f-type').value;
    var msg = document.getElementById('f-msg').value.trim();
    return 'Hello, I would like to discuss a project.\n' +
      'Name: ' + name + '\n' +
      'Phone: ' + phone + '\n' +
      'Project type: ' + type + '\n' +
      (msg ? 'Details: ' + msg : '');
  }

  if (form) {
    form.addEventListener('input', function (e) {
      if (e.target.classList) { e.target.classList.remove('is-invalid'); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) { return; }
      var number = (form.getAttribute('data-whatsapp') || '').replace(/\D/g, '');
      var url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(buildMessage());
      setStatus('Opening WhatsApp. Press send there to deliver your message.', false);
      var w = window.open(url, '_blank', 'noopener');
      if (!w) { window.location.href = url; }
    });
  }

  if (emailBtn && form) {
    emailBtn.addEventListener('click', function () {
      if (!valid()) { return; }
      var to = form.getAttribute('data-email') || '';
      var subject = 'Project enquiry from ' + document.getElementById('f-name').value.trim();
      setStatus('Opening your email app.', false);
      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(buildMessage());
    });
  }
})();
