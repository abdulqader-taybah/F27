const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  pages = ["Home", "Schedule", "Planner", "Exams", "Grades", "Study"],
  days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  subjects = [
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
      "معارك الدفاع والجوانب الحضارية للدولة السعودية الأولى · ص ٢٨–٣٤",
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
const F27_THEMES = [
  {
    "name": "Light",
    "ar": "فاتح",
    "dark": false,
    "bg": "#f7f6f2",
    "paper": "#ffffff",
    "accent": "#343939",
    "sky": "#424c53",
    "ink": "#232622"
  },
  {
    "name": "Green",
    "ar": "أخضر",
    "dark": false,
    "bg": "#f2f5f0",
    "paper": "#ffffff",
    "accent": "#11654e",
    "sky": "#105745",
    "ink": "#152e28"
  },
  {
    "name": "Dark",
    "ar": "داكن",
    "dark": true,
    "bg": "#111418",
    "paper": "#1c2026",
    "accent": "#c2d7f1",
    "sky": "#232e4c",
    "ink": "#f1f3fa"
  },
  {
    "name": "Burgundy",
    "ar": "عنابي",
    "dark": true,
    "bg": "#1e1418",
    "paper": "#2d1c22",
    "accent": "#ffb7c7",
    "sky": "#76233d",
    "ink": "#f1f3fa"
  },
  {
    "name": "Midnight",
    "ar": "منتصف الليل",
    "dark": true,
    "bg": "#08090c",
    "paper": "#14171d",
    "accent": "#b8cffc",
    "sky": "#19233e",
    "ink": "#f3f5fa"
  },
  {
    "name": "Navy",
    "ar": "كحلي",
    "dark": true,
    "bg": "#0b1728",
    "paper": "#14243a",
    "accent": "#a0c7ff",
    "sky": "#173c68",
    "ink": "#eff5ff"
  },
  {
    "name": "Espresso",
    "ar": "إسبريسو",
    "dark": true,
    "bg": "#1b1513",
    "paper": "#2a211d",
    "accent": "#efc399",
    "sky": "#513425",
    "ink": "#fbf2e6"
  },
  {
    "name": "Plum",
    "ar": "برقوقي",
    "dark": true,
    "bg": "#201426",
    "paper": "#302139",
    "accent": "#e1b2f2",
    "sky": "#54316a",
    "ink": "#f8eefb"
  },
  {
    "name": "Forest",
    "ar": "غابة",
    "dark": true,
    "bg": "#0e1b16",
    "paper": "#162820",
    "accent": "#a6dfb6",
    "sky": "#1c4e38",
    "ink": "#f0f7ef"
  },
  {
    "name": "Ocean",
    "ar": "محيط",
    "dark": false,
    "bg": "#edf5f8",
    "paper": "#ffffff",
    "accent": "#126180",
    "sky": "#125772",
    "ink": "#17374a"
  },
  {
    "name": "Sage",
    "ar": "ميرميّة",
    "dark": false,
    "bg": "#eef1e9",
    "paper": "#fcfdf9",
    "accent": "#45654b",
    "sky": "#476a52",
    "ink": "#283b30"
  },
  {
    "name": "Sand",
    "ar": "رملي",
    "dark": false,
    "bg": "#f7f0e5",
    "paper": "#fffaf2",
    "accent": "#795128",
    "sky": "#80512f",
    "ink": "#3a2e23"
  },
  {
    "name": "Lavender",
    "ar": "لافندر",
    "dark": false,
    "bg": "#f3effa",
    "paper": "#fdfbff",
    "accent": "#68459c",
    "sky": "#68488e",
    "ink": "#322742"
  },
  {
    "name": "Rose",
    "ar": "وردي",
    "dark": false,
    "bg": "#fbf0f2",
    "paper": "#fffafb",
    "accent": "#9c3e61",
    "sky": "#963d60",
    "ink": "#492b36"
  }
];
let data = {
    theme: "Green",
    tasks: [],
    grades: [],
    scores: [],
    notes: [],
    plans: {},
    ...JSON.parse(localStorage.getItem("f27-v1") || "{}"),
  },
  page = 0,
  day,
  exam = 0,
  now,
  date,
  wd,
  min,
  live,
  showDay,
  reason,
  nextDate,
  prior,
  all,
  filter = "All",
  end = 0,
  left = 1500;
const save = () => {
    try {
      localStorage.setItem("f27-v1", JSON.stringify(data));
    } catch {
      alert("Could not save. Export a backup before leaving.");
    }
  },
  pad = (n) => String(n).padStart(2, "0"),
  iso = (d) => d.toISOString().slice(0, 10),
  dt = (s) => new Date(s + "T00:00:00Z"),
  fmt = (s, o = { month: "short", day: "numeric" }) =>
    dt(s).toLocaleDateString(ar() ? "ar-SA-u-ca-gregory" : "en-US", {
      ...o,
      timeZone: "UTC",
    }),
  time = (m) =>
    (Math.floor(m / 60) % 12 || 12) +
    ":" +
    pad(m % 60) +
    (m >= 720 ? " PM" : " AM"),
  duration = (s) =>
    (s >= 3600 ? Math.floor(s / 3600) + ":" : "") +
    pad(Math.floor(s / 60) % 60) +
    ":" +
    pad(s % 60),
  off = (s) =>
    s < "2026-08-30"
      ? "Before term"
      : s >= "2027-07-02"
        ? "Summer break"
        : breaks.find(([a, b]) => s >= a && s <= b)?.[2] ||
          (dt(s).getUTCDay() > 4 ? "Weekend" : ""),
  name = (d, n) =>
    typeof n == "string" ? n : subjects[week[d]?.[n - 1]] || "No class listed";
function update() {
  now = new Date(Date.now() + 10800000);
  date = iso(now);
  wd = now.getUTCDay();
  min = now.getUTCHours() * 60 + now.getUTCMinutes();
  reason = off(date);
  if (finals(date)) reason = "Final exams";
  live = reason ? -1 : bells.findIndex(([a, b]) => a <= min && min < b);
  nextDate = date;
  while (
    nextDate < "2027-07-02" &&
    (off(nextDate) || (nextDate === date && min >= 810))
  )
    nextDate = iso(new Date(+dt(nextDate) + 86400000));
  showDay =
    live >= 0 || finals(date) ? wd : nextDate >= "2027-07-02" ? 0 : dt(nextDate).getUTCDay();
  all = [
    ...events,
    ...personalFinals().filter(([i])=>!finalEvents().some(e=>e[5]===+i)).map(([i,d])=>[d,tr(subjects[i])+L(" · Final"," · نهائي"),"Final"]),
    ...tests.flatMap((x) =>
      data.plans[x]?.date && data.plans[x].status !== "Completed"
        ? [[data.plans[x].date, x + " · My exam"]]
        : [],
    ),
    ...data.tasks.filter((x) => !x.done).map((x) => [x.date, x.title, x.type]),
  ].sort((a, b) => a[0].localeCompare(b[0]));
}
const btn = (t, f, c = "") =>
    '<button class="' + c + '" onclick="' + f + '">' + t + "</button>",
  heading = (a, b = "") => "<div class=row><h2>" + a + "</h2>" + b + "</div>",
  card = (s) => "<section>" + s + "</section>",
  option = (arr) => arr.map((x) => "<option>" + esc(x) + "</option>").join(""),
  field = (title, key, type = "text", value = "", attr = "required") =>
    "<label>" +
    title +
    '<input name="' +
    key +
    '" type="' +
    type +
    '" value="' +
    esc(value) +
    '" ' +
    attr +
    "></label>",
  select = (title, key, arr) =>
    "<label>" +
    title +
    '<select name="' +
    key +
    '">' +
    option(arr) +
    "</select></label>",
  form = (k, s, t = "Add") =>
    "<form onsubmit=\"submitForm(event,'" +
    k +
    "')\">" +
    s +
    "<button class=primary>" +
    t +
    "</button></form>",
  empty = (t) => '<p style="padding:16px 0">' + t + "</p>",
  tabs = (arr, i, key) =>
    '<div class="actions tabs">' +
    arr
      .map((x, j) =>
        btn(x, key + "=" + j + ";render()", j === i ? "active" : ""),
      )
      .join("") +
    "</div>";
function upcoming(event) {
  const [s, title, category] = event;
  if (s !== date) return s > date;
  if(category==="Final"&&event[4])return min<event[4];
  // All school quizzes end at 1:30 PM Makkah time, just before prayer.
  const quiz =
    category === "Quiz" ||
    (events.includes(event) && / · Quiz [0-9]+$/.test(title));
  return !quiz || min < 810;
}
function agenda(list) {
  return (
    list
      .map((event) => {
        let [s, t, m] = event;
        return (
          "<div class=item><div class=tile><small>" +
          fmt(s, { month: "short" }) +
          "</small>" +
          Number(s.slice(-2)) +
          "</div><div class=grow><b>" +
          (event[4]&&event[2]==="Final"?btn(examName(event)+icon("right"),"showFinal("+finalEvents().indexOf(event)+")","link"):isQuiz(event)
            ? btn(
                esc(t) + icon("right"),
                "quizSheet(" + events.indexOf(event) + ")",
                "link",
              )
            : esc(tr(t))) +
          "</b><p>" +
          esc(
            event[4]&&m==="Final"?examTime(event):m ||
              fmt(s, {
                weekday: "long",
                year: "numeric",
                month: "short",
                day: "numeric",
              }),
          ) +
          "</p></div></div>"
        );
      })
      .join("") || empty("No upcoming events.")
  );
}
function del(k, i) {
  if(k==="grades"){
    if(!confirm(L("Delete this grade?","حذف هذه الدرجة؟")))return;
    gradeFilter="";
  }
  data[k].splice(i, 1);
  save();
  render();
}
const remove = (k, i) => btn("Delete", "del('" + k + "'," + i + ")", "link");
function tasks(short = false, type = "") {
  return (
    data.tasks
      .map((x, i) => ({ ...x, i }))
      .filter(
        (x) =>
          (!short ||
            (!x.done &&
              (x.type !== "Quiz" || upcoming([x.date, x.title, x.type])))) &&
          (!type || x.type === type),
      )
      .sort((a, b) => a.done - b.done || a.date.localeCompare(b.date))
      .slice(0, short ? 4 : Infinity)
      .map(
        (x) =>
          '<div class=item><input type=checkbox aria-label="Complete" ' +
          (x.done ? "checked" : "") +
          ' onchange="data.tasks[' +
          x.i +
          '].done=this.checked;save();render()"><div class=grow style="' +
          (x.done ? "text-decoration:line-through" : "") +
          '"><b data-raw>' +
          esc(x.title) +
          "</b><p>" +
          esc(tr(x.type)) +
          " · " +
          esc(x.date) +
          (x.date < date && !x.done ? " · Overdue" : "") +
          "</p></div>" +
          (short ? "" : remove("tasks", x.i)) +
          "</div>",
      )
      .join("") ||
    empty(short ? "All caught up." : "Add your first task above.")
  );
}
function eventPanel() {
  return card(
    heading("Upcoming events") +
      agenda(all.filter(upcoming)) +
      "<details><summary>Past events</summary>" +
      agenda(all.filter((x) => !upcoming(x)).reverse()) +
      "</details>",
  );
}
const score = (t = "Score %", k = "score", v = "") =>
  field(t, k, "number", v, "min=0 max=100 step=any required");
function historyRows(k, type) {
  return data[k]
    .map((r, i) =>
      !type || type === r.type
        ? "<div class=item><div class=grow><b>" +
          esc(tr(r.kind)) +
          "</b><p>" +
          esc(r.date || r.title) + (k==="scores"?scoreBreakdown(r):"") +
          "</p></div><b>" +
          (r.score===""?"":esc(r.score)+"%") +
          "</b>" +
          remove(k, i) +
          "</div>"
        : "",
    )
    .reverse()
    .join("");
}
const weightedPresets = [
  [
    "custom",
    "Custom weights",
    "أوزان مخصصة",
    [
      30,
      30,
      40,
      0
    ],
    "",
    ""
  ],
  [
    "kau",
    "KAU · Bachelor’s (1447 guide)",
    "جامعة الملك عبدالعزيز · البكالوريوس (دليل ١٤٤٧)",
    [
      30,
      30,
      40,
      0
    ],
    "https://www.kau.edu.sa/web/static?path=uploads%2F2025%2FOct%2Fmediacenter%2F%D8%A3%D8%AF%D9%84%D8%A9_%D8%A7%D9%84%D9%82%D8%A8%D9%88%D9%84%2FV1zqGjIKeE3AaN0v.pdf#page=10",
    ""
  ],
  [
    "kfupm-primary",
    "KFUPM · Primary (2027)",
    "جامعة الملك فهد · الأساسي (٢٠٢٧)",
    [
      0,
      50,
      50,
      0
    ],
    "https://apply.kfupm.edu.sa/early-admissions/",
    "kfupm"
  ],
  [
    "kfupm-vacancies",
    "KFUPM · Vacancies (2027)",
    "جامعة الملك فهد · الشواغر (٢٠٢٧)",
    [
      10,
      50,
      40,
      0
    ],
    "https://apply.kfupm.edu.sa/undergraduate-regular-admissions/",
    "kfupm"
  ],
  [
    "uqu",
    "Umm Al-Qura (UQU)",
    "جامعة أم القرى",
    [
      40,
      30,
      30,
      0
    ],
    "https://uqu.edu.sa/dar/382",
    ""
  ],
  [
    "uj",
    "University of Jeddah (1448)",
    "جامعة جدة (١٤٤٨)",
    [
      30,
      40,
      30,
      0
    ],
    "https://www.uj.edu.sa/ar/برامج-البكالوريوس",
    ""
  ],
  [
    "ksu",
    "KSU · Applied Engineering",
    "جامعة الملك سعود · الهندسة التطبيقية",
    [
      30,
      30,
      40,
      0
    ],
    "https://appliedengineering.ksu.edu.sa/ar/node/3018",
    ""
  ],
  [
    "iau",
    "Imam Abdulrahman Bin Faisal (IAU)",
    "جامعة الإمام عبدالرحمن بن فيصل",
    [
      30,
      30,
      40,
      0
    ],
    "https://admitportal.iau.edu.sa/web/Calc/",
    ""
  ],
  [
    "taibah",
    "Taibah University",
    "جامعة طيبة",
    [
      30,
      30,
      40,
      0
    ],
    "https://www.taibahu.edu.sa/admission-and-study/admission/diploma-undergraduate-admissions",
    ""
  ],
  [
    "kku-stem",
    "King Khalid · Engineering / Health / Computing (1448)",
    "جامعة الملك خالد · الهندسة والصحة والحاسب (١٤٤٨)",
    [
      30,
      30,
      35,
      5
    ],
    "https://www.dar.kku.edu.sa/ar/node/1296",
    ""
  ],
  [
    "kku-languages",
    "King Khalid · Languages (1448)",
    "جامعة الملك خالد · اللغات (١٤٤٨)",
    [
      30,
      30,
      25,
      15
    ],
    "https://www.dar.kku.edu.sa/ar/node/1296",
    ""
  ],
  [
    "kku-other",
    "King Khalid · Other colleges (1448)",
    "جامعة الملك خالد · باقي الكليات (١٤٤٨)",
    [
      30,
      30,
      40,
      0
    ],
    "https://www.dar.kku.edu.sa/ar/node/1296",
    ""
  ]
];
const weightedPreset = () => weightedPresets.find(p=>p[0]===data.weightedCalc?.preset)||weightedPresets[0];
function weightedState(){
 const saved=data.weightedCalc||{};
 const p=weightedPreset();
 return {preset:p[0],scores:Array.from({length:4},(_,i)=>typeof saved.scores?.[i]==="string"?saved.scores[i]:""),kfupmScore:typeof saved.kfupmScore==="string"?saved.kfupmScore:"",custom:Array.from({length:4},(_,i)=>typeof saved.custom?.[i]==="string"&&saved.custom[i]!==""&&Number.isFinite(+saved.custom[i])&&+saved.custom[i]>=0&&+saved.custom[i]<=100?saved.custom[i]:String(weightedPresets[0][3][i]))};
}
function rememberWeighted(f){
 const state=weightedState(), p=weightedPreset();
 for(let i=0;i<4;i++){
  const v=f.elements["s"+i].value;
  if(i===2&&p[0]==="kfupm-primary")state.kfupmScore=v;
  else state.scores[i]=v;
  if(p[0]==="custom")state.custom[i]=f.elements["w"+i].value;
 }
 return state;
}
function chooseWeighted(f){
 const next=f.elements.preset.value;
 const state=rememberWeighted(f);
 state.preset=weightedPresets.some(p=>p[0]===next)?next:"custom";
 data.weightedCalc=state;save();render(false);
}
function weightedTotal(scores,weights){
 if(weights.some(w=>w===""||!Number.isFinite(+w)||+w<0||+w>100)||Math.abs(weights.reduce((a,w)=>a+Number(w),0)-100)>0.0001)return {error:"weights"};
 if(scores.some((v,i)=>+weights[i]>0&&(v===""||!Number.isFinite(+v)||+v<0||+v>100)))return {error:"scores"};
 return {total:scores.reduce((a,v,i)=>a+(+weights[i]===0?0:Number(v)*Number(weights[i])/100),0)};
}
function weightedPanel(avg,hasGrades){
 const state=weightedState(), p=weightedPreset(), custom=p[0]==="custom", weights=custom?state.custom:p[3];
 const scores=state.scores.slice();
 if(!data.weightedCalc&&hasGrades)scores[0]=avg.toFixed(2);
 if(p[0]==="kfupm-primary")scores[2]=state.kfupmScore;
 const labels=[L("High school GPA","الثانوية"),"Qudrat",p[0]==="kfupm-primary"?L("KFUPM achievement test","تحصيلي جامعة الملك فهد"):"Tahsili","STEP"];
 const rows=labels.map((x,i)=>'<div class="row" style="gap:10px;align-items:end"><div style="flex:2;min-width:0">'+
 field(tr(x),"s"+i,"number",scores[i],"min=0 max=100 step=any inputmode=decimal")+
 '</div><div style="flex:1;min-width:0">'+field(L("Weight %","الوزن %"),"w"+i,"number",weights[i],"min=0 max=100 step=any "+(custom?"required":"readonly"))+'</div></div>').join("");
 const note=p[5]==="kfupm"?'<p>'+L("STEP 65 or an accepted equivalent is a separate requirement, not part of the weighted score.","درجة STEP 65 أو ما يعادلها شرط مستقل ولا تدخل في الموزونة.")+'</p>':"";
 return heading("موزونة · Weighted score")+ '<p>'+L("Use your official cumulative high-school GPA. Presets reflect the linked published criteria; requirements may change.","استخدم المعدل التراكمي الرسمي للثانوية. الأوزان حسب المعايير المنشورة وقد تتغير.")+'</p>'+
 form("weighted",'<label>'+L("University / track","الجامعة / المسار")+'<select name=preset onchange="chooseWeighted(this.form)">'+weightedPresets.map(q=>'<option value="'+q[0]+'" '+(q[0]===p[0]?"selected":"")+'>'+esc(L(q[1],q[2]))+'</option>').join("")+'</select></label>'+rows,"Calculate")+
 '<b id=weighted role=status></b>'+note+(p[4]?'<p><a href="'+esc(p[4])+'" target="_blank" rel="noopener">'+L("Official admission criteria","معايير القبول الرسمية")+' ↗</a></p>':"");
}
let gradeTerm,gradeFilter="";
const gradeTypes=["Term grade","Final exam","Quiz","Assignment","Expected final"];
words("Term grade=درجة الفصل|Final exam=الاختبار النهائي|Expected final=توقع النهائي|Assignment=واجب|Quiz=اختبار قصير|School grades=الدرجات المدرسية");
const termOf=r=>r.term||"1";
function gradeEditor(i=-1,subject=0,estimate=false){
 const r=data.grades[i];
 const term=estimate?"1":termOf(r||{term:gradeTerm});
 const opts=(arr,v)=>arr.map(x=>'<option value="'+esc(x)+'" '+(x===v?'selected':'')+'>'+esc(tr(x))+'</option>').join("");
 modal(heading(estimate?L("How did it go?","كيف كان الاختبار؟"):L("School grades","الدرجات المدرسية"),closeBtn())+
 '<form onsubmit="saveMark(event,'+i+')"><label>'+tr("Subject")+'<select name="kind">'+opts(subjects,r?.kind||subjects[subject])+'</select></label>'+
 '<label>'+L("Term","الفصل")+'<select name="term">'+opts(["1","2"],term)+'</select></label>'+
 '<label>'+L("Type","النوع")+'<select name="category">'+opts(gradeTypes,r?.category||(estimate?"Expected final":"Term grade"))+'</select></label>'+
 field(L("Label (optional)","وصف اختياري"),"label","text",r?.label||"","maxlength=50")+
 field(L("Points earned","الدرجة"),"points","number",r?.points??r?.score??"","min=0 step=any required")+
 field(L("Out of","من"),"max","number",r?.max??100,"min=0.01 step=any required")+
 field(L("Date","التاريخ"),"date","date",r?.date||date)+
 '<button class=primary>'+tr("Save")+'</button></form><p>'+L("Only term grades count toward your average.","يدخل في المتوسط درجات الفصل فقط.")+'</p>');
}
function saveMark(e,i){
 e.preventDefault();
 const r=Object.fromEntries(new FormData(e.target));
 if(+r.points>+r.max)return alert(L("Check the maximum score.","تحقق من الدرجة القصوى"));
 r.score=String(100*(+r.points/+r.max));
 const other=data.grades.findIndex((x,j)=>i!==j&&x.kind===r.kind&&termOf(x)===r.term&&(x.category||gradeTypes[0])===r.category);
 if(other>=0&&["Term grade","Expected final"].includes(r.category)){
   if(!confirm(L("Replace the existing mark for this subject and term?","استبدال الدرجة السابقة لهذه المادة والفصل؟")))return;
   data.grades.splice(other,1);if(i>other)i--;
 }
 if(i<0)data.grades.push(r);else data.grades[i]=r;
 gradeTerm=r.term;gradeFilter="";save();$("dialog").close();render(false);
}
const markLabels=()=>[L("Participation","المشاركة"),L("Homework","الواجبات"),L("Project","المشروع"),L("Quizzes","الاختبارات القصيرة"),L("Final","النهائي")];
const markNum=n=>Number(Number(n).toFixed(2));
const markPct=n=>n==null?"—":markNum(n)+"%";
const hasMark=v=>v!=null&&v!==""&&Number.isFinite(+v);
function subjectBook(i,t=gradeTerm){
 const defaults=[0,1,5,7,10,11].includes(i)?[15,15,10,20,40]:[15,15,10,60,0];
 const entry=data.markBook?.[t]?.[i]||{};
 const limits=entry.limits||defaults, marks=entry.marks||{}, quizzes=entry.quizzes||[];
 const cells=limits.map((max,j)=>{
   if(j===3&&quizzes.length)return [quizzes.reduce((n,q)=>n+q[0],0),quizzes.reduce((n,q)=>n+q[1],0)];
   return hasMark(marks[j])?[+marks[j],max]:null;
 });
 const earned=cells.reduce((a,c)=>a+(c?.[0]||0),0), possible=cells.reduce((a,c)=>a+(c?.[1]||0),0);
 const old=data.grades.find(r=>termOf(r)===t&&r.kind===subjects[i]&&(!r.category||r.category==="Term grade"));
 const pct=possible?earned*100/possible:old?Number(old.score):null;
 const lost=possible?possible-earned:old?100-pct:null;
 return {limits,marks,quizzes,cells,pct,lost,possible,old};
}
function bookMean(t){
 const scores=subjects.map((_,i)=>subjectBook(i,t).pct).filter(v=>v!=null);
 return scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:null;
}
function storeBook(i,patch){
 const book=data.markBook??={};
 const term=book[gradeTerm]??={};
 term[i]={...term[i],...patch};
 save();
 const table=$(".markScroll"),x=table?.scrollLeft,y=table?.scrollTop;
 render(false);
 if(table){$(".markScroll").scrollLeft=x;$(".markScroll").scrollTop=y}
}
function editBook(i,j){
 const b=subjectBook(i),labels=markLabels(),title=i===13?L("Optional scores","درجات اختيارية"):tr(subjects[i]);
 const num=(label,name,val,max=100)=>field(label,name,"number",val??"","min=0 max="+max+" step=any inputmode=decimal");
 let inside="";
 if(j===-1){
 inside='<p>'+L("Set the marks available. Use zero to disable a column. Total must equal 100.","حدد الدرجات من ١٠٠. ضع صفرا لإلغاء عمود.")+'</p>'+labels.map((l,k)=>num(l,"w"+k,b.limits[k])).join("");
 }else if(i===13){
 inside=[L("Conduct","السلوك"),L("Attendance","المواظبة")].map((l,k)=>num(l+" / 100","n"+k,b.marks[k])).join("");
 }else if(j===3){
 inside='<p>'+L("Enter one total or individual quizzes. The available points must fit within ","أدخل المجموع أو كل اختبار على حدة. الحد الأقصى ")+b.limits[3]+'</p><div id=quizLines></div><button type=button onclick="quizLine()">+ '+tr("Quiz")+'</button>';
 }else inside=num(labels[j]+" / "+b.limits[j],"n",b.marks[j],b.limits[j]);
 modal(heading(esc(title),closeBtn())+'<form id=markEdit onsubmit="commitBook(event,'+i+','+j+')">'+inside+'<p role=alert id=markError></p><button class=primary>'+tr("Save")+'</button></form>');
 if(j===3){
 if(b.quizzes.length)b.quizzes.forEach(q=>quizLine(...q));else quizLine("",b.limits[3]);
 }
 if(j>=0&&i<13)$("#markEdit input").focus();
}
function quizLine(v="",m=""){
 $("#quizLines").insertAdjacentHTML("beforeend",'<div class="quizLine">'+field(L("Score","الدرجة"),"earned","number",v,"min=0 max=100 step=any inputmode=decimal")+field(L("Out of","من"),"out","number",m,"min=0.01 max=100 step=any inputmode=decimal")+'<button type=button aria-label="'+tr("Delete")+'" onclick="this.parentElement.remove()">×</button></div>');
}
function commitBook(e,i,j){
 e.preventDefault();
 const f=new FormData(e.target),b=subjectBook(i),marks={...b.marks};
 const error=msg=>$("#markError").textContent=msg;
 let patch;
 if(j===-1){
 const limits=b.limits.map((_,k)=>Number(f.get("w"+k)));
 if(Math.abs(limits.reduce((a,n)=>a+n,0)-100)>1e-7)return error(L("Marks must total 100.","يجب أن يكون المجموع ١٠٠."));
 if(b.cells.some((c,k)=>c&&(!limits[k]||limits[k]<(k===3?c[1]:c[0]))))return error(L("Adjust existing marks first.","عدّل الدرجات المدخلة أولا."));
 patch={limits};
 }else if(j===3){
 const quizzes=[],out=f.getAll("out");
 for(const [k,v] of f.getAll("earned").entries()){
 if(v==="")continue;
 if(!+out[k]||+v>+out[k])return error(L("Check each quiz score and maximum.","تحقق من درجة كل اختبار."));
 quizzes.push([+v,+out[k]]);
 }
 if(quizzes.reduce((a,q)=>a+q[1],0)>b.limits[3]+1e-7)return error(L("Quiz maximum exceeded. Limit is ","تجاوزت الحد المسموح ")+b.limits[3]);
 patch={quizzes};
 }else{
 if(i===13){marks[0]=f.get("n0");marks[1]=f.get("n1")}
 else marks[j]=f.get("n");
 patch={marks};
 }
 storeBook(i,patch);$("dialog").close();
}
function markGrid(avg){
 const a=bookMean("1"),b=bookMean("2"),annual=a==null||b==null?null:(a+b)/2;
 const labels=markLabels(),extra=subjectBook(13).marks;
 const metric=(label,value)=>'<div><small>'+label+'</small><strong dir=ltr>'+value+'</strong></div>';
 const rows=subjects.map((name,i)=>{
 const r=subjectBook(i);
 const cell=(c,j)=>{
 if(!r.limits[j])return '<td>—</td>';
 const tone=!c?"":c[0]/c[1]>=.76?"good":c[0]/c[1]>.25?"mid":"low";
 return '<td><button class="'+tone+'" aria-label="'+esc(tr(name)+" "+labels[j])+'" onclick="editBook('+i+','+j+')"><bdi dir=ltr>'+(c?markNum(c[0]):"—")+' / '+markNum(c?.[1]??r.limits[j])+'</bdi></button></td>';
 };
 return '<tr><th scope=row>'+btn(esc(tr(name))+' <small>✎</small>',"editBook("+i+",-1)")+'</th><td><strong>'+markPct(r.pct)+'</strong>'+(r.old&&!r.possible?'<small>'+L("Saved","مسجل")+'</small>':"")+'</td>'+r.cells.map(cell).join("")+'<td>'+(r.lost==null?"—":markNum(r.lost))+'</td><td>'+markPct(r.lost==null?null:100-r.lost)+'</td></tr>';
 }).join("");
 return '<section class=gradeSheet><div class="actions tabs">'+["1","2"].map(t=>btn(L("Term ","الفصل ")+t,"gradeTerm='"+t+"';gradeFilter='';render(false)",gradeTerm===t?"primary":"")).join("")+'</div>'+
 '<div class=markStats>'+metric(L("Term average","متوسط الفصل"),markPct(avg))+metric(L("Year average","متوسط السنة"),markPct(annual))+'</div>'+
 '<p>'+L("Tap a score to edit or a subject to adjust marks. Swipe for more columns.","اضغط على الدرجة لتعديلها أو المادة لتغيير التوزيع. اسحب لبقية الأعمدة.")+'</p>'+
 '<div class=markScroll><table><thead><tr>'+[tr("Subject"),L("Current","الحالي"),...labels,L("Lost","المفقود"),L("Best possible","أقصى نسبة")].map(l=>'<th scope=col>'+l+'</th>').join("")+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
 '<p>'+L("Only graded points count. Subjects and terms have equal weight. Saved term grades apply until you enter a breakdown.","تحتسب الدرجات المدخلة فقط. المواد والفصلان متساوية الوزن. تعتمد درجة الفصل المسجلة حتى إدخال التفاصيل.")+'</p>'+
 btn(L("Conduct","السلوك")+" "+markPct(hasMark(extra[0])?extra[0]:null)+" · "+L("Attendance","المواظبة")+" "+markPct(hasMark(extra[1])?extra[1]:null),"editBook(13,0)","menu")+
 '<p>'+L("Optional scores do not affect averages. Saved on this browser only.","الدرجات الاختيارية خارج المعدل. تحفظ البيانات في هذا المتصفح فقط.")+'</p>'+btn(tr("Export backup"),"backup()","link")+'</section>';
}

function grades(){
 gradeTerm??=date>="2027-01-17"?"2":"1";
 const rows=data.grades.map((r,i)=>({...r,i})).filter(r=>termOf(r)===gradeTerm).reverse();
 const avg=bookMean(gradeTerm);
 const history=rows.filter(r=>!gradeFilter||r.kind===gradeFilter).map(r=>
 '<div class=item><div class=grow style="min-width:0;overflow-wrap:anywhere"><b>'+esc(tr(r.kind))+'</b><p>'+esc(tr(r.category||gradeTypes[0]))+' · '+esc(r.label||"")+' '+esc(r.date||"")+'</p><strong dir=ltr>'+esc(r.points??r.score)+' / '+esc(r.max||100)+' · '+Number(r.score).toFixed(2)+'%</strong><div class=actions>'+btn(L("Edit","تعديل"),"gradeEditor("+r.i+")","link")+remove("grades",r.i)+'</div></div>').join("");
 return (markGrid(avg)+card('<details><summary>'+L("Saved records & estimates","السجلات والتوقعات")+'</summary>'+btn(L("+ Record","إضافة سجل"),"gradeEditor()","link")+
 (rows.length?'<label>'+tr("Subject")+'<select onchange="gradeFilter=this.value;render(false)"><option value="">'+L("All subjects","كل المواد")+'</option>'+[...new Set(rows.map(r=>r.kind))].map(x=>'<option value="'+esc(x)+'" '+(gradeFilter===x?"selected":"")+'>'+esc(tr(x))+'</option>').join("")+'</select></label>':"")+
 (history||empty(L("No grades here yet.","لا توجد درجات هنا بعد.")))+ '</details>')+
    card(
      weightedPanel(avg??0,avg!=null),
    ) +
    card(
      heading("Required final score") +
        form(
          "required",
          score("Current average", "current") +
            score("Final weight", "weight") +
            score("Target", "target"),
          "Calculate",
        ) +
        "<b id=required></b>",
    )
  );
}
function reset(n) {
  end = 0;
  left = n;
  render();
}
function toggleTimer() {
  if (end) {
    left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    end = 0;
  } else end = Date.now() + (left || 1500) * 1000;
  render();
}
function submitForm(e, k) {
  e.preventDefault();
  let r = Object.fromEntries(new FormData(e.target)),
    x = tests[exam];
  if(k==="scores"&&r.score===""&&!sectionNames.some(t=>r[t]))return alert(L("Enter a score first.","أدخل درجة أولا."));
  if (k === "weighted") {
    const p=weightedPreset(), state=rememberWeighted(e.target);
    const result=weightedTotal([0,1,2,3].map(i=>r["s"+i]),p[0]==="custom"?[0,1,2,3].map(i=>r["w"+i]):p[3]);
    data.weightedCalc=state;save();
    $("#weighted").textContent=result.error==="weights"?L("Weights must total 100%.","يجب أن يكون مجموع الأوزان ١٠٠٪."):result.error==="scores"?L("Enter a valid score for every non-zero weight.","أدخل الدرجات لكل وزن أكبر من صفر."):result.total.toFixed(2)+"%";
    if(p[5]==="kfupm"&&r.s3!==""&&!result.error)$("#weighted").textContent+=" · "+(+r.s3>=65?L("STEP requirement met","تم تحقيق شرط STEP"):L("STEP below 65; an accepted alternative may qualify","STEP أقل من ٦٥؛ قد يكفي اختبار بديل معتمد"));
    return;
  }
  if (k === "required") {
    let n = (r.target * 100 - r.current * (100 - r.weight)) / r.weight;
    $("#required").textContent =
      +r.weight === 0
        ? "Enter a positive final weight"
        : n > 100
          ? "Target exceeds the available points"
          : Math.max(0, n).toFixed(2) + "% needed";
    return;
  }
  if (k === "plan") {
    if (!r.date && r.status === "Booked") {
      alert(L("Choose an exam date", "حدد موعد الاختبار"));
      return;
    }
    data.plans[x] = { ...data.plans[x], ...r };
  } else if (k === "profile") {
    data.name = r.name;
    data.graduation = r.graduation;
    $("dialog").close();
  } else {
    if (k === "session" || k === "scores") r.type = x;
    if (k === "session") k = "tasks";
    if (k === "tasks") r.done = false;

    data[k].push(r);
  }
  save();
  if(k==="plan")syncReminders();
  render();
}
function backup() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data)], { type: "application/json" }),
  );
  a.download = "F27-" + date + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function restore(el) {
  try {
    let o = JSON.parse(await el.files[0].text());
    if (
      !F27_THEMES.some(t => t.name === o.theme) ||
      !o.plans ||
      !["tasks", "scores", "grades", "notes"].every(
        (k) =>
          Array.isArray(o[k]) &&
          o[k].every(
            (r) =>
              r &&
              typeof r === "object" &&
              Object.values(r).every((v) =>
                ["string", "boolean"].includes(typeof v),
              ),
          ),
      ) ||
      o.tasks.some((r) => !/^\d{4}-\d\d-\d\d$/.test(r.date)) ||
      tests.some((t) => o.plans[t]?.date && isNaN(+dt(o.plans[t].date)))
    )
      throw Error();
    if (confirm("Replace current browser data with this backup?")) {
      data = o;
      save();
      location.reload();
    }
  } catch {
    alert("Choose a valid F27 backup.");
  }
}
function registration() {
  let target = date <= "2027-02-08" ? "2027-02-08" : "2027-02-15",
    n = (dt(target) - dt(date)) / 86400000;
  return card(
    heading(
      "Tahsili registration",
      n >= 0
        ? "<span class=tag>" + (n ? n + " days" : "Today") + "</span>"
        : "",
    ) +
      '<p>Makkah & Jeddah · 2027</p><div class=item><div class=grow><b>Feb 8 · Boys &nbsp; / &nbsp; Feb 15 · Girls</b><p>Opening hour unconfirmed</p></div><a href="https://sadeed.etec.gov.sa/" target="_blank" rel="noopener">Sadeed ↗</a></div>',
  );
}
function yearView() {
  let total = 0,
    remain = 0,
    months = "",
    next = breaks.find((b) => b[1] >= date);
  for (let i = 7; i <= 18; i++) {
    let d = new Date(Date.UTC(2026, i, 1)),
      month = d.getUTCMonth(),
      cells = "<span></span>".repeat(d.getUTCDay()),
      title = fmt(iso(d), { month: "long", year: "numeric" });
    while (d.getUTCMonth() === month) {
      let s = iso(d),
        closed = off(s),
        weekend = d.getUTCDay() > 4;
      if (!closed) {
        total++;
        if (s > date) remain++;
      }
      cells +=
        '<span class="' +
        (closed && closed !== "Weekend" ? "vac" : weekend ? "wk" : "") +
        (s === date ? " today" : "") +
        '" title="' +
        s +
        " · " +
        (finals(s) ? L("Exam Day","يوم اختبار") : closed || "School day") +
        '">' +
        d.getUTCDate() +
        "</span>";
      d.setUTCDate(d.getUTCDate() + 1);
    }
    months +=
      "<div><b>" +
      title +
      "</b><div class=month>" +
      [..."SMTWTFS"].map((x) => "<b>" + x + "</b>").join("") +
      cells +
      "</div></div>";
  }
  return card(
    '<progress max="' +
      total +
      '" value="' +
      (total - remain) +
      '"></progress>' +
      heading(
        "School year · 2026–27",
        "<span class=tag>" + remain + " school days after today</span>",
      ) +
      "<p>Makkah & Jeddah · Friday–Saturday weekends · Estimated from the regional calendar</p>" +
      (next
        ? "<div class=item><b>" +
          next[2] +
          "</b> " +
          fmt(next[0]) +
          " – " +
          fmt(next[1]) +
          " <span class=tag>" +
          (next[0] <= date
            ? "On break"
            : (dt(next[0]) - dt(date)) / 86400000 + " days away") +
          "</span></div>"
        : "") +
      "<details open><summary>Breaks & holidays</summary>" +
      breaks
        .map(
          ([a, b, t]) =>
            '<div class="row holiday"><b>' +
            t +
            "</b><span>" +
            fmt(a) +
            " – " +
            fmt(b) +
            "</span></div>",
        )
        .join("") +
      '<div class="row holiday"><b>Summer break</b>After school on July 1</div></details><details style="margin-top:14px"><summary>View all 12 months</summary><p>Gray marks weekends. Shaded dates are school breaks or outside term. Today is outlined.</p><div class=months>' +
      months +
      "</div></details>",
  );
}
const ar = () => data.lang === "ar",
  L = (en, arabic) => (ar() ? arabic : en),
  tr = (s) => (ar() && Object.hasOwn(dict, s) ? dict[s] : s);
