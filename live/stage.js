let published=/*SGR33*/[{"file":"show33-7eb5be507b41d4f98115.jpg","fit":"fill","pos":53,"alpha":false,"key":false,"pose":{"zoom":100,"x":0,"y":0,"trim":0,"halo":13}},{"file":"show33-38d967ebf7d1ea45c11a.mp4","fit":"fit","pos":50,"alpha":false,"key":false,"pose":{"zoom":100,"x":0,"y":0,"trim":0,"halo":13},"sheets":["show33-c6ed1266fbd11a9601f9.jpg"],"frames":59},null,null,{"mist":true,"fire":true,"laser":true,"confetti":true,"sync":true,"slide":false,"still":true,"left":"aa72f8","right":"ff709d","interval":4,"power":57,"label":"d092d0bbd18ed0b1d0b8d0bbd181d18f20d18f","sheets":[]}];
let show=published[4]||{}, track=show.label?new TextDecoder().decode(Uint8Array.from(show.label.match(/../g),h=>parseInt(h,16))):'Влюбился я';
document.title='SALGIR LIVE · '+track;
for(let e of document.querySelectorAll('h1,.player b'))e.textContent=track;
if(track.length>16)document.querySelector('h1').style.cssText='font-size:clamp(20px,4vw,48px);max-width:65vw;overflow-wrap:anywhere';
if(show.file||track!=='Влюбился я'){
 listen.hidden=true;listen.style.display='none';
 if(show.file)song.src=show.file;
}
if(published[0])document.querySelector('.player img').src=published[0].file;
function duration5(){let d=song.duration;if(Number.isFinite(d)){seek.max=d;document.querySelector('.player time:last-of-type').textContent='00:'+String(Math.round(d)).padStart(2,'0')}}
song.addEventListener('loadedmetadata',duration5);duration5();
const basePeaks=[64, 57, 73, 73, 55, 70, 60, 57, 74, 53, 79, 42, 62, 61, 79, 68, 79, 74, 72, 77, 83, 65, 67, 76, 66, 80, 74, 86, 69, 70, 79, 66, 90, 76, 78, 80, 74, 79, 77, 79, 71, 69, 77, 72, 77, 70, 65, 84, 70, 74, 69, 79, 72, 75, 86, 70, 79, 63, 80, 77, 74, 75, 63, 78, 75, 54, 72, 60, 76, 54, 63, 76, 70, 86, 67, 77, 70, 70, 72, 62, 80, 73, 71, 78, 65, 79, 72, 84, 78, 62, 81, 61, 84, 78, 70, 79, 67, 81, 56, 81, 76, 54, 78, 47, 79, 61, 59, 81, 60, 84, 67, 58, 54, 40, 33, 17, 12, 9, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].slice(0,120);
let peaks=show.levels||basePeaks;const $=s=>document.querySelector(s),ctx=fx.getContext('2d'),g=bar.getContext('2d'),icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
function size(){for(let c of [bar,fx]){c.width=c.clientWidth*2;c.height=c.clientHeight*2}}
size();onresize=size;
function state(){play.innerHTML=song.paused?'<svg viewBox="0 0 24 24" style="fill:currentColor"><path d="M6 4L20 12L6 20Z"/></svg>'+(song.ended?'Ещё раз':'Слушать'):icon('M8 5V19M16 5V19')+'Пауза';mute.innerHTML=icon('M3 9H7L12 4V20L7 15H3Z '+(song.muted?'M16 9L22 15M22 9L16 15':'M16 8Q20 12 16 16M19 5Q26 12 19 19'))}
state();film.playbackRate=1;
song.onpause=()=>{film.pause();state()};song.onplay=()=>{film.play().catch(()=>{});state()};song.onended=state;
song.addEventListener('waiting',()=>{if(!song.paused)play.textContent='Загрузка…'});
song.addEventListener('playing',state);
song.addEventListener('error',()=>{play.textContent='Повторить'});
play.onclick=()=>{if(song.paused)(song.error&&song.load(),song.play().catch(e=>{if(e.name!=='AbortError')play.textContent='Повторить'}));else song.pause()};
mute.onclick=()=>{song.muted=!song.muted;state()};seek.oninput=()=>song.currentTime=+seek.value;
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.querySelector('main').classList.toggle('focus')}};
const calm=matchMedia('(prefers-reduced-motion: reduce)'),drops=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()]);let last=-1;
function tick(t){let x=song.currentTime,r=x/(song.duration||30),n=Math.floor(x*4),w=bar.width,h=bar.height;
if(x!==last||tick.w!==w){last=x;tick.w=w;seek.value=x;now.textContent='00:'+String(Math.floor(x)).padStart(2,'0');g.clearRect(0,0,w,h);let m=Math.min(120,Math.floor(w/9));for(let i=0;i<m;i++){let H=h*(.08+.83*peaks[Math.floor(i*peaks.length/m)]/100);g.fillStyle=i/m<r?'#ff488b':'#ffffffae';g.fillRect(i*w/m,(h-H)/2,w/m*.55,H)}}
ctx.clearRect(0,0,fx.width,fx.height);
if(!song.paused&&!calm.matches&&!stadium.parentNode.classList.contains("arena")){let a=peaks[n]||0,b=peaks[n+1]||0,v=(a+(b-a)*(x*4-n))/100;ctx.globalCompositeOperation='screen';
for(let j of [0,1]){let X=fx.width*(j?.76:.27),Y=fx.height*.32,R=fx.height*(.24+v*.45),grad=ctx.createRadialGradient(X,Y,0,X,Y,R);grad.addColorStop(0,(j?'rgba(255,0,112,':'rgba(0,159,255,')+(.04+v*.28)+')');grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(0,0,fx.width,fx.height)}
ctx.fillStyle='#ffefff8f';for(let [u,y,z] of drops)ctx.fillRect(u*fx.width,((y+t*(1+z)/3600)%1)*fx.height,1.3,4+z*13)}
requestAnimationFrame(tick)}tick(0)
function hall5(a){heading.textContent=a?'Зал SALGIR':track;hall.hidden=!a;links.hidden=a;panel.showModal()}
listen.onclick=()=>{song.pause();hall5(false)};chat.onclick=()=>hall5(true);
talk.onclick=poll.onclick=e=>{let p=e.currentTarget===poll;room.hidden=p;votes.hidden=!p;poll.classList.toggle('active',p);talk.classList.toggle('active',!p)};
let shared=location.pathname==='/room/',uid=sessionStorage.sgr||(sessionStorage.sgr=Math.random().toString(36).slice(2)),s=JSON.parse(localStorage.sgr1||'{"likes":0,"messages":[],"votes":{}}');
function draw(){count.textContent=s.likes;mode.textContent=shared?'Локальная сеть · в зале '+s.online:'Репетиция · сообщения и голоса видны только в этом браузере';msgs.replaceChildren();if(!s.messages.length)msgs.textContent='Как звучит «'+track+'»? Оставь первое впечатление.';for(let [id,m] of s.messages){let d=document.createElement('div'),b=document.createElement('b');b.textContent=id===uid?'Вы  ':'Гость '+id.slice(-4)+'  ';d.append(b,m);msgs.append(d)}msgs.scrollTop=msgs.scrollHeight;document.querySelectorAll('.vote').forEach((el,i)=>{el.classList.toggle('selected',s.votes[uid]===i);el.lastElementChild.textContent=Object.values(s.votes).filter(v=>v===i).length;el.onclick=()=>act('vote',i)})}
function float(){let e=document.createElement('div');e.className='fly';e.textContent='♥';e.style.left=10+Math.random()*78+'%';$('main').append(e);setTimeout(()=>e.remove(),2100)}
async function act(type,value){if(shared){try{let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,type,value})});if(!res.ok)throw Error();let next=await res.json();if(next.likes>s.likes&&type!=='init')float();s=next}catch{mode.textContent='Нет связи с залом. Повтори позже.';return false}}else{if(type==='like'){s.likes++;float()}if(type==='msg'){s.messages.push([uid,value]);s.messages=s.messages.slice(-50)}if(type==='vote')s.votes[uid]=value;localStorage.sgr1=JSON.stringify(s)}draw();return true}
heart.onclick=()=>act('like');$('form').onsubmit=async e=>{e.preventDefault();let m=msg.value.trim();if(m&&await act('msg',m))msg.value=''};
if(shared){act('init');setInterval(()=>act('sync'),2000)}else{draw();onstorage=e=>{if(e.key==='sgr1'&&e.newValue){s=JSON.parse(e.newValue);draw()}}}
;
(()=>{
const main=stadium.parentNode,C=stadium.getContext('2d'),portrait=new Image(),still=new Image(),tau=2*Math.PI;
portrait.decoding=still.decoding='async';
portrait.onload=still.onload=()=>{last=-100};
portrait.src='cover.jpg';still.src='poster.jpg';film.poster='poster.jpg';
let export6=false,bus6,active=true,mode=0,mix6,ac,fft,data,seed=217,last=-100,W,H,sky,crowd;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const sgLight='rain-2642f662.mp4',sgFull='scene.mp4';
let sgTarget=sgLight,sgLast=0,sgWhen=performance.now(),sgRetry=0,sgAsked=false;
const sgNotice=document.createElement('button');
sgNotice.type='button';sgNotice.hidden=true;
sgNotice.style.cssText='position:absolute;z-index:6;left:50%;top:29%;transform:translateX(-50%);white-space:nowrap;font-size:12px;padding:8px 14px;height:auto;background:#111b';
main.append(sgNotice);
function sgMessage(msg){sgNotice.textContent=msg;sgNotice.hidden=!msg}
function sgRun(){
 if(song.paused||song.ended||document.hidden)return;
 film.muted=true;
 film.play().catch(err=>{if(err.name!=='AbortError'&&!song.paused)sgMessage('Запустить видео')});
}
function sgSource(src,force=false){
 if(!force&&film.getAttribute('src')===src)return;
 sgTarget=src;sgLast=-1;sgWhen=performance.now();sgMessage('');
 film.preload='auto';if(film.getAttribute('src')===src)film.load();else film.src=src;film.playbackRate=1;
 sgRun();
}
function sgRecovery(){
 if(song.paused||song.ended)return;
 if(sgRetry<1){
  sgRetry++;sgSource(sgTarget===sgFull?sgLight:sgTarget,true);
 }else sgMessage('Повторить загрузку видео');
}
sgNotice.onclick=()=>{sgRetry=0;sgSource(active?sgLight:sgFull,true)};
film.addEventListener('error',()=>{if(!song.paused)sgRecovery()});
film.addEventListener('loadedmetadata',()=>{film.playbackRate=1});
film.addEventListener('playing',()=>{sgWhen=performance.now();sgMessage('');redraw()});
film.addEventListener('loadeddata',()=>{redraw();sgRun()});
song.addEventListener('playing',()=>{sgWhen=performance.now();sgRun()});
song.addEventListener('pause',()=>{sgMessage('');sgRetry=0});
song.addEventListener('error',()=>{film.pause();sgMessage('')});
song.addEventListener('ended',()=>{film.pause();sgMessage('')});
setInterval(()=>{
 if(document.hidden||song.paused||song.ended||song.readyState<2)return;
 if(film.currentTime!==sgLast){sgLast=film.currentTime;sgWhen=performance.now();sgMessage('');return}
 if(film.paused&&!film.error&&!sgNotice.hidden)return;
 if(film.paused&&!film.error)sgRun();
 const delay=performance.now()-sgWhen;
 if(delay>12000&&!sgNotice.hidden)return;
 if(delay>12000)sgRecovery();
},1000);
function sgWarm(){
 if(sgAsked)return;sgAsked=true;
 if(!navigator.connection?.saveData&&film.paused&&song.paused)film.preload='auto';
}

function switchTo(a){active=a;sgRetry=0;sgSource(a?sgLight:sgFull);main.classList.toggle('arena',a);arenaBtn.setAttribute('aria-pressed',a);clipBtn.setAttribute('aria-pressed',!a);last=-100}
arenaBtn.onclick=()=>switchTo(true);clipBtn.onclick=()=>switchTo(false);
cam.onclick=()=>{mode=(mode+1)%4;cam.querySelector('span').textContent=['Автокамера','Общий план','Слева','Крупный план'][mode];last=-100}
play.addEventListener('click',()=>{try{if(location.protocol==='file:')return;if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();fft=ac.createAnalyser();fft.fftSize=2048;fft.smoothingTimeConstant=.65;data=new Uint8Array(fft.frequencyBinCount);let src=ac.createMediaElementSource(song);src.connect(ac.destination);src.connect(fft);mix6=ac.createMediaStreamDestination();bus6=ac.createGain();bus6.gain.value=.65;bus6.connect(mix6);src.connect(bus6)}ac.resume()}catch{}},true)
function energy(a,b){let sum=0,n=0;for(let i=Math.ceil(a*2048/ac.sampleRate);i<=b*2048/ac.sampleRate;i++){sum+=data[i];n++}return sum/(n*255)}
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
function line(c,x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function glow(c,x,y,r,col,a=1){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
let pink='#'+(show.right||'ff1771'),blue='#'+(show.left||'116dff'),ice=show.left?blue:'#56deff',power=(show.power??80)/100;
let sgPalette='',sgSeed;
function setup(){const compact=matchMedia('(pointer:coarse)').matches&&innerWidth<950;
 W=stadium.width=export6?1920:Math.min(1920,innerWidth*Math.min(devicePixelRatio,compact?1.5:2));H=stadium.height=export6?1080:Math.round(W*stadium.clientHeight/stadium.clientWidth);last=-100;
 const palette=[blue,pink,ice].join('|');
 if(sky&&crowd&&palette===sgPalette){seed=sgSeed;return}
 seed=217;
let c=layer(2400,1120);sky=c.canvas;c.fillStyle='#040413';c.fillRect(0,0,2400,1120);glow(c,1090,460,760,'#5221a1',.8);glow(c,700,400,630,blue,.36);glow(c,1700,400,650,pink,.35)
for(let i=0;i<3200;i++)dot(c,rand()*2400,rand()*480,rand()*1.25,'#ffffff8a')
for(let j=0;j<4;j++){for(let x=0;x<2400;x+=3){let y=346+j*75-Math.pow((x-1200)/1040,2)*176;c.fillStyle='#080916';c.fillRect(x,y,4,74);for(let n=0;n<11;n++)dot(c,x+3*rand(),y+67*rand(),rand()*1.5,['#ffffffb0','#488cfb91','#fc327680','#655ae3'][n%4]);c.fillStyle=j%2?pink:ice;c.fillRect(x,y+69,4,2)}}
for(let s of [-1,1])for(let i=0;i<85;i++){let x=1200+s*(420+rand()*740);glow(c,x,410+rand()*250,70+rand()*190,s<0?blue:pink,.08)}
c=layer(2400,740);crowd=c.canvas;
for(let j=0;j<13;j++){let r=3+j*j*.085;for(let x=0;x<2400;x+=r*1.6){let y=10+j*5+j*j*1.5+rand()*r*3,dx=x+r*rand();c.fillStyle='#040411';c.fillRect(x-r*.9,y+r,3*r,r*5);dot(c,dx,y,r+1,x<1200?'#364194':'#81164e');dot(c,dx,y+1,r,'#040411');dot(c,dx,y+r*2.7,r*1.95,'#040411');if(rand()<.24){let u=x+(rand()-.5)*r*4,v=y-r*(1+rand()*3);line(c,x,y+2*r,u,v,'#060515',r*.68);dot(c,u,v,r*.48,'#060515');if(rand()<.58){glow(c,u,v,r*2.3,'#accaff',.65);c.fillStyle='#fff';c.fillRect(u-r*.35,v-r,r*.7,r*1.2)}}}}
 sgPalette=palette;sgSeed=seed;
}
let sgResize=0;
addEventListener('resize',()=>{cancelAnimationFrame(sgResize);sgResize=requestAnimationFrame(()=>setup())})

function poly(points,fill){C.beginPath();for(let [x,y] of points)C.lineTo(x,y);C.closePath();C.fillStyle=fill;C.fill()}
function beam(x,y,u,v,r,col,alpha){alpha=Math.min(1,power*alpha);let g=C.createLinearGradient(x,y,u,v);g.addColorStop(0,col);g.addColorStop(1,col+'00');C.globalAlpha=alpha;poly([[x-3,y],[x+3,y],[u+r,v],[u-r,v]],g);C.globalAlpha=1}
let clips=[null,null,null,null];
const redraw=()=>last=-1;
const retry=document.createElement('button');
retry.style.cssText='position:absolute;top:24%;left:50%;transform:translateX(-50%);white-space:nowrap;z-index:4';
retry.textContent='Запустить видео';retry.hidden=true;main.append(retry);
function media(i,m){
 if(!m)return null;
 const v=i?document.createElement('video'):new Image(),slot={...m,v,start:0};
 if(i){
  v.defaultMuted=true;v.muted=true;v.playsInline=true;v.loop=true;v.preload='none';
  for(let attr of ['playsinline','webkit-playsinline','muted'])v.setAttribute(attr,'');
  v.style.cssText='position:absolute;inset:auto auto 1px 1px;width:2px;height:2px;visibility:visible;opacity:0.01;pointer-events:none;z-index:-4';
  v.setAttribute('aria-hidden','true');main.append(v);
  v.onseeked=redraw;v.onloadeddata=redraw;v.oncanplay=redraw;
  v.onloadedmetadata=()=>{align(v);redraw()};
  v.ontimeupdate=()=>{if(v.currentTime!==slot.prev){slot.prev=v.currentTime;slot.lastMove=performance.now()}};
  v.onerror=()=>{slot.failed=true;redraw()};
 }else v.onload=redraw;
 v.src=m.file;return slot
}
function align(v){
 if(Number.isFinite(v.duration)&&v.duration>0){
  let x=song.currentTime%v.duration;if(Math.abs(v.currentTime-x)>.16)try{v.currentTime=x}catch{}
 }
}
function begin(slot){
 const v=slot.v;slot.failed=false;slot.lastMove=performance.now();v.muted=true;
 if(v.error)v.load();align(v);
 try{v.play()?.catch(()=>{if(!song.paused){slot.failed=true;redraw()}})}catch{slot.failed=true}
}
function startScreens(){retry.hidden=true;clips.slice(1).forEach(q=>{if(q)begin(q)});if(!published[2]||!published[3]){film.muted=true;film.play()?.catch(()=>{})}}
play.addEventListener('click',()=>{if(song.paused)startScreens()},true);
retry.onclick=startScreens;
song.addEventListener('seeked',()=>{clips.slice(1).forEach(q=>{if(q)align(q.v)});redraw()});
song.addEventListener('pause',()=>{retry.hidden=true;clips.slice(1).forEach(q=>q?.v.pause());redraw()});
song.addEventListener('error',()=>{clips.slice(1).forEach(q=>q?.v.pause())});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!song.paused)startScreens()});
const frameCache=layer(320,320);
function centerView(q){
 if(!q||song.paused&&song.currentTime===0||song.ended){retry.hidden=true;return null}
 let stuck=q.failed||q.v.error||q.v.readyState<2||(!song.paused&&(q.v.paused||performance.now()-q.lastMove>1150));
 if(!stuck){retry.hidden=true;return q}
 if(q.sheets){
  if(!q.images)q.images=q.sheets.map(name=>{let img=new Image();img.onload=redraw;img.src=name;return img});
  let n=Math.floor(song.currentTime*12)%q.frames,im=q.images[Math.floor(n/64)];n%=64;
  if(im?.naturalWidth){
   frameCache.drawImage(im,n%8*320,Math.floor(n/8)*320,320,320,0,0,320,320);
   retry.hidden=true;return {...q,v:frameCache.canvas,fit:'fill',pos:50}
  }
 }
 retry.hidden=song.paused||performance.now()-q.lastMove<1600;
 return null
}
function fitImage(c,v,x,y,w,h,fit='fill',p=50){
 let sw=v.videoWidth||v.naturalWidth||v.width,sh=v.videoHeight||v.naturalHeight||v.height;if(!sw||!sh||v.readyState<2)return;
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
 if(portrait.naturalWidth)fitImage(c,portrait,x,y,w,h)}
 else fitImage(c,!song.paused&&film.readyState>=2?film:still,x,y,w,h,'fill',i===2?0:100)
}

