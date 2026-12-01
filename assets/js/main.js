(function () {
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Light / dark theme
  var themeBtn = $('#theme');
  function label() { if (themeBtn) themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; }
  label();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });

  // Mobile menu
  var menu = $('#menu'), nav = $('#nav');
  if (menu) menu.addEventListener('click', function () {
    menu.setAttribute('aria-expanded', String(nav.classList.toggle('open-menu')));
  });

  // Show "Download resume" only once files/Prabhakar-Kumar-Resume.pdf exists on the server
  all('[data-resume]').forEach(function (a) {
    if (location.protocol === 'file:') return;
    fetch(a.href, { method: 'HEAD' }).then(function (r) {
      if (r.ok && (r.headers.get('content-type') || '').indexOf('pdf') > -1) a.hidden = false;
    }).catch(function () {});
  });

  // Filter buttons (publications, skills)
  all('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      all('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      all('[data-kind]').forEach(function (el) {
        el.hidden = b.dataset.filter !== 'all' && el.dataset.kind !== b.dataset.filter;
      });
    });
  });

  // Micrograph gallery, filled from assets/js/micrographs.js
  var micro = $('#micrographs'), list = window.MICROGRAPHS || [];
  if (micro && list.length) {
    list.forEach(function (m) {
      var btn = document.createElement('button'), img = document.createElement('img');
      btn.type = 'button';
      img.src = 'assets/img/micrographs/' + m.file;
      img.alt = m.caption;
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.appendChild(document.createTextNode(m.caption));
      micro.querySelector('.gallery').appendChild(btn);
    });
    micro.hidden = false;
  }

  // Photo viewer
  var box = $('#viewer');
  if (box) {
    all('.gallery button').forEach(function (b) {
      b.addEventListener('click', function () {
        var src = b.querySelector('img');
        box.querySelector('img').src = src.src;
        box.querySelector('img').alt = src.alt;
        box.showModal();
      });
    });
    box.addEventListener('click', function () { box.close(); });
  }

  // Copy e-mail address
  all('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function (t) { b.textContent = t; };
      if (!navigator.clipboard) return done('Copy not available');
      navigator.clipboard.writeText(b.dataset.copy)
        .then(function () { done('Email copied'); }, function () { done('Copy not available'); });
    });
  });

  // Home page: porous iron electrode illustration. Slider = state of discharge.
  var canvas = $('#grains');
  if (!canvas) return;
  var ctx = canvas.getContext('2d'), slider = $('#sod'), out = $('#phase');
  var N = 600, S = 840, grains = [], seed = 7;
  canvas.width = canvas.height = S;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var i = 0; i < N; i++) {
    var a = i * 2.39996, t = Math.sqrt((i + 0.5) / N);
    var radius = S * (0.385 + 0.108 * t);
    grains.push({ x: S / 2 + Math.cos(a) * radius + (rnd() - 0.5) * 9, y: S / 2 + Math.sin(a) * radius + (rnd() - 0.5) * 9, r: 6 + rnd() * 6, k: rnd() });
  }
  var IRON = [112, 128, 141], HYDROXIDE = [74, 150, 122], RUST = [183, 82, 34];
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
  function draw() {
    var d = slider.value / 100;
    ctx.clearRect(0, 0, S, S);
    grains.forEach(function (g) {
      // each grain reacts at its own moment: first step 0-0.65, second step 0.65-1
      var first = Math.min(1, Math.max(0, (d / 0.65 - g.k) * 4 + (d >= 0.65 ? 1 : 0)));
      var second = Math.min(1, Math.max(0, ((d - 0.65) / 0.35 - g.k) * 4 + (d >= 1 ? 1 : 0)));
      ctx.fillStyle = second > 0 ? mix(HYDROXIDE, RUST, second) : mix(IRON, HYDROXIDE, first);
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r * (1 + 0.28 * first), 0, 6.2832); // discharge products take up more volume
      ctx.fill();
    });
    out.textContent = d === 0 ? 'Charged: metallic Fe' : d < 0.65 ? 'First step: Fe to Fe(OH)₂' : 'Second step: Fe(OH)₂ to Fe₃O₄ / FeOOH';
  }
  slider.addEventListener('input', draw);
  draw();
})();
