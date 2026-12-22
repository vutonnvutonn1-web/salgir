(()=>{
const main=stadium.parentNode,C=stadium.getContext('2d'),portrait=new Image(),still=new Image(),tau=2*Math.PI;
portrait.src='artist.webp';still.src='poster.jpg';
let active=true,mode=0,ac,fft,data,seed=217,last=-100,W,H,sky,crowd;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function switchTo(a){active=a;main.classList.toggle('arena',a);arenaBtn.setAttribute('aria-pressed',a);clipBtn.setAttribute('aria-pressed',!a);last=-100}
arenaBtn.onclick=()=>switchTo(true);clipBtn.onclick=()=>switchTo(false);
cam.onclick=()=>{mode=(mode+1)%4;cam.querySelector('span').textContent=['Автокамера','Общий план','Слева','Крупный план'][mode];last=-100}
play.addEventListener('click',()=>{try{if(location.protocol==='file:')return;if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();fft=ac.createAnalyser();fft.fftSize=2048;fft.smoothingTimeConstant=.65;data=new Uint8Array(fft.frequencyBinCount);let src=ac.createMediaElementSource(song);src.connect(ac.destination);src.connect(fft)}ac.resume()}catch{}},true)
function energy(a,b){let sum=0,n=0;for(let i=Math.ceil(a*2048/ac.sampleRate);i<=b*2048/ac.sampleRate;i++){sum+=data[i];n++}return sum/(n*255)}
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
function line(c,x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function glow(c,x,y,r,col,a=1){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
const pink='#ff1771',blue='#116dff',ice='#56deff';
function setup(){W=stadium.width=Math.min(1920,innerWidth*Math.min(devicePixelRatio,2));H=stadium.height=Math.round(W*stadium.clientHeight/stadium.clientWidth);seed=217;
let c=layer(2400,1120);sky=c.canvas;c.fillStyle='#040413';c.fillRect(0,0,2400,1120);glow(c,1090,460,760,'#5221a1',.8);glow(c,700,400,630,blue,.36);glow(c,1700,400,650,pink,.35)
for(let i=0;i<3200;i++)dot(c,rand()*2400,rand()*480,rand()*1.25,'#ffffff8a')
for(let j=0;j<4;j++){for(let x=0;x<2400;x+=3){let y=346+j*75-Math.pow((x-1200)/1040,2)*176;c.fillStyle='#080916';c.fillRect(x,y,4,74);for(let n=0;n<11;n++)dot(c,x+3*rand(),y+67*rand(),rand()*1.5,['#ffffffb0','#488cfb91','#fc327680','#655ae3'][n%4]);c.fillStyle=j%2?pink:ice;c.fillRect(x,y+69,4,2)}}
for(let s of [-1,1])for(let i=0;i<85;i++){let x=1200+s*(420+rand()*740);glow(c,x,410+rand()*250,70+rand()*190,s<0?blue:pink,.08)}
c=layer(2400,740);crowd=c.canvas;
for(let j=0;j<13;j++){let r=3+j*j*.085;for(let x=0;x<2400;x+=r*1.6){let y=10+j*5+j*j*1.5+rand()*r*3,dx=x+r*rand();c.fillStyle='#040411';c.fillRect(x-r*.9,y+r,3*r,r*5);dot(c,dx,y,r+1,x<1200?'#364194':'#81164e');dot(c,dx,y+1,r,'#040411');dot(c,dx,y+r*2.7,r*1.95,'#040411');if(rand()<.24){let u=x+(rand()-.5)*r*4,v=y-r*(1+rand()*3);line(c,x,y+2*r,u,v,'#060515',r*.68);dot(c,u,v,r*.48,'#060515');if(rand()<.58){glow(c,u,v,r*2.3,'#accaff',.65);c.fillStyle='#fff';c.fillRect(u-r*.35,v-r,r*.7,r*1.2)}}}}
}
setup();addEventListener('resize',setup)
const camera=new THREE.PerspectiveCamera(52,1,1,5000),point=new THREE.Vector3();
function poly(points,fill){C.beginPath();for(let [x,y] of points)C.lineTo(x,y);C.closePath();C.fillStyle=fill;C.fill()}
function beam(x,y,u,v,r,col,alpha){let g=C.createLinearGradient(x,y,u,v);g.addColorStop(0,col);g.addColorStop(1,col+'00');C.globalAlpha=alpha;poly([[x-3,y],[x+3,y],[u+r,v],[u-r,v]],g);C.globalAlpha=1}
const slotsUI=document.getElementById('slots'),names=['Заставка','Центр','Слева','Справа'],notes=['Фото на центральном экране до начала песни.','Для силуэта выбери файл .sgr32.mp4 с ПК. Обычное видео появится на экране.','Один ролик на всю левую стену.','Один ролик на всю правую стену.'];
let clips=[null,null,null,null],draft=[],sel=1,loading=false,explicit=false;
const cut=layer(300,525),sampleCtx=sample.getContext('2d');
const redraw=()=>{last=-1;if(sourcePanel.open)preview()};
function release(x){if(!x)return;if(x.v.pause){x.v.pause();x.v.removeAttribute('src');x.v.load()}URL.revokeObjectURL(x.url)}
function discard(a,b){for(const x of a)if(x&&!b.some(y=>y?.url===x.url))release(x)}
async function loadFile(i,f,settings={}){
 const v=i?document.createElement('video'):new Image(),url=URL.createObjectURL(f);
 if(i){v.muted=true;v.playsInline=true;v.preload='auto'}
 if(i!==1&&/\.sgr32\.mp4$/i.test(f.name)){URL.revokeObjectURL(url);throw Error('Для этого файла выбери Центр.')}const x={pose:{zoom:100,x:0,y:0,halo:13,trim:0},fit:i===1?'fit':'fill',pos:50,start:0,key:false,...settings,f,url,v,alpha:i===1&&/\.sgr32\.mp4$/i.test(f.name)};
 try{await new Promise((ok,fail)=>{let timer=setTimeout(fail,18000);v[i?'onloadeddata':'onload']=()=>{clearTimeout(timer);ok()};v.onerror=()=>{clearTimeout(timer);fail()};v.src=url});
 if(i&&(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<=0))throw Error();
 v.onseeked=redraw;v.onended=()=>{let m=clips.find(y=>y?.v===v);if(m&&!song.paused){v.currentTime=m.start;v.play().catch(()=>{})}};
 return x}catch(e){release(x);throw Error('Не удалось открыть файл. Попробуй '+(i?'MP4 H.264.':'JPG или PNG.'))}
}
function sync(){for(let x of clips.slice(1))if(x){let v=x.v;let target=x.start+song.currentTime%(v.duration-x.start);if(Math.abs(target-v.currentTime)>.08)v.currentTime=target;if(!song.paused)v.play().catch(()=>{statusLine.textContent='Браузер остановил видео. Нажми «Слушать» ещё раз.'})}redraw()}
song.addEventListener('play',sync);song.addEventListener('seeked',sync);
song.addEventListener('pause',()=>{clips.slice(1).forEach(x=>x?.v.pause());redraw()});
function fitImage(c,v,x,y,w,h,fit='fill',p=50){
 let sw=v.videoWidth||v.naturalWidth,sh=v.videoHeight||v.naturalHeight;if(!sw||!sh||v.readyState<2)return;
 let a=Math.max(w/sw,h/sh),b=Math.min(w/sw,h/sh);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 if(fit==='fit'){let g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#112043');g.addColorStop(1,'#340b27');c.fillStyle=g;c.fillRect(x,y,w,h);c.globalAlpha=0}
 c.drawImage(v,x+(w-a*sw)*p/100,y+(h-a*sh)*p/100,sw*a,sh*a);
 if(fit==='fit'){c.globalAlpha=1;c.fillStyle='#08091c85';c.fillRect(x,y,w,h);c.drawImage(v,x+(w-b*sw)/2,y+(h-b*sh)/2,sw*b,sh*b)}
 c.restore()
}
function drawSlot(c,i,x,y,w,h,arr){
 const q=arr[i];c.fillStyle='#090a18';c.fillRect(x,y,w,h);
 if(i===1&&q&&(q.alpha||q.key)){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x+w/2,y+h*.43);c.scale(h/360,h/360);glow(c,0,0,196,'#453184',.66);place(c,q);c.restore();return}
 if(q&&(!q.v.pause||q.v.readyState>=2)){fitImage(c,q.v,x,y,w,h,q.fit,q.pos);return}
 if(i<2){if(q&&i===1)return;if(i===1&&arr[0]){drawSlot(c,0,x,y,w,h,arr);return}
 glow(c,x+w*.25,y+h*.42,w*.7,blue,.65);glow(c,x+w*.8,y+h*.55,w*.65,pink,.6);
 if(portrait.naturalWidth)c.drawImage(portrait,x+w*.16,y-h*.13,w*.68,h*1.14)}
 else fitImage(c,!song.paused&&film.readyState>=2?film:still,x,y,w,h,'fill',i===2?0:100)
}
function preview(){
 const c=sampleCtx;c.clearRect(0,0,1040,294);
 for(let [i,x,y,w,h] of [[2,12,57,364,180],[sel===0?0:1,388,23,264,248],[3,664,57,364,180]]){
 drawSlot(c,i,x,y,w,h,draft);c.strokeStyle=i===sel?'#ff5093':'#444659';c.lineWidth=i===sel?5:2;c.strokeRect(x,y,w,h)}
}
function ui(){
 [...slotsUI.children].forEach((b,i)=>b.setAttribute('aria-pressed',sel===i));
 let q=draft[sel];slotHint.textContent=notes[sel]+' '+(q?q.f.name:'По умолчанию');
 options.hidden=!q;clearOne.disabled=!q;localFile.accept=sel?'video/*':'image/jpeg,image/png,image/webp';
 if(q){framing.value=q.fit;focusX.value=q.pos;posLabel.hidden=q.fit==='fit';keyLabel.hidden=sel!==1||q.alpha;
 let poseOn=sel===1&&(q.alpha||q.key);posePanel.hidden=!poseOn;framing.parentElement.hidden=poseOn;if(poseOn){posLabel.hidden=true;poseTitle.textContent=q.alpha?'AI · фон удалён на ПК':'Хромакей · только для зелёного фона';
 for(const name of Object.keys(q.pose)){let el=document.getElementById('pose_'+name),o=document.getElementById('out_'+name);el.value=q.pose[name];o.value=el.value;el.oninput=()=>{o.value=el.value;q.pose[name]=+el.value;preview()}}}
 keying.checked=q.key;timeLabel.hidden=!sel;offset.value=q.start;if(sel)offset.max=Math.max(0,Math.floor(q.v.duration*10-1)/10)}
 preview()
}
names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{sel=i;statusLine.textContent='';ui()};slotsUI.append(b)});
sourceBtn.onclick=()=>{explicit=true;song.pause();draft=clips.map(x=>x?{...x,pose:{...x.pose}}:null);sourcePanel.showModal();ui()};
sourcePanel.onclose=()=>{discard(draft,clips);draft=[];sync()};
pick.onclick=()=>localFile.click();
function busy(v){loading=v;for(let el of sourcePanel.querySelectorAll('button,input,select'))el.disabled=v}
sourcePanel.oncancel=e=>{if(loading)e.preventDefault()};
localFile.onchange=async()=>{let f=localFile.files[0];if(!f)return;localFile.value='';busy(true);statusLine.textContent='Открываю…';
 try{let x=await loadFile(sel,f);discard([draft[sel]],clips);draft[sel]=x;statusLine.textContent=''}catch(e){statusLine.textContent=e.message}finally{busy(false);ui()}};
clearOne.onclick=()=>{discard([draft[sel]],clips);draft[sel]=null;ui()};
resetAll.onclick=()=>{discard(draft,clips);draft=clips.map(()=>null);rememberScene.checked=false;ui()};
framing.onchange=()=>{draft[sel].fit=framing.value;ui()};focusX.oninput=()=>{draft[sel].pos=+focusX.value;preview()};
offset.onchange=()=>{let x=draft[sel];if(!offset.checkValidity())offset.value=x.start;x.v.currentTime=x.start=+offset.value};
keying.onchange=()=>{draft[1].key=keying.checked;ui()};
function db(action,items){return new Promise((ok,fail)=>{let r=indexedDB.open('salgir-live-31',1);r.onupgradeneeded=()=>r.result.createObjectStore('scene');r.onerror=fail;r.onsuccess=()=>{let d=r.result,t=d.transaction('scene',action==='get'?'readonly':'readwrite'),o=t.objectStore('scene'),a=action==='set'?o.put(items,'mix'):action==='get'?o.get('mix'):o.delete('mix');t.oncomplete=()=>{d.close();ok(a.result)};t.onabort=()=>{d.close();fail()}}})}
let saved=false;
applyTake.onclick=async()=>{
 if(loading)return;busy(true);
 try{if(rememberScene.checked){await db('set',draft.map(x=>x?{f:x.f,start:x.start,pos:x.pos,fit:x.fit,key:x.key,pose:x.pose}:null));saved=true}
 else if(saved){await db('delete');saved=false}}
 catch{statusLine.textContent='Браузер не сохранил изменения. Проверь свободное место или отключи сохранение.';busy(false);ui();return}
 busy(false);discard(clips,draft);clips=draft;statusLine.textContent='';sourcePanel.close();switchTo(true);song.currentTime=0;sync()
};
db('get').then(async items=>{if(!items)return;saved=true;rememberScene.checked=true;let a=await Promise.all(items.map((x,i)=>x?loadFile(i,x.f,x).catch(()=>null):null));if(explicit)discard(a,[]);else{clips=a;sync()}}).catch(()=>{});
function screen(s,col){
 C.save();C.translate(s<0?-655:155,s<0?-66:-115);C.transform(1,s*.098,0,1,0,0);
 C.fillStyle='#050514';C.fillRect(-6,-6,512,202);drawSlot(C,s<0?2:3,0,0,500,190,clips);
 C.fillStyle='#03031035';for(let i=0;i<190;i+=3)C.fillRect(0,i,500,1);
 line(C,0,190,500,190,col,3);C.restore()
}
const matte=layer(2,2),imageLayer=layer(2,2);
function place(c,q){
 const v=q.v;if(v.readyState<2)return;
 let split=q.alpha,w=v.videoWidth/(split?2:1),h=v.videoHeight;if(!w||!h)return;
 let r=Math.min(1,580/w,720/h),W=Math.round(w*r),H=Math.round(h*r);
 if(imageLayer.canvas.width!==W||imageLayer.canvas.height!==H){for(let o of [matte,imageLayer]){o.canvas.width=W;o.canvas.height=H}}
 imageLayer.drawImage(v,0,0,w,h,0,0,W,H);
 let img=imageLayer.getImageData(0,0,W,H),p=img.data;
 if(split){
 matte.drawImage(v,w,0,w,h,0,0,W,H);let m=matte.getImageData(0,0,W,H).data;
 for(let i=0;i<p.length;i+=4)p[i+3]=Math.min(255,Math.max(0,(m[i]-5)*1.04))
 }else{
 for(let i=0;i<p.length;i+=4){let d=p[i+1]-Math.max(p[i],p[i+2]);if(d>14){p[i+3]*=Math.max(0,1-(d-14)/50);p[i+1]-=d*.8}}
 }
 imageLayer.putImageData(img,0,0);
 let trim=q.pose.trim/100,edge=H*(1-trim),fade=imageLayer.createLinearGradient(0,edge-H*.08,0,edge);
 fade.addColorStop(0,'white');fade.addColorStop(1,'transparent');imageLayer.globalCompositeOperation='destination-in';imageLayer.fillStyle=fade;imageLayer.fillRect(0,0,W,H);imageLayer.globalCompositeOperation='source-over';
 let k=Math.min(320/W,298/edge)*q.pose.zoom/100,X=q.pose.x-W*k/2,Y=188+q.pose.y-edge*k;
 c.save();c.shadowColor='rgba(170,186,255,.82)';c.shadowBlur=q.pose.halo;c.drawImage(imageLayer.canvas,X,Y,W*k,H*k);c.restore()
}
function cloudTexture(){
 let a=layer(256,256),b=layer(256,256);seed=12;
 for(let n=4;n<=128;n*=2){for(let x=0;x<n;x++)for(let y=0;y<n;y++){let q=rand()*255;b.fillStyle='rgb('+q+','+q+','+q+')';b.fillRect(x,y,1,1)}a.globalAlpha=2/Math.sqrt(n);a.drawImage(b.canvas,0,0,n,n,0,0,256,256)}
 let im=a.getImageData(0,0,256,256),p=im.data;for(let i=0;i<p.length;i+=4){let x=(i/4%256-128)/128,y=((i/1024|0)-128)/128,d=Math.max(0,1-x*x-y*y);p[i+3]=Math.max(0,p[i]-78)*d*d*2;p[i]=195;p[i+1]=189;p[i+2]=240}a.putImageData(im,0,0);return a.canvas
}
const cloud=cloudTexture();
function mist(t,b,front){
 C.save();C.globalCompositeOperation='lighter';
 for(let i=0;i<12;i++){let s=i%2?1:-1,u=(t*.092+i*.31)%1,x=s*(200+(i*87%390)+u*95),y=front?168-u*180:55-u*385;
 C.globalAlpha=(front?.32:.19)*Math.sin(u*Math.PI)*(.72+b*.46);let w=200+u*360;C.drawImage(cloud,x-w/2,y-w*.32,w,w*.64)}
 C.restore()
}
function rig(s,col,t,level){
 C.save();C.scale(s,1);
 for(let h of [-204,-183])line(C,135,h,628,h+67,'#191a2d',6)
 for(let i=0;i<24;i++){let x=136+20*i,y=-203+i*2.7;line(C,x,y,x+20,y+23,'#4e4c69',1.8);line(C,x,y+21,x+20,y+3,'#45405c',1.7);
 if(i%2===0){C.fillStyle='#070711';C.fillRect(x-9,y+19,19,17);dot(C,x,y+35,7,col);glow(C,x,y+35,31,col,.8);dot(C,x,y+35,3.8,'#fff');beam(x,y+35,x+125*Math.sin(t*.83+i*.5),142,58,col,.18+level*.24)}}
 for(let i=0;i<11;i++){let x=637+i*1.1,y=-115+i*18;C.fillStyle='#090912';C.fillRect(x,y,39,17);line(C,x+3,y,x+37,y,'#515168');dot(C,x+6,y+9,1,ice)}
 C.restore()
}

let old=0;
function frame(ms){requestAnimationFrame(frame);if(!active||ms-old<32)return;old=ms;
let t=song.currentTime;if(last===t&&portrait.naturalWidth&&still.naturalWidth&&frame.ready)return;frame.ready=portrait.naturalWidth&&still.naturalWidth;last=t;
let bass=.37,mid=.4,high=.28;if(!fft&&!song.paused){bass=mid=high=(peaks[Math.floor(t*4)]||0)/100}if(fft&&!song.paused){fft.getByteFrequencyData(data);bass=energy(35,145);mid=energy(350,2400);high=energy(5000,13500)}
const motion=calm.matches?0:t;let m=mode||(calm.matches?1:[1,2,3,1,3,2,1,3][Math.floor(t/6)]),side=m===2?-167:0,z=m===3?820:1020;
if(!mode&&!calm.matches){
 let cycle=t/4.8,i=Math.floor(cycle),u=cycle-i;u=u*u*(3-2*u);
 let poses=[[0,1020],[-208,915],[55,756],[211,958],[0,805],[-104,955],[0,995],[0,1020]],a=poses[i],b=poses[i+1];
 side=a[0]+u*(b[0]-a[0]);z=a[1]+u*(b[1]-a[1])
}
let k=Math.min(H/1020,W/1220);if(W/H<1)k=Math.min(H/830,W/720);
let center=H*(W/H<1?.443:.373);camera.position.set(side,65,z);camera.lookAt(0,0,0);camera.updateMatrixWorld();
function at(x,y,d){point.set(x,-y,d).project(camera);return [point.x*498,-point.y*498]}
C.setTransform(1,0,0,1,0,0);C.fillStyle='#040410';C.fillRect(0,0,W,H);C.translate(W/2,center);C.scale(k,k);
let spread=Math.max(1,W/k/2250,H/k/985);C.drawImage(sky,-1200*spread,-450*spread,2400*spread,1120*spread);
C.save();let [cx,cy]=at(0,0,0);C.translate(cx-side*.39,cy);C.transform(1,side*0.00042,0,1,0,0);C.scale(1020/z,1020/z);
mist(motion,bass,false);for(let s of [-1,1]){let col=s<0?blue:pink;glow(C,340*s,-40,430,col,.48);C.globalCompositeOperation='lighter';
for(let i=0;i<10;i++){let x=s*(145+i*46);beam(x,-86,x+s*(490-i*80+110*Math.sin(t*.8+i)),-485,44,col,.5+mid*.4);glow(C,x,-85,63,col,.7);dot(C,x,-85,4,'white')}
C.globalCompositeOperation='source-over'}
poly([[-610,118],[610,118],[705,242],[-705,242]],'#090818');
for(let j=0;j<20;j++){let x=(j-9.5)*57;beam(x,126,x*1.14,238,28,x<0?blue:pink,.28+mid*.28)}
for(let i=0;i<4;i++)line(C,-600-i*19,148+i*21,600+i*19,148+i*21,i%2?pink:blue,3)
for(let s of [-1,1]){let col=s<0?ice:pink;
rig(s,col,motion,mid);screen(s,col);
for(let i=0;i<22;i++){let x=s*(152+i*24),y=-131+i*2.55;line(C,x,y,x+s*24,y+3,'#666689',2);line(C,x,y,x+s*24,y+16,'#383646',3);dot(C,x,y+12,3,'white');glow(C,x,y+12,17,col)}
}
C.fillStyle='#070317';C.fillRect(-141,-182,282,312);glow(C,-52,-36,189,blue,.82);glow(C,62,-36,183,pink,.78)
const hasTake=!!clips[1],playing=hasTake&&(!song.paused||t>0)&&!song.ended;
const solo=playing&&(clips[1].alpha||clips[1].key);if(solo){glow(C,0,0,142,'#6457ce',.5)}
else drawSlot(C,playing?1:0,-140,-132,280,260,clips);
C.fillStyle='#06051b44';for(let y=-180;y<126;y+=3)C.fillRect(-140,y,280,1);
C.fillStyle='white';C.textAlign='center';C.font='900 48px Arial';C.fillText('S A L G I R',0,-137);
for(let s of [-1,1]){let col=s<0?ice:pink;line(C,s*141,-182,s*141,124,col,3);C.globalCompositeOperation='lighter';for(let i=0;i<6;i++){let x=s*(170+i*80),u=s*(40+i*100+Math.cos(i+t*.9)*145);beam(x,135,u,-290,36,col,.16+high*.46);glow(C,x,135,53,col,.8);dot(C,x,135,5,'white')}
for(let i=0;i<7;i++){let x=s*(641-i*4);line(C,x,143,s*(890+75*i),-195+44*i+Math.sin(t)*40,col,1.3)}
C.globalCompositeOperation='source-over'}
glow(C,0,146,116,'#ffc6eb',.87);poly([[-86,128],[86,128],[132,242],[-132,242]],'#161223');for(let s of [-1,1])line(C,s*85,129,s*133,242,'#ffeaff',3)
if(!hasTake&&!clips[0]){C.save();C.translate(0,193);C.rotate(Math.sin(t*5.236)*.024);C.lineCap='round';let black='#060512';dot(C,0,-88,9,black);poly([[-14,-75],[-4,-81],[9,-79],[16,-71],[14,-41],[-15,-41]],black);
for(let s of [-1,1]){line(C,s*6,-45,s*13,-4,black,11);line(C,s*12,-3,s*18,-3,black,6)}
line(C,-11,-70,-22,-48,black,8);line(C,-22,-48,-25,-39,black,7);line(C,12,-70,24,-63,black,9);line(C,24,-63,11,-85,black,7);line(C,7,-85,23,-81,black,4);C.restore()
}
mist(motion,mid,true);
let flash=Math.max(0,1-(t%2.4)/.56);if(!calm.matches&&bass>.58&&flash>0){for(let s of [-1,1])for(let i=0;i<4;i++){let x=s*(223+i*107),h=(bass-.48)*290*flash*(.78+.22*Math.sin(t*35+i));glow(C,x,156,h*1.6,'#ff4400',.7);for(let n=0;n<10;n++){let u=x+Math.sin(n*51+t*20)*12;beam(x,157,u,157-h*(.7+n*.055),6,n%2?'#ff8b09':'#fff696',.95)}}}
for(let s of [-1,1]){for(let i=0;i<6;i++){let x=s*(181+80*i);C.fillStyle='#060510';C.fillRect(x-16,178,32,14);dot(C,x,182,6,'#fff');glow(C,x,182,25,s<0?ice:pink);if(i%2===0)beam(x,181,x+s*(220+Math.sin(motion*1.3)*190),-175,32,'#e1eaff',.24+high*.5)}}
if(solo)place(C,clips[1]);
else if(playing&&clips[1].v.readyState>=2)drawSlot(C,1,-140,-132,280,260,clips);
C.restore();
let [px,py]=at(0,202,125);C.drawImage(crowd,-1200*spread+px,py-15,2400*spread,740*spread)
for(let j=0;j<175;j++){let x=Math.sin(j*25.71)*1080,y=py+15+(j*83%247);if(Math.sin(j+t*2)>.15){dot(C,x,y,1.3,'white');glow(C,x,y,7,'#a2caff',.8)}}
}
requestAnimationFrame(frame)
})()
