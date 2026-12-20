const key = "f27-shell-v2.0.4",
  files = [
    "./",
    "index.html",
    "style.css",
    "app.js",
    "ui.js",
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

self.addEventListener("push", event => {
  event.waitUntil(self.registration.showNotification("TESTING", {icon:"icons/f27-192.png", badge:"icons/f27-48.png",tag:"f27-test", data:{url:"./"}}));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(windows => {
    const existing=windows.find(w=>w.url.startsWith(self.registration.scope));
    return existing?existing.focus():clients.openWindow(self.registration.scope);
  }));
});
