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
function screen(x,y,w,h,ang,col){C.save();C.translate(x,y);C.transform(1,ang,0,1,0,0);C.fillStyle='#060510';C.fillRect(-6,-6,w+12,h+12);let f=!song.paused&&film.readyState>=2?film:still;if(f.width||f.videoWidth){let sw=f.videoWidth||f.width,sh=f.videoHeight||f.height,k=Math.min(sw,sh*w/h);C.drawImage(f,(sw-k)*(x<0?.29:.77),0,k,sh,0,0,w,h)}C.fillStyle='#03031155';for(let i=0;i<h;i+=3)C.fillRect(0,i,w,1);line(C,0,h,w,h,col,3);C.restore()}
let sourceURL='',using=false,shift=0,keyed=false;
const cut=layer(240,420);
sourceBtn.onclick=()=>{song.pause();sourcePanel.showModal()};
pick.onclick=()=>localFile.click();
function resetTake(){
 using=false;take.pause();take.removeAttribute('src');take.load();if(sourceURL)URL.revokeObjectURL(sourceURL);sourceURL='';settings.hidden=true;take.style.display='none';sourceBtn.lastChild.textContent='Моё видео';notice.textContent='Выбери запись выступления.';last=-1
}
removeTake.onclick=()=>{resetTake();sourcePanel.close()};
localFile.onchange=()=>{
 const f=localFile.files[0];if(!f)return;resetTake();localFile.value='';offset.value=0;keying.checked=false;
 notice.textContent='Открываю запись…';take.muted=true;take.src=sourceURL=URL.createObjectURL(f);take.load()
};
take.onerror=()=>{if(sourceURL){resetTake();notice.textContent='Видео не открылось. Попробуй MP4 с кодеком H.264.'}};
take.onloadeddata=()=>{if(!sourceURL)return;settings.hidden=false;take.style.display='block';offset.max=Math.max(0,Math.floor(take.duration*10-1)/10);notice.textContent='Длительность '+take.duration.toFixed(1)+' с. Короткая запись повторяется.';last=-1};
offset.oninput=()=>{if(offset.checkValidity())take.currentTime=+offset.value};
function syncTake(){if(!using||!take.duration)return;let len=take.duration-shift;take.currentTime=shift+song.currentTime%len;if(!song.paused)take.play().catch(()=>{using=false;sourceBtn.lastChild.textContent='Повторить'})}
applyTake.onclick=()=>{if(!offset.reportValidity())return;shift=+offset.value;keyed=keying.checked;using=true;sourceBtn.lastChild.textContent='Моя запись';switchTo(true);sourcePanel.close();song.currentTime=0;syncTake();song.play().catch(()=>{})};
song.addEventListener('play',syncTake);song.addEventListener('seeked',syncTake);song.addEventListener('pause',()=>take.pause());take.onended=syncTake;take.onseeked=()=>last=-1;
function perform(){
 let w=take.videoWidth,h=take.videoHeight;if(!w||!h)return;
 let a=Math.min(240/w,420/h),b=cut.canvas;cut.clearRect(0,0,240,420);cut.drawImage(take,(240-w*a)/2,420-h*a,w*a,h*a);
 if(keyed){let im=cut.getImageData(0,0,240,420),p=im.data;for(let i=0;i<p.length;i+=4){let d=p[i+1]-Math.max(p[i],p[i+2]);if(d>14){p[i+3]*=Math.max(0,1-(d-14)/50);p[i+1]-=d*.8}}cut.putImageData(im,0,0);C.drawImage(b,-65,-29,130,227)}
 else{let z=Math.min(278/w,261/h);C.fillStyle='black';C.fillRect(-140,-132,280,262);C.drawImage(take,-w*z/2,-1-h*z/2,w*z,h*z)}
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
rig(s,col,motion,mid);for(let i=0;i<3;i++){let x=s*(160+171*i);screen(x-(s<0?154:0),-114+i*18,154,229-i*17,s*.105,col)}
for(let i=0;i<22;i++){let x=s*(152+i*24),y=-131+i*2.55;line(C,x,y,x+s*24,y+3,'#666689',2);line(C,x,y,x+s*24,y+16,'#383646',3);dot(C,x,y+12,3,'white');glow(C,x,y+12,17,col)}
}
C.fillStyle='#070317';C.fillRect(-141,-182,282,312);glow(C,-52,-36,189,blue,.82);glow(C,62,-36,183,pink,.78)
const hasTake=using&&take.readyState>=2;if(hasTake&&!keyed)perform();else if(portrait.naturalWidth)C.drawImage(portrait,-97,-164,194,291);
C.fillStyle='#06051b44';for(let y=-180;y<126;y+=3)C.fillRect(-140,y,280,1);
C.fillStyle='white';C.textAlign='center';C.font='900 48px Arial';C.fillText('S A L G I R',0,-137);
for(let s of [-1,1]){let col=s<0?ice:pink;line(C,s*141,-182,s*141,124,col,3);C.globalCompositeOperation='lighter';for(let i=0;i<6;i++){let x=s*(170+i*80),u=s*(40+i*100+Math.cos(i+t*.9)*145);beam(x,135,u,-290,36,col,.16+high*.46);glow(C,x,135,53,col,.8);dot(C,x,135,5,'white')}
for(let i=0;i<7;i++){let x=s*(565-i*4);line(C,x,143,s*(890+75*i),-195+44*i+Math.sin(t)*40,col,1.3)}
C.globalCompositeOperation='source-over'}
glow(C,0,146,116,'#ffc6eb',.87);poly([[-86,128],[86,128],[132,242],[-132,242]],'#161223');for(let s of [-1,1])line(C,s*85,129,s*133,242,'#ffeaff',3)
if(hasTake){if(keyed)perform()}else{C.save();C.translate(0,193);C.rotate(Math.sin(t*5.236)*.024);C.lineCap='round';let black='#060512';dot(C,0,-88,9,black);poly([[-14,-75],[-4,-81],[9,-79],[16,-71],[14,-41],[-15,-41]],black);
for(let s of [-1,1]){line(C,s*6,-45,s*13,-4,black,11);line(C,s*12,-3,s*18,-3,black,6)}
line(C,-11,-70,-22,-48,black,8);line(C,-22,-48,-25,-39,black,7);line(C,12,-70,24,-63,black,9);line(C,24,-63,11,-85,black,7);line(C,7,-85,23,-81,black,4);C.restore()
}
mist(motion,mid,true);
let flash=Math.max(0,1-(t%2.4)/.56);if(!calm.matches&&bass>.58&&flash>0){for(let s of [-1,1])for(let i=0;i<4;i++){let x=s*(223+i*107),h=(bass-.48)*290*flash*(.78+.22*Math.sin(t*35+i));glow(C,x,156,h*1.6,'#ff4400',.7);for(let n=0;n<10;n++){let u=x+Math.sin(n*51+t*20)*12;beam(x,157,u,157-h*(.7+n*.055),6,n%2?'#ff8b09':'#fff696',.95)}}}
for(let s of [-1,1]){for(let i=0;i<6;i++){let x=s*(181+80*i);C.fillStyle='#060510';C.fillRect(x-16,178,32,14);dot(C,x,182,6,'#fff');glow(C,x,182,25,s<0?ice:pink);if(i%2===0)beam(x,181,x+s*(220+Math.sin(motion*1.3)*190),-175,32,'#e1eaff',.24+high*.5)}}
C.restore();
let [px,py]=at(0,202,125);C.drawImage(crowd,-1200*spread+px,py-15,2400*spread,740*spread)
for(let j=0;j<175;j++){let x=Math.sin(j*25.71)*1080,y=py+15+(j*83%247);if(Math.sin(j+t*2)>.15){dot(C,x,y,1.3,'white');glow(C,x,y,7,'#a2caff',.8)}}
}
requestAnimationFrame(frame)
})()
