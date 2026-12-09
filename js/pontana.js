/* జాతక పొంతన — గణన యంత్రం (Lahiri, true positions, mean nodes)
   App powered by sivaswamy.mpl */
(function (root) {
'use strict';
const A = (typeof Astronomy !== 'undefined') ? Astronomy : require('astronomy-engine');
const D2R = Math.PI / 180;
const norm = x => { x %= 360; return x < 0 ? x + 360 : x; };

// ---------- పేర్లు ----------
const RASHI = ['మేషం','వృషభం','మిథునం','కర్కాటకం','సింహం','కన్య','తుల','వృశ్చికం','ధనుస్సు','మకరం','కుంభం','మీనం'];
const NAK = ['అశ్విని','భరణి','కృత్తిక','రోహిణి','మృగశిర','ఆర్ద్ర','పునర్వసు','పుష్యమి','ఆశ్లేష','మఘ','పుబ్బ','ఉత్తర','హస్త','చిత్త','స్వాతి','విశాఖ','అనూరాధ','జ్యేష్ఠ','మూల','పూర్వాషాఢ','ఉత్తరాషాఢ','శ్రవణం','ధనిష్ఠ','శతభిషం','పూర్వాభాద్ర','ఉత్తరాభాద్ర','రేవతి'];
const GRAHA = ['రవి','చంద్ర','కుజ','బుధ','గురు','శుక్ర','శని','రాహు','కేతు'];
const GRAHA_S = ['ర','చం','కు','బు','గు','శు','శ','రా','కే'];
const SU=0,MO=1,MA=2,ME=3,JU=4,VE=5,SA=6,RA=7,KE=8;
const LORD = [MA,VE,ME,MO,SU,ME,VE,MA,JU,SA,SA,JU];

// నైసర్గిక మైత్రి: 1 మిత్ర, 0 సమ, -1 శత్రు
const FR = [
 /*SU*/[ 9, 1, 1, 0, 1,-1,-1],
 /*MO*/[ 1, 9, 0, 1, 0, 0, 0],
 /*MA*/[ 1, 1, 9,-1, 1, 0, 0],
 /*ME*/[ 1,-1, 0, 9, 0, 1, 0],
 /*JU*/[ 1, 1, 1,-1, 9,-1, 0],
 /*VE*/[-1,-1, 0, 1, 0, 9, 1],
 /*SA*/[-1,-1,-1, 1, 0, 1, 9]];
const rel = (a, b) => a === b ? 2 : FR[a][b];

const EXALT = [[0,10],[1,3],[9,28],[5,15],[3,5],[11,27],[6,20]];
const OWN = [[4],[3],[0,7],[2,5],[8,11],[1,6],[9,10]];
const MOOLA = [[4,0,20],[1,3,30],[0,0,12],[5,15,20],[8,0,10],[6,0,15],[10,0,20]];

// ---------- ఖగోళ గణన ----------
function precLon(T){ return (5029.0966*T + 1.11113*T*T - 0.000006*T*T*T)/3600; }
const T_LAHIRI = (2435553.5 - 2451545.0)/36525;
function ayanamsa(t){ return 23.245524743 + precLon(t.tt/36525) - precLon(T_LAHIRI); }

function tropLon(i, t){
  if (i === SU) return A.SunPosition(t).elon;
  if (i === MO) return A.EclipticGeoMoon(t).lon;
  const name = ['','','Mars','Mercury','Jupiter','Venus','Saturn'][i];
  return A.Ecliptic(A.GeoVector(A.Body[name], t, true)).elon;
}
function meanNode(t){
  const T = t.tt/36525;
  return 125.0445479 - 1934.1362891*T + 0.0020754*T*T + T*T*T/467441 - T*T*T*T/60616000;
}

function makeTime(b){
  const ms = Date.UTC(b.y, b.m-1, b.d, b.hh, b.mm, b.ss||0) - Math.round(b.tz*3600000);
  return A.MakeTime(new Date(ms));
}

function chart(b){
  const t = makeTime(b);
  const ay = ayanamsa(t);
  const t1 = t.AddDays(-0.5), t2 = t.AddDays(0.5);
  const P = [];
  for (let i = 0; i < 7; i++){
    const L = norm(tropLon(i, t) - ay);
    let sp = norm(tropLon(i, t2) - tropLon(i, t1) + 180) - 180; // deg/day
    P.push({ i, lon: L, speed: sp, retro: sp < 0 });
  }
  const ra = norm(meanNode(t) - ay);
  P.push({ i: RA, lon: ra, speed: -0.053, retro: true });
  P.push({ i: KE, lon: norm(ra + 180), speed: -0.053, retro: true });
  // లగ్నం
  const et = A.e_tilt(t);
  const ramc = norm(A.SiderealTime(t)*15 + b.lon) * D2R;
  const eps = et.tobl*D2R, phi = b.lat*D2R;
  const asc = norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc)*Math.cos(eps) + Math.tan(phi)*Math.sin(eps)))/D2R - ay);
  const C = { birth: b, ayan: ay, lagna: asc, P, timeKnown: b.timeKnown !== false };
  decorate(C);
  return C;
}

// నక్షత్రం మాత్రమే తెలిసినప్పుడు (జనన సమయం లేని జాతకాలు)
function nakOnlyChart(nakIdx, pada){
  const lon = nakIdx*40/3 + (pada-0.5)*10/3;
  const C = { nakOnly: true, P: [], lagna: null, timeKnown: false };
  C.P[MO] = { i: MO, lon };
  C.moon = info(lon);
  return C;
}

function info(L){
  const sign = Math.floor(L/30), nak = Math.floor(L*3/40);
  const pada = Math.floor((L - nak*40/3)*3/10) + 1;
  return { lon: L, sign, deg: L - sign*30, nak, pada, nav: Math.floor(L*3/10) % 12 };
}

function decorate(C){
  C.P.forEach(p => Object.assign(p, info(p.lon)));
  C.lag = info(C.lagna);
  C.moon = C.P[MO];
  C.house = i => ((C.P[i].sign - C.lag.sign + 12) % 12) + 1;  // భావం (రాశి = భావం)
  C.signOfHouse = h => (C.lag.sign + h - 1) % 12;
  C.lordOfHouse = h => LORD[C.signOfHouse(h)];
  C.inSign = s => C.P.filter(p => p.sign === s).map(p => p.i);
  // అస్తంగత్వం
  const orb = [0, 12, 17, 14, 11, 10, 15];
  C.P.forEach(p => {
    if (p.i >= 1 && p.i <= 6){
      let d = Math.abs(norm(p.lon - C.P[SU].lon + 180) - 180);
      let o = orb[p.i]; if (p.i === ME && p.retro) o = 12; if (p.i === VE && p.retro) o = 8;
      p.combust = d < o;
    }
  });
}

