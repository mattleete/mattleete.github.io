/* ─── Wave outline ───
   Redraws an element's border as a wave that rolls round it while a trigger
   is hovered. Used by the project-row tags (home.js) and the contact cards
   (contact.js). Pointer devices only: on phones the hover would stick, and
   adding SVG on mouseenter can make iOS swallow the first tap.
   Styles: .tag-wave (home.css) and .channel-wave (contact.css).

   waveOutline(trigger, targets, { className, amp, wavelength, radius, pad })
*/
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var SPEED = 0.004; // rad per ms
  var pointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Points around a rounded rectangle, every 1px, with outward normals.
  function outline(w, h, r) {
    var pts = [];
    function line(x0, y0, x1, y1, nx, ny) {
      var n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0)));
      for (var i = 0; i < n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, nx, ny]);
    }
    function arc(cx, cy, a0) {
      if (r <= 0) return;
      var n = Math.max(2, Math.round((Math.PI / 2) * r));
      for (var i = 0; i < n; i++) {
        var a = a0 + (Math.PI / 2) * i / n, c = Math.cos(a), s = Math.sin(a);
        pts.push([cx + r * c, cy + r * s, c, s]);
      }
    }
    line(r, 0, w - r, 0, 0, -1);  arc(w - r, r, -Math.PI / 2);
    line(w, r, w, h - r, 1, 0);   arc(w - r, h - r, 0);
    line(w - r, h, r, h, 0, 1);   arc(r, h - r, Math.PI / 2);
    line(0, h - r, 0, r, -1, 0);  arc(r, r, Math.PI);
    return pts;
  }

  function draw(el, phase, o) {
    var w = el.offsetWidth, h = el.offsetHeight;
    if (!el._wave || el._w !== w || el._h !== h) {
      if (!el._wave) {
        var svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', o.className);
        svg.setAttribute('aria-hidden', 'true');
        svg.appendChild(document.createElementNS(NS, 'path'));
        el.appendChild(svg);
        el._wave = svg;
      }
      el._wave.setAttribute('viewBox', [-o.pad, -o.pad, w + 2 * o.pad, h + 2 * o.pad].join(' '));
      el._pts = outline(w, h, o.radius);
      // Whole number of waves round the outline so the join is seamless.
      el._k = 2 * Math.PI * Math.max(1, Math.round(el._pts.length / o.wavelength)) / el._pts.length;
      el._w = w; el._h = h;
    }
    var p = el._pts, d = '';
    for (var i = 0; i < p.length; i++) {
      var off = o.amp * Math.sin(i * el._k - phase);
      d += (i ? 'L' : 'M') + (p[i][0] + p[i][2] * off).toFixed(2) + ',' + (p[i][1] + p[i][3] * off).toFixed(2);
    }
    el._wave.firstChild.setAttribute('d', d + 'Z');
  }

  window.waveOutline = function (trigger, targets, opts) {
    if (!pointer) return;
    var o = {
      className: (opts && opts.className) || 'tag-wave',
      amp: (opts && opts.amp) || 1.1,
      wavelength: (opts && opts.wavelength) || 14,
      radius: opts && opts.radius != null ? opts.radius : 2,
      pad: (opts && opts.pad) || 4
    };
    var raf = 0, t0 = 0;
    function frame(t) {
      if (!t0) t0 = t;
      var phase = still ? 0 : (t - t0) * SPEED;
      targets.forEach(function (el) { draw(el, phase, o); });
      if (!still) raf = requestAnimationFrame(frame);
    }
    trigger.addEventListener('mouseenter', function () { t0 = 0; raf = requestAnimationFrame(frame); });
    trigger.addEventListener('mouseleave', function () { cancelAnimationFrame(raf); });
  };
})();
