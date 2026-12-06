(function () {
  // Decorative figure: scattered noise with three clusters, seeded so it never changes between loads.
  var svg = document.getElementById('fig');
  if (svg) {
    var ns = 'http://www.w3.org/2000/svg';
    var seed = 11;
    var rnd = function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    var add = function (tag, attrs) {
      var e = document.createElementNS(ns, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      svg.appendChild(e);
    };
    var W = 420, H = 320, i;
    for (i = 0; i < 120; i++) {
      add('circle', { cx: (14 + rnd() * (W - 28)).toFixed(1), cy: (14 + rnd() * (H - 28)).toFixed(1), r: 2.4, 'class': 'n' });
    }
    var centers = [[118, 104, 'c0', 58, 44], [292, 122, 'c1', 52, 46], [204, 232, 'c2', 64, 40]];
    centers.forEach(function (c) {
      add('ellipse', { cx: c[0], cy: c[1], rx: c[3] + 14, ry: c[4] + 12, 'class': 'ring' });
      for (var j = 0; j < 24; j++) {
        var gx = (rnd() + rnd() + rnd() - 1.5) * (c[3] * 0.9);
        var gy = (rnd() + rnd() + rnd() - 1.5) * (c[4] * 0.9);
        add('circle', { cx: (c[0] + gx).toFixed(1), cy: (c[1] + gy).toFixed(1), r: 3.6, 'class': c[2] });
      }
    });
  }

  // Copy buttons, with a text-selection fallback when the clipboard is refused.
  Array.prototype.forEach.call(document.querySelectorAll('.copy'), function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.getAttribute('data-target'));
      var text = el.textContent.trim();
      var done = function () {
        btn.textContent = 'Copied';
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1800);
      };
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents(el);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = 'Selected';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      };
      try {
        navigator.clipboard.writeText(text).then(done, fallback);
      } catch (e) { fallback(); }
    });
  });

  // Highlight the rail link for the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.rail a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) {
            a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false');
          });
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }
})();
