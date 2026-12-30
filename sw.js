// 설치에 필요한 최소 파일. 아무것도 저장하지 않고 늘 인터넷에서 새로 읽는다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const OFF = '<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>새꿈e교무실</title><body style="font:18px/1.6 sans-serif;text-align:center;padding:30vh 20px;word-break:keep-all"><p>인터넷에 연결되지 않았습니다.</p><p><button onclick="location.reload()" style="font:inherit;padding:12px 24px;margin-top:16px">다시 열기</button></p>';
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate' && new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request).catch(() => new Response(OFF, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
