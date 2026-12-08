/* శివస్వామి నృసింహ తిథి చక్రం 3.0 – పండుగల నిర్ణయం, శ్రాద్ధ తిథి, అయనాంశ, దేశాంతరం
   14-11-2026: మొదటి వర్షన్ (sivaswami-website) నుండి 13 నియమాలు, 6 ఆచరణ ప్రత్యామ్నాయాలు చేర్చాం (డిఫాల్ట్‌గా ఆఫ్).
   నియమాలు: p = శాస్త్ర నియమ పుట సంఖ్య, DS = దశావతార జయంతుల నియమం, KP = ఆలయ ఆచరణ, TE = తెలుగు సంప్రదాయం */
(function(G){
'use strict';
const E=G.NKEngine, P=G.NKP;
// ఆరుద్రోత్సవ ప్రత్యేక నియమం — శ్లోక ప్రమాణం
const ARDRA_PRAMANA='ప్రత్యేక నియమం (వ్రతనిర్ణయ కల్పవల్లికి అదనం; పంచాంగకర్త నిర్ణయం 20-11-2026): ఆరుద్రోత్సవం (శివముక్కోటి) ధనుర్మాసంలో సూర్యోదయానికి ఆర్ద్ర నక్షత్రం ఉన్న రోజు. ఆ మాసంలో ఆర్ద్ర రెండుసార్లు వస్తే చివరిది (అంత్యర్క్షం) — పౌర్ణమి కలిసినా కలవకపోయినా నక్షత్రమే ప్రధానం.\nపర్వయుక్తమయుక్తం వా శివఋక్షప్రధానకం ।\nఏకమాసే ద్వినక్షత్రే అంత్యర్క్షే వ్రతమాచరేత్ ॥\nపూర్వర్క్షే పర్వసంయుక్తం అంత్యర్క్షే తిథివర్జితం ।\nఅంత్యర్క్షే దర్శనం కుర్యాత్ ఉత్తమంతు ప్రశస్యతే ॥\nపూర్వర్క్షే పూజనం కుర్యాత్ యజమానో వినశ్యతి ।\nఅంత్యర్క్షే పూజనం కృత్వా విశేషం శ్రుణు షణ్ముఖ ॥\nఏకమాసే ద్విపర్వే చ నక్షత్రే పర్వయుక్తకే ।\nఅంత్యర్క్షే వ్రతపూజాంచ ఉత్తమం పరికీర్తితం ॥\nపర్వహీనద్వయే ఋక్షే అంత్యే వ్రతమథాచరేత్ ।\nతిథిఋక్షే ద్వివారే చ ఋక్షప్రాధాన్యమేవ చ ॥';
const R=[
 {id:'ugadi',te:'ఉగాది (సంవత్సరాది)',type:'ugadi',p:73,cat:'f'},
 {id:'matsya',te:'శ్రీ మత్స్య జయంతి',m:0,t:2,k:'aparahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'rama-navami',te:'శ్రీరామ నవమి',m:0,t:8,k:'madhyahna',c3:'para',c4:'para',c56:'para',p:84,cat:'d'},
 {id:'akshaya',te:'అక్షయ తృతీయ',m:1,t:2,k:'yugma',v:'para',p:94,cat:'f'},
 {id:'shankara',te:'శ్రీ శంకర జయంతి',m:1,t:4,k:'sunrise',src:'TE',cat:'f'},
 {id:'ramanuja',te:'శ్రీ రామానుజ జయంతి',type:'solar-nakshatra',rasi:0,nak:5,startDay:true,src:'సౌరమానం',alt:{startDay:false,label:'ఆర్ద్ర సూర్యోదయానికి ఉన్న రోజు (తెలుగు ఆలయాల ఆచరణ)'},cat:'f'},
 {id:'parashurama',te:'శ్రీ పరశురామ జయంతి',m:1,t:2,k:'yugma',v:'para',whyText:'అక్షయ తృతీయ రోజే (క్యాలెండర్ నిర్ణయం, 06-12-2026)',alt:{k:'pradosha',c3:'para',c4:'para',c56:'more',label:'ప్రదోష వ్యాపిని తృతీయ (దశావతార జయంతి నియమం)'},src:'DS',cat:'d'},
 {id:'narasimha',te:'శ్రీ నృసింహ జయంతి',m:1,t:13,k:'pradosha',c3:'para',c4:'para',c56:'para',p:100,cat:'d'},
 {id:'kurma',te:'శ్రీ కూర్మ జయంతి',m:1,t:14,k:'sayahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'vaishakha-purnima',te:'వైశాఖ పూర్ణిమ',m:1,t:14,k:'sunrise',cat:'f'},
 {id:'hanuman',te:'శ్రీ హనుమజ్జయంతి',m:1,t:24,k:'sunrise',src:'TE',cat:'f'},
 {id:'dashapapahara',te:'దశపాపహర దశమి',m:2,t:9,k:'sunrise',cat:'f'},
 {id:'eruvaka',te:'ఏరువాక పూర్ణిమ',m:2,t:14,k:'sunrise',cat:'f'},
 {id:'skanda-panchami',te:'స్కంద పంచమి',m:3,t:4,k:'yugma',v:'purva',cat:'f'},
 {id:'kumara-shashthi',te:'కుమార షష్ఠి',m:3,t:5,k:'yugma',v:'para',cat:'f'},
 {id:'tholi-ekadashi',te:'తొలి ఏకాదశి (శయనైకాదశి)',m:3,t:10,k:'ekadashi',p:119,cat:'f'},
 {id:'vyasa',te:'గురు (వ్యాస) పూర్ణిమ',m:3,t:14,k:'udayaMin',min:96,p:122,cat:'f'},
 {id:'naga-chaturthi',te:'నాగ చతుర్థి',m:4,t:3,k:'madhyahna',c3:'purva',c4:'para',c56:'more',src:'వ్రతనిర్ణయ కల్పవల్లి — మధ్యాహ్న వ్యాపిని',alt:{k:'yugma',v:'para',label:'యుగ్మ వాక్యం — పరవిద్ధ చతుర్థి (పాత నియమం)'},cat:'f'},
 {id:'naga-panchami',te:'నాగ పంచమి / గరుడ పంచమి',m:4,t:4,k:'udayaMin',min:144,p:128,cat:'f'},
 {id:'kalki',te:'శ్రీ కల్కి జయంతి',m:4,t:5,k:'sayahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'varalakshmi',te:'వరలక్ష్మీ వ్రతం',type:'friday-before',m:4,t:14,alt:{strict:true,label:'పూర్ణిమకు ముందటి శుక్రవారం (తెలుగు ఆలయాల ఆచరణ)'},p:131,cat:'f'},
 {id:'shravana-purnima',te:'శ్రావణ పూర్ణిమ (ఉపాకర్మ)',m:4,t:14,k:'sunrise',cat:'f'},
 {id:'hayagriva',te:'శ్రీ హయగ్రీవ జయంతి',m:4,t:14,k:'yugma',v:'para',p:131,cat:'f'},
 {id:'krishna',te:'శ్రీ కృష్ణ జన్మాష్టమి',m:4,t:22,k:'nishitha',c3:'para',c4:'para',c56:'more',src:'DS',p:144,cat:'d'},
 {id:'polala',te:'పోలాల అమావాస్య',m:4,t:29,k:'yugma',v:'para',cat:'f'},
 {id:'varaha',te:'శ్రీ వరాహ జయంతి',m:5,t:2,k:'aparahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'vinayaka',te:'శ్రీ వినాయక చవితి',m:5,t:3,k:'madhyahna',c3:'purva',c4:'purva',c56:'purva',p:152,cat:'f'},
 {id:'rishi-panchami',te:'ఋషి పంచమి',m:5,t:4,k:'madhyahna',c3:'purva',c4:'para',c56:'more',cat:'f'},
 {id:'vamana',te:'శ్రీ వామన జయంతి',m:5,t:11,k:'madhyahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'ananta',te:'అనంత పద్మనాభ చతుర్దశి',m:5,t:13,k:'sunrise',p:165,cat:'f'},
 {id:'mahalaya-paksha',te:'మహాలయ పక్షం ప్రారంభం',m:5,t:15,k:'aparahna',c3:'purva',c4:'para',c56:'more',p:167,cat:'f'},
 {id:'mahalaya-amavasya',te:'మహాలయ అమావాస్య',m:5,t:29,k:'aparahna',c3:'more',c4:'purva',c56:'more',p:167,cat:'f'},
 {id:'navaratri',te:'దేవీ శరన్నవరాత్రులు ప్రారంభం',m:6,t:0,k:'sunrise',kshaya:'para',cat:'f'},
 {id:'saraswati',te:'సరస్వతీ పూజ (మూలా నక్షత్రం)',type:'lunar-nakshatra',m:6,nak:18,p:184,cat:'f'},
 {id:'durgashtami',te:'దుర్గాష్టమి (మహాష్టమి)',m:6,t:7,k:'trimuhurta',min:144,src:'ధర్మసింధు — పరదినం త్రిముహూర్త వ్యాప్తి లేకపోతే శుద్ధ పూర్వదినం',alt:{k:'yugma',v:'para',label:'యుగ్మ వాక్యం — పరవిద్ధ అష్టమి (పాత నియమం)'},p:185,cat:'f'},
 {id:'mahanavami',te:'మహా నవమి',m:6,t:8,k:'yugma',v:'purva',p:185,cat:'f'},
 {id:'vijaya-dashami',te:'విజయ దశమి',m:6,t:9,k:'vijaya',p:186,cat:'f'},
 {id:'buddha',te:'శ్రీ బుద్ధ జయంతి',m:6,t:9,k:'sayahna',c3:'para',c4:'purva',c56:'more',src:'DS',cat:'d'},
 {id:'naraka',te:'నరక చతుర్దశి',m:6,t:28,k:'chandrodayaDawn',c3:'purva',c4:'purva',c56:'purva',p:194,cat:'f'},
 {id:'deepavali',te:'దీపావళి అమావాస్య',m:6,t:29,k:'pradosha',c3:'para',c4:'purva',c56:'more',p:196,cat:'f'},
 {id:'kedara',te:'కేదారేశ్వర వ్రతం',m:6,t:29,k:'madhyahna',c3:'purva',c4:'para',c56:'more',alt:{k:'sunrise',label:'ఉదయ వ్యాపిని అమావాస్య (తెలుగు ఆలయాల ఆచరణ)'},p:198,cat:'f'},
 {id:'yama-dwitiya',te:'యమ ద్వితీయ (భగినీ హస్త భోజనం)',m:7,t:1,k:'aparahna',c3:'para',c4:'purva',c56:'more',cat:'f'},
 {id:'nagula-chavithi',te:'నాగుల చవితి',m:7,t:3,k:'madhyahna',c3:'purva',c4:'purva',c56:'purva',cat:'f'},
 {id:'kshirabdhi',te:'క్షీరాబ్ది ద్వాదశి',m:7,t:11,k:'pradosha',c3:'para',c4:'purva',c56:'more',alt:{k:'sunrise',label:'ఉదయ వ్యాపిని ద్వాదశి (తెలుగు ఆలయాల ఆచరణ)'},p:207,cat:'f'},
 {id:'karthika-purnima',te:'కార్తీక పూర్ణిమ (జ్వాలాతోరణం)',m:7,t:14,k:'yugma',v:'para',p:213,cat:'f'},
 {id:'karthika-somavaram',te:'కార్తీక సోమవారం',type:'weekday-in-month',m:7,wd:1,src:'KP',cat:'f'},
 {id:'subrahmanya',te:'సుబ్రహ్మణ్య (స్కంద) షష్ఠి',m:8,t:5,k:'udayaMin',min:144,p:220,cat:'f'},
 {id:'gita',te:'గీతా జయంతి',m:8,t:10,k:'ekadashi',cat:'f'},
 {id:'hanumat-vratam',te:'హనుమద్వ్రతం',m:8,t:12,k:'madhyahna',c3:'purva',c4:'para',c56:'more',p:224,cat:'f'},
 {id:'datta',te:'శ్రీ దత్తాత్రేయ జయంతి',m:8,t:13,k:'pradosha',c3:'para',c4:'para',c56:'para',alt:{t:14,k:'sunrise',label:'మార్గశిర పూర్ణిమ (తెలుగు ఆలయాల ఆచరణ)'},p:225,cat:'f'},
 {id:'dhanurmasa',te:'ధనుర్మాసం ప్రారంభం',type:'sankranti',rasi:8,src:'సౌరమానం',cat:'f'},
 {id:'vaikuntha',te:'వైకుంఠ (ముక్కోటి) ఏకాదశి',type:'solar-tithi',rasi:8,t:10,src:'సౌరమానం',cat:'f'},
 {id:'bhogi',te:'భోగి',type:'sankranti',rasi:9,shift:-1,cat:'f'},
 {id:'makara',te:'మకర సంక్రాంతి',type:'sankranti',rasi:9,p:61,cat:'f'},
 {id:'kanuma',te:'కనుమ',type:'sankranti',rasi:9,shift:1,cat:'f'},
 {id:'mukkanuma',te:'ముక్కనుమ',type:'sankranti',rasi:9,shift:2,src:'KP',cat:'f'},
 {id:'vasanta-panchami',te:'శ్రీ పంచమి (వసంత పంచమి)',m:10,t:4,k:'yugma',v:'purva',cat:'f'},
 {id:'ratha-saptami',te:'రథ సప్తమి',m:10,t:6,k:'sunrise',p:233,cat:'f'},
 {id:'bhishmashtami',te:'భీష్మాష్టమి',m:10,t:7,k:'madhyahna',c3:'para',c4:'purva',c56:'more',cat:'f'},
 {id:'madhva-navami',te:'మధ్వ నవమి',m:10,t:8,k:'sunrise',src:'KP',cat:'f'},
 {id:'maha-shivaratri',te:'మహా శివరాత్రి',m:10,t:28,k:'nishitha',c3:'para',c4:'para',c56:'more',p:240,cat:'f'},
 {id:'kamadahanam',te:'కామదహనం',m:11,t:13,k:'pradosha',c3:'para',c4:'purva',c56:'more',cat:'f'},
 {id:'holika',te:'హోలికా పూర్ణిమ',m:11,t:14,k:'pradosha',c3:'para',c4:'purva',c56:'more',cat:'f'},
 {id:'mesha-sankranti',te:'మేష సంక్రాంతి (సౌరమాన సంవత్సరాది)',type:'sankranti',rasi:0,p:61,cat:'f'},
 // ---- మొదటి వర్షన్ నుండి చేర్చినవి (14-11-2026)
 {id:'ardrotsavam',te:'ఆరుద్రోత్సవము',type:'solar-nakshatra',rasi:8,nak:5,last:true,src:'PN',pramana:ARDRA_PRAMANA,cat:'f'}, // ధనుర్మాసంలో అంత్య ఆర్ద్ర (ప్రత్యేక నియమం 20-11-2026)
 {id:'new-year',te:'ఆంగ్ల సంవత్సరాది',type:'fixed',md:[1,1],cat:'n'},
 {id:'republic-day',te:'గణతంత్ర దినోత్సవం',type:'fixed',md:[1,26],cat:'n'},
 {id:'yoga-day',te:'అంతర్జాతీయ యోగా దినోత్సవం',type:'fixed',md:[6,21],cat:'n'},
 {id:'independence-day',te:'భారత స్వాతంత్య్ర దినోత్సవం',type:'fixed',md:[8,15],cat:'n'},
 // ---- ప్రతి నెల
 {id:'ekadashi',te:'ఏకాదశి',type:'monthly2',t:10,k:'ekadashi',cat:'e'},
 {id:'pradosha',te:'ప్రదోష వ్రతం',type:'monthly2',t:12,k:'pradosha',c3:'para',c4:'purva',c56:'more',cat:'p'},
 {id:'masa-shivaratri',te:'మాస శివరాత్రి',type:'monthly',t:28,k:'pradosha',c3:'purva',c4:'purva',c56:'more',cat:'s',skipM:10}, // మాస శివరాత్రి: ప్రదోష వ్యాపిని (మహాశివరాత్రి మాత్రం నిశీథ)
 {id:'sankashti',te:'సంకటహర చతుర్థి',type:'monthly',t:18,k:'moonrise',c3:'purva',c4:'para',c56:'more',src:'KP',cat:'g'},
 {id:'pournami',te:'పూర్ణిమ',type:'monthly',t:14,k:'monthlyPurnima',src:'KP',cat:'u'},
 {id:'amavasya',te:'అమావాస్య',type:'monthly',t:29,k:'sunrise',src:'KP',cat:'a'}
];
const EKA=[['కామద','వరూధిని'],['మోహిని','అపర'],['నిర్జల','యోగిని'],['శయన (తొలి)','కామిక'],['పుత్రద','అజ'],['పరివర్తన','ఇందిర'],['పాశాంకుశ','రమా'],['ప్రబోధిని','ఉత్పన్న'],['మోక్షద','సఫల'],['పుత్రద','షట్తిల'],['జయ (భీష్మ)','విజయ'],['ఆమలకి','పాపమోచని']];
const DASH=['matsya','kurma','varaha','narasimha','vamana','parashurama','rama-navami','krishna','buddha','kalki'];
const KL={madhyahna:'మధ్యాహ్న',aparahna:'అపరాహ్ణ',sayahna:'సాయాహ్న',pradosha:'ప్రదోష',nishitha:'అర్ధరాత్ర (నిశీథ)',chandrodayaDawn:'అరుణోదయ',moonrise:'చంద్రోదయ'};
const SRC={DS:'శాస్త్ర నియమం',KP:'ఆచరణ నియమం',TE:'తెలుగు సంప్రదాయం',PN:'ప్రత్యేక నియమం (శ్లోక ప్రమాణం)'};

/* ---------- అయనాంశ (శుద్ధ సూర్యసిద్ధాంతం) ---------- */
function ayanamsha(abs){return E.ayanSS(abs/1440-0.5);} // abs = UTC నిమిషాలు (J*1440+min)
function ayanGati(abs){return E.ayanRate(abs/1440-0.5);} // ″ / సంవత్సరం
function dms(d){const s=Math.round(Math.abs(d)*3600),D=Math.floor(s/3600),M=Math.floor(s%3600/60),S=s%60;return D+'° '+P.pad(M)+'′ '+P.pad(S)+'″';}

/* ---------- దేశాంతరం (సూర్యసిద్ధాంత స్ఫుట పరిధి) ---------- */
function deshantara(place,J){
 const dl=place.lon-75.77, cosl=Math.cos(place.lat*Math.PI/180);
 const paridhi=5059.64*cosl, yoj=paridhi*dl/360, gh=dl/6, min=dl*4;
 const p=E.calc((J??E.jdn(2026,1,1))-E.EPOCH);
 return {dl,paridhi,yoj,gh,min,sun:p.sg*dl/360,moon:p.mg*dl/360,istCorr:(place.lon-82.5)*4,eot:E.eot(J??E.jdn(2026,1,1))};
}

/* ---------- నిర్ణయ ఇంజిన్ ---------- */
function create(place,choices){
 choices=choices||{};
 P.prep(place);
 const SR=new Map();
 const sunT=n=>{if(!SR.has(n))SR.set(n,P.sunTimes(n,place));return SR.get(n);};
 const S=n=>sunT(n).rise, Es=n=>sunT(n).set;
 const ov=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c));
 const dayOf=abs=>{let n=Math.floor(place.L(abs)/1440);while(abs<S(n))n--;while(abs>=S(n+1))n++;return n;};
 const wd=n=>E.fmod(n+1,7);
 function win(n,k){const s=S(n),e=Es(n),dl=e-s,ns=S(n+1),night=ns-e;
  switch(k){case'sunrise':return[s,s+1e-6];case'madhyahna':return[s+2*dl/5,s+3*dl/5];case'aparahna':return[s+3*dl/5,s+4*dl/5];
   case'sayahna':return[s+4*dl/5,e];case'pradosha':return[e,e+3*night/15];case'nishitha':return[e+7*night/15,e+8*night/15];
   case'chandrodayaDawn':return[s-96,s];}}
 // కాల శ్రేణి
 let ctxR=null;
 function load(n0,n1){
  if(ctxR&&ctxR.n0<=n0&&ctxR.n1>=n1)return ctxR;
  const a=n0-3,len=n1-n0+8,{S:rows,E:EV}=((G.SS_GANITA==='drik'&&G.NKDrik)?G.NKDrik:E).allEvents(a,len,place);
  const line=(ev)=>{const o=[];for(let i=1;i<ev.length;i++)o.push({index:ev[i].idx,a:ev[i-1].t,b:ev[i].t});return o;};
  const T=line(EV.T),N=line(EV.N);
  const am=EV.T.filter(e=>e.idx===29),sk=EV.S.map(e=>({rasi:E.fmod(e.idx+1,12),abs:e.t}));
  // మాస వర్గీకరణ (క్షయ చక్రం: సంసర్పం కర్మలకు యోగ్యం – ధర్మసింధు) – panchang.js తో ఒకే నియమం; index = కర్మ మాసం
  const months=P.monthsFrom(EV).map(m=>({start:m.start,end:m.end,index:m.kidx,adhika:m.adhika,samsarpa:m.samsarpa,kshaya:m.kshaya,postKshaya:m.postKshaya}));
  ctxR={n0,n1,rows,EV,T,N,sk,months};return ctxR;
 }
 const monthAt=(C,abs)=>C.months.find(m=>m.start<=abs&&abs<m.end)||null;
 const sunRasiAt=(C,abs)=>{let r=null;for(const c of C.sk){if(c.abs<=abs)r=c.rasi;else break;}return r;};
 const tname=i=>(i<15?'శుక్ల ':i===29?'':'బహుళ ')+P.name('T',i);

 function decide(C,inst,r){
  const n0=dayOf(inst.a),n1=dayOf(inst.b-1e-6),days=[];for(let n=n0;n<=n1;n++)days.push(n);
  const at=n=>inst.a<=S(n)&&S(n)+24<=inst.b;
  const k=r.k;
  if(k==='sunrise1'){const sr=days.filter(at);return{n:sr[0]??n0,why:sr.length>1?'రెండు సూర్యోదయాలు — మొదటి రోజు':'సూర్యోదయ వ్యాపిని'};}
  if(k==='sunrise'||k==='ekadashi'){const sr=days.filter(at);
   if(!sr.length)return r.kshaya==='para'?{n:n0+1,why:'క్షయ తిథి — పూర్వ తిథి విద్ధ వర్జ్యం, పరదినం'}:{n:n0,why:'క్షయ తిథి — సూర్యోదయం లేదు; తిథి ఉన్న రోజు'};
   if(sr.length===1)return{n:sr[0],why:'సూర్యోదయ వ్యాపిని'};
   if(k==='ekadashi'){const dw=C.T.find(x=>x.index===E.fmod(inst.index+1,30)&&Math.abs(x.a-inst.b)<1);
    if(dw&&dw.b>S(sr.at(-1)+1))return{n:sr.at(-1),why:'శుద్ధ ఏకాదశి, ఉభయాధిక్యం (ఏకాదశి, ద్వాదశి రెండూ వృద్ధి) — పరదినం (సర్వేషాం)'};
    return{n:sr[0],why:'రెండు సూర్యోదయాలు, ద్వాదశి క్షయం — స్మార్త నియమం: మొదటి రోజు'};}
   return{n:sr[1],why:'రెండు సూర్యోదయాలు — పరదినం'};}
  if(k==='trimuhurta'){const sr=days.filter(at);
   if(!sr.length)return{n:n0,why:'క్షయ తిథి — ఉన్న రోజు'};
   if(sr.length===1)return{n:sr[0],why:'సూర్యోదయ వ్యాపిని'};
   const q=sr.at(-1);if(inst.b-S(q)>=r.min)return{n:q,why:'పరదినం త్రిముహూర్త వ్యాపిని — పరదినం'};
   return{n:sr.at(-2),why:'పరదినం త్రిముహూర్తం లేదు — సూర్యోదయ వ్యాపిని శుద్ధ పూర్వదినం'};}
  if(k==='udayaMin'){const para=days.filter(at).at(-1);
   if(para!=null&&inst.b-S(para)>=r.min)return{n:para,why:`పరదినం సూర్యోదయం తరువాత ${r.min/24} ఘడియలకు పైగా ఉంది`};
   const first=days.filter(n=>S(n+1)>inst.a)[0];return{n:para!=null&&para!==first?first:(para??first),why:`పరదినం ${r.min/24} ఘడియలు లేదు — పూర్వదినం`};}
  if(k==='yugma'){const sr=days.filter(at);
   if(r.v==='para')return sr.length?{n:sr.at(-1),why:'పరవిద్ధ (తరువాతి తిథితో కూడినది) — యుగ్మ వాక్యం'}:{n:n0,why:'క్షయ తిథి — ఉన్న రోజు'};
   const st=days.find(n=>ov(inst.a,inst.b,S(n),Es(n))>0)??n0;return{n:st,why:at(st)?'సూర్యోదయ వ్యాపిని':'పూర్వవిద్ధ (ముందరి తిథితో కూడినది) — యుగ్మ వాక్యం'};}
  if(k==='vijaya'){const apa=days.filter(n=>{const[a,b]=win(n,'aparahna');return ov(inst.a,inst.b,a,b)>0;}),sr=days.filter(at);
   const shr=(a,b)=>C.N.some(x=>x.index===21&&ov(x.a,x.b,a,b)>0);const p=apa[0],q=sr.at(-1);
   if(p!=null&&q!=null&&q>p&&!shr(...win(p,'aparahna'))&&shr(S(q),Math.min(inst.b,S(q)+1440)))return{n:q,why:'పూర్వదిన అపరాహ్ణంలో శ్రవణం లేదు; పరదినం ఉదయ దశమి శ్రవణంతో — పరదినం'};
   if(apa.length)return{n:p,why:apa.length>1?'రెండు రోజులు అపరాహ్ణ వ్యాప్తి — పూర్వదినం':'అపరాహ్ణ వ్యాపిని'};
   return{n:q??n0,why:'అపరాహ్ణ వ్యాప్తి లేదు — ఉదయ వ్యాపిని'};}
  if(k==='monthlyPurnima'){const sr=days.filter(at);return sr.length?{n:sr.at(-1),why:sr.length>1?'రెండు సూర్యోదయాలకు పూర్ణిమ — పరదినం':'సూర్యోదయ వ్యాపిని'}:{n:n0,why:'క్షయ పూర్ణిమ — ఉన్న రోజు'};}
  const fm=C.T.filter(x=>x.index===14).map(x=>x.b);
  const mr=n=>{const e=Es(n),f=fm.filter(x=>x<=e).at(-1)??e;const t=e+50*(e-f)/1440;return[t,t+10];};
  const share=n=>{const[a,b]=k==='moonrise'?mr(n):win(n,k);return{n,ov:ov(inst.a,inst.b,a,b),full:inst.a<=a&&inst.b>=b,len:b-a};};
  const touched=days.map(share).filter(x=>x.len>0&&x.ov>0);
  const pick=(how,c,lab)=>{if(how==='purva')return{n:c[0].n,why:lab+' — పూర్వదినం'};if(how==='para')return{n:c.at(-1).n,why:lab+' — పరదినం'};
   const[p,q]=[c[0],c.at(-1)];if(Math.abs(p.ov-q.ov)<0.5){const sh=inst.b-inst.a<1440*0.98;return{n:sh?p.n:q.n,why:lab+(sh?' సమానం, క్షయగామిని — పూర్వదినం':' సమానం, వృద్ధిగామిని — పరదినం')};}
   return{n:(p.ov>q.ov?p:q).n,why:lab+' — ఎక్కువ వ్యాప్తి ఉన్న రోజు'};};
  if(touched.length===1)return{n:touched[0].n,why:`${KL[k]} వ్యాపిని ${touched[0].n===days[0]?'పూర్వదినం':'పరదినం'} మాత్రమే`};
  if(touched.length>=2){const b=touched.slice(-2);return b.every(x=>x.full)?pick(r.c3,b,`రెండు రోజులు ${KL[k]} వ్యాప్తి`):pick(r.c56,b,`రెండు రోజులు పాక్షిక ${KL[k]} వ్యాప్తి`);}
  const cand=days.length>1?days.slice(0,2).map(n=>({n,ov:0})):[{n:days[0],ov:0}];
  return pick(r.c4==='more'?'para':r.c4,cand,`రెండు రోజులు ${KL[k]} వ్యాప్తి లేదు`);
 }
 function sankDay(c){const n=dayOf(c.abs),e=Es(n);
  if(c.abs<e)return{n,why:'పగటి సంక్రమణం'};
  if(c.rasi===9)return c.abs<=e+72?{n,why:'సాయం సంధ్యలో సంక్రమణం — అదే రోజు'}:{n:n+1,why:'రాత్రి సంక్రమణం — పరదినం పుణ్యకాలం'};
  if(c.rasi===3)return{n,why:'కర్కాటక సంక్రమణం రాత్రి — పూర్వదినం'};
  const mid=(e+S(n+1))/2;return c.abs<mid?{n,why:'అర్ధరాత్రికి ముందు — పూర్వదినం'}:{n:n+1,why:'అర్ధరాత్రి తరువాత — పరదినం'};}
 function ugadi(C,y){const ch=C.months.find(m=>m.index===0&&!m.adhika&&P.dateOf(place.L(m.end)).y===y);if(!ch)return null;
  const inst=C.T.find(x=>x.index===0&&x.a>=ch.start-1&&x.a<ch.end);const n0=dayOf(inst.a);
  for(let n=n0;n<=dayOf(inst.b-1e-6);n++)if(inst.a<=S(n)&&S(n)+24<=inst.b)return n;return n0;}
 const YC=new Map();
 function year(y){ // y = ఉగాది పడే ఆంగ్ల సంవత్సరం
  if(YC.has(y))return YC.get(y);
  const g0=E.jdn(y,1,1),C=load(g0-20,g0+800);
  const u0=ugadi(C,y),u1=ugadi(C,y+1);const out=[];
  const push=(n,r,x={})=>{if(n>=u0&&n<u1){const b=r.base||r;out.push(Object.assign({n,rule:b},x,r.base?{why:(x.why||'')+' · ఆచరణ ఎంపిక: '+r.label}:{}));}};
  for(const r0 of R){
   const r=choices[r0.id]==='alt'&&r0.alt?Object.assign({},r0,r0.alt,{base:r0}):r0;
   if(r.type==='ugadi'){push(u0,r,{why:'చైత్ర శుక్ల పాడ్యమి (సూర్యోదయం)'});continue;}
   if(r.type==='fixed'){const ys=P.dateOf(place.L(S(u0))).y;for(let gy=ys;gy<=ys+1;gy++)push(E.jdn(gy,r.md[0],r.md[1]),r,{why:'స్థిర ఆంగ్ల తేదీ'});continue;}
   if(r.type==='sankranti'){for(const c of C.sk)if(c.rasi===r.rasi){const d=sankDay(c);push(d.n+(r.shift||0),r,{why:d.why,ingress:c.abs});}continue;}
   if(r.type==='solar-tithi'||r.type==='solar-nakshatra'){const L=r.type==='solar-tithi'?C.T.filter(x=>x.index===r.t):C.N.filter(x=>x.index===r.nak);const ds=[];
    for(const inst of L){const n=dayOf(inst.a),sr=[n,n+1].filter(m=>inst.a<=S(m)&&S(m)<inst.b)[0];const d=r.startDay&&inst.a<Es(n)?n:(sr??n);
     if(sunRasiAt(C,S(d))===r.rasi)ds.push(d);}
    ds.forEach((d,i)=>{if(r.last&&ds[i+1]-d<32)return;push(d,r,{why:`సూర్యుడు ${P.N.rashi[r.rasi]} రాశిలో ఉండగా ${r.type==='solar-tithi'?'తిథి':'నక్షత్రం'} సూర్యోదయానికి${r.last?' (ఒకే మాసంలో రెండు వస్తే చివరిది — అంత్యర్క్షం)':''}`});});continue;}
   if(r.type==='lunar-nakshatra'){for(const inst of C.N.filter(x=>x.index===r.nak)){const m=monthAt(C,(inst.a+inst.b)/2);if(!m||m.adhika||m.index!==r.m)continue;
     const ti=C.T.find(x=>x.a<=inst.a&&inst.a<x.b);if(!ti||(!r.anyPaksha&&ti.index>14))continue;const d=[dayOf(inst.a),dayOf(inst.a)+1].find(n=>inst.a<=S(n)&&S(n)<inst.b)??dayOf(inst.a);
     push(d+(r.shift||0),r,{why:r.shift?`${P.N.masa[r.m]} మాసంలో ${r.whyText||'నక్షత్ర దినం'} నుండి ${-r.shift} రోజులు ముందు`:`${P.N.masa[r.m]} మాసంలో నక్షత్రం సూర్యోదయానికి`});}continue;}
   if(r.type==='weekday-in-month'){for(let n=u0;n<u1;n++){const m=monthAt(C,S(n));if(m&&!m.adhika&&m.index===r.m&&wd(n)===r.wd)push(n,r,{why:`${P.N.masa[r.m]} మాసంలో సోమవారం`});}continue;}
   const ts=r.type==='monthly2'?[r.t,r.t+15]:[r.t];
   for(const inst of C.T.filter(x=>ts.includes(x.index))){const m=monthAt(C,(inst.a+inst.b)/2);if(!m)continue;
    if(r.type!=='monthly'&&r.type!=='monthly2'){if((m.adhika&&!r.adhikaToo)||m.index!==r.m)continue;}
    if(r.skipM!=null&&!m.adhika&&m.index===r.skipM)continue;
    if(r.type==='friday-before'){const pd=decide(C,inst,{k:'sunrise'}).n;let n=r.strict?pd-1:pd;while(wd(n)!==5)n--;push(n,r,{why:n===pd?'పూర్ణిమ శుక్రవారం':'శ్రావణ పూర్ణిమకు ముందటి శుక్రవారం'});continue;}
    const d=decide(C,inst,r);let te=null;
    if(r.id==='ekadashi'){const sh=inst.index<15?0:1;te=(m.adhika?(sh?'పరమ':'పద్మిని'):EKA[m.index][sh])+' ఏకాదశి';}
    push(d.n,r,{why:d.why,inst,month:m,te});
   }
  }
  out.sort((p,q)=>p.n-q.n||R.indexOf(p.rule)-R.indexOf(q.rule));
  for(const o of out){o.month=o.month||monthAt(C,Es(o.n)-1);o.te=o.te||o.rule.te;o.cat=o.rule.cat;o.src=o.rule.p?'శాస్త్ర నియమం':(SRC[o.rule.src]||o.rule.src||'');if(o.rule.pramana)o.pramana=o.rule.pramana;
   if(o.inst){o.tithi=tname(o.inst.index);o.tEnd=o.inst.b;}}
  const res={y,u0,u1,events:out,C};YC.set(y,res);return res;
 }
 function range(n0,n1){ // స్థానిక తేదీల శ్రేణిలో పండుగలు
  const g=P.dateOf(n0*1440).y,ev=[];
  for(const y of [g-1,g,g+1]){let Y;try{Y=year(y);}catch(e){continue;}if(!Y.u0)continue;for(const e of Y.events)if(e.n>=n0&&e.n<=n1&&!ev.some(x=>x.n===e.n&&x.rule.id===e.rule.id&&x.te===e.te))ev.push(e);}
  return ev.sort((a,b)=>a.n-b.n);
 }
 function ugadiOf(y){const Y=year(y);return Y.u0;}
 /* శ్రాద్ధ తిథి: మరణ క్షణం తిథి, మాసం → ఇచ్చిన తెలుగు సంవత్సరంలో అపరాహ్ణ వ్యాపిని రోజు */
 function shraddha(deathAbs,ty){
  const dn=dayOf(deathAbs),C0=load(dn-40,dn+40);
  const ti=C0.T.find(x=>x.a<=deathAbs&&deathAbs<x.b),m=monthAt(C0,deathAbs);
  if(!ti||!m)return null;
  const Y=year(ty);const C=Y.C;const r={k:'aparahna',c3:'more',c4:'purva',c56:'more'};
  const cands=C.T.filter(x=>x.index===ti.index).map(x=>({x,m:monthAt(C,(x.a+x.b)/2)})).filter(o=>o.m&&o.m.index===m.index&&dayOf(o.x.a)>=Y.u0-2&&dayOf(o.x.a)<Y.u1);
  let pickc=cands.find(o=>!o.m.adhika)||cands[0];
  const res={tithi:ti.index,tithiName:tname(ti.index),masa:m.index,adhikaDeath:m.adhika,
   hasAdhika:cands.some(o=>o.m.adhika)};
  if(!pickc)return res;
  const d=decide(C,pickc.x,r);const[a,b]=win(d.n,'aparahna');
  Object.assign(res,{n:d.n,why:d.why,apa:[a,b],inst:pickc.x});
  return res;
 }
 return {year,range,ugadiOf,shraddha,dayOf,S,Es,load,monthAt,place};
}
G.NKN={create,ayanamsha,ayanGati,dms,deshantara,DASH,ALTS:R.filter(r=>r.alt).map(r=>({id:r.id,te:r.te,label:r.alt.label}))};
})(typeof window!=='undefined'?window:globalThis);
