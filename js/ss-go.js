/* sivaswamymadanapalli.com/app/#go=more:jat లాంటి లింక్‌తో SS పంచాంగం యాప్‌లో నేరుగా ఆ భాగం తెరుచుకోవడానికి (యాప్ కోడ్ మార్చకుండా, మెనూ బటన్ నొక్కినట్టే) */
(function(){var m=/[#&]go=([\w:]+)/.exec(location.hash||'');if(!m)return;var k=m[1],n=0;
 (function t(){var b=document.getElementById('menuBtn');if(!b){if(n++<40)setTimeout(t,150);return;}
  b.click();setTimeout(function(){var d=document.querySelector('#drwP .di[data-k="'+k+'"]');if(d)d.click();
   try{history.replaceState(null,'',location.pathname);}catch(e){}},250);})();})();
