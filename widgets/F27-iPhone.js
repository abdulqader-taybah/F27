// F27 // Scriptable medium widget. Public timetable only.
const api="https://f27hub.vercel.app/api/widget";
const widget=new ListWidget();
widget.url="https://f27hub.vercel.app/";
const gradient=new LinearGradient();
gradient.colors=[new Color("#35232c"),new Color("#191c1b")]; gradient.locations=[0,1];widget.backgroundGradient=gradient;
widget.setPadding(14,16,14,16);
const ink=new Color("#f7f3f0"), muted=new Color("#c9bbbf"), accent=new Color("#e3aebd");
const header=widget.addStack();header.centerAlignContent();let t=header.addText("F27");t.font=Font.boldItalicSystemFont(23);t.textColor=ink;header.addSpacer();
const date=header.addText(new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",timeZone:"Asia/Riyadh"}).toUpperCase());date.font=Font.mediumSystemFont(10);date.textColor=muted;
widget.addSpacer(8);
function line(stack,value,size,color,bold=false){const t=stack.addText(value);t.font=bold?Font.semiboldSystemFont(size):Font.systemFont(size);t.textColor=color;t.lineLimit=1;t.minimumScaleFactor=.68;return t;}
let model;
try{const request=new Request(api);request.timeoutInterval=8;model=await request.loadJSON();if(!model.title)throw Error();}catch{}
if(model){
 const columns=widget.addStack();columns.layoutHorizontally();
 const a=columns.addStack();a.layoutVertically();line(a,"CURRENT STATUS",10,accent,true);line(a,model.title,17,ink,true);
 if(model.remaining!==null){const end=new Date(model.generated+model.remaining*1000);if(end>new Date()){const countdown=a.addDate(end);countdown.applyTimerStyle();countdown.font=Font.boldSystemFont(22);countdown.textColor=accent;}}
 columns.addSpacer(16);
 const b=columns.addStack();b.layoutVertically();line(b,"UP NEXT",10,accent,true);line(b,model.next?.title||"No class",15,ink,true);if(model.next)line(b,model.next.when,11,muted);
 widget.addSpacer(8);
 if(model.tomorrowTest||model.upcoming){const box=widget.addStack();box.layoutVertically();box.backgroundColor=new Color("#4b2936");box.cornerRadius=9;box.setPadding(6,9,6,9);line(box,model.tomorrowTest?"TOMORROW’S TEST":"NEXT TEST · "+model.upcoming.date.slice(5),10,accent,true);line(box,model.tomorrowTest||model.upcoming.title,13,ink,true);}
}else{line(widget,"Schedule unavailable",16,ink,true);line(widget,"Tap to open F27",12,muted);}
widget.refreshAfterDate=new Date(Date.now()+5*60*1000);
if(config.runsInWidget)Script.setWidget(widget);else await widget.presentMedium();
Script.complete();
