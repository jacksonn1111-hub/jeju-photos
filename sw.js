// 홈 화면 설치용 서비스 워커: 페이지는 항상 최신본을 먼저 받아오고, 인터넷이 안 될 때만 저장본 사용
const C='jeju-page';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.mode!=='navigate')return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r)));
});
