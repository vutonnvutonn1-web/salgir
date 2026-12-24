const peaks=[64, 57, 73, 73, 55, 70, 60, 57, 74, 53, 79, 42, 62, 61, 79, 68, 79, 74, 72, 77, 83, 65, 67, 76, 66, 80, 74, 86, 69, 70, 79, 66, 90, 76, 78, 80, 74, 79, 77, 79, 71, 69, 77, 72, 77, 70, 65, 84, 70, 74, 69, 79, 72, 75, 86, 70, 79, 63, 80, 77, 74, 75, 63, 78, 75, 54, 72, 60, 76, 54, 63, 76, 70, 86, 67, 77, 70, 70, 72, 62, 80, 73, 71, 78, 65, 79, 72, 84, 78, 62, 81, 61, 84, 78, 70, 79, 67, 81, 56, 81, 76, 54, 78, 47, 79, 61, 59, 81, 60, 84, 67, 58, 54, 40, 33, 17, 12, 9, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].slice(0,120);
const $=s=>document.querySelector(s),ctx=fx.getContext('2d'),g=bar.getContext('2d'),icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
function size(){for(let c of [bar,fx]){c.width=c.clientWidth*2;c.height=c.clientHeight*2}}
size();onresize=size;
function state(){play.innerHTML=song.paused?'<svg viewBox="0 0 24 24" style="fill:currentColor"><path d="M6 4L20 12L6 20Z"/></svg>'+(song.ended?'Ещё раз':'Слушать'):icon('M8 5V19M16 5V19')+'Пауза';mute.innerHTML=icon('M3 9H7L12 4V20L7 15H3Z '+(song.muted?'M16 9L22 15M22 9L16 15':'M16 8Q20 12 16 16M19 5Q26 12 19 19'))}
state();film.playbackRate=.72;
song.onpause=()=>{film.pause();state()};song.onplay=()=>{film.play().catch(()=>{});state()};song.onended=state;
play.onclick=()=>{if(song.paused)song.play().catch(()=>play.textContent='Повторить');else song.pause()};
mute.onclick=()=>{song.muted=!song.muted;state()};seek.oninput=()=>song.currentTime=+seek.value;
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.querySelector('main').classList.toggle('focus')}};
const calm=matchMedia('(prefers-reduced-motion: reduce)'),drops=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()]);let last=-1;
function tick(t){let x=song.currentTime,r=x/30,n=Math.floor(x*4),w=bar.width,h=bar.height;
if(x!==last||tick.w!==w){last=x;tick.w=w;seek.value=x;now.textContent='00:'+String(Math.floor(x)).padStart(2,'0');g.clearRect(0,0,w,h);let m=Math.min(120,Math.floor(w/9));for(let i=0;i<m;i++){let H=h*(.08+.83*peaks[Math.floor(i*120/m)]/100);g.fillStyle=i/m<r?'#ff488b':'#ffffffae';g.fillRect(i*w/m,(h-H)/2,w/m*.55,H)}}
ctx.clearRect(0,0,fx.width,fx.height);
if(!song.paused&&!calm.matches&&!stadium.parentNode.classList.contains("arena")){let a=peaks[n]||0,b=peaks[n+1]||0,v=(a+(b-a)*(x*4-n))/100;ctx.globalCompositeOperation='screen';
for(let j of [0,1]){let X=fx.width*(j?.76:.27),Y=fx.height*.32,R=fx.height*(.24+v*.45),grad=ctx.createRadialGradient(X,Y,0,X,Y,R);grad.addColorStop(0,(j?'rgba(255,0,112,':'rgba(0,159,255,')+(.04+v*.28)+')');grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(0,0,fx.width,fx.height)}
ctx.fillStyle='#ffefff8f';for(let [u,y,z] of drops)ctx.fillRect(u*fx.width,((y+t*(1+z)/3600)%1)*fx.height,1.3,4+z*13)}
requestAnimationFrame(tick)}tick(0)
function show(a){heading.textContent=a?'Зал SALGIR':'Влюбился я';hall.hidden=!a;links.hidden=a;panel.showModal()}
listen.onclick=()=>{song.pause();show(false)};chat.onclick=()=>show(true);
talk.onclick=poll.onclick=e=>{let p=e.currentTarget===poll;room.hidden=p;votes.hidden=!p;poll.classList.toggle('active',p);talk.classList.toggle('active',!p)};
let shared=location.pathname==='/room/',uid=sessionStorage.sgr||(sessionStorage.sgr=Math.random().toString(36).slice(2)),s=JSON.parse(localStorage.sgr1||'{"likes":0,"messages":[],"votes":{}}');
function draw(){count.textContent=s.likes;mode.textContent=shared?'Локальная сеть · в зале '+s.online:'Репетиция · сообщения и голоса видны только в этом браузере';msgs.replaceChildren();if(!s.messages.length)msgs.textContent='Как звучит «Влюбился я»? Оставь первое впечатление.';for(let [id,m] of s.messages){let d=document.createElement('div'),b=document.createElement('b');b.textContent=id===uid?'Вы  ':'Гость '+id.slice(-4)+'  ';d.append(b,m);msgs.append(d)}msgs.scrollTop=msgs.scrollHeight;document.querySelectorAll('.vote').forEach((el,i)=>{el.classList.toggle('selected',s.votes[uid]===i);el.lastElementChild.textContent=Object.values(s.votes).filter(v=>v===i).length;el.onclick=()=>act('vote',i)})}
function float(){let e=document.createElement('div');e.className='fly';e.textContent='♥';e.style.left=10+Math.random()*78+'%';$('main').append(e);setTimeout(()=>e.remove(),2100)}
async function act(type,value){if(shared){try{let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid,type,value})});if(!res.ok)throw Error();let next=await res.json();if(next.likes>s.likes&&type!=='init')float();s=next}catch{mode.textContent='Нет связи с залом. Повтори позже.';return false}}else{if(type==='like'){s.likes++;float()}if(type==='msg'){s.messages.push([uid,value]);s.messages=s.messages.slice(-50)}if(type==='vote')s.votes[uid]=value;localStorage.sgr1=JSON.stringify(s)}draw();return true}
heart.onclick=()=>act('like');$('form').onsubmit=async e=>{e.preventDefault();let m=msg.value.trim();if(m&&await act('msg',m))msg.value=''};
if(shared){act('init');setInterval(()=>act('sync'),2000)}else{draw();onstorage=e=>{if(e.key==='sgr1'&&e.newValue){s=JSON.parse(e.newValue);draw()}}}

document.addEventListener('click',()=>{if(!song.paused&&film.paused)film.play().catch(()=>{})});
