const finalCoverage=[
 ["calc",["2.2","2.4","2.5","2.6","3.2","3.3","3.4","3.5","3.6","3.7","4.1","4.3","4.4"],"81–132, 144–200, 237–268",[10,32]],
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
function examRows(s){
 return finalEvents().map((e,i)=>e[0]===s?btn('<span>'+examName(e)+'</span><bdi>'+examTime(e)+'</bdi>',"showFinal("+i+")","menu"):"").join("");
}
function finalHome(){
 const f=nextFinal(),today=finals(date);
 if(!today&&(!f||nextDate!==f[0]||nextDate===date))return "";
 const liveExam=f&&f[0]===date&&min>=f[3],following=liveExam?finalEvents()[finalEvents().indexOf(f)+1]:null;
 if(today&&f?.[0]!==date)return '<section class="hero">'+landscape()+'<div class="eyebrow">'+L("Exams finished for today","انتهت اختبارات اليوم")+'</div><h1>'+(f?examName(f):L("Finals complete","انتهت الاختبارات النهائية"))+'</h1>'+(f?'<p>'+L("Next final","الاختبار القادم")+' · '+fmt(f[0])+' · <bdi>'+examTime(f)+'</bdi></p>':'')+'</section>';
 const gap=today&&!liveExam&&finalEvents().some(e=>e[0]===date&&min>=e[4]);
 const label=gap?L("15-minute break","استراحة ١٥ دقيقة"):liveExam?L("Exam in progress","الاختبار الحالي"):L("Next final","الاختبار القادم");
 return '<section class="hero">'+landscape()+'<div class="eyebrow">'+label+'</div><h1>'+examName(f)+'</h1><p>'+fmt(f[0])+' · <bdi>'+examTime(f)+'</bdi></p>'+
 (f[0]===date?'<div class="split"><b dir="ltr" class="clock" id="finalClock" data-end="'+(liveExam?f[4]:f[3])+'"></b><p>'+tr(liveExam?"Time left":"Starts in")+'</p></div>':'')+
 (following&&following[0]===date?'<div class="next">'+L("Next · ","التالي · ")+examName(following)+' · '+time(following[3])+'</div>':!liveExam&&f[3]===450?'<p>'+L("Arrive 7:00 · Hall 7:15","الحضور ٧:٠٠ · القاعة ٧:١٥")+'</p>':'')+'</section>';
}
function finalItems(i){
 const [id,topics,,ws]=finalCoverage[i];
 return topics.map((t,j)=>[id+"-"+(id==="calc"?t:j),t]).concat(ws.length?Array.from({length:ws[1]-ws[0]+1},(_,k)=>[id+"-ws"+(ws[0]+k),L("WS ","ورقة ")+(ws[0]+k)]).filter(([key])=>key!=="calc-ws13"):[]);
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
 const warn=id==="english"?L('The PDF also lists “92–91”. Confirm this range with your teacher. Submission through worksheet 31 is homework.','ورد في الملف نطاق «٩٢–٩١». تأكد منه مع المعلم. تسليم الأوراق حتى ٣١ واجب منفصل.'):id==="calc"?L("Official exam PDF · Worksheets 10–12 and 14–32.","حسب ملف الاختبار الرسمي · الأوراق ١٠–١٢ و١٤–٣٢."):"";
 return card('<details id="fin'+i+'" name="finalSection" '+(openFinal===i?'open':'')+' ontoggle="if(this.open)openFinal='+i+'"><summary><b>'+examName(e)+'</b> · '+fmt(e[0])+'<p><bdi>'+examTime(e)+'</bdi> · '+revisionCount(items)+'/'+items.length+'</p></summary>'+
 (pages?'<p>'+L('Pages ','الصفحات ')+'<bdi>'+pages+'</bdi></p>':'')+(warn?'<p>'+warn+'</p>':'')+
 '<div class="'+(id==="calc"?'academic-lessons':'')+'">'+items.slice(0,topics.length).map(check).join("")+'</div>'+
 (ws.length?'<h3>'+L("Worksheets","أوراق العمل")+'</h3><div class="academic-lessons">'+items.slice(topics.length).map(check).join("")+'</div>':'')+
 examFiles(i)+resumeButton(practiceBank(id+'-final'))+'<div class="actions">'+btn(L('Practice','تدريب'),"startPractice('"+id+"-final',false,-1,false)","primary")+view()+'</div></details>')
 }).join('');
}
function finalsView(){
 return termArchive(card(revisionMeter()+'<p>'+L("Arrive by 7:00 AM · Enter at 7:15 · Blue pens only","الحضور ٧:٠٠ · دخول القاعة ٧:١٥ · قلم أزرق جاف")+'</p><a href="finals.pdf" download="Grade 12 - Final Exam.pdf">'+L("Download exam schedule","تحميل جدول الاختبارات")+'</a>')+finalList())+'<details><summary>'+L('Personal dates','مواعيدي')+'</summary>'+finalDatesView()+'</details>';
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
 '<p>'+L("Practice · ","تدريب · ")+s.correct+' / '+s.n+' · '+L("Readiness","الاستعداد")+' '+s.p+'%</p>'+practiceProgress(s.p)+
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

const finalPDFs=[
 {
  "31": [
   "4.3",
   "https://fakih.viewclass.com/library/attachements/qnqX1lZ19LD3pkDmxUW3iXB39vj1eLlF4hDLLHLM.pdf",
   null
  ],
  "30": [
   "4.1",
   "https://fakih.viewclass.com/library/attachements/JRrWwavdlxp1Xj6P452NVqDciiIEQ5eFWgveh7Vw.pdf",
   null
  ],
  "28": [
   "3.7",
   "https://fakih.viewclass.com/library/attachements/DPPPb6k9nmVw3rVrOKboJl7VlUkJj13qURfwjDY8.pdf",
   "https://fakih.viewclass.com/library/attachements/XEbplmYs1SK3YBY7YOhhEH2KfLtJrKMk1lmw4aWN.pdf"
  ],
  "27": [
   "3.6",
   "https://fakih.viewclass.com/library/attachements/qi1OA99hF9smqUyKHNeuxRgA9yzZ4JJcVo0FWxNx.pdf",
   "https://fakih.viewclass.com/library/attachements/AkzkbMj5vOQ2zoCHdyikAnznuxR8aHscWoBBf6Cq.pdf"
  ],
  "26": [
   "3.6",
   "https://fakih.viewclass.com/library/attachements/j7vk6PP7STi0KA8VF59LFcHTns1aSacSMPZxf3in.pdf",
   "https://fakih.viewclass.com/library/attachements/0gXeX9YYfzAV9VITEdZXnDzTraUSUCEX1AUKsFDM.pdf"
  ],
  "25": [
   "3.5",
   "https://fakih.viewclass.com/library/attachements/Q54tBckN6b9flkyomVADSZCb2wZLEvvupSBJCS3v.pdf",
   "https://fakih.viewclass.com/library/attachements/4E6BfqB9Qw5a7K69r8vxSOxizVsn0cVVerAiWXS7.pdf"
  ],
  "24": [
   "3.4",
   "https://fakih.viewclass.com/library/attachements/RTnnWpELFzp6G79Nc1tWubCAVVk24yq2plFECb8S.pdf",
   "https://fakih.viewclass.com/library/attachements/T8uWZEMIGs0jbuBP4Nt9o3XxSBVFpi0jgO1KuIPs.pdf"
  ],
  "23": [
   "3.3",
   "https://fakih.viewclass.com/library/attachements/4uZqLnLgElmrrJ1PUd3elPrLP9yJ3vhB2MWq6Xnc.pdf",
   "https://fakih.viewclass.com/library/attachements/a6pGgRJSadqZeldQuTo7c7kw2wHN5FZVfWxWtd65.pdf"
  ],
  "22": [
   "3.3",
   "https://fakih.viewclass.com/library/attachements/k7Bon0GVkwByWRbSY6hc4oQsQCsaDItenx1fFH51.pdf",
   "https://fakih.viewclass.com/library/attachements/DROemkPW5ae2L3rAJaPKstmKmchNXnoRpvNldncA.pdf"
  ],
  "21": [
   "3.2",
   "https://fakih.viewclass.com/library/attachements/DSg46ifBw8rywY6ipd8Qre9m2q5n1wp5115F3XJ6.pdf",
   "https://fakih.viewclass.com/library/attachements/rgTygZShhPCID7objTydz7Memftu95XzcuYU8wBD.pdf"
  ],
  "19": [
   "2.6",
   "https://fakih.viewclass.com/library/attachements/1K4YBdp8f63lyOxVwnDRCUNwutkwgbyCWDQlObab.pdf",
   "https://fakih.viewclass.com/library/attachements/4ZkN4TfqSp0UXAeQaRbDzi9y869ecSJdkguu0444.pdf"
  ],
  "18": [
   "2.5",
   "https://fakih.viewclass.com/library/attachements/PscrnBwSbt5HXKNhpxG3SF5DAXPvxypKQWoW5rF0.pdf",
   "https://fakih.viewclass.com/library/attachements/K3SSZtIOA3DKHFNwETut5l2Ou6ZoCtXSOnEeWrpu.pdf"
  ],
  "17": [
   "2.5",
   "https://fakih.viewclass.com/library/attachements/4IhMfaeWpXWEoJ1kwtcrF0TdJWPVjnbqqdOxYsH1.pdf",
   "https://fakih.viewclass.com/library/attachements/T7sMIh9F0pamzEBSqyuxiY2DiUm3xOASSlaGPo8a.pdf"
  ],
  "16": [
   "2.4",
   "https://fakih.viewclass.com/library/attachements/1lecy3XoVZxS6HlTIBOCrVt2MlUMxWH2zP7FFoTo.pdf",
   "https://fakih.viewclass.com/library/attachements/5ROcC7LFaA6GFhiI9Ek3CKaky2gTXbFww3IYkt2V.pdf"
  ],
  "15": [
   "2.4",
   "https://fakih.viewclass.com/library/attachements/3SDhASSrKwIbamLzUN0KtxxVPPAbyRMZgq90YiC8.pdf",
   "https://fakih.viewclass.com/library/attachements/NkU6Mp01h8cUMdiAuli8aWR7OHWEs3XTF0Fc5lj7.pdf"
  ],
  "14": [
   "2.4",
   "https://fakih.viewclass.com/library/attachements/7d42M1BTdYPRUihLhPM5lnfL57DQwO4cnlNga0xd.pdf",
   "https://fakih.viewclass.com/library/attachements/JU3y4X0rsuye9JE4td2Dlz73i18Ifc6mjBmeFI3U.pdf"
  ],
  "12": [
   "2.4",
   "https://fakih.viewclass.com/library/attachements/M8NmR6rRZGc7UEQXROnxuotErdlLCn2bNaQ5ylNJ.pdf",
   "https://fakih.viewclass.com/library/attachements/FUWYc4tLYV1v8U8Pq9GFgYxz7qb24KJo7h5aQgWg.pdf"
  ],
  "10": [
   "2.2",
   "https://fakih.viewclass.com/library/attachements/7v8NVUM6Z64I8QugV9laHPjiOOlHnIHzsOhbbxqu.pdf",
   "https://fakih.viewclass.com/library/attachements/5iGTE5fLkPGKhaY4FLdJTTp1EvaPthA0MLmx4DIY.pdf"
  ]
 },
 {
  "16": [
   "",
   "https://fakih.viewclass.com/library/attachements/hE20fdeMOJNKsO6EGHriN4hFEgSvTtMoG1uXYrF6.pdf",
   null
  ],
  "15": [
   "",
   "https://fakih.viewclass.com/library/attachements/oBd642UjaBMCbdxn4XeUzFwQH55lf1dV1okkrS7i.pdf",
   null
  ],
  "14": [
   "",
   "https://fakih.viewclass.com/library/attachements/XASieF6tGgamRpv0pbnJEj1ejLRJCP0lFt1XYE5Y.pdf",
   null
  ],
  "13": [
   "",
   "https://fakih.viewclass.com/library/attachements/q9m1zUO24v2FJ09Jxfo9lgyBBR6254SuJafs31vW.pdf",
   null
  ],
  "12": [
   "",
   "https://fakih.viewclass.com/library/attachements/5ZDMnBcT6yyeDqNY7uFYUrExSXOtxybuVH9a9Mzy.pdf",
   null
  ],
  "11": [
   "",
   "https://fakih.viewclass.com/library/attachements/G2UHlnT28uGtQ6coQzUIcFA8U5vd71fZEiSBXPpo.pdf",
   "https://fakih.viewclass.com/library/attachements/vyr8pHEM0QHjrTJpgifWaXKvNEen0zrZY5I32JJV.pdf"
  ]
 },
 {
  "15": [
   "",
   "https://fakih.viewclass.com/library/attachements/vrwEsEKAu1KmDgjUtIkEdCCYoBhaRWZmfG3DAH77.pdf",
   null
  ],
  "14": [
   "",
   "https://fakih.viewclass.com/library/attachements/PmrdJdopOdGagPY2xY4O0u0y5MV0m6UPmg874zcS.pdf",
   null
  ],
  "13": [
   "",
   "https://fakih.viewclass.com/library/attachements/RgvdxKkyCxSvvxXkNsb7EyRPRfkO8vngvmBrO21Y.pdf",
   null
  ],
  "12": [
   "",
   "https://fakih.viewclass.com/library/attachements/XJrw7Oc2o68J2dZLZAzbJ2WtiMko1SYVsAiQ3YNu.pdf",
   null
  ],
  "11": [
   "",
   "https://fakih.viewclass.com/library/attachements/U8nNFzvzJsP8MdaeV59cTypFnJc0FeFf9opD9v9A.pdf",
   null
  ],
  "10": [
   "",
   "https://fakih.viewclass.com/library/attachements/ZLeKYxNSnYgYjTRk9gHLHN3hTr3TgoHOQsD31DlY.pdf",
   "https://fakih.viewclass.com/library/attachements/921LKQvAshgyjuMFV0UipqVKMsF4CVOsrK2SRgnC.pdf"
  ],
  "9": [
   "",
   "https://fakih.viewclass.com/library/attachements/l1kfWhYa7WB36x65ml395ubVF9jCtLEubgYuYC78.pdf",
   "https://fakih.viewclass.com/library/attachements/OObji2xKTbJE9EYm47YVycGLrZF7Ufjh3xJYcyi8.pdf"
  ],
  "8": [
   "",
   "https://fakih.viewclass.com/library/attachements/fZAJPrTjmTqaUgvrpNqcNGx2P5cq4e6GtQcbv7se.pdf",
   "https://fakih.viewclass.com/library/attachements/yv3Y6m4Pmc2ANLSRJQ6BhTYLcyOJL7vJHFQ4vp7c.pdf"
  ],
  "7": [
   "",
   "https://fakih.viewclass.com/library/attachements/VMsOefcdjPIPBpfIvethA3wY8AvMJlWJvXnA3uJI.pdf",
   "https://fakih.viewclass.com/library/attachements/eUozFXFzzUUemGl2I2kqCveKVfxOkYSgwCwqrsys.pdf"
  ],
  "6": [
   "",
   "https://fakih.viewclass.com/library/attachements/QcHxEt3QrqzCrvEp4nnMjizz4zbNKAVt0rNA0x8C.pdf",
   "https://fakih.viewclass.com/library/attachements/Yu97c1IqISuoQfiOs6XxFOnsSZyC1e2t43xRpc4U.pdf"
  ],
  "5": [
   "",
   "https://fakih.viewclass.com/library/attachements/KXk8kBI3MvwAMwbT1Xm1noYklOV5B73XYYGmJJSY.pdf",
   "https://fakih.viewclass.com/library/attachements/XWmnfGesRhNRPHwn3Xx8vmog4RuFH2qzin6W3lJa.pdf"
  ],
  "4": [
   "",
   "https://fakih.viewclass.com/library/attachements/Hs871IpvaIZmITEY4bnCRcJgdKgpZNtP9i1nLDyA.pdf",
   "https://fakih.viewclass.com/library/attachements/A6bxSyqQ8hIg2b09qtdQOpj2YAj0VXR6z1qqGO22.pdf"
  ],
  "3": [
   "",
   "https://fakih.viewclass.com/library/attachements/kJbmov98VbSzpvK4kiOW7DSdX5tloQB8pSMlbfXl.pdf",
   "https://fakih.viewclass.com/library/attachements/Nkjom5QYJvRJAHLC1VXwMN4gV2TC4tjsnVYGKouO.pdf"
  ],
  "2": [
   "",
   "https://fakih.viewclass.com/library/attachements/1CzS2QYSkSZv1MS2tUd4iBBNAHKL62GUQsUUv9MM.pdf",
   "https://fakih.viewclass.com/library/attachements/j6C2N1Kw3kMNCgzCSPlnSrYytjC1ehoQ4LXlbKNx.pdf"
  ],
  "1": [
   "",
   "https://fakih.viewclass.com/library/attachements/BDn9lxq02fMvPBqF6EKflRUDBaDKFywylTsIFsPg.pdf",
   "https://fakih.viewclass.com/library/attachements/gVCWxanwFWyAGrss7PFH1hyTHTifOe2lEZ0CyjAO.pdf"
  ]
 },
 {
  "24": [
   "",
   "https://fakih.viewclass.com/library/attachements/ywggGe9Qz02xOkaNCmQ3JksiznX4Vtcc2TwxReSP.pdf",
   "https://fakih.viewclass.com/library/attachements/ROOrfjTztpkKff9p0z5dExghohC5QlgQoxi49ZBU.pdf"
  ],
  "23": [
   "",
   "https://fakih.viewclass.com/library/attachements/YGIBoXj2O8aSKEx0QI3nV5QBfVV6kiW8I8PpRAmZ.pdf",
   "https://fakih.viewclass.com/library/attachements/UeXSv5ZRQncQxswD5IvcJMnikpK4ZkueMmxIIJC4.pdf"
  ],
  "22": [
   "",
   "https://fakih.viewclass.com/library/attachements/E1Lb60u7ZghSSpNofDSfi2XWtbkE1XK51KKo5OEb.pdf",
   "https://fakih.viewclass.com/library/attachements/rEGjKHhiKu0t3yNCpcz0anLmU8Rsf1L5yXe3qYXD.pdf"
  ],
  "21": [
   "",
   "https://fakih.viewclass.com/library/attachements/WyLYiJXYROlQH6aps7Aym5Ut7phqVM7nadIbBeDV.pdf",
   "https://fakih.viewclass.com/library/attachements/A1ZeZqM8yhoXmeGunYwz1kCB8fCX7RhX2YVX3UiD.pdf"
  ],
  "20": [
   "",
   "https://fakih.viewclass.com/library/attachements/m7OjnUsTp7LuYNCukoyRMwwhmoEG7BWzdfOverS4.pdf",
   "https://fakih.viewclass.com/library/attachements/jKNdgu8PTW3kOHR5W9gHaYv82fiGjNfTTY142Hyo.pdf"
  ],
  "19": [
   "",
   "https://fakih.viewclass.com/library/attachements/tqAavYp0vQdEMR7Ubd3tSEdr2U8CqodyWFr684Ov.pdf",
   "https://fakih.viewclass.com/library/attachements/v8IwHb16XeqO8Yx4Cb5VeCgZ0Y7GTkFg33rR24iU.pdf"
  ]
 },
 {
  "13": [
   "",
   "https://fakih.viewclass.com/library/attachements/qePtrUfUDkJxFzxnOcTQxAYEA795jGjGM9gRZoB6.pdf",
   "https://fakih.viewclass.com/library/attachements/tGjdKvocViHrdjVxqghw73wZF046plk1FhzsDZqI.pdf"
  ],
  "14": [
   "",
   "https://fakih.viewclass.com/library/attachements/6FmUMC2C7viTdSqPegXNyvIUo3FQsD2MqwxLJDIK.pdf",
   null
  ],
  "100": [
   "",
   "https://fakih.viewclass.com/library/attachements/G7QWWSFvjCvsM1rIyyTmmWmsPcmcc4dKVRTmL9n9.pdf",
   null
  ],
  "12": [
   "",
   "https://fakih.viewclass.com/library/attachements/9K7EZkMRPZrYybhosHJFGHVobrS1dPb5cv4NV20B.pdf",
   "https://fakih.viewclass.com/library/attachements/BAF8iCvqBRzbrVx6UOEerCJu2Nk5ExPRShVqFL9W.pdf"
  ],
  "11": [
   "",
   "https://fakih.viewclass.com/library/attachements/4lHHkkGQAMX4Yrwz5fwcplgDOiDANESoavLYP98I.pdf",
   "https://fakih.viewclass.com/library/attachements/uB5LSwhqWrVJPJlaonGLDAbkx9eLiGZNKRwMYpAD.pdf"
  ],
  "102": [
   "",
   "https://fakih.viewclass.com/library/attachements/8v6PQ95r27XBZ7I8WPzn15KmYz9rGymynA55IcA3.pdf",
   null
  ],
  "10": [
   "",
   "https://fakih.viewclass.com/library/attachements/71pkSLgO7CCxbC7RtPAtyK6zjZWtVrjtJHcuJT4G.pdf",
   "https://fakih.viewclass.com/library/attachements/wAzN4Xqp706EytS6FB0oAUdFyp5W8iRKhviwrpGC.pdf"
  ],
  "9": [
   "",
   "https://fakih.viewclass.com/library/attachements/JW0cfXSppObTUnEqXyaCi7DE2gc6qsvgVOZsUtK4.pdf",
   "https://fakih.viewclass.com/library/attachements/8Ew4jhK8SVWhvdYLJoOiYBclOuxVPusYkSNvrPcw.pdf"
  ],
  "8": [
   "",
   "https://fakih.viewclass.com/library/attachements/0bJ682n5LhPuspLz5mN2sqh6PML4SR8lS57fbwme.pdf",
   "https://fakih.viewclass.com/library/attachements/uxZhiZG3EcMT3mOx6qroYkbv5PWrOclodFnvplTW.pdf"
  ],
  "101": [
   "",
   "https://fakih.viewclass.com/library/attachements/IWuVVYUrsRF4BWV9onYFow6lHrAcDsf166jXjODJ.pdf",
   null
  ]
 },
 {
  "18": [
   "",
   "https://fakih.viewclass.com/library/attachements/zi3wAI2IgF2kIbzQPfCCIDroB8hcyf3z17CAjrOb.pdf",
   "https://fakih.viewclass.com/library/attachements/LBbE151vW9heVo9nsOqDMO1jdhBxUtCERONHUX7c.pdf"
  ],
  "17": [
   "",
   "https://fakih.viewclass.com/library/attachements/sWyQJWjJESbO6vxVySLEOSqRT9oaVZIr5zu9e125.pdf",
   "https://fakih.viewclass.com/library/attachements/idEnXssWXkKdC9SV50S7n8ZbrRfqTqrJRalOoojN.pdf"
  ],
  "16": [
   "",
   "https://fakih.viewclass.com/library/attachements/OoNgPwPV3T0k3wi9E90oKBQkq5S9zeRNjsZ7eJQZ.pdf",
   "https://fakih.viewclass.com/library/attachements/hyTboFsAEeSAebLKybIzHdlzKQCKU4hbJfxqcDQC.pdf"
  ],
  "15": [
   "",
   "https://fakih.viewclass.com/library/attachements/V58yGEv7kBzPhaZHRvApEtg9JsW8OWk7lN9oUTHq.pdf",
   "https://fakih.viewclass.com/library/attachements/OszW5iebxAXX82l0U1JCfpP6N4iajHTA96Tap4OI.pdf"
  ],
  "14": [
   "",
   "https://fakih.viewclass.com/library/attachements/31Jz3C0n9Qej9sogMwibKWJyQBl3etfF0N4myIdX.pdf",
   "https://fakih.viewclass.com/library/attachements/5MmZFemnwT1iDPHkDoraJKJi9PtLTTFqg588x3bh.pdf"
  ],
  "13": [
   "",
   "https://fakih.viewclass.com/library/attachements/0lknshtWvJiPfScVJ22rOUxqH4gcRHRTPlo71LbK.pdf",
   "https://fakih.viewclass.com/library/attachements/n3d2oDts1lSgta7niMWSdQAQBE5CdzEh1ApTb3RK.pdf"
  ],
  "12": [
   "",
   "https://fakih.viewclass.com/library/attachements/QwUEYBW7t1yLGtyiTGXDawLEQWEjmStHLZzJFOLn.pdf",
   "https://fakih.viewclass.com/library/attachements/mZXlWjtLw3J7mTVDsQ9pY5g2plfjMckd1YlDQHQD.pdf"
  ]
 }
];
function examFiles(i){
 const resources=finalPDFs[i], rows=Object.entries(resources);
 const note=[
 L("Required worksheets without files here · 11, 20, 29, 32","الأوراق المطلوبة غير المرفقة هنا · ١١، ٢٠، ٢٩، ٣٢"),
 L("Only worksheet 11 has a posted key.","يتوفر حل الورقة ١١ فقط."),
 L("Separate keys available for 1–10.","تتوفر حلول مستقلة للأوراق ١–١٠."),
 L("19–32 are required. Only 19–24 were found on ViewClass.","المطلوب ١٩–٣٢. المتوفر في فيوكلاس ١٩–٢٤ فقط."),
 L("No separate key found for 14.","لم نجد حلا مستقلا للورقة ١٤."),""
 ][i];
 return '<details class="exam-files"><summary>'+L("Study materials","ملفات المراجعة")+' · '+rows.reduce((a,[,r])=>a+1+Number(!!r[2]),0)+' PDF</summary>'+
 (note?'<p>'+note+'</p>':'')+rows.map(([n,[lesson,pdf,key]])=>{
 const title=n==100?L("Diagrams","الرسوم"):n>100?'18.'+(n-100):L("WS ","ورقة ")+n;
 return '<div class="item"><b><bdi>'+title+(lesson?' · '+lesson:'')+'</bdi></b>'+external(pdf,'PDF')+(key?external(key,L("Key","الحل")):'')+'</div>';
 }).join('')+'</details>';
}
