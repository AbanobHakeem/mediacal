(function(){
  // mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function(){
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.querySelectorAll('.nav-main a').forEach(function(a){
      a.addEventListener('click', function(){ document.body.classList.remove('nav-open'); });
    });
  }

  // mark current section in the primary nav (service pages count as Specializations)
  var here = location.pathname.replace(/\/index\.html$/, '/');
  var inServices = /\/services\//.test(here);
  document.querySelectorAll('.nav-main a[href]').forEach(function(a){
    var target = a.pathname.replace(/\/index\.html$/, '/');
    if (target === here || (inServices && /\/services\.html$/.test(target))) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();
