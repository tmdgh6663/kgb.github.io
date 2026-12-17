// KGB WORKOUT 서비스 워커: 앱이 닫혀 있어도 푸시 알림을 화면에 띄웁니다. (index.html과 같은 폴더에 두세요)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch { p = { data: { body: e.data ? e.data.text() : "" } }; }
  const d = p.data || p.notification || p;
  // 푸시를 받으면 반드시 알림을 보여줘야 해요 (iPhone은 안 보여주면 알림 권한이 취소돼요)
  e.waitUntil(self.registration.showNotification(d.title || "KGB WORKOUT", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png",
    tag: d.tag || undefined, renotify: !!d.tag, data: { go: d.go || "" }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || "";
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      if (c.url.startsWith(self.registration.scope)) { await c.focus(); c.postMessage({ go }); return; }   // 이미 열려 있으면 그 창으로
    }
    await self.clients.openWindow(self.registration.scope + (go ? "#" + go : ""));                          // 닫혀 있으면 앱을 새로 열기
  })());
});