// ---------- గ్రహ గౌరవం ----------
function dignity(i, sign, deg){
  if (i > 6) return { k: 'n', t: 'సమ' };
  const [es] = EXALT[i];
  if (sign === es) return { k: 'ex', t: 'ఉచ్ఛ', s: 5 };
  if (sign === (es + 6) % 12) return { k: 'deb', t: 'నీచ', s: -5 };
  const m = MOOLA[i];
  if (deg != null && sign === m[0] && deg >= m[1] && deg < m[2]) return { k: 'mt', t: 'మూలత్రికోణ', s: 4 };
  if (OWN[i].includes(sign)) return { k: 'own', t: 'స్వక్షేత్ర', s: 3 };
  const r = rel(i, LORD[sign]);
  if (r === 1) return { k: 'fr', t: 'మిత్రక్షేత్ర', s: 1 };
  if (r === -1) return { k: 'en', t: 'శత్రుక్షేత్ర', s: -2 };
  return { k: 'n', t: 'సమక్షేత్ర', s: 0 };
}

// దృష్టి: గ్రహం ఉన్న రాశి నుంచి లక్ష్య రాశి
function aspects(i, from, to){
  const h = ((to - from + 12) % 12) + 1;
  if (h === 7 && i <= 6) return true;
  if (i === MA && (h === 4 || h === 8)) return true;
  if (i === JU && (h === 5 || h === 9)) return true;
  if (i === SA && (h === 3 || h === 10)) return true;
  return false;
}
const MALEFIC = [SU, MA, SA, RA, KE];
function aspectedBy(C, sign, list){ return list.filter(i => aspects(i, C.P[i].sign, sign)); }

// ---------- అష్టకవర్గు ----------
const BAV = {
 0:[[1,2,4,7,8,9,10,11],[3,6,10,11],[1,2,4,7,8,9,10,11],[3,5,6,9,10,11,12],[5,6,9,11],[6,7,12],[1,2,4,7,8,9,10,11],[3,4,6,10,11,12]],
 1:[[3,6,7,8,10,11],[1,3,6,7,10,11],[2,3,5,6,9,10,11],[1,3,4,5,7,8,10,11],[1,4,7,8,10,11,12],[3,4,5,7,9,10,11],[3,5,6,11],[3,6,10,11]],
 2:[[3,5,6,10,11],[3,6,11],[1,2,4,7,8,10,11],[3,5,6,11],[6,10,11,12],[6,8,11,12],[1,4,7,8,9,10,11],[1,3,6,10,11]],
 3:[[5,6,9,11,12],[2,4,6,8,10,11],[1,2,4,7,8,9,10,11],[1,3,5,6,9,10,11,12],[6,8,11,12],[1,2,3,4,5,8,9,11],[1,2,4,7,8,9,10,11],[1,2,4,6,8,10,11]],
 4:[[1,2,3,4,7,8,9,10,11],[2,5,7,9,11],[1,2,4,7,8,10,11],[1,2,4,5,6,9,10,11],[1,2,3,4,7,8,10,11],[2,5,6,9,10,11],[3,5,6,12],[1,2,4,5,6,7,9,10,11]],
 5:[[8,11,12],[1,2,3,4,5,8,9,11,12],[3,5,6,9,11,12],[3,5,6,9,11],[5,8,9,10,11],[1,2,3,4,5,8,9,10,11],[3,4,5,8,9,10,11],[1,2,3,4,5,8,9,11]],
 6:[[1,2,4,7,8,10,11],[3,6,11],[3,5,6,10,11,12],[6,8,9,10,11,12],[5,6,11,12],[6,11,12],[3,5,6,11],[1,3,4,6,10,11]]};
function ashtakavarga(C){
  const refs = [0,1,2,3,4,5,6].map(i => C.P[i].sign).concat([C.lag.sign]);
  const bav = [], sav = new Array(12).fill(0);
  for (let p = 0; p < 7; p++){
    const row = new Array(12).fill(0);
    BAV[p].forEach((houses, r) => houses.forEach(h => { row[(refs[r] + h - 1) % 12]++; }));
    bav.push(row); row.forEach((v, s) => sav[s] += v);
  }
  return { bav, sav };
}

// ---------- గ్రహబలం (సంక్షిప్త) ----------
const DIG_HOUSE = [10, 4, 10, 1, 1, 4, 7];
function grahaBala(C){
  const out = [];
  for (let i = 0; i < 7; i++){
    const p = C.P[i];
    const ex = EXALT[i][0]*30 + EXALT[i][1];
    const uchcha = (180 - Math.abs(norm(p.lon - ex + 180) - 180)) / 3;       // 0..60
    const point = norm(C.lagna + (DIG_HOUSE[i] - 1)*30);
    const dig = (180 - Math.abs(norm(p.lon - point + 180) - 180)) / 3;       // 0..60
    const dg = dignity(i, p.sign, p.deg);
    const ndg = dignity(i, p.nav, null);
    const h = C.house(i);
    let score = uchcha*0.5 + dig*0.35;                                       // 0..51
    score += dg.s*4 + ndg.s*2;                                               // -30..+30
    if ([1,4,7,10].includes(h)) score += 6; else if ([5,9].includes(h)) score += 5; else if ([6,8,12].includes(h)) score -= 8;
    if (p.sign === p.nav) score += 5;                                         // వర్గోత్తమ
    if (p.combust) score -= 10;
    if (p.retro && i >= 2) score += 4;                                        // చేష్టా
    score = Math.max(0, Math.min(100, Math.round(score*100/66)));
    out.push({ i, uchcha, dig, dg, ndg, h, vargottama: p.sign === p.nav, combust: !!p.combust, retro: p.retro, score,
      label: score >= 60 ? 'బలమైనది' : score >= 40 ? 'మధ్యమం' : 'బలహీనం' });
  }
  return out;
}

function bhavaBala(C, h, av, gb){
  const s = C.signOfHouse(h), L = C.lordOfHouse(h);
  const occ = C.inSign(s);
  const benOcc = occ.filter(i => [JU, VE, ME, MO].includes(i));
  const malOcc = occ.filter(i => MALEFIC.includes(i));
  const benAsp = aspectedBy(C, s, [JU, VE, ME, MO].filter(i => !occ.includes(i)));
  const malAsp = aspectedBy(C, s, [SU, MA, SA].filter(i => !occ.includes(i)));
  let score = gb[L].score*0.5 + (av.sav[s] - 18)*2.2 + benOcc.length*7 + benAsp.length*6 - malOcc.length*7 - malAsp.length*5;
  const lh = C.house(L);
  if ([6,8,12].includes(lh) && h !== lh) score -= 8;
  score = Math.max(0, Math.min(100, Math.round(score)));
  return { h, sign: s, lord: L, lordHouse: lh, lordScore: gb[L].score, sav: av.sav[s], benOcc, malOcc, benAsp, malAsp, score,
    label: score >= 55 ? 'బలమైనది' : score >= 35 ? 'మధ్యమం' : 'బలహీనం' };
}

