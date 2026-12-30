const  subjects = [
    "English Literature",
    "Calculus",
    "Art & Design",
    "Tafsir",
    "French",
    "Chemistry",
    "Artificial Intelligence",
    "Advanced Biology",
    "Business",
    "History 2",
    "Physics",
    "Linguistic Competencies 3",
    "Physical Education",
  ],
  week = [
    [0, 1, 2, 3, 4, 5, 6, 7],
    [1, 5, 8, 3, 0, 9, 10, 11],
    [5, 8, 3, 1, 0, 6, 3, 10],
    [12, 7, 1, 10, 1, 0, 11, 8],
    [11, 0, 6, 1, 7, 0, 4],
  ],
  bells = [
    [435, 450, "Assembly"],
    [450, 495, 1],
    [497, 542, 2],
    [543, 587, 3],
    [588, 633, 4],
    [633, 652, "Break"],
    [653, 693, 5],
    [693, 733, 6],
    [733, 773, 7],
    [773, 810, 8],
    [810, 820, "Prayer"],
  ],
  breaks = [
    ["2026-09-23", "2026-09-26", "National Day"],
    ["2026-11-20", "2026-11-28", "Autumn break"],
    ["2027-01-08", "2027-01-16", "Midyear break"],
    ["2027-02-19", "2027-02-22", "Founding Day"],
    ["2027-02-26", "2027-03-13", "Eid al-Fitr"],
    ["2027-04-30", "2027-05-22", "Eid al-Adha"],
  ],
  tests = ["Qudrat", "Tahsili", "STEP"],
  events = [
    [
      "2026-12-20",
      "AI · Quiz 3",
      "Unit 2 lesson 5 and Unit 3 lessons 1–3 · pp. 112–157 · WS 9–12",
    ],
    [
      "2026-12-21",
      "Business · Quiz 3",
      "Complete the revision worksheet · Review the answer key",
    ],
    [
      "2026-12-22",
      "History · Quiz 3",
      "معارك الدفاع والجوانب الحضارية للدولة السعودية الأولى · ص ٢٨–٣٢",
    ],
    ["2026-12-23", "Tafsir · Quiz 3", "سورة الأعراف · ص ٣٤–٥٠ · أوراق ٩–١٣"],
    [
      "2026-12-24",
      "French · Quiz 3",
      "Livre 4 · Unit 3 lessons 1–2 and Unit 4 lesson 1 · pp. 28–39 · WS 13–15",
    ],
    ["2026-12-24", "Quiz 3 reports"],
    ["2026-12-31","Calculus · Final","Final",450,600,1],
    ["2027-01-03","Physics · Final","Final",450,570,10],
    ["2027-01-03","Arabic · Final","Final",585,705,11],
    ["2027-01-04","English Literature · Final","Final",450,600,0],
    ["2027-01-05","Advanced Biology · Final","Final",450,570,7],
    ["2027-01-06","Chemistry · Final","Final",450,570,5],
    ["2027-01-07", "Midyear reports"],
    ["2027-01-17", "Semester 2 begins"],
    [
      "2027-02-08",
      "Tahsili registration",
      "Boys · Makkah & Jeddah · Opening time unconfirmed",
    ],
    [
      "2027-02-15",
      "Tahsili registration",
      "Girls · Makkah & Jeddah · Opening time unconfirmed",
    ],
    ["2027-04-18", "Late registration · Boys", "Tahsili"],
    ["2027-05-02", "Late registration · Girls", "Tahsili"],
    ["2027-05-27", "Tahsili · Window 1", "May 27–31"],
    ["2027-06-04", "Tahsili · Window 2", "June 4–8"],
    ["2027-07-01", "Last school day", "Summer break after dismissal"],
    ...breaks.map(([a, b, c]) => [a, c, "Through " + b]),
  ];