const plus = (s, n) => iso(new Date(+dt(s) + 86400000 * n)),
  diff = (s) => Math.round((dt(s) - dt(date)) / 86400000);
const finals = (s) => finalEvents().some(e=>e[0]===s);
const isQuiz = (e) => events.includes(e) && / · Quiz [0-9]+$/.test(e[1]);
const quizFor = (s) => events.find((e) => e[0] === s && isQuiz(e));
const footballDay = "2026-12-23";
const footballNote = () => L("PE teacher absent · Football with the Arabic teacher","معلم الرياضة غائب · كرة قدم مع معلم اللغة العربية");
const subject = (s, n) =>
  s === footballDay && n === 1 ? tr("Calculus") :
  s === footballDay && n === 3 ? L("PE · Football","رياضة · كرة قدم") :
  n === 8 && quizFor(s) ? tr(quizFor(s)[1]) : tr(name(dt(s).getUTCDay(), n));
const period = (n) =>
  typeof n === "number" ? L("Period ", "الحصة ") + n : tr(n);
const external = (url, t) =>
  `<a href="${url}" target="_blank" rel="noopener">${t}${icon("out")}</a>`;
const view = () => external("https://my.viewclass.com/", "ViewClass"),
  sadeed = () => external("https://sadeed.etec.gov.sa/", "Sadeed");
