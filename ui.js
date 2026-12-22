const paths = {
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  school: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M8 14h1m5 0h1m-7 3h1",
  chat: "M4 18a9 9 0 1 1 4 2L3 22ZM8 12h.1m4 0h.1m4 0h.1",
  exam: "m2 9 10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v8",
  more: "M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z",
  right: "m9 6 6 6-6 6",
  left: "m15 6-6 6 6 6",
  out: "M5 19 19 5M6 5h13v13",
  pin: "m9 3 11 11m-9-9-6 6-2 1 9 9 1-3 5-6M8 16l-5 5",
  plus: "M12 4v16M4 12h16",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  chart: "M5 20v-6m7 6V5m7 15V9",
};
function icon(k) {
  return `<svg aria-hidden="true" class="${["left", "right"].includes(k) ? "arrow" : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
}
function dock(selected, community = false) {
  return (
    "<div>" +
    ["Home", "School", "Community", "Exams", "More"]
      .map((t, i) => {
        let label =
            icon(["home", "school", "chat", "exam", "more"][i]) +
            "<span>" +
            t +
            "</span>",
          n = [0, 1, 7, 3, 6][i],
          a = n === selected ? ' class="here" aria-current="page"' : "";
        return i === 2 || community
          ? `<a${a}${i===2&&classActivity.any()?" data-unread":""} href="${i === 2 ? "community.html" : "./#" + n}">${label}</a>`
          : `<button${a} onclick="go(${n})">${label}</button>`;
      })
      .join("") +
    "</div>"
  );
}
function landscape() {
  let trees = "";
  for (let i = 0; i < 80; i++) {
    let x = 260 + i * 4,
      h = 8 + Math.sin(i * 7) * 6 + (i / 80) ** 4 * 55;
    trees += `<path transform="translate(${x} ${218 - (x - 260) * 0.21}) scale(${h / 30})" d="M0 -30 -5 -15 -2 -16 -8 -6 -4 -7 -11 4H11L4 -7 8 -6 2 -16 5 -15Z"/>`;
  }
  return `<svg class="art" preserveAspectRatio="xMaxYMid slice" viewBox="0 0 580 252" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="h" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".49" stop-color="var(--haze)"/><stop offset="1" stop-color="var(--ridge)"/></linearGradient><linearGradient id="v"><stop offset=".28" stop-color="var(--sky)"/><stop offset=".68" stop-color="var(--sky)" stop-opacity=".91"/><stop offset="1" stop-color="var(--sky)" stop-opacity="0"/></linearGradient></defs>
<path fill="url(#h)" d="M0 0H580V252H0z"/><circle cx="509" cy="65" r="39" fill="var(--sun)" opacity=".1"/><circle cx="509" cy="65" r="28" fill="var(--sun)"/>
<g fill="var(--ridge)"><path opacity=".35" d="M200 154 380 92 409 111 453 88 469 96 504 79 521 88 555 71 580 90V252H200Z"/>
<path opacity=".56" d="M200 172 340 114 393 127 427 99 451 108 498 134 553 98 580 93V252H200Z"/>
<path opacity=".75" d="M210 196 375 149 449 132 486 146 515 133 580 111V252H210Z"/>
${trees}<path d="M0 220 260 217 580 148V252H0Z"/></g><path d="M0 0H580V252H0Z" fill="url(#v)"/>
<path stroke="white" opacity=".75" fill="none" stroke-width="1.5" d="M453 46q5 0 7 4 2-5 7-5m-3-11q4 0 5 3 2-4 5-4m63 40q4 0 6 3 2-4 6-4"/></svg>`;
}
const dict = {};
function words(pairs) {
  for (let pair of pairs.split("|")) {
    let [k, v] = pair.split("=");
    if (v) dict[k] = v;
  }
}
words(
  "Home=الرئيسية|School=المدرسة|Community=المجتمع|Exams=الاختبارات|More=المزيد|Schedule=الجدول|Calendar=التقويم|Teachers=المعلمون|Tasks=المهام|My tasks=مهامي|Coming up=قريبا|Countdowns=العد التنازلي|Today=اليوم|Tomorrow=غدا|Next school day=اليوم الدراسي القادم|Up next=التالي|Before school=قبل الدوام|Passing time=بين الحصص|Assembly=الطابور|Prayer=الصلاة|Break=الفسحة|Weekend=نهاية الأسبوع|Summer break=الإجازة الصيفية|Final exams=الاختبارات النهائية|Open timetable=عرض الجدول|Time left=المتبقي|Starts in=يبدأ خلال|Time until break=بداية الفسحة|Thursday dismissal=نهاية دوام الخميس|Graduation=التخرج|Pin=تثبيت|Unpin=إلغاء التثبيت|Close=إغلاق|All=الكل|Save=حفظ|Add=إضافة|Delete=حذف|Grades=الدرجات|Study=المذاكرة|Settings=الإعدادات|Appearance=المظهر|Green=أخضر|Light=فاتح|Dark=داكن|Burgundy=عنابي|Display name=الاسم|Export backup=تصدير نسخة|Restore backup=استعادة نسخة|School year=السنة الدراسية|Year progress=تقدم السنة|Subject=المادة|Task=المهمة|Category=التصنيف|Due=التسليم|Homework=واجب|Project=مشروع|Quiz=اختبار قصير|Other=أخرى|Tasks & deadlines=المهام والمواعيد|Upcoming events=الأحداث القادمة|Past events=الأحداث السابقة|No upcoming events.=لا توجد أحداث قادمة|Add your first task above.=أضف مهمتك الأولى أعلاه|Qudrat=قدرات|Tahsili=تحصيلي|STEP=ستيب|Exam date=موعد الاختبار|Daily goal=الهدف اليومي|Target %=النسبة المستهدفة|Save plan=حفظ الخطة|Plan session=إضافة جلسة|Study date=موعد المذاكرة|Topic or practice set=الموضوع أو التدريب|Attempt history=سجل المحاولات|Attempt=المحاولة|Practice=تدريب|Official=فعلي|Score %=الدرجة|Log score=تسجيل الدرجة|Taken=التاريخ|Tahsili registration=التسجيل في التحصيلي|Tahsili dates=مواعيد التحصيلي|Focus timer=مؤقت التركيز|Start=ابدأ|Pause=إيقاف مؤقت|Notes & flashcards=الملاحظات والبطاقات|Question or title=السؤال أو العنوان|Answer or notes=الإجابة أو الملاحظات|Subject grades=درجات المواد|Save grade=حفظ الدرجة|Calculate=احسب|Required final score=الدرجة المطلوبة في النهائي|Current average=المعدل الحالي|Final weight=وزن النهائي|Weight %=الوزن|Target=الهدف|Registration=التسجيل|Booked=تم الحجز|Planning=التخطيط|Completed=مكتمل|Review=المراجعة|Channels=القنوات|General=عام|Polls=التصويت|Resources=المصادر|Posts=المشاركات|Sign out=تسجيل الخروج|First name=الاسم الأول|Class code=رمز الفصل|Request access=طلب الانضمام|Owner sign-in=دخول المالك|Join your class=انضم إلى فصلك|Owner username=اسم المالك|One-time owner code=رمز الدخول المؤقت|Sign in as owner=دخول المالك|Enter your first name and class code. The owner reviews requests before you can enter.=أدخل اسمك الأول ورمز الفصل وانتظر موافقة المالك.|Use a personal browser. Access lasts 30 days. Request approval again on a new browser or after your session expires.=استخدم متصفحك الشخصي. تنتهي الجلسة بعد ٣٠ يوما وتحتاج لموافقة جديدة عند انتهائها أو تغيير المتصفح.",
);
[
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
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
].forEach((s, i) => {
  dict[s] =
    "الأحد الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت الأدب_الإنجليزي التفاضل_والتكامل الفن_والتصميم التفسير الفرنسي الكيمياء الذكاء_الاصطناعي الأحياء_المتقدمة إدارة_الأعمال التاريخ_٢ الفيزياء الكفايات_اللغوية_٣ التربية_البدنية"
      .split(" ")
      [i].replaceAll("_", " ");
  if (i < 7) dict[s.slice(0, 3)] = dict[s];
});
function translate(root) {
  if (document.documentElement.lang !== "ar") return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    let k = n.data.trim();
    if (!k || n.parentElement.closest("script,style,textarea,[data-raw],.body"))
      continue;
    if (
      n.parentElement.tagName === "OPTION" &&
      !n.parentElement.hasAttribute("value")
    )
      n.parentElement.value = n.parentElement.text;
    if (Object.hasOwn(dict, k)) n.data = n.data.replace(k, dict[k]);
  }
}
words(
  "No class listed=لا توجد حصة مسجلة|Midyear reports=نتائج منتصف العام|Semester 2 begins=بداية الفصل الثاني|Last school day=آخر يوم دراسي|Quiz 3 reports=نتائج الاختبار الثالث|AI · Quiz 3=الذكاء الاصطناعي · اختبار ٣|Business · Quiz 3=إدارة الأعمال · اختبار ٣|History · Quiz 3=التاريخ · اختبار ٣|Tafsir · Quiz 3=التفسير · اختبار ٣|French · Quiz 3=الفرنسي · اختبار ٣|Qudrat · My exam=موعد القدرات|Tahsili · My exam=موعد التحصيلي|STEP · My exam=موعد ستيب|Tahsili · Window 1=التحصيلي · الفترة الأولى|Tahsili · Window 2=التحصيلي · الفترة الثانية|Announcements=الإعلانات|Share a resource=مشاركة ملف|CHANNELS=القنوات|Submit for review=إرسال للمراجعة|Post=نشر|Create poll=إنشاء تصويت|Nothing here yet.=لا توجد مشاركات بعد.|Send reply=إرسال الرد|Optional voting deadline (your device time)=نهاية التصويت اختيارية بتوقيت جهازك|Everyone in the class can see who voted for each option.=التصويت علني ويمكن للجميع معرفة من صوّت لكل خيار.|Announcements from your class moderators=إعلانات مشرفي الفصل|Share a senior memory. Only mention others with their permission. Posts remain until deleted.=شارك ذكرى التخرج واستأذن قبل ذكر الآخرين. تبقى المشاركات حتى حذفها.|Up to 10 MB · PDF, DOCX, PPTX or images. Approval required. Files expire 7 days after approval. Only share material you have permission to share.=الحد ١٠ ميجابايت للصور وملفات PDF وDOCX وPPTX. تحذف الملفات بعد أسبوع من الموافقة. شارك الملفات المسموح بها فقط.|Report=إبلاغ|Reply=رد|Edit=تعديل|Cancel=إلغاء|Close poll=إنهاء التصويت|Download=تنزيل|Approve=موافقة|Reject=رفض|Remove=إزالة|Create invitation=إنشاء دعوة|Waiting for approval=بانتظار الموافقة|Breaks & holidays=الإجازات والعطل|Opening hour unconfirmed=ساعة بدء التسجيل غير مؤكدة|Makkah & Jeddah · 2027=مكة وجدة · ٢٠٢٧|Makkah & Jeddah · Friday–Saturday weekends · Estimated from the regional calendar=مكة وجدة · عطلة الجمعة والسبت · تقدير حسب التقويم الإقليمي",
);

