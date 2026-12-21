let academicTab=0, practiceRun=null;
const practiceBank = id=>F27_PRACTICE.find(b=>b.id===id);
const practiceKey=(id,i)=>id+":"+i;
const practiceAnswers=()=>data.practiceAnswers??={};
function practiceStats(b){
  const a=practiceAnswers(), n=b.questions.length;
  let tried=0,correct=0;
  b.questions.forEach((q,i)=>{const r=a[practiceKey(b.id,i)];if(r){tried++;if(r.choice===q[3])correct++;}});
  return {n,tried,correct,p:Math.round(correct/n*100)};
}
function practiceForDate(s){return F27_PRACTICE.find(b=>b.date===s);}
function academicGo(tab=0){academicTab=tab;practiceRun=null;if($("dialog").open)$("dialog").close();go(9);}
function academicShortcut(){
 const i=events.findIndex(e=>isQuiz(e)&&upcoming(e)),e=events[i];
 const buttons=e?'<div class="row"><div class="grow"><b>'+esc(tr(e[1]))+'</b><p>'+fmt(e[0])+'</p></div>'+btn(L("Materials","المواد"),(quizMaterials[e[0]]?"materialSheet":"quizSheet")+"("+i+")","primary")+'</div>':'';
 return card('<div class="row"><h3>'+L("School revision","مراجعة المدرسة")+'</h3>'+btn(L("Practice & finals","التدريب والنهائي"),"academicGo()","link")+'</div>'+buttons+'<p class="academic-note">'+L("English · Saleem wants worksheets through Worksheet 31.","الإنجليزي · سليم طلب أوراق العمل حتى ورقة ٣١.")+'</p>');
}
function startPractice(id,onlyMistakes=false){
 const b=practiceBank(id);if(!b)return;
 const indices=b.questions.map((_,i)=>i).filter(i=>!onlyMistakes||practiceAnswers()[practiceKey(id,i)]&&practiceAnswers()[practiceKey(id,i)].choice!==b.questions[i][3]);
 if(!indices.length)return;
 practiceRun={id,indices,index:0,chosen:null,correct:0,done:false};
 academicTab=0;if($("dialog").open)$("dialog").close();if(page!==9)go(9);else render();
}
function choosePractice(i){
 const r=practiceRun,b=r&&practiceBank(r.id);if(!r||r.done||r.chosen!==null||!b)return;
 const index=r.indices[r.index],q=b.questions[index];if(!Number.isInteger(i)||i<0||i>=q[2].length)return;
 r.chosen=i;r.correct+=Number(i===q[3]);practiceAnswers()[practiceKey(r.id,index)]={choice:i};save();render(false);
}
function nextPractice(){const r=practiceRun;if(!r||r.chosen===null||r.done)return;if(++r.index>=r.indices.length)r.done=true;else r.chosen=null;render(false);}
function practiceProgress(p){return '<div class="academic-progress" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p+'%"></i></div>';}
function bankCard(b){
 const s=practiceStats(b),topics=[...new Set(b.questions.map(q=>q[0]))];
 const i=events.findIndex(e=>e[0]===b.date&&isQuiz(e));
 return card(heading(tr(b.title),'<span class=tag>'+fmt(b.date)+'</span>')+'<p>'+esc(b.source)+'</p><div class="row"><b>'+L("Readiness","الاستعداد")+'</b><b>'+s.p+'%</b></div>'+practiceProgress(s.p)+'<p>'+s.correct+'/'+s.n+' '+L("mastered · "+s.tried+" attempted","متقنة · "+s.tried+" تمت محاولتها")+'</p><details><summary>'+L("Topic breakdown","المواضيع")+'</summary>'+topics.map(t=>{let a=0,n=0;b.questions.forEach((q,i)=>{if(q[0]===t){n++;if(practiceAnswers()[practiceKey(b.id,i)]?.choice===q[3])a++;}});return '<div class="row"><span>'+esc(t)+'</span><span>'+a+'/'+n+'</span></div>';}).join("")+'</details><div class=actions>'+btn(L(s.tried?"Practice again":"Start practice",s.tried?"تدرب مجدداً":"ابدأ التدريب"),"startPractice('"+b.id+"')","primary")+(i>=0?btn(L("Materials","المواد"),"quizSheet("+i+")"):"")+'</div>');
}
function practiceView(){
 const r=practiceRun;if(!r)return '<p>'+L("Readiness measures correct answers across each practice bank, not a predicted grade. Questions are original practice, not official exam questions.","الاستعداد يقيس الإجابات الصحيحة في بنك التدريب، وليس توقعاً لدرجة الاختبار. الأسئلة تدريبية وليست رسمية.")+'</p>'+F27_PRACTICE.map(bankCard).join("");
 const b=practiceBank(r.id);
 if(r.done)return card(heading(L("Practice complete","انتهى التدريب"))+'<h1>'+r.correct+' / '+r.indices.length+'</h1><p>'+L("Review your missed questions in the mistake book.","راجع الأسئلة الخاطئة في دفتر الأخطاء.")+'</p>'+practiceProgress(practiceStats(b).p)+'<p>'+L("Readiness","الاستعداد")+' · '+practiceStats(b).p+'%</p><div class=actions>'+btn(L("Mistake book","دفتر الأخطاء"),"academicGo(1)","primary")+btn(L("All practice","كل التدريبات"),"academicGo(0)")+'</div>');
 const q=b.questions[r.indices[r.index]];
 return card(heading(tr(b.title),btn(L("Exit","خروج"),"academicGo(0)","link"))+'<p>'+esc(q[0])+' · '+(r.index+1)+' / '+r.indices.length+'</p>'+practiceProgress(Math.round(r.index/r.indices.length*100))+'<h2 class=academic-question>'+esc(q[1])+'</h2>'+q[2].map((a,i)=>'<button class="academic-option '+(r.chosen!==null?(i===q[3]?'correct':i===r.chosen?'incorrect':''):'')+'" '+(r.chosen!==null?'disabled':'onclick="choosePractice('+i+')"')+'>'+esc(a)+'</button>').join("")+(r.chosen!==null?'<div class="academic-feedback" role="status"><b>'+L(r.chosen===q[3]?"Correct":"Not quite",r.chosen===q[3]?"صحيح":"غير صحيح")+'</b><p>'+esc(q[4])+'</p></div>'+btn(L(r.index===r.indices.length-1?"Finish":"Next",r.index===r.indices.length-1?"إنهاء":"التالي"),"nextPractice()","primary"):""));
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
 return card(heading(L("Final exams","الاختبارات النهائية"),'<span class=tag>Jan 3–6</span>')+'<p>'+L("Individual exam dates have not been confirmed here.","لم تؤكد مواعيد كل اختبار هنا.")+'</p>')+card(heading(tr(f.title),'<span class=tag>'+n+'/'+all.length+'</span>')+practiceProgress(Math.round(n/all.length*100))+'<p>'+L("Confirmed syllabus · teacher-provided lesson numbers.","الدروس المحددة من المعلم.")+'</p>'+f.chapters.map(([ch,lessons])=>'<h3>'+L("Chapter ","الفصل ")+ch+'</h3><div class="academic-lessons">'+lessons.map(l=>'<label class="item"><input type=checkbox '+(checks[f.id+"-"+l]?'checked':'')+' onchange="finalCheck(\''+f.id+'-'+l+'\',this.checked)"> <span>'+L("Lesson ","الدرس ")+l+'</span></label>').join("")+'</div>').join("")+'<p>'+L("A targeted practice test will be added after the lesson content is available.","سيضاف تدريب مخصص بعد توفر محتوى الدروس.")+'</p>')+card(heading(L("English","الإنجليزي"))+'<p>'+L("Saleem wants worksheets through Worksheet 31.","سليم طلب أوراق العمل حتى ورقة ٣١.")+'</p>');
}
function academicPage(){
 return '<div class="academic-tabs actions">'+[L("Practice","التدريب"),L("Mistake book","دفتر الأخطاء"),L("Finals","النهائي")].map((t,i)=>btn(t,"academicGo("+i+")",academicTab===i?"primary":"")).join("")+'</div>'+[practiceView,mistakeBook,finalsView][academicTab]();
}
function widgetSettings(){
 return '<hr><h3>'+L("Download widgets","تنزيل الويدجت")+'</h3><p>'+L("See the public F27 timetable and next quiz without opening the app.","شاهد جدول F27 والاختبار القادم دون فتح التطبيق.")+'</p>'+[
 ["Mac","widgets/F27-Mac.zip",L("Requires Übersicht. Extract the ZIP, move F27.jsx into the widgets folder, and refresh widgets.","يتطلب Übersicht. فك الضغط وانقل F27.jsx إلى مجلد الويدجت.")],
 ["Windows","widgets/F27-Windows.zip",L("Requires Rainmeter. Extract F27 into Documents/Rainmeter/Skins, refresh all, then load F27.ini.","يتطلب Rainmeter. فك الضغط في مجلد Skins ثم حدّث الويدجت وشغّل F27.ini.")],
 ["iPhone","widgets/F27-iPhone.js",L("Install Scriptable, create a script, paste the code, then add its medium Home Screen widget and select F27.","ثبّت Scriptable وأنشئ سكربت والصق الكود ثم أضف ويدجت متوسطاً واختر F27.")]
 ].map(([name,url,desc])=>'<div class="academic-widget"><b>'+name+'</b><p>'+desc+'</p><div class=actions><a href="'+url+'" download>'+L("Download","تنزيل")+'</a>'+(name==="iPhone"?btn(L("Copy script","نسخ الكود"),"copyWidgetScript()"):"")+'</div></div>').join("");
}
async function copyWidgetScript(){try {const r=await fetch("widgets/F27-iPhone.js");if(!r.ok)throw Error();const code=await r.text();modal(heading("F27 · Scriptable",closeBtn())+'<p>'+L("Copy this into a new Scriptable script named F27.","انسخ الكود إلى سكربت جديد باسم F27.")+'</p><textarea id="widgetCode" readonly rows="9">'+esc(code)+'</textarea>'+btn(L("Copy","نسخ"),"copyWidgetText()","primary"));}catch{alert("Could not load the script. Try downloading it.");}}
async function copyWidgetText(){const x=$("#widgetCode");try{await navigator.clipboard.writeText(x.value);alert("Copied");}catch{x.focus();x.select();}}
