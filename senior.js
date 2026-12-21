// Approved class yearbook photos. Only the selected crops are included.
const SENIORS = [
 ["Abdullah Almalky","almalky"],
 ["Abdulqadir Taibah","taibah"],
 ["Abdulelah Mandorah","mandorah"],
 ["Abdulrahman Rajab","rajab"],
 ["Qusay Alharbi","alharbi"],
 ["Ahmad Saggat","saggat"],
 ["Khalid Azhar","azhar"],
 ["Yousef Kuwair","kuwair"],
 ["Faris Alkurbi","alkurbi"],
 ["Eyad Alsalahi","alsalahi"],
 ["Hashem Alzaidi","alzaidi"],
 ["Joud Sindi","sindi"],
 ["Jameel Siraj Alddin","sirajalddin"],
 ["Othman Fallatah","fallatah"],
 ["Saeed Saifuddin","saifuddin"],
 ["Waheed Qutub","qutub"],
 ["Youssef Qashou","qashou"]
];
const seniorCap = () => '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5m4-2v6"/></svg>';
const seniorDialog = () => document.getElementById("seniorDialog");
let seniorIndex=-1, seniorScroll=0, seniorAnimation=0, seniorPointer=null;
function seniorImage(id){return "seniors/"+id+".webp";}
function openSeniorBoard(){
 const d=seniorDialog();
 if(!d)return;
 seniorIndex=-1;seniorScroll=0;
 renderSeniorBoard();
 if(!d.open)d.showModal();
 d.scrollTop=0;
 d.querySelector(".senior-close")?.focus();
 seniorParticles("confetti");
}
function renderSeniorBoard(){
 const d=seniorDialog();
 if(!d)return;
 d.classList.toggle("senior-viewer",seniorIndex>=0);
 const close='<button class="senior-close bare" aria-label="'+L("Close senior board","إغلاق لوحة التخرج")+'" onclick="seniorDialog().close()">✕</button>';
 if(seniorIndex<0){
   d.innerHTML='<div class="senior-content"><div class="senior-top"><span class="senior-school">FAKIEH</span>'+close+'</div><div class="senior-heading">'+seniorCap()+'<h1>'+L("Class of 2027","دفعة ٢٠٢٧")+'</h1><p>'+L("Where it all began.","هنا كانت البداية.")+'</p></div><div class="senior-grid">'+SENIORS.map(([name,id],i)=>'<button type="button" class="senior-card" data-senior="'+i+'" onclick="openSeniorPhoto('+i+')" aria-label="'+esc(name)+'"><img src="'+seniorImage(id)+'" alt="" width="250" height="250" decoding="async"><span>'+esc(name)+'</span></button>').join("")+'</div></div><canvas class="senior-particles" aria-hidden="true"></canvas>';
 }else{
   const [name,id]=SENIORS[seniorIndex];
   d.innerHTML='<div class="senior-content"><div class="senior-top"><button class="senior-back bare" onclick="backSeniorBoard()" aria-label="'+L("Back to yearbook","العودة إلى الصور")+'">←</button><span class="senior-school">'+(seniorIndex+1)+' / '+SENIORS.length+'</span>'+close+'</div><div class="senior-photo-stage"><button class="senior-arrow prev" onclick="stepSenior(-1)" aria-label="'+L("Previous photo","الصورة السابقة")+'">‹</button><img class="senior-large" src="'+seniorImage(id)+'" alt="'+esc(name)+'" draggable="false"><button class="senior-arrow next" onclick="stepSenior(1)" aria-label="'+L("Next photo","الصورة التالية")+'">›</button></div><h2 class="senior-person">'+esc(name)+'</h2><p class="senior-swipe">'+L("Swipe to see more","اسحب لرؤية المزيد")+'</p></div><canvas class="senior-particles" aria-hidden="true"></canvas>';
   const stage=d.querySelector(".senior-photo-stage");
   stage.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;seniorPointer={id:e.pointerId,x:e.clientX,y:e.clientY};stage.setPointerCapture?.(e.pointerId);});
   stage.addEventListener("pointerup",e=>{if(seniorPointer?.id!==e.pointerId)return;const dx=e.clientX-seniorPointer.x,dy=e.clientY-seniorPointer.y;seniorPointer=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.2)stepSenior(dx<0?1:-1);});
   stage.addEventListener("pointercancel",()=>{seniorPointer=null;});
 }
}
function openSeniorPhoto(i){
 if(!Number.isInteger(i)||i<0||i>=SENIORS.length)return;
 const d=seniorDialog();seniorScroll=d.scrollTop;seniorIndex=i;renderSeniorBoard();d.scrollTop=0;
 d.querySelector(".senior-back")?.focus();
 playSeniorEasterEgg();
}
function stepSenior(delta){
 if(seniorIndex<0)return;
 seniorIndex=(seniorIndex+delta+SENIORS.length)%SENIORS.length;
 renderSeniorBoard();seniorDialog().scrollTop=0;
 playSeniorEasterEgg();
}
function backSeniorBoard(){
 const i=seniorIndex;seniorIndex=-1;renderSeniorBoard();seniorDialog().scrollTop=seniorScroll;
 seniorDialog().querySelector('[data-senior="'+i+'"]')?.focus({preventScroll:true});
}
function playSeniorEasterEgg(){
 const id=SENIORS[seniorIndex]?.[1];
 if(id==="alharbi")seniorParticles("snow");
 if(id==="taibah")seniorParticles("stars");
}
function seniorParticles(kind){
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 cancelAnimationFrame(seniorAnimation);
 const canvas=seniorDialog().querySelector(".senior-particles");
 if(!canvas)return;
 const width=window.innerWidth,height=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=width*dpr;canvas.height=height*dpr;
 const ctx=canvas.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);
 const colors=kind==="stars"?["#ffe2a0","#fffafa","#c3cad8","#f6bc64"]:kind==="snow"?["#ffffff","#d9eeff","#f1f7ff"]:["#eed08d","#e7a8ba","#b7d5c6","#c9c9ea","#fff5d6","#8db6e8"];
 const ps=Array.from({length:kind==="snow"?65:90},()=>({x:Math.random()*width,y:Math.random()*height*.65-height*.65,v:height*(.52+Math.random()*.82),dx:(Math.random()-.5)*150,size:3+Math.random()*5,angle:Math.random()*6.28,spin:(Math.random()-.5)*6,color:colors[Math.floor(Math.random()*colors.length)]}));
 const started=performance.now(),duration=1000;
 function frame(now){
  if(!canvas.isConnected)return;
  const elapsed=Math.min((now-started)/1000,1);
  ctx.clearRect(0,0,width,height);
  ctx.globalAlpha=Math.min(1,(1-elapsed)*4);
  for(const p of ps){ctx.save();ctx.translate(p.x+p.dx*elapsed+Math.sin(elapsed*5+p.angle)*12,p.y+p.v*elapsed);ctx.rotate(p.angle+p.spin*elapsed);ctx.fillStyle=p.color;
    if(kind==="snow"){ctx.beginPath();ctx.arc(0,0,p.size*.55,0,Math.PI*2);ctx.fill();}
    else if(kind==="stars"){ctx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?p.size*.43:p.size;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();}
    else ctx.fillRect(-p.size*.5,-p.size*.8,p.size,p.size*1.6);
    ctx.restore();
  }
  if(now-started<duration)seniorAnimation=requestAnimationFrame(frame);else ctx.clearRect(0,0,width,height);
 }
 seniorAnimation=requestAnimationFrame(frame);
}
document.addEventListener("keydown",e=>{
 const d=seniorDialog();if(!d?.open||seniorIndex<0)return;
 if(e.key==="ArrowRight"){e.preventDefault();stepSenior(1);}
 if(e.key==="ArrowLeft"){e.preventDefault();stepSenior(-1);}
});
