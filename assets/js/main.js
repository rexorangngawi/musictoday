(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var meta = document.querySelector('meta[name="theme-color"]');
  var colors = { dark: '#0F1211', light: '#EDF0EC' };

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', colors[theme]);
    if (btn) {
      var next = theme === 'dark' ? 'terang' : 'gelap';
      btn.textContent = 'Mode ' + next;
      btn.setAttribute('aria-label', 'Ganti ke mode ' + next);
    }
  }

  apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('mt-theme', next); } catch (e) {}
    });
  }
})();
