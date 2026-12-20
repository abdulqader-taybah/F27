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
          "<option " +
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
    "<article><div class=row><b><span class=avatar>" +
    person(p.author).split(" ")[0].slice(0, 1) +
    "</span>" +
    person(p.author) +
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
function file(f) {
  const hours = Math.ceil((Date.parse(f.expires) - Date.now()) / 3600000);
  return (
    "<article><b>" +
    esc(f.title) +
    "</b><p>" +
    esc(f.channel) +
    " · " +
    person(f.author) +
    " · " +
    (f.bytes / 1000000).toFixed(2) +
    ' MB</p><small class="' +
    (hours <= 24 ? "warn" : "") +
    '">' +
    esc(f.state) +
    " · Expires " +
    when(f.expires) +
    (hours <= 24 ? " · Less than 24 hours left" : "") +
    "</small><nav>" +
    (f.state !== "uploading" ? btn("download", "Download", f.id) : "") +
    (mod() && f.state === "pending"
      ? btn("approve", "Approve", f.id, "primary")
      : "") +
    (mod() || f.author === state.me.id
      ? btn("discard", f.state === "pending" ? "Reject" : "Delete", f.id)
      : "") +
    btn("report", "Report", f.id) +
    "</nav></article>"
  );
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
  let html =
    view === "Review"
      ? review()
      : view === "Resources"
        ? state.files
            .filter((x) => x.channel === channel)
            .map(file)
            .join("")
        : state.feed.map(post).join("");
  html = html || "<article>Nothing here yet.</article>";
  if (el.dataset.rendered !== html) {
    el.innerHTML = html;
    el.dataset.rendered = html;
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
      return;
    }
    if (!state || state.pending || s.me.role !== state.me.role) {
      full = true;
      view = "Posts";
      reply = null;
    }
    state = s;
    if (full) shell();
    else feed();
  } catch (e) {
    notice(e.message);
  }
}
function switchTo(c, v) {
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
  let target = e.target.closest("[data-action]");
  if (!target) return;
  let { action: a, id, choice } = target.dataset;
  if (a === "channel") return switchTo(id, "Posts");
  if (a === "view") return switchTo(channel, id);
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
login();
read(true);
setInterval(() => {
  if (state && !document.hidden && !busy) read();
}, 15000);
