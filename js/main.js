// Pixel da Meta (carrega só se houver ID em js/config.js)
(function(){
  var id = window.AA_PIXEL_ID;
  if (!id) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', id);
  fbq('track', 'PageView');
})();
window.aaTrack = function(ev, params, custom){
  try { if (window.fbq) { custom ? fbq('trackCustom', ev, params || {}) : fbq('track', ev, params || {}); } } catch(e){}
};

// Repassa UTMs/parâmetros da URL para todos os links de checkout (rastreamento)
(function(){
  var q = location.search.replace(/^\?/, '');
  try { if (q) sessionStorage.setItem('aa_q', q); else q = sessionStorage.getItem('aa_q') || ''; } catch(e){}
  if (!q) return;
  document.querySelectorAll('a[href*="pay.cakto.com.br"], a[data-keepq]').forEach(function(a){
    a.href += (a.href.indexOf('?') > -1 ? '&' : '?') + q;
  });
})();
