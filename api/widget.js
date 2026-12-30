// Public school schedule only. No user information or secret keys.
let snapshot=null, expires=0, pending=null;
export function parseSchedule(source){
 const data={};
 for(const key of ["week","bells","subjects","breaks","events"]){
  const start=source.search(new RegExp("\\b"+key+"\\s*=\\s*\\["));
  if(start<0)throw Error("Schedule format");
  const body=source.slice(source.indexOf("[",start)),stop=body.search(/\n  \](?:,|;)\s*(?:\n|$)/);
  if(stop<0)throw Error("Schedule format");
  let raw=body.slice(0,stop).split("...breaks.map")[0]+"]";
  data[key]=JSON.parse(raw.replace(/"(?:[^"\\]|\\.)*"|,\s*(?=\])/g,m=>m[0]===","?"":m));
 }
 if(data.week.length!==5||!data.bells.length||!data.events.length)throw Error("Schedule format");
 return data;
}
export function widgetModel(data,now=Date.now()){
 const sa=new Date(now+10800000),today=sa.toISOString().slice(0,10),sec=sa.getUTCHours()*3600+sa.getUTCMinutes()*60+sa.getUTCSeconds();
 const quizzes=data.events.filter(e=>/ · Quiz \d+$/.test(e[1]));
 const holiday=data.breaks.find(b=>today>=b[0]&&today<=b[1]);
 const exams=data.events.filter(e=>e[2]==="Final"),finals=d=>exams.some(e=>e[0]===d);
 const dayRows=d=>{const iso=d.toISOString().slice(0,10),w=d.getUTCDay();
  if(finals(iso))return exams.filter(e=>e[0]===iso).map(e=>({a:e[3],b:e[4],title:e[1],date:iso,p:0}));
  if(w>4||iso<"2026-08-30"||iso>"2027-07-01"||finals(iso)||data.breaks.some(b=>iso>=b[0]&&iso<=b[1]))return [];
  const q=quizzes.find(e=>e[0]===iso);
  return data.bells.map(([a,b,p])=>({a,b,p,date:iso,title:iso==="2026-12-23"&&p===1?"Calculus":iso==="2026-12-23"&&p===3?"PE · Football with Arabic teacher":typeof p==="string"?p:p===8&&q?q[1]:data.subjects[data.week[w]?.[p-1]]})).filter(r=>r.title);
 };
 const rows=dayRows(sa), current=rows.find(r=>r.a*60<=sec&&sec<r.b*60);
 let next=rows.find(r=>r.a*60>sec);
 for(let i=1;!next&&i<=35;i++)next=dayRows(new Date(+sa+i*86400000)).find(r=>typeof r.p==="number");
 const examDay=finals(today);
 if(examDay&&next?.date!==today&&next?.p!==0)next=null;
 const vacation=today>="2027-01-08"&&today<="2027-01-16";
 if(vacation)next={date:"2027-01-17",a:435,title:"Term 2"};
 const title=vacation?"Midyear break":examDay?(current?.title||(!next||next.date!==today?"Exams finished for today":sec<rows[0].a*60?"Exam Day":"15-minute break")):current?.title||holiday?.[2]||(finals(today)?"Final exams":today>"2027-07-01"?"Summer break":!rows.length?"No school":next?.date!==today?"School’s out":sec<rows[0].a*60?"Before school":"Between periods");
 const left=current?current.b*60-sec:next?.date===today?next.a*60-sec:0;
 const remaining=vacation?Math.ceil((Date.parse("2027-01-17T07:15:00+03:00")-now)/1000):left>0&&(examDay||left<=3600||current?.p===0)?left:null;
 const tomorrow=new Date(+sa+86400000).toISOString().slice(0,10);
 const upcoming=[...quizzes,...exams].filter(q=>q[0]>today||(q[0]===today&&sec<(q[4]||810)*60)).sort((a,b)=>a[0].localeCompare(b[0]))[0];
 const time=m=> (Math.floor(m/60)%12||12)+":"+String(m%60).padStart(2,"0")+(m>=720?" PM":" AM");
 return {today,title,remaining,generated:now,next:next?{title:next.title,when:(next.date!==today?next.date.slice(5)+" · ":"")+time(next.a)}:null,tomorrowTest:[...quizzes,...exams].filter(q=>q[0]===tomorrow).map(q=>q[1].split(" · Final")[0]).join(" + ")||null,upcoming:upcoming?{title:upcoming[1],date:upcoming[0]}:null};
}
async function schedule(){
 if(snapshot&&Date.now()<expires)return snapshot;
 if(!pending)pending=(async()=>{try{const response=await fetch("https://f27hub.vercel.app/app.js",{signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error("Unavailable");snapshot=parseSchedule(await response.text());expires=Date.now()+120000;return snapshot;}catch(e){if(snapshot)return snapshot;throw e;}finally{pending=null;}})();
 return pending;
}
export default async function handler(req,res){
 if(req.method!=="GET")return res.status(405).end();
 try{
 const m=widgetModel(await schedule());
 res.setHeader("Cache-Control","public, max-age=0, s-maxage=30, stale-while-revalidate=30");
 if(req.query.format==="rainmeter"){res.setHeader("Content-Type","text/plain; charset=utf-8");return res.send([m.title,m.remaining!==null?Math.ceil(m.remaining/60)+" min left":"",m.next?m.next.title+" | "+m.next.when:"No upcoming lesson",m.tomorrowTest?"Tomorrow: "+m.tomorrowTest:m.upcoming?"Next test: "+m.upcoming.title:"No upcoming test"].join("\n"));}
 return res.status(200).json(m);
 }catch{return res.status(503).json({error:"Schedule temporarily unavailable"});}
}
