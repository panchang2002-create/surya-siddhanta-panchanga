/* ఉగాది–ఉగాది పంచాంగం: రోజువారీ విశేషాలు, లగ్నాంతాలు, సూర్యోదయ కుండలి */
(function(G){
'use strict';
const E=G.NKEngine,P=G.NKP,mod=(x,n)=>((x%n)+n)%n,UNIX0=2440588*1440;
const lahiri=jd=>{const T=(jd-2451545)/36525;return 23+51/60+25.5324/3600+(5028.796195*T+1.1054348*T*T+0.00007964*T**3)/3600;};
const at=t=>G.Astronomy.MakeTime(new Date((t-UNIX0)*60000));
function ascAt(t,lat,lon){const A=G.Astronomy,R=Math.PI/180,a0=at(t);
 const lst=((A.SiderealTime(a0)+lon/15)%24+24)%24*15*R,eps=(23.4392911-0.0130042*(a0.tt/36525))*R,phi=lat*R;
 const a=(Math.atan2(Math.cos(lst),-(Math.sin(lst)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))/R+360)%360;
 return mod(a-lahiri(a0.ut+2451545),360);}
function others(t){const A=G.Astronomy,a0=at(t),ay=lahiri(a0.ut+2451545),o={};
 for(const b of ['Mars','Mercury','Jupiter','Venus','Saturn'])o[b]=mod(A.Ecliptic(A.GeoVector(A.Body[b],a0,true)).elon-ay,360);
 const ms=A.RotateState(A.Rotation_EQJ_ECT(a0),A.GeoMoonState(a0));const hx=ms.y*ms.vz-ms.z*ms.vy,hy=ms.z*ms.vx-ms.x*ms.vz;
 o.Rahu=mod(Math.atan2(hx,-hy)*180/Math.PI-ay,360);o.Ketu=mod(o.Rahu+180,360);return o;}
function lagnas(sr,sr1,lat,lon){const sg=t=>Math.floor(ascAt(t,lat,lon)/30),rows=[];let t=sr,s=sg(t);
 while(t<sr1){const t2=Math.min(t+4,sr1),s2=sg(t2);if(s2!==s){let lo=t,hi=t2;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(sg(m)===s)lo=m;else hi=m;}rows.push({r:s,end:hi});s=s2;}t=t2;}
 rows.push({r:s,end:null});return rows;}
/* చైత్ర శుక్ల పాడ్యమి — సూర్యోదయానికి పాడ్యమి ఉన్న రోజు; పాడ్యమి క్షయమైతే అది మొదలైన రోజు */
function ugadi(y,pl){for(let mo=3;mo<=4;mo++){const n=new Date(Date.UTC(y,mo,0)).getUTCDate();
  for(let d=1;d<=n;d++){const D=P.day(y,mo,d,pl);if(!D.masa||D.masa.masa!==0||D.masa.adhika)continue;
   const ti=D.T[0].idx; if(ti===0)return [y,mo,d]; if(ti===1){const o=E.fromJdn(E.jdn(y,mo,d)-1);return [o.y,o.m,o.d];} }}
 return null;}
G.SSVarsha={ascAt,others,lagnas,ugadi};
})(typeof window!=='undefined'?window:globalThis);
