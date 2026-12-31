// 설치와 휴대전화 알림에 쓰는 파일. 화면은 저장하지 않고 늘 인터넷에서 새로 읽는다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const OFF = '<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>새꿈e교무실</title><body style="font:18px/1.6 sans-serif;text-align:center;padding:30vh 20px;word-break:keep-all"><p>인터넷에 연결되지 않았습니다.</p><p><button onclick="location.reload()" style="font:inherit;padding:12px 24px;margin-top:16px">다시 열기</button></p>';
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate' && new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request).catch(() => new Response(OFF, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
// 알림이 오면 보여 준다. t 제목, b 내용, g 같은 알림끼리 겹치지 않게 하는 이름, n 업무수첩 번호(내용은 서버가 모르므로 이 기기에 둔 것에서 찾는다)
self.addEventListener('push', e => e.waitUntil((async () => {
  let d = {}; try { d = e.data.json(); } catch {}
  if (d.n) try { const r = await (await caches.open('saeggum')).match('notes'), l = r ? await r.json() : {}; if (l[d.n]) d.b = l[d.n]; } catch {}
  await self.registration.showNotification(d.t || '새꿈e교무실', { body: d.b || '새 소식이 있습니다. 눌러서 확인하세요.', icon: 'icon-192.png', badge: 'badge.png', tag: d.g || 'saeggum', renotify: true, lang: 'ko' });
})()));
// 알림을 누르면 열려 있는 앱으로 가고, 없으면 새로 연다
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const w = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(c => /\/app\.html$/.test(new URL(c.url).pathname));
    if (w) { try { await w.focus(); w.postMessage('saeggum-tap'); return; } catch {} }
    await self.clients.openWindow('app.html');
  })());
});
// 브라우저가 알림 주소를 바꾸면 새로 받아 둔다. 다음에 앱을 열 때 서버에도 알려 준다
self.addEventListener('pushsubscriptionchange', e => { const o = e.oldSubscription && e.oldSubscription.options; if (o) e.waitUntil(self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: o.applicationServerKey }).catch(() => {})); });
