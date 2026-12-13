// BROSIA - petits comportements du site
(function () {
  // Langue EN / FR (mémorisée dans le navigateur)
  document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var fr = document.documentElement.classList.toggle('fr');
      document.documentElement.lang = fr ? 'fr' : 'en';
      try { localStorage.setItem('lang', fr ? 'fr' : 'en'); } catch (e) {}
    });
  });

  // Menu Work (clic, en plus du survol)
  document.querySelectorAll('.work-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var w = btn.closest('.work');
      var open = w.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.work.open').forEach(function (w) {
      if (!w.contains(e.target)) { w.classList.remove('open'); w.querySelector('.work-btn').setAttribute('aria-expanded', 'false'); }
    });
  });

  // Menu téléphone
  var mm = document.querySelector('.mobile-menu');
  document.querySelectorAll('[data-menu-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = mm.classList.toggle('open');
      document.querySelectorAll('.menu-btn').forEach(function (x) { x.setAttribute('aria-expanded', open); });
      document.body.style.overflow = open ? 'hidden' : '';
    });
  });
  if (mm) mm.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mm.classList.remove('open'); document.body.style.overflow = ''; });
  });

  // Filtres de la page d'accueil (?filter=art-direction)
  var buttons = document.querySelectorAll('.filters button');
  function applyFilter(f) {
    buttons.forEach(function (b) { b.classList.toggle('active', b.dataset.filter === f); });
    document.querySelectorAll('.grid .card').forEach(function (c) {
      c.hidden = !(f === 'all' || (c.dataset.cats || '').split(' ').indexOf(f) !== -1);
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      applyFilter(b.dataset.filter);
      history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname + '#work' : '?filter=' + b.dataset.filter + '#work');
    });
  });
  if (buttons.length) {
    var p = new URLSearchParams(location.search).get('filter');
    applyFilter(p || 'all');
  }

  // Emplacements d'images : <img data-base="assets/img/projet/01">
  // essaie .webp, .jpg, .jpeg, .png puis .gif ; si aucun fichier n'existe, l'emplacement rose reste visible.
  var EXT = ['webp', 'jpg', 'jpeg', 'png', 'gif', 'JPG', 'PNG'];
  document.querySelectorAll('img[data-base]').forEach(function (img) {
    var i = 0;
    img.style.visibility = 'hidden';
    img.addEventListener('load', function () { img.style.visibility = ''; });
    img.addEventListener('error', function () {
      i += 1;
      if (i < EXT.length) img.src = img.dataset.base + '.' + EXT[i];
      else img.remove();
    });
    img.src = img.dataset.base + '.' + EXT[0];
  });
  // Vidéos : <video data-base="assets/video/nom"> (fichier .mp4)
  document.querySelectorAll('video[data-base]').forEach(function (v) {
    v.addEventListener('error', function () { v.remove(); }, true);
    var s = document.createElement('source');
    s.src = v.dataset.base + '.mp4'; s.type = 'video/mp4';
    s.addEventListener('error', function () { v.remove(); });
    v.appendChild(s);
  });
})();
