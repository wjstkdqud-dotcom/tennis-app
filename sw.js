// 스윙노트: 분석 완료 알림을 누르면 앱 화면으로 돌아오게 함
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if(c.url.split('#')[0].split('?')[0]===url.split('#')[0].split('?')[0]&&'focus' in c)return c.focus()}
    return self.clients.openWindow(url);
  }));
});