let schoolTab = 0,
  slides = [],
  selected = "",
  detailIndex = -1,
  studyTab = 0;
function change(k, v) {
  data[k] = v;
  save();
  if(k==="lang")syncReminders();
  render();
}
function modal(html) {
  let d = $("dialog");
  d.innerHTML = html;
  translate(d);
  if (!d.open) d.showModal();
}
const closeBtn = () => btn("Close", "$('dialog').close()", "link");
function go(n) {
  if (n === 1) schoolTab = 0;
  page = n;
  day = undefined;
  history.pushState(null, "", "#" + n);
  render();
  scrollTo(0, 0);
}
function route() {
  page = [0, 1, 2, 3, 4, 5, 6, 8, 9].includes(+location.hash.slice(1))
    ? +location.hash.slice(1)
    : 0;
  day = undefined;
  render();
}
window.onpopstate = route;
function hero() {
  const examHero=finalHome();if(examHero)return examHero;
  let cur = bells[live],
    next = reason ? null : bells.find((b) => b[0] > min),
    n = cur?.[2],
    after = !cur && !next,
    done = nextDate >= "2027-07-02";
  let label = cur
    ? period(n)
    : tr(
        reason ||
          (after
            ? "Next school day"
            : min < 435
              ? "Before school"
              : "Passing time"),
      );
  let title = cur
    ? subject(date, n)
    : finals(date)
      ? tr("Final exams")
      : done
        ? tr("Summer break")
        : finals(nextDate)
          ? tr("Final exams")
          : after
            ? fmt(nextDate, { weekday: "long", month: "short", day: "numeric" })
            : subject(date, next[2]);
  let desc = cur
    ? time(cur[0]) + " – " + time(cur[1])
    : next
      ? time(next[0])
      : finals(date) || finals(nextDate)
        ? L("Check the school exam timetable", "راجع جدول الاختبارات")
        : done
          ? ""
          : tr("Assembly") + " · 7:15 AM";
  let nextText = next
    ? cur
      ? subject(date, next[2])
      : min < 435
        ? subject(date, 1)
        : ""
    : done || finals(date) || finals(nextDate)
      ? ""
      : subject(nextDate, 1);
  let alert = !reason && wd === 1 && min < 450 && name(wd, 1) === "Calculus";
  return (
    `<section class="hero ${title === tr("Calculus") ? "hell" : ""}">${landscape()}<div class="eyebrow ${cur ? "live" : ""}">${label === title ? "F27 · 12/2" : label}</div><h1>${title}</h1><p>${desc}</p>
 ${cur || (next && (next[2] !== "Assembly" || next[0] - min <= 60)) ? `<div class="split"><b class="clock" id="clock"></b><p>${tr(cur ? "Time left" : "Starts in")}</p></div>` : ""}
 ${cur ? `<progress aria-label="School day" max="385" value="${min - 435}"></progress>` : ""}
 ${nextText ? `<div class="row next"><div><p>${next && cur ? "Up next" : cur ? fmt(nextDate, { weekday: "long" }) : period(1)}</p><b>${nextText}</b></div><bdi>${time(next && cur ? next[0] : 450)}</bdi></div>` : ""}</section>` +
    (date===footballDay && min<587 ? card("<b>"+L("Today only · Calculus first, PE third","اليوم فقط · التفاضل أول حصة والرياضة الثالثة")+"</b><p>"+footballNote()+"</p>"):"")+
    (alert
      ? card(
          "<b>" +
            L("7:15 AM · Assembly", "٧:١٥ ص · الطابور") +
            "</b><p>" +
            L(
              "Menshawi records the names of students who miss assembly.",
              "المنشاوي يسجل أسماء الغائبين عن الطابور.",
            ) +
            "</p>",
        )
      : "")
  );
}
function countdowns() {
  let pool = all
    .filter(
      (e) =>
        upcoming(e) &&
        (isQuiz(e) ||
          e[2] === "Quiz" ||
          e[1].includes("Tahsili") ||
          e[1].includes("My exam") ||
          e[1] === "Final exams" || e[2] === "Final" ||
          breaks.some((b) => b[2] === e[1])),
    )
    .filter(
      (e) =>
        !e[1].includes("My exam") ||
        tests.some(
          (x) =>
            e[1] === x + " · My exam" && data.plans[x]?.status === "Booked",
        ),
    )
    .filter(
      (e) =>
        !e[1].includes("registration") ||
        data.plans.Tahsili?.status !== "Booked",
    );
  if (!reason && min >= 435 && min < 633)
    pool.push([date, "Time until break", "", 633]);
  let th = plus(date, (4 - wd + 7) % 7);
  if (th === date && min >= 820) th = plus(th, 7);
  if (!off(th) && !finals(th)) pool.push([th, "Thursday dismissal", "", 820]);
  if (/^\d{4}-\d\d-\d\d$/.test(data.graduation) && data.graduation >= date)
    pool.push([data.graduation, "Graduation"]);
  let seen = new Set();
  return pool
    .filter((e) => !(isQuiz(e) && e[0] === date && live === 9))
    .sort((a, b) => a[0].localeCompare(b[0]) || (a[3] || 773) - (b[3] || 773))
    .filter((e) => {
      let k =
        isQuiz(e) || e[2] === "Quiz"
          ? "quiz"
          : breaks.some((b) => b[2] === e[1])
            ? "holiday"
            : e[1].includes("registration")
              ? "registration"
              : e[1];
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort(
      (a, b) => Number(idOf(b) === data.pin) - Number(idOf(a) === data.pin),
    );
}
const idOf = (e) => JSON.stringify(e.slice(0, 2));
function carousel() {
  if (!slides.length) return "";
  let i = Math.max(
    0,
    slides.findIndex((e) => idOf(e) === selected),
  );
  return card(
    heading(
      "Countdowns",
      slides.length > 1
        ? `<div class=actions><button class=bare aria-label="Previous" onclick="move(-1)">${icon("left")}</button><button class=bare aria-label="Next" onclick="move(1)">${icon("right")}</button></div>`
        : "",
    ) +
      `<div class=rail data-slide="${i}" onscroll="track(this)">${slides
        .map((e, j) => {
          let [s, t, , at] = e,
            days = diff(s),
            mins = (at || 773) - min,
            pin = idOf(e) === data.pin;
          let value =
            days || ((at || isQuiz(e)) && mins > 0 ? mins : tr("Today"));
          return `<div class=slide><button class=bare aria-label="${pin ? "Unpin" : "Pin"}" aria-pressed="${pin}" onclick="pinSlide(${j})">${icon("pin")}</button><div class=grow><b>${e[2]==="Final"&&e[4]?btn(examName(e)+icon("right"),"showFinal("+finalEvents().indexOf(e)+")","link"):isQuiz(e) ? btn(esc(t) + icon("right"), "quizSheet(" + events.indexOf(e) + ")", "link") : esc(tr(t))}</b><p>${fmt(s, { weekday: "short", day: "numeric", month: "short" })}${at ? " · " + time(at) : ""}</p></div><div class=tile>${!days && typeof value === "number" && value >= 60 ? Math.floor(value / 60) + ":" + pad(value % 60) : value}<small>${days ? L(days === 1 ? "day" : "days", "يوم") : typeof value === "number" ? (value >= 60 ? L("hr : min", "ساعة : دقيقة") : L("min", "دقيقة")) : ""}</small></div></div>`;
        })
        .join(
          "",
        )}</div><div class=dots>${slides.map((_, j) => '<i class="' + (j === i ? "on" : "") + '"></i>').join("")}</div>`,
  );
}
function track(r) {
  let i = Math.round(Math.abs(r.scrollLeft) / r.clientWidth);
  if (!slides[i]) return;
  r.dataset.slide = i;
  selected = idOf(slides[i]);
  r.nextElementSibling
    .querySelectorAll("i")
    .forEach((x, j) => x.classList.toggle("on", i === j));
}
function move(n) {
  let r = $(".rail");
  r.scrollLeft =
    (ar() ? -1 : 1) *
    r.clientWidth *
    ((+r.dataset.slide + n + slides.length) % slides.length);
}
function pinSlide(j) {
  selected = idOf(slides[j]);
  change("pin", data.pin === selected ? "" : selected);
}
const quizMaterials = {
  "2026-12-21": [
    ["Business revision worksheet — solved", "business-solved.html", "PDF · 6 pages · Only required material"],
  ],
  "2026-12-22": [
    ["History textbook · pp. 28–34 · Credits to Qusay","history-revision.html","Page guide & summary"],
    ["History practice packet", "https://fakih.viewclass.com/library/attachements/6r0gJ1RiZSSd26HkFEmQKIpyPbeIos2oOUqGo7QE.pdf", "PDF · Practice pages 7–9 cover the quiz topics"],
  ],
  "2026-12-23": [
    ["Worksheet 9 — Al-A'raf 28–30", "https://fakih.viewclass.com/library/attachements/Muwyx7KXzAaYDzxTrDk1TOJlsrch68BofSSmBbxX.docx", "DOCX"],
    ["Worksheet 10 — Al-A'raf 31–33", "https://fakih.viewclass.com/library/attachements/dADydqRIT7W5Wnke4aMlp6S2FXn3shNPrgmxW9lZ.docx", "DOCX"],
    ["Worksheet 11 — Al-A'raf 40–43", "https://fakih.viewclass.com/library/attachements/nb7MjTFW3txTDrNdDwYES0WSPiMjtggoS0bU24OA.docx", "DOCX"],
    ["Worksheet 12 — Al-A'raf 44–46", "https://fakih.viewclass.com/library/attachements/5Ni3CLPB2PPvfRj0GRLPNTWhG2zpM26w2wxcFnhk.docx", "DOCX"],
    ["Worksheet 13 — Al-A'raf 175–179", "https://fakih.viewclass.com/library/attachements/FQlDcSU1n6qFnu7Im6YAN31jnw3qZqPog7nmdvce.docx", "DOCX"],
    ["Answers — Worksheet 9", "https://drive.google.com/viewer?embedded=true&url=https%3A%2F%2Ffakih.viewclass.com%2Flibrary%2Fattachements%2FMvFih81EpUBSqxRAocsfly7X64qUTe8IsmcBCVg8.docx", "Document preview"],
    ["Answers — Worksheet 10", "https://drive.google.com/viewer?embedded=true&url=https%3A%2F%2Ffakih.viewclass.com%2Flibrary%2Fattachements%2FTtjycx4TYGSwekNID4BQ6ay27brgoWDqauWhvmPP.docx", "Document preview"],
    ["Answers — Worksheet 11", "https://drive.google.com/viewer?embedded=true&url=https%3A%2F%2Ffakih.viewclass.com%2Flibrary%2Fattachements%2FoyGj7D6Uqd9hs7KBmmu0jFAI0KvOHBKhNZvvlGzU.docx", "Document preview"],
    ["Answers — Worksheet 12", "https://drive.google.com/viewer?embedded=true&url=https%3A%2F%2Ffakih.viewclass.com%2Flibrary%2Fattachements%2Flh6JeDVzQx1e0PuyZBFuaF6mZwzjEL8JeUz3pvYT.docx", "Document preview"],
  ],
  "2026-12-24": [
    ["French · Quiz 3 Revision", "https://fakih.viewclass.com/library/attachements/2l7sxo67SIDO6nz1kYZH1VVM2Ym3c8Ocqd6BCXtX.pdf", "PDF · 5 pages"],
  ],
};
function materialSheet(i) {
  const e = events[i], files = e && quizMaterials[e[0]];
  if (!files || !isQuiz(e)) return;
  modal(
    heading(L("Study materials", "مواد المذاكرة"), closeBtn()) +
    "<p>" + esc(tr(e[1])) + "</p>" +
    files.map(([name, url, kind]) =>
      '<div class="item"><div class="tile">' + icon("book") +
      '</div><div class="grow"><b>' + esc(tr(name)) + '</b><p>' + esc(tr(kind)) +
      '</p></div>' + external(esc(url), kind.startsWith("PDF") ? L("Open PDF", "فتح PDF") : kind === "DOCX" ? L("Download", "تنزيل") : L("Preview", "معاينة")) + '</div>'
    ).join("") +
    "<p>" + L("Open the original PDF or download the Word document. Preview-only answers open in a document viewer.", "افتح ملف PDF أو نزّل ملف Word. تعرض الإجابات المخصصة للمعاينة في عارض المستندات.") + "</p>" +
    btn(L("Back to checklist", "العودة إلى القائمة"), "quizSheet(" + i + ")")
  );
}
function quizSheet(i) {
  let e = events[i];
  if (!e) return;
  let topics = e[2].split(/ · | and (?=Unit )/),
    checks = data.checks || {},
    checkId = e[0] === "2026-12-21" ? "business-quiz3-revision" : i;
  modal(
    heading(e[1], closeBtn()) +
      "<p>" +
      fmt(e[0]) +
      " · 12:53 – 1:30 PM</p>" +
      topics
        .map(
          (s, j) =>
            `<label class=item><input type=checkbox ${checks[checkId + "-" + j] ? "checked" : ""} onchange="(data.checks??={})['${checkId}-${j}']=this.checked;save()">${esc(s)}</label>`,
        )
        .join("") +
      (quizMaterials[e[0]] && isQuiz(e)
        ? btn(icon("book") + L("View study materials", "عرض مواد المذاكرة"), "materialSheet(" + i + ")", "primary")
        : view()) + (practiceForDate(e[0]) && isQuiz(e) ? btn(L("Practice questions","أسئلة تدريبية"),"startPractice('"+practiceForDate(e[0]).id+"')") : ""),
  );
}
function prepCard(){
 const f=nextFinal(),i=finalEvents().indexOf(f);
 const finished=finalEvents().filter(e=>e[0]===date&&min>=e[4]);
 const checks=finished.filter(e=>!data.grades.some(r=>termOf(r)==="1"&&r.kind===subjects[e[5]]&&["Expected final","Final exam"].includes(r.category))).map(e=>btn(L("Estimate · ","توقع درجة ")+examName(e),"gradeEditor(-1,"+e[5]+",true)","link")).join("");
 let content="";
 if(f&&(f[0]!==date||min<f[3])){
 const id=finalCoverage[i][0]+"-final",b=practiceBank(id);
 content=heading(examName(f))+'<div class=actions>'+btn(L("Materials","الملفات"),"showFinal("+i+");var files=document.querySelector('#fin"+i+" .exam-files');files.open=true;files.scrollIntoView({block:'start'})")+(resumeButton(b)||btn(L("Practice","تدريب"),"startPractice('"+id+"')","primary"))+'</div>';
 }
 return (content||checks)?card(content+checks):"";
}
function vacationHome(){
 const left=Math.ceil((Date.parse("2027-01-17T07:15:00+03:00")-Date.now())/60000);
 return '<section class=hero>'+landscape()+'<div class=eyebrow>'+tr("Midyear break")+'</div><h1>'+Math.floor(left/1440)+L("d "," يوم ")+Math.floor(left%1440/60)+L("h "," س ")+left%60+L("m"," د")+'</h1><p>'+L("Term 2 starts Sunday, January 17 at 7:15 AM","يبدأ الفصل الثاني الأحد ١٧ يناير الساعة ٧:١٥ صباحا")+'</p></section>'+card(btn(L("School grades","الدرجات المدرسية"),"go(4)","menu")+btn(tr("Study"),"go(5)","menu"));
}
async function inbox(){
 const name="f27-notices";
 let entries=[];
 if(window.caches){
 const cache=await caches.open(name);
 for(const key of (await cache.keys()).reverse()){
 const res=await cache.match(key);if(res)entries.push(await res.json());
 }}
 modal(heading(L("Notifications","الإشعارات"),closeBtn())+(entries.map(n=>'<div class=item><div class=grow><b>'+esc(n.title)+'</b><p>'+esc(n.body)+'</p><small>'+esc(new Date(n.at).toLocaleString(ar()?"ar":"en"))+'</small></div></div>').join("")||empty(L("New alerts received on this device will appear here.","ستظهر التنبيهات الجديدة المستلمة على هذا الجهاز هنا.")))+(entries.length?btn(L("Clear history","مسح السجل"),"caches.delete('f27-notices').then(inbox)","link"):""));
}
function home() {
  if(date>="2027-01-08"&&date<="2027-01-16"){slides=[];return vacationHome()}
  if(finals(date)){
    slides=[];
    return '<div class="row intro"><h1>'+L("Exam Day","يوم اختبار")+'</h1>'+btn(icon("school")+tr("Schedule"),"go(1)")+'</div><div class="grid"><div>'+finalHome()+'</div><div>'+card(heading(fmt(date))+examRows(date))+prepCard()+'</div></div>';
  }
  slides = countdowns();
  let list = events
    .filter(
      (e) =>
        upcoming(e) &&
        diff(e[0]) <= 14 &&
        !(isQuiz(e) && e[0] === date && live === 9) &&
        !slides.some((s) => idOf(s) === idOf(e)),
    )
    .slice(0, 2);
  let work = data.tasks.some(
    (t) =>
      !t.done && (t.type !== "Quiz" || upcoming([t.date, t.title, t.type])),
  );
  let target = tests.filter(
    (t) =>
      data.plans[t]?.goal &&
      data.plans[t].status !== "Completed" &&
      (!data.plans[t].date || data.plans[t].date >= date),
  );
  let due = work
    ? card(heading("My tasks", btn("All", "go(2)", "link")) + tasks(true))
    : "";
  let prep =
    min >= 810 && target.length
      ? card(
          heading(L("Tonight", "الليلة")) +
            target
              .map((t) =>
                btn(
                  tr(t) + " · " + esc(data.plans[t].goal),
                  "exam=" + tests.indexOf(t) + ";go(3)",
                  "menu",
                ),
              )
              .join(""),
        )
      : "";
  return `<div class="row intro"><div><p>${fmt(date, { weekday: "long", day: "numeric", month: "long" })}</p><h1>${data.name ? L("Hi, ", "أهلا ") + esc(data.name) : L(min >= 810 ? "Your evening" : "Today", min >= 810 ? "مساء اليوم" : "اليوم")}</h1></div>${btn(icon("school") + tr("Schedule"), "go(1)")}</div><div class=grid><div>${hero()}${min >= 810 ? due + prep : ""}${carousel()}</div><div>${nextFinal()&&nextFinal()[0]===nextDate?prepCard():academicShortcut()}${min < 810 ? due : ""}${list.length ? card(heading("Coming up", btn("Calendar →", "schoolTab=1;goCalendar()", "link")) + agenda(list)) : ""}<div class=actions>${btn(icon("plus") + L("Add task", "أضف مهمة"), "go(2)")}${sadeed()}</div></div></div>`;
}
function goCalendar() {
  go(1);
  schoolTab = 1;
  render();
}
function schedule() {
  let start = finals(date) ? date : off(date) || min >= 810 ? nextDate : date;
  let s = plus(start, day - dt(start).getUTCDay());
  if (day === wd && !off(date) && min < 810) s = date;
  return (
    tabs(
      days.slice(0, 5).map((x) => x.slice(0, 3)),
      day,
      "day",
    ) +
    card(
      heading(days[day]+(finals(s)?" · "+L("Exam Day","يوم اختبار"):""), "<span class=tag>" + fmt(s) + "</span>") +
        (off(s) || finals(s)
          ? finals(s)?examRows(s):empty(tr(off(s)))
          : bells
              .map(([a, b, n], i) => {
                let q = n === 8 && quizFor(s),
                  now = s === date && live === i;
                return `<div class="item ${now ? "current" : ""}"><div class=tile>${typeof n === "number" ? n : icon("clock")}</div><div class=grow><b>${subject(s, n)}</b><p>${time(a)} – ${time(b)}</p>${s===footballDay && n===3?"<p>"+footballNote()+"</p>":""}</div>${q ? btn(L("Prep", "مراجعة"), "quizSheet(" + events.indexOf(q) + ")") : now ? "<span class=tag>" + L("Now", "الآن") + "</span>" : ""}</div>`;
              })
              .join("")),
    )
  );
}
function school() {
  const teachers = [
    "سليم الحافي",
    "أحمد المنشاوي",
    "العجمي",
    "عمر باحكيم",
    "صلاح الدين محمد",
    "وليد طلعت",
    "محمد عبد اللطيف",
    "مصطفى إبراهيم",
    "سمير هنداوي",
    "سهل المطرفي",
    "عز الدين",
    "محمد قرين",
    "علي عسيري",
  ];
  return (
    tabs(["Schedule", "Calendar", "Teachers"], schoolTab, "schoolTab") +
    [
      schedule,
      () => "<div id=eventList>" + eventPanel() + "</div>" + yearView(),
      () =>
        card(
          subjects
            .map(
              (s, i) =>
                `<div class=item><div class=grow>${tr(s)}</div><b dir=rtl>${teachers[i]}</b></div>`,
            )
            .join(""),
        ),
    ][schoolTab]()
  );
}
function exams() {
  let x = tests[exam],
    p = data.plans[x] || {},
    scores = data.scores.filter((r) => r.type === x),
    todo = data.tasks.filter((t) => t.type === x),
    done = todo.filter((t) => t.done).length;
  let topics = [
    ["Quantitative", "Verbal"],
    ["Math", "Physics", "Chemistry", "Biology"],
    ["Reading", "Grammar", "Listening", "Writing"],
  ][exam];
  let status =
    "<label>" +
    tr("Registration") +
    "<select name=status>" +
    ["Planning", "Booked", "Completed"]
      .map(
        (v) =>
          "<option " +
          (p.status === v ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></label>";
  let plan = card(
    heading(
      tr(x) + " · " + L("Study plan", "خطة المذاكرة"),
      p.date ? "<span class=tag>" + fmt(p.date) + "</span>" : "",
    ) +
      form(
        "plan",
        status +
          field("Exam date", "date", "date", p.date, "") +
          field(
            "Target %",
            "target",
            "number",
            p.target,
            "min=0 max=100 step=any",
          ) +
          field(
            "Daily goal",
            "goal",
            "text",
            p.goal,
            'placeholder="' + L("20 questions", "٢٠ سؤال") + '"',
          ),
        "Save plan",
      ) +
      "<details><summary>" +
      L(
        "Split questions across study days",
        "توزيع الأسئلة على أيام المذاكرة",
      ) +
      '</summary><form onsubmit="splitPlan(event)">' +
      field(
        L("Questions left", "الأسئلة المتبقية"),
        "count",
        "number",
        "",
        "min=1 max=100000 required",
      ) +
      "<div class=actions>" +
      days
        .map(
          (d, i) =>
            `<label class=actions><input type=checkbox name=days value="${i}" ${(p.days ? p.days.includes(String(i)) : i < 5) ? "checked" : ""}>${tr(d.slice(0, 3))}</label>`,
        )
        .join(" ") +
      "</div><button>" +
      L("Set daily goal", "تحديد الهدف اليومي") +
      "</button></form></details>" +
      "<details " +
      (todo.length ? "open" : "") +
      "><summary>" +
      L("Practice sessions", "جلسات التدريب") +
      " · " +
      done +
      "/" +
      todo.length +
      "</summary>" +
      form(
        "session",
        field("Topic or practice set", "title") +
          field("Study date", "date", "date", date),
        "Plan session",
      ) +
      (todo.length ? tasks(false, x) : "") +
      "</details>",
  );
  let mastery = card(
    '<details><summary>'+L("Self-assessment","تقييم ذاتي")+'</summary>' +
      "<p>" +
      L("Rate your confidence from 0 to 5.", "قيّم مستواك من ٠ إلى ٥.") +
      "</p>" +
      topics
        .map(
          (t) =>
            `<div class=item><div class=grow><b>${tr(t)}</b><progress value="${Number(p[t]) || 0}" max=5></progress></div><select aria-label="${t}" style="width:72px" onchange="(data.plans['${x}']??={})['${t}']=this.value;save();this.parentElement.querySelector('progress').value=this.value">${[0, 1, 2, 3, 4, 5].map((n) => "<option " + (n === +p[t] ? "selected" : "") + ">" + n + "</option>").join("")}</select></div>`,
        )
        .join("")+"</details>",
  );
  let attempts = card(
    heading(
      "Attempt history",
      scores.some(s=>s.score!=="")
        ? "<span class=tag>" +
            L("Best ", "الأفضل ") +
            Math.max(...scores.map((r) => +r.score)) +
            "%</span>"
        : "",
    ) +
      '<details '+(!scores.length?"open":"")+'><summary>'+tr("Log score")+'</summary>'+form(
        "scores",
        select("Attempt", "kind", ["Practice", "Official"]) +
          field(L("Overall % (optional)","الدرجة الكلية ٪ (اختياري)"),"score","number","","min=0 max=100 step=any") + scoreFields(topics) +
          field("Taken", "date", "date", date),
        "Log score",
      ) +
      "</details>"+historyRows("scores", x),
  );
  return (
    '<div class="v3links">'+btn(icon("book")+L("Practice & finals","التدريب والنهائي"),"academicGo()","primary")+btn(icon("chart")+L("Smart Study","مذاكرة ذكية"),"studyTab=0;go(5)")+"</div>" + tabs(tests, exam, "exam") +
    "<div class=grid><div>" +
    plan +
    (exam === 1
      ? (date <= "2027-02-15" ? registration() : "") +
        card(
          heading("Tahsili dates") +
            agenda(events.filter((r) => r.join("").includes("Tahsili"))),
        )
      : "") +
    sadeed() +
    "</div><div>" +
    sectionTrends(topics,scores) + attempts + mastery +
    "</div></div>"
  );
}
function splitPlan(e) {
  e.preventDefault();
  let p = data.plans[tests[exam]],
    f = new FormData(e.target),
    available = f.getAll("days"),
    n = 0;
  if (!p?.date || diff(p.date) <= 0 || diff(p.date) > 3650)
    return alert(
      L("Save an upcoming exam date first.", "احفظ تاريخ الاختبار أولا"),
    );
  for (let i = 0; i < diff(p.date); i++)
    if (available.includes(String((wd + i) % 7))) n++;
  if (!n)
    return alert(
      L("No selected days before the exam.", "لا توجد أيام محددة قبل الاختبار"),
    );
  p.goal = Math.ceil(+f.get("count") / n) + L(" questions", " سؤال");
  p.days = available;
  save();
  render();
}
// Prepend each release here. The first entry is always the current version.
const releases = [
 ["3.4","School grades","الدرجات المدرسية","Enter marks by subject, track individual quizzes and see your term and year averages.","سجل درجات المواد والاختبارات القصيرة وتابع متوسط الفصل والسنة."],
 ["3.3","Grades & finals","الدرجات والنهائيات","Track school grades, check upcoming finals and revisit alerts. Pin resources and count down to term two.","سجل درجاتك وراجع الاختبار القادم والتنبيهات وثبت الملفات وتابع موعد الفصل الثاني."],
  ["3.2", "Community", "المجتمع",
    "Red dots show unread activity. Swipe through photos, preview files and catch up on the last three updates here.",
    "النقاط الحمراء تدل على النشاط الجديد. مرر بين الصور وعاين الملفات وراجع آخر ثلاثة تحديثات هنا."],
  ["3.1.1", "Finals practice", "تدريبات النهائيات",
    "260 practice questions and 112 PDFs organized by exam, including worksheets and answer keys.",
    "٢٦٠ سؤالًا تدريبيًا و١١٢ ملف PDF مرتبة حسب الاختبار، تشمل أوراق العمل وحلولها."],
  ["3.1", "Finals schedule", "جدول النهائيات",
    "Countdowns and checklists for all six finals. Resume practice and flag questions for review.",
    "عد تنازلي وقوائم مراجعة للاختبارات الستة، مع إمكانية استكمال التدريب وتحديد الأسئلة للمراجعة."],
];
function releaseHistory() {
  return releases.slice(0, 3).map(([version, en, ar, note, arabicNote], index) =>
    `<section class="release"><strong><bdi dir="ltr">v${version}</bdi> · ${L(en, ar)}</strong>` +
    (index === 0 ? `<small>${L("Current", "الحالي")}</small>` : "") +
    `<p>${L(note, arabicNote)}</p></section>`
  ).join("");
}
function more() {
  return (
    card(
      [
        [L("Practice & finals","التدريب والنهائي"), "book", "academicGo()"],
        [L("School grades","الدرجات المدرسية"), "chart", "go(4)"],
        [L("Notifications","الإشعارات"),"clock","inbox()"],
        ["Study", "book", "go(5)"],
        ["Tasks", "clock", "go(2)"],
        ["Year progress", "school", "go(8)"],
        ["Settings", "user", "settings()"],
      ]
        .map(([t, i, a]) =>
          btn(
            "<span class=actions>" +
              icon(i) +
              tr(t) +
              "</span>" +
              icon("right"),
            a,
            "menu",
          ),
        )
        .join(""),
    ) +
    card(
      "<details><summary>" +
        L("What’s new in F27", "الجديد في F27") +
        "</summary>" + releaseHistory() +
        "</details><details><summary>" +
        L("Install on iPhone", "التثبيت على آيفون") +
        "</summary><p>" +
        L(
          "In Safari, open Share and choose Add to Home Screen. Open once online to save your schedule offline. Community needs internet.",
          "من سفاري اختر مشاركة ثم إضافة إلى الشاشة الرئيسية. افتح الموقع مرة بالإنترنت لحفظ الجدول. المجتمع يحتاج إلى اتصال.",
        ) +
        "</p></details>",
    )
  );
}
function themePicker() {
  return [false,true].map(dark => {
    const heading = L(dark ? "Dark palettes" : "Light palettes",dark ? "ألوان داكنة" : "ألوان فاتحة");
    return '<div class="theme-group"><h4>'+heading+'</h4><div class="theme-grid">'+F27_THEMES.filter(t=>t.dark===dark).map(t=>{
      const selected=data.theme===t.name;
      return '<button type="button" class="theme-choice'+(selected?' chosen':'')+'" aria-pressed="'+selected+'" onclick="change(&#39;theme&#39;,&#39;'+t.name+'&#39;);settings()"><span class="theme-preview" aria-hidden="true" style="--preview-bg:'+t.bg+';--preview-paper:'+t.paper+';--preview-accent:'+t.accent+';--preview-sky:'+t.sky+';--preview-ink:'+t.ink+'"><i></i><b></b><em></em></span><span class="theme-name">'+L(t.name,t.ar)+(selected?'<span class="theme-check" aria-hidden="true">✓</span>':'')+'</span></button>';
    }).join("")+'</div></div>';
  }).join("");
}
function settings() {
  modal(
    heading("Settings", closeBtn()) +
      "<div class=actions>" +
      btn(
        ar() ? "English" : "العربية",
        "change('lang',ar()?'en':'ar');settings()",
      ) +
      '</div><h3 style="margin:16px 0 8px">' +
      tr("Appearance") +
      "</h3>" + themePicker() +
      form(
        "profile",
        field("Display name", "name", "text", data.name, "maxlength=24") +
          field(
            L("Graduation date (optional)", "موعد التخرج (اختياري)"),
            "graduation",
            "date",
            data.graduation,
            "",
          ),
        "Save",
      ) +
      '<details class="bank-detail" id="notificationSection"><summary>'+L('Notifications','الإشعارات')+'</summary>'+reminderPanel()+'</details>'+
      '<details class="bank-detail"><summary>'+L('Download widgets','تنزيل الويدجت')+'</summary>'+widgetSettings()+'</details>'+
      "<hr><p>" +
      L(
        "Personal data stays in this browser. Export a backup before clearing data or switching devices.",
        "بياناتك في هذا المتصفح فقط. صدّر نسخة قبل حذف البيانات أو تغيير الجهاز.",
      ) +
      "</p>" +
      btn("Export backup", "backup()") +
      "<label>" +
      tr("Restore backup") +
      '<input type=file accept=".json" onchange="restore(this)"></label>',
  );
}
const reminderLabels = [
  ["quizzes","Quizzes & school exams","اختبارات المدرسة"],
  ["exams","Qudrat, Tahsili & STEP","قدرات وتحصيلي و STEP"],
  ["holidays","School holidays","الإجازات"],
  ["announcements","Class announcements","إعلانات الفصل"],
  ["periods","Periods, break & assembly","الحصص والفسحة والطابور"]
];
const reminderKey = "f27-push-settings-v1";
function getReminderSettings(){
  try{return JSON.parse(localStorage.getItem(reminderKey)||"null")}catch{return null}
}
function reminderPanel(){
  const current=getReminderSettings(),prefs=current?.prefs||{quizzes:true,exams:true,holidays:true,announcements:false,periods:false};
  return '<hr><h3>'+L("Lock Screen notifications","إشعارات شاشة القفل")+'</h3><p>'+
    L("Choose your alerts. They work even when F27 is closed. Exam dates you choose to sync are saved privately; grades stay on your device.","اختر التنبيهات. تعمل حتى عند إغلاق F27. تحفظ مواعيد الاختبارات التي تختار مزامنتها بشكل خاص، وتبقى درجاتك على جهازك.")+'</p>'+
    reminderLabels.map(([key,en,arLabel])=>'<label style="display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;padding:8px 0"><span>'+L(en,arLabel)+'</span><input style="width:22px;height:22px;flex:none" type="checkbox" id="push-'+key+'" '+(prefs[key]?'checked':'')+'></label>').join("")+
    '<div class=actions>'+btn(current?L("Save alerts","حفظ التنبيهات"):L("Enable notifications","تفعيل الإشعارات"),"enableReminders()","primary")+
    (current?btn(L("Turn off","إيقاف"),"disableReminders()")+btn(L("Send test","إرسال تجربة"),"testPush()"):"")+
    '</div><p id="push-test-status" role="status">'+(current?L("Enabled on this device. Class announcements require approval.","مفعلة على هذا الجهاز. إعلانات الفصل تتطلب الموافقة."):"")+'</p>';
}
function pushStatus(message){const el=$("#push-test-status");if(el)el.textContent=message}
function reminderExams(){
  return Object.fromEntries(tests.flatMap(name=>data.plans[name]?.status==="Booked"&&data.plans[name]?.date?[[name,data.plans[name].date]]:[]));
}
async function pushSubscription(allowPrompt=false){
  if(!("Notification" in window)||!("serviceWorker" in navigator)||!("PushManager" in window))throw Error(L("On iPhone, open F27 from your Home Screen.","على الآيفون افتح F27 من الشاشة الرئيسية."));
  if(Notification.permission!=="granted"&&(!allowPrompt||await Notification.requestPermission()!=="granted"))throw Error(L("Notifications are blocked. Check iPhone Settings.","الإشعارات محظورة. راجع إعدادات الآيفون."));
  const reg=await navigator.serviceWorker.ready;
  if(allowPrompt){
    await reg.update();
    const pending=reg.installing||reg.waiting;
    if(pending&&pending.state!=="activated")await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error("Reopen F27 and try again.")),15000);
      const check=()=>{if(pending.state==="activated"){clearTimeout(timer);resolve()}else if(pending.state==="redundant"){clearTimeout(timer);reject(Error("Reopen F27 and try again."))}};
      pending.addEventListener("statechange",check);check();
    });
  }
  let sub=await reg.pushManager.getSubscription();
  if(!sub&&allowPrompt){
    const key="BA9itHPgWR4jEb7cXu_91Im1hjSPjFawoYj0LEUf2BU3k-8gpd05d9bigJOI284CV7_bswtiPLmUn70NMyS3Wso";
    sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(key.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-key.length%4)%4)),c=>c.charCodeAt(0))});
  }
  if(!sub)throw Error(L("Re-enable notifications in Settings.","أعد تفعيل الإشعارات في الإعدادات."));
  return sub;
}
async function reminderRequest(action,settings,sub){
  const response=await fetch("/api/reminders",{method:"POST",headers:{"Content-Type":"application/json","X-F27":"1"},body:JSON.stringify({action,token:settings.token,prefs:settings.prefs,exams:reminderExams(),lang:ar()?"ar":"en",subscription:sub.toJSON()})});
  const result=await response.json();
  if(!response.ok)throw Error(result.error||"Could not update alerts.");
  return result;
}
const reminderFingerprint=()=>JSON.stringify([reminderExams(),ar()]);
async function enableReminders(){
  if(window.f27PushBusy)return;
  window.f27PushBusy=true;
  pushStatus(L("Saving alerts…","جار حفظ التنبيهات…"));
  const old=getReminderSettings();
  const settings={token:old?.token||Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,"0")).join(""),prefs:Object.fromEntries(reminderLabels.map(([k])=>[k,$("#push-"+k)?.checked===true]))};
  try{
    const sub=await pushSubscription(true);
    const result=await reminderRequest("sync",settings,sub);
    settings.synced=Date.now();settings.fingerprint=reminderFingerprint();
    localStorage.setItem(reminderKey,JSON.stringify(settings));
    data.alerts=false;save();
    window.f27PushBusy=false;window.settings();$("#notificationSection").open=true;
    pushStatus(settings.prefs.announcements&&!result.community?L("Saved. Sign into the approved Community and reopen F27 for class announcements.","تم الحفظ. سجل الدخول إلى المجتمع المعتمد ثم أعد فتح F27 للإعلانات."):L("Saved. Notifications can arrive on your Lock Screen.","تم الحفظ. ستصل الإشعارات إلى شاشة القفل."));
  }catch(e){pushStatus(e.message)}finally{window.f27PushBusy=false}
}
async function disableReminders(){
  const settings=getReminderSettings();if(!settings||window.f27PushBusy)return;
  window.f27PushBusy=true;
  try{
    const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();
    if(sub){await reminderRequest("disable",settings,sub);await sub.unsubscribe()}
    localStorage.removeItem(reminderKey);data.alerts=false;save();window.settings();$("#notificationSection").open=true;
    pushStatus(L("Notifications disabled.","تم إيقاف الإشعارات."));
  }catch(e){pushStatus(e.message)}finally{window.f27PushBusy=false}
}
async function testPush(){
  const settings=getReminderSettings();if(!settings||window.f27PushBusy)return;
  window.f27PushBusy=true;
  try{const sub=await pushSubscription(true);await reminderRequest("test",settings,sub);pushStatus(L("TESTING will be sent in 10 seconds. Lock your phone now.","سيصل إشعار TESTING خلال ١٠ ثوانٍ. اقفل هاتفك الآن."))}
  catch(e){pushStatus(e.message)}finally{window.f27PushBusy=false}
}
async function syncReminders(force=false){
  const current=getReminderSettings();
  if(!current||window.f27PushBusy||(!force&&current.fingerprint===reminderFingerprint()&&Date.now()-current.synced<86400000))return;
  window.f27PushBusy=true;
  try{
    const sub=await pushSubscription();
    await reminderRequest("sync",current,sub);
    current.synced=Date.now();current.fingerprint=reminderFingerprint();localStorage.setItem(reminderKey,JSON.stringify(current));
  }catch{ /* Retry the next time F27 opens. */ }finally{window.f27PushBusy=false}
}
function render(animate = true) {
  update();
  prior = date + min;
  document.body.className = data.theme;
  document.documentElement.lang = ar() ? "ar" : "en";
  document.documentElement.dir = ar() ? "rtl" : "ltr";
  document.querySelector("meta[name=theme-color]").content = getComputedStyle(
    document.body,
  ).getPropertyValue("--bg");
  day ??= showDay;
  $("header").innerHTML =
    `<div class="brand"><span class="brand-home" role="button" tabindex="0" onclick="go(0)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go(0)}">F27</span><span class="brand-school">FAKIEH · <button type="button" class="senior-cap" aria-label="${L("Open senior board","افتح لوحة التخرج")}" title="${L("Senior board","لوحة التخرج")}" onclick="openSeniorBoard()">${seniorCap()}</button></span></div><div class=actions>${view()}<button class=bare aria-label="Settings" onclick="settings()">${icon("user")}</button></div>`;
  $(".dock").innerHTML = dock(
    [4, 5, 8, 9].includes(page) ? 6 : page === 2 ? 1 : page,
  );
  let titles = [
    "Home",
    "School",
    "Tasks",
    "Exams",
    L("School grades","الدرجات المدرسية"),
    "Study",
    "More",
    "",
    "Year progress",
    L("Practice & finals","التدريب والنهائي"),
  ];
  $("main").innerHTML =
    "<div" +
    (animate ? " class=enter" : "") +
    ">" +
    (page
      ? '<div class="row intro"><h1>' +
        tr(titles[page]) +
        "</h1>" +
        (page === 1 ? btn("Tasks", "go(2)") : "") +
        "</div>"
      : "") +
    [
      home,
      school,
      () =>
        card(
          heading("Tasks & deadlines") +
            form(
              "tasks",
              field("Task", "title") +
                select("Category", "type", [
                  "Homework",
                  "Project",
                  "Quiz",
                  ...tests,
                  ...subjects,
                  "Other",
                ]) +
                field("Due", "date", "date", date),
            ) +
            tasks(),
        ),
      exams,
      grades,
      study,
      more,
      null,
      yearView,
      academicPage,
    ][page]() +
    "</div><footer>F27 · Fakieh 12/2 · made by abdulqader the great</footer>";
  translate($("main"));
  translate($(".dock"));
  let rail = $(".rail");
  if (rail)
    rail.scrollLeft =
      (ar() ? -1 : 1) * rail.clientWidth * Number(rail.dataset.slide);
  tick();
}
function tick() {
  const fc=$("#finalClock");if(fc)fc.textContent=duration(Math.max(0,(+fc.dataset.end-min)*60-now.getUTCSeconds()));
  if ($("#clock"))
    $("#clock").textContent = duration(
      Math.max(
        0,
        ((bells[live]?.[1] ?? bells.find(([a]) => a > min)?.[0] ?? min) - min) *
          60 -
          now.getUTCSeconds(),
      ),
    );
  if (end && end <= Date.now()) {
    end = 0;
    left = 0;
    if (page === 5) render();
  }
  if ($("#timer"))
    $("#timer").textContent = duration(
      end ? Math.ceil((end - Date.now()) / 1000) : left,
    );
}
function refresh() {
  const was = date;
  update();
  if (was !== date) {
    selected = "";
    day = undefined;
  }
  if (prior !== date + min) {
    if (page === 1 && schoolTab === 0 && min === 810) day = showDay;
    prior = date + min;
    if (page === 0 || (page === 1 && schoolTab !== 1)) render(false);
    else if (page === 1 && schoolTab === 1) {
      let old = $("#eventList");
      if (old) {
        old.innerHTML = eventPanel();
        translate(old);
      }
    }
  }
  tick();
}
words(
  "Quantitative=كمي|Verbal=لفظي|Biology=الأحياء|Math=الرياضيات|Reading=القراءة|Grammar=القواعد|Listening=الاستماع|Writing=الكتابة|Midyear break=إجازة منتصف العام|National Day=اليوم الوطني|Autumn break=إجازة الخريف|Founding Day=يوم التأسيس|Eid al-Fitr=عيد الفطر|Eid al-Adha=عيد الأضحى|Calendar →=التقويم ←|Breaks & holidays=الإجازات|View all 12 months=عرض جميع الشهور|School year · 2026–27=السنة الدراسية ٢٠٢٦–٢٠٢٧|25 min=٢٥ دقيقة|50 min=٥٠ دقيقة|5 min break=استراحة ٥ دقائق|Enter one overall grade per subject. Each subject counts equally. Saving again replaces its grade.=أدخل درجة واحدة لكل مادة. جميع المواد بنفس الوزن. الحفظ يحدث الدرجة.|Set your university’s weights. The values below are an example.=أدخل أوزان جامعتك. القيم أدناه مثال.|موزونة · Weighted score=النسبة الموزونة",
);
words("History textbook · pp. 28–34 · Credits to Qusay=كتاب التاريخ · ص ٢٨–٣٤ · شكرًا لقصي|Page guide & summary=دليل الصفحات والملخص|History practice packet=تدريبات التاريخ|French · Quiz 3 Revision=مراجعة الاختبار الثالث للفرنسية|Tahsili dates=مواعيد التحصيلي|Attempt history=سجل المحاولات|Log score=سجّل الدرجة|Taken=التاريخ|Practice=تدريب|Official=رسمي|Exam date=تاريخ الاختبار|Daily goal=الهدف اليومي|Target %=الدرجة المستهدفة ٪|Registration=التسجيل|Planning=تخطيط|Booked=محجوز|Completed=مكتمل|Grade=درجة|Save plan=حفظ الخطة|New note=ملاحظة جديدة|School revision=مراجعة المدرسة|Final exams=الاختبارات النهائية|Year progress=تقدم السنة|Close=إغلاق|Calculus=التفاضل والتكامل|History · Quiz 3=التاريخ · الاختبار الثالث|Tafsir · Quiz 3=التفسير · الاختبار الثالث|French · Quiz 3=الفرنسي · الاختبار الثالث|Tahsili registration=التسجيل في التحصيلي|Save=حفظ|Score %=الدرجة ٪|Attempt=المحاولة|Subject=المادة|Settings=الإعدادات|Export backup=تصدير نسخة احتياطية|Display name=اسم العرض|Restore backup=استعادة نسخة احتياطية|Delete=حذف|Today=اليوم");
initFinalBanks();
route();
setInterval(()=>{if(!document.hidden)refresh()}, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {refresh();syncReminders(true);}
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").then(()=>syncReminders(true)).catch(() => {});
