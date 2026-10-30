self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k==='gjm-v1').map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
