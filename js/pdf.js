/* పుటలను చిత్రాలుగా మార్చి A4 PDF — తెలుగు అక్షరాలు సరిగ్గా వస్తాయి */
(function(){
const L=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=no;document.head.appendChild(e);});
let ready=null;
function load(){return ready||(ready=Promise.all([L('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'),L('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')]));}
window.ssPdf=async function(pages,file,btn){
 const old=btn&&btn.textContent; if(btn){btn.disabled=true;btn.textContent='PDF తయారవుతోంది…';}
 try{await load();await document.fonts.ready;
  const {jsPDF}=window.jspdf,pdf=new jsPDF({unit:'mm',format:'a4'}),W=210,H=297,M=8;
  for(let i=0;i<pages.length;i++){
   if(btn)btn.textContent='PDF '+(i+1)+'/'+pages.length;
   const c=await html2canvas(pages[i],{scale:pages.length>20?1.5:2,backgroundColor:'#ffffff',useCORS:true});
   const w=W-2*M,h=c.height*w/c.width, ph=H-2*M;
   if(h<=ph){if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.85),'JPEG',M,M,w,h);}
   else{const sliceH=Math.floor(c.width*ph/w);for(let y=0,k=0;y<c.height;y+=sliceH,k++){
     const s=document.createElement('canvas');s.width=c.width;s.height=Math.min(sliceH,c.height-y);s.getContext('2d').drawImage(c,0,-y);
     if(i||k)pdf.addPage();pdf.addImage(s.toDataURL('image/jpeg',.85),'JPEG',M,M,w,s.height*w/c.width);}}
  }
  pdf.save(file);
 }catch(e){alert('PDF తయారీలో సమస్య. మళ్ళీ ప్రయత్నించండి.');}
 finally{if(btn){btn.disabled=false;btn.textContent=old;}}
};
})();
