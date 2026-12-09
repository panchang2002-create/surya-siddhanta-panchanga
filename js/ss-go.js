/* sivaswamymadanapalli.com/app/ లో SS పంచాంగం యాప్‌ను సైట్ బటన్ల నుంచి నేరుగా తెరవడం.
   #go=more:jat → జాతకం ; #go=muh → ముహూర్తాలు (సాధారణ, మీ కోసం (వధూవరుల), పత్రిక, "ఈ ముహూర్తం పరిశీలించండి") — అంచనా గమనికతో.
   సైట్ కాపీకి site-patch.ps1 చేసే మార్పులతో కలిసి పనిచేస్తుంది. */
(function(){
 var css=document.createElement('style');
 css.textContent='.ss-webnote{border-left:5px solid #b8892e!important;background:#fffaf0!important}.ss-webnote b{color:#4a3212}';
 document.head.appendChild(css);
 /* ముహూర్తాల పుట తెరిచిన ప్రతిసారీ పైన గమనిక */
 var NOTE='<b>ఇవి కేవలం ఒక అంచనా కోసం మాత్రమే.</b><p class="note" style="margin:4px 0 0">ఏకవింశతి మహాదోషాలు, గ్రహణాలు, సంక్రమణాలు, తారాబల-చంద్రబలాలు శాస్త్ర నియమాల ప్రకారం చూసి సూచించినవి. పూర్తి వివరాల కోసం, తుది నిర్ణయం కోసం మీ సిద్ధాంతి గారిని సంప్రదించండి.</p>';
 function addNote(){if(document.documentElement.classList.contains('ss-adm'))return;var b=document.getElementById('mb2');if(!b)return;
  var h=b.querySelector('h2');if(!h||h.textContent.trim()!=='ముహూర్తాలు'||b.querySelector('.ss-webnote'))return;
  var d=document.createElement('div');d.className='card ss-webnote';d.innerHTML=NOTE;h.insertAdjacentElement('afterend',d);}
 try{new MutationObserver(addNote).observe(document.body,{childList:true,subtree:true});}catch(e){}
 var m=/[#&]go=([\w:]+)/.exec(location.hash||'');if(!m)return;var k=m[1],n=0;
 (function t(){var b=document.getElementById('menuBtn');
  if(!b||(k==='muh'&&!window.__ssGo)){if(n++<60)setTimeout(t,150);return;}
  try{history.replaceState(null,'',location.pathname);}catch(e){}
  if(k==='muh'){try{localStorage.setItem('ssp.mhMode','"gen"');}catch(e){}window.__ssGo('kar');addNote();
   setTimeout(function(){var d=document.getElementById('mckD');if(d){d.open=true;}},300);return;}
  b.click();setTimeout(function(){var d=document.querySelector('#drwP .di[data-k="'+k+'"]');if(d)d.click();},250);})();
})();
