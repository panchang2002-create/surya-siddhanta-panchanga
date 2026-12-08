/* శివస్వామి దృక్ పంచాంగం – గణిత ఇంజిన్ (దృక్ గణితం, చిత్రపక్ష / లాహిరి అయనాంశ)
   ఆలయ సంప్రదాయ ఇంజిన్ (engine.js) కు పూర్తిగా వేరు. అదే రూపంలో ఫలితాలు ఇస్తుంది:
   allEvents(J0,n,place) -> {S, E:{T,N,Y,K,P,S,R,Q}}, sphutaAt(S,t), sunRS(J,lat,lon).
   కాలం t = J*1440 + UTC నిమిషాలు. స్ఫుటాలు కోణ-విఘటికల్లో (360° = 97200). */
(function(G){
'use strict';
const A=G.Astronomy, CIRC=97200, K=270, UNIX0=2440588*1440, STEP=120;
const fmod=(a,b)=>((a%b)+b)%b;
/* చిత్రపక్ష (లాహిరి) అయనాంశ */
const lahiri=jd=>{const T=(jd-2451545)/36525;return 23+51/60+25.5324/3600+(5028.796195*T+1.1054348*T*T+0.00007964*T**3)/3600;};
const timeOf=t=>A.MakeTime(new Date((t-UNIX0)*60000));
/* నిరయన రవి, చంద్రులు (డిగ్రీలు) */
function sm(t){const at=timeOf(t),ay=lahiri(at.ut+2451545);
 const s=A.SunPosition(at).elon,m=A.Ecliptic(A.GeoVector(A.Body.Moon,at,true)).elon;
 return [fmod(s-ay,360),fmod(m-ay,360)];}
/* 2 గంటలకు ఒకసారి నమూనాలు, 30 రోజుల ముక్కలుగా నిల్వ (స్థలంతో సంబంధం లేదు: భూకేంద్రిక స్ఫుటాలు) */
const CH=new Map();
function chunk(c){if(CH.has(c))return CH.get(c);if(CH.size>90)CH.clear();
 const t0=c*30*1440,n=30*1440/STEP,s=new Float64Array(n),m=new Float64Array(n);
 for(let i=0;i<n;i++){const v=sm(t0+i*STEP);s[i]=v[0];m[i]=v[1];}
 const o={t0,s,m};CH.set(c,o);return o;}
function samples(ta,tb){const c0=Math.floor(ta/(30*1440)),c1=Math.floor(tb/(30*1440)),t=[],s=[],m=[];
 for(let c=c0;c<=c1;c++){const o=chunk(c);for(let i=0;i<o.s.length;i++){const tt=o.t0+i*STEP;if(tt<ta||tt>tb)continue;t.push(tt);s.push(o.s[i]);m.push(o.m[i]);}}
 return{t,s,m};}
const unwrap=v=>{const o=[v[0]];for(let i=1;i<v.length;i++)o.push(o[i-1]+fmod(v[i]-o[i-1]+180,360)-180);return o;};
/* నాలుగు బిందువుల లాగ్రాంజ్ అంతర్వేశనం, x ∈ [0,1] (బిందువులు -1,0,1,2 వద్ద) */
const L4=(p,x)=>{const[a,b,c,d]=p;return a*(-x*(x-1)*(x-2)/6)+b*((x+1)*(x-1)*(x-2)/2)+c*(-(x+1)*x*(x-2)/2)+d*((x+1)*x*(x-1)/6);};
const KINDS={T:[(s,m)=>m-s,12,30],N:[(s,m)=>m,40/3,27],Y:[(s,m)=>s+m,40/3,27],K:[(s,m)=>m-s,6,60],P:[(s)=>s,10/3,108],S:[(s)=>s,30,12],R:[(s,m)=>m,30,12],Q:[(s,m)=>m,10/3,108]};
function events(sp,fn,w,count){const raw=sp.t.map((_,i)=>fn(sp.s[i],sp.m[i])),v=unwrap(raw.map(x=>fmod(x,360))),ev=[];
 for(let i=1;i<v.length-2;i++){const a=v[i],b=v[i+1],k0=Math.floor(a/w),k1=Math.floor(b/w);
  for(let k=k0+1;k<=k1;k++){const tg=k*w,p=[v[i-1],a,b,v[i+2]];let lo=0,hi=1;for(let it=0;it<40;it++){const mid=(lo+hi)/2;if(L4(p,mid)<tg)lo=mid;else hi=mid;}
   ev.push({idx:fmod(k-1,count),t:sp.t[i]+(lo+hi)/2*STEP});}}
 return ev;}
function allEvents(J0,n,place){const ta=(J0-1)*1440-STEP*2,tb=(J0+n+2)*1440+STEP*2,sp=samples(ta,tb),E={};
 for(const k in KINDS){const q=KINDS[k];E[k]=events(sp,q[0],q[1],q[2]);}
 return{S:{drik:true},E};}
/* ఏ క్షణానికైనా స్ఫుటాలు (కోణ-విఘటికల్లో) */
function sphutaAt(S,t){const a=sm(t),b=sm(t+60),d=(x,y)=>fmod(y-x+180,360)-180;
 return{s:a[0]*K,m:a[1]*K,sg:d(a[0],b[0])*K*24,mg:d(a[1],b[1])*K*24};}
/* సూర్యోదయ, అస్తమయాలు: బింబ ఊర్ధ్వ అంచు, వాతావరణ వక్రీభవనంతో (దృక్ ఆచారం). J తేదీ UTC 0 నుండి నిమిషాలు */
function sunRS(J,lat,lon){const ob=new A.Observer(lat,lon,0),st=timeOf(J*1440-lon*4);
 const r=A.SearchRiseSet(A.Body.Sun,ob,+1,st,1.2);if(!r){return{rise:360-lon*4,set:1080-lon*4,polar:lat>0?'night':'day'};}
 const s=A.SearchRiseSet(A.Body.Sun,ob,-1,r,1);const rm=(r.date.getTime()/60000+UNIX0)-J*1440;
 return{rise:rm,set:s?(s.date.getTime()/60000+UNIX0)-J*1440:rm+720,polar:null};}
G.NKDrik={allEvents,sphutaAt,sunRS,lahiri,sm,CIRC};
})(typeof window!=='undefined'?window:globalThis);
