const C='tc-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.js','icon.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'Telecord',body:e.data?e.data.text():''}}
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cl=>{if(cl.some(c=>c.visibilityState==='visible'&&c.focused))return;
  return self.registration.showNotification(d.title||'Telecord',{body:d.body||'',tag:d.chat||'tc',renotify:true,icon:'6-icon-192.png',badge:'6-icon-192.png',data:{chat:d.chat}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const chat=e.notification.data&&e.notification.data.chat;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cl=>{if(cl.length){const c=cl[0];c.postMessage({chat});return c.focus()}return self.clients.openWindow('./'+(chat?'?chat='+chat:''))}))});
