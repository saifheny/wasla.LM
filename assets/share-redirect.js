(function () {
  try {
    var u = new URL('../../', window.location.href);
    if (window.location.search) u.search = window.location.search;
    if (window.location.hash) u.hash = window.location.hash;
    window.location.replace(u.href);
  } catch (e) {
    window.location.replace('../../' + (window.location.search || '') + (window.location.hash || ''));
  }
})();
