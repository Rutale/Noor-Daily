// Change v1 to v2 (and so on) whenever you edit the app
const V='noor-v33',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(F);await Promise.all(['mp3','ogg','m4a','wav'].map(x=>c.add('adhan.'+x).catch(()=>{})))})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.title||'Noor Daily',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'prayer',vibrate:[250,100,250,100,250],data:{url:d.url||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'';
e.waitUntil(clients.matchAll({type:'window'}).then(l=>{if(l.length){l[0].focus();if(u)l[0].postMessage({go:u});return}return clients.openWindow('./'+u)}))});