const dayMs=86400000;
const local=ms=>new Date(ms+10800000);
const dateOf=ms=>local(ms).toISOString().slice(0,10);
const at=(date,minute)=>Date.parse(date+'T00:00:00+03:00')+minute*60000;
const dayBefore=(date,n=1)=>new Date(Date.parse(date+'T00:00:00Z')-n*dayMs).toISOString().slice(0,10);
export function due(device,now,announcements=[]){
 const d=dateOf(now),wd=local(now).getUTCDay(),out=[],p=device.prefs||{},ar=device.lang==='ar';
 const add=(category,id,when,title,body,arabicTitle,arabicBody,url)=>{
  if(p[category]&&when>=Date.parse(device.created_at)-60000&&now>=when&&now-when<180000)
   out.push({event:id,title:ar?arabicTitle:title,body:ar?arabicBody:body,url,ttl:180});
 };
 const notice=(category,id,date,min,...args)=>add(category,id,at(date,min),...args);
 for(const [date,title,desc] of events){
  if(title.includes('· Quiz ')){
   notice('quizzes','quiz-eve:'+date,dayBefore(date),19*60,'Quiz tomorrow',title,'اختبار غداً',title,'/#1');
   notice('quizzes','quiz-am:'+date,date,6*60+30,'Quiz today',title+' · 12:53 PM','اختبار اليوم',title+' · ١٢:٥٣','/#1');
  }else if(desc==='Final'&&events.find(e=>e[0]===date&&e[2]==='Final')[1]===title){
   const exams=events.filter(e=>e[0]===date&&e[2]==='Final');
   const body=exams.map(e=>e[1].split(' ·')[0]+' '+Math.floor(e[3]/60)+':'+String(e[3]%60).padStart(2,'0')).join(' · ');
   if(exams.length===2)notice('quizzes','finals-break:'+date,date,exams[0][4],'15-minute break','Arabic starts at 9:45 AM.','استراحة ١٥ دقيقة','يبدأ اختبار الكفايات الساعة ٩:٤٥ صباحاً.','/#0');
   notice('quizzes','finals-eve:'+date,dayBefore(date),1140,'Finals tomorrow',body,'اختبارات الغد',body,'/#9');
   notice('quizzes','finals-am:'+date,date,390,'Arrive by 7:00 AM',body,'الحضور ٧ صباحا',body,'/#9');
  }else if(title.includes('registration')||title.includes('Tahsili · Window')){
   const label=title+(desc?' · '+desc:'');
   notice('exams','exam-eve:'+date+title,dayBefore(date),19*60,'Tahsili reminder',label,'تذكير التحصيلي',label,'/#3');
   notice('exams','exam-day:'+date+title,date,8*60,'Tahsili reminder',label,'تذكير التحصيلي',label,'/#3');
  }
 }
 for(const [date,end,title] of breaks)
  notice('holidays','break:'+date,dayBefore(date),19*60,'School break starts tomorrow',title+' · through '+end,'الإجازة تبدأ غداً',title+' · '+end,'/#1');
 for(const [name,date] of Object.entries(device.exams||{})){
  if(!tests.includes(name))continue;
  notice('exams','booked-week:'+name+date,dayBefore(date,7),19*60,'Your '+name+' exam is in one week','Open F27 to review your study plan.','اختبار '+name+' بعد أسبوع','راجع خطتك في F27.','/#3');
  notice('exams','booked-eve:'+name+date,dayBefore(date),19*60,'Your '+name+' exam is tomorrow','Check your booking details and get ready.','اختبار '+name+' غداً','راجع تفاصيل الحجز واستعد.','/#3');
 }
 const school=wd<5&&d>='2026-08-30'&&d<'2027-07-02'&&!events.some(e=>e[0]===d&&e[2]==='Final')&&!breaks.some(([a,b])=>d>=a&&d<=b);
 if(school&&p.periods){
  if(wd===1)notice('periods','assembly:'+d,d,375,'Monday assembly','Assembly begins at 7:15 AM.','طابور الاثنين','يبدأ الطابور ٧:١٥ صباحاً.','/#0');
  const quiz=events.find(([date,title])=>date===d&&title.includes('· Quiz '));
  for(const [start,end,period] of bells){
   if(period==='Assembly')continue;
   if(d==='2026-12-23'&&(period===1||period===3)){
    notice('periods','period:'+d+':'+start,d,start,period===1?'Calculus':'PE · Football',period===1?'PE moves to third period today.':'Football with the Arabic teacher. The PE teacher is absent.',period===1?'التفاضل والتكامل':'رياضة · كرة قدم',period===1?'الرياضة الحصة الثالثة اليوم.':'كرة قدم مع معلم اللغة العربية لغياب معلم الرياضة.','/#0');
    continue;
   }
   const label=period===8&&quiz?quiz[1]:typeof period==='string'?period:subjects[week[wd]?.[period-1]];
   if(!label)continue;
   notice('periods','period:'+d+':'+start,d,start,label,'Now on the school timetable.','الجدول المدرسي',label,'/#0');
  }
 }
 if(device.community&&p.announcements)for(const a of announcements){
  const when=Date.parse(a.created_at);
  add('announcements','announcement:'+a.id,when,'New class announcement','Open F27 Community to read it.','إعلان جديد للفصل','افتح مجتمع F27 للاطلاع.','/community.html');
 }
 return out;
}
