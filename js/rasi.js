/* రాశి ఫలాలు — నేడు, ఈ వారం, ఈ నెల, ఈ సంవత్సరం (ఉగాది నుంచి ఉగాది).
   ఆధారం: జన్మ రాశి (చంద్ర రాశి) నుంచి గ్రహ గోచారం.
   - నేటి ఫలం: SS పంచాంగం యాప్‌లోని rasiPhal() నియమాలే యథాతథంగా (వేధలతో, చంద్ర గోచారం ప్రధానం).
   - రవి, చంద్రుడు: తెలుగు ఆలయాల పద్ధతి ఇంజన్ (NKP) నుంచి; కుజాది గ్రహాలు, రాహు-కేతువులు: దృక్ (లాహిరి), యాప్‌లాగే స్పష్ట రాహువు.
   గణితం: శివస్వామి, మదనపల్లె */
(function(){
'use strict';
if(!globalThis.__nkInit){NKEngine.init(NK_TABLES);globalThis.__nkInit=1;}
const A=globalThis.Astronomy,P=NKP,UNIX0_MIN=2440588*1440,mod=(x,n)=>((x%n)+n)%n;
const PL={lat:13.55,lon:78.5,tz:5.5,tzid:'Asia/Kolkata'};
const RASI=P.N.rashi,NAK=P.N.nak;
const VARA=['ఆది','సోమ','మంగళ','బుధ','గురు','శుక్ర','శని'];
const MON=['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబర్','అక్టోబర్','నవంబర్','డిసెంబర్'];
const lahiri=jd=>{const T=(jd-2451545)/36525,a=5028.796195*T+1.1054348*T*T+0.00007964*T**3-0.000023857*T**4-0.0000000383*T**5;return 23+51/60+25.5324/3600+a/3600;};
/* గ్రాహ-చార్ట్ (యాప్) లోని లెక్కే */
function grahas(ms){const t=new A.AstroTime(new Date(ms)),ay=lahiri(t.ut+2451545),o={};
 for(const [k,b] of [['ma','Mars'],['me','Mercury'],['ju','Jupiter'],['ve','Venus'],['sa','Saturn']])o[k]=mod(A.Ecliptic(A.GeoVector(A.Body[b],t,true)).elon-ay,360);
 const s=A.RotateState(A.Rotation_EQJ_ECT(t),A.GeoMoonState(t)),hx=s.y*s.vz-s.z*s.vy,hy=s.z*s.vx-s.x*s.vz;
 o.ra=mod(Math.atan2(hx,-hy)*180/Math.PI-ay,360);o.ke=mod(o.ra+180,360);return o;}
const sg=l=>Math.floor(mod(l,360)/30);
const segAt=(arr,t)=>arr.find(s=>t<s.end)||arr[arr.length-1];
const dayCache=new Map();
function day(y,m,d){const k=y+'-'+m+'-'+d;if(dayCache.has(k))return dayCache.get(k);const x=P.day(y,m,d,PL);dayCache.set(k,x);return x;}
const addDays=(y,m,d,n)=>{const o=NKEngine.fromJdn(NKEngine.jdn(y,m,d)+n);return[o.y,o.m,o.d];};
const clk=t=>{const o=P.dateOf(PL.L(t));return P.ttdClock(PL.L(t),day(o.y,o.m,o.d).srMin).replace(/^ప\./,'మ.').replace(/^తె\./,'రాతె.');};
const dOf=t=>P.dateOf(PL.L(t));

/* ---------- యాప్ rasiPhal() — యథాతథం ---------- */
const GOC={su:{g:[3,6,10,11],v:[9,12,4,5],w:1},mo:{g:[1,3,6,7,10,11],v:[5,9,12,2,4,8],w:3},ma:{g:[3,6,11],v:[12,9,5],w:1},me:{g:[2,4,6,8,10,11],v:[5,3,9,1,8,12],w:1},
 ju:{g:[2,5,7,9,11],v:[12,4,3,10,8],w:2},ve:{g:[1,2,3,4,5,8,9,11,12],v:[8,7,1,10,9,5,11,6,3],w:1},sa:{g:[3,6,11],v:[12,9,5],w:2},ra:{g:[3,6,11],v:[12,9,5],w:1},ke:{g:[3,6,11],v:[12,9,5],w:1}};
const NOVEDHA={su:'sa',sa:'su',mo:'me',me:'mo'};
const MOONPH={1:'మనసు ఉత్సాహంగా ఉంటుంది, ఆరోగ్యం పట్ల శ్రద్ధ పెట్టండి',2:'ఖర్చుల విషయంలో, మాట విషయంలో కొంచెం జాగ్రత్త',3:'చేపట్టిన పనులు చురుకుగా సాగుతాయి',4:'ఇంటి పనుల్లో, ప్రయాణాల్లో ఓర్పు అవసరం',
 5:'ఆలోచించి నిర్ణయాలు తీసుకోవడం మంచిది',6:'ఆటంకాలు తొలగి పనులు చక్కబడతాయి',7:'ఆత్మీయుల సహకారం లభిస్తుంది',8:'శ్రమ కొంచెం ఎక్కువ, ముఖ్య నిర్ణయాలు వాయిదా వేయడం మేలు',
 9:'పనుల్లో కొంత ఆలస్యం ఉండవచ్చు, దైవ స్మరణ మేలు చేస్తుంది',10:'పనిలో గుర్తింపు, పెద్దల మన్నన లభిస్తాయి',11:'శుభవార్తలు, లాభాలకు అవకాశం ఉంది',12:'ఖర్చులు, ప్రయాణాలు ఉండవచ్చు, విశ్రాంతి కూడా అవసరం'};
function posOfDay(x){const g=grahas((x.sr-UNIX0_MIN)*60000),mid=x.fallback?x.sr+360:(x.sr+x.ss)/2;
 return{su:x.sun.r,mo:segAt(x.R,mid).idx,ma:sg(g.ma),me:sg(g.me),ju:sg(g.ju),ve:sg(g.ve),sa:sg(g.sa),ra:sg(g.ra),ke:sg(g.ke)};}
function phalOfDay(x){const pos=posOfDay(x),out=[];
 for(let r=0;r<12;r++){const H={};for(const k in pos)H[k]=((pos[k]-r+12)%12)+1;let sc=0;const ok={};
  for(const k in GOC){const G=GOC[k],i=G.g.indexOf(H[k]);if(i<0){ok[k]=-1;continue;}const vh=G.v[i];const ved=Object.keys(H).some(o=>o!==k&&o!==NOVEDHA[k]&&H[o]===vh);ok[k]=ved?0:1;if(!ved)sc+=G.w;}
  let v=H.mo===8?'నిదానం':ok.mo===1?(sc>=4?'అనుకూలం':'సామాన్యం'):(sc<=0?'నిదానం':'సామాన్యం');
  const add=[];if(ok.ju===1)add.push('గురుబలం తోడుగా ఉంది');if([1,8].includes(H.sa)&&!/ఓర్పు/.test(MOONPH[H.mo]))add.push('ఓర్పుతో నిదానంగా సాగండి');
  out.push({r,v,H,t:MOONPH[H.mo]+(ok.mo===0?', కానీ ఫలితం నెమ్మదిగా రావచ్చు':'')+(add.length?', '+add.join(', '):'')+'.'});}
 return out;}

/* ---------- గ్రహ గోచార ఫల వాక్యాలు (జన్మ రాశి నుంచి స్థానం) ---------- */
const PH={
 su:{1:'పనుల్లో శ్రమ ఎక్కువ, ఆరోగ్యం పట్ల శ్రద్ధ అవసరం',2:'ఖర్చులు, మాట విషయంలో జాగ్రత్త',3:'ధైర్యం పెరుగుతుంది, పనుల్లో విజయం, అధికారుల సహకారం',4:'ఇంటి విషయాల్లో మనసుకు కొంత అశాంతి, ఓర్పు అవసరం',5:'ఆలోచనల్లో తొందరపాటు వద్దు, పిల్లల విషయంలో శ్రద్ధ',6:'ఆటంకాలు తొలగుతాయి, ఆరోగ్యం మెరుగు, పోటీల్లో విజయం',7:'ప్రయాణాల్లో శ్రమ, దాంపత్యంలో సర్దుబాటు అవసరం',8:'ఆరోగ్యం, ధన వ్యవహారాల్లో జాగ్రత్త',9:'పెద్దలతో అభిప్రాయ భేదాలు రాకుండా చూసుకోండి, పనులు నెమ్మదిగా సాగుతాయి',10:'ఉద్యోగ, వృత్తిలో గుర్తింపు, పనులు నెరవేరతాయి',11:'లాభాలు, గౌరవం, ఆరోగ్యం బాగుంటాయి',12:'ఖర్చులు ఎక్కువ, విశ్రాంతి కూడా అవసరం'},
 ma:{1:'కోపం, తొందరపాటు తగ్గించుకోండి',2:'మాట, ధన విషయాల్లో జాగ్రత్త',3:'ధైర్యం, కార్యసిద్ధి',4:'ఇంటి, వాహన విషయాల్లో జాగ్రత్త',5:'పిల్లల విషయంలో శ్రద్ధ, ఆవేశం వద్దు',6:'ప్రత్యర్థులపై విజయం, ఋణ బాధలు తగ్గుతాయి',7:'భాగస్వామ్య వ్యవహారాల్లో ఓర్పు',8:'ప్రయాణాలు, వాహనాలు జాగ్రత్తగా',9:'పనుల్లో ఆలస్యం, పెద్దల మాట గౌరవించండి',10:'పనిలో శ్రమ ఎక్కువ, ఫలితం నిదానంగా',11:'భూమి, ధన లాభాలు',12:'ఖర్చులు, ఆరోగ్యం పట్ల శ్రద్ధ'},
 me:{1:'మాటల్లో జాగ్రత్త, అనవసర వాదనలు వద్దు',2:'ధనలాభం, మాటకు విలువ',3:'మిత్రులతో అభిప్రాయ భేదాలు రాకుండా చూసుకోండి',4:'కుటుంబంలో సంతోషం, విద్యలో పురోగతి',5:'నిర్ణయాలు ఆలోచించి తీసుకోండి',6:'పనుల్లో విజయం, గుర్తింపు',7:'భాగస్వాములతో సర్దుబాటు అవసరం',8:'అనుకోని లాభం, పనులు చక్కబడతాయి',9:'పనుల్లో ఆటంకాలు, ఓర్పు అవసరం',10:'వృత్తిలో అభివృద్ధి, సంతోషం',11:'లాభాలు, శుభవార్తలు',12:'ఖర్చులు, మాట విషయంలో జాగ్రత్త'},
 ve:{1:'సుఖ సంతోషాలు',2:'ధనలాభం, కుటుంబ సంతోషం',3:'మిత్రుల సహకారం, గౌరవం',4:'ఇంట్లో సౌఖ్యం, వస్తు లాభం',5:'సంతాన సౌఖ్యం, మనసుకు ఆనందం',6:'మిత్రులతో అభిప్రాయ భేదాలు రాకుండా జాగ్రత్త',7:'దాంపత్యంలో చిన్న సర్దుబాట్లు అవసరం',8:'అనుకోని ధనలాభం',9:'శుభకార్యాలు, ధర్మకార్యాలు',10:'పనుల్లో చిన్న ఆటంకాలు',11:'లాభాలు, సౌఖ్యం',12:'సుఖ వస్తువుల కోసం ఖర్చులు'},
 ju:{1:'స్థాన చలనం, మనసుకు కొంత ఆలోచన; ఓర్పుతో సాగితే మేలు',2:'ధనలాభం, కుటుంబంలో శుభకార్యాలు',3:'పనుల్లో ఆటంకాలు, శ్రమ ఎక్కువ',4:'బంధువుల విషయంలో, ఇంటి విషయంలో ఆలోచన అవసరం',5:'సంతాన సౌఖ్యం, మంచి ఆలోచనలు, పెద్దల ఆశీస్సులు',6:'ఆరోగ్యం, ఋణ విషయాల్లో జాగ్రత్త',7:'వివాహాది శుభకార్యాలు, దాంపత్య సౌఖ్యం, భాగస్వామ్య లాభం',8:'శ్రమ, ఖర్చులు ఎక్కువ; ఓర్పు అవసరం',9:'భాగ్యవృద్ధి, ధర్మకార్యాలు, తీర్థయాత్రలు',10:'వృత్తిలో మార్పులు, శ్రమ',11:'లాభాలు, కోరికలు నెరవేరతాయి, గౌరవం',12:'శుభకార్యాల కోసం ఖర్చులు, ప్రయాణాలు'},
 sa:{1:'జన్మ శని (ఏలినాటి శని రెండో భాగం): శ్రమ ఎక్కువ, ఆరోగ్యం పట్ల శ్రద్ధ; నిదానంగా, ఓర్పుతో సాగితే మేలు',2:'ఏలినాటి శని చివరి భాగం: కుటుంబ, ధన విషయాల్లో జాగ్రత్త',3:'పనుల్లో విజయం, ధైర్యం, లాభాలు',4:'అర్ధాష్టమ శని: ఇంటి, వాహన విషయాల్లో, తల్లి ఆరోగ్యం పట్ల శ్రద్ధ',5:'సంతాన విషయంలో శ్రద్ధ, నిర్ణయాలు ఆలోచించి',6:'ఆరోగ్యం మెరుగు, ప్రత్యర్థులపై విజయం, ఋణ విముక్తి',7:'భాగస్వామ్య, దాంపత్య విషయాల్లో ఓర్పు; ప్రయాణాల్లో శ్రమ',8:'అష్టమ శని: ఆరోగ్యం, ప్రయాణాలు, ధన వ్యవహారాల్లో జాగ్రత్త; దైవ స్మరణ మేలు చేస్తుంది',9:'పనుల్లో ఆలస్యం, పెద్దల ఆరోగ్యం పట్ల శ్రద్ధ',10:'వృత్తిలో శ్రమ, బాధ్యతలు పెరుగుతాయి',11:'లాభాలు, స్థిరత్వం, పనులు నెరవేరతాయి',12:'ఏలినాటి శని మొదటి భాగం: ఖర్చులు, ప్రయాణాలు; అనవసర వ్యయాలు తగ్గించుకోండి'},
 ra:{1:'అయోమయం రాకుండా ఆలోచించి సాగండి',2:'మాట, ధన విషయాల్లో జాగ్రత్త',3:'ధైర్యం, కార్యసిద్ధి',4:'ఇంటి విషయాల్లో అశాంతి రాకుండా చూసుకోండి',5:'ఆలోచనల్లో తొందరపాటు వద్దు',6:'ప్రత్యర్థులపై విజయం, ఆరోగ్యం మెరుగు',7:'భాగస్వాములతో అపార్థాలు రాకుండా చూసుకోండి',8:'ఆరోగ్యం, ప్రయాణాల్లో జాగ్రత్త',9:'పెద్దల సలహా పాటించండి',10:'పనిలో ఒత్తిడి, నిర్ణయాలు జాగ్రత్తగా',11:'అనుకోని లాభాలు',12:'ఖర్చులు ఎక్కువ, విశ్రాంతి అవసరం'},
 ke:{1:'ఆరోగ్యం పట్ల శ్రద్ధ, ఆధ్యాత్మిక ఆసక్తి',2:'మాట జాగ్రత్త, కుటుంబంలో సర్దుబాటు',3:'ధైర్యం, పనుల్లో విజయం',4:'ఇంటి విషయాల్లో ఓర్పు',5:'పిల్లల విషయంలో శ్రద్ధ',6:'ఆటంకాలు తొలగుతాయి',7:'దాంపత్యంలో ఓర్పు',8:'ఆరోగ్యం, ప్రయాణాల్లో జాగ్రత్త',9:'ధర్మకార్యాల్లో ఆసక్తి, పనుల్లో ఆలస్యం',10:'పనుల్లో ఆటంకాలు, ఓర్పు అవసరం',11:'లాభాలు, కోరికలు నెరవేరతాయి',12:'ఖర్చులు, ఆధ్యాత్మిక యాత్రలు'}};
const GN={su:'రవి',ma:'కుజుడు',me:'బుధుడు',ve:'శుక్రుడు',ju:'గురువు',sa:'శని',ra:'రాహువు (స్పష్ట గతి)',ke:'కేతువు (స్పష్ట గతి)'};
const GOOD={su:[3,6,10,11],ma:[3,6,11],me:[2,4,6,8,10,11],ve:[1,2,3,4,5,8,9,11,12],ju:[2,5,7,9,11],sa:[3,6,11],ra:[3,6,11],ke:[3,6,11]};
const house=(g,r)=>((g-r+12)%12)+1;
const fd=(y,m,d)=>d+' '+MON[m-1];
const fdShort=(y,m,d)=>d+'.'+m+'.'+y;

/* ---------- కాలవ్యవధిలో గ్రహ రాశుల మార్పులు (రోజువారీ నమూనా, 12 రోజుల లోపు తిరిగొచ్చే కొలతలు కలిపి) ---------- */
function periods(key,days){/* days: [[y,m,d,x],...] */
 const raw=days.map(([y,m,d,x])=>({y,m,d,s:key==='su'?x.sun.r:sg(grahas((x.sr-UNIX0_MIN)*60000)[key])}));
 const out=[];for(const p of raw){const L=out[out.length-1];if(L&&L.s===p.s){L.e=p;L.n++;}else out.push({s:p.s,b:p,e:p,n:1});}
 if(key==='ra'||key==='ke'){/* స్పష్ట రాహువు సరిహద్దు దగ్గర ఊగిసలాట: 12 రోజుల లోపు ముక్కలు పక్కదానిలో కలపాలి */
  for(let i=1;i<out.length-1;i++)if(out[i].n<12&&out[i-1].s===out[i+1].s){out[i-1].e=out[i+1].e;out[i-1].n+=out[i].n+out[i+1].n;out.splice(i,2);i--;}}
 return out;}

/* ---------- కాలాల తయారీ ---------- */
function today(){const n=new Date(Date.now()+5.5*3600000);return[n.getUTCFullYear(),n.getUTCMonth()+1,n.getUTCDate()];}
function range(y,m,d,n){const a=[];for(let i=0;i<n;i++){const [Y,M,D]=addDays(y,m,d,i);a.push([Y,M,D,day(Y,M,D)]);}return a;}
function moonSegs(days){const seen=new Set(),a=[];for(const[, , ,x]of days)for(const s of x.R){const k=Math.round(s.start);if(!seen.has(k)){seen.add(k);a.push(s);}}return a.sort((p,q)=>p.start-q.start);}
function ashtamaText(days,r,withTime){const t8=(r+7)%12,first=days[0][3].sr,last=days[days.length-1][3].sr+1440;
 return moonSegs(days).filter(s=>s.idx===t8&&s.end>first&&s.start<last).map(s=>{const a=dOf(Math.max(s.start,first)),b=dOf(Math.min(s.end,last));
  if(!withTime)return a.d===b.d&&a.m===b.m?a.d+'':a.d+'–'+b.d+(a.m!==b.m?' ('+MON[a.m-1]+'–'+MON[b.m-1]+')':'');
  const va=VARA[new Date(Date.UTC(a.y,a.m-1,a.d)).getUTCDay()],vb=VARA[new Date(Date.UTC(b.y,b.m-1,b.d)).getUTCDay()];
  return (s.start>=first?va+' '+a.d+' '+clk(s.start)+' నుంచి ':va+' '+a.d+' నుంచి ')+(s.end<=last?vb+' '+b.d+' '+clk(s.end)+' వరకు':vb+' '+b.d+' వరకు');});}
function ugadiYear(y,m,d){/* ఉగాది తేదీలు పండుగల నిర్ణయ ఇంజన్ (NKN) నుంచే — క్యాలెండర్‌లో ఉన్నదే */
 const E=NKEngine,J=E.jdn(y,m,d),X=NKN.create(PL,{}),U=[...X.range(J-400,J-200),...X.range(J-200,J),...X.range(J+1,J+200),...X.range(J+200,J+400)].filter(f=>f.rule&&f.rule.id==='ugadi').map(f=>f.n).sort((p,q)=>p-q).filter((n,i,a)=>a.indexOf(n)===i);
 const b0=U.filter(n=>n<=J).pop(),e0=U.find(n=>n>J);const bo=E.fromJdn(b0),eo=E.fromJdn(e0-1),b=[bo.y,bo.m,bo.d],e=[eo.y,eo.m,eo.d],no=E.fromJdn(e0);
 return{samv:day(y,m,d).masa.samv,b,e,next:[no.y,no.m,no.d],days:range(...b,e0-b0)};}

/* ---------- ఫలాల కూర్పు ---------- */
const VCLS=v=>v==='అనుకూలం'?'g':v==='నిదానం'?'b':'m';
function build(kind){const [y,m,d]=today();const res={kind,items:[]};
 if(kind==='day'){const x=day(y,m,d),R=phalOfDay(x);res.title='నేటి రాశి ఫలాలు';res.span=fd(y,m,d)+' '+y+', '+x.varaName;
  res.items=R.map(o=>({r:o.r,v:o.v,lines:[o.t]}));return res;}
 if(kind==='week'){const wd=new Date(Date.UTC(y,m-1,d)).getUTCDay(),s=addDays(y,m,d,-wd),D=range(...s,7),PD=D.map(q=>phalOfDay(q[3]));
  const e=D[6];res.title='ఈ వారం రాశి ఫలాలు';res.span=fd(s[0],s[1],s[2])+' (ఆది) నుంచి '+fd(e[0],e[1],e[2])+' (శని) వరకు';
  const mid=posOfDay(D[3][3]);
  for(let r=0;r<12;r++){const v=PD.map(p=>p[r].v),g=D.filter((q,i)=>v[i]==='అనుకూలం').map(q=>VARA[new Date(Date.UTC(q[0],q[1]-1,q[2])).getUTCDay()]+' '+q[2]);
   const ga=g.length,nb=v.filter(z=>z==='నిదానం').length,V=ga>=4?'అనుకూలం':nb>=3?'నిదానం':'సామాన్యం',as=ashtamaText(D,r,true),L=[];
   L.push(ga?'అనుకూల దినాలు: '+g.join(', ')+'.':'ఈ వారం పనులు నిదానంగా, ఓర్పుతో సాగించండి.');
   if(as.length)L.push('చంద్రాష్టమం: '+as.join('; ')+'. ఈ వేళల్లో ముఖ్య నిర్ణయాలు, కొత్త పనులు వాయిదా వేయడం మేలు.');
   L.push('బుధుడు: '+PH.me[house(mid.me,r)]+'. శుక్రుడు: '+PH.ve[house(mid.ve,r)]+'.');
   res.items.push({r,v:V,lines:L});}
  return res;}
 if(kind==='month'){const n=new Date(Date.UTC(y,m,0)).getUTCDate(),D=range(y,m,1,n),PD=D.map(q=>phalOfDay(q[3]));
  res.title='ఈ నెల రాశి ఫలాలు';res.span=MON[m-1]+' '+y;
  const su=periods('su',D),ma=periods('ma',D),ve=periods('ve',D);
  const per=(ps,k,r)=>ps.length===1?PH[k][house(ps[0].s,r)]:ps.map((p,i)=>(i===0?p.e.d+' వరకు ':p.b.d+' నుంచి ')+PH[k][house(p.s,r)]).join('; ');
  for(let r=0;r<12;r++){const v=PD.map(p=>p[r].v),ga=v.filter(z=>z==='అనుకూలం').length,nb=v.filter(z=>z==='నిదానం').length;
   const sc=su.reduce((a,p)=>a+(GOOD.su.includes(house(p.s,r))?p.n:0),0)/n+ma.reduce((a,p)=>a+(GOOD.ma.includes(house(p.s,r))?p.n:0),0)/n*0.6+ga/n*1.5;
   const V=sc>=1.3?'అనుకూలం':sc<0.5&&nb>ga?'నిదానం':'సామాన్యం';
   const L=['రవి గోచారం: '+per(su,'su',r)+'.','కుజుడు: '+per(ma,'ma',r)+'.','శుక్రుడు: '+per(ve,'ve',r)+'.'];
   const as=ashtamaText(D,r,false);if(as.length)L.push('చంద్రాష్టమ దినాలు: '+as.join(', ')+' తేదీలు.');
   L.push('అనుకూల దినాలు ఈ నెలలో '+ga+'.');
   res.items.push({r,v:V,lines:L});}
  return res;}
 if(kind==='year'){const U=ugadiYear(y,m,d),D=U.days,n=D.length;res.title=U.samv+' నామ సంవత్సర రాశి ఫలాలు';
  res.span='ఉగాది '+fdShort(...U.b)+' నుంచి తర్వాతి ఉగాది '+fdShort(...U.next)+' వరకు';
  const pr={ju:periods('ju',D),sa:periods('sa',D),ra:periods('ra',D),ke:periods('ke',D)};
  const line=(k,r)=>{const ps=pr[k];if(ps.length===1)return GN[k]+': జన్మ రాశి నుంచి '+house(ps[0].s,r)+'వ స్థానం, సంవత్సరం అంతా. '+PH[k][house(ps[0].s,r)]+'.';
   return GN[k]+': '+ps.map(p=>fdShort(p.b.y,p.b.m,p.b.d)+' – '+fdShort(p.e.y,p.e.m,p.e.d)+' '+house(p.s,r)+'వ స్థానం ('+PH[k][house(p.s,r)]+')').join('; ')+'.';};
  for(let r=0;r<12;r++){const w=(k,good,wt)=>pr[k].reduce((a,p)=>a+(good.includes(house(p.s,r))?p.n:0),0)/n*wt;
   const bad=pr.sa.reduce((a,p)=>a+([12,1,2,4,8].includes(house(p.s,r))?p.n:0),0)/n;
   const sc=w('ju',GOOD.ju,2)+w('sa',GOOD.sa,2)+w('ra',GOOD.ra,0.7)+w('ke',GOOD.ke,0.7)-bad*1.2;
   const V=sc>=1.6?'అనుకూలం':sc<=0.2?'నిదానం':'సామాన్యం';
   res.items.push({r,v:V,lines:[line('ju',r),line('sa',r),line('ra',r),line('ke',r)]});}
  return res;}}

/* ---------- రాశి–నక్షత్ర పాదాలు ---------- */
function rasiNaks(r){const a=[];for(let q=r*9;q<r*9+9;q++){const k=Math.floor(q/4),p=q%4+1;const L=a[a.length-1];if(L&&L.k===k)L.p.push(p);else a.push({k,p:[p]});}
 return a.map(o=>NAK[o.k]+(o.p.length===4?'':' '+o.p.join(','))).join(', ');}

window.SSRasi={build,rasiNaks,RASI,NAK,phalOfDay,day,posOfDay,periods,range};
})();
