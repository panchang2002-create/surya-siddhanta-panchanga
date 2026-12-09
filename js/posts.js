/* సైట్ పోస్టులు — శివస్వామి గారు తమ ఫోన్‌లోని Google Sheets లో రాసినవి నేరుగా సైట్‌లో.
   పట్టిక: తేదీ | రకం | శీర్షిక | విషయం | ఫోటో లింక్ | చూపించాలా? ("లేదు" అంటే దాగుతుంది)
   ప్రచురణ అవసరం లేదు: వరుస రాసిన కొద్ది క్షణాల్లో సైట్‌లో వస్తుంది. */
(function(){
const SHEET='1UcF8Z7SL5OuxUHicLm_G6X35kqjYJzACxyItvkm8RZk';
const MON=['జనవరి','ఫిబ్రవరి','మార్చి','ఏప్రిల్','మే','జూన్','జూలై','ఆగస్టు','సెప్టెంబర్','అక్టోబర్','నవంబర్','డిసెంబర్'];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function cellDate(c){if(!c)return null;const v=c.v;let m;
 if(typeof v==='string'&&(m=/^Date\((\d+),(\d+),(\d+)/.exec(v)))return new Date(+m[1],+m[2],+m[3]);
 const s=String(c.f||v||'').trim();if((m=/^(\d{1,2})[-./](\d{1,2})[-./](\d{4})/.exec(s)))return new Date(+m[3],+m[2]-1,+m[1]);
 if((m=/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(s)))return new Date(+m[1],+m[2]-1,+m[3]);return null;}
const txt=c=>c?String(c.f!=null&&typeof c.v!=='string'?c.f:(c.v==null?'':c.v)).trim():'';
/* Google Drive ఫోటో లింక్‌ను నేరుగా చూపించే రూపంలోకి */
function img(u){u=(u||'').trim();if(!u)return'';let m=/\/d\/([\w-]{20,})/.exec(u)||/[?&]id=([\w-]{20,})/.exec(u);
 if(m&&/drive\.google|docs\.google/.test(u))return'https://drive.google.com/thumbnail?id='+m[1]+'&sz=w1200';return /^https:\/\//.test(u)?u:'';}
function load(cb){const name='__ssPosts'+Date.now();
 window[name]=r=>{delete window[name];try{const rows=(r.table&&r.table.rows)||[];const out=[];
  rows.forEach((row,i)=>{const c=row.c||[];const t=txt(c[2]),b=txt(c[3]);if(!t&&!b)return;if(/^(లేదు|no|వద్దు)$/i.test(txt(c[5])))return;
   const d=cellDate(c[0]);if(d&&/తేదీ/.test(txt(c[0])))return;out.push({id:'p'+(i+2),d,type:txt(c[1])||'ప్రకటన',title:t,body:b,img:img(txt(c[4]))});});
  out.sort((a,b)=>(b.d||0)-(a.d||0));cb(out);}catch(e){cb(null);}};
 const s=document.createElement('script');s.src='https://docs.google.com/spreadsheets/d/'+SHEET+'/gviz/tq?headers=1&tqx=out:json;responseHandler:'+name+'&t='+Date.now();
 s.onerror=()=>cb(null);document.head.appendChild(s);setTimeout(()=>{if(window[name]){delete window[name];cb(null);}},12000);}
const fdate=d=>d?d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear():'';
const paras=b=>esc(b).split(/\n{2,}|\r\n\r\n/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('');
window.SSPosts={load,fdate,paras,esc};
})();
