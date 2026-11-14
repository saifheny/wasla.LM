(function () {
  var sc = document.currentScript;
  var root = (sc && sc.getAttribute('data-root')) || '../../';
  var lang = (sc && sc.getAttribute('data-lang')) || '';
  try {
    var u = new URL(root, window.location.href);
    if (window.location.search) {
      var sp = new URLSearchParams(window.location.search);
      if (lang && !sp.has('lang')) sp.set('lang', lang);
      u.search = '?' + sp.toString();
    } else if (lang) {
      u.search = '?lang=' + encodeURIComponent(lang);
    }
    if (window.location.hash) u.hash = window.location.hash;
    window.location.replace(u.href);
  } catch (e) {
    var qs = window.location.search || (lang ? '?lang=' + encodeURIComponent(lang) : '');
    window.location.replace(root + qs + (window.location.hash || ''));
  }
})();
