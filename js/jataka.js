/* శివస్వామి జాతక గణన — దృక్ (లాహిరి) / మిశ్ర (తెలుగు ఆలయ పద్ధతి: రవి, చంద్రులు సవరించిన నరకంఠీరవం; ఇతర గ్రహాలు, లగ్నం దృక్ లాహిరి) */
(function(G){
'use strict';
const UNIX0=2440588*1440, mod=(x,n)=>((x%n)+n)%n;
const RASI=['మేషం','వృషభం','మిథునం','కర్కాటకం','సింహం','కన్య','తుల','వృశ్చికం','ధనుస్సు','మకరం','కుంభం','మీనం'];
const NAK=['అశ్విని','భరణి','కృత్తిక','రోహిణి','మృగశిర','ఆర్ద్ర','పునర్వసు','పుష్యమి','ఆశ్లేష','మఘ','పుబ్బ','ఉత్తర','హస్త','చిత్త','స్వాతి','విశాఖ','అనూరాధ','జ్యేష్ఠ','మూల','పూర్వాషాఢ','ఉత్తరాషాఢ','శ్రవణం','ధనిష్ఠ','శతభిషం','పూర్వాభాద్ర','ఉత్తరాభాద్ర','రేవతి'];
const TITHI=['పాడ్యమి','విదియ','తదియ','చవితి','పంచమి','షష్ఠి','సప్తమి','అష్టమి','నవమి','దశమి','ఏకాదశి','ద్వాదశి','త్రయోదశి','చతుర్దశి','పూర్ణిమ','అమావాస్య'];
const YOGA=['విష్కంభం','ప్రీతి','ఆయుష్మాన్','సౌభాగ్యం','శోభనం','అతిగండం','సుకర్మ','ధృతి','శూలం','గండం','వృద్ధి','ధృవం','వ్యాఘాతం','హర్షణం','వజ్రం','సిద్ధి','వ్యతీపాతం','వరీయాన్','పరిఘ','శివం','సిద్ధం','సాధ్యం','శుభం','శుక్లం','బ్రాహ్మం','ఐంద్రం','వైధృతి'];
const K7=['బవ','బాలువ','కౌలువ','తైతుల','గరజి','వణిజి','భద్ర (విష్టి)'];
const VARA=['ఆదివారం','సోమవారం','మంగళవారం','బుధవారం','గురువారం','శుక్రవారం','శనివారం'];
const GR=[['Sun','రవి','ర'],['Moon','చంద్రుడు','చం'],['Mars','కుజుడు','కు'],['Mercury','బుధుడు','బు'],['Jupiter','గురుడు','గు'],['Venus','శుక్రుడు','శు'],['Saturn','శని','శ'],['Rahu','రాహువు','రా'],['Ketu','కేతువు','కే']];
const DASA=[['కేతు',7],['శుక్ర',20],['రవి',6],['చంద్ర',10],['కుజ',7],['రాహు',18],['గురు',16],['శని',19],['బుధ',17]];
const lahiri=jd=>{const T=(jd-2451545)/36525;return 23+51/60+25.5324/3600+(5028.796195*T+1.1054348*T*T+0.00007964*T**3)/3600;};
const atime=t=>G.Astronomy.MakeTime(new Date((t-UNIX0)*60000));
function ascAt(t,lat,lon){const A=G.Astronomy,R=Math.PI/180,at=atime(t);
 const lst=((A.SiderealTime(at)+lon/15)%24+24)%24*15*R,eps=(23.4392911-0.0130042*(at.tt/36525))*R,phi=lat*R;
 const a=(Math.atan2(Math.cos(lst),-(Math.sin(lst)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))/R+360)%360;
 return mod(a-lahiri(at.ut+2451545),360);}
function others(t){const A=G.Astronomy,at=atime(t),ay=lahiri(at.ut+2451545),o={};
 for(const b of ['Mars','Mercury','Jupiter','Venus','Saturn'])o[b]=mod(A.Ecliptic(A.GeoVector(A.Body[b],at,true)).elon-ay,360);
 const ms=A.RotateState(A.Rotation_EQJ_ECT(at),A.GeoMoonState(at));
 const hx=ms.y*ms.vz-ms.z*ms.vy,hy=ms.z*ms.vx-ms.x*ms.vz;
 o.Rahu=mod(Math.atan2(hx,-hy)*180/Math.PI-ay,360);o.Ketu=mod(o.Rahu+180,360);return o;}
function sunMoon(t,J,place,method){
 if(method==='drik'){const v=G.NKDrik.sm(t);return {s:v[0],m:v[1]};}
 const E=G.NKEngine,S=E.rows(J-2,6,place),sp=E.sphutaAt(S,t);return {s:sp.s/270,m:sp.m/270};}
function riseOf(J,place,method){const r=(method==='drik'?G.NKDrik:G.NKEngine).sunRS(J,place.lat,place.lon);return J*1440+r.rise;}
function dms(x){x=mod(x,30);let d=Math.floor(x),mm=(x-d)*60,m=Math.floor(mm),s=Math.round((mm-m)*60);if(s===60){s=0;m++;}if(m===60){m=0;d++;}return d+'° '+String(m).padStart(2,'0')+'′ '+String(s).padStart(2,'0')+'″';}
function info(lon){lon=mod(lon,360);const n=Math.floor(lon/(40/3));return {lon,rasi:Math.floor(lon/30),rasiName:RASI[Math.floor(lon/30)],deg:dms(lon),nak:n,nakName:NAK[n],pada:Math.floor((lon%(40/3))/(10/3))+1};}
function addYears(ms,y){return ms+y*365.25*86400000;}
function compute(o){
 const E=G.NKEngine; if(!G.__nkInit){E.init(G.NK_TABLES);G.__nkInit=1;}
 const place={lat:o.lat,lon:o.lon}, tz=o.tz??5.5, method=o.method||'misra';
 const J=E.jdn(o.y,o.m,o.d), t=J*1440+o.hh*60+o.mm-tz*60;
 const sm=sunMoon(t,J,place,method), oth=others(t), oth2=others(t+1440);
 const lg=info(ascAt(t,o.lat,o.lon));
 const L={Sun:sm.s,Moon:sm.m,...oth};
 const grahas=GR.map(([k,n,sh])=>{const i=info(L[k]);i.key=k;i.name=n;i.short=sh;
  if(['Mars','Mercury','Jupiter','Venus','Saturn'].includes(k)){const d=mod(oth2[k]-oth[k]+180,360)-180;i.vakra=d<0;}
  i.bhava=mod(i.rasi-lg.rasi,12)+1;return i;});
 // పంచాంగం (జనన క్షణం)
 const diff=mod(sm.m-sm.s,360), ti=Math.floor(diff/12), ki=Math.floor(diff/6);
 const rise=riseOf(J,place,method); let vara=mod(J+1,7); if(t<rise) vara=mod(vara-1,7);
 const kar=ki===0?'కింస్తుఘ్నం':ki>=57?['శకుని','చతుష్పాత్','నాగవం'][ki-57]:K7[(ki-1)%7];
 const mi=info(sm.m);
 const panch={tithi:(ti<15?'శుక్ల ':'కృష్ణ ')+TITHI[ti===29?15:ti%15],vara:VARA[vara],nak:mi.nakName+' '+mi.pada+' పాదం',
  yoga:YOGA[Math.floor(mod(sm.s+sm.m,360)/(40/3))],karana:kar,rasi:mi.rasiName,
  sunrise:rise};
 // వింశోత్తరి దశ
 const nk=mi.nak, frac=(mod(sm.m,360)%(40/3))/(40/3), lord=nk%9, birthMs=(t-UNIX0)*60000;
 const bal=DASA[lord][1]*(1-frac); const dasa=[]; let start=addYears(birthMs,-(DASA[lord][1]-bal));
 for(let i=0;i<9;i++){const [n,yr]=DASA[(lord+i)%9];const end=addYears(start,yr);dasa.push({lord:n,years:yr,start,end});start=end;}
 return {input:o,method,lagna:lg,grahas,panch,dasa,balance:{lord:DASA[lord][0],years:bal}};}
G.SSJataka={compute,RASI,NAK,ascAt};
})(typeof window!=='undefined'?window:globalThis);
