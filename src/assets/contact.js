/* Contact cards: wavy outline on hover (wave-outline.js, styles in contact.css). */
(function () {
  if (!window.waveOutline) return;
  document.querySelectorAll('.channel').forEach(function (c) {
    window.waveOutline(c, [c], { className: 'channel-wave', amp: 1.6, wavelength: 22, radius: 0, pad: 6 });
  });
})();
