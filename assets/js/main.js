(function(){
  // mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function(){
      document.body.classList.toggle('nav-open');
      var open = document.body.classList.contains('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-main a').forEach(function(a){
      a.addEventListener('click', function(){ document.body.classList.remove('nav-open'); });
    });
  }

  // single orchestrated reveal on load (not per-scroll, kept deliberate)
  requestAnimationFrame(function(){
    requestAnimationFrame(function(){ document.body.classList.add('ready'); });
  });

  // mark current nav link active
  var path = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-main a[href]').forEach(function(a){
    var href = a.getAttribute('href').replace(/index\.html$/, '').replace(/\/$/, '') || '/';
    if (href === path || (href !== '/' && path.indexOf(href) === 0)) a.classList.add('is-active');
  });
})();
