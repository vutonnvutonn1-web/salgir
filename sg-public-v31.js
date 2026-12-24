const CACHE='salgir-public-v31',root=self.registration.scope;
const docs=/^(?:(?:live|room|stem|world|vault)\/)?(?:index\.html)?$/;
function kind(u){
 if(!u.startsWith(root))return '';
 const name=u.slice(root.length).split('?')[0];
 if(docs.test(name))return 'page';
 if(name==='live/stage.js'&&/[?]v=[a-f0-9]{8,}/.test(u))return 'script';
 if(/^(?:hero-portrait\.webp|cover\.jpg|live\/(?:cover|poster)\.jpg|live\/show33-[a-f0-9]+\.(?:jpg|webp)|world\/black-marble-[\w-]+\.jpg)$/.test(name))return 'image';
 if(name==='releases.json')return 'json';
 return '';
}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request, k=kind(q.url);
 if(q.method!=='GET'||!k||q.headers.has('range')||q.headers.has('authorization')||q.cache==='no-store')return;
 const u=new URL(q.url);
 if(k==='page' && (u.search||!['document',''].includes(q.destination)))return;
 if(k==='json'&&u.search)return;
 const key=k==='page'?q.url.replace(/index\.html$/,''):q.url;
 const prior=caches.open(CACHE).then(c=>c.match(key)).catch(()=>null);
 const network=async()=>{
  const r=await fetch(q);
  if(r.status===200&&!r.redirected&&!/private|no-store/i.test(r.headers.get('cache-control')||'')&&
   ({page:/text\/html/,script:/javascript/,image:/image\//,json:/json/})[k].test(r.headers.get('content-type')||'')){
    const copy=r.clone();
    save=caches.open(CACHE).then(c=>c.put(key,copy)).catch(()=>{});
  }
  return r;
 };
 let save=Promise.resolve(),work;
 const result=(async()=>{
  const old=await prior;
  if(old&&k==='script'&&q.cache!=='reload')return old;
  work=network();
  if(!old)return work;
  const age=Date.now()-Date.parse(old.headers.get('date')||'');
  if(age>86400000||!Number.isFinite(age))return work;
  const wait=q.cache==='reload'?3200:k==='image'?140:950;
  return Promise.race([work.then(r=>r.status>=500?old:r).catch(()=>old),new Promise(resolve=>setTimeout(()=>resolve(old),wait))]);
 })();
 e.respondWith(result);
 e.waitUntil(result.catch(()=>{}).then(()=>work).catch(()=>{}).then(()=>save));
});
