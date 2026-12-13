'use strict';
const CACHE='karen-keygen-shell-v1';
const fixed=['./','./index.html','./keygen.css','./keygen.js','./keygen.webmanifest','./key.svg','./key-192.png','./key-512.png'];
const allow=new Set(fixed.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...allow]))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('karen-keygen-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!allow.has(e.request.url))return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(e.request.url))));
});
