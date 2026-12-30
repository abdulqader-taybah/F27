const prefs = JSON.parse(localStorage.getItem("f27-v1") || "{}");
words("Enter your first name and use 2027 as the class code, then wait for approval.=أدخل اسمك الأول واستخدم 2027 كرمز للفصل، ثم انتظر الموافقة.");
document.body.className = prefs.theme || "Green";
document.querySelector(".dock").innerHTML = dock(7, true);
if (prefs.lang === "ar") {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  translate(document.body);
  new MutationObserver(() => translate(document.querySelector("main"))).observe(
    document.querySelector("main"),
    { childList: true, subtree: true },
  );
}
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
let channel = "General",
  view = "Posts",
  state,
  reply = null,
  busy = false,
  serial = 0;
const notice = (t) => ($("#notice").textContent = t);
const when = (t) =>
  new Date(t).toLocaleString("en-GB", {
    timeZone: "Asia/Riyadh",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
async function api(action, body = {}) {
  const res = await fetch("/api/community", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-F27": "1" },
    body: JSON.stringify({ action, channel, ...body }),
  });
  if (res.status === 401 && action === "read") return null;
  if (res.status === 503)
    throw Error(
      "Community setup is pending. Your dashboard is still available.",
    );
  if (!res.headers.get("content-type")?.includes("json"))
    throw Error("Community is available on the Vercel site only.");
  const out = await res.json();
  if (!res.ok) throw Error(out.error);
  return out;
}
function login() {
  state = null;
  classActivity.update(null);
  clearMedia();
  $("main").innerHTML =
    "<article class=login><small>FAKIEH · 12/2</small><h1>Join your class</h1><p>Enter your first name and use 2027 as the class code, then wait for approval.</p><form id=join><label>First name<input name=name maxlength=32 required autocomplete=given-name></label><label>Class code<input name=code required type=password autocomplete=off></label><button class=primary>Request access</button></form><small>Use a personal browser. Access lasts 30 days. Request approval again on a new browser or after your session expires.</small><details><summary>Owner sign-in</summary><form id=ownerLogin><label>Owner username<input name=username required autocomplete=username></label><label>One-time owner code<input type=password name=code required autocomplete=off></label><button>Sign in as owner</button></form></details></article>";
}
const btn = (a, t, id = "", cls = "") =>
  '<button type=button data-action="' +
  a +
  '" data-id="' +
  esc(id) +
  '" class="' +
  cls +
  '">' +
  esc(t) +
  "</button>";
const mod = () => state.me.role !== "student",
  owner = () => state.me.role === "owner";
function person(id) {
  let p = state.people.find((x) => x.id === id);
  if (!p) return "Former student";
  if (p.role === "owner") return "Abdulqader (Owner)";
  let name = p.name || "Unused invitation";
  return (
    esc(name) +
    (state.people.filter((x) => x.name === p.name).length > 1
      ? " · " + id.slice(0, 4)
      : "")
  );
}
function shell() {
  const { channels, me } = state;
  $("main").innerHTML =
    "<aside><small>CHANNELS</small>" +
    channels
      .map((x) => btn("channel", x, x, x === channel ? "selected" : ""))
      .join("") +
    '</aside><div><select aria-label="Channel" id=mobile>' +
    channels
      .map(
        (x) =>
          '<option value="' + esc(x) + '" ' +
          (channel === x ? "selected" : "") +
          ">" +
          esc(x) +
          "</option>",
      )
      .join("") +
    "</select><div class=row><h1>" +
    esc(channel) +
    "</h1><small>" +
    person(me.id) +
    (owner() ? "" : " · " + me.role) +
    "</small></div><nav>" +
    ["Posts", "Resources", ...(mod() ? ["Review"] : [])]
      .map((x) => btn("view", x, x, x === view ? "selected" : ""))
      .join("") +
    btn("leave", "Sign out") +
    "</nav><div id=compose></div><div id=feed></div></div>";
  $("#mobile").onchange = (e) => switchTo(e.target.value, "Posts");
  compose();
  feed();
}
function compose() {
  let poll = channel === "Polls" && !reply;
  $("#compose").innerHTML =
    view === "Review"
      ? ""
      : view === "Resources"
        ? '<div class=panel><b>Share a resource</b><p>Up to 10 MB · PDF, DOCX, PPTX or images. Approval required. Files expire 7 days after approval. Only share material you have permission to share.</p><form id=upload><input type=file name=file required accept=".pdf,.docx,.pptx,.png,.jpg,.jpeg,.webp"><button class=primary>Submit for review</button></form></div>'
        : channel === "Announcements" && !mod()
          ? "<p>Announcements from your class moderators</p>"
          : "<div class=panel>" +
            (reply
              ? "Replying to " +
                person(reply.author) +
                " " +
                btn("cancel", "Cancel")
              : "") +
            (channel === "Graduation"
              ? "<p>Share a senior memory. Only mention others with their permission. Posts remain until deleted.</p>"
              : "") +
            '<form id=post><textarea aria-label="Message" required maxlength=1500 name=body placeholder="' +
            (poll ? "Ask your class a question" : "Write to " + esc(channel)) +
            '"></textarea>' +
            (poll
              ? '<textarea aria-label="Options" name=options required placeholder="One answer per line · 2–8 choices"></textarea><label>Optional voting deadline (your device time)<input type=datetime-local name=closes></label><small>Everyone in the class can see who voted for each option.</small>'
              : "") +
            "<button class=primary>" +
            (poll ? "Create poll" : reply ? "Send reply" : "Post") +
            "</button></form></div>";
}
function post(p) {
  let own = p.author === state.me.id,
    closed = p.closes && Date.parse(p.closes) <= Date.now(),
    votes = state.votes.filter((v) => v.poll === p.id),
    parent = state.feed.find((q) => q.id === p.parent);
  return (
    '<article data-entry="'+esc(p.id)+'"><div class=row><b><span class=avatar>' +
    person(p.author).split(" ")[0].slice(0, 1) +
    "</span>" +
    person(p.author) + badge(p,Date.parse(p.created_at)) +
    "</b><small>" +
    (p.pinned ? "Pinned · " : "") +
    when(p.created_at) +
    "</small></div>" +
    (p.parent
      ? "<blockquote>" +
        esc(parent?.body.slice(0, 90) || "Earlier post") +
        "</blockquote>"
      : "") +
    "<div class=body dir=auto>" +
    esc(p.body) +
    "</div>" +
    (p.options
      ? "<small>" +
        votes.length +
        " votes · Visible to classmates · " +
        (closed
          ? "Closed"
          : p.closes
            ? "Closes " + when(p.closes)
            : "Tap to vote or change your vote") +
        "</small>" +
        p.options
          .map((x, i) => {
            let list = votes.filter((v) => v.choice === i),
              pct = Math.round((list.length * 100) / (votes.length || 1));
            return (
              '<button class="vote ' +
              (list.some((v) => v.voter === state.me.id) ? "mine" : "") +
              '" style="--pct:' +
              pct +
              '%" data-action=vote data-id="' +
              p.id +
              '" data-choice="' +
              i +
              '" ' +
              (closed ? "disabled" : "") +
              ">" +
              esc(x) +
              " · " +
              pct +
              "% (" +
              list.length +
              ")<small>" +
              list.map((v) => person(v.voter)).join(", ") +
              "</small></button>"
            );
          })
          .join("")
      : "") +
    "<nav>" +
    (channel === "Announcements" && !mod() ? "" : btn("reply", "Reply", p.id)) +
    (own && !p.options ? btn("edit", "Edit", p.id) : "") +
    (mod() ? btn("pin", p.pinned ? "Unpin" : "Pin", p.id) : "") +
    (own || mod()
      ? btn("delete", "Delete", p.id) +
        (p.options && !closed ? btn("close", "Close poll", p.id) : "")
      : "") +
    btn("report", "Report", p.id) +
    "</nav></article>"
  );
}
function badge(item,created){
  if(item.author===state.me.id||!classActivity.fresh(item.id,created))return "";
  return '<span class="fresh" data-until="'+(created+86400000)+'">'+local("NEW","جديد")+'</span>';
}
function pinned(f){
 return f.state==="approved"&&Number(localStorage.getItem("f27pin:"+state.me.id+":"+f.id))>Date.now();
}
function file(f) {
  const hours=Math.ceil((Date.parse(f.expires)-Date.now())/3600000);
  const ready=f.state!=="uploading"&&hours>0;
  const img=isPicture(f);
  const stamp=Date.parse(f.expires)-(f.state==="approved"?7:2)*86400000;
  const ext=f.title.split('.').pop().toUpperCase();
  return '<article class="resource" data-entry="'+esc(f.id)+'">'+
    '<div class="file-meta">'+(img?'':'<strong class="file-type">'+esc(ext)+'</strong>')+
    '<div><b dir="auto" data-raw>'+esc(f.title)+'</b>'+ (ready?badge(f,stamp):'')+
    '<p>'+person(f.author)+' · '+(f.bytes/1e6).toFixed(2)+' MB</p></div></div>'+
    (img&&ready?'<button class="photo" data-action="preview" data-id="'+esc(f.id)+'"><img data-photo="'+esc(f.id)+'" alt="'+esc(f.title)+'"></button>':'')+
    '<small class="'+(hours<=24?'warn':'')+'">'+(f.state==='approved'?'':esc(f.state)+' · ')+
    local("Expires ","ينتهي ")+when(f.expires)+'</small><nav>'+
    (ready&&f.state==="approved"?btn("pin",pinned(f)?local("Unpin","إلغاء التثبيت"):local("Pin for me","تثبيت لي"),f.id):'')+
    (ready?btn("preview",img?local("Enlarge","تكبير"):local("Preview","معاينة"),f.id)+btn("download","Download",f.id):'')+
    (mod()&&f.state==='pending'?btn("approve","Approve",f.id,"primary"):'')+
    (mod()||f.author===state.me.id?btn("discard",f.state==='pending'?'Reject':'Delete',f.id):'')+
    btn("report","Report",f.id)+'</nav></article>';
}
function requests() {
  if (!owner()) return "";
  const list = state.requests || [];
  return (
    "<article><h3>Join requests · " +
    list.length +
    "</h3><p>Match the reference with your classmate before approving. Names alone do not verify identity.</p>" +
    list
      .map(
        (x) =>
          "<div class=row><b>" +
          esc(x.name) +
          " · " +
          esc(x.id.slice(0, 8)) +
          "</b><nav>" +
          btn("acceptRequest", "Approve student", x.id, "primary") +
          btn("rejectRequest", "Reject", x.id) +
          "</nav></div>",
      )
      .join("") +
    "</article>"
  );
}
function review() {
  return (
    requests() +
    "<article><b>Storage · " +
    (state.used / 1e6).toFixed(1) +
    ' MB reserved of 900 MB</b><progress max=900000000 value="' +
    state.used +
    '"></progress><p>Pending files expire after 48 hours.</p>' +
    (owner()
      ? btn("invite", "Create invitation", "", "primary") +
        "<details><summary>Manage members</summary>" +
        state.people
          .map(
            (p) =>
              "<div>" +
              person(p.id) +
              " · " +
              (p.active ? p.role : "removed") +
              (p.role === "owner"
                ? ""
                : "<nav>" +
                  btn("invite", "Reissue code", p.id) +
                  (p.active && p.name
                    ? btn(
                        p.role === "student" ? "moderator" : "student",
                        p.role === "student" ? "Promote" : "Demote",
                        p.id,
                      )
                    : "") +
                  (p.active ? btn("removeMember", "Remove", p.id) : "") +
                  "</nav>") +
              "</div>",
          )
          .join("") +
        "</details>"
      : "") +
    "</article><h3>Pending uploads</h3>" +
    (state.files
      .filter((x) => x.state === "pending")
      .map(file)
      .join("") || "<p>Nothing waiting.</p>") +
    "<h3>Reports</h3>" +
    state.reports
      .map(
        (r) =>
          "<article>" +
          person(r.author) +
          " · " +
          esc(r.reason) +
          "<p>" +
          esc(r.summary) +
          "</p>" +
          (r.kind ? btn(r.kind, "Remove content", r.item) : "") +
          btn("resolve", "Resolve", r.id) +
          "</article>",
      )
      .join("")
  );
}
function feed() {
  let el = $("#feed");
  if (!el) return;
  classActivity.update(state,channel,view);
  paintDots();
  let html =
    view === "Review"
      ? review()
      : view === "Resources"
        ? state.files
            .filter((x) => x.channel === channel)
            .sort((a,b)=>Number(pinned(b))-Number(pinned(a)))
            .map(file)
            .join("")
        : state.feed.map(post).join("");
  html = html || "<article>Nothing here yet.</article>";
  if (el.dataset.rendered !== html) {
    el.innerHTML = html;
    el.dataset.rendered = html;
    loadPictures(el);
    for(const badge of el.querySelectorAll('.fresh')){
      setTimeout(()=>badge.remove(),Math.max(0,Number(badge.dataset.until)-Date.now()));
    }
  }
}
async function read(full = false) {
  let ticket = ++serial;
  try {
    let s = await api("read");
    if (ticket !== serial) return;
    if (!s) {
      if (state?.pending)
        notice(
          "Request no longer active. Check with the class owner before retrying.",
        );
      if (state || !$("#join")) login();
      return;
    }
    if (s.pending) {
      if (!state?.pending)
        $("main").innerHTML =
          "<article class=login><h1>Waiting for approval</h1><p>Show this reference to your class owner so they can verify your request.</p><h2>" +
          esc(s.reference) +
          "</h2><p>This browser checks automatically. Requests expire in 48 hours.</p>" +
          btn("cancelRequest", "Cancel request") +
          "</article>";
      state = s;
      classActivity.update(null);
      clearMedia();
      return;
    }
    if (!state || state.pending || s.me.role !== state.me.role) {
      full = true;
      view = "Posts";
      reply = null;
    }
    if(state?.me?.id!==s.me.id)clearMedia();
    state = s;
    pruneMedia();
    if (full||$('.selected[data-action=view]')?.dataset.id!==view||$('#mobile')?.value!==channel) shell();
    else feed();
  } catch (e) {
    notice(e.message);
  }
}
function switchTo(c, v) {
  preview.close();
  channel = c;
  view = v;
  reply = null;
  read(true);
}
async function act(fn) {
  if (busy) return;
  busy = true;
  notice("");
  try {
    await fn();
  } catch (e) {
    notice(e.message);
  } finally {
    busy = false;
  }
}
document.addEventListener("submit", (e) => {
  e.preventDefault();
  let f = e.target,
    body = Object.fromEntries(new FormData(f));
  act(async () => {
    if (["join", "ownerLogin"].includes(f.id)) {
      await api(f.id, body);
      await read(true);
      return;
    }
    if (f.id === "upload") {
      let file = body.file;
      if (!file.size || file.size > 10000000)
        throw Error("Choose a file up to 10 MB.");
      let { signedUrl, id } = await api("upload", {
        title: file.name,
        bytes: file.size,
      });
      let result = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type, "x-upsert": "false" },
        body: file,
      });
      if (!result.ok)
        throw Error("Upload failed. Check the file type and size.");
      await api("finish", { id });
    } else {
      if (body.options)
        body.options = body.options
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean);
      if (body.closes) body.closes = new Date(body.closes).toISOString();
      await api("post", { ...body, parent: reply?.id });
    }
    reply = null;
    compose();
    await read();
  });
});
document.addEventListener("click", (e) => {
  const entry=e.target.closest('[data-entry]');
  if(entry){classActivity.open(entry.dataset.entry);entry.querySelector('.fresh')?.remove()}
  let target = e.target.closest("[data-action]");
  if (!target) return;
  let { action: a, id, choice } = target.dataset;
  if(a==="pin"){
    const f=state.files.find(x=>x.id===id);if(!f)return;
    const key="f27pin:"+state.me.id+":"+id;
    if(pinned(f))localStorage.removeItem(key);else localStorage.setItem(key,String(Date.parse(f.expires)));
    return feed();
  }
  if(a==="preview")return showFile(id);
  if(a==="download")return downloadFile(id);
  if (a === "channel") return switchTo(id, classActivity.has('Resources',id)&&!classActivity.has('Posts',id)?'Resources':'Posts');
  if (a === "view") {
    const destination=id==="Resources" ? unreadResources() : null;
    return switchTo(destination||channel,id);
  }
  let p = state.feed?.find((x) => x.id === id);
  if (a === "reply" || a === "cancel") {
    reply = a === "reply" ? p : null;
    compose();
    $("#post textarea")?.focus();
    return;
  }
  act(async () => {
    if (
      [
        "acceptRequest",
        "rejectRequest",
        "student",
        "moderator",
        "removeMember",
        "delete",
        "discard",
        "close",
        "approve",
        "leave",
      ].includes(a) ||
      (a === "invite" && id)
    ) {
      if (
        !confirm(
          {
            acceptRequest:
              "Approve this student after verifying their reference?",
            rejectRequest: "Reject this request?",
            leave: "You will need approval or a new owner code to return.",
            delete: "Delete this post and its replies?",
            invite: "Revoke this session and issue a new code?",
            discard: "Permanently remove this file?",
            approve: "Share this file with the class?",
          }[a] || "Confirm " + a + "?",
        )
      )
        return;
    }
    let b = { id, choice: Number(choice) };
    if (a === "edit") {
      b.body = prompt("Edit message", p.body);
      if (!b.body) return;
    }
    if (a === "report") {
      b.reason = prompt("What should a moderator check?");
      if (!b.reason) return;
    }
    let out = await api(a, b);
    if(a==='leave'){++serial;channel='General';reply=null;login();return}
    if (a === "cancelRequest") {
      login();
      return;
    }
    if (out.code)
      prompt(
        "Copy this one-time code privately. It expires in 48 hours.",
        out.code,
      );
    if (out.signedUrl) {
      location.href = out.signedUrl;
      return;
    }
    await read();
  });
});
// MEDIA
const local=(en,ar)=>prefs.lang==='ar'?ar:en;
words('Download=تنزيل|Report=إبلاغ|Approve=موافقة|Reject=رفض|Share a resource=مشاركة ملف|Nothing here yet.=لا يوجد شيء هنا بعد.');
function unreadResources(){
  if(classActivity.has('Resources',channel))return channel;
  return state.channels.find(c=>classActivity.has('Resources',c));
}
function paintDots(){
  const any=c=>classActivity.has('Resources',c)||classActivity.has('Posts',c);
  document.querySelectorAll('[data-action=view]').forEach(el=>classActivity.mark(el,el.dataset.id==='Resources'?!!unreadResources():classActivity.has(el.dataset.id,channel)));
  document.querySelectorAll('[data-action=channel]').forEach(el=>classActivity.mark(el,any(el.dataset.id)));
  for(const o of $('#mobile').options){
    const label=(any(o.value)?'🔴 ':'')+(prefs.lang==='ar'?dict[o.value]||o.value:o.value);
    if(o.textContent!==label)o.textContent=label;
  }
  const other=state.channels.find(c=>c!==channel&&any(c));
  let next=$('#unreadNext');
  if(next?.dataset.id!==other){
    next?.remove();
    if(other){
      $('#mobile').insertAdjacentHTML('afterend','<button id="unreadNext" data-action="channel" data-id="'+esc(other)+'" data-unread>'+local('New in ','جديد في ')+esc(prefs.lang==='ar'?dict[other]||other:other)+'</button>');
    }
  }
}
const isPicture=f=>/\.(png|jpe?g|webp)$/i.test(f.title);
const preview=document.createElement('dialog');
preview.className='file-viewer';
document.body.append(preview);
let previewId, version=0, media=new Map(), observed;
function release(id){
  const item=media.get(id);
  if(item?.url)URL.revokeObjectURL(item.url);
  media.delete(id);
}
function clearMedia(){
  preview.close();observed?.disconnect();
  for(const id of media.keys())release(id);
}
function findFile(id){
  return state?.files?.find(f=>f.id===id&&f.state!=='uploading'&&Date.parse(f.expires)>Date.now());
}
function pruneMedia(){
  if(preview.open&&!findFile(previewId))preview.close();
  for(const id of media.keys())if(!findFile(id))release(id);
}
async function getMedia(f){
  if(media.has(f.id))return media.get(f.id).pending;
  const item={};
  media.set(f.id,item);
  item.pending=(async()=>{
    const {signedUrl}=await api("download",{id:f.id});
    const res=await fetch(signedUrl,{cache:'no-store',credentials:'omit'});
    if(!res.ok)throw Error('Unavailable');
    const raw=await res.blob();
    if(media.get(f.id)!==item||!findFile(f.id))throw Error('Expired');
    const mime={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'}[f.title.split('.').pop().toLowerCase()]||'application/octet-stream';
    item.blob=raw.slice(0,raw.size,mime);
    item.url=URL.createObjectURL(item.blob);
    return item;
  })().catch(err=>{if(media.get(f.id)===item)release(f.id);throw err});
  return item.pending;
}
function loadPictures(el){
  observed?.disconnect();
  const load=async img=>{
    const f=findFile(img.dataset.photo);
    if(!f)return;
    const failed=()=>{img.parentElement?.replaceChildren(local('Tap to retry','اضغط للمحاولة مجددا'));release(f.id)};
    try{
      const m=await getMedia(f);
      if(img.isConnected){img.onerror=failed;img.src=m.url}
    }catch{if(img.isConnected)failed()}
  };
  observed=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){observed.unobserve(e.target);load(e.target)}
  }),{rootMargin:'300px'});
  el.querySelectorAll('[data-photo]').forEach(img=>observed.observe(img));
}
async function downloadFile(id){
  const f=findFile(id);if(!f)return;
  try{
    const a=document.createElement('a');
    a.href=(await getMedia(f)).url;a.download=f.title;
    document.body.append(a);a.click();a.remove();
  }catch{
    try{location.href=(await api('download',{id})).signedUrl}catch(e){notice(e.message)}
  }
}
// Read only the text of Office XML parts, locally. Never send class links to an external viewer.
async function officeText(blob){
  const bytes=new Uint8Array(await blob.arrayBuffer()), dv=new DataView(bytes.buffer);
  const u16=p=>dv.getUint16(p,true),u32=p=>dv.getUint32(p,true);
  let pos=bytes.length-22;
  while(pos>=0&&u32(pos)!==0x06054b50)pos--;
  if(pos<0)throw Error();
  const count=u16(pos+10),parts=[],decoder=new TextDecoder();
  pos=u32(pos+16);
  for(let i=0;i<count;i++){
    if(u32(pos)!==0x02014b50)throw Error();
    const n=u16(pos+28),name=decoder.decode(bytes.slice(pos+46,pos+46+n));
    if(/^(word\/document|ppt\/slides\/slide\d+)\.xml$/.test(name)){
      const start=u32(pos+42),offset=start+30+u16(start+26)+u16(start+28);
      parts.push({name,offset,length:u32(pos+20),method:u16(pos+10)});
    }
    pos+=46+n+u16(pos+30)+u16(pos+32);
  }
  let result='',remaining=8e6;
  for(const part of parts.sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true})).slice(0,80)){
    let stream=blob.slice(part.offset,part.offset+part.length).stream();
    if(part.method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
    const reader=stream.getReader(),chunks=[];
    for(;;){
      const {done,value}=await reader.read();if(done)break;
      if((remaining-=value.length)<0){await reader.cancel();throw Error()}
      chunks.push(value);
    }
    const xml=await new Blob(chunks).text();
    if(/<!DOCTYPE/i.test(xml))throw Error();
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    result+=Array.from(doc.getElementsByTagNameNS('*','p'),p=>Array.from(p.getElementsByTagNameNS('*','t'),t=>t.textContent).join('')).join('\n')+'\n\n';
  }
  if(!result.trim())throw Error();
  return result.trim();
}
function gallery(){
  return state.files.filter(f=>isPicture(f)&&findFile(f.id)&&(view==='Review'?f.state==='pending':f.channel===channel));
}
function step(n){
  const list=gallery(),i=list.findIndex(f=>f.id===previewId);
  if(i>=0&&list[i+n])showFile(list[i+n].id);
}
async function showFile(id){
  const f=findFile(id);if(!f)return;
  const ticket=++version;
  previewId=id;
  classActivity.open(id);
  document.querySelectorAll('[data-entry]').forEach(el=>{if(el.dataset.entry===id)el.querySelector('.fresh')?.remove()});
  const pics=gallery(),idx=pics.findIndex(x=>x.id===id);
  preview.innerHTML='<div class="row"><b dir="auto">'+esc(f.title)+'</b><button id="dismiss">'+local('Close','إغلاق')+'</button></div><div id="canvas">'+local('Loading…','جار التحميل…')+'</div><div class="row">'+
    (idx>=0&&pics.length>1?'<div class="steps" dir="ltr"><button id="prevPic" aria-label="Previous" '+(!idx?'disabled':'')+'>‹</button><small>'+(idx+1)+' / '+pics.length+'</small><button id="nextPic" aria-label="Next" '+(idx===pics.length-1?'disabled':'')+'>›</button></div>':'')+
    btn('download','Download',id,'primary')+'</div>';
  preview.setAttribute('aria-label',f.title);
  $('#dismiss').onclick=()=>preview.close();
  if($('#prevPic')){$('#prevPic').onclick=()=>step(-1);$('#nextPic').onclick=()=>step(1)}
  if(prefs.lang==='ar')translate(preview);
  if(!preview.open)preview.showModal();
  const canvas=$('#canvas');
  const failed=()=>{canvas.textContent=local('Preview unavailable. Download to open this file.','تعذرت المعاينة. نزّل الملف لفتحه.')};
  try{
    const m=await getMedia(f);if(ticket!==version||!preview.open)return;
    if(isPicture(f)){
      const img=new Image();img.alt=f.title;img.onerror=failed;img.src=m.url;canvas.replaceChildren(img);
    }else if(/\.pdf$/i.test(f.title)){
      const frame=document.createElement('iframe');frame.title=f.title;frame.src=m.url;canvas.replaceChildren(frame);
    }else{
      const text=await officeText(m.blob);
      canvas.textContent=local('Text preview','معاينة النص')+'\n\n'+text;
    }
  }catch{failed()}
}
preview.addEventListener('close',()=>{if(!preview.open){version++;preview.replaceChildren();previewId=null}});
preview.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
let touch;
preview.addEventListener('touchstart',e=>{touch=e.touches.length===1&&e.target.closest('#canvas')?e.touches[0]:null},{passive:true});
preview.addEventListener('touchend',e=>{
  if(!touch||e.touches.length||window.visualViewport?.scale>1)return;
  const end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY;
  touch=null;if(Math.abs(dx)>48&&Math.abs(dx)>1.6*Math.abs(dy))step(dx<0?1:-1);
},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!busy)read()});
addEventListener('storage',e=>{if(e.key==='f27-seen-v1:'+state?.me?.id&&$('#mobile')?.value===channel)feed()});
login();
read(true);
setInterval(() => {
  if (state && !document.hidden && !busy) read();
}, 15000);