// Read markers belong to the signed-in member on this browser. Never persist file URLs.
const classActivity = (() => {
  let current, key, seen={}, unread=new Set(), ownFiles=new Set(), fetching=false;
  const day=86400000;
  function load(){
    try {seen=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{seen={}}
  }
  function save(){
    try {localStorage.setItem(key,JSON.stringify(seen))}catch{}
  }
  function mark(el,on){
    if(!el)return;
    el.toggleAttribute('data-unread',on);
    if(on)el.setAttribute('aria-description',document.documentElement.lang==='ar'?'نشاط جديد':'New activity');
    else el.removeAttribute('aria-description');
  }
  function update(s,channel,section){
    current=s;
    unread.clear();
    ownFiles.clear();
    if(s?.me){
      key='f27-seen-v1:'+s.me.id;
      load();
      const active=!document.hidden&&section&&(section==='Review'?'Review':section+':'+channel);
      let changed=false;
      const record=(group,time)=>{
        if(!time||time<=(seen[group]||0))return;
        if(active===group){seen[group]=time;changed=true}
        else unread.add(group);
      };
      const latest={...s.latest};
      if(channel)latest[channel]=(s.feed||[]).reduce((t,p)=>p.author!==s.me.id&&p.created_at>t?p.created_at:t,'');
      for(const [c,t] of Object.entries(latest))record('Posts:'+c,Date.parse(t));
      const queue=[];
      for(const f of s.files||[]){
        if(Date.parse(f.expires)<=Date.now())continue;
        // A newly approved upload is visible in Resources without notifying its author in the dock.
        if(f.author===s.me.id){
          const group='Resources:'+f.channel, stamp=Date.parse(f.expires)-7*day;
          const own='mine:'+f.channel;
          if(f.state==='approved'&&stamp>(seen[own]||0)){
            if(active===group){seen[own]=stamp;changed=true}
            else ownFiles.add(group);
          }
          continue;
        }
        if(f.state==='approved')record('Resources:'+f.channel,Date.parse(f.expires)-7*day);
        else if(f.state==='pending')queue.push(f);
      }
      if(s.me.role!=='student'){
        queue.push(...(s.reports||[]).filter(r=>r.author!==s.me.id),...(s.requests||[]));
        const ids=queue.map(r=>r.id).sort();
        if(active==='Review'){
          if(JSON.stringify(seen.queue)!==JSON.stringify(ids)){seen.queue=ids;changed=true}
        }else if(ids.some(id=>!seen.queue?.includes(id)))unread.add('Review');
      }
      if(changed)save();
    }
    mark(document.querySelector('.dock a[href="community.html"]'),unread.size>0);
  }
  const has=(name,c)=>unread.has(name==='Review'?name:name+':'+c)||ownFiles.has(name+':'+c);
  function fresh(id,time){
    return !!current?.me&&time+day>Date.now()&&!seen.opened?.[id];
  }
  function open(id){
    if(!current?.me)return;
    load();
    const items=seen.opened??={};
    for(const [k,t] of Object.entries(items))if(t+day<Date.now())delete items[k];
    items[id]=Date.now();save();
  }
  async function poll(){
    if(document.hidden||fetching||!navigator.onLine)return;
    fetching=true;
    try{
      const res=await fetch('/api/community',{method:'POST',headers:{'Content-Type':'application/json','X-F27':'1'},body:'{"action":"activity"}'});
      if(res.ok)update(await res.json());
      else if(res.status===401)update(null);
    }catch{}finally{fetching=false}
  }
  if(!document.body.hasAttribute("data-community")&&document.querySelector('.dock')){
    addEventListener('pageshow',poll);
    document.addEventListener('visibilitychange',poll);
    addEventListener('online',poll);
    setInterval(()=>{if(current?.me)poll()},45000);
    addEventListener('storage',e=>{if(e.key===key)update(current)});
  }
  return {update,has,mark,fresh,open,any:()=>unread.size>0};
})();
