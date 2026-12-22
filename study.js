// Study data is derived from saved attempts on this device.
function topicRows(b){
 const groups=new Map();
 b.questions.forEach((q,i)=>{
   const label=practiceGroup(b,i);
   if(!groups.has(label)) groups.set(label,{label,b,g:groups.size,n:0,correct:0,missed:0});
   const row=groups.get(label),a=practiceAnswers()[practiceKey(b.id,i)];
   row.n++;
   if(a) row[a.choice===q[3]?'correct':'missed']++;
 });
 return Array.from(groups.values());
}
function heatmap(b){
 return '<div class="topic-grid">'+topicRows(b).map(r=>{
  const seen=r.correct+r.missed, pct=Math.round(100*r.correct/r.n);
  const level=!seen?'new':r.missed?'review':pct===100?'done':'partial';
  return '<button class="topic '+level+'" onclick="startPractice(\''+b.id+'\',false,'+r.g+')"><span dir="auto">'+esc(r.label)+'</span><strong>'+r.correct+' / '+r.n+'</strong><small>'+(r.missed?L(r.missed+' to retry',r.missed+' للمراجعة'):!seen?L('Unseen','لم تبدأ'):pct===100?L('Complete','مكتمل'):L('In progress','قيد التدريب'))+'</small></button>';
 }).join('')+'</div>';
}
function smartStudy(){
 const rows=F27_PRACTICE.flatMap(topicRows).filter(r=>r.correct<r.n);
 const rank=r=>r.missed?0:r.b.date>=date?1:2;
 rows.sort((a,b)=>rank(a)-rank(b)||b.missed/(b.correct+b.missed||1)-a.missed/(a.correct+a.missed||1)||a.b.date.localeCompare(b.b.date)||Number(!a.g)-Number(!b.g)||b.missed-a.missed);
 const r=rows[0];
 const pick=r?'<div class="focus-pick"><small>'+esc(tr(r.b.title))+'</small><h2 dir="auto">'+esc(r.label)+'</h2><p>'+(r.missed?L(r.missed+' missed · retry these first',r.missed+' أخطاء للمراجعة أولاً'):L((r.n-r.correct)+' unanswered questions', (r.n-r.correct)+' أسئلة متبقية'))+'</p>'+btn(r.missed?L('Retry mistakes','راجع الأخطاء'):L('Start practice','ابدأ التدريب'),"startPractice('"+r.b.id+"',"+!!r.missed+","+r.g+")","primary")+'</div>':card(heading(L('All sections complete','أنهيت كل الأقسام'))+btn(L('Review again','تدرب مجددا'),'academicGo()'));
 return pick+card(heading(L('Topic mastery','إتقان المواضيع'))+'<p>'+L('Correct answers out of all questions. Tap a topic to practise.','الإجابات الصحيحة من مجموع الأسئلة. اختر موضوعا للتدريب.')+'</p>'+F27_PRACTICE.map(b=>{
 const s=practiceStats(b);
 return '<details class="bank-detail"><summary>'+esc(tr(b.title))+' · '+s.p+'%</summary>'+heatmap(b)+'</details>'
 }).join(''))+btn(L('Practice & finals','التدريب والنهائي')+icon('right'),'academicGo()','menu');
}
function study(){
 return tabs([L('Smart Study','مذاكرة ذكية'),L('Focus','تركيز'),L('Notes','ملاحظات')],studyTab,'studyTab')+
 (studyTab===0?smartStudy():studyTab===1?'<section class="focus-clock"><h2>'+L('Focus timer','مؤقت التركيز')+'</h2><div id="timer" dir="ltr"></div><div class="actions">'+[25,50,5].map(m=>btn(m===5?L('5 min break','راحة ٥ دقائق'):m+L(' min',' دقيقة'),'reset('+m*60+')')).join('')+'</div>'+btn(end?L('Pause','إيقاف مؤقت'):L('Start','ابدأ'),'toggleTimer()','primary')+'</section>':
 card('<details '+(!data.notes.length?'open':'')+'><summary>'+L('New note','ملاحظة جديدة')+'</summary>'+form('notes',field(L('Title','العنوان'),'title')+select('Subject','kind',[...tests,...subjects])+'<label>'+L('Note','الملاحظة')+'<textarea name=body required></textarea></label>','Save')+'</details>')+
 data.notes.map((n,i)=>card('<details><summary dir="auto">'+esc(n.title)+'</summary><p>'+esc(tr(n.kind))+'</p><div class="note-body" dir="auto" data-raw>'+esc(n.body)+'</div>'+remove('notes',i)+'</details>')).reverse().join(''));
}
function scoreFields(topics){
 return '<details><summary>'+L('Section scores (optional)','درجات الأقسام (اختياري)')+'</summary><div class="split-fields">'+topics.map(t=>field(tr(t)+' %',t,'number','','min=0 max=100 step=any')).join('')+'</div></details>'
}
function sectionTrends(topics,scores){
 const charts=topics.map(t=>{
 const rows=scores.filter(s=>s[t]!==''&&s[t]!=null&&Number.isFinite(+s[t])&&+s[t]>=0&&+s[t]<=100).sort((a,b)=>a.date.localeCompare(b.date)).slice(-6);
 if(!rows.length)return '';
 const last=rows.at(-1),delta=rows.length>1?Math.round((last[t]-rows.at(-2)[t])*10)/10:null;
 return '<div class="trend"><div class="row"><b>'+tr(t)+'</b><b dir="ltr">'+(+last[t])+'%'+(delta===null?'':' · '+(delta>0?'+':'')+delta+L(' pts',' نقطة'))+'</b></div><div class="bars" dir="ltr">'+rows.map(s=>'<div><small>'+Number(s[t])+'</small><i style="height:'+Math.max(1,Number(s[t])*.64)+'px"></i><small>'+esc(s.date.slice(5).replace('-','/'))+'</small></div>').join('')+'</div></div>'
 }).join('');
 return charts?card(heading(L('Section progress','تقدم الأقسام'))+charts):'';
}
function personalFinals(){
 return Object.entries(data.finalDates||{}).filter(([i,d])=>Number.isInteger(+i)&&String(+i)===i&&subjects[i]&&typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(+dt(d))).sort((a,b)=>a[1].localeCompare(b[1]));
}
function saveFinal(e){
 e.preventDefault();
 const f=new FormData(e.target);
 (data.finalDates??={})[f.get('subject')]=f.get('day');
 save();render(false);
}
function finalDatesView(){
 return card(heading(L('Final exams','الاختبارات النهائية'),'<span class="tag">'+L('Dec 31 – Jan 6','٣١ ديسمبر – ٦ يناير')+'</span>')+
 '<p>'+L('Official finals take priority over personal dates.','الأولوية للجدول الرسمي.')+'</p>'+
 personalFinals().map(([i,d])=>'<div class="item"><div class="grow"><b>'+tr(subjects[i])+'</b><p>'+fmt(d)+'</p></div><b>'+(diff(d)<0?L('Past','انتهى'):diff(d)===0?tr('Today'):diff(d)+L('d',' يوم'))+'</b>'+btn(L('Remove','حذف'),'delete data.finalDates['+(+i)+'];save();render(false)','link')+'</div>').join('')+
 '<details><summary>'+L('Set a final date','حدد موعد اختبار')+'</summary><form onsubmit="saveFinal(event)"><label>'+tr('Subject')+'<select name="subject">'+subjects.map((t,i)=>'<option value="'+i+'">'+tr(t)+'</option>').join('')+'</select></label>'+field(L('Exam date','تاريخ الاختبار'),'day','date','','required min=2026-08-30 max=2027-07-01')+'<button class="primary">'+tr('Save')+'</button></form></details>');
}
const sectionNames=['Verbal','Quantitative','Math','Biology','Physics','Chemistry','Reading','Grammar','Listening','Writing'];
function scoreBreakdown(r){
 const parts=sectionNames.filter(t=>r[t]!=null&&r[t]!=="").map(t=>tr(t)+' '+esc(r[t])+'%');
 return parts.length?'<br>'+parts.join(' · '):'';
}
function originalFor(b,i){
 if(b.final)return "";
 const files=quizMaterials[b.date], group=topicRows(b).find(r=>r.label===practiceGroup(b,i));
 if(!files||!group?.g)return "";
 let index=0, suffix="",label=L("Original worksheet","ورقة العمل الأصلية");
 if(b.id==="history-3"){
  if(group.g>3) label=L("Textbook page guide","دليل صفحات الكتاب");
  else {index=1;suffix="#page="+(group.g+6)}
 }else if(b.id==="tafsir-3"){index=group.g-1;label=L("Worksheet ","ورقة العمل ")+(index+9)}
 else if(b.id==="french-3")label=L("Original PDF","الملف الأصلي");
 return files[index]?'<div class="source-link">'+external(esc(files[index][1]+suffix),label)+'</div>':"";
}