// ---------- వింశోత్తరి ----------
const DASHA_ORDER = [KE, VE, SU, MO, MA, RA, JU, SA, ME];
const DASHA_YRS = { [KE]:7, [VE]:20, [SU]:6, [MO]:10, [MA]:7, [RA]:18, [JU]:16, [SA]:19, [ME]:17 };
const YEAR = 365.256364;
function dashas(C){
  const L = C.P[MO].lon, nakLen = 40/3;
  const n = Math.floor(L/nakLen), frac = (L - n*nakLen)/nakLen;
  let idx = n % 9;
  const birthMs = makeTime(C.birth).date.getTime();
  let start = birthMs - frac*DASHA_YRS[DASHA_ORDER[idx]]*YEAR*86400000;
  const list = [];
  for (let k = 0; k < 10; k++){
    const g = DASHA_ORDER[(idx + k) % 9];
    const end = start + DASHA_YRS[g]*YEAR*86400000;
    list.push({ g, start: new Date(start), end: new Date(end) });
    start = end;
  }
  return list;
}

// ---------- అష్టకూటాలు ----------
const VARNA_OF_SIGN = [1,2,3,0,1,2,3,0,1,2,3,0]; // 0 బ్రాహ్మణ 1 క్షత్రియ 2 వైశ్య 3 శూద్ర
const VARNA_T = ['బ్రాహ్మణ','క్షత్రియ','వైశ్య','శూద్ర'];
function vashyaOf(L){
  const s = Math.floor(L/30), d = L - s*30;
  if (s === 0 || s === 1) return 0;
  if (s === 8) return d < 15 ? 1 : 0;
  if (s === 9) return d < 15 ? 0 : 2;
  if (s === 2 || s === 5 || s === 6 || s === 10) return 1;
  if (s === 3 || s === 11) return 2;
  if (s === 4) return 3;
  return 4; // వృశ్చికం
}
const VASHYA_T = ['చతుష్పాద','మానవ','జలచర','వనచర','కీటక'];
const VASHYA_PTS = [[2,1,1,0.5,1],[1,2,0.5,0,1],[1,0.5,2,1,1],[0.5,0,1,2,0],[1,1,1,0,2]];
const YONI_OF_NAK = [0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
const YONI_T = ['అశ్వ','గజ','మేష','సర్ప','శ్వాన','మార్జాల','మూషిక','గో','మహిష','వ్యాఘ్ర','మృగ','వానర','నకుల','సింహ'];
const YONI_PTS = [
 [4,2,2,3,2,2,2,1,0,1,3,3,2,1],[2,4,3,3,2,2,2,2,3,1,2,3,2,0],[2,3,4,2,1,2,1,3,3,1,2,0,3,1],[3,3,2,4,2,1,1,1,1,2,2,2,0,2],
 [2,2,1,2,4,2,1,2,2,1,0,2,1,1],[2,2,2,1,2,4,0,2,2,1,3,3,2,1],[2,2,1,1,1,0,4,2,2,2,2,2,1,2],[1,2,3,1,2,2,2,4,3,0,3,2,2,1],
 [0,3,3,1,2,2,2,3,4,1,2,2,2,1],[1,1,1,2,1,1,2,0,1,4,1,1,2,1],[3,2,2,2,0,3,2,3,2,1,4,2,2,1],[3,3,0,2,2,3,2,2,2,1,2,4,3,2],
 [2,2,3,0,1,2,1,2,2,2,2,3,4,2],[1,0,1,2,1,1,2,1,1,1,1,2,2,4]];
const GANA_OF_NAK = [0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0];
const GANA_T = ['దేవ','మనుష్య','రాక్షస'];
const GANA_PTS = [[6,6,1],[5,6,0],[1,0,6]]; // [వరుడు][వధువు]
const NADI_OF_NAK = [0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2,2,1,0,0,1,2];
const NADI_T = ['ఆది','మధ్య','అంత్య'];
const RAJJU_OF_NAK = [0,1,2,3,4,3,2,1,0,0,1,2,3,4,3,2,1,0,0,1,2,3,4,3,2,1,0];
const RAJJU_T = ['పాద','కటి (ఊరు)','నాభి','కంఠ','శిరో'];
const VEDHA = [[0,17],[1,16],[2,15],[3,14],[5,21],[6,20],[7,19],[8,18],[9,26],[10,25],[11,24],[12,23],[4,13],[4,22],[13,22]];
const MAITRI_PTS = (a, b) => {
  if (a === b) return 5;
  const x = FR[a][b], y = FR[b][a], s = [x, y].sort().join(',');
  return { '1,1':5, '0,1':4, '0,0':3, '-1,1':1, '-1,0':0.5, '-1,-1':0 }[s];
};

function koota(G, B){ // G వరుడు, B వధువు (చంద్రుని వివరాలు)
  const g = G.moon, b = B.moon;
  const R = [];
  // వర్ణం
  const gv = VARNA_OF_SIGN[g.sign], bv = VARNA_OF_SIGN[b.sign];
  R.push({ k: 'varna', name: 'వర్ణం', max: 1, pts: gv <= bv ? 1 : 0, g: VARNA_T[gv], b: VARNA_T[bv] });
  // వశ్యం
  const gw = vashyaOf(g.lon), bw = vashyaOf(b.lon);
  R.push({ k: 'vashya', name: 'వశ్యం', max: 2, pts: VASHYA_PTS[gw][bw], g: VASHYA_T[gw], b: VASHYA_T[bw] });
  // తార
  const c1 = ((g.nak - b.nak + 27) % 27) + 1, c2 = ((b.nak - g.nak + 27) % 27) + 1;
  const bad = n => [3,5,7].includes(((n - 1) % 9) + 1);
  const tp = (bad(c1) ? 0 : 1.5) + (bad(c2) ? 0 : 1.5);
  const TARA_T = ['జన్మ','సంపత్','విపత్','క్షేమ','ప్రత్యక్','సాధన','నైధన','మిత్ర','పరమమిత్ర'];
  R.push({ k: 'tara', name: 'తార', max: 3, pts: tp, g: 'వధువు నుంచి ' + c1 + ' (' + TARA_T[(c1-1)%9] + ')', b: 'వరుని నుంచి ' + c2 + ' (' + TARA_T[(c2-1)%9] + ')' });
  // యోని
  const gy = YONI_OF_NAK[g.nak], by = YONI_OF_NAK[b.nak];
  R.push({ k: 'yoni', name: 'యోని', max: 4, pts: YONI_PTS[gy][by], g: YONI_T[gy], b: YONI_T[by] });
  // గ్రహ మైత్రి
  const gl = LORD[g.sign], bl = LORD[b.sign];
  R.push({ k: 'maitri', name: 'గ్రహ మైత్రి', max: 5, pts: MAITRI_PTS(gl, bl), g: GRAHA[gl], b: GRAHA[bl] });
  // గణం
  const gg = GANA_OF_NAK[g.nak], bg = GANA_OF_NAK[b.nak];
  R.push({ k: 'gana', name: 'గణం', max: 6, pts: GANA_PTS[gg][bg], g: GANA_T[gg], b: GANA_T[bg] });
  // రాశి (భకూటం)
  const d1 = ((g.sign - b.sign + 12) % 12) + 1, d2 = ((b.sign - g.sign + 12) % 12) + 1;
  const pair = [d1, d2].sort((x, y) => x - y).join('/');
  const bhBad = ['2/12','5/9','6/8'].includes(pair);
  R.push({ k: 'rashi', name: 'రాశి (భకూటం)', max: 7, pts: bhBad ? 0 : 7, g: RASHI[g.sign], b: RASHI[b.sign], pair });
  // నాడి
  const gn = NADI_OF_NAK[g.nak], bn = NADI_OF_NAK[b.nak];
  R.push({ k: 'nadi', name: 'నాడి', max: 8, pts: gn === bn ? 0 : 8, g: NADI_T[gn], b: NADI_T[bn] });
  const total = R.reduce((s, r) => s + r.pts, 0);

  // పరిహారాలు (శాస్త్ర సమ్మతమైనవి)
  const notes = {};
  if (gn === bn){
    if (g.sign === b.sign && g.nak !== b.nak) notes.nadi = 'ఒకే రాశి, వేర్వేరు నక్షత్రాలు — నాడీ దోషం వర్తించదు అని శాస్త్ర వచనం.';
    else if (g.nak === b.nak && g.sign !== b.sign) notes.nadi = 'ఒకే నక్షత్రం, వేర్వేరు రాశులు — నాడీ దోషం వర్తించదు అని శాస్త్ర వచనం.';
    else if (g.nak === b.nak && g.pada !== b.pada) notes.nadi = 'ఒకే నక్షత్రం, వేర్వేరు పాదాలు — కొందరు ఆచార్యులు దోషం లేదంటారు; సిద్ధాంతి గారు నిర్ణయించాలి.';
  }
  if (bhBad){
    if (gl === bl) notes.rashi = 'రెండు రాశులకూ అధిపతి ఒక్కరే (' + GRAHA[gl] + ') — రాశి దోషం పరిహారమవుతుంది.';
    else if (FR[gl][bl] === 1 && FR[bl][gl] === 1) notes.rashi = 'రాశ్యధిపతులు (' + GRAHA[gl] + ', ' + GRAHA[bl] + ') పరస్పర మిత్రులు — రాశి దోషం పరిహారమవుతుంది.';
  }
  // మహేంద్రం: వధువు నక్షత్రం నుంచి వరుని నక్షత్రం
  const mahendra = [4,7,10,13,16,19,22,25].includes(c1);
  const rajju = RAJJU_OF_NAK[g.nak] === RAJJU_OF_NAK[b.nak] && g.nak !== b.nak;
  const vedha = VEDHA.some(([x, y]) => (x === g.nak && y === b.nak) || (y === g.nak && x === b.nak));
  const ekaNak = g.nak === b.nak;
  return { R, total, notes, mahendra, mahCount: c1, rajju, rajjuName: RAJJU_T[RAJJU_OF_NAK[b.nak]], vedha, ekaNak, bhBad, nadiBad: gn === bn };
}

// ---------- కుజ దోషం ----------
function kuja(C){
  const m = C.P[MA];
  const refs = [['లగ్నం', C.lag.sign], ['చంద్రుడు', C.P[MO].sign], ['శుక్రుడు', C.P[VE].sign]];
  const hits = [];
  refs.forEach(([n, s]) => { const h = ((m.sign - s + 12) % 12) + 1; if ([2,4,7,8,12].includes(h)) hits.push({ ref: n, h }); });
  if (!hits.length) return { has: false, hits, cancel: [] };
  const cancel = [];
  if ([0, 7].includes(m.sign)) cancel.push('కుజుడు స్వక్షేత్రంలో (' + RASHI[m.sign] + ') ఉన్నాడు');
  if (m.sign === 9) cancel.push('కుజుడు ఉచ్ఛలో (మకరం) ఉన్నాడు');
  if ([3, 4].includes(C.lag.sign)) cancel.push(RASHI[C.lag.sign] + ' లగ్నానికి కుజుడు యోగకారకుడు');
  if (m.sign === C.P[JU].sign || aspects(JU, C.P[JU].sign, m.sign)) cancel.push('కుజునిపై గురు దృష్టి / యుతి ఉంది');
  const hl = hits.find(x => x.ref === 'లగ్నం');
  if (hl){
    const s = m.sign;
    if ((hl.h === 2 && [2,5].includes(s)) || (hl.h === 12 && [1,6].includes(s)) || (hl.h === 4 && [0,7].includes(s)) ||
        (hl.h === 7 && [3,9].includes(s)) || (hl.h === 8 && [8,11].includes(s)))
      cancel.push('లగ్నం నుంచి ' + hl.h + 'వ ఇంట ' + RASHI[s] + 'లో కుజుడు — దోష భంగ స్థానం');
  }
  return { has: true, hits, cancel, fromLagna: !!hl };
}

// ---------- వధువు జాతక దోష సూచనలు ----------
function dvikalatra(C){
  const out = [];
  const s7 = C.signOfHouse(7), L7 = C.lordOfHouse(7), p7 = C.P[L7];
  const occ7 = C.inSign(s7);
  const dual = [2,5,8,11];
  const malIn7 = occ7.filter(i => MALEFIC.includes(i));
  if (occ7.length >= 2) out.push({ w: 2, t: 'సప్తమంలో ' + occ7.length + ' గ్రహాలు (' + occ7.map(i => GRAHA[i]).join(', ') + ')' });
  if (dual.includes(p7.sign) && C.inSign(p7.sign).some(i => MALEFIC.includes(i) && i !== L7))
    out.push({ w: 2, t: 'సప్తమాధిపతి ' + GRAHA[L7] + ' ద్విస్వభావ రాశిలో పాపగ్రహంతో కలిసి ఉన్నాడు' });
  if (dual.includes(s7) && malIn7.length) out.push({ w: 2, t: 'ద్విస్వభావ సప్తమంలో పాపగ్రహం (' + malIn7.map(i => GRAHA[i]).join(', ') + ')' });
  if ([6,8,12].includes(C.house(L7)) && C.inSign(p7.sign).some(i => MALEFIC.includes(i) && i !== L7))
    out.push({ w: 1, t: 'సప్తమాధిపతి ' + C.house(L7) + 'వ ఇంట పాపగ్రహంతో' });
  const veWith = C.inSign(C.P[VE].sign).filter(i => [MA, SA, RA, KE].includes(i));
  if (veWith.length) out.push({ w: 1, t: 'శుక్రుడు పాపగ్రహాలతో (' + veWith.map(i => GRAHA[i]).join(', ') + ')' });
  const L2 = C.lordOfHouse(2);
  if ([6,8,12].includes(C.house(L2)) && [6,8,12].includes(C.house(L7))) out.push({ w: 1, t: 'కుటుంబాధిపతి, సప్తమాధిపతి ఇద్దరూ దుస్థానాల్లో' });
  return summarise(out);
}
function vaidhavya(C){
  const out = [];
  const s8 = C.signOfHouse(8), occ8 = C.inSign(s8), L8 = C.lordOfHouse(8);
  const jupOn8 = occ8.includes(JU) || aspects(JU, C.P[JU].sign, s8);
  const mal8 = occ8.filter(i => MALEFIC.includes(i));
  if (mal8.length) out.push({ w: jupOn8 ? 1 : 2, t: 'మాంగల్య స్థానం (8)లో పాపగ్రహం: ' + mal8.map(i => GRAHA[i]).join(', ') + (jupOn8 ? ' — గురు దృష్టి/యుతి ఉంది (దోషం తగ్గుతుంది)' : '') });
  if (occ8.includes(MA) && !jupOn8) out.push({ w: 1, t: 'కుజుడు అష్టమంలో, శుభదృష్టి లేదు' });
  const mal7 = C.inSign(C.signOfHouse(7)).filter(i => MALEFIC.includes(i));
  if (mal7.length && mal8.length) out.push({ w: 2, t: 'సప్తమ, అష్టమ రెండింటిలోనూ పాపగ్రహాలు' });
  const p8 = C.P[L8];
  if ([6,12].includes(C.house(L8)) && C.inSign(p8.sign).some(i => MALEFIC.includes(i) && i !== L8)) out.push({ w: 1, t: 'అష్టమాధిపతి ' + GRAHA[L8] + ' ' + C.house(L8) + 'వ ఇంట పాపగ్రహంతో' });
  if (L8 <= 6 && dignity(L8, p8.sign, p8.deg).k === 'deb') out.push({ w: 1, t: 'అష్టమాధిపతి ' + GRAHA[L8] + ' నీచలో' });
  if (mal8.length && C.P[L8] && dignity(L8, p8.nav, null).s < 0) out.push({ w: 1, t: 'అష్టమాధిపతి నవాంశలో బలహీనం' });
  return summarise(out);
}
function santana(C){
  const out = [];
  const s5 = C.signOfHouse(5), occ5 = C.inSign(s5), L5 = C.lordOfHouse(5);
  const jupOn5 = occ5.includes(JU) || aspects(JU, C.P[JU].sign, s5);
  const nodes = occ5.filter(i => i === RA || i === KE);
  if (nodes.length) out.push({ w: 2, t: 'పంచమంలో ' + nodes.map(i => GRAHA[i]).join(', ') + ' (సర్ప దోషం సూచన)' });
  const mal5 = occ5.filter(i => [SA, MA, SU].includes(i));
  if (mal5.length && !jupOn5) out.push({ w: 1, t: 'పంచమంలో ' + mal5.map(i => GRAHA[i]).join(', ') + ', గురు దృష్టి లేదు' });
  if ([6,8,12].includes(C.house(L5))) out.push({ w: 1, t: 'పంచమాధిపతి ' + GRAHA[L5] + ' ' + C.house(L5) + 'వ ఇంట' });
  const p5 = C.P[L5];
  if (dignity(L5, p5.sign, p5.deg).k === 'deb') out.push({ w: 1, t: 'పంచమాధిపతి ' + GRAHA[L5] + ' నీచలో' });
  if (p5.combust) out.push({ w: 1, t: 'పంచమాధిపతి ' + GRAHA[L5] + ' అస్తంగతుడు' });
  const j = C.P[JU];
  if (j.sign === 9) out.push({ w: 1, t: 'పుత్రకారకుడు గురువు నీచలో (మకరం)' });
  if ([6,8,12].includes(C.house(JU))) out.push({ w: 1, t: 'గురువు ' + C.house(JU) + 'వ ఇంట' });
  const fromMoon = (C.P[MO].sign + 4) % 12;
  const occM5 = C.inSign(fromMoon).filter(i => i === RA || i === KE);
  if (occM5.length && !nodes.length) out.push({ w: 1, t: 'చంద్రుని నుంచి పంచమంలో ' + occM5.map(i => GRAHA[i]).join(', ') });
  return summarise(out, 4);
}
function summarise(out, redAt){
  const w = out.reduce((s, x) => s + x.w, 0);
  return { items: out, weight: w, level: w >= (redAt || 3) ? 'red' : w >= 1 ? 'yellow' : 'green' };
}

// ---------- బీజ / క్షేత్ర స్ఫుటాలు ----------
function sphuta(C, male){
  const L = male ? norm(C.P[SU].lon + C.P[VE].lon + C.P[JU].lon) : norm(C.P[MO].lon + C.P[MA].lon + C.P[JU].lon);
  const x = info(L);
  const oddS = x.sign % 2 === 0, oddN = x.nav % 2 === 0; // మేషం (0) బేసి రాశి
  let level, txt;
  if (male){
    if (oddS && oddN){ level = 'green'; txt = 'బీజ స్ఫుటం బేసి రాశి, బేసి నవాంశ — ఉత్తమ సంతాన బలం'; }
    else if (oddS || oddN){ level = 'yellow'; txt = 'బీజ స్ఫుటం ' + (oddS ? 'బేసి రాశి, సరి నవాంశ' : 'సరి రాశి, బేసి నవాంశ') + ' — మధ్యమ ఫలం'; }
    else { level = 'red'; txt = 'బీజ స్ఫుటం సరి రాశి, సరి నవాంశ — సంతానానికి ప్రతిబంధకం, పరిహారం అవసరం'; }
  } else {
    if (!oddS && !oddN){ level = 'green'; txt = 'క్షేత్ర స్ఫుటం సరి రాశి, సరి నవాంశ — ఉత్తమ సంతాన బలం'; }
    else if (!oddS || !oddN){ level = 'yellow'; txt = 'క్షేత్ర స్ఫుటం ' + (!oddS ? 'సరి రాశి, బేసి నవాంశ' : 'బేసి రాశి, సరి నవాంశ') + ' — మధ్యమ ఫలం'; }
    else { level = 'red'; txt = 'క్షేత్ర స్ఫుటం బేసి రాశి, బేసి నవాంశ — సంతానానికి ప్రతిబంధకం, పరిహారం అవసరం'; }
  }
  return { lon: L, sign: x.sign, deg: x.deg, nav: x.nav, level, txt };
}

// ---------- పాపసామ్యం ----------
function papa(C){
  const refs = [C.lag.sign, C.P[MO].sign, C.P[VE].sign];
  const W = { [MA]: 1, [SA]: 1, [SU]: 0.5, [RA]: 1, [KE]: 1 };
  let tot = 0; const det = [];
  refs.forEach((r, k) => {
    [MA, SA, SU, RA, KE].forEach(i => {
      const h = ((C.P[i].sign - r + 12) % 12) + 1;
      if ([1,2,4,7,8,12].includes(h)){ tot += W[i]; det.push(['లగ్నం','చంద్రుడు','శుక్రుడు'][k] + ' నుంచి ' + h + 'లో ' + GRAHA[i]); }
    });
  });
  return { tot, det };
}

const fmtDeg = d => { const s = Math.round(d*3600); return Math.floor(s/3600) + '°' + String(Math.floor(s%3600/60)).padStart(2,'0') + '′'; };
const fmtDate = dt => String(dt.getDate()).padStart(2,'0') + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-' + dt.getFullYear();

// ---------- మొత్తం పరిశీలన ----------
function compare(G, B, extra){
  extra = extra || {};
  const K = koota(G, B);
  const items = [];   // {sec, level, title, txt}
  const add = (sec, level, title, txt) => items.push({ sec, level, title, txt });
  const full = !B.nakOnly && B.timeKnown !== false;

  // సగోత్రం
  if (extra.gotraSame) add('basic', 'red', 'సగోత్రం', 'అమ్మాయి గోత్రం కూడా ' + extra.groomGotra + ' — సగోత్ర వివాహం శాస్త్ర సమ్మతం కాదు.');
  else if (extra.brideGotra) add('basic', 'green', 'గోత్రం', 'వేర్వేరు గోత్రాలు (' + extra.groomGotra + ' / ' + extra.brideGotra + ').');

  // వయసు, ఎత్తు
  if (extra.ageDiffDays != null){
    const yrs = extra.ageDiffDays/365.25;
    if (extra.ageDiffDays <= 0) add('basic', 'red', 'వయసు', 'అమ్మాయి వయసు అబ్బాయి కంటే ' + (extra.ageDiffDays === 0 ? 'సమానం' : Math.abs(yrs).toFixed(1) + ' సంవత్సరాలు ఎక్కువ') + '.');
    else if (yrs > 8) add('basic', 'yellow', 'వయసు', 'వయసు తేడా ' + yrs.toFixed(1) + ' సంవత్సరాలు — కాస్త ఎక్కువ.');
    else add('basic', 'green', 'వయసు', 'అబ్బాయి ' + yrs.toFixed(1) + ' సంవత్సరాలు పెద్ద.');
  }
  if (extra.hG && extra.hB){
    const d = extra.hG - extra.hB;
    if (d < 0) add('basic', 'yellow', 'ఎత్తు', 'అమ్మాయి ఎత్తు ' + Math.abs(d) + ' సెం.మీ. ఎక్కువ (అబ్బాయి ' + extra.hG + ', అమ్మాయి ' + extra.hB + ' సెం.మీ.).');
    else if (d === 0) add('basic', 'yellow', 'ఎత్తు', 'ఇద్దరి ఎత్తు సమానం (' + extra.hG + ' సెం.మీ.).');
    else add('basic', 'green', 'ఎత్తు', 'అబ్బాయి ' + d + ' సెం.మీ. ఎత్తు ఎక్కువ.');
  }

  // అష్టకూటాలు
  const tot = K.total;
  add('koota', tot >= 25 ? 'green' : tot >= 18 ? 'yellow' : 'red', 'అష్టకూట గుణాలు', tot + ' / 36' + (tot >= 25 ? ' — ఉత్తమం' : tot >= 18 ? ' — మధ్యమం' : ' — 18 కంటే తక్కువ, అధమం'));
  if (K.nadiBad) add('koota', K.notes.nadi ? 'yellow' : 'red', 'నాడీ దోషం', 'ఇద్దరిదీ ' + K.R[7].g + ' నాడి. ' + (K.notes.nadi || 'శాస్త్రోక్త పరిహార నియమం ఏదీ వర్తించడం లేదు.'));
  if (K.bhBad) add('koota', K.notes.rashi ? 'yellow' : 'red', 'రాశి (భకూట) దోషం', 'రాశుల మధ్య ' + K.R[6].pair + ' సంబంధం. ' + (K.notes.rashi || 'రాశ్యధిపతుల మైత్రి లేదు — దోషం నిలుస్తుంది.'));
  if (K.R[5].pts <= 1) add('koota', 'yellow', 'గణ దోషం', 'వరుడు ' + K.R[5].g + ', వధువు ' + K.R[5].b + ' గణం.');
  if (K.R[3].pts === 0) add('koota', 'yellow', 'యోని వైరం', K.R[3].g + ' — ' + K.R[3].b + ' యోనులు పరస్పర శత్రువులు.');
  add('koota', K.mahendra ? 'green' : 'yellow', 'మహేంద్ర కూటమి', 'వధువు నక్షత్రం నుంచి వరుని నక్షత్రం ' + K.mahCount + 'వది — ' + (K.mahendra ? 'మహేంద్రం ఉంది.' : 'మహేంద్రం లేదు.'));
  if (K.ekaNak) add('koota', 'yellow', 'ఏక నక్షత్రం', 'ఇద్దరిదీ ఒకే నక్షత్రం — ' + (G.moon.sign !== B.moon.sign ? 'రాశులు వేరు కాబట్టి కొందరు అంగీకరిస్తారు.' : 'సిద్ధాంతి గారు నిర్ణయించాలి.'));
  if (K.rajju) add('koota', 'yellow', 'రజ్జు', 'ఇద్దరిదీ ' + K.rajjuName + ' రజ్జు (దక్షిణాది సంప్రదాయం).');
  if (K.vedha) add('koota', 'yellow', 'వేధ', NAK[G.moon.nak] + ' — ' + NAK[B.moon.nak] + ' పరస్పర వేధ నక్షత్రాలు.');

  let R = { K, items, full };
  if (!full){
    R.verdict = verdict(items, full);
    return R;
  }
  // ---- పూర్తి జాతక పరిశీలన ----
  const avG = ashtakavarga(G), avB = ashtakavarga(B);
  const gbG = grahaBala(G), gbB = grahaBala(B);
  R.avG = avG; R.avB = avB; R.gbG = gbG; R.gbB = gbB;

  // కుజ దోషం
  const kG = kuja(G), kB = kuja(B);
  R.kG = kG; R.kB = kB;
  const live = k => k.has && !k.cancel.length;
  const kTxt = (n, k) => !k.has ? n + ': కుజ దోషం లేదు.' : n + ': ' + k.hits.map(h => h.ref + ' నుంచి ' + h.h).join(', ') + 'వ ఇంట కుజుడు' + (k.cancel.length ? ' — భంగం: ' + k.cancel.join('; ') : ' — భంగం లేదు');
  let kl = 'green';
  if (live(kB) && !kG.has) kl = 'red';
  else if (live(kG) && !kB.has) kl = 'yellow';
  else if (kG.has !== kB.has) kl = 'yellow';
  add('dosha', kl, 'కుజ దోషం', kTxt('వరుడు', kG) + ' ' + kTxt('వధువు', kB) + (kG.has && kB.has ? ' ఇద్దరికీ ఉన్నందున దోష సామ్యం.' : ''));

  const dv = dvikalatra(B), vd = vaidhavya(B), snB = santana(B), snG = santana(G);
  R.dv = dv; R.vd = vd; R.snB = snB; R.snG = snG;
  add('dosha', dv.level, 'ద్వికళత్ర దోషం (వధువు)', dv.items.length ? dv.items.map(x => x.t).join('; ') + '.' : 'సూచనలు లేవు.');
  add('dosha', vd.level, 'వైధవ్య దోషం (వధువు)', vd.items.length ? vd.items.map(x => x.t).join('; ') + '.' : 'సూచనలు లేవు.');
  add('dosha', snB.level, 'సంతాన దోషం (వధువు)', snB.items.length ? snB.items.map(x => x.t).join('; ') + '.' : 'సూచనలు లేవు.');
  if (snG.items.length) add('dosha', snG.level === 'red' ? 'yellow' : snG.level, 'సంతాన సూచనలు (వరుడు)', snG.items.map(x => x.t).join('; ') + '.');

  const bj = sphuta(G, true), ks = sphuta(B, false);
  R.bj = bj; R.ks = ks;
  // వరుని బీజ స్ఫుటం స్థిరం; నిర్ణయం వధువు క్షేత్ర స్ఫుటం బట్టి
  const sl = ks.level === 'red' ? (bj.level === 'red' ? 'red' : 'yellow') : ks.level;
  add('dosha', sl, 'బీజ / క్షేత్ర స్ఫుటాలు', 'వరుడు: ' + RASHI[bj.sign] + ' ' + fmtDeg(bj.deg) + ', నవాంశ ' + RASHI[bj.nav] + ' — ' + bj.txt + '. వధువు: ' + RASHI[ks.sign] + ' ' + fmtDeg(ks.deg) + ', నవాంశ ' + RASHI[ks.nav] + ' — ' + ks.txt + '.');

  // సప్తమాధిపతులు
  const L7G = G.lordOfHouse(7), L7B = B.lordOfHouse(7);
  const sG = G.P[L7G].sign, sB = B.P[L7B].sign;
  const d1 = ((sB - sG + 12) % 12) + 1, d2 = ((sG - sB + 12) % 12) + 1;
  const pr = [d1, d2].sort((a, b) => a - b).join('/');
  const bad7 = pr === '6/8' ? 'షష్టాష్టకం' : pr === '2/12' ? 'ద్విర్ద్వాదశం' : null;
  const dusG = [6,8,12].includes(G.house(L7G)), dusB = [6,8,12].includes(B.house(L7B));
  let l7 = bad7 === 'షష్టాష్టకం' ? 'red' : bad7 ? 'yellow' : 'green';
  if (l7 === 'green' && (dusG || dusB)) l7 = 'yellow';
  add('kundali', l7, 'సప్తమాధిపతుల పొంతన',
    'వరుని సప్తమాధిపతి ' + GRAHA[L7G] + ' ' + RASHI[sG] + 'లో (' + G.house(L7G) + 'వ ఇల్లు), వధువు సప్తమాధిపతి ' + GRAHA[L7B] + ' ' + RASHI[sB] + 'లో (' + B.house(L7B) + 'వ ఇల్లు). పరస్పరం ' + pr + (bad7 ? ' — ' + bad7 + '.' : ' — దోషం లేదు.') +
    (dusG ? ' వరుని సప్తమాధిపతి దుస్థానంలో.' : '') + (dusB ? ' వధువు సప్తమాధిపతి దుస్థానంలో.' : ''));

  // లగ్న పొంతన
  const lg = [((B.lag.sign - G.lag.sign + 12) % 12) + 1, ((G.lag.sign - B.lag.sign + 12) % 12) + 1].sort((a, b) => a - b).join('/');
  add('kundali', lg === '6/8' ? 'yellow' : 'green', 'లగ్నాల పొంతన', 'వరుడు ' + RASHI[G.lag.sign] + ', వధువు ' + RASHI[B.lag.sign] + ' లగ్నం — పరస్పరం ' + lg + (lg === '6/8' ? ' (షష్టాష్టకం).' : '.'));

  // అష్టకవర్గు
  const avTxt = (n, C, av) => n + ': 7వ భావం ' + av.sav[C.signOfHouse(7)] + ', 8వ భావం ' + av.sav[C.signOfHouse(8)] + ' బిందువులు';
  const s7G = avG.sav[G.signOfHouse(7)], s8G = avG.sav[G.signOfHouse(8)], s7B = avB.sav[B.signOfHouse(7)], s8B = avB.sav[B.signOfHouse(8)];
  const weak = [s7B, s8B].filter(v => v < 25).length;
  add('kundali', weak ? 'yellow' : 'green', 'అష్టకవర్గు (సర్వాష్టకం)', avTxt('వరుడు', G, avG) + '; ' + avTxt('వధువు', B, avB) + '. (28 పైన బలం, 25 లోపు బలహీనం)');
  // పరస్పర అష్టకవర్గు
  const xG = avG.sav[B.moon.sign], xGl = avG.sav[B.lag.sign], xB = avB.sav[G.moon.sign], xBl = avB.sav[G.lag.sign];
  const xw = [xG, xB].filter(v => v < 25).length;
  add('kundali', xw ? 'yellow' : 'green', 'పరస్పర అష్టకవర్గు',
    'వరుని సర్వాష్టకంలో వధువు చంద్ర రాశి ' + xG + ', లగ్న రాశి ' + xGl + '; వధువు సర్వాష్టకంలో వరుని చంద్ర రాశి ' + xB + ', లగ్న రాశి ' + xBl + ' బిందువులు.');

  // నవాంశ
  const navNotes = [], navBad = [];
  const n7 = (C) => { const L7 = C.lordOfHouse(7); return { L7, dg: dignity(L7, C.P[L7].nav, null) }; };
  const nG = n7(G), nB = n7(B);
  [['వరుని', nG], ['వధువు', nB]].forEach(([n, x]) => { navNotes.push(n + ' సప్తమాధిపతి ' + GRAHA[x.L7] + ' నవాంశలో ' + RASHI[(n === 'వరుని' ? G : B).P[x.L7].nav] + ' (' + x.dg.t + ')'); if (x.dg.k === 'deb') navBad.push(1); });
  const veG = dignity(VE, G.P[VE].nav, null), juB = dignity(JU, B.P[JU].nav, null), veB = dignity(VE, B.P[VE].nav, null);
  navNotes.push('వరుని శుక్రుడు నవాంశలో ' + veG.t); navNotes.push('వధువు గురువు నవాంశలో ' + juB.t + ', శుక్రుడు ' + veB.t);
  if (veG.k === 'deb') navBad.push(1); if (juB.k === 'deb') navBad.push(1);
  const nl = [((B.lag.nav - G.lag.nav + 12) % 12) + 1, ((G.lag.nav - B.lag.nav + 12) % 12) + 1].sort((a, b) => a - b).join('/');
  navNotes.push('నవాంశ లగ్నాలు ' + RASHI[G.lag.nav] + ' / ' + RASHI[B.lag.nav] + ' — పరస్పరం ' + nl);
  if (nl === '6/8') navBad.push(1);
  const nm = [((B.P[MO].nav - G.P[MO].nav + 12) % 12) + 1, ((G.P[MO].nav - B.P[MO].nav + 12) % 12) + 1].sort((a, b) => a - b).join('/');
  navNotes.push('నవాంశ చంద్రులు పరస్పరం ' + nm);
  const vgB = B.P.slice(0, 7).filter(p => p.sign === p.nav).map(p => GRAHA[p.i]);
  if (vgB.length) navNotes.push('వధువు వర్గోత్తమ గ్రహాలు: ' + vgB.join(', '));
  add('kundali', navBad.length >= 2 ? 'red' : navBad.length ? 'yellow' : 'green', 'నవాంశ పరిశీలన', navNotes.join('; ') + '.');

  // గ్రహబలం
  const key = (C, gb, who) => { const L7 = C.lordOfHouse(7), L1 = C.lordOfHouse(1);
    return who + ': లగ్నాధిపతి ' + GRAHA[L1] + ' ' + gb[L1].score + ', సప్తమాధిపతి ' + GRAHA[L7] + ' ' + gb[L7].score + ', శుక్రుడు ' + gb[VE].score + ', గురువు ' + gb[JU].score + ', చంద్రుడు ' + gb[MO].score; };
  const weakKey = [gbB[B.lordOfHouse(7)].score, gbB[JU].score, gbB[B.lordOfHouse(1)].score].filter(v => v < 35).length;
  add('bala', weakKey >= 2 ? 'yellow' : 'green', 'గ్రహబలం (ముఖ్య గ్రహాలు, 100కి)', key(G, gbG, 'వరుడు') + '. ' + key(B, gbB, 'వధువు') + '.');
  // భావబలం
  const bvG7 = bhavaBala(G, 7, avG, gbG), bvG8 = bhavaBala(G, 8, avG, gbG), bvB7 = bhavaBala(B, 7, avB, gbB), bvB8 = bhavaBala(B, 8, avB, gbB);
  R.bv = { bvG7, bvG8, bvB7, bvB8 };
  const bw = [bvB7, bvB8].filter(x => x.score < 35).length;
  const bt = (x) => x.h + 'వ భావం ' + x.score + ' (' + x.label + ')';
  add('bala', bw ? 'yellow' : 'green', 'భావబలం (సప్తమ, అష్టమ)', 'వరుడు: ' + bt(bvG7) + ', ' + bt(bvG8) + '. వధువు: ' + bt(bvB7) + ', ' + bt(bvB8) + '.' + (bvB8.malOcc.length ? ' వధువు అష్టమంలో ' + bvB8.malOcc.map(i => GRAHA[i]).join(', ') + '.' : ''));

  // పాపసామ్యం
  const pG = papa(G), pB = papa(B);
  R.pG = pG; R.pB = pB;
  add('bala', pB.tot > pG.tot + 1 ? 'yellow' : 'green', 'పాపసామ్యం', 'వరుడు ' + pG.tot + ', వధువు ' + pB.tot + (pB.tot > pG.tot + 1 ? ' — వధువు జాతకంలో పాపబలం ఎక్కువ.' : pB.tot > pG.tot ? ' — దాదాపు సమం.' : ' — సమతూకం సరిపోయింది.'));

  // దశాసంధి
  const dG = dashas(G), dB = dashas(B);
  R.dG = dG; R.dB = dB;
  const now = extra.today || new Date();
  const horizon = new Date(now.getTime() + 6*365.25*86400000);
  const chG = dG.filter(d => d.start > now && d.start < horizon), chB = dB.filter(d => d.start > now && d.start < horizon);
  const cur = (L) => L.find(d => d.start <= now && d.end > now);
  const cG = cur(dG), cB = cur(dB);
  let ds = 'green', dsT = 'వరుడు ప్రస్తుతం ' + GRAHA[cG.g] + ' దశ (' + fmtDate(cG.end) + ' వరకు), వధువు ' + GRAHA[cB.g] + ' దశ (' + fmtDate(cB.end) + ' వరకు).';
  chG.forEach(a => chB.forEach(b => { if (Math.abs(a.start - b.start) < 365.25*86400000){ ds = 'yellow'; dsT += ' ఇద్దరికీ దశాసంధి దగ్గరలో: ' + fmtDate(a.start) + ', ' + fmtDate(b.start) + '.'; } }));
  const soon = chB.filter(d => d.start - now < 365.25*86400000);
  if (soon.length){ dsT += ' వధువుకు ' + fmtDate(soon[0].start) + ' న దశ మారుతుంది (దశాసంధి).'; if (ds === 'green') ds = 'yellow'; }
  add('bala', ds, 'దశాసంధి', dsT);

  R.verdict = verdict(items, full);
  return R;
}

function verdict(items, full){
  const reds = items.filter(x => x.level === 'red'), yel = items.filter(x => x.level === 'yellow');
  if (reds.length) return { level: 'red', t: 'సరిపోదు', sub: reds.map(x => x.title).join(', ') };
  const major = ['నాడీ దోషం','రాశి (భకూట) దోషం','కుజ దోషం','ద్వికళత్ర దోషం (వధువు)','వైధవ్య దోషం (వధువు)','సంతాన దోషం (వధువు)','సప్తమాధిపతుల పొంతన','నవాంశ పరిశీలన','అష్టకూట గుణాలు','బీజ / క్షేత్ర స్ఫుటాలు'];
  if (yel.some(x => major.includes(x.title)) || yel.length >= 3 || !full) return { level: 'yellow', t: full ? 'సిద్ధాంతి గారు చూడాలి' : 'కూటాలు పరిశీలించాం — జాతకం సిద్ధాంతి గారు చూడాలి', sub: yel.map(x => x.title).join(', ') };
  return { level: 'green', t: yel.length ? 'సరిపోతుంది (చిన్న విషయాలు గమనించండి)' : 'సరిపోతుంది', sub: yel.map(x => x.title).join(', ') };
}

const API = { chart, nakOnlyChart, compare, koota, ashtakavarga, grahaBala, dashas, kuja, sphuta, dignity, info,
  RASHI, NAK, GRAHA, GRAHA_S, LORD, fmtDeg, fmtDate };
if (typeof module !== 'undefined') module.exports = API; else root.VE_ENGINE = API;
})(this);
