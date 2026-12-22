const finalCoverage=[
 ["calc",["2.2","2.4","2.5","2.6","3.2","3.3","3.4","3.5","3.6","3.7","4.1","4.2","4.3"],"",[]],
 ["physics",["22.2 · Forces in magnetic fields","23.1 · Charged particles in electromagnetic fields","26.1 · Atomic models","26.2 · Quantum perspectives of the atom","28.1 · Nuclear structure","28.2 · Subatomic particles"],"110–133, 198–267",[11,16]],
 ["arabic",["الكفاية النحوية · ص ١٩–٥٢","الكفاية الإملائية · ص ٦٠–٨٤","الكفاية القرائية · ص ٨٨–١٣٤"],"",[1,15]],
 ["english",["U2 W4 · The Bridge We Must Build","U3 W1 · Pulling Up Roots","U3 W2 · Shakespeare & Al-Khansa’s texts","U3 W3 · Quake Engineer Returns to Nepal to Learn from Disaster","U3 W4 · Poetry Collection"],"72–78, 93–103, 104–111, 112–121",[19,32]],
 ["biology",["18.1 · Botany","18.2 · Botany","18.3 · Botany","18.4 · Botany"],"68–105",[8,14]],
 ["chemistry",["20.5 · Polymers and applications","20.6 · Organic spectroscopy","21.1 · Biomolecules","21.2 · Biomolecules","21.3 · Biomolecules","21.4 · Biomolecules","22.1 · Nuclear chemistry","22.2 · Nuclear chemistry","22.3 · Nuclear chemistry"],"180–202, 206–235, 244–267",[12,18]]
];
const finalEvents=()=>events.filter(e=>e[2]==="Final");
const examName=e=>tr(subjects[e[5]]);
const examTime=e=>time(e[3])+" – "+time(e[4]);
const nextFinal=()=>finalEvents().find(upcoming);
function finalHome(){
 const f=nextFinal(),today=finals(date);
 if(!today&&(!f||nextDate!==f[0]||nextDate===date))return "";
 const liveExam=f&&f[0]===date&&min>=f[3],following=liveExam?finalEvents()[finalEvents().indexOf(f)+1]:null;
 if(!f)return card(heading(L("Finals complete","انتهت الاختبارات النهائية")));
 const label=liveExam?L("Exam in progress","الاختبار الحالي"):L("Next final","الاختبار القادم");
 return '<section class="hero">'+landscape()+'<div class="eyebrow">'+label+'</div><h1>'+examName(f)+'</h1><p>'+fmt(f[0])+' · <bdi>'+examTime(f)+'</bdi></p>'+
 (f[0]===date?'<div class="split"><b dir="ltr" class="clock" id="finalClock" data-end="'+(liveExam?f[4]:f[3])+'"></b><p>'+tr(liveExam?"Time left":"Starts in")+'</p></div>':'')+
 (following&&following[0]===date?'<div class="next">'+L("Next · ","التالي · ")+examName(following)+' · '+time(following[3])+'</div>':!liveExam&&f[3]===450?'<p>'+L("Arrive 7:00 · Hall 7:15","الحضور ٧:٠٠ · القاعة ٧:١٥")+'</p>':'')+'</section>';
}
function finalItems(i){
 const [id,topics,,ws]=finalCoverage[i];
 return topics.map((t,j)=>[id+"-"+(id==="calc"?t:j),t]).concat(ws.length?Array.from({length:ws[1]-ws[0]+1},(_,k)=>[id+"-ws"+(ws[0]+k),L("WS ","ورقة ")+(ws[0]+k)]):[]);
}
function revisionCount(items){return items.filter(([k])=>data.finalChecks?.[k]).length}
function revisionMeter(){
 const items=finalCoverage.flatMap((_,i)=>finalItems(i)),done=revisionCount(items);
 return '<div class="row"><b>'+L("Finals revision","مراجعة النهائيات")+'</b><b dir="ltr">'+done+' / '+items.length+'</b></div>'+practiceProgress(Math.round(100*done/items.length));
}
let openFinal=-1;
function showFinal(i){openFinal=i;academicGo(2);document.getElementById("fin"+i)?.scrollIntoView({block:"start"})}
function finalList(){
 return finalEvents().map((e,i)=>{
 const [id,topics,pages,ws]=finalCoverage[i],items=finalItems(i);
 const check=([key,t])=>'<label class="item"><input type="checkbox" '+(data.finalChecks?.[key]?'checked':'')+' onchange="finalCheck(\''+key+'\',this.checked)"><span dir="auto">'+esc(t)+'</span></label>';
 const warn=id==="english"?L('The PDF also lists “92–91”. Confirm this range with your teacher. Submission through worksheet 31 is homework.','ورد في الملف نطاق «٩٢–٩١». تأكد منه مع المعلم. تسليم الأوراق حتى ٣١ واجب منفصل.'):id==="calc"?L("Teacher’s lesson list overrides the PDF.","حسب تحديد المعلم بدلا من الملف."):"";
 return card('<details id="fin'+i+'" name="finalSection" '+(openFinal===i?'open':'')+' ontoggle="if(this.open)openFinal='+i+'"><summary><b>'+examName(e)+'</b> · '+fmt(e[0])+'<p><bdi>'+examTime(e)+'</bdi> · '+revisionCount(items)+'/'+items.length+'</p></summary>'+
 (pages?'<p>'+L('Pages ','الصفحات ')+'<bdi>'+pages+'</bdi></p>':'')+(warn?'<p>'+warn+'</p>':'')+
 '<div class="'+(id==="calc"?'academic-lessons':'')+'">'+items.slice(0,topics.length).map(check).join("")+'</div>'+
 (ws.length?'<h3>'+L("Worksheets","أوراق العمل")+'</h3><div class="academic-lessons">'+items.slice(topics.length).map(check).join("")+'</div>':'')+
 resumeButton(practiceBank(id+'-final'))+'<div class="actions">'+btn(L('Starter practice','تدريب مبدئي'),"startPractice('"+id+"-final',false,-1,false)","primary")+view()+'</div></details>')
 }).join('');
}
function finalsView(){
 return card(revisionMeter()+'<p>'+L("Arrive by 7:00 AM · Enter at 7:15 · Blue pens only","الحضور ٧:٠٠ · دخول القاعة ٧:١٥ · قلم أزرق جاف")+'</p><a href="finals.pdf" download="Grade 12 - Final Exam.pdf">'+L("Download exam schedule","تحميل جدول الاختبارات")+'</a>')+finalList()+'<details><summary>'+L('Personal dates','مواعيدي')+'</summary>'+finalDatesView()+'</details>';
}
function storeRun(){
 const r=practiceRun;if(!r)return;
 data.runs??={};
 if(r.done)delete data.runs[r.id];else data.runs[r.id]=JSON.parse(JSON.stringify(r));
 save();
}
function resumeRun(id){
 const r=data.runs?.[id];if(!r||!practiceBank(id))return;
 practiceRun=JSON.parse(JSON.stringify(r));academicTab=0;go(9);
}
function markReview(){
 const r=practiceRun,k=practiceKey(r.id,r.indices[r.index]);
 data.flags??={};if(data.flags[k])delete data.flags[k];else data.flags[k]=true;
 save();render(false);
}
function savedQuestions(){
 return F27_PRACTICE.map(b=>{
 const marked=b.questions.map((q,i)=>i).filter(i=>data.flags?.[practiceKey(b.id,i)]);
 return marked.length?card(heading(tr(b.title),btn(L("Review flagged","راجع المحدد")+" · "+marked.length,"startPractice('"+b.id+"',false,-2,false)","primary"))):""
 }).join("");
}
function resumeButton(b){
 const r=data.runs?.[b.id];
 return r&&!r.done?btn(L("Continue","استكمل")+" · "+(r.index+1)+"/"+r.indices.length,"resumeRun('"+b.id+"')","menu"):"";
}
function finalBankCard(b){
 const s=practiceStats(b),i=finalCoverage.findIndex(f=>f[0]+"-final"===b.id);
 return card(heading(examName(finalEvents()[i]),fmt(b.date))+resumeButton(b)+
 '<p>'+L("Starter practice · ","تدريب مبدئي · ")+s.correct+' / '+s.n+' · '+L("Readiness","الاستعداد")+' '+s.p+'%</p>'+practiceProgress(s.p)+
 '<div class="v3links">'+btn(L('Practice','تدريب'),"startPractice('"+b.id+"')","primary")+btn(L('Coverage','المطلوب'),"showFinal("+i+")")+'</div><details><summary>'+L("By topic","حسب الموضوع")+'</summary>'+heatmap(b)+'</details>');
}
// Original exercises grouped by skill. No assumed correspondence to textbook sections.
function addFinalBank(i,groups){
 const e=finalEvents()[i],questions=[];
 for(const [topic,rows] of groups)for(const line of rows){
 const [prompt,correct,x,y,why]=line.split('|');
 questions.push([topic,prompt,[correct,x,y],0,why||correct]);
 }
 F27_PRACTICE.push({id:finalCoverage[i][0]+'-final',date:e[0],title:e[1],final:true,questions});
}
