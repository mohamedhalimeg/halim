/* Halim’s Assistant: opens without internet. The newest page is always tried first. */
var C='halim-v2-2',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('halim-v2-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(caches.open(C).then(function(c){
      /* ask the site itself, not the browser's saved copy, so an update shows on the next open */
      var net=(e.request.mode==='navigate'?fetch(u.origin+u.pathname+u.search,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(function(r){if(r.ok)c.put(e.request.mode==='navigate'?'./':e.request,r.clone());return r});
      if(e.request.mode!=='navigate')return c.match(e.request).then(function(m){return m||net});
      return Promise.race([net,new Promise(function(_,j){setTimeout(j,3500)})]).catch(function(){return c.match('./').then(function(m){return m||net})});
    }));return;
  }
  if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(function(c){return c.match(e.request).then(function(m){return m||fetch(e.request).then(function(r){if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})})}));
  }
});
