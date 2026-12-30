const key = "f27-shell-v3.4.1-scroll",
  files = [
    "./",
    "index.html",
    "style.css",
    "app.js",
    "ui.js",
    "senior.js",
    "practice-data.js",
    "history-revision.html",
    "practice.js",
    "study.js","finals.js","final-practice.js","finals.pdf",
    "business-solved.html",
    "seniors/alharbi.webp",
    "seniors/alkurbi.webp",
    "seniors/almalky.webp",
    "seniors/alsalahi.webp",
    "seniors/alzaidi.webp",
    "seniors/azhar.webp",
    "seniors/fallatah.webp",
    "seniors/kuwair.webp",
    "seniors/mandorah.webp",
    "seniors/rajab.webp",
    "seniors/saggat.webp",
    "seniors/saifuddin.webp",
    "seniors/sindi.webp",
    "seniors/sirajalddin.webp",
    "seniors/taibah.webp",
    "icons/f27-48.png",
    "icons/f27-180.png",
    "icons/f27-192.png",
    "icons/f27-512.png",
    "app.webmanifest",
  ];
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("f27-shell-") && k !== key)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  );
self.onfetch = (e) => {
  const r = e.request;
  if (
    r.method !== "GET" ||
    !files.some(
      (f) => new URL(f, self.registration.scope).href === r.url.split("#")[0],
    )
  )
    return;
  if(!r.mode.includes("navigate")&&new URL(r.url).pathname!=="/index.html"){
    e.respondWith(caches.open(key).then(async c=>(await c.match(r))||fetch(r)));
    return;
  }
  e.respondWith(
    fetch(r, { cache: "no-cache" })
      .then(async (res) => {
        if (!res.ok) return (await caches.match(r)) || res;
        const cache = await caches.open(key);
        await cache.put(r, res.clone());
        return res;
      })
      .catch(() => caches.match(r)),
  );
};

const allowedRoutes=new Set(["/#0","/#1","/#3","/#9","/community.html"]);
self.addEventListener("push",event=>{
 let p={};try{p=event.data?.json()||{}}catch{}
 const title=typeof p.title==="string"?p.title.slice(0,100):"F27";
 const body=typeof p.body==="string"?p.body.slice(0,240):"";
 const url=allowedRoutes.has(p.url)?p.url:"/#0";
 const record=async()=>{
   const c=await caches.open("f27-notices");
   const at=Date.now();
   await c.put("/notification/"+at+"-"+encodeURIComponent(p.event||"test"),Response.json({title,body,at}));
   for(const k of (await c.keys()).slice(0,-40))await c.delete(k);
 };
 event.waitUntil(record().catch(()=>{}));
 event.waitUntil(self.registration.showNotification(title,{body,icon:"icons/f27-192.png",badge:"icons/f27-48.png",tag:"f27-"+String(p.event||"test").slice(0,120),data:{url}}));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const route=allowedRoutes.has(event.notification.data?.url)?event.notification.data.url:"/#0";
 const target=new URL(route,self.registration.scope).href;
 event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(async windows=>{
  const existing=windows.find(w=>w.url.startsWith(self.registration.scope));
  if(existing){await existing.navigate(target);return existing.focus()}
  return clients.openWindow(target);
 }));
});
