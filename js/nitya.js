/* నిత్య పంచాంగం — సవరించిన నరకంఠీరవ ఆలయ (మిశ్ర) పద్ధతి / దృక్ పద్ధతి */
(function(){
'use strict';
const PRE=[['మదనపల్లె',13.55,78.50],['తిరుపతి',13.63,79.42],['కాణిపాకం',13.27,79.04],['అనంతపురం',14.68,77.60],['చిత్తూరు',13.22,79.10],['బెంగళూరు',12.972,77.594],['చెన్నై',13.083,80.27],['హైదరాబాదు',17.385,78.487],['విజయవాడ',16.506,80.648],['విశాఖపట్నం',17.687,83.218],['రాజమహేంద్రవరం',16.99,81.78],['కర్నూలు',15.83,78.04],['నెల్లూరు',14.44,79.99],['కడప',14.47,78.82]];
const DEV=['అగ్ని','బ్రహ్మ','గౌరీ','గణపతి','నాగదేవతలు','స్కందుడు (సుబ్రహ్మణ్యుడు)','సూర్యుడు','శివుడు','దుర్గాదేవి','యముడు','విశ్వేదేవతలు','శ్రీహరి (విష్ణువు)','మన్మథుడు','శివుడు','చంద్రుడు'];
const CLS=['నందా','భద్రా','జయా','రిక్తా','పూర్ణా'];
const DEV_EN=['Agni','Brahma','Gauri','Ganapati','the Naga Devatas','Skanda (Subrahmanya)','Surya','Siva','Durga Devi','Yama','the Vishvedevas','Sri Hari (Vishnu)','Manmatha','Siva','Chandra'];
const CLS_EN={'నందా':'Nanda','భద్రా':'Bhadra','జయా':'Jaya','రిక్తా':'Rikta','పూర్ణా':'Purna'},CLSM_EN={'నందా':'a tithi that gives joy','భద్రా':'an auspicious tithi','జయా':'a tithi that gives victory','రిక్తా':'an empty tithi — usually avoided for auspicious work','పూర్ణా':'a full tithi — gives complete results'};
const E_=s=>window.ssEN?window.ssEN(s):s,T_=s=>window.ssTr?window.ssTr(s):s;
const CLSM={'నందా':'ఆనందాన్నిచ్చే తిథి','భద్రా':'శుభప్రదమైన తిథి','జయా':'విజయాన్నిచ్చే తిథి','రిక్తా':'రిక్త తిథి — శుభకార్యాలకు సాధారణంగా విడుస్తారు','పూర్ణా':'పూర్ణ తిథి — సంపూర్ణ ఫలాన్నిచ్చేది'};
const qs=new URLSearchParams(location.search);
if(qs.get('g')==='drik') window.SS_GANITA='drik';
NKEngine.init(NK_TABLES);
const $=id=>document.getElementById(id);
const sel=$('np-place'),dt=$('np-date'),gm=$('np-ganita');
if(!sel) return;
let saved=0;try{saved=+localStorage.getItem('np.pl')||0;}catch(e){}
sel.innerHTML=PRE.map((p,i)=>`<option value="${i}"${i===saved?' selected':''}>${p[0]}</option>`).join('');
const now=new Date(); dt.value=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
gm.value=window.SS_GANITA==='drik'?'drik':'misra';
function clk(pl,t,srMin){const s=NKP.ttdClock(pl.L(t),srMin);return s.replace(/^ప\./,'మ.').replace(/^తె\./,'రాతె.');}
/* పరిభాష: తరువాతి సూర్యోదయం లోపు ముగిసేవాటికే అంత్యకాలం; "ఉపరి" తరువాతిది కూడా లోపు ముగిస్తేనే */
function anga(list,P,pl){const inn=list.filter(s=>s.end<P.sr1);
 if(!inn.length) return list[0].name+' పూర్తి';
 return inn.map((s,i)=>(i?'ఉపరి ':'')+s.name+' '+clk(pl,s.end,P.srMin)+' వరకు').join(' ');}
function render(){
 const p=PRE[+sel.value]; try{localStorage.setItem('np.pl',sel.value);}catch(e){}
 const [y,m,d]=dt.value.split('-').map(Number);
 const pl={lat:p[1],lon:p[2],tz:5.5,tzid:'Asia/Kolkata'};
 let P,Q;try{P=NKP.day(y,m,d,pl);Q=NKP.day(...(()=>{const o=NKEngine.fromJdn(NKEngine.jdn(y,m,d)-1);return [o.y,o.m,o.d];})(),pl);}catch(e){$('np-out').textContent='గణనలో లోపం';return;}
 const C=t=>clk(pl,t,P.srMin);
 const ti=P.T[0].idx, t15=ti===29?15:ti%15, dev=ti===29?'పితృదేవతలు':DEV[t15], cls=CLS[ti%5];
 // వర్జ్యం — ఉదయ శేష నియమం
 const vj=[];for(const v of Q.varjyam)if(v.to>P.sr&&v.from<P.sr)vj.push('ఉ.శే.వ. '+C(v.to));
 for(const v of P.varjyam)vj.push(v.to<=P.sr1?C(v.from)+' – '+C(v.to):C(v.from)+' ల');
 const am=[];for(const v of P.amritam)am.push(v.to<=P.sr1?C(v.from)+' – '+C(v.to):C(v.from)+' ల');
 const rows=[['సంవత్సరం',P.masa?P.masa.samv+' నామ సంవత్సరం':''],['మాసం · పక్షం',(P.masa?P.masa.label+' మాసం':'')+' · '+P.paksha+' పక్షం'],['ఆయనం · ఋతువు',P.ayana+(P.masa?' · '+P.masa.ritu+' ఋతువు':'')],['వారం',P.varaName],
  ['తిథి',anga(P.T,P,pl)],['నక్షత్రం',anga(P.N,P,pl)],['యోగం',anga(P.Y,P,pl)],['కరణం',anga(P.K,P,pl)],
  ['సూర్యోదయం · అస్తమయం',C(P.sr)+' · '+C(P.ss)],['రాహుకాలం',C(P.rahu.from)+' – '+C(P.rahu.to)],['యమగండం',C(P.yama.from)+' – '+C(P.yama.to)],['గుళిక కాలం',C(P.guli.from)+' – '+C(P.guli.to)],
  ['దుర్ముహూర్తం',P.durm.map(x=>C(x.from)+' – '+C(x.to)).join(', ')],['వర్జ్యం',vj.join(', ')||'లేదు'],['అమృత కాలం',am.join(', ')||'లేదు']];
 $('np-out').innerHTML=rows.map(r=>`<div class="np-r"><span>${T_(r[0])}</span><b>${E_(r[1])}</b></div>`).join('');
 if(window.SS_EN){$('np-tithi').innerHTML=`<h3>Significance of Today’s Tithi</h3><p><b>${E_(P.T[0].name)}</b> — presiding deity of the tithi: <b>${ti===29?'the Pitru Devatas':DEV_EN[t15]}</b>. It is a <b>${CLS_EN[cls]}</b> tithi (${CLSM_EN[cls]}).${ti===29?' A day for tarpana to the Pitru Devatas.':ti===14?' Purnima — excellent for vratas and Satyanarayana puja.':ti===10||ti===25?' Ekadashi — special for fasting and remembering Sri Hari.':''}</p>`;}else $('np-tithi').innerHTML=`<h3>నేటి తిథి వైశిష్ట్యం</h3><p><b>${P.T[0].name}</b> — తిథి అధిదేవత <b>${dev}</b>. ఇది <b>${cls}</b> తిథి (${CLSM[cls]}).${ti===29?' పితృదేవతలకు తర్పణాదులు చేసే దినం.':ti===14?' పూర్ణిమ — వ్రతాలు, సత్యనారాయణ పూజాదులకు ప్రశస్తం.':ti===10||ti===25?' ఏకాదశి — ఉపవాసం, శ్రీహరి స్మరణకు విశేషం.':''}</p>`;

 // ఇప్పటి స్థితి (ఈ రోజే అయితే) + కదిలే వరుస
 const UNIX0=2440588*1440, nowT=Date.now()/60000+UNIX0, isToday=nowT>=P.sr&&nowT<P.sr1;
 const nw=$('np-now');
 if(isToday){const bad=[['రాహుకాలం',P.rahu],['యమగండం',P.yama],['గుళిక కాలం',P.guli],...P.durm.map(x=>['దుర్ముహూర్తం',x]),...[...Q.varjyam,...P.varjyam].map(x=>['వర్జ్యం',x])].find(([n,x])=>nowT>=x.from&&nowT<x.to);
  nw.style.display='';nw.className='nowx'+(bad?' bad':'');nw.textContent=E_(bad?'ఇప్పుడు '+bad[0]+' — '+C(bad[1].to)+' వరకు':'ఇప్పుడు రాహు, యమ, గుళిక, దుర్ముహూర్త, వర్జ్యాలు లేవు');}
 else nw.style.display='none';
 const tk=document.getElementById('tick');
 if(tk&&isToday){const f=a=>{const x=a.filter(s=>s.end<P.sr1);return x.length?x[0].name+' '+C(x[0].end)+' వరకు':a[0].name+' పూర్తి';};
  tk.textContent=E_('శ్రీ వేంకట పూర్ణానంద లక్ష్యానంద నాథాయ నమః   ✦   నేడు '+String(d).padStart(2,'0')+'-'+String(m).padStart(2,'0')+'-'+y+', '+P.varaName+'   ✦   '+(P.masa?P.masa.samv+' నామ సంవత్సరం, '+P.masa.label+' మాసం, ':'')+P.paksha+' పక్షం   ✦   తిథి: '+f(P.T)+'   ✦   నక్షత్రం: '+f(P.N)+'   ✦   సూర్యోదయం '+C(P.sr)+', అస్తమయం '+C(P.ss)+'   ✦   రాహుకాలం '+C(P.rahu.from)+' – '+C(P.rahu.to)+'   ✦   '+p[0]+'   ✦   ఉచిత జాతక చక్రం, మీ పేరుతో సంవత్సర పంచాంగం — ఈ site లోనే');}
 $('np-head').textContent=E_(String(d).padStart(2,'0')+'-'+String(m).padStart(2,'0')+'-'+y+' · '+p[0]+' · '+(window.SS_GANITA==='drik'?'దృక్ పద్ధతి':'తెలుగు ఆలయాల పద్ధతి'));
}
window.npRender=render;
sel.onchange=render;dt.onchange=render;
gm.onchange=()=>{location.search=gm.value==='drik'?'?g=drik#nitya':'#nitya';};
render();setInterval(()=>{if(document.visibilityState==='visible')render();},60000);
const pb=$('np-pdf');if(pb)pb.onclick=e=>ssPdf([$('np-card')],'panchangam_'+dt.value+'.pdf',e.currentTarget);
})();