published.slice(0,4).forEach((m,i)=>{if(i!==1||!(show.slide||show.still))clips[i]=media(i,m)});
let photos=(show.slide?show.sheets:[]).map(src=>{let img=new Image();img.onload=redraw;img.src=src;return img});
function picture(t){
 let f=t/show.interval,n=Math.floor(f),p=photos[n%photos.length],q=photos[(n+1)%photos.length];
 if(!p?.naturalWidth)return false;
 C.save();C.beginPath();C.rect(-140,-132,280,260);C.clip();
 function draw(img,a){let z=calm.matches?1:1+.055*a;fitImage(C,img,-140*z,-132*z,280*z,260*z,'fill',50)}
 draw(p,f-n);
 if(!calm.matches&&q.naturalWidth&&f-n>.81){C.globalAlpha=(f-n-.81)/.19;draw(q,0)}
 C.restore();return true
}
function rain5(t,power){
 C.save();
 for(let j=0;j<128;j++){
 let a=(t*(.19+j%5*.014)+j*.371)%1,x=(j%2?1:-1)*(150+(j*83%580)+45*Math.sin(j+5*a)),y=-350+640*a*a;
 C.save();C.translate(x,y);C.rotate(j+7*a);C.globalAlpha=power*Math.min(1,6*a,5*(1-a));C.fillStyle=[ice,pink,'#fff5b4','#ffffff'][j%4];C.fillRect(-3,-2,7,4*Math.cos(j+t*4));C.restore()
 }
 C.restore()
}
let avg=.4,hit=-1;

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
function mist(t,b,front){if(show.mist===false)return;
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
let t=song.currentTime;if(last===t)return;last=t;
let bass=.37,mid=.4,high=.28;if(!fft&&!song.paused){bass=mid=high=(peaks[Math.floor(t*4)]||0)/100}if(fft&&!song.paused){fft.getByteFrequencyData(data);bass=energy(35,145);mid=energy(350,2400);high=energy(5000,13500)}
if(show.sync===false){bass=.45;mid=.46;high=.4}
if(t<hit)hit=-1;
avg=.89*avg+.11*bass;
if(show.sync&&t-hit>.72&&(bass>avg+.055||t-hit>3.1&&bass>.36))hit=t;
const accent=show.sync&&!calm.matches?Math.max(0,1-(t-hit)/.5):0;
bass*=power;mid=power*(mid+.55*accent);high=power*(high+.5*accent);
const motion=calm.matches?0:t;let m=mode||(calm.matches?1:[1,2,3,1,3,2,1,3][Math.floor(t/6)]),side=m===2?-167:0,z=m===3?820:1020;
if(!mode&&!calm.matches){
 let cycle=t/4.8,i=Math.floor(cycle),u=cycle-i;u=u*u*(3-2*u);
 let poses=[[0,1020],[-208,915],[55,756],[211,958],[0,805],[-104,955],[0,995],[0,1020]],a=poses[i],b=poses[i+1];
 side=a[0]+u*(b[0]-a[0]);z=a[1]+u*(b[1]-a[1])
}
let k=Math.min(H/1020,W/1220);if(W/H<1)k=Math.min(H/830,W/720);
let center=H*(W/H<1?.443:.373);const sgR=Math.hypot(side,z),sgD=Math.hypot(sgR,65),sgF=498/Math.tan(26*Math.PI/180);
function at(x,y,d){
 const along=(side*x+z*d)/sgR;
 const scale=sgF/(sgD-(sgR*along-65*y)/sgD);
 return [scale*(z*x-side*d)/sgR,scale*(sgR*y+65*along)/sgD]
}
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
const hasTake=!!clips[1],view=centerView(clips[1]),playing=!!view,shown=view===clips[1]?clips:[clips[0],view];
const solo=playing&&(clips[1].alpha||clips[1].key);if(solo){glow(C,0,0,142,'#6457ce',.5)}
else if(!(photos.length&&t>0&&!song.ended&&picture(t)))drawSlot(C,playing?1:0,-140,-132,280,260,shown);
C.fillStyle='#06051b44';for(let y=-180;y<126;y+=3)C.fillRect(-140,y,280,1);
C.fillStyle='white';C.textAlign='center';C.font='900 48px Arial';C.fillText('S A L G I R',0,-137);
for(let s of [-1,1]){let col=s<0?ice:pink;line(C,s*141,-182,s*141,124,col,3);C.globalCompositeOperation='lighter';for(let i=0;i<6;i++){let x=s*(170+i*80),u=s*(40+i*100+Math.cos(i+t*.9)*145);beam(x,135,u,-290,36,col,.16+high*.46);glow(C,x,135,53,col,.8);dot(C,x,135,5,'white')}
if(show.laser!==false&&power>0)for(let i=0;i<7;i++){let x=s*(641-i*4);line(C,x,143,s*(890+75*i),-195+44*i+Math.sin(t)*40,col,1.3)}
C.globalCompositeOperation='source-over'}
glow(C,0,146,116,'#ffc6eb',.87);poly([[-86,128],[86,128],[132,242],[-132,242]],'#161223');for(let s of [-1,1])line(C,s*85,129,s*133,242,'#ffeaff',3)
if(!hasTake&&!published[0]&&!photos.length){C.save();C.translate(0,193);C.rotate(Math.sin(t*5.236)*.024);C.lineCap='round';let black='#060512';dot(C,0,-88,9,black);poly([[-14,-75],[-4,-81],[9,-79],[16,-71],[14,-41],[-15,-41]],black);
for(let s of [-1,1]){line(C,s*6,-45,s*13,-4,black,11);line(C,s*12,-3,s*18,-3,black,6)}
line(C,-11,-70,-22,-48,black,8);line(C,-22,-48,-25,-39,black,7);line(C,12,-70,24,-63,black,9);line(C,24,-63,11,-85,black,7);line(C,7,-85,23,-81,black,4);C.restore()
}
mist(motion,mid,true);
let flash=Math.max(0,1-(show.sync&&t>=hit?t-hit:t%2.4)/.56);
if(show.confetti&&!calm.matches&&!song.paused)rain5(t,power*(show.sync?.55+high:.85));
if(show.fire!==false&&!calm.matches&&!song.paused&&flash>0&&power>0){for(let s of [-1,1])for(let i=0;i<4;i++){let x=s*(223+i*107),h=(.18+bass*.41)*power*310*flash*(.78+.22*Math.sin(t*35+i));glow(C,x,156,h*1.6,'#ff4400',.7);for(let n=0;n<10;n++){let u=x+Math.sin(n*51+t*20)*12;beam(x,157,u,157-h*(.7+n*.055),6,n%2?'#ff8b09':'#fff696',.95)}}}
for(let s of [-1,1]){for(let i=0;i<6;i++){let x=s*(181+80*i);C.fillStyle='#060510';C.fillRect(x-16,178,32,14);dot(C,x,182,6,'#fff');glow(C,x,182,25,s<0?ice:pink);if(i%2===0)beam(x,181,x+s*(220+Math.sin(motion*1.3)*190),-175,32,'#e1eaff',.24+high*.5)}}
if(solo)place(C,clips[1]);
else if(playing)drawSlot(C,1,-140,-132,280,260,shown);
C.restore();
let [px,py]=at(0,202,125);C.drawImage(crowd,-1200*spread+px,py-15,2400*spread,740*spread)
for(let j=0;j<175;j++){let x=Math.sin(j*25.71)*1080,y=py+15+(j*83%247);if(Math.sin(j+t*2)>.15){dot(C,x,y,1.3,'white');glow(C,x,y,7,'#a2caff',.8)}}
overlay6(t)
document.getElementById('sgWait')?.remove();if(!sgAsked)sgWarm();
}
let index6=0,cheer=-10,applauded=false;
const program=[published.slice(0,5),...(published[5]?.set||[])],listing6=document.createElement('select');
const title6=s=>s[4]?.label?new TextDecoder().decode(Uint8Array.from(s[4].label.match(/../g),h=>parseInt(h,16))):'Влюбился я';
program.forEach((s,j)=>listing6.add(new Option((j+1)+' / '+program.length+'  ·  '+title6(s),j)));
listing6.id='list6';listing6.ariaLabel='Песня концерта';if(program.length>1)main.append(listing6);
function next6(i,run){
 song.pause();clips.slice(1).forEach(q=>{if(q){q.v.removeAttribute('src');q.v.load();q.v.remove()}});
 index6=i;listing6.value=i;published=program[i];show=published[4]||{};track=title6(published);
 peaks=show.levels||basePeaks;document.title='SALGIR LIVE · '+track;
 for(let e of document.querySelectorAll('h1,.player b'))e.textContent=track;
 document.querySelector('h1').style.cssText=track.length>16?'font-size:clamp(20px,4vw,48px);max-width:65vw;overflow-wrap:anywhere':'';
 document.querySelector('.player img').src=published[0]?.file||'cover.jpg';
 listen.hidden=!!show.file||track!=='Влюбился я';listen.style.display=listen.hidden?'none':'';
 pink='#'+(show.right||'ff1771');blue='#'+(show.left||'116dff');ice=show.left?blue:'#56deff';power=(show.power??80)/100;
 photos=(show.slide?show.sheets:[]).map(src=>{let img=new Image();img.onload=redraw;img.src=src;return img});
 clips=published.slice(0,4).map((m,j)=>j===1&&(show.slide||show.still)?null:media(j,m));
 song.src=show.file||'song.mp3';film.currentTime=0;hit=-1;avg=.4;cheer=-10;applauded=false;setup();redraw();state();draw();
 if(run)play.click()
}
listing6.onchange=()=>next6(+listing6.value,!song.paused);
song.onended=()=>{state();if(index6+1<program.length)next6(index6+1,true);else window.dispatchEvent(new Event('concertend'))};
play.addEventListener('click',()=>{if(song.ended){next6(0,false);startScreens()}},true);
function applause(){
 if(!ac||song.muted||song.paused||song.currentTime-cheer<1.6)return;
 cheer=song.currentTime;
 let n=ac.sampleRate*1.35|0,buf=ac.createBuffer(2,n,ac.sampleRate);
 for(let c=0;c<2;c++){
  const y=buf.getChannelData(c);
  for(let i=0;i<320;i++){
   let k=Math.floor(Math.random()*n*.94),v=.053*Math.sin(Math.PI*k/n)*(.35+Math.random()*.65),f=800+Math.random()*1800;
   let r=0;
   for(let j=0;j<ac.sampleRate*.055;j++){
    const u=j/ac.sampleRate;r=.62*r+.38*(Math.random()*2-1);
    y[k+j]+=v*(r+.32*Math.sin(6.283*f*u))*Math.exp(-u*97)
   }
  }
 }
 const a=ac.createBufferSource();a.buffer=buf;a.connect(ac.destination);if(bus6)a.connect(bus6);a.start()
}
heart.addEventListener('click',applause);
function overlay6(t){
 if(song.paused||!Number.isFinite(song.duration))return;
 let remain=song.duration-t,final=index6===program.length-1;
 if(final&&remain<1.48&&!applauded){applauded=true;applause()}
 C.save();C.setTransform(1,0,0,1,0,0);
 if(!calm.matches&&t-cheer>=0&&t-cheer<1.5){
  C.globalAlpha=Math.sin(Math.PI*(t-cheer)/1.5);
  for(let j=0;j<64;j++)glow(C,W*((j*37%67)/67),H*(.74+.17*Math.sin(j*47)-.04*Math.sin(t*7+j)),W*.009,j%2?pink:ice,.65*C.globalAlpha)
 }
 const intro=t<1.65,outro=final&&remain<1.65;
 if(intro||outro){
  C.globalAlpha=calm.matches?1:Math.min(1,Math.max(0,(1.65-(outro?remain:t))*2));
  const size=Math.min(W*.063,H*.094);
  C.fillStyle='#05051ac4';C.fillRect(0,H*.63,W,H*.23);
  C.textAlign='center';C.font='900 '+size+'px Arial';C.fillStyle='white';
  C.fillText(outro?'СПАСИБО!':track,W/2,H*.743,W*.84);
  C.font='700 '+size*.4+'px Arial';C.fillStyle='#fff3cc';C.fillText('S A L G I R   /   L I V E     •     '+(index6+1)+' / '+program.length,W/2,H*.808)
 }
 C.restore()
}
const mini=document.createElement('button');mini.id='mini6';mini.textContent='▶';mini.ariaLabel='Пуск или пауза';main.append(mini);
mini.onclick=()=>play.click();song.addEventListener('play',()=>mini.textContent='Ⅱ');song.addEventListener('pause',()=>mini.textContent='▶');
function focus6(v){main.classList.toggle('focus',v);full.ariaLabel=v?'Выйти из полного экрана':'Полный экран'}
document.addEventListener('fullscreenchange',()=>focus6(!!document.fullscreenElement));
full.onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}if(main.classList.contains('focus'))return focus6(false);
 try{await document.documentElement.requestFullscreen()}catch{focus6(true)}};
window.done6=()=>{export6=false;setup();redraw()};window.take6=()=>{export6=true;
 switchTo(true);next6(0,false);song.muted=false;play.click();
 if(!mix6||!stadium.captureStream){song.pause();throw Error('Для записи открой пульт в Chrome или Edge')}
 ac.resume();return new MediaStream([...stadium.captureStream(30).getVideoTracks(),...mix6.stream.getAudioTracks()])
};

requestAnimationFrame(()=>requestAnimationFrame(ms=>{if(!sky)setup();frame(ms)}))
})()
