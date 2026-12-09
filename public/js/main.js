(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
    });
  }

  // Dropdown layanan (klik/ketuk + Escape)
  var sub = document.querySelector('.has-sub');
  if (sub) {
    var btn = sub.querySelector('.sub-toggle');
    btn.addEventListener('click', function () {
      var open = sub.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) { if (!sub.contains(e.target)) { sub.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { sub.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  }

  // Progres scroll
  var bar = document.querySelector('.progress span');
  if (bar) {
    var ticking = false;
    var update = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')';
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // Sembunyikan tombol WhatsApp saat CTA atau footer terlihat
  var wa = document.querySelector('.wa-float');
  var wrap = document.querySelectorAll('.cta-section, .site-footer');
  if (wa && wrap.length && 'IntersectionObserver' in window) {
    var visible = new Set();
    var wio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target); });
      wa.classList.toggle('is-hidden', visible.size > 0);
    });
    wrap.forEach(function (el) { wio.observe(el); });
  }

  // Reveal saat scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Header: bayangan setelah scroll
  var hdr = document.querySelector('.site-header');
  if (hdr) {
    var hs = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', hs, { passive: true }); hs();
  }

  // Tab Situs/Admin pada kartu portofolio
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.work-tabs button');
    if (!b) return;
    var card = b.closest('.work-card');
    card.setAttribute('data-view', b.getAttribute('data-view'));
    card.querySelectorAll('.work-tabs button').forEach(function (x) {
      var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on));
    });
  });

  // Carousel hero: pindah otomatis saat animasi progres selesai
  var wrapEl = document.getElementById('hero-slides');
  if (wrapEl) {
    var visual = wrapEl.parentNode;
    var slides = wrapEl.querySelectorAll('.slide');
    var dots = visual.querySelectorAll('.s-dot');
    var idx = 0, flags = { hover: false, manual: false, hidden: false, off: false };
    var go = function (n) {
      n = (n + slides.length) % slides.length;
      if (n === idx) return;
      slides.forEach(function (sl) { sl.classList.remove('is-out'); });
      slides[idx].classList.remove('is-active'); slides[idx].classList.add('is-out');
      slides[n].classList.add('is-active');
      dots.forEach(function (d, i) {
        d.classList.remove('is-active'); d.removeAttribute('aria-current');
        if (i === n) { void d.offsetWidth; d.classList.add('is-active'); d.setAttribute('aria-current', 'true'); }
      });
      idx = n;
    };
    var sync = function () { visual.classList.toggle('is-paused', flags.hover || flags.manual || flags.hidden || flags.off); };
    visual.addEventListener('animationend', function (e) { if (e.target.parentNode && e.target.parentNode.classList.contains('s-dot')) go(idx + 1); });
    var prev = visual.querySelector('.s-prev'), next = visual.querySelector('.s-next'), pz = visual.querySelector('.s-pause');
    if (prev) prev.addEventListener('click', function () { go(idx - 1); });
    if (next) next.addEventListener('click', function () { go(idx + 1); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    if (pz) pz.addEventListener('click', function () {
      flags.manual = !flags.manual; pz.setAttribute('aria-pressed', String(flags.manual));
      pz.setAttribute('aria-label', flags.manual ? 'Putar pergantian otomatis' : 'Jeda pergantian otomatis'); sync();
    });
    wrapEl.addEventListener('mouseenter', function () { flags.hover = true; sync(); });
    wrapEl.addEventListener('mouseleave', function () { flags.hover = false; sync(); });
    wrapEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(idx + 1); } else if (e.key === 'ArrowLeft') { go(idx - 1); }
    });
    var sx = null;
    wrapEl.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    wrapEl.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? idx + 1 : idx - 1);
    });
    wrapEl.addEventListener('pointercancel', function () { sx = null; });
    document.addEventListener('visibilitychange', function () { flags.hidden = document.hidden; sync(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { flags.off = !en[0].isIntersecting; sync(); }).observe(visual);
    }
  }

  // Filter portofolio
  var filters = document.querySelectorAll('.filter');
  if (filters.length) {
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        filters.forEach(function (x) { x.classList.toggle('is-active', x === f); });
        var cat = f.getAttribute('data-filter');
        document.querySelectorAll('#work-grid .work-card').forEach(function (c) {
          c.hidden = !(cat === 'all' || c.getAttribute('data-cat') === cat);
        });
      });
    });
  }

  // Form kontak
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    var submit = form.querySelector('button[type=submit]');
    var setErr = function (name, msg) {
      var el = form.querySelector('.err[data-for="' + name + '"]');
      var input = form.elements[name];
      if (el) el.textContent = msg || '';
      if (input) input.classList.toggle('invalid', !!msg);
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ['name', 'email', 'phone', 'message'].forEach(function (n) { setErr(n, ''); });
      status.className = 'form-status'; status.textContent = '';
      var bad = false;
      if (form.name.value.trim().length < 2) { setErr('name', 'Nama minimal 2 karakter.'); bad = true; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.value.trim())) { setErr('email', 'Format email tidak valid.'); bad = true; }
      if (form.message.value.trim().length < 10) { setErr('message', 'Pesan minimal 10 karakter.'); bad = true; }
      if (bad) { var first = form.querySelector('.invalid'); if (first) first.focus(); return; }

      submit.disabled = true;
      var body = {};
      new FormData(form).forEach(function (v, k) { body[k] = v; });
      fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); })
        .then(function (res) {
          if (res.body.ok) {
            status.className = 'form-status ok';
            status.textContent = res.body.message + ' ';
            if (res.body.whatsapp) {
              var a = document.createElement('a');
              a.href = res.body.whatsapp; a.target = '_blank'; a.rel = 'noopener noreferrer';
              a.textContent = 'Lanjutkan lewat WhatsApp';
              status.appendChild(a);
            }
            form.reset();
          } else if (res.body.errors) {
            Object.keys(res.body.errors).forEach(function (k) { setErr(k, res.body.errors[k]); });
          } else {
            status.className = 'form-status bad'; status.textContent = res.body.error || 'Gagal mengirim pesan.';
          }
        })
        .catch(function () { status.className = 'form-status bad'; status.textContent = 'Tidak dapat terhubung ke server. Coba lagi.'; })
        .then(function () { submit.disabled = false; });
    });
  }
})();
