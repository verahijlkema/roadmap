// Taalkeuze NL/EN, gedeeld door alle pagina's. Standaard Nederlands.
(function(){
  var html = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('roadmap-lang'); } catch(e) {}
  var lang = (q === 'en' || q === 'nl') ? q : (saved || 'nl');
  function set(l){
    lang = l;
    html.dataset.lang = l;
    html.lang = l;
    try { localStorage.setItem('roadmap-lang', l); } catch(e) {}
    document.querySelectorAll('.langbtn').forEach(function(b){
      b.textContent = l === 'nl' ? 'EN' : 'NL';
      b.setAttribute('aria-label', l === 'nl' ? 'Switch to English' : 'Wissel naar Nederlands');
    });
  }
  set(lang);
  document.addEventListener('DOMContentLoaded', function(){ set(lang); });
  document.addEventListener('click', function(e){
    if (e.target.closest('.langbtn')) set(lang === 'nl' ? 'en' : 'nl');
  });
})();
