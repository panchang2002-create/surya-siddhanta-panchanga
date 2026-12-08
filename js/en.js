/* ముఖపుట English రూపం: స్థిర వాక్యాలకు అనువాదం, పంచాంగ విలువలకు (తిథి, నక్షత్ర పేర్లు, కాలాలు) రోమన్ లిపి.
   window.SS_EN = true అయితే English. ssEN(str) — పంచాంగ విలువను English లోకి; ssTr(str) — స్థిర వాక్యం. */
(function(G){
'use strict';
const D={
'☰ మెను':'☰ Menu','తెలుగు':'తెలుగు','ఓం':'Om',
'శ్రీ వేంకట పూర్ణానంద లక్ష్యానంద నాథాయ నమః':'Śrī Veṅkaṭa Pūrṇānanda Lakṣyānanda Nāthāya Namaḥ',
'మీ పేరుతో — పూర్తిగా ఉచితం':'In Your Name — Completely Free',
'పూర్తిగా ఉచితం · ఎలాంటి రుసుము లేదు':'Completely free · no charge at all',
'మీ పేరుతో పంచాంగం':'Panchangam in Your Name',
'ఉగాది నుంచి ఉగాది వరకు — నిత్య తిథి, వార, నక్షత్ర, యోగ, కరణాలు, 12 లగ్నాంత కాలాలు, నిత్య కుండలితో. మీ పేరో, మీ సంస్థ పేరో ముఖపుటపై.':'Ugadi to Ugadi — daily tithi, vara, nakshatra, yoga and karana, the 12 lagna end-times and a daily chart. Your name or your organisation’s name on the cover.',
'ఇప్పుడే తయారుచేసుకోండి':'Make it now',
'మీ పేరుతో గోడ క్యాలెండర్':'Wall Calendar in Your Name',
'పైన మీకు ఇష్టమైన దేవుడి ఫోటో (ఎంచుకోండి లేదా మీరే అప్‌లోడ్ చేయండి), మీ పేరు లేదా సంస్థ పేరు, చిరునామా, ఫోన్, మీ ఫోటో — జనవరి నుంచి డిసెంబర్ వరకు ఇంగ్లీషు తేదీలు, తెలుగు తిథులు, నక్షత్రాలు, వర్జ్యం, పండుగలు, రాహుకాల పట్టికతో. 11 × 17 అంగుళాల ప్రెస్ PDF.':'Your chosen deity picture on top (pick one or upload your own), your name or organisation, address, phone and photo — January to December with English dates, Telugu tithis, nakshatras, varjyam, festivals and Rahu Kalam. Print-ready 11 × 17 inch PDF.',
'క్యాలెండర్ తయారుచేసుకోండి':'Make the calendar',
'నమూనా: కింద ఫోటో స్థానంలో మీ ఫోటో, మీ పేరు వస్తాయి':'Sample: your photo and name appear in the bottom panel',
'పూజ్యశ్రీ అప్పాస్వామి వారు':'Pūjyaśrī Appāswāmy',
'— శ్రీ శివకోటి శ్రీ మహాలక్ష్మీ శ్రీపీఠం, అనంతపురం':'— Sri Sivakoti Sri Mahalakshmi Sripeetham, Anantapur',
'పూజ్యశ్రీ మధుర పాలశంకర శర్మ గారు':'Pūjyaśrī Madhura Palasankara Sarma',
'(రాజమహేంద్రవరం)':'(Rajamahendravaram)',
'శ్రీ దేవరభొట్ల సత్య సురవర్ధన శర్మ గారు':'Sri Devarabhotla Satya Suravardhana Sarma',
'(రావులపాలెం)':'(Ravulapalem)',
'బ్రహ్మశ్రీ బో. శ్రీ వేంకటేశ్వర శర్మ అవధాని సిద్ధాంతి గారు':'Brahmasri Bo. Sri Venkateswara Sarma Avadhani Siddhanti',
'(నల్లకుంట, హైదరాబాద్)':'(Nallakunta, Hyderabad)',
'బ్ర|| శ్రీ|| బట్టిప్రోలు తుకారాం శర్మ గారు':'Brahmasri Battiprolu Tukaram Sarma',
'శ్రీ తెన్నేటి శ్రీనివాస శర్మ గారు':'Sri Tenneti Srinivasa Sarma',
'తెలుగు ఆలయాల పద్ధతి':'Telugu temple method','దృక్ పద్ధతి':'Drik method',
'PDF డౌన్‌లోడ్':'Download PDF',
'ఉచిత జాతక చక్రం':'Free Horoscope Chart','జాతకం వేయండి':'Cast a horoscope',
'పుట్టిన తేదీ, సమయం, ఊరు ఇస్తే దృక్ పద్ధతి లేదా తెలుగు ఆలయాల పద్ధతిలో రాశి చక్రం, గ్రహ స్ఫుటాలు, జనన పంచాంగం, వింశోత్తరి దశలు — PDF గా సేవ్ చేసుకోవచ్చు.':'Give the date, time and place of birth to get the rasi chart, planetary longitudes, birth panchangam and Vimshottari dasas by the Drik or Telugu temple method — save it as a PDF.',
'గురువుల అనుగ్రహంతో ఆసక్తి ఉన్నవారికి ఉచితంగా బోధిస్తున్నాను.':'By the grace of my gurus, I teach all who are interested, free of charge.',
'శివ స్వామి జ్యోతిష పాఠాలు':'Siva Swamy Jyotisha Lessons',
'900 మందికి పైగా విద్యార్థులు నేర్చుకుంటున్న ముఖ్య సమూహం. ఒక్కో స్థాయిని దాటుకుంటూ ముందుకు సాగే క్రమ విధానంలో పాఠాలు.':'The main group, where more than 900 students are learning. Lessons follow a step-by-step system, moving up one level at a time.',
'WhatsApp సమూహంలో చేరండి':'Join the WhatsApp group',
'ఉచిత పంచాంగ గణిత తరగతులు':'Free Panchanga Ganita Classes',
'సిద్ధాంత నరకంఠీరవం ఆధారంగా పంచాంగ గణితం — దాదాపు 120 మంది నేర్చుకుంటున్నారు.':'Panchanga calculation based on Siddhanta Narakanteeravam — about 120 people are learning.',
'చేరడానికి సంప్రదించండి':'Contact to join',
'సాధనా స్థాయిలు':'Levels of Sadhana',
'గురువు గారి ఆదేశానుసారం — సాధన చేసేవారికే సంకల్పం; ప్రతి స్థాయిని దాటుకుంటూ ముందుకు.':'As directed by our Guru — for those who practise; moving forward level by level.',
'తామ్ర సమూహం':'Copper Team','రజత సమూహం':'Silver Team','స్వర్ణ సమూహం':'Golden Team','వజ్ర సమూహం':'Diamond Team',
'ఇప్పటివరకు అడిగిన అన్ని ప్రశ్నలకు సమాధానం ఇచ్చినవారు చేరేది.':'For those who have answered every question asked so far.',
'తామ్ర సమూహంలోనూ అదే అంకితభావంతో సమాధానాలు ఇస్తూ సాధన చేసినవారు.':'For those who kept answering and practising with the same dedication in the Copper Team.',
'రజత సమూహంలో కొనసాగించినవారు.':'For those who continued in the Silver Team.',
'ఇంకా మంచి ఆసక్తి చూపినవారు — మన ఉన్నత విలువలు కలిగిన సమూహం.':'For those who showed still deeper interest — our group with the highest values.',
'వజ్ర సమూహం (Diamond Team) కు చేరినవారికి ఈ అంశాల్లో ప్రావీణ్యత':'Those who reach the Diamond Team gain mastery in:',
'జాతకం చూసిన వెంటనే వారి దేహ సౌష్ఠవం, గుణగణాలు చెప్పడం':'Telling a person’s physique and nature at first look at the chart',
'వివాహం, సంతానం, ఇష్ట వివాహం':'Marriage, children and love marriage',
'శాపాలు, దోషాలు, వ్యాధులు చెప్పగలగడం':'Identifying curses, doshas and illnesses',
'సులభ పరిహారాలు':'Simple remedies',
'వివాహ జీవితంలో సమస్యలు చెప్పడం':'Reading problems in married life',
'పంచాంగం చూసి సరియైన ముహూర్త నిర్ణయం చేయడం':'Fixing the right muhurta from the panchangam',
'వంశ పారంపర్యంగా వస్తూ ఉన్న పితృ / బ్రాహ్మణ / స్త్రీ శాపాలను ప్రశ్న పద్ధతి ద్వారా చెప్పడం':'Finding hereditary pitru / brahmana / stri curses through prashna',
'పంచాంగ గణితం చేయగలగడం':'Calculating the panchangam',
'జ్యోతిష అవధానం అనే ప్రక్రియ ద్వారా జ్యోతిష ప్రాముఖ్యత అందరికీ తెలిసేలా చేయడం':'Making the value of jyotisha known to all through Jyotisha Avadhanam',
'కాబట్టి ఆసక్తి కలిగిన విద్యార్థులు ప్రతి ప్రశ్నకు సమాధానం ఇచ్చే ప్రయత్నం చేస్తారని భావిస్తున్నాము. సమాధానాలు ఇచ్చినవారికి వ్యక్తిగతంగా సమూహ లింక్ పంపి, ముఖ్య సూత్రాలను / సులభ సూత్రాలను తెలిపి సాధన చేయిస్తాము. ఇందులో ఎటువంటి దక్షిణలు, స్వార్థ చింతనలు ఉండవు — కేవలం దక్షిణగా మీకున్న 24 గంటల్లో కొంత సమయం సాధన కోసం స్వీకరించబడుతుంది.':'So we hope interested students will try to answer every question. Those who answer receive the group link personally, and we teach the key and simple principles and guide their practice. There is no fee and no self-interest in this — the only dakshina asked is some of your 24 hours, given to practice.',
'టీమ్‌లోకి తీసుకోవడానికి కూడా ఎటువంటి పక్షపాతం ఉండదు — సాధన చేసేవారే ఒక్కో లెవెల్ దాటుకుంటూ ముందుకు వస్తారు. ఆ గ్రూపులన్నీ మూసిన సమూహాలు, కాబట్టి అక్కడి సభ్యులే ఇతరులకు లింక్ పెట్టడం, add చేయడం సాధ్యపడదు.':'There is no favouritism in joining a team — only those who practise move up, level by level. All these are closed groups, so members cannot share the link or add others.',
'శివ శ్రీ జ్యౌతిష లక్ష్యామృతం':'Siva Sri Jyautisha Lakshyamrutam',
'సులభ జ్యోతిష పాఠాలు (Vol. 1) — ప్రశ్నావళితో సహా. పుస్తకం మొత్తం ఇక్కడే ఉచితంగా చదువుకోవచ్చు.':'Easy Jyotisha Lessons (Vol. 1) — with question sets. The whole book can be read here, free.',
'YouTube: సద్గురువాణి':'YouTube: Sadguruvani',
'© 2026 అత్తూలి శివకుమార్ శర్మ (శివస్వామి), మదనపల్లె':'© 2026 Attuli Sivakumar Sharma (Sivaswamy), Madanapalle',
'పంచాంగం':'Panchangam','కోసం ప్రత్యేకంగా':'specially for','గణితం: శివస్వామి, మదనపల్లె':'Calculation: Sivaswamy, Madanapalle',
'నేటి తిథి వైశిష్ట్యం':'Significance of Today’s Tithi',
'సంవత్సరం':'Year','మాసం · పక్షం':'Month · Paksha','ఆయనం · ఋతువు':'Ayana · Season','వారం':'Weekday','తిథి':'Tithi','నక్షత్రం':'Nakshatra','యోగం':'Yoga','కరణం':'Karana',
'సూర్యోదయం · అస్తమయం':'Sunrise · Sunset','రాహుకాలం':'Rahu Kalam','యమగండం':'Yamagandam','గుళిక కాలం':'Gulika Kalam','దుర్ముహూర్తం':'Durmuhurtam','వర్జ్యం':'Varjyam','అమృత కాలం':'Amrita Kalam',
'ఇప్పుడు రాహు, యమ, గుళిక, దుర్ముహూర్త, వర్జ్యాలు లేవు':'Now: no Rahu, Yama, Gulika, Durmuhurta or Varjyam',
'లేదు':'None','పితృదేవతలు':'the Pitru Devatas'
};
/* తెలుగు → రోమన్ లిపి (పేర్లకు) */
const V={'అ':'a','ఆ':'ā','ఇ':'i','ఈ':'ī','ఉ':'u','ఊ':'ū','ఋ':'ṛ','ౠ':'ṝ','ఎ':'e','ఏ':'ē','ఐ':'ai','ఒ':'o','ఓ':'ō','ఔ':'au'};
const M={'ా':'ā','ి':'i','ీ':'ī','ు':'u','ూ':'ū','ృ':'ṛ','ౄ':'ṝ','ె':'e','ే':'ē','ై':'ai','ొ':'o','ో':'ō','ౌ':'au'};
const C={'క':'k','ఖ':'kh','గ':'g','ఘ':'gh','ఙ':'ṅ','చ':'c','ఛ':'ch','జ':'j','ఝ':'jh','ఞ':'ñ','ట':'ṭ','ఠ':'ṭh','డ':'ḍ','ఢ':'ḍh','ణ':'ṇ','త':'t','థ':'th','ద':'d','ధ':'dh','న':'n','ప':'p','ఫ':'ph','బ':'b','భ':'bh','మ':'m','య':'y','ర':'r','ఱ':'r','ల':'l','ళ':'ḷ','వ':'v','శ':'ś','ష':'ṣ','స':'s','హ':'h'};
function rom(s){let o='';const a=[...s];for(let i=0;i<a.length;i++){const ch=a[i];
  if(C[ch]){o+=C[ch];const nx=a[i+1];if(nx==='్'){i++;}else if(M[nx]){o+=M[nx];i++;}else o+='a';}
  else if(V[ch])o+=V[ch];else if(ch==='ం'){const nx=a[i+1];o+=/[కఖగఘ]/.test(nx||'')?'ṅ':/[చఛజఝ]/.test(nx||'')?'ñ':/[టఠడఢ]/.test(nx||'')?'ṇ':/[తథదధన]/.test(nx||'')?'n':nx&&C[nx]?'ṁ':'m';}else if(ch==='ః')o+='ḥ';else if(ch==='ఁ')o+='n';else o+=ch;}
 return o.replace(/(^|[\s(·—–,-])([a-zāīūṛēōṭḍṇśṣḷñṅ])/g,(m,p,c)=>p+c.toUpperCase());}
/* పంచాంగ విలువ: సమయాలు, సాధారణ పదాలు, మిగిలినది రోమన్ */
const W=[['ఉ.శే.వ.','Varjyam remainder till'],['నామ సంవత్సరం','Nāma Saṁvatsara'],['వరకు','till'],['ఉపరి','then'],['పూర్తి','(whole day)'],['మాసం','Māsa'],['పక్షం','Pakṣa'],['ఋతువు','Ṛtu'],['లేదు','None'],['నేడు','Today'],['ఇప్పుడు','Now:'],['తిథి:','Tithi:'],['నక్షత్రం:','Nakshatra:'],['సూర్యోదయం','Sunrise'],['అస్తమయం','Sunset'],['రాహుకాలం','Rahu Kalam'],['యమగండం','Yamagandam'],['గుళిక కాలం','Gulika Kalam'],['దుర్ముహూర్తం','Durmuhurtam'],['వర్జ్యం','Varjyam'],['ఉచిత జాతక చక్రం, మీ పేరుతో సంవత్సర పంచాంగం — ఈ site లోనే','Free horoscope chart and yearly panchangam in your name — on this site'],['తెలుగు ఆలయాల పద్ధతి','Telugu temple method'],['దృక్ పద్ధతి','Drik method']];
function clock(s){return s.replace(/(రాతె|రా\.తె|ఉ|మ|సా|రా)\.?\s?(\d{1,2})\.(\d{2})/g,(m,p,h,mm)=>{const pm=(p==='మ'||p==='సా'||p==='రా'),dawn=/తె/.test(p);return h+'.'+mm+(pm?' pm':dawn?' am (before dawn)':' am');}).replace(/(\d{1,2}\.\d{2}(?: [ap]m)?) ల(?=$|[\s,])/g,'$1 onwards');}
function ssEN(s){if(!G.SS_EN||s==null)return s;s=String(s);if(D[s.trim()])return D[s.trim()];s=clock(s);for(const[a,b] of W)s=s.split(a).join(b);s=s.replace(/(\d{1,2}\.\d{2} (?:am|pm)(?: \(before dawn\))?) till/g,'till $1');return s.replace(/[ఀ-౿]+(?:\s[ఀ-౿]+)*/g,m=>rom(m));}
function ssTr(s){if(!G.SS_EN)return s;const k=String(s).trim();return D[k]||ssEN(s);}
G.ssEN=ssEN;G.ssTr=ssTr;G.ssDict=D;G.ssRom=rom;
/* పుట మొత్తం: స్థిర వాక్యాలు మార్చడం / వెనక్కి */
const ORIG=new WeakMap();
const SKIP='script,style,#np-out,#np-head,#np-now,#np-tithi,#tick,.mock,[data-en],textarea,input';
function walk(root,f){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const L=[];while(n=w.nextNode())L.push(n);L.forEach(f);}
G.ssApply=function(en){G.SS_EN=en;walk(document.body,n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return;
  if(en){const t=n.textContent,k=t.trim();if(!k||!/[ఀ-౿]/.test(k))return;const r=D[k]||(k.length<60?rom(k):null);if(r==null)return;ORIG.set(n,t);n.textContent=t.replace(k,r);}
  else if(ORIG.has(n)){n.textContent=ORIG.get(n);ORIG.delete(n);}});
 document.querySelectorAll('option').forEach(o=>{if(en){if(/[ఀ-౿]/.test(o.textContent)){o.dataset.te=o.textContent;o.textContent=D[o.textContent]||rom(o.textContent);}}else if(o.dataset.te){o.textContent=o.dataset.te;}});
 if(G.npRender)G.npRender();};
})(window);
