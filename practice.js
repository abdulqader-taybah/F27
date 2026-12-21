let academicTab=0, practiceRun=null;
const practiceBank = id=>F27_PRACTICE.find(b=>b.id===id);
// Changed history prompts must not inherit a grade for a different question.
const practiceKey=(id,i)=>id+":"+(id==="history-3"&&[10,11,13,24].includes(i)?"rev2:":"")+i;
const worksheetRanges={"history-3":[9,23],"tafsir-3":[10,50],"french-3":[10,60]};
function sheetRef(b,i){
 const [first,count]=worksheetRanges[b.id], k=i-first;
 if(k<0||k>=count)return "";
 if(b.id==="french-3"){
   const n=k%15+1;
   return k<45?"ABCD"[Math.floor(k/15)]+" · Q"+n:"D"+(n>10?2:1)+" · Q"+(n>10?n-10:n);
 }
 const pos=b.id==="tafsir-3"?k%10:k<9?k:k<16?k-9:k-16;
 const boundary=b.id==="tafsir-3"?5:k<9?6:5;
 return (b.questions[i][2].length===2?L("True / False","صح أو خطأ"):L("Choice","اختيار"))+" · "+(pos%boundary+1);
}
function worksheetOrder(b,i){
 const q=b.questions[i],a=q[2].map((_,j)=>j);
 if(a.length===2)return a;
 const k=i-worksheetRanges[b.id][0];
 const answerPositions={
 "history-3":[0,1,1,0,0,2,null,null,null,2,1,0,0,0,null,null,null,null,null,null,null,2,0],
 "tafsir-3":[1,2,2,2,1,null,null,null,null,null,2,2,1,1,2,null,null,null,null,null,1,1,1,2,3,null,null,null,null,null,2,1,3,1,2,null,null,null,null,null,1,2,1,2,2],
 "french-3":[1,1,2,0,1,1,2,2,1,1,3,1,3,1,3]};
 const slot=answerPositions[b.id][k];
 if(slot==null)return shuffled(a);
 a.splice(slot,0,a.shift());return a;
}
const practiceAnswers=()=>data.practiceAnswers??={};
function practiceStats(b){
  const a=practiceAnswers(), n=b.questions.length;
  let tried=0,correct=0;
  b.questions.forEach((q,i)=>{const r=a[practiceKey(b.id,i)];if(r){tried++;if(r.choice===q[3])correct++;}});
  const topics=topicRows(b).filter(t=>t.g!==0||!originalLengths[b.id]);
  const p=topics.length?Math.round(100*topics.reduce((sum,t)=>sum+t.correct/t.n,0)/topics.length):0;
  return {n,tried,correct,p};
}
function practiceForDate(s){return F27_PRACTICE.find(b=>b.date===s);}
function academicGo(tab=0){academicTab=tab;practiceRun=null;if($("dialog").open)$("dialog").close();go(9);}
function academicShortcut(){
 const i=events.findIndex(e=>isQuiz(e)&&upcoming(e)),e=events[i];
 const buttons=e?'<div class="row"><div class="grow"><b>'+esc(tr(e[1]))+'</b><p>'+fmt(e[0])+'</p></div>'+btn(L("Materials","المواد"),(quizMaterials[e[0]]?"materialSheet":"quizSheet")+"("+i+")","primary")+'</div>':'';
 return card('<div class="row">'+btn(icon("book")+L("Practice & finals","التدريب والنهائي"),"academicGo()","link")+btn(L("Study","مذاكرة"),"studyTab=0;go(5)","link")+'</div>'+buttons+(date<="2027-01-06"?'<p class="academic-note">'+L('English · Saleem requires worksheets through 31.','الإنجليزي · سليم طلب أوراق العمل حتى ورقة ٣١.')+'</p>':''));
}
const originalLengths={"history-3":9,"tafsir-3":10,"french-3":10};
function practiceGroup(b,i){return i<(originalLengths[b.id]||0)?L("Extra practice","تدريب إضافي"):b.questions[i][0];}
function shuffled(values){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startPractice(id,onlyMistakes=false,group=-1,worksheet=!onlyMistakes&&group===-1){
 const b=practiceBank(id);if(!b)return;
 const groups=[...new Set(b.questions.map((_,i)=>practiceGroup(b,i)))];
 const [first,count]=worksheetRanges[id];
 const indices=worksheet?Array.from({length:count},(_,i)=>first+i):shuffled(b.questions.map((_,i)=>i).filter(i=>(group<0||practiceGroup(b,i)===groups[group])&&(!onlyMistakes||practiceAnswers()[practiceKey(id,i)]&&practiceAnswers()[practiceKey(id,i)].choice!==b.questions[i][3])));
 if(!indices.length)return;
 practiceRun={id,worksheet,indices,index:0,chosen:null,correct:0,done:false,order:{}};
 academicTab=0;scrollTo(0,0);if($("dialog").open)$("dialog").close();if(page!==9)go(9);else render();
}
function choosePractice(i){
 const r=practiceRun,b=r&&practiceBank(r.id);if(!r||r.done||r.chosen!==null||!b)return;
 const index=r.indices[r.index],q=b.questions[index];if(!Number.isInteger(i)||i<0||i>=q[2].length)return;
 r.chosen=i;r.correct+=Number(i===q[3]);practiceAnswers()[practiceKey(r.id,index)]={choice:i};save();render(false);
}
function practiceTextChoice(){
 const r=practiceRun,b=r&&practiceBank(r.id);
 if(!r||r.done||r.chosen!==null||!b)return;
 const q=b.questions[r.indices[r.index]],input=$("#practiceText"),v=input?.value?.trim();
 if(!v)return;
 const norm=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," ");
 const good=[q[2][0],...(q[6]||[])].some(t=>norm(t)===norm(v));
 choosePractice(good?0:1);
}
function nextPractice(){const r=practiceRun;if(!r||r.chosen===null||r.done)return;if(++r.index>=r.indices.length)r.done=true;else r.chosen=null;scrollTo(0,0);render(false);}
function practiceProgress(p){return '<div class="academic-progress" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p+'%"></i></div>';}
function bankCard(b){
 const s=practiceStats(b),i=events.findIndex(e=>e[0]===b.date&&isQuiz(e));
 return card(heading(esc(tr(b.title)),'<span class="tag">'+fmt(b.date)+'</span>')+
 '<div class="row"><p>'+L("Readiness","الاستعداد")+'</p><b>'+s.p+'%</b></div>'+practiceProgress(s.p)+
 '<p>'+L(s.correct+' correct · '+(s.tried-s.correct)+' missed · '+(s.n-s.tried)+' unseen',s.correct+' صحيحة · '+(s.tried-s.correct)+' أخطاء · '+(s.n-s.tried)+' متبقية')+'</p>'+
 '<div class="v3links">'+btn(L("Worksheet · ","الورقة · ")+worksheetRanges[b.id][1],"startPractice('"+b.id+"')","primary")+(i>=0?btn(L("Original files","الملفات الأصلية"),"materialSheet("+i+")"):"")+'</div>'+
 '<details class="bank-detail"><summary>'+L('By topic','حسب الموضوع')+'</summary>'+btn(L('Mixed practice with extras','تدريب عشوائي مع الإضافات'),"startPractice('"+b.id+"',false,-1,false)", 'link')+heatmap(b)+(b.note?'<p>'+esc(L(b.note,b.id==='history-3'?'الحل من نموذج منشور مطابق، وليس من المعلم. راجع ص ٧ مع معلمك.':'اعتمدنا حلول المعلم للأوراق ٩–١٢، وإجابات الورقة ١٣ مستنتجة.'))+'</p>':'')+'</details>');
}
function practiceView(){
 const r=practiceRun;if(!r)return '<p class="practice-caption">'+L("Worksheet mode follows the original order with reworded questions. Mixed practice is under By topic.","الأسئلة بصياغة جديدة وبترتيب الورقة الأصلية. للتدريب العشوائي اختر حسب الموضوع.")+'</p>'+F27_PRACTICE.map(bankCard).join("");
 const b=practiceBank(r.id);
 if(r.done)return card(heading(L("Practice complete","انتهى التدريب"))+'<h1>'+r.correct+' / '+r.indices.length+'</h1><p>'+L("Review your missed questions in the mistake book.","راجع الأسئلة الخاطئة في دفتر الأخطاء.")+'</p>'+practiceProgress(practiceStats(b).p)+'<p>'+L("Readiness","الاستعداد")+' · '+practiceStats(b).p+'%</p>'+heatmap(b)+'<div class=actions>'+btn(L("Mistake book","دفتر الأخطاء"),"academicGo(1)","primary")+btn(L("All practice","كل التدريبات"),"academicGo(0)")+'</div>');
 const qi=r.indices[r.index],q=b.questions[qi];
 const matching=r.worksheet&&b.id==="french-3"&&qi>=55;
 const set=matching?(qi<65?[55,56,57,58,59,60,61,62,63,64]:[67,68,65,69,66]):[];
 const order=r.order[qi]??=(r.worksheet?worksheetOrder(b,qi):q[5]==="text"?[0,1]:shuffled(q[2].map((_,i)=>i)));
 const options=q[5]==="text"?(r.chosen===null?'<form class="practice-text" onsubmit="event.preventDefault();practiceTextChoice()"><input id="practiceText" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="'+L("Type your answer","اكتب إجابتك")+'" required><button class="primary">'+L("Check answer","تحقق")+'</button></form>':'<p>'+L("Correct answer: ","الإجابة الصحيحة: ")+esc(q[2][0])+'</p>') : matching?set.map((j,k)=>{
 const choice=j===qi?0:1;
 return '<button class="academic-option '+(r.chosen===null?'':j===qi?'correct':r.matchPick===k?'incorrect':'')+'" '+(r.chosen!==null?'disabled':'onclick="practiceRun.matchPick='+k+';choosePractice('+choice+')"')+'>'+String.fromCharCode(65+k)+') '+esc(b.questions[j][2][0])+'</button>';
 }).join(''):order.map(i=>'<button dir="auto" class="academic-option '+(r.chosen!==null?(i===q[3]?'correct':i===r.chosen?'incorrect':''):'')+'" '+(r.chosen!==null?'disabled':'onclick="choosePractice('+i+')"')+'>'+esc(q[2][i])+'</button>').join("");
 return card(heading(tr(b.title),btn(L("Exit","خروج"),"academicGo(0)","link"))+'<p>'+esc(q[0])+(r.worksheet?' · '+sheetRef(b,qi):'')+' · '+(r.index+1)+' / '+r.indices.length+'</p>'+practiceProgress(Math.round(r.index/r.indices.length*100))+'<h2 dir=auto class=academic-question>'+esc(q[1])+'</h2>'+options+originalFor(b,qi)+(r.chosen!==null?'<div class="academic-feedback" role="status"><b>'+L(r.chosen===q[3]?"Correct":"Not quite",r.chosen===q[3]?"صحيح":"غير صحيح")+'</b><p>'+esc(q[4])+'</p></div>'+btn(L(r.index===r.indices.length-1?"Finish":"Next",r.index===r.indices.length-1?"إنهاء":"التالي"),"nextPractice()","primary"):""));
}
function mistakeBook(){
 let count=0;const cards=F27_PRACTICE.map(b=>{
 const missed=b.questions.map((q,i)=>({q,i})).filter(({q,i})=>practiceAnswers()[practiceKey(b.id,i)]&&practiceAnswers()[practiceKey(b.id,i)].choice!==q[3]);count+=missed.length;
 return missed.length?card(heading(tr(b.title),btn(L("Retry mistakes","أعد المحاولة"),"startPractice('"+b.id+"',true)","primary"))+missed.map(({q,i})=>'<div class="academic-mistake"><b>'+esc(q[1])+'</b><p>'+L("Correct answer: ","الإجابة الصحيحة: ")+esc(q[2][q[3]])+'</p><p>'+esc(q[4])+'</p></div>').join("")):"";
 }).join("");
 return count?cards:card('<h3>'+L("No unresolved mistakes","لا أخطاء حالياً")+'</h3><p>'+L("Missed practice questions appear here. Correct them to clear them.","تظهر الأسئلة الخاطئة هنا حتى تجيب عنها بشكل صحيح.")+'</p>'+btn(L("Start practice","ابدأ التدريب"),"academicGo(0)","primary"));
}
function finalCheck(id,value){(data.finalChecks??={})[id]=value;save();render(false);}
function finalsView(){
 const f=F27_FINALS[0], all=f.chapters.flatMap(c=>c[1]), checks=data.finalChecks||{}, n=all.filter(l=>checks[f.id+"-"+l]).length;
 return finalDatesView()+card(heading(tr(f.title),'<span class=tag>'+n+'/'+all.length+'</span>')+practiceProgress(Math.round(n/all.length*100))+'<p>'+L("Confirmed syllabus · teacher-provided lesson numbers.","الدروس المحددة من المعلم.")+'</p>'+f.chapters.map(([ch,lessons])=>'<h3>'+L("Chapter ","الفصل ")+ch+'</h3><div class="academic-lessons">'+lessons.map(l=>'<label class="item"><input type=checkbox '+(checks[f.id+"-"+l]?'checked':'')+' onchange="finalCheck(\''+f.id+'-'+l+'\',this.checked)"> <span>'+L("Lesson ","الدرس ")+l+'</span></label>').join("")+'</div>').join("")+'<p>'+L("A targeted practice test will be added after the lesson content is available.","سيضاف تدريب مخصص بعد توفر محتوى الدروس.")+'</p>')+card(heading(L("English","الإنجليزي"))+'<p>'+L("Saleem wants worksheets through Worksheet 31.","سليم طلب أوراق العمل حتى ورقة ٣١.")+'</p>');
}
function academicPage(){
 return '<div class="academic-tabs actions">'+[L("Practice","التدريب"),L("Mistake book","دفتر الأخطاء"),L("Finals","النهائي")].map((t,i)=>btn(t,"academicGo("+i+")",academicTab===i?"primary":"")).join("")+'</div>'+[practiceView,mistakeBook,finalsView][academicTab]();
}
function widgetSettings(){
 return '<p>'+L("See the public F27 timetable and next quiz without opening the app.","شاهد جدول F27 والاختبار القادم دون فتح التطبيق.")+'</p>'+[
 ["Mac","widgets/F27-Mac.zip",L("Requires Übersicht. Extract the ZIP, move F27.jsx into the widgets folder, and refresh widgets.","يتطلب Übersicht. فك الضغط وانقل F27.jsx إلى مجلد الويدجت.")],
 ["Windows","widgets/F27-Windows.zip",L("Requires Rainmeter. Extract F27 into Documents/Rainmeter/Skins, refresh all, then load F27.ini.","يتطلب Rainmeter. فك الضغط في مجلد Skins ثم حدّث الويدجت وشغّل F27.ini.")],
 ["iPhone","widgets/F27-iPhone.js",L("Install Scriptable, create a script, paste the code, then add its medium Home Screen widget and select F27.","ثبّت Scriptable وأنشئ سكربت والصق الكود ثم أضف ويدجت متوسطاً واختر F27.")]
 ].map(([name,url,desc])=>'<div class="academic-widget"><b>'+name+'</b><p>'+desc+'</p><div class=actions><a href="'+url+'" download>'+L("Download","تنزيل")+'</a>'+(name==="iPhone"?btn(L("Copy script","نسخ الكود"),"copyWidgetScript()"):"")+'</div></div>').join("");
}
async function copyWidgetScript(){try {const r=await fetch("widgets/F27-iPhone.js");if(!r.ok)throw Error();const code=await r.text();modal(heading("F27 · Scriptable",closeBtn())+'<p>'+L("Copy this into a new Scriptable script named F27.","انسخ الكود إلى سكربت جديد باسم F27.")+'</p><textarea id="widgetCode" readonly rows="9">'+esc(code)+'</textarea>'+btn(L("Copy","نسخ"),"copyWidgetText()","primary"));}catch{alert("Could not load the script. Try downloading it.");}}
async function copyWidgetText(){const x=$("#widgetCode");try{await navigator.clipboard.writeText(x.value);alert("Copied");}catch{x.focus();x.select();}}
